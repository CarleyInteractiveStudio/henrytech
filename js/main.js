document.addEventListener('DOMContentLoaded', () => {

    const sampleProducts = [
        {
            id: 1,
            name: 'Kit Starlink Standard',
            category: 'starlink',
            price: 599.99,
            special: true,
            originalPrice: 649.99,
            image: 'https://placehold.co/300x300/0a192f/64ffda?text=Starlink',
            description: 'Acceso a internet de alta velocidad y baja latencia en cualquier parte del mundo. Perfecto para zonas rurales y remotas.',
            gallery: [
                'https://placehold.co/600x400/0a192f/64ffda?text=Starlink+1',
                'https://placehold.co/600x400/0a192f/64ffda?text=Starlink+2'
            ]
        },
        {
            id: 2,
            name: 'Perfume "Galaxy"',
            category: 'perfumes',
            price: 75.50,
            special: false,
            originalPrice: null,
            image: 'https://placehold.co/300x300/0a192f/64ffda?text=Perfume',
            description: 'Una fragancia exótica con notas de sándalo y cítricos. Duración prolongada.',
            gallery: [
                'https://placehold.co/600x400/0a192f/64ffda?text=Perfume+1'
            ]
        },
        {
            id: 3,
            name: 'Smartphone Pro X',
            category: 'celulares',
            price: 999.00,
            special: true,
            originalPrice: 1199.00,
            image: 'https://placehold.co/300x300/0a192f/64ffda?text=Celular',
            description: 'El último modelo con cámara de 108MP, pantalla OLED de 120Hz y 512GB de almacenamiento.',
            gallery: [
                'https://placehold.co/600x400/0a192f/64ffda?text=Celular+1',
                'https://placehold.co/600x400/0a192f/64ffda?text=Celular+2',
                'https://placehold.co/600x400/0a192f/64ffda?text=Celular+3'
            ]
        },
        {
            id: 4,
            name: 'Laptop UltraBook 14',
            category: 'laptops',
            price: 1250.00,
            special: false,
            originalPrice: null,
            image: 'https://placehold.co/300x300/0a192f/64ffda?text=Laptop',
            description: 'Potente y ligera, con procesador de última generación, 16GB de RAM y 1TB de SSD. Ideal para profesionales.',
            gallery: [
                'https://placehold.co/600x400/0a192f/64ffda?text=Laptop+1'
            ]
        },
        {
            id: 5,
            name: 'Auriculares Inalámbricos',
            category: 'accesorios',
            price: 129.99,
            special: false,
            originalPrice: null,
            image: 'https://placehold.co/300x300/0a192f/64ffda?text=Accesorios',
            description: 'Sonido de alta fidelidad, cancelación de ruido activa y hasta 24 horas de batería.',
            gallery: [
                 'https://placehold.co/600x400/0a192f/64ffda?text=Accesorio+1'
            ]
        }
    ];

    const cardTemplate = document.getElementById('product-card-template');
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalButton = document.querySelector('.close-button');
    const requestButton = document.getElementById('request-button');
    const requestOptions = document.getElementById('request-options');

    function renderProducts() {
        sampleProducts.forEach(product => {
            const container = document.getElementById(`${product.category}-products`);
            if (container) {
                const card = cardTemplate.content.cloneNode(true).querySelector('.product-card');

                card.querySelector('.product-image img').src = product.image;
                card.querySelector('.product-image img').alt = product.name;
                card.querySelector('.product-name').textContent = product.name;
                card.querySelector('.current-price').textContent = `$${product.price.toFixed(2)}`;

                if (product.special) {
                    card.classList.add('special');
                    const originalPriceEl = card.querySelector('.original-price');
                    originalPriceEl.textContent = `$${product.originalPrice.toFixed(2)}`;
                }

                card.addEventListener('click', () => openModal(product));
                container.appendChild(card);
            }
        });
    }

    function openModal(product) {
        modalBody.innerHTML = `
            <h2>${product.name}</h2>
            <div class="modal-gallery">
                ${product.gallery.map(item => `<img src="${item}" alt="${product.name}">`).join('')}
            </div>
            <p>${product.description}</p>
        `;
        requestOptions.style.display = 'none'; // Reset request options view
        modal.style.display = 'block';
    }

    function closeModal() {
        modal.style.display = 'none';
    }

    closeModalButton.addEventListener('click', closeModal);

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    requestButton.addEventListener('click', (event) => {
        event.stopPropagation(); // Prevent modal from closing if clicked inside
        requestOptions.style.display = requestOptions.style.display === 'block' ? 'none' : 'block';
    });

    renderProducts();
});
