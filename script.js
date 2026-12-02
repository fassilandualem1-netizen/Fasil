const navLinks = document.querySelectorAll('.sidebar-nav a');
const sections = document.querySelectorAll('.portal-section');

function showSection(targetId) {
    // Hide all sections & remove active state from all links
    sections.forEach(sec => sec.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));

    // Show the selected section & highlight its sidebar button
    const activeSection = document.querySelector(targetId);
    const activeLink = document.querySelector(`.sidebar-nav a[href="${targetId}"]`);

    if (activeSection) activeSection.classList.add('active');
    if (activeLink) activeLink.classList.add('active');

    // Reset scroll to the top of the page
    window.scrollTo({ top: 0, behavior: 'instant' });
}

// Handle sidebar clicks
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        showSection(targetId);
    });
}); // <-- እዚህ ጋር ')' ተስተካክሏል

// Show Profile by default when the page loads
showSection('#profile');
