document.addEventListener("DOMContentLoaded", () => {
    
    // 1. DATA CURENTĂ (Sus in header)
    const dateElement = document.getElementById('currentDate');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = new Date().toLocaleDateString('ro-RO', options);

    // 2. DARK MODE
    const toggle = document.getElementById("checkbox");
    const currentTheme = localStorage.getItem("theme");

    if (currentTheme) {
        document.documentElement.setAttribute("data-theme", currentTheme);
        if (currentTheme === "dark") {
            toggle.checked = true;
        }
    }

    toggle.addEventListener("change", (e) => {
        if (e.target.checked) {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.setAttribute("data-theme", "light");
            localStorage.setItem("theme", "light");
        }
    });

    // 3. FILTRARE CATEGORII
    const categoryBtns = document.querySelectorAll('.cat-btn');
    const cards = document.querySelectorAll('.card');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            categoryBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            const category = btn.getAttribute('data-cat');

            cards.forEach(card => {
                if (category === 'toate' || card.getAttribute('data-categorie') === category) {
                    card.classList.remove('hidden');
                    // Reset styling pentru primul articol dacă e filtrat
                    // (Opțional: lăsăm CSS-ul să se ocupe de layout)
                } else {
                    card.classList.add('hidden');
                }
            });
            
            checkEmptyResults();
        });
    });

    // 4. SEARCH BAR (Fără diacritice)
    const searchInput = document.getElementById('searchInput');
    
    function normalizeText(text) {
        return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    searchInput.addEventListener('input', (e) => {
        const value = normalizeText(e.target.value);

        cards.forEach(card => {
            const title = normalizeText(card.querySelector('h2, h3').textContent);
            const desc = normalizeText(card.querySelector('p').textContent);

            if (title.includes(value) || desc.includes(value)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
        checkEmptyResults();
    });

    function checkEmptyResults() {
        const visibleCards = document.querySelectorAll('.card:not(.hidden)');
        const noResults = document.getElementById('noResults');
        if(visibleCards.length === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    }

    // 5. MOBILE MENU
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
});