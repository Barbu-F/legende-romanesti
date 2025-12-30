    // Funcționalități specifice pentru pagina de articol
    document.addEventListener("DOMContentLoaded", () => {
      let currentArticleCategory = 'evul-mediu'; // Schimbat din 'legende' în 'evul-mediu' pentru Castelul Bran
      let isShowingCategoryArticles = false;

      // 1. Setează categoria din URL sau din atributul data-categorie
      function setCategoryFromArticle() {
        // Verifică dacă există un atribut data-categorie în body sau container
        const articleContainer = document.querySelector('.article-container');
        const categoryFromData = articleContainer ? articleContainer.getAttribute('data-categorie') : null;
        
        // Sau poți extrage din URL
        const urlParams = new URLSearchParams(window.location.search);
        const categoryFromUrl = urlParams.get('cat');
        
        // Determină categoria
        currentArticleCategory = categoryFromData || categoryFromUrl || 'evul-mediu';
        
        // Actualizează breadcrumb și tag-ul categoriei
        const breadcrumbCategory = document.getElementById('breadcrumbCategory');
        const categoryTag = document.getElementById('articleCategoryTag');
        
        if (breadcrumbCategory && categoryTag) {
          const categoryName = getCategoryName(currentArticleCategory);
          breadcrumbCategory.textContent = categoryName;
          categoryTag.textContent = categoryName;
          
          // Adaugă atributul categoriei la container pentru filtrare
          if (articleContainer) {
            articleContainer.setAttribute('data-categorie', currentArticleCategory);
          }
        }
      }
      
      // 2. Funcție helper pentru numele categoriilor
      function getCategoryName(categoryKey) {
        const categoryNames = {
          'istorie-antica': 'Istorie Antică',
          'evul-mediu': 'Evul Mediu',
          'epoca-moderna': 'Epoca Modernă',
          'romania-contemporana': 'România Contemporană',
          'legende': 'Legende & Mituri',
          'toate': 'Toate Categoriile'
        };
        return categoryNames[categoryKey] || 'Categorie';
      }

      // 3. Actualizează data curentă pentru articol
      function setArticleDate() {
        const dateElement = document.getElementById('articleDate');
        if (dateElement) {
          const options = { year: 'numeric', month: 'long', day: 'numeric' };
          dateElement.textContent = new Date().toLocaleDateString('ro-RO', options);
        }
      }
      
      // 4. Funcție pentru afișarea articolelor din aceeași categorie
      function loadSameCategoryArticles() {
        const container = document.getElementById('sameCategoryArticles');
        if (!container) return;
        
        // Simulează date pentru articole din aceeași categorie
        const sameCategoryArticles = [
          { 
            title: "Legenda Mesterului Manole", 
            category: currentArticleCategory, 
            link: "articol-manole.html", 
            description: "Povestea clădirii Mănăstirii Curtea de Argeș",
            readTime: "4 min",
            views: "2.345"
          },
          { 
            title: "Vlad Țepeș: Omul și legenda", 
            category: 'evul-mediu', 
            link: "articol-tepes.html", 
            description: "Adevărul istoric și legendele care au creat mitul Dracula",
            readTime: "8 min",
            views: "3.210"
          },
          { 
            title: "Cetăți medievale din Transilvania", 
            category: 'evul-mediu', 
            link: "articol-cetati.html", 
            description: "Fortificațiile care au apărat granițele Transilvaniei",
            readTime: "6 min",
            views: "1.890"
          }
        ];
        
        // Generează HTML pentru articolele din aceeași categorie
        sameCategoryArticles.forEach(article => {
          const articleEl = document.createElement('div');
          articleEl.style.cssText = 'flex: 1; min-width: 200px; max-width: 300px; background: var(--card-bg); padding: 20px; border-radius: 8px; border: 1px solid var(--border-color);';
          articleEl.innerHTML = `
            <a href="${article.link}" style="text-decoration: none; color: inherit;">
              <h4 style="margin: 0 0 10px 0; font-size: 1.1rem; color: var(--primary-color);">${article.title}</h4>
              <p style="margin: 0 0 10px 0; font-size: 0.9rem; color: var(--text-color);">${article.description}</p>
              <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: #666;">
                <span>${article.readTime}</span>
                <span>${article.views} viz.</span>
              </div>
            </a>
          `;
          container.appendChild(articleEl);
        });
      }

      // 5. Funcție pentru afișarea articolelor din categoria selectată
      function showCategoryArticles(category) {
        if (category === 'toate') {
          // Pentru "toate", arată articole din toate categoriile
          loadAllArticles();
        } else {
          // Pentru o categorie specifică, arată doar articolele din acea categorie
          loadCategoryArticles(category);
        }
        
        // Actualizează UI
        isShowingCategoryArticles = true;
        document.getElementById('categoryArticlesContainer').classList.add('active');
        document.getElementById('articleMainContent').style.display = 'none';
        document.getElementById('currentCategoryName').textContent = getCategoryName(category);
        
        // Actualizează titlul din URL fără a reîncărca pagina
        history.pushState({ category: category }, '', `?cat=${category}`);
        
        // Scroll la începutul secțiunii
        document.getElementById('categoryArticlesContainer').scrollIntoView({ behavior: 'smooth' });
      }

      // 6. Funcție pentru încărcarea articolelor dintr-o anumită categorie
      function loadCategoryArticles(category) {
        const container = document.getElementById('categoryArticlesGrid');
        if (!container) return;
        
        // Șterge conținutul anterior
        container.innerHTML = '';
        
        // Simulează date pentru articole (în producție acestea ar veni dintr-o bază de date)
        const allArticles = [
          { 
            id: 1, 
            title: "Castelul Bran: Între crestele Carpaților și mitul lui Dracula", 
            category: 'evul-mediu', 
            link: 'articol_castelul_bran.html', 
            image: 'images/Castelul-Bran-shutterstock-3-3323005901.jpg',
            description: 'Acolo, între crestele Carpaților, veghează tăcut asupra trecătorii un castel de piatră și mit.',
            date: '15 Martie 2025',
            readTime: '5 min'
          },
          { 
            id: 2, 
            title: "Dacii și legendele lor", 
            category: 'istorie-antica', 
            link: 'articol-daci.html', 
            image: 'images/daci-2331495643.jpg',
            description: 'Civilizația dacică și miturile care au supraviețuit până în zilele noastre.',
            date: '10 Martie 2025',
            readTime: '7 min'
          },
          { 
            id: 3, 
            title: "Vlad Țepeș: Omul și legenda", 
            category: 'evul-mediu', 
            link: 'articol-tepes.html', 
            image: 'images/tepes.jpg',
            description: 'Adevărul istoric și legendele care au creat mitul Dracula.',
            date: '5 Martie 2025',
            readTime: '8 min'
          },
          { 
            id: 4, 
            title: "Revoluția din 1989", 
            category: 'romania-contemporana', 
            link: 'articol-revolutie.html', 
            image: 'images/revolutie.jpg',
            description: 'Evenimentele care au schimbat România modernă.',
            date: '1 Martie 2025',
            readTime: '10 min'
          },
          { 
            id: 5, 
            title: "Ielele și spiritele naturii", 
            category: 'legende', 
            link: 'articol-iele.html', 
            image: 'images/iele.jpg',
            description: 'Spiritele feminine din folclorul românesc.',
            date: '25 Februarie 2025',
            readTime: '5 min'
          },
          { 
            id: 6, 
            title: "Unirea Principatelor Române", 
            category: 'epoca-moderna', 
            link: 'articol-unirea.html', 
            image: 'images/unirea-principatelor-romane-24-ianuarie-1859-e1548322431895.png',
            description: 'Procesul care a dus la formarea statului național român.',
            date: '20 Februarie 2025',
            readTime: '6 min'
          },
          { 
            id: 7, 
            title: "Noaptea de Sânziene", 
            category: 'legende', 
            link: 'articol_sanziene.html', 
            image: 'images/sanziene.png',
            description: 'Origine, mituri și magia unei nopți fermecate în folclorul românesc.',
            date: '12 Martie 2025',
            readTime: '4 min'
          },
          { 
            id: 8, 
            title: "Mihai Viteazul și Prima Unire", 
            category: 'evul-mediu', 
            link: 'articol_Mihai_Viteazul.html', 
            image: 'images/mihai-viteazul-portret-de-valentin-tanase.jpg-1910001747 (1).jpg',
            description: 'Povestea fascinantă a liderului vizionar de la 1600.',
            date: '8 Martie 2025',
            readTime: '7 min'
          }
        ];

        // Filtrează articolele după categorie
        const filteredArticles = category === 'toate' 
          ? allArticles 
          : allArticles.filter(article => article.category === category);

        // Afișează articolele
        filteredArticles.forEach(article => {
          const articleCard = document.createElement('div');
          articleCard.className = 'related-article-card';
          articleCard.innerHTML = `
            <a href="${article.link}" class="related-article-link">
              <img src="${article.image}" alt="${article.title}" class="related-article-image">
              <div class="related-article-content">
                <div class="related-article-category">${getCategoryName(article.category)}</div>
                <h3 class="related-article-title">${article.title}</h3>
                <p style="font-size: 0.9rem; color: #666; margin-bottom: 10px;">${article.description}</p>
                <div class="related-article-meta">
                  <span>${article.date} • ${article.readTime}</span>
                </div>
              </div>
            </a>
          `;
          container.appendChild(articleCard);
        });

        // Dacă nu există articole, afișează un mesaj
        if (filteredArticles.length === 0) {
          container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
              <p style="font-size: 1.2rem; color: #666;">Nu există articole în această categorie momentan.</p>
            </div>
          `;
        }
      }

      // 7. Funcție pentru încărcarea tuturor articolelor
      function loadAllArticles() {
        loadCategoryArticles('toate');
      }

      // 8. Funcție pentru întoarcerea la articolul principal
      function showArticleContent() {
        isShowingCategoryArticles = false;
        document.getElementById('categoryArticlesContainer').classList.remove('active');
        document.getElementById('articleMainContent').style.display = 'block';
        
        // Restaurează URL-ul original
        history.pushState({}, '', window.location.pathname);
        
        // Scroll înapoi la articol
        document.getElementById('articleMainContent').scrollIntoView({ behavior: 'smooth' });
      }

      // 9. Setup pentru butoanele de categorie
      function setupCategoryButtons() {
        const categoryBtns = document.querySelectorAll('.cat-btn');
        
        categoryBtns.forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            const category = btn.getAttribute('data-cat');
            
            // Elimină clasa active de la toate butoanele
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            // Adaugă clasa active la butonul apăsat
            btn.classList.add('active');
            
            // Afișează articolele din categoria selectată
            showCategoryArticles(category);
          });
        });
      }

      // 10. Setup pentru butonul de închidere
      function setupCloseButton() {
        const closeBtn = document.getElementById('closeCategoryBtn');
        const backBtn = document.getElementById('backToArticleBtn');
        
        if (closeBtn) {
          closeBtn.addEventListener('click', showArticleContent);
        }
        
        if (backBtn) {
          backBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showArticleContent();
          });
        }
      }

      // 11. Funcție pentru search pe paginile de articol
      function setupArticleSearch() {
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        function performSearch() {
          const searchTerm = searchInput.value.trim();
          if (searchTerm) {
            // Redirecționează către pagina principală cu termenul de căutare
            localStorage.setItem('searchTerm', searchTerm);
            window.location.href = `index.html?search=${encodeURIComponent(searchTerm)}`;
          }
        }
        
        if (searchInput && searchBtn) {
          searchBtn.addEventListener('click', performSearch);
          searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
              performSearch();
            }
          });
        }
      }

      // 12. Verifică parametrul din URL la încărcarea paginii
      function checkUrlParameters() {
        const urlParams = new URLSearchParams(window.location.search);
        const categoryFromUrl = urlParams.get('cat');
        
        if (categoryFromUrl) {
          // Găsește și activează butonul categoriei
          const categoryBtn = document.querySelector(`.cat-btn[data-cat="${categoryFromUrl}"]`);
          if (categoryBtn) {
            // Elimină clasa active de la toate butoanele
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            // Adaugă clasa active la butonul categoriei
            categoryBtn.classList.add('active');
            // Afișează articolele din acea categorie
            showCategoryArticles(categoryFromUrl);
          }
        }
      }

      // 13. Adaugă eveniment pentru butonul de meniu mobil
      function setupMobileMenu() {
        const mobileBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.querySelector('.nav-links');
        
        if (mobileBtn && navLinks) {
          mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
          });
        }
      }

      // 14. Gestionează butonul înapoi din browser
      window.addEventListener('popstate', function(event) {
        if (event.state && event.state.category) {
          // Dacă există o categorie în state, afișează articolele din acea categorie
          const categoryBtn = document.querySelector(`.cat-btn[data-cat="${event.state.category}"]`);
          if (categoryBtn) {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            categoryBtn.classList.add('active');
            showCategoryArticles(event.state.category);
          }
        } else {
          // Dacă nu există state, arată conținutul articolului
          showArticleContent();
          document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
          document.querySelector('.cat-btn[data-cat="toate"]').classList.add('active');
        }
      });

      // 15. Update breadcrumb cu link către categoria articolului
      function updateBreadcrumb() {
        const breadcrumbCategory = document.getElementById('breadcrumbCategory');
        if (breadcrumbCategory) {
          // Schimbă din span în link pentru categoria articolului
          const categoryName = getCategoryName(currentArticleCategory);
          breadcrumbCategory.innerHTML = `<a href="index.html?cat=${currentArticleCategory}" style="color: var(--primary-color); text-decoration: none;">${categoryName}</a>`;
        }
      }

      // Inițializare funcții

      setCategoryFromArticle();
      setArticleDate();
      loadSameCategoryArticles();
      setupCategoryButtons();
      setupCloseButton();
      setupArticleSearch();
      setupMobileMenu();
      checkUrlParameters();
      updateBreadcrumb(); // Adaugă această linie
    });