frappe.ui.form.on('Passport Application', {
  setup(frm) {
    // يمكن إضافة استعلامات لاحقًا
  },
  refresh(frm) {
    // ضبط تاريخ المعاملة تلقائيًا
    if (!frm.doc.transaction_date) {
      frm.set_value('transaction_date', frappe.datetime.get_today());
    }

    // أزرار الإجراءات حسب الحالة
    if (frm.doc.status === 'لا يوجد رقم طلب') {
      frm.add_custom_button('إجراء معاملة', () => {
        frm.set_value('status', 'غير مسلمة للمكتب');
        frm.save();
      }, 'الإجراءات');
    } else if (frm.doc.status === 'غير مسلمة للمكتب') {
      frm.add_custom_button('إجراء معاملة', () => {
        frm.set_value('status', 'قيد المعاملة');
        frm.save();
      }, 'الإجراءات');
    } else if (frm.doc.status === 'قيد المعاملة') {
      frm.add_custom_button('إجراء معاملة', () => {
        const d = new frappe.ui.Dialog({
          title: 'إجراء طلب',
          fields: [
            { fieldname: 'request_number', label: 'رقم الطلب', fieldtype: 'Data', reqd: true },
            { fieldname: 'request_date', label: 'تأريخ الطلب', fieldtype: 'Date', default: frappe.datetime.get_today(), reqd: true },
            { fieldname: 'request_status', label: 'حالة الطلب', fieldtype: 'Select', options: 'منجزة\nمستنفذة\nمسحوبة\nمنتهية', reqd: true },
          ],
          primary_action_label: 'حفظ',
          primary_action(values) {
            frm.set_value('request_number', values.request_number);
            frm.set_value('request_date', values.request_date);
            frm.set_value('request_status', values.request_status);
            d.hide();
            frm.save();
          }
        });
        d.show();
      }, 'الإجراءات');
    }

    // أزرار التسليم
    if (['قيد المعاملة', 'غير مسلمة للمكتب', 'لا يوجد رقم طلب'].includes(frm.doc.status)) {
      frm.add_custom_button('تسليم للمكتب', () => {
        frm.set_value('status', 'مسلمة وموجودة في المكتب');
        frm.set_value('office_delivery_date', frappe.datetime.get_today());
        frm.save();
      }, 'الإجراءات');
    }
    if (['مسلمة وموجودة في المكتب', 'قيد المعاملة'].includes(frm.doc.status)) {
      frm.add_custom_button('تسليم للعميل', () => {
        frm.set_value('status', 'مسلمة للعميل');
        frm.set_value('customer_delivery_date', frappe.datetime.get_today());
        frm.save();
      }, 'الإجراءات');
    }

    // ضبط القيم الافتراضية من إعدادات النظام (Travel Tourism Settings)
    frappe.call({
      method: 'frappe.db.get_single_value',
      args: { doctype: 'Travel Tourism Settings', field: 'default_company' },
      callback(r) {
        if (r.message && !frm.doc.branch) frm.set_value('branch', r.message);
      }
    });
    frappe.call({
      method: 'frappe.db.get_single_value',
      args: { doctype: 'Travel Tourism Settings', field: 'default_currency' },
      callback(r) {
        if (r.message && !frm.doc.currency) frm.set_value('currency', r.message);
      }
    });
    frappe.call({
      method: 'frappe.db.get_single_value',
      args: { doctype: 'Travel Tourism Settings', field: 'default_cost_center' },
      callback(r) {
        if (r.message && !frm.doc.cost_center) frm.set_value('cost_center', r.message);
      }
    });
  },

  // منطق الحقول المطلوبة حسب نوع الخدمة
  service_type(frm) {
    // تجديد
    frm.set_df_property('previous_passport_copy', 'reqd', frm.doc.service_type === 'تجديد');

    // جديد + إرفاق طفل
    const childReq = frm.doc.service_type === 'جديد' && frm.doc.attach_child;
    ['child_birth_certificate', 'father_id_card_copy', 'target_passport_image']
      .forEach(fn => frm.set_df_property(fn, 'reqd', childReq ? 1 : 0));
  },

  attach_child(frm) {
    const childReq = frm.doc.service_type === 'جديد' && frm.doc.attach_child;
    ['child_birth_certificate', 'father_id_card_copy', 'target_passport_image']
      .forEach(fn => frm.set_df_property(fn, 'reqd', childReq ? 1 : 0));
  },

  modification_type(frm) {
    if (frm.doc.service_type !== 'تعديل') return;

    // اسم
    const isName = frm.doc.modification_type === 'اسم';
    frm.set_df_property('previous_name', 'reqd', isName ? 1 : 0);
    frm.set_df_property('new_name', 'reqd', isName ? 1 : 0);
    frm.set_df_property('modification_proof', 'reqd', isName ? 1 : 0);

    // ميلاد
    const isBirth = frm.doc.modification_type === 'ميلاد';
    frm.set_df_property('previous_birth_date', 'reqd', isBirth ? 1 : 0);
    frm.set_df_property('new_birth_date', 'reqd', isBirth ? 1 : 0);

    // مهنة
    const isOcc = frm.doc.modification_type === 'مهنه';
    frm.set_df_property('previous_occupation', 'reqd', isOcc ? 1 : 0);
    frm.set_df_property('new_occupation', 'reqd', isOcc ? 1 : 0);
  },

  occupation(frm) {
    frm.set_df_property('occupation_proof', 'reqd', frm.doc.occupation ? 1 : 0);
  },

  selling_price(frm) {
    update_amounts(frm);
  },
  paid_amount(frm) {
    update_amounts(frm);
  },
  exchange_rate(frm) {
    update_amounts(frm);
  }
});

function update_amounts(frm) {
  const flt = frappe.utils.flt;
  const selling = flt(frm.doc.selling_price || 0);
  const paid = flt(frm.doc.paid_amount || 0);
  const outstanding = selling - paid;
  frm.set_value('outstanding_amount', outstanding);
}