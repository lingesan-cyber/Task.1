document.addEventListener('DOMContentLoaded', () => {
    const backToTop = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = Array.from(document.querySelectorAll('main section[id], header[id]'));

    function updateActive() {
        if (!sections.length) return;
        let currentId = sections[0].id;
        for (let i = 0; i < sections.length; i++) {
            const sec = sections[i];
            const offsetTop = sec.offsetTop - 120; // account for header
            if (window.scrollY >= offsetTop) {
                currentId = sec.id;
            }
        }
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + currentId));
    }

    function onScroll() {
        if (!backToTop) return;
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
        updateActive();
    }

    // Back to top click
    if (backToTop) {
        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Smooth-scroll for internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const href = a.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                try { history.replaceState(null, '', href); } catch (err) { /* ignore */ }
            }
        });
    });

    // initial update
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateActive);
});
