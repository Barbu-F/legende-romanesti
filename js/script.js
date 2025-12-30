document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       1. DATA CURENTĂ
    =============================== */
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        dateElement.textContent = new Date().toLocaleDateString('ro-RO', options);
    }

    /* ===============================
       2. FILTRARE CATEGORII (INDEX)
    =============================== */
    const categoryBtns = document.querySelectorAll('.cat-btn');
    const cards = document.querySelectorAll('.card');

    if (categoryBtns.length > 0 && cards.length > 0) {

        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {

                categoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const category = btn.dataset.cat;

                cards.forEach(card => {
                    const show =
                        category === 'toate' ||
                        card.dataset.categorie === category;

                    card.classList.toggle('hidden', !show);
                });

                checkEmptyResults();
            });
        });

        function checkEmptyResults() {
            const noResults = document.getElementById('noResults');
            if (!noResults) return;

            const visibleCards = document.querySelectorAll('.card:not(.hidden)');
            noResults.style.display = visibleCards.length === 0 ? 'block' : 'none';
        }
    }

    /* ===============================
       3. SEARCH (INDEX)
    =============================== */
    const searchInput = document.getElementById('searchInput');

    if (searchInput && cards.length > 0) {

        function normalizeText(text) {
            return text
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "");
        }

        searchInput.addEventListener('input', (e) => {
            const value = normalizeText(e.target.value);

            cards.forEach(card => {
                const titleEl = card.querySelector('h2, h3');
                const descEl = card.querySelector('p');

                if (!titleEl || !descEl) return;

                const title = normalizeText(titleEl.textContent);
                const desc = normalizeText(descEl.textContent);

                const show = title.includes(value) || desc.includes(value);
                card.classList.toggle('hidden', !show);
            });
        });
    }

    /* ===============================
       4. MOBILE MENU (GLOBAL)
    =============================== */
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

});
