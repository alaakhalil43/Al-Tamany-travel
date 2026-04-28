(function () {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    var WHATSAPP_NUMBER = '201515144353';

    var modal = document.getElementById('visa-request-modal');
    var form = document.getElementById('visa-request-form');
    if (!modal || !form) return;

    function closeMobileNav() {
        var hamburger = document.querySelector('.hamburger');
        var navMenu = document.querySelector('.nav-menu');
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
    }

    function openModal(preselectCountry) {
        var countrySelect = document.getElementById('visa-country');
        if (countrySelect) {
            if (preselectCountry) {
                var ok = false;
                for (var i = 0; i < countrySelect.options.length; i++) {
                    if (countrySelect.options[i].value === preselectCountry) {
                        ok = true;
                        break;
                    }
                }
                countrySelect.value = ok ? preselectCountry : '';
                if (!ok) countrySelect.selectedIndex = 0;
            } else {
                countrySelect.selectedIndex = 0;
            }
        }
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        closeMobileNav();
        var first = form.querySelector('input:not([type="hidden"])');
        if (first) first.focus();
    }

    function closeModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.visa-modal-trigger').forEach(function (el) {
        el.addEventListener(
            'click',
            function (e) {
                e.preventDefault();
                var pre = el.getAttribute('data-visa-country');
                openModal(pre ? pre.trim() : null);
            },
            true
        );
    });

    modal.querySelectorAll('[data-close-visa-modal]').forEach(function (el) {
        el.addEventListener('click', function () {
            closeModal();
        });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        var name = document.getElementById('visa-name').value.trim();
        var governorate = document.getElementById('visa-governorate').value.trim();
        var phone = document.getElementById('visa-phone').value.trim();
        var country = document.getElementById('visa-country').value;

        var lines = [
            'طلب تأشيرة — التمني',
            '',
            'الاسم: ' + name,
            'المحافظة: ' + governorate,
            'رقم التليفون: ' + phone,
            'البلد المطلوبة التأشيرة: ' + country
        ];
        var text = lines.join('\n');
        var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);

        closeModal();
        window.open(url, '_blank', 'noopener,noreferrer');
    });
})();
