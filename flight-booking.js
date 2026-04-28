(function () {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    var WHATSAPP_NUMBER = '201515144353';
    var form = document.getElementById('flight-booking-form');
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

        var dateFrom = document.getElementById('fb-date-from').value;
        var dateTo = document.getElementById('fb-date-to').value;
        if (dateFrom && dateTo && dateTo < dateFrom) {
            alert('تاريخ «إلى» يجب أن يكون بعد أو يساوي تاريخ «من».');
            document.getElementById('fb-date-to').focus();
            return;
        }

        var name = document.getElementById('fb-name').value.trim();
        var governorate = document.getElementById('fb-governorate').value.trim();
        var phone = document.getElementById('fb-phone').value.trim();
        var airportFrom = document.getElementById('fb-airport-from').value.trim();
        var airportTo = document.getElementById('fb-airport-to').value.trim();
        var tripInput = form.querySelector('input[name="trip_type"]:checked');
        var tripLabel = tripInput && tripInput.value === 'roundtrip' ? 'ذهاب وعودة' : 'ذهاب فقط';

        var lines = [
            'طلب حجز طيران — التمني',
            '',
            'الاسم: ' + name,
            'المحافظة: ' + governorate,
            'رقم التليفون: ' + phone,
            'من مطار: ' + airportFrom,
            'إلى مطار: ' + airportTo,
            'تاريخ السفر من: ' + formatDMY(dateFrom),
            'تاريخ السفر إلى: ' + formatDMY(dateTo),
            'نوع الرحلة: ' + tripLabel
        ];
        var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
        window.open(url, '_blank', 'noopener,noreferrer');
    });
})();
