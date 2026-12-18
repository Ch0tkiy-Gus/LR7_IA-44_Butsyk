const images = [
    {
        preview: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop',
        original: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1400&auto=format&fit=crop',
        description: 'Фентезійний замок та інтерфейс модифікації'
    },
    {
        preview: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=600&auto=format&fit=crop',
        original: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1400&auto=format&fit=crop',
        description: 'Реалістичні текстури лісу та води'
    },
    {
        preview: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop',
        original: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1400&auto=format&fit=crop',
        description: 'Неонова ігрова атмосфера та шейдери'
    },
    {
        preview: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop',
        original: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1400&auto=format&fit=crop',
        description: 'Оптимізація звукової сцени та аудіомоди'
    },
    {
        preview: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
        original: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1400&auto=format&fit=crop',
        description: 'Кіберспортивна арена та графічні пресети'
    },
    {
        preview: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop',
        original: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1400&auto=format&fit=crop',
        description: 'Ретро-технології та піксельні текстури'
    }
];

const galleryList = document.querySelector('.gallery');

const galleryMarkup = images
    .map(({ preview, original, description }) => `
        <li class="gallery-item">
            <a class="gallery-link" href="${original}">
                <img
                    class="gallery-image"
                    src="${preview}"
                    data-source="${original}"
                    alt="${description}"
                />
            </a>
        </li>
    `)
    .join('');

galleryList.innerHTML = galleryMarkup;

galleryList.addEventListener('click', (event) => {
    event.preventDefault();

    const img = event.target.closest('.gallery-image');
    if (!img) return;

    const largeImageUrl = img.dataset.source;
    console.log('Original image URL:', largeImageUrl);

    const instance = basicLightbox.create(`
        <img src="${largeImageUrl}" alt="${img.alt}" style="max-width: 90vw; max-height: 90vh; border-radius: 6px;">
    `);

    instance.show();
});