(function () {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    var WHATSAPP_NUMBER = '201515144353';
    var form = document.getElementById('limousine-form');
    if (!form) return;

    function formatDMY(iso) {
        if (!iso) return '';
        var p = iso.split('-');
        return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso;
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        var name = document.getElementById('lm-name').value.trim();
        var governorate = document.getElementById('lm-governorate').value.trim();
        var phone = document.getElementById('lm-phone').value.trim();
        var fromCountry = document.getElementById('lm-from').value.trim();
        var toCountry = document.getElementById('lm-to').value.trim();
        var dateVal = document.getElementById('lm-date').value;
        var timeVal = document.getElementById('lm-time').value;
        var passengers = document.getElementById('lm-passengers').value;

        var lines = [
            'طلب خدمة لاموزين — التمني',
            '',
            'الاسم: ' + name,
            'المحافظة: ' + governorate,
            'رقم التليفون: ' + phone,
            'من بلد: ' + fromCountry,
            'إلى بلد: ' + toCountry,
            'التاريخ: ' + formatDMY(dateVal),
            'وقت الموعد: ' + timeVal,
            'عدد الركاب: ' + passengers
        ];
        var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
        window.open(url, '_blank', 'noopener,noreferrer');
    });
})();
