// navigation.js
document.addEventListener('DOMContentLoaded', () => {

    /* ==============================
       FILTRARE CATEGORII (INDEX)
    ============================== */
    const categoryBtns = document.querySelectorAll('.cat-btn');
    const articles = document.querySelectorAll('.card');

    if (categoryBtns.length > 0 && articles.length > 0) {

        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const selectedCategory = btn.dataset.cat;

                categoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                articles.forEach(article => {
                    const articleCat = article.dataset.categorie;
                    const show =
                        selectedCategory === 'toate' ||
                        articleCat === selectedCategory;

                    article.classList.toggle('hidden', !show);
                });

                if (selectedCategory === 'toate') {
                    localStorage.removeItem('selectedCategory');
                } else {
                    localStorage.setItem('selectedCategory', selectedCategory);
                }
            });
        });

        // restore categorie salvată
        const savedCategory = localStorage.getItem('selectedCategory');
        if (savedCategory) {
            const savedBtn = document.querySelector(
                `.cat-btn[data-cat="${savedCategory}"]`
            );
            if (savedBtn) savedBtn.click();
        }
    }

});
