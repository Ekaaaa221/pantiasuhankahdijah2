// Tailwind configuration must run before the Tailwind CDN script.
window.tailwind = window.tailwind || {};
window.tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: [
                    '-apple-system',
                    'BlinkMacSystemFont',
                    '"SF Pro Text"',
                    '"Plus Jakarta Sans"',
                    'sans-serif'
                ],
            },
            colors: {
                emerald: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    700: '#0A5C44',
                    800: '#074734',
                    900: '#052E22',
                    950: '#031F16',
                }
            }
        }
    }
};

// ==========================================================================
// 1. NAVBAR SCROLL, MOBILE MENU & SCROLL REVEAL CHOREOGRAPHY
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (navbar) {
        const updateHeaderState = () => {
            navbar.classList.toggle('is-scrolled', window.scrollY > 16);
        };
        updateHeaderState();
        window.addEventListener('scroll', updateHeaderState, { passive: true });
    }

    if (mobileMenuBtn && mobileMenu) {
        const setMobileMenuOpen = (open) => {
            mobileMenu.classList.toggle('hidden', !open);
            mobileMenuBtn.setAttribute('aria-expanded', String(open));
        };

        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = !mobileMenu.classList.contains('hidden');
            setMobileMenuOpen(!isOpen);
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => setMobileMenuOpen(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
                setMobileMenuOpen(false);
                mobileMenuBtn.focus();
            }
        });
    }

    // Unified Scroll Reveal & Stat Count-Up
    const revealItems = document.querySelectorAll('[data-reveal]');
    const animateCount = (card) => {
        if (card.dataset.counted === 'true') return;
        const output = card.querySelector('.count-value');
        if (!output) return;
        card.dataset.counted = 'true';

        const start = performance.now();
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const duration = reducedMotion ? 1 : 1250;

        if (card.dataset.static) {
            const reveal = now => {
                const progress = Math.min((now - start) / (reducedMotion ? 1 : 480), 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                output.style.opacity = String(eased);
                output.style.transform = 'translateY(' + ((1 - eased) * 5) + 'px)';
                if (progress < 1) requestAnimationFrame(reveal);
                else { output.style.opacity = ''; output.style.transform = ''; }
            };
            output.style.opacity = '0';
            requestAnimationFrame(reveal);
            return;
        }

        const target = Number(card.dataset.count);
        if (!Number.isFinite(target)) return;
        output.textContent = '0';
        const tick = now => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            output.textContent = String(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                entry.target.querySelectorAll('.profile-stat').forEach(animateCount);
                revealObserver.unobserve(entry.target);
            });
        }, { threshold: 0.04, rootMargin: '0px 0px -24px 0px' });
        revealItems.forEach(item => revealObserver.observe(item));
    } else {
        revealItems.forEach(item => {
            item.classList.add('is-visible');
            item.querySelectorAll('.profile-stat').forEach(animateCount);
        });
    }

    // Keyboard navigation for Visi / Misi segmented tabs
    document.querySelectorAll('[role="tab"]').forEach((button, index, tabs) => {
        button.addEventListener('keydown', event => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            let next = index;
            if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
            if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
            if (event.key === 'Home') next = 0;
            if (event.key === 'End') next = tabs.length - 1;
            tabs[next].focus();
            tabs[next].click();
        });
    });

    // Structure Chart Dialog
    const structureTrigger = document.querySelector('.structure-photo-trigger');
    const structureDialog = document.getElementById('structure-photo-dialog');
    if (structureTrigger && structureDialog && typeof structureDialog.showModal === 'function') {
        const closeBtn = structureDialog.querySelector('.structure-photo-close');
        structureTrigger.addEventListener('click', () => structureDialog.showModal());
        if (closeBtn) closeBtn.addEventListener('click', () => structureDialog.close());
        structureDialog.addEventListener('click', event => {
            if (event.target === structureDialog) structureDialog.close();
        });
        structureDialog.addEventListener('close', () => structureTrigger.focus());
    }
});

// ==========================================================================
// 2. HERO PHOTO SLIDESHOW
// ==========================================================================
document.addEventListener('DOMContentLoaded', async () => {
    const slidesRoot = document.getElementById('hero-slides');
    const pagination = document.getElementById('hero-pagination');
    if (!slidesRoot || !pagination) return;

    const supportedImage = /\.(avif|gif|jpe?g|png|webp)$/i;
    let photos = ['foto_panti/foto_panti.jpg', 'foto_panti/foto_panti2.jpg'];
    try {
        const response = await fetch('foto_panti/', { cache: 'no-store' });
        if (response.ok) {
            const listing = await response.text();
            const discovered = [...listing.matchAll(/href=["']([^"']+)["']/gi)]
                .map(match => match[1])
                .filter(href => supportedImage.test(href) && !href.includes('..'))
                .map(href => new URL(href, new URL('foto_panti/', window.location.href)).href);
            if (discovered.length) photos = [...new Set(discovered)];
        }
    } catch (_) {
        // Directory listing is disabled on most static hosts; keep fallback.
    }

    const layers = photos.map((photo, index) => {
        const layer = document.createElement('div');
        layer.className = `hero-slide${index === 0 ? ' is-active' : ''}`;
        layer.style.backgroundImage = `url("${photo.replace(/["\\]/g, '\\$&')}")`;
        slidesRoot.appendChild(layer);

        const indicator = document.createElement('button');
        indicator.type = 'button';
        indicator.setAttribute('aria-label', `Tampilkan foto ${index + 1}`);
        indicator.setAttribute('aria-current', index === 0 ? 'true' : 'false');
        indicator.addEventListener('click', () => showSlide(index));
        pagination.appendChild(indicator);
        return { layer, indicator };
    });

    let current = 0;
    let timer;
    function showSlide(index) {
        layers[current].layer.classList.remove('is-active');
        layers[current].indicator.setAttribute('aria-current', 'false');
        current = index;
        layers[current].layer.classList.add('is-active');
        layers[current].indicator.setAttribute('aria-current', 'true');
        clearInterval(timer);
        if (layers.length > 1) timer = setInterval(() => showSlide((current + 1) % layers.length), 5000);
    }
    if (layers.length > 1) timer = setInterval(() => showSlide((current + 1) % layers.length), 5000);
});

// ==========================================================================
// 3. GALLERY RENDERING & FILTERING
// ==========================================================================
let activeGalleryCategory = 'semua';

document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('gallery-grid');
    const items = window.GALLERY_ITEMS;
    if (!galleryGrid || !Array.isArray(items)) return;

    const categoryNames = {
        pendidikan: 'Pendidikan',
        keagamaan: 'Keagamaan',
        keterampilan: 'Keterampilan',
        kebersamaan: 'Kebersamaan'
    };

    galleryGrid.replaceChildren();
    items.forEach((item) => {
        const category = categoryNames[item.category] ? item.category : 'kebersamaan';
        const card = document.createElement('article');
        card.className = `gallery-card gallery-item ${category}`;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Lihat ${item.title}`);

        const imageArea = document.createElement('div');
        imageArea.className = 'gallery-photo';

        const placeholder = document.createElement('div');
        placeholder.className = 'gallery-photo-placeholder';
        const icon = document.createElement('i');
        icon.className = `fa-solid ${item.icon || 'fa-images'} text-2xl opacity-60`;
        const categoryLabel = document.createElement('span');
        categoryLabel.className = 'text-[11px] font-semibold uppercase tracking-wider opacity-70';
        categoryLabel.textContent = categoryNames[category];
        placeholder.append(icon, categoryLabel);
        imageArea.appendChild(placeholder);

        if (item.image) {
            const image = document.createElement('img');
            image.src = item.image;
            image.alt = item.title || 'Foto kegiatan';
            image.loading = 'lazy';
            image.className = 'gallery-photo-image';
            image.onerror = () => image.remove();
            imageArea.appendChild(image);
        }

        const caption = document.createElement('div');
        caption.className = 'gallery-caption';

        const categoryCaption = document.createElement('span');
        categoryCaption.className = 'gallery-category';
        categoryCaption.textContent = categoryNames[category];

        const title = document.createElement('h4');
        title.className = 'gallery-title';
        title.textContent = item.title || 'Kegiatan panti';

        const description = document.createElement('p');
        description.className = 'gallery-description';
        description.textContent = item.description || '';

        caption.append(categoryCaption, title, description);
        card.append(imageArea, caption);

        const showDetails = () => {
            const currentFiltered = window.GALLERY_ITEMS.filter(itm =>
                activeGalleryCategory === 'semua' || itm.category === activeGalleryCategory
            );
            const idxInFiltered = currentFiltered.findIndex(itm => itm.title === item.title);
            openLightbox(idxInFiltered >= 0 ? idxInFiltered : 0);
        };

        card.addEventListener('click', showDetails);
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                showDetails();
            }
        });
        galleryGrid.appendChild(card);
    });

    const cards = galleryGrid.querySelectorAll('.gallery-card');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        cards.forEach(card => revealObserver.observe(card));
    } else {
        cards.forEach(card => card.classList.add('is-visible'));
    }
});

function filterGallery(category, selectedButton) {
    activeGalleryCategory = category;
    document.querySelectorAll('.filter-btn').forEach(button => {
        const selected = button === selectedButton;
        button.classList.toggle('active-filter', selected);
        button.setAttribute('aria-pressed', String(selected));
    });

    document.querySelectorAll('#gallery-grid .gallery-item').forEach(card => {
        const shouldShow = category === 'semua' || card.classList.contains(category);
        if (card._filterTimer) clearTimeout(card._filterTimer);
        if (shouldShow) {
            card.hidden = false;
            card.classList.add('filter-out');
            requestAnimationFrame(() => card.classList.remove('filter-out'));
            card.tabIndex = 0;
            card.setAttribute('aria-hidden', 'false');
        } else {
            card.classList.add('filter-out');
            card.tabIndex = -1;
            card.setAttribute('aria-hidden', 'true');
            const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220;
            card._filterTimer = setTimeout(() => { card.hidden = true; }, delay);
        }
    });
}

// ==========================================================================
// 4. LIGHTBOX MODAL (WITH KEYBOARD & TOUCH SWIPE SUPPORT)
// ==========================================================================
let currentGalleryIndex = 0;
let filteredItems = [];
let currentPhotoIndex = 0;
let currentActivityPhotos = [];
let lightboxReturnFocus = null;
let lightboxCloseTimer = null;

function getActivityPhotos(item) {
    const photos = Array.isArray(item.photos) ? item.photos.filter(Boolean) : [];
    return photos.length ? photos : (item.image ? [item.image] : []);
}

function openLightbox(index) {
    filteredItems = window.GALLERY_ITEMS.filter(item =>
        activeGalleryCategory === 'semua' || item.category === activeGalleryCategory
    );

    currentGalleryIndex = index;
    const item = filteredItems[currentGalleryIndex];
    if (!item) return;

    lightboxReturnFocus = document.activeElement;
    currentActivityPhotos = getActivityPhotos(item);
    currentPhotoIndex = 0;
    updateLightbox();

    const modal = document.getElementById('lightbox-modal');
    clearTimeout(lightboxCloseTimer);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
    document.getElementById('gallery-lightbox-close').focus({ preventScroll: true });
}

function updateLightbox() {
    const item = filteredItems[currentGalleryIndex];
    const img = document.getElementById('lightbox-img');
    const counter = document.getElementById('lightbox-counter');
    if (!item || !img) return;

    currentActivityPhotos = getActivityPhotos(item);
    if (currentPhotoIndex >= currentActivityPhotos.length) currentPhotoIndex = 0;
    img.onerror = () => {
        if (item.image && img.src !== new URL(item.image, document.baseURI).href) img.src = item.image;
    };
    const nextImage = currentActivityPhotos[currentPhotoIndex] || item.image || '';
    img.style.opacity = '0';
    requestAnimationFrame(() => { img.src = nextImage; img.style.opacity = '1'; });
    img.alt = (item.title || 'Foto kegiatan') + ' — foto ' + (currentPhotoIndex + 1) + ' dari ' + currentActivityPhotos.length;
    if (counter) counter.textContent = currentActivityPhotos.length > 1 ? (currentPhotoIndex + 1) + ' / ' + currentActivityPhotos.length : '';
}

function nextSlide() {
    if (!currentActivityPhotos.length) return;
    currentPhotoIndex = (currentPhotoIndex + 1) % currentActivityPhotos.length;
    updateLightbox();
}

function prevSlide() {
    if (!currentActivityPhotos.length) return;
    currentPhotoIndex = (currentPhotoIndex - 1 + currentActivityPhotos.length) % currentActivityPhotos.length;
    updateLightbox();
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    clearTimeout(lightboxCloseTimer);
    lightboxCloseTimer = setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 290);
    document.body.style.overflow = '';
    if (lightboxReturnFocus && typeof lightboxReturnFocus.focus === 'function') {
        lightboxReturnFocus.focus({ preventScroll: true });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('lightbox-modal');
    const image = document.getElementById('lightbox-img');
    if (!lightbox || !image) return;
    let touchStartX = 0;
    image.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
    image.addEventListener('touchend', event => {
        const delta = event.changedTouches[0].screenX - touchStartX;
        if (Math.abs(delta) > 45) delta < 0 ? nextSlide() : prevSlide();
    }, { passive: true });
});

// ==========================================================================
// 5. ACHIEVEMENT PHOTO MODAL & GLOBAL KEYBOARD HANDLERS
// ==========================================================================
let achievementPhotoReturnFocus = null;

function openAchievementPhoto(event) {
    event.preventDefault();
    achievementPhotoReturnFocus = event.currentTarget;
    const modal = document.getElementById('achievement-photo-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
        modal.classList.add('is-open');
        document.getElementById('achievement-photo-back').focus({ preventScroll: true });
    });
}

function closeAchievementPhoto() {
    const modal = document.getElementById('achievement-photo-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 290);
    if (achievementPhotoReturnFocus) achievementPhotoReturnFocus.focus({ preventScroll: true });
}

let qrisModalReturnFocus = null;
let qrisModalCloseTimer = null;

function openQrisModal(event) {
    const modal = document.getElementById('qris-modal');
    if (!modal) return;
    qrisModalReturnFocus = event.currentTarget;
    clearTimeout(qrisModalCloseTimer);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
        modal.classList.add('is-open');
        document.getElementById('qris-modal-back').focus({ preventScroll: true });
    });
}

function closeQrisModal() {
    const modal = document.getElementById('qris-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    clearTimeout(qrisModalCloseTimer);
    qrisModalCloseTimer = setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 290);
    document.body.style.overflow = '';
    if (qrisModalReturnFocus) qrisModalReturnFocus.focus({ preventScroll: true });
}

document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox-modal');
    if (lightbox && !lightbox.classList.contains('hidden')) {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'Tab') {
            const focusable = [...lightbox.querySelectorAll('button:not([disabled])')];
            const first = focusable[0], last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
    }

    const achievementModal = document.getElementById('achievement-photo-modal');
    if (achievementModal && !achievementModal.classList.contains('hidden')) {
        if (e.key === 'Escape') closeAchievementPhoto();
        if (e.key === 'Tab') {
            e.preventDefault();
            document.getElementById('achievement-photo-back').focus();
        }
    }

    const qrisModal = document.getElementById('qris-modal');
    if (qrisModal && !qrisModal.classList.contains('hidden')) {
        if (e.key === 'Escape') closeQrisModal();
        if (e.key === 'Tab') {
            e.preventDefault();
            document.getElementById('qris-modal-back').focus();
        }
    }

    const donateModal = document.getElementById('donate-modal');
    if (donateModal && !donateModal.classList.contains('hidden') && e.key === 'Escape') {
        closeDonateModal();
    }
});

// ==========================================================================
// 6. TAB SWITCHER (VISI / MISI)
// ==========================================================================
function switchTab(tab) {
    ['visi', 'misi'].forEach(name => {
        const active = name === tab;
        const button = document.getElementById(`tab-${name}-btn`);
        const panel = document.getElementById(`tab-${name}-content`);
        if (!button || !panel) return;
        button.setAttribute('aria-selected', String(active));
        button.tabIndex = active ? 0 : -1;
        button.classList.toggle('is-active', active);
        panel.classList.toggle('hidden', !active);
    });
}

// ==========================================================================
// 7. TOAST & CLIPBOARD
// ==========================================================================
let toastTimer = null;

function showToast(message, isSuccess = true) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    const toastIcon = document.getElementById('toast-icon');
    if (!toast || !toastMsg || !toastIcon) return;

    clearTimeout(toastTimer);
    toastMsg.innerText = message;
    toastIcon.innerHTML = isSuccess
        ? '<i class="fa-solid fa-circle-check text-emerald-400"></i>'
        : '<i class="fa-solid fa-triangle-exclamation text-amber-400"></i>';

    toast.classList.remove('hidden');
    toast.classList.add('flex');
    requestAnimationFrame(() => {
        toast.classList.remove('opacity-0', 'translate-y-3');
    });

    toastTimer = setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-3');
        setTimeout(() => {
            toast.classList.add('hidden');
            toast.classList.remove('flex');
        }, 320);
    }, 3400);
}

function copyToClipboard(text, bankName) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`Nomor rekening ${bankName} (${text}) berhasil disalin`);
        }).catch(() => fallbackCopy(text, bankName));
    } else {
        fallbackCopy(text, bankName);
    }
}

function fallbackCopy(text, bankName) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast(`Nomor rekening ${bankName} (${text}) berhasil disalin`);
}

// ==========================================================================
// 8. DONATION SECTION & MODAL HANDLERS
// ==========================================================================
let selectedCategory = 'Donasi Umum';
let selectedNominal = 0;
let donateModalCloseTimer = null;

function selectDonationCategory(cat, selectedButton) {
    selectedCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        const isSelected = btn === selectedButton;
        btn.classList.toggle('active-cat', isSelected);
        btn.setAttribute('aria-pressed', String(isSelected));
    });
}

function switchDonationMode(mode, selectedButton) {
    const panels = [
        document.getElementById('money-donation-panel'),
        document.getElementById('goods-donation-panel')
    ];
    const isGoods = mode === 'goods';
    panels.forEach((panel, index) => {
        if (!panel) return;
        const active = isGoods ? index === 1 : index === 0;
        panel.classList.toggle('is-active', active);
        panel.setAttribute('aria-hidden', String(!active));
        panel.inert = !active;
    });
    document.querySelectorAll('.donation-mode-btn').forEach(button => {
        const active = button === selectedButton;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
    });
}

function setNominal(amount, selectedButton) {
    selectedNominal = amount;
    const input = document.getElementById('custom-nominal');
    if (input) input.value = amount.toLocaleString('en-US');

    document.querySelectorAll('.nom-btn').forEach(btn => {
        btn.classList.toggle('active-nom', btn === selectedButton);
    });
}

function formatCustomNominal(input) {
    const digits = input.value.replace(/\D/g, '');
    input.value = digits ? Number(digits).toLocaleString('en-US') : '';
}

function clearNominalSelection() {
    document.querySelectorAll('.nom-btn').forEach(btn => {
        btn.classList.remove('active-nom');
    });
}

function selectDonationProgram(programName = 'Donasi Umum') {
    const programInput = document.getElementById('donation-program');
    const section = document.getElementById('donasi');
    if (!programInput || !section) return;
    programInput.value = programName;
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function openDonateModal(campaignName = 'Donasi Umum') {
    const modal = document.getElementById('donate-modal');
    const title = document.getElementById('modal-campaign-title');
    if (!modal || !title) return;

    clearTimeout(donateModalCloseTimer);
    title.innerText = campaignName;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modal.classList.add('is-open'));
}

function closeDonateModal() {
    const modal = document.getElementById('donate-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    donateModalCloseTimer = setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 260);
}

// ==========================================================================
// 9. FORM SUBMISSIONS
// ==========================================================================
function normalizeWhatsAppNumber(value) {
    const digits = String(value || '').replace(/\D/g, '');
    return digits.startsWith('08') ? '628' + digits.slice(1) : digits;
}

function isValidWhatsAppNumber(number) {
    return /^628\d{8,11}$/.test(number);
}

function handleDonationSubmit(e) {
    e.preventDefault();

    const nameInput = document.getElementById('donor-name');
    const phoneInput = document.getElementById('donor-phone');
    const nominalInput = document.getElementById('custom-nominal');
    const programInput = document.getElementById('donation-program');
    const name = nameInput.value.trim();
    const whatsapp = normalizeWhatsAppNumber(phoneInput.value);
    const nominalText = nominalInput.value || selectedNominal || '';
    const nominal = Number(String(nominalText).replace(/\D/g, ''));
    const prayer = document.getElementById('donor-message').value.trim();

    if (!isValidWhatsAppNumber(whatsapp)) {
        phoneInput.setCustomValidity('Masukkan nomor WhatsApp Indonesia yang valid, misalnya 081234567890.');
        phoneInput.reportValidity();
        phoneInput.setCustomValidity('');
        return;
    }
    phoneInput.value = whatsapp;

    if (!Number.isSafeInteger(nominal) || nominal <= 0) {
        nominalInput.setCustomValidity('Pilih atau masukkan nominal donasi lebih dari Rp 0.');
        nominalInput.reportValidity();
        nominalInput.setCustomValidity('');
        return;
    }

    const message = [
        'Assalamu’alaikum, saya ingin mengonfirmasi donasi untuk Panti Asuhan Khadijah II.',
        `Jenis donasi: ${programInput ? programInput.value : 'Donasi Umum'}`,
        `Nominal: Rp ${nominal.toLocaleString('id-ID')}`,
        `Nama: ${name}`,
        `Nomor WhatsApp: ${whatsapp}`,
        `Doa dan harapan: ${prayer}`,
        'Saya akan melampirkan bukti transfer secara manual di chat ini.'
    ].join('\n');
    window.open(`https://wa.me/6281973245688?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    showToast('WhatsApp dibuka. Lampirkan bukti transfer di chat untuk menyelesaikan konfirmasi.');
}
function handleModalDonationSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('modal-donor-name').value;
    const nominal = document.getElementById('modal-nominal').value;
    const phone = document.getElementById('modal-donor-phone').value;
    const formatted = Number(String(nominal).replaceAll(',', '')).toLocaleString('id-ID');
    const campaign = document.getElementById('modal-campaign-title').textContent.trim();
    const message = [
        'Assalamu’alaikum, saya ingin mengonfirmasi donasi untuk Panti Asuhan Khadijah II.',
        `Program: ${campaign}`,
        `Nama: ${name.trim()}`,
        `Nominal: Rp ${formatted}`,
        `Nomor WhatsApp: ${phone.trim()}`,
        'Saya akan melampirkan bukti transfer secara manual di chat ini.'
    ].join('\n');
    const whatsappUrl = `https://wa.me/6281973245688?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    closeDonateModal();
    showToast('WhatsApp dibuka. Lampirkan bukti transfer di chat untuk menyelesaikan konfirmasi.');

    document.getElementById('modal-donor-name').value = '';
    document.getElementById('modal-donor-phone').value = '';
    document.getElementById('modal-nominal').value = '';
}

function handleGoodsDonationSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const category = data.get('goods-category');
    const quantity = String(data.get('quantity') || '').trim() || 'Belum ditentukan';
    const notes = String(data.get('notes') || '').trim() || 'Tidak ada';
    const deliveryMethod = String(data.get('delivery-method') || 'Saya antar ke panti');
    const pickupAddress = String(data.get('pickup-address') || '').trim();
    const message = [
        'Assalamu’alaikum, saya ingin mengoordinasikan donasi barang untuk Panti Asuhan Khadijah II.',
        `Nama: ${String(data.get('name')).trim()}`,
        `Nomor WhatsApp: ${String(data.get('phone')).trim()}`,
        `Jenis donasi: ${category}`,
        `Jumlah/perkiraan: ${quantity}`,
        `Catatan: ${notes}`,
        `Cara penyerahan: ${deliveryMethod}`,
        ...(deliveryMethod === 'Mohon dijemput di rumah donatur' ? [`Alamat penjemputan: ${pickupAddress || 'Akan dikirim menyusul'}`, 'Mohon konfirmasi ketersediaan dan jadwal penjemputan.'] : ['Mohon informasi waktu pengantaran yang sesuai.']),
        'Terima kasih.'
    ].join('\n');
    const url = `https://wa.me/6281973245688?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

function toggleGoodsPickupAddress() {
    const method = document.querySelector('input[name="delivery-method"]:checked');
    const wrap = document.getElementById('goods-pickup-address-wrap');
    const address = document.getElementById('goods-pickup-address');
    if (!method || !wrap || !address) return;
    const pickup = method.value === 'Mohon dijemput di rumah donatur';
    wrap.classList.toggle('hidden', !pickup);
    address.required = pickup;
}

function handleVisitSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('visit-name').value;
    const phone = document.getElementById('visit-phone').value;
    const rawDate = document.getElementById('visit-date').value;
    const date = new Date(`${rawDate}T00:00:00`).toLocaleDateString('id-ID', {
        day: 'numeric', month: 'long', year: 'numeric'
    });
    const visitTime = document.getElementById('visit-time').value;
    const guests = document.getElementById('visit-count').value;
    const purpose = document.getElementById('visit-purpose').value.trim() || 'Tidak dicantumkan';
    const message = [
        'Assalamu’alaikum, saya ingin mengonfirmasi rencana kunjungan ke Panti Asuhan Khadijah II.',
        '',
        `Nama / Instansi: ${name}`,
        `Nomor WhatsApp: ${phone}`,
        `Rencana tanggal: ${date}`,
        `Jam kunjungan: ${visitTime} WIB`,
        `Perkiraan jumlah tamu: ${guests} orang`,
        `Tujuan / agenda: ${purpose}`
    ].join('\n');
    const waUrl = `https://wa.me/6281973245688?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
}
