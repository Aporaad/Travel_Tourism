frappe.pages['discover_world'].on_page_load = function(wrapper) {
    var page = frappe.ui.make_app_page({
        parent: wrapper,
        title: __('تعرف على العالم'),
        single_column: true
    });
    $(wrapper).append('<div style="padding:16px">' + __('خريطة تفاعلية ستتم إضافتها لاحقاً. اختر دولة لمعرفة التفاصيل.') + '</div>');
};