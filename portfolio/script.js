const IMAGES = [
    { src: 'projects/residential/project 1/bedroom1.png', name: 'Bedroom 1', category: 'Bedrooms' },
    { src: 'projects/residential/project 1/bedroom2.png', name: 'Bedroom 2', category: 'Bedrooms' },
    { src: 'projects/residential/project 1/bedroom3.png', name: 'Bedroom 3', category: 'Bedrooms' },
    { src: 'projects/residential/project 1/bedroom4.png', name: 'Bedroom 4', category: 'Bedrooms' },
    { src: 'projects/residential/project 1/bedroom5.png', name: 'Bedroom 5', category: 'Bedrooms' },
    { src: 'projects/residential/project 1/bedroom6.png', name: 'Bedroom 6', category: 'Bedrooms' },
    { src: 'projects/residential/project 1/wardrobe1.png', name: 'Wardrobe 1', category: 'Wardrobes' },
    { src: 'projects/residential/project 1/wardrobe2.png', name: 'Wardrobe 2', category: 'Wardrobes' },
    { src: 'projects/residential/project 1/wardrobe3.png', name: 'Wardrobe 3', category: 'Wardrobes' },
    { src: 'projects/residential/project 1/wardrobe4.png', name: 'Wardrobe 4', category: 'Wardrobes' },
];

const galleryEl = document.getElementById('gallery');
const filterButtons = Array.from(document.querySelectorAll('.chip'));

const lightboxEl = document.getElementById('lightbox');
const lightboxImageEl = document.getElementById('lightboxImage');
const lightboxCaptionEl = document.getElementById('lightboxCaption');
const lightboxCloseEl = document.getElementById('lightboxClose');
const prevEl = document.getElementById('lightboxPrev');
const nextEl = document.getElementById('lightboxNext');

let currentIndex = -1;
let currentFilter = 'all';

function getFilteredImages() {
    if (currentFilter === 'all') return IMAGES;
    return IMAGES.filter(img => img.category === currentFilter);
}

function renderGallery() {
    const items = getFilteredImages();
    galleryEl.innerHTML = '';
    items.forEach((item, idx) => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
            <button data-index="${idx}" aria-label="Open ${item.name} in viewer">
                <img src="${encodeURI(item.src)}" alt="${item.name}" loading="lazy" />
            </button>
            <div class="meta">
                <h4 class="name">${item.name}</h4>
                <span class="tag">${item.category}</span>
            </div>
        `;
        card.querySelector('button').addEventListener('click', () => openLightbox(idx));
        galleryEl.appendChild(card);
    });
}

function openLightbox(localIndex) {
    const items = getFilteredImages();
    currentIndex = localIndex;
    const item = items[currentIndex];
    lightboxImageEl.src = encodeURI(item.src);
    lightboxImageEl.alt = item.name;
    lightboxCaptionEl.textContent = `${item.name} — ${item.category}`;
    lightboxEl.classList.add('active');
    lightboxEl.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
    lightboxEl.classList.remove('active');
    lightboxEl.setAttribute('aria-hidden', 'true');
    currentIndex = -1;
}

function showNext(delta) {
    const items = getFilteredImages();
    if (!items.length) return;
    currentIndex = (currentIndex + delta + items.length) % items.length;
    const item = items[currentIndex];
    lightboxImageEl.src = encodeURI(item.src);
    lightboxImageEl.alt = item.name;
    lightboxCaptionEl.textContent = `${item.name} — ${item.category}`;
}

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        currentFilter = btn.dataset.filter;
        renderGallery();
    });
});

lightboxCloseEl.addEventListener('click', closeLightbox);
prevEl.addEventListener('click', () => showNext(-1));
nextEl.addEventListener('click', () => showNext(1));

document.addEventListener('keydown', (e) => {
    if (!lightboxEl.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext(1);
    if (e.key === 'ArrowLeft') showNext(-1);
});

lightboxEl.addEventListener('click', (e) => {
    if (e.target === lightboxEl) closeLightbox();
});

renderGallery();


