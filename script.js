document.addEventListener('DOMContentLoaded', function () {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.main-nav a');
    const backToTopButton = document.getElementById('back-to-top');

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        {
            threshold: 0.2,
        }
    );

    sections.forEach(section => observer.observe(section));

    const sectionMap = Array.from(sections).reduce((map, section) => {
        map[section.id] = section;
        return map;
    }, {});

    function updateActiveNav() {
        const offset = window.innerHeight / 3;
        let currentId = 'hero';

        sections.forEach(section => {
            const top = section.getBoundingClientRect().top;
            if (top <= offset) {
                currentId = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle(link.getAttribute('href') === `#${currentId}`);
            if (link.getAttribute('href') === `#${currentId}`) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    function toggleBackToTopButton() {
        if (window.pageYOffset > 350) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    }

    window.addEventListener('scroll', () => {
        updateActiveNav();
        toggleBackToTopButton();
    });

    backToTopButton.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });
});