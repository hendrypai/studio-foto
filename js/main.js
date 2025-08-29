document.addEventListener('DOMContentLoaded', () => {
    const portfolioList = document.getElementById('portfolio-list');
    const portfolioGallery = document.getElementById('portfolio-gallery');

    let portfolio = JSON.parse(localStorage.getItem('portfolio')) || [];
    
    // Initialize legacy portfolio data if not exists
    let legacyPortfolioItems = [
        {
            id: 1,
            title: "Wedding Photography",
            description: "Beautiful wedding moments captured",
            image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400",
            category: "wedding"
        },
        {
            id: 2,
            title: "Portrait Session",
            description: "Professional portrait photography",
            image: "https://images.unsplash.com/photo-1494790108755-2616c9c0e8e5?w=400",
            category: "portrait"
        },
        {
            id: 3,
            title: "Event Coverage",
            description: "Corporate event documentation",
            image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400",
            category: "event"
        }
    ];
    
    if (!localStorage.getItem('portfolioItems')) {
        localStorage.setItem('portfolioItems', JSON.stringify(legacyPortfolioItems));
    }

    const savePortfolio = () => {
        localStorage.setItem('portfolio', JSON.stringify(portfolio));
    };

    const renderPortfolioList = () => {
        if (!portfolioList) return;
        portfolioList.innerHTML = '';
        portfolio.forEach((item, index) => {
            const portfolioItem = document.createElement('div');
            portfolioItem.className = 'portfolio-item';
            portfolioItem.innerHTML = `
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <img src="${item.image}" alt="${item.title}">
                <button onclick="deletePortfolioItem(${index})">Delete</button>
            `;
            portfolioList.appendChild(portfolioItem);
        });
    };

    const renderPortfolioGallery = () => {
        if (!portfolioGallery) return;
        portfolioGallery.innerHTML = '';
        portfolio.forEach(item => {
            const portfolioItem = document.createElement('div');
            portfolioItem.className = 'portfolio-item';
            portfolioItem.innerHTML = `
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <img src="${item.image}" alt="${item.title}">
            `;
            portfolioGallery.appendChild(portfolioItem);
        });
    };

    // Legacy portfolio form handling (moved to management panel)
    const legacyPortfolioForm = document.getElementById('portfolio-form');
    if (legacyPortfolioForm && !document.getElementById('management-dashboard')) {
        legacyPortfolioForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('portfolio-title').value;
            const description = document.getElementById('portfolio-description').value;
            const imageInput = document.getElementById('portfolio-image');
            const imageFile = imageInput.files[0];

            if (imageFile) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const newItem = {
                        title,
                        description,
                        image: e.target.result
                    };
                    portfolio.push(newItem);
                    savePortfolio();
                    renderPortfolioList();
                    legacyPortfolioForm.reset();
                }
                reader.readAsDataURL(imageFile);
            }
        });
    }

    window.deletePortfolioItem = (index) => {
        portfolio.splice(index, 1);
        savePortfolio();
        renderPortfolioList();
    };

    renderPortfolioList();
    renderPortfolioGallery();

    // Gallery Filter Functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter');

                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        item.style.animation = 'fadeInUp 0.6s ease-out';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Add CSS animation keyframes if not already present
    if (!document.querySelector('#gallery-animations')) {
        const style = document.createElement('style');
        style.id = 'gallery-animations';
        style.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translateY(50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Promo WhatsApp Integration
    const promoButtons = document.querySelectorAll('.promo-button');
    
    if (promoButtons.length > 0) {
        promoButtons.forEach(button => {
            button.addEventListener('click', () => {
                const promoCard = button.closest('.promo-card');
                const promoTitle = promoCard.querySelector('h3').textContent;
                const promoPrice = promoCard.querySelector('.promo-price').textContent;
                
                const message = `Halo! Saya tertarik dengan promo ${promoTitle} dengan harga ${promoPrice}. Bisa tolong berikan informasi lebih lanjut?`;
                const whatsappNumber = '6281234567890'; // Ganti dengan nomor WhatsApp yang sesuai
                const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
                
                window.open(whatsappUrl, '_blank');
            });
        });
    }

    // Contact WhatsApp Integration
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn, .quick-whatsapp');
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function() {
            const message = 'Halo! Saya ingin berkonsultasi tentang layanan fotografi Anda. Bisakah kita berbicara?';
            const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    });

    // Quick Call Integration
    const callButtons = document.querySelectorAll('.quick-call');
    callButtons.forEach(button => {
        button.addEventListener('click', function() {
            window.location.href = 'tel:+6281234567890';
        });
    });

    // Map Actions
    const mapButtons = document.querySelectorAll('.map-btn');
    mapButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.toLowerCase();
            if (buttonText.includes('google maps')) {
                window.open('https://maps.google.com/?q=Studio+Foto+Jakarta', '_blank');
            } else if (buttonText.includes('directions')) {
                window.open('https://maps.google.com/dir//Studio+Foto+Jakarta', '_blank');
            }
        });
    });

    // Contact Form Enhancement
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const service = formData.get('service');
            const date = formData.get('date');
            const message = formData.get('message');
            
            const whatsappMessage = `Halo! Saya ${name} ingin memesan layanan fotografi.\n\nDetail:\n- Email: ${email}\n- Telepon: ${phone}\n- Layanan: ${service}\n- Tanggal Acara: ${date}\n- Pesan: ${message}\n\nTerima kasih!`;
            const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(whatsappMessage)}`;
            
            window.open(whatsappUrl, '_blank');
        });
    }

    // Management Panel Authentication
    let isAuthenticated = localStorage.getItem('adminAuth') === 'true';
    
    // Admin credentials (in real app, this should be server-side)
    const adminCredentials = {
        username: 'user',
        password: 'user'
    };

    // DOM Elements
    const loginModal = document.getElementById('login-modal');
    const loginForm = document.getElementById('login-form');
    const loginTrigger = document.getElementById('login-trigger');
    const closeModal = document.querySelector('.close');
    const logoutBtn = document.getElementById('logout-btn');
    const adminStatusText = document.getElementById('admin-status-text');
    const managementDashboard = document.getElementById('management-dashboard');
    const accessDenied = document.getElementById('access-denied');
    const managementPortfolioForm = document.getElementById('portfolio-form');
    const toggleFormBtn = document.getElementById('toggle-form');
    const formContainer = document.getElementById('portfolio-form-container');
    const refreshListBtn = document.getElementById('refresh-list');
    const filterCategory = document.getElementById('filter-category');

    // Initialize Management Panel
    function initManagementPanel() {
        if (isAuthenticated) {
            showDashboard();
        } else {
            showAccessDenied();
        }
        updateAdminStatus();
        loadPortfolioItems();
    }

    function showDashboard() {
        if (managementDashboard) managementDashboard.style.display = 'block';
        if (accessDenied) accessDenied.style.display = 'none';
    }

    function showAccessDenied() {
        if (managementDashboard) managementDashboard.style.display = 'none';
        if (accessDenied) accessDenied.style.display = 'block';
    }

    function updateAdminStatus() {
        if (adminStatusText) {
            adminStatusText.textContent = isAuthenticated ? 'Admin Login' : 'Belum Login';
        }
        if (logoutBtn) {
            logoutBtn.style.display = isAuthenticated ? 'inline-block' : 'none';
        }
    }

    // Modal Functions
    function openModal() {
        if (loginModal) loginModal.style.display = 'block';
    }

    function closeModalFunc() {
        if (loginModal) loginModal.style.display = 'none';
    }

    // Event Listeners
    if (loginTrigger) {
        loginTrigger.addEventListener('click', openModal);
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }

    if (loginModal) {
        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                closeModalFunc();
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            isAuthenticated = false;
            localStorage.removeItem('adminAuth');
            showAccessDenied();
            updateAdminStatus();
            alert('Logout berhasil!');
        });
    }

    // Login Form
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (username === adminCredentials.username && password === adminCredentials.password) {
                isAuthenticated = true;
                localStorage.setItem('adminAuth', 'true');
                showDashboard();
                updateAdminStatus();
                closeModalFunc();
                alert('Login berhasil! Selamat datang Admin.');
                loginForm.reset();
            } else {
                alert('Username atau password salah!');
            }
        });
    }

    // Toggle Form
    if (toggleFormBtn && formContainer) {
        toggleFormBtn.addEventListener('click', function() {
            const isVisible = formContainer.style.display !== 'none';
            formContainer.style.display = isVisible ? 'none' : 'block';
            const icon = this.querySelector('i');
            if (icon) {
                icon.className = isVisible ? 'fas fa-chevron-right' : 'fas fa-chevron-down';
            }
        });
    }

    // Portfolio Form
    if (managementPortfolioForm) {
        managementPortfolioForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!isAuthenticated) {
                alert('Anda harus login terlebih dahulu!');
                return;
            }
            
            const formData = new FormData(this);
            const title = formData.get('title');
            const category = formData.get('category');
            const description = formData.get('description');
            const imageFile = formData.get('image');
            
            if (imageFile && imageFile.size > 5 * 1024 * 1024) {
                alert('Ukuran file terlalu besar! Maksimal 5MB.');
                return;
            }
            
            // Create portfolio item
            const portfolioItem = {
                id: Date.now(),
                title: title,
                category: category,
                description: description,
                image: imageFile ? URL.createObjectURL(imageFile) : 'https://via.placeholder.com/300x200',
                createdAt: new Date().toLocaleDateString('id-ID')
            };
            
            // Save to localStorage
            let portfolioItems = JSON.parse(localStorage.getItem('portfolioItems') || '[]');
            portfolioItems.push(portfolioItem);
            localStorage.setItem('portfolioItems', JSON.stringify(portfolioItems));
            
            // Reset form and reload list
            this.reset();
            loadPortfolioItems();
            updateStats();
            alert('Portfolio berhasil ditambahkan!');
        });
    }

    // Load Portfolio Items
    function loadPortfolioItems() {
        const portfolioList = document.getElementById('portfolio-list');
        if (!portfolioList) return;
        
        const portfolioItems = JSON.parse(localStorage.getItem('portfolioItems') || '[]');
        const filterValue = filterCategory ? filterCategory.value : '';
        
        const filteredItems = filterValue ? 
            portfolioItems.filter(item => item.category === filterValue) : 
            portfolioItems;
        
        portfolioList.innerHTML = '';
        
        if (filteredItems.length === 0) {
            portfolioList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); grid-column: 1 / -1; padding: 3rem;">Belum ada portfolio yang ditambahkan.</p>';
            return;
        }
        
        filteredItems.forEach(item => {
            const portfolioElement = document.createElement('div');
            portfolioElement.className = 'portfolio-item';
            portfolioElement.innerHTML = `
                <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/300x200'">
                <div class="portfolio-item-content">
                    <h3>${item.title}</h3>
                    <span class="category">${item.category}</span>
                    <p>${item.description}</p>
                    <div class="portfolio-item-actions">
                        <button class="edit-btn" onclick="editPortfolio(${item.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="delete-btn" onclick="deletePortfolio(${item.id})">
                            <i class="fas fa-trash"></i> Hapus
                        </button>
                    </div>
                </div>
            `;
            portfolioList.appendChild(portfolioElement);
        });
    }

    // Update Stats
    function updateStats() {
        const portfolioItems = JSON.parse(localStorage.getItem('portfolioItems') || '[]');
        const totalItemsElement = document.getElementById('total-items');
        const lastUpdatedElement = document.getElementById('last-updated');
        
        if (totalItemsElement) {
            totalItemsElement.textContent = portfolioItems.length;
        }
        
        if (lastUpdatedElement) {
            lastUpdatedElement.textContent = new Date().toLocaleDateString('id-ID');
        }
    }

    // Global functions for edit and delete
    window.editPortfolio = function(id) {
        if (!isAuthenticated) {
            alert('Anda harus login terlebih dahulu!');
            return;
        }
        alert('Fitur edit akan segera tersedia!');
    };

    window.deletePortfolio = function(id) {
        if (!isAuthenticated) {
            alert('Anda harus login terlebih dahulu!');
            return;
        }
        
        if (confirm('Apakah Anda yakin ingin menghapus portfolio ini?')) {
            let portfolioItems = JSON.parse(localStorage.getItem('portfolioItems') || '[]');
            portfolioItems = portfolioItems.filter(item => item.id !== id);
            localStorage.setItem('portfolioItems', JSON.stringify(portfolioItems));
            loadPortfolioItems();
            updateStats();
            alert('Portfolio berhasil dihapus!');
        }
    };

    // Filter and Refresh
    if (filterCategory) {
        filterCategory.addEventListener('change', loadPortfolioItems);
    }

    if (refreshListBtn) {
        refreshListBtn.addEventListener('click', function() {
            loadPortfolioItems();
            updateStats();
            alert('Daftar portfolio telah diperbarui!');
        });
    }

    // Initialize on page load
    if (window.location.pathname.includes('panel.html')) {
        initManagementPanel();
        updateStats();
    }
});