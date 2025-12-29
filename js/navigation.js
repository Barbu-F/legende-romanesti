// navigation.js - Navigație și filtrare

document.addEventListener('DOMContentLoaded', function() {
    // Filtrare categorie
    function initCategoryFilter() {
        const categoryBtns = document.querySelectorAll('.cat-btn');
        const articles = document.querySelectorAll('.card');
        
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const selectedCategory = this.getAttribute('data-cat');
                
                // Update active button
                categoryBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Filter articles
                articles.forEach(article => {
                    if (selectedCategory === 'toate' || article.getAttribute('data-categorie') === selectedCategory) {
                        article.classList.remove('hidden');
                    } else {
                        article.classList.add('hidden');
                    }
                });
                
                // Save to localStorage
                if (selectedCategory !== 'toate') {
                    localStorage.setItem('selectedCategory', selectedCategory);
                } else {
                    localStorage.removeItem('selectedCategory');
                }
            });
        });
        
        // Load saved category
        const savedCategory = localStorage.getItem('selectedCategory');
        if (savedCategory) {
            const savedBtn = document.querySelector(`.cat-btn[data-cat="${savedCategory}"]`);
            if (savedBtn) {
                savedBtn.click();
            }
        }
    }

    initCategoryFilter();
});