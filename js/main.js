document.addEventListener('DOMContentLoaded', () => {
    // --- DATA ---
    const products = [
        // Phones
        {
            id: 1,
            name: 'iPhone 15 Pro',
            description: 'El último iPhone con chip A17 Bionic, cámara Pro y pantalla ProMotion.',
            price: '$1299',
            originalPrice: '$1399',
            image: 'https://via.placeholder.com/300x200.png?text=iPhone+15',
            category: 'Celulares'
        },
        {
            id: 2,
            name: 'Samsung Galaxy S24 Ultra',
            description: 'Experimenta la IA en tu móvil. El nuevo estándar de los smartphones.',
            price: '$1199',
            originalPrice: '',
            image: 'https://via.placeholder.com/300x200.png?text=Galaxy+S24',
            category: 'Celulares'
        },
        // Laptops
        {
            id: 3,
            name: 'MacBook Pro M3',
            description: 'Potencia y rendimiento incomparables para profesionales creativos.',
            price: '$1999',
            originalPrice: '',
            image: 'https://via.placeholder.com/300x200.png?text=MacBook+Pro',
            category: 'Laptops'
        },
        {
            id: 4,
            name: 'Dell XPS 15',
            description: 'La mejor laptop con Windows para creadores, con pantalla OLED 4K.',
            price: '$1850',
            originalPrice: '$2000',
            image: 'https://via.placeholder.com/300x200.png?text=Dell+XPS+15',
            category: 'Laptops'
        },
        // Animations (Software/Tools)
        {
            id: 5,
            name: 'Animatron Pro Suite',
            description: 'Software de animación 2D y 3D todo en uno para profesionales.',
            price: '$499',
            originalPrice: '',
            image: 'https://via.placeholder.com/300x200.png?text=Animatron+Pro',
            category: 'Animaciones'
        },
        {
            id: 6,
            name: 'RenderFarm X License',
            description: 'Licencia anual para renderizado en la nube de alta velocidad.',
            price: '$899',
            originalPrice: '$1099',
            image: 'https://via.placeholder.com/300x200.png?text=RenderFarm+X',
            category: 'Animaciones'
        },
        // Gaming
        {
            id: 7,
            name: 'PlayStation 5 Slim',
            description: 'La nueva generación de consolas con tiempos de carga ultra rápidos.',
            price: '$499',
            originalPrice: '',
            image: 'https://via.placeholder.com/300x200.png?text=PS5+Slim',
            category: 'Gaming'
        },
        {
            id: 8,
            name: 'Nintendo Switch OLED',
            description: 'Juega donde quieras con una pantalla OLED vibrante.',
            price: '$349',
            originalPrice: '',
            image: 'https://via.placeholder.com/300x200.png?text=Switch+OLED',
            category: 'Gaming'
        }
    ];

    // --- DOM ELEMENTS ---
    const categoryFilterContainer = document.getElementById('category-filter');
    const productGrid = document.getElementById('product-grid');
    const productCardTemplate = document.getElementById('product-card-template');
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    const closeButton = document.querySelector('.close-button');
    const requestButton = document.getElementById('request-button');
    const requestOptions = document.getElementById('request-options');

    // --- FUNCTIONS ---

    /**
     * Renders product cards into the grid based on a filter.
     * @param {string} filterCategory - The category to display, or 'All' for all products.
     */
    const renderProducts = (filterCategory = 'All') => {
        productGrid.innerHTML = ''; // Clear existing products
        const filteredProducts = filterCategory === 'All'
            ? products
            : products.filter(p => p.category === filterCategory);

        if (filteredProducts.length === 0) {
            productGrid.innerHTML = '<p class="no-products-message">No hay productos en esta categoría.</p>';
            return;
        }

        filteredProducts.forEach(product => {
            const card = productCardTemplate.content.cloneNode(true);
            const productCard = card.querySelector('.product-card');

            productCard.dataset.productId = product.id; // Set data attribute for modal
            card.querySelector('.product-name').textContent = product.name;
            card.querySelector('.current-price').textContent = product.price;
            card.querySelector('img').src = product.image;
            card.querySelector('img').alt = product.name;

            const originalPriceEl = card.querySelector('.original-price');
            const specialBadgeEl = card.querySelector('.special-badge');

            if (product.originalPrice) {
                originalPriceEl.textContent = product.originalPrice;
                specialBadgeEl.style.display = 'block';
            } else {
                originalPriceEl.style.display = 'none';
                specialBadgeEl.style.display = 'none';
            }

            productGrid.appendChild(card);
        });
    };

    /**
     * Generates category filter buttons and adds them to the DOM.
     */
    const renderCategoryButtons = () => {
        const categories = ['All', ...new Set(products.map(p => p.category))];

        categories.forEach(category => {
            const button = document.createElement('button');
            button.className = 'category-button';
            button.textContent = category;
            button.dataset.category = category;
            if (category === 'All') {
                button.classList.add('active');
            }
            categoryFilterContainer.appendChild(button);
        });
    };

    /**
     * Opens the modal with details for a specific product.
     * @param {number} productId - The ID of the product to display.
     */
    const openModal = (productId) => {
        const product = products.find(p => p.id === parseInt(productId));
        if (!product) return;

        modalBody.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h2>${product.name}</h2>
            <p>${product.description}</p>
            <div class="product-price">
                <span class="current-price">${product.price}</span>
                ${product.originalPrice ? `<span class="original-price">${product.originalPrice}</span>` : ''}
            </div>
        `;
        modal.style.display = 'block';
    };

    // --- EVENT LISTENERS ---

    // Category filter button clicks
    categoryFilterContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('category-button')) {
            // Update active button style
            document.querySelectorAll('.category-button').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            // Render products for the selected category
            renderProducts(e.target.dataset.category);
        }
    });

    // Product card clicks to open modal
    productGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        if (card) {
            openModal(card.dataset.productId);
        }
    });

    // Modal close button
    closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
        requestOptions.classList.remove('show');
    });

    // Click outside modal to close
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            requestOptions.classList.remove('show');
        }
    });

    // "Hacer una solicitud" button to toggle options
    requestButton.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent window click event from closing it immediately
        requestOptions.classList.toggle('show');
    });

    // Close request options if clicking elsewhere
    window.addEventListener('click', () => {
        if (requestOptions.classList.contains('show')) {
            requestOptions.classList.remove('show');
        }
    });

    // --- INITIALIZATION ---
    renderCategoryButtons();
    renderProducts('All');
});
