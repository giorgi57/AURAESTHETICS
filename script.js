const translations = {
    ka: {
        heroTitle: 'აღმოაჩინე შენი <br> <span>ბუნებრივი</span> სილამაზე',
        heroBtn: 'ჩვენი სერვისები',
        secTitle: 'პროცედურები',
        techLabel: 'აპარატი:', priceLabel: 'ფასი:', bookBtn: 'ჩაწერა',
        footerAbout: 'თქვენი სილამაზე ჩვენი პრიორიტეტია. გვესტუმრეთ და იგრძენით ნამდვილი ფუფუნება.',
        footerContact: 'კონტაქტი', footerSocial: 'გამოგვყევით', details: 'ვრცლად',
        services: [
            { id: 'facial', t: 'სახის მოვლა', p: '80 ₾-დან', d: 'კანის ღრმა წმენდა და რეგენერაცია საუკეთესო შედეგით.', tech: 'HydraFacial Elite', images: ['https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800', 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800', 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800'] },
            { id: 'laser', t: 'ლაზერული ეპილაცია', p: '25 ₾-დან', d: 'უმტკივნეულო და ეფექტური ეპილაცია Cynosure-ის აპარატით.', tech: 'Cynosure Apogee+', images: ['https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800', 'https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=800'] },
            { id: 'massage', t: 'მასაჟი', p: '60 ₾-დან', d: 'სარელაქსაციო მასაჟი სხეულისა და გონების სიმშვიდისთვის.', tech: 'Swedish Therapy', images: ['https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800',  'https://images.unsplash.com/photo-1519824141121-b9767426e071?q=80&w=800'] },
            { id: 'filler', t: 'ინექციები', p: '200 ₾-დან', d: 'ტუჩის კონტური და ნაოჭების შევსება უმაღლესი ხარისხის პრეპარატებით.', tech: 'Juvederm / Stylage', images: ['https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800', 'https://images.unsplash.com/photo-1596199050105-6d5d32222916?q=80&w=800'] }
        ]
    },
    en: {
        heroTitle: 'Discover Your <br> <span>Natural</span> Beauty',
        heroBtn: 'Our Services',
        secTitle: 'Treatments',
        techLabel: 'Equipment:', priceLabel: 'Price:', bookBtn: 'Book Now',
        footerAbout: 'Your beauty is our priority. Visit us and experience true luxury.',
        footerContact: 'Contact', footerSocial: 'Follow Us', details: 'Details',
        services: [
            { id: 'facial', t: 'Facial Care', p: 'From 80 ₾', d: 'Deep skin cleansing and regeneration for the best results.', tech: 'HydraFacial Elite', images: ['https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800', 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800'] },
            { id: 'laser', t: 'Laser Epilation', p: 'From 25 ₾', d: 'Painless and effective hair removal with Cynosure technology.', tech: 'Cynosure Apogee+', images: ['https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800', 'https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=800'] },
            { id: 'massage', t: 'Massage', p: 'From 60 ₾', d: 'Relaxing massage for body and mind tranquility.', tech: 'Swedish Therapy', images: ['https://images.unsplash.com/photo-1544161515-4ae6ce6ca8b8?q=80&w=800', 'https://images.unsplash.com/photo-1519824141121-b9767426e071?q=80&w=800'] },
            { id: 'filler', t: 'Injections', p: 'From 200 ₾', d: 'Lip augmentation and wrinkle correction with premium fillers.', tech: 'Juvederm / Stylage', images: ['https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800', 'https://images.unsplash.com/photo-1596199050105-6d5d32222916?q=80&w=800'] }
        ]
    },
    ru: {
        heroTitle: 'Откройте свою <br> <span>Естественную</span> красоту',
        heroBtn: 'Наши услуги',
        secTitle: 'Процедуры',
        techLabel: 'Аппарат:', priceLabel: 'Цена:', bookBtn: 'Записаться',
        footerAbout: 'Ваша красота — наш приоритет. Почувствуйте истинную роскошь.',
        footerContact: 'Контакты', footerSocial: 'Соцсети', details: 'Подробнее',
        services: [
            { id: 'facial', t: 'Уход за лицом', p: 'от 80 ₾', d: 'Глубокое очищение и регенерация кожи для лучших результатов.', tech: 'HydraFacial Elite', images: ['https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800', 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800'] },
            { id: 'laser', t: 'Лазерная эпиляция', p: 'от 25 ₾', d: 'Безболезненное и эффективное удаление волос.', tech: 'Cynosure Apogee+', images: ['https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800', 'https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=800'] },
            { id: 'massage', t: 'Массаж', p: 'от 60 ₾', d: 'Расслабляющий массаж для спокойствия тела и души.', tech: 'Шведская терапия', images: ['https://images.unsplash.com/photo-1544161515-4ae6ce6ca8b8?q=80&w=800', 'https://images.unsplash.com/photo-1519824141121-b9767426e071?q=80&w=800'] },
            { id: 'filler', t: 'Инъекции', p: 'от 200 ₾', d: 'Контур губ и коррекция морщин препаратами премиум-класса.', tech: 'Juvederm / Stylage', images: ['https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800', 'https://images.unsplash.com/photo-1596199050105-6d5d32222916?q=80&w=800'] }
        ]
    }
};

let currentLang = 'ka';
let slideIndex = 0;

function changeLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText.toLowerCase() === lang);
    });

    const t = translations[lang];
    document.getElementById('hero-title').innerHTML = t.heroTitle;
    document.getElementById('hero-btn').innerText = t.heroBtn;
    document.getElementById('sec-title').innerText = t.secTitle;
    document.getElementById('footer-about').innerText = t.footerAbout;
    document.getElementById('footer-contact-title').innerText = t.footerContact;
    document.getElementById('footer-social-title').innerText = t.footerSocial;
    document.getElementById('m-tech-label').innerText = t.techLabel;
    document.getElementById('m-price-label').innerText = t.priceLabel;
    document.getElementById('modal-book-btn').innerText = t.bookBtn;

    renderCards();
}

function renderCards() {
    const container = document.getElementById('service-container');
    container.innerHTML = translations[currentLang].services.map(s => `
        <div class="service-card" onclick="openModal('${s.id}')">
            <div class="service-img" style="background-image: url('${s.images[0]}')"></div>
            <div class="service-info">
                <h3>${s.t}</h3>
                <p class="price-tag">${s.p}</p>
                <span style="color:var(--gold); font-weight:bold; font-size:0.8rem;">${translations[currentLang].details} <i class="fas fa-arrow-right"></i></span>
            </div>
        </div>
    `).join('');
}

function openModal(id) {
    const s = translations[currentLang].services.find(item => item.id === id);
    slideIndex = 0;
    
    document.getElementById('modal-title').innerText = s.t;
    document.getElementById('modal-desc').innerText = s.d;
    document.getElementById('modal-tech').innerText = s.tech;
    document.getElementById('modal-price').innerText = s.p;

    const slidesCont = document.getElementById('modal-slides');
    const dotsCont = document.getElementById('slide-dots');
    
    slidesCont.innerHTML = s.images.map(img => `<div class="slide-img" style="background-image: url('${img}')"></div>`).join('');
    dotsCont.innerHTML = s.images.map((_, i) => `<span class="dot ${i===0?'active':''}" onclick="setSlide(${i})"></span>`).join('');
    
    updateSlidePos();
    document.getElementById('service-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function moveSlide(n) {
    const slides = document.querySelectorAll('.slide-img');
    slideIndex = (slideIndex + n + slides.length) % slides.length;
    updateSlidePos();
}

function setSlide(i) {
    slideIndex = i;
    updateSlidePos();
}

function updateSlidePos() {
    const container = document.getElementById('modal-slides');
    container.style.transform = `translateX(-${slideIndex * 100}%)`;
    document.querySelectorAll('.dot').forEach((dot, i) => dot.classList.toggle('active', i === slideIndex));
}

function closeModal() {
    document.getElementById('service-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

window.onclick = (e) => { if(e.target.id === 'service-modal') closeModal(); }

document.getElementById('theme-toggle').onclick = function() {
    document.body.classList.toggle('dark-mode');
    this.innerHTML = document.body.classList.contains('dark-mode') ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
};

// Initial Render
changeLanguage('ka');