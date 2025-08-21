const PROJECTS = {
    residential: {
        title: 'Residential — Project 1',
        images: [
            { src: 'projects/residential/project 1/bedroom1.png', name: 'Bedroom 1', category: 'Bedrooms' },
            { src: 'projects/residential/project 1/bedroom2.png', name: 'Bedroom 2', category: 'Bedrooms' },
            { src: 'projects/residential/project 1/bedroom3.png', name: 'Bedroom 3', category: 'Bedrooms' },
            { src: 'projects/residential/project 1/bedroom4.png', name: 'Bedroom 4', category: 'Bedrooms' },
            { src: 'projects/residential/project 1/bedroom6.png', name: 'Bedroom 5', category: 'Bedrooms' },
            { src: 'projects/residential/project 1/wardrobe1.png', name: 'Wardrobe 1', category: 'Wardrobes' },
            { src: 'projects/residential/project 1/wardrobe2.png', name: 'Wardrobe 2', category: 'Wardrobes' },
            { src: 'projects/residential/project 1/wardrobe3.png', name: 'Wardrobe 3', category: 'Wardrobes' },
            { src: 'projects/residential/project 1/wardrobe4.png', name: 'Wardrobe 4', category: 'Wardrobes' },
        ]
    },
    restaurant: {
        title: 'Restaurant & Cafe — Project 1',
        images: [
            { src: 'projects/restaurant and cafe/project 1/Enscape_2025-06-10-18-44-23.png', name: 'View 1', category: 'Interiors' },
            { src: 'projects/restaurant and cafe/project 1/Enscape_2025-06-10-18-45-56.png', name: 'View 2', category: 'Interiors' },
            { src: 'projects/restaurant and cafe/project 1/Enscape_2025-06-10-18-48-06.png', name: 'View 3', category: 'Interiors' },
            { src: 'projects/restaurant and cafe/project 1/Enscape_2025-06-10-18-49-02.png', name: 'View 4', category: 'Interiors' },
            { src: 'projects/restaurant and cafe/project 1/Enscape_2025-06-10-18-58-54.png', name: 'View 5', category: 'Interiors' },
            { src: 'projects/restaurant and cafe/project 1/Enscape_2025-06-10-19-04-20.png', name: 'View 6', category: 'Interiors' },
        ]
    }
};

// Residential Project 2
const PROJECT_RESIDENTIAL_2 = [
    // 3d layout (jpg)
    { src: 'projects/residential/project 2/3d layout/bedroom1.jpg', name: 'Bedroom 1 (Layout)', category: '3D Layout' },
    { src: 'projects/residential/project 2/3d layout/bedroom2.jpg', name: 'Bedroom 2 (Layout)', category: '3D Layout' },
    { src: 'projects/residential/project 2/3d layout/bedroom3.jpg', name: 'Bedroom 3 (Layout)', category: '3D Layout' },
    { src: 'projects/residential/project 2/3d layout/wardrobe1.jpg', name: 'Wardrobe 1 (Layout)', category: '3D Layout' },
    { src: 'projects/residential/project 2/3d layout/wardrobe2.jpg', name: 'Wardrobe 2 (Layout)', category: '3D Layout' },
    { src: 'projects/residential/project 2/3d layout/wardrobe3.jpg', name: 'Wardrobe 3 (Layout)', category: '3D Layout' },
    // 3d renders (png)
    { src: 'projects/residential/project 2/3d renders/bedroom1.png', name: 'Bedroom 1', category: '3D Renders' },
    { src: 'projects/residential/project 2/3d renders/bedroom2.png', name: 'Bedroom 2', category: '3D Renders' },
    { src: 'projects/residential/project 2/3d renders/bedroom3.png', name: 'Bedroom 3', category: '3D Renders' },
    { src: 'projects/residential/project 2/3d renders/bedroom4.png', name: 'Bedroom 4', category: '3D Renders' },
    { src: 'projects/residential/project 2/3d renders/bedroom5.png', name: 'Bedroom 5', category: '3D Renders' },
    { src: 'projects/residential/project 2/3d renders/bedroom6.png', name: 'Bedroom 6', category: '3D Renders' },
    { src: 'projects/residential/project 2/3d renders/wardrobe1.png', name: 'Wardrobe 1', category: '3D Renders' },
    { src: 'projects/residential/project 2/3d renders/wardrobe2.png', name: 'Wardrobe 2', category: '3D Renders' },
    { src: 'projects/residential/project 2/3d renders/wardrobe3.png', name: 'Wardrobe 3', category: '3D Renders' },
];

const galleryEl = document.getElementById('gallery');
const residentialFiltersEl = document.getElementById('residentialFilters');
const residentialGalleryEl = document.getElementById('residentialGallery');
const restaurantFiltersEl = document.getElementById('restaurantFilters');
const restaurantGalleryEl = document.getElementById('restaurantGallery');
const residential2LayoutGalleryEl = document.getElementById('residential2LayoutGallery');
const residential2RendersGalleryEl = document.getElementById('residential2RendersGallery');
const residential3FiltersEl = document.getElementById('residential3Filters');
const residential3GalleryEl = document.getElementById('residential3Gallery');
const facadeFiltersEl = document.getElementById('facadeFilters');
const facadeGalleryEl = document.getElementById('facadeGallery');

const lightboxEl = document.getElementById('lightbox');
const lightboxImageEl = document.getElementById('lightboxImage');
const lightboxCaptionEl = document.getElementById('lightboxCaption');
const lightboxCloseEl = document.getElementById('lightboxClose');
const prevEl = document.getElementById('lightboxPrev');
const nextEl = document.getElementById('lightboxNext');
const menuToggleEl = document.getElementById('menuToggle');
const siteNavEl = document.getElementById('siteNav');

let currentIndex = -1;
let currentFilter = 'all';
let profileZoomImage = { src: 'my picture/profile-photo.jpeg', name: 'Profile Photo', category: 'Profile' };

function getFilteredImages(images) {
    if (currentFilter === 'all') return images;
    return images.filter(img => img.category === currentFilter);
}

function renderGallery(targetEl, images) {
    const items = getFilteredImages(images);
    targetEl.innerHTML = '';
    items.forEach((item, idx) => {
        const card = document.createElement('article');
        card.className = 'card reveal';
        card.innerHTML = `
            <button data-index="${idx}" aria-label="Open ${item.name} in viewer">
                <img src="${encodeURI(item.src)}" alt="${item.name}" loading="lazy" />
            </button>
            <div class="meta">
                <h4 class="name">${item.name}</h4>
                <span class="tag">${item.category}</span>
            </div>
        `;
        card.querySelector('button').addEventListener('click', () => openLightboxFrom(items, idx));
        targetEl.appendChild(card);
    });
    requestAnimationFrame(() => runReveal());
}

let lightboxItems = [];
function openLightboxFrom(items, localIndex) {
    lightboxItems = items;
    currentIndex = localIndex;
    const item = lightboxItems[currentIndex];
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
    if (!lightboxItems.length) return;
    currentIndex = (currentIndex + delta + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[currentIndex];
    lightboxImageEl.src = encodeURI(item.src);
    lightboxImageEl.alt = item.name;
    lightboxCaptionEl.textContent = `${item.name} — ${item.category}`;
}

function renderFilters(targetFiltersEl, images, onFilterChange) {
    const categories = Array.from(new Set(images.map(i => i.category)));
    targetFiltersEl.innerHTML = '';
    const allBtn = document.createElement('button');
    allBtn.className = `chip ${currentFilter === 'all' ? 'active' : ''}`;
    allBtn.dataset.filter = 'all';
    allBtn.setAttribute('aria-pressed', String(currentFilter === 'all'));
    allBtn.textContent = 'All';
    targetFiltersEl.appendChild(allBtn);
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `chip ${currentFilter === cat ? 'active' : ''}`;
        btn.dataset.filter = cat;
        btn.setAttribute('aria-pressed', String(currentFilter === cat));
        btn.textContent = cat;
        targetFiltersEl.appendChild(btn);
    });
    Array.from(targetFiltersEl.querySelectorAll('button')).forEach(btn => {
        btn.addEventListener('click', () => {
            Array.from(targetFiltersEl.querySelectorAll('button')).forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            currentFilter = btn.dataset.filter;
            onFilterChange();
        });
    });
}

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

// Mobile menu toggle
if (menuToggleEl && siteNavEl) {
    menuToggleEl.addEventListener('click', () => {
        const isOpen = siteNavEl.classList.toggle('open');
        menuToggleEl.setAttribute('aria-expanded', String(isOpen));
    });
}

// Initialize Residential — Project 1
currentFilter = 'all';
renderFilters(residentialFiltersEl, PROJECTS.residential.images, () => {
    renderGallery(residentialGalleryEl, PROJECTS.residential.images);
});
renderGallery(residentialGalleryEl, PROJECTS.residential.images);

// Initialize Restaurant & Cafe
currentFilter = 'all';
renderFilters(restaurantFiltersEl, PROJECTS.restaurant.images, () => {
    renderGallery(restaurantGalleryEl, PROJECTS.restaurant.images);
});
renderGallery(restaurantGalleryEl, PROJECTS.restaurant.images);

// Initialize Residential — Project 2 (split sections)
const PROJECT_RESIDENTIAL_2_LAYOUT = PROJECT_RESIDENTIAL_2.filter(i => i.category === '3D Layout');
const PROJECT_RESIDENTIAL_2_RENDERS = PROJECT_RESIDENTIAL_2.filter(i => i.category === '3D Renders');
renderGallery(residential2LayoutGalleryEl, PROJECT_RESIDENTIAL_2_LAYOUT);
renderGallery(residential2RendersGalleryEl, PROJECT_RESIDENTIAL_2_RENDERS);

// Residential — Project 3 (Kitchen)
const PROJECT_RESIDENTIAL_3 = [
    { src: 'projects/residential/project 3/kitchen/Enscape_2025-05-06-17-57-08.png', name: 'Kitchen 1', category: 'Kitchen' },
    { src: 'projects/residential/project 3/kitchen/Enscape_2025-05-06-18-01-16.png', name: 'Kitchen 2', category: 'Kitchen' },
    { src: 'projects/residential/project 3/kitchen/Enscape_2025-05-06-18-42-05.png', name: 'Kitchen 3', category: 'Kitchen' },
    { src: 'projects/residential/project 3/kitchen/Enscape_2025-05-06-19-03-09.png', name: 'Kitchen 4', category: 'Kitchen' },
    { src: 'projects/residential/project 3/kitchen/Enscape_2025-05-06-19-20-57.png', name: 'Kitchen 5', category: 'Kitchen' },
    { src: 'projects/residential/project 3/kitchen/Enscape_2025-05-06-19-24-48.png', name: 'Kitchen 6', category: 'Kitchen' },
    { src: 'projects/residential/project 3/kitchen/Enscape_2025-05-06-19-27-57.png', name: 'Kitchen 7', category: 'Kitchen' },
    { src: 'projects/residential/project 3/kitchen/Enscape_2025-05-06-19-37-50.png', name: 'Kitchen 8', category: 'Kitchen' },
    { src: 'projects/residential/project 3/kitchen/Enscape_2025-05-06-19-40-38.png', name: 'Kitchen 9', category: 'Kitchen' },
];

currentFilter = 'all';
renderFilters(residential3FiltersEl, PROJECT_RESIDENTIAL_3, () => {
    renderGallery(residential3GalleryEl, PROJECT_RESIDENTIAL_3);
});
renderGallery(residential3GalleryEl, PROJECT_RESIDENTIAL_3);

// Facade Design — Project 1
const PROJECT_FACADE_1 = [
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-14-34-46.png', name: 'Facade 1', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-16-54-26.png', name: 'Facade 2', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-17-07-52.png', name: 'Facade 3', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-17-10-28.png', name: 'Facade 4', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-17-16-00.png', name: 'Facade 5', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-17-23-22.png', name: 'Facade 6', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-17-38-12.png', name: 'Facade 7', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-17-42-01.png', name: 'Facade 8', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-17-45-41.png', name: 'Facade 9', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-17-58-16.png', name: 'Facade 10', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-18-01-35.png', name: 'Facade 11', category: 'Exteriors' },
    { src: 'projects/facade desgin/project 1/Enscape_2025-06-03-18-06-13.png', name: 'Facade 12', category: 'Exteriors' },
];

currentFilter = 'all';
renderFilters(facadeFiltersEl, PROJECT_FACADE_1, () => {
    renderGallery(facadeGalleryEl, PROJECT_FACADE_1);
});
renderGallery(facadeGalleryEl, PROJECT_FACADE_1);

// Scroll reveal observer
function runReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    revealEls.forEach(el => observer.observe(el));
}

// Lightbox swipe gestures for mobile
let touchStartX = 0;
let touchEndX = 0;
lightboxEl.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});
lightboxEl.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const delta = touchEndX - touchStartX;
    if (Math.abs(delta) > 40) {
        if (delta < 0) { showNext(1); } else { showNext(-1); }
    }
});

// Profile zoom handler
function openProfileZoom() {
    const item = profileZoomImage;
    lightboxImageEl.src = encodeURI(item.src);
    lightboxImageEl.alt = item.name;
    lightboxCaptionEl.textContent = `${item.name}`;
    lightboxEl.classList.add('active');
    lightboxEl.setAttribute('aria-hidden', 'false');
}


