(function () {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    var WHATSAPP_NUMBER = '201515144353';
    var form = document.getElementById('travel-permit-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        var name = document.getElementById('tp-name').value.trim();
        var governorate = document.getElementById('tp-governorate').value.trim();
        var phone = document.getElementById('tp-phone').value.trim();
        var travelDate = document.getElementById('tp-travel-date').value;
        var dateDisplay = travelDate;
        if (travelDate) {
            var p = travelDate.split('-');
            if (p.length === 3) {
                dateDisplay = p[2] + '/' + p[1] + '/' + p[0];
            }
        }

        var lines = [
            'طلب إذن سفر — التمني',
            '',
            'الاسم: ' + name,
            'المحافظة: ' + governorate,
            'رقم التليفون: ' + phone,
            'تاريخ السفر: ' + dateDisplay
        ];
        var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
        window.open(url, '_blank', 'noopener,noreferrer');
    });
})();
