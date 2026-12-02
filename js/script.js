// подсветка активного пункта меню при прокрутке
const sections = document.querySelectorAll('section[id]');
const menuLinks = document.querySelectorAll('.menu-link');
const upBtn = document.getElementById('upBtn');

window.addEventListener('scroll', () => {
    let currentId = 'top';

    sections.forEach(sec => {
        const top = sec.offsetTop - 160;
        if (window.scrollY >= top) {
            currentId = sec.getAttribute('id');
        }
    });

    menuLinks.forEach(link => {
        link.classList.remove('menu-link_active');
        if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('menu-link_active');
        }
    });

    if (upBtn) {
        if (window.scrollY > 400) {
            upBtn.classList.add('up_visible');
        } else {
            upBtn.classList.remove('up_visible');
        }
    }
});

// надёжный плавный скролл наверх по кнопке «наверх» и «главная»
const topLinks = document.querySelectorAll('a[href="#top"]');
topLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// маска ввода телефона
const phoneInput = document.getElementById('userPhone');

if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let digits = e.target.value.replace(/\D/g, '');
        if (!digits) {
            e.target.value = '';
            return;
        }
        if (digits[0] === '8' || digits[0] === '7') {
            digits = '7' + digits.slice(1);
        } else {
            digits = '7' + digits;
        }
        digits = digits.slice(0, 11);

        let formatted = '+7';
        if (digits.length > 1) formatted += ' (' + digits.slice(1, 4);
        if (digits.length >= 4) formatted += ') ' + digits.slice(4, 7);
        if (digits.length >= 7) formatted += '-' + digits.slice(7, 9);
        if (digits.length >= 9) formatted += '-' + digits.slice(9, 11);
        e.target.value = formatted;
    });
}

// обработка формы и модальное окно
const joinForm = document.getElementById('joinForm');
const modal = document.getElementById('modal');
const modalText = document.getElementById('modalText');
const modalClose = document.getElementById('modalClose');

if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('userName').value.trim();
        const phone = phoneInput.value.trim();

        if (phone.replace(/\D/g, '').length < 11) {
            alert('Введите корректный номер телефона.');
            return;
        }

        modalText.textContent = `Спасибо, ${name}! Ваша заявка в медиацентр «МедиаКом» отправлена. Мы свяжемся с вами по номеру ${phone}.`;
        modal.classList.add('modal_open');
        joinForm.reset();
    });
}

if (modalClose) {
    modalClose.addEventListener('click', () => {
        modal.classList.remove('modal_open');
    });
}

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('modal_open');
        }
    });
}

// плавное появление элементов при скролле
const animatedItems = document.querySelectorAll(
    '.section-banner, .about__card, .line-item, .wrap-item, .wrap__item, .footer__inner'
);

animatedItems.forEach((item) => {
    item.classList.add('reveal');
});

const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            obs.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

animatedItems.forEach((item) => observer.observe(item));
