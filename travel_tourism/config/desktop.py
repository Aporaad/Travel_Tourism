from frappe import _

def get_data():
    return [
        {
            "label": _("Travel & Tourism"),
            "icon": "fa fa-plane",
            "items": [
                {"type": "doctype", "name": "Passport Application", "label": _("Passport Applications"), "description": _("إدارة معاملات الجوازات")},
                {"type": "doctype", "name": "Visa Application", "label": _("Visa Applications"), "description": _("إدارة التأشيرات")},
                {"type": "doctype", "name": "Ticket", "label": _("Tickets"), "description": _("إدارة التذاكر")},
                {"type": "doctype", "name": "Flight and Transport", "label": _("Flights & Transport"), "description": _("الرحلات الجوية والنقل البري")},
                {"type": "doctype", "name": "Insurance", "label": _("Insurances"), "description": _("التأمينات")},
                {"type": "doctype", "name": "Hajj & Umrah", "label": _("Hajj & Umrah"), "description": _("الحج والعمرة")},
                {"type": "doctype", "name": "Hotel Booking", "label": _("Hotel Bookings"), "description": _("حجوزات فندقية")},
                {"type": "doctype", "name": "Local Service", "label": _("Local Services"), "description": _("خدمات محلية")},
                {"type": "doctype", "name": "External Service", "label": _("External Services"), "description": _("خدمات خارجية")},
                {"type": "doctype", "name": "Quotation", "label": _("Quotations"), "description": _("عروض أسعار")},
                {"type": "doctype", "name": "Temporary Offer", "label": _("Temporary Offers"), "description": _("عروض مؤقتة")},
                {"type": "doctype", "name": "Clients and Agents", "label": _("Clients / Agents"), "description": _("قائمة العملاء والوكلاء")},
                {"type": "doctype", "name": "Other Service", "label": _("Other Services"), "description": _("خدمات أخرى")},
                {"type": "doctype", "name": "Our Services and Designs", "label": _("Our Services & Designs"), "description": _("خدماتنا والتصاميم")},
                {"type": "doctype", "name": "Travel Tourism Settings", "label": _("Settings"), "description": _("تنسيقات")},
                {"type": "doctype", "name": "Sales Invoice", "label": _("Accounts - Sales Invoice"), "description": _("الحسابات")},
                {"type": "page", "name": "discover_world", "label": _("تعرف على العالم"), "description": _("خريطة تفاعلية للعالم")}
            ],
        }
    ]