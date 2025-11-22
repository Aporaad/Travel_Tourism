import frappe
from frappe.model.document import Document
from frappe.utils import today, flt

class PassportApplication(Document):
    def before_insert(self):
        # رقم معاملة تلقائي (يمكن لاحقًا استخدام naming_series) إذا كان فارغًا
        if not self.transaction_number:
            self.transaction_number = frappe.generate_hash(length=8)
        # تاريخ المعاملة
        if not self.transaction_date:
            self.transaction_date = today()

    def validate(self):
        # ضبط المتبقي
        selling = flt(self.selling_price or 0)
        paid = flt(self.paid_amount or 0)
        self.outstanding_amount = selling - paid

        # تحقق حقول بحسب نوع الخدمة
        if self.service_type == 'تجديد':
            if not self.previous_passport_copy:
                frappe.throw('نسخة الجواز السابق مطلوبة في حالة التجديد')

        if self.service_type == 'جديد' and self.attach_child:
            required_child = ['child_birth_certificate', 'father_id_card_copy', 'target_passport_image']
            for fn in required_child:
                if not getattr(self, fn):
                    frappe.throw(f'الحقل {fn} مطلوب عند إرفاق طفل في جواز الوالدين')

        if self.service_type == 'تعديل':
            if not self.modification_type:
                frappe.throw('يجب تحديد نوع التعديل')
            if self.modification_type == 'اسم':
                for fn in ['previous_name', 'new_name', 'modification_proof']:
                    if not getattr(self, fn):
                        frappe.throw('حقول الاسم السابق والجديد وإثبات التعديل مطلوبة لتعديل الاسم')
            elif self.modification_type == 'ميلاد':
                for fn in ['previous_birth_date', 'new_birth_date']:
                    if not getattr(self, fn):
                        frappe.throw('حقول تاريخ الميلاد السابق والجديد مطلوبة لتعديل الميلاد')
            elif self.modification_type == 'مهنه':
                for fn in ['previous_occupation', 'new_occupation']:
                    if not getattr(self, fn):
                        frappe.throw('حقول المهنة السابقة والجديدة مطلوبة لتعديل المهنة')

        # تحقق تواريخ التسليم عند تغيير الحالة
        if self.status == 'مسلمة وموجودة في المكتب' and not self.office_delivery_date:
            self.office_delivery_date = today()
        if self.status == 'مسلمة للعميل' and not self.customer_delivery_date:
            self.customer_delivery_date = today()

    def on_submit(self):
        # يمكن إضافة ترحيل قيود أو تكاملات لاحقًا
        pass