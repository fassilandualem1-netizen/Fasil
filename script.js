const groupMembers = [
    { name: "Abenezer Eshetu", id: "0134/25", photo: "profile.jpg", email: "abenezereshetu15@gmail.com" },
    { name: "Fassil Andualem", id: "0135/25", photo: "fasil.jpg", email: "fassilandualem1@gmail.com" },
    { name: "Marta Hayelom", id: "0248/25", photo: "marta.jpg", email: "martahayelom@gmail.com" },
    { name: "Yonas Asfaw", id: "0137/25", photo: "yonas.jpg", email: "yonasasfaw271@gmail.com" },
    { name: "Leul", id: "0138/25", photo: "luel.jpg", email: "leul1@gmail.com" },
    { name: "Natnael Debebe", id: "0260/25", photo: "nati.jpg", email: "natnaeldebebe34@gmail.com" },
    { name: "Sumeya Ziyad", id: "0375/25", photo: "sumeya.jpg", email: "sumeyaziyad@gmail.com" },
    { name: "Yeabsra Mekonen", id: "0141/25", photo: "yeabsra.jpg", email: "yeabsramekonen9@gmail.com" }
];

const navLinks = document.querySelectorAll('.sidebar-nav a');
const sections = document.querySelectorAll('.portal-section');
const memberCards = document.querySelectorAll('.member-card');
const emailLink = document.getElementById('student-email-link');
const emailStatus = document.getElementById('contact-email-status');

function selectMember(index) {
    const member = groupMembers[index];
    if (!member) return;

    document.getElementById('header-title').textContent = `Welcome, ${member.name}`;

    const profilePhoto = document.getElementById('student-photo');
    profilePhoto.src = member.photo;
    profilePhoto.alt = `${member.name} profile`;
    document.getElementById('student-card-name').textContent = member.name;
    document.getElementById('student-id').textContent = member.id;
    document.getElementById('student-fullname').textContent = member.name;

    document.getElementById('contact-student-name').textContent = member.name;
    emailLink.href = `mailto:${member.email}`;
    document.getElementById('student-email-text').textContent = member.email;
    emailLink.hidden = false;
    emailStatus.hidden = true;

    memberCards.forEach(card => card.classList.remove('active-member'));
    if (memberCards[index]) memberCards[index].classList.add('active-member');
}

function showSection(targetId, updateHash = true) {
    sections.forEach(sec => sec.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));

    const sectionId = targetId.startsWith('#') ? targetId.slice(1) : targetId;
    const activeSection = document.getElementById(sectionId);
    const activeLink = document.querySelector(`.sidebar-nav a[href="#${sectionId}"]`);

    if (activeSection) activeSection.classList.add('active');
    if (activeLink) {
        activeLink.classList.add('active');
        activeLink.setAttribute('aria-current', 'page');
    }

    navLinks.forEach(link => {
        if (link !== activeLink) link.removeAttribute('aria-current');
    });

    if (updateHash && window.location.hash !== `#${sectionId}`) {
        window.history.pushState(null, '', `#${sectionId}`);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        showSection(link.getAttribute('href'));
    });
});

document.querySelectorAll('.btn-member-profile').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const index = Number(btn.getAttribute('data-member'));
        selectMember(index);
        showSection('#profile');
    });
});

document.querySelectorAll('.btn-member-contact').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const index = Number(btn.getAttribute('data-member'));
        selectMember(index);
        showSection('#contact');
    });
});

document.querySelectorAll('img').forEach(image => {
    const useFallback = () => {
        if (image.src.endsWith('avatar.svg')) return;
        image.src = 'avatar.svg';
        image.alt = 'Default profile avatar';
    };

    image.addEventListener('error', useFallback);
    if (image.complete && image.naturalWidth === 0) useFallback();
});

memberCards.forEach(card => {
    const image = card.querySelector('.member-avatar-img');
    if (image?.dataset.photo) image.src = image.dataset.photo;
});

window.addEventListener('popstate', () => {
    const target = window.location.hash || '#home';
    const sectionId = target.slice(1);
    showSection(document.getElementById(sectionId) ? target : '#home', false);
});

selectMember(0);
const initialSection = document.getElementById(window.location.hash.slice(1));
showSection(initialSection ? window.location.hash : '#home', false);
