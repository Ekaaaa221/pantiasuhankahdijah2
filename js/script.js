// Tailwind configuration must run before the Tailwind CDN script.
window.tailwind = window.tailwind || {};
window.tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Plus Jakarta Sans', 'sans-serif'],
                    },
                    colors: {
                        emerald: {
                            50: '#f0fdf4',
                            100: '#dcfce7',
                            700: '#047857',
                            800: '#065f46',
                            900: '#064e3b',
                            950: '#022c22',
                        },
                        amber: {
                            500: '#f59e0b',
                            600: '#d97706',
                            700: '#b45309',
                        },
                        cream: '#FAF9F5',
                    }
                }
            }
        }

// Page interactions.
// 1. MOBILE MENU TOGGLE
        document.addEventListener('DOMContentLoaded', () => {
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            const mobileLinks = document.querySelectorAll('.mobile-link');

            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });

            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });
        });

        // Render gallery entries from data/galeri.js so photos and captions can be updated without editing page markup.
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
            items.forEach((item, index) => {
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
                icon.className = `fa-solid ${item.icon || 'fa-images'}`;
                const categoryLabel = document.createElement('span');
                categoryLabel.className = 'gallery-placeholder-label';
                categoryLabel.textContent = categoryNames[category];
                placeholder.append(icon, categoryLabel);
                imageArea.appendChild(placeholder);

                if (item.image) {
                    const image = document.createElement('img');
                    image.src = item.image;
                    image.alt = item.title || 'Foto kegiatan';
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

                // Update: openLightbox now takes the index for sliding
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
                }, { threshold: 0.12 });
                cards.forEach(card => revealObserver.observe(card));
            } else {
                cards.forEach(card => card.classList.add('is-visible'));
            }
        });

        // Hero photo slideshow. Directory listings let the page discover new photos automatically;
        // the fallback keeps the current local photo working on static hosts without listings.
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
                // Directory listing is often disabled; use the known photo fallback.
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
                if (layers.length > 1) timer = setInterval(() => showSlide((current + 1) % layers.length), 4000);
            }
            if (layers.length > 1) timer = setInterval(() => showSlide((current + 1) % layers.length), 4000);
        });

        // 2. TOAST NOTIFICATION SYSTEM
        function showToast(message, isSuccess = true) {
            const toast = document.getElementById('toast');
            const toastMsg = document.getElementById('toast-msg');
            const toastIcon = document.getElementById('toast-icon');

            toastMsg.innerText = message;
            toastIcon.innerHTML = isSuccess 
                ? '<i class="fa-solid fa-circle-check text-emerald-400"></i>' 
                : '<i class="fa-solid fa-triangle-exclamation text-amber-400"></i>';

            toast.classList.remove('hidden');
            toast.classList.remove('translate-y-2');
            
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 3500);
        }

        // 3. COPY TO CLIPBOARD FUNCTION
        function copyToClipboard(text, bankName) {
            // Using standard DOM copy technique for iframe safety
            const tempInput = document.createElement('input');
            tempInput.value = text;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);

            showToast(`Nomor rekening ${bankName} (${text}) berhasil disalin!`);
        }

        // 4. TAB SWITCHER (VISI / MISI)
        function switchTab(tab) {
            const visiBtn = document.getElementById('tab-visi-btn');
            const misiBtn = document.getElementById('tab-misi-btn');
            const visiContent = document.getElementById('tab-visi-content');
            const misiContent = document.getElementById('tab-misi-content');

            if(tab === 'visi') {
                visiBtn.className = "px-4 py-2 font-bold text-sm text-emerald-700 border-b-2 border-emerald-700 transition";
                misiBtn.className = "px-4 py-2 font-semibold text-sm text-slate-500 hover:text-emerald-700 transition";
                visiContent.classList.remove('hidden');
                misiContent.classList.add('hidden');
            } else {
                misiBtn.className = "px-4 py-2 font-bold text-sm text-emerald-700 border-b-2 border-emerald-700 transition";
                visiBtn.className = "px-4 py-2 font-semibold text-sm text-slate-500 hover:text-emerald-700 transition";
                misiContent.classList.remove('hidden');
                visiContent.classList.add('hidden');
            }
        }

        // 5. GALLERY FILTERING LOGIC
        let activeGalleryCategory = 'semua';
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
                    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 240;
                    card._filterTimer = setTimeout(() => { card.hidden = true; }, delay);
                }
            });
        }

        // 6. LIGHTBOX MODAL HANDLER WITH SLIDE SUPPORT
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
            modal.setAttribute('aria-hidden', 'false');
            requestAnimationFrame(() => modal.classList.add('is-open'));
            document.body.style.overflow = 'hidden'; // Stop scrolling
            document.getElementById('gallery-lightbox-close').focus({ preventScroll: true });
        }

        function updateLightbox() {
            const item = filteredItems[currentGalleryIndex];
            const img = document.getElementById('lightbox-img');
            const title = document.getElementById('lightbox-title');
            const badge = document.getElementById('lightbox-badge');
            const desc = document.getElementById('lightbox-desc');
            const dotsContainer = document.getElementById('lightbox-dots');

            const categoryNames = {
                pendidikan: 'Pendidikan',
                keagamaan: 'Keagamaan',
                keterampilan: 'Keterampilan',
                kebersamaan: 'Kebersamaan'
            };

            currentActivityPhotos = getActivityPhotos(item);
            if (currentPhotoIndex >= currentActivityPhotos.length) currentPhotoIndex = 0;
            img.onerror = () => {
                if (item.image && img.src !== new URL(item.image, document.baseURI).href) img.src = item.image;
            };
            img.src = currentActivityPhotos[currentPhotoIndex] || item.image || '';
            img.alt = `${item.title} — foto ${currentPhotoIndex + 1} dari ${currentActivityPhotos.length}`;
            title.innerText = item.title;
            badge.innerText = categoryNames[item.category] || item.category;
            desc.innerText = item.description;

            // Update Dots
            dotsContainer.innerHTML = '';
            currentActivityPhotos.forEach((_, idx) => {
                const dot = document.createElement('div');
                dot.className = `w-2 h-2 rounded-full transition-all ${idx === currentPhotoIndex ? 'bg-emerald-500 w-6' : 'bg-white/30'}`;
                dotsContainer.appendChild(dot);
            });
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
            if (modal.classList.contains('hidden')) return;
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            clearTimeout(lightboxCloseTimer);
            lightboxCloseTimer = setTimeout(() => modal.classList.add('hidden'), 290);
            document.body.style.overflow = ''; // Restore scrolling
            if (lightboxReturnFocus && typeof lightboxReturnFocus.focus === 'function') lightboxReturnFocus.focus({ preventScroll: true });
        }

        // Add keyboard support for lightbox
        document.addEventListener('keydown', (e) => {
            const modal = document.getElementById('lightbox-modal');
            if (!modal.classList.contains('hidden')) {
                if (e.key === 'ArrowRight') nextSlide();
                if (e.key === 'ArrowLeft') prevSlide();
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'Tab') {
                    const focusable = [...modal.querySelectorAll('button:not([disabled])')];
                    const first = focusable[0], last = focusable[focusable.length - 1];
                    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
                }
            }
        });

        // 7. DONATION SECTION LOGIC (NOMINAL & CATEGORY)
        let selectedCategory = 'Donasi Umum';
        let selectedNominal = 0;

        function selectDonationCategory(cat, selectedButton) {
            selectedCategory = cat;
            document.querySelectorAll('.cat-btn').forEach(btn => {
                const isSelected = btn === selectedButton;
                btn.classList.remove('border-emerald-700', 'bg-emerald-50', 'text-emerald-800');
                btn.classList.toggle('active-cat', isSelected);
                btn.classList.toggle('font-bold', isSelected);
                btn.classList.toggle('font-semibold', !isSelected);
                if (isSelected) {
                    btn.classList.add('border-emerald-700', 'bg-emerald-50', 'text-emerald-800');
                } else {
                    btn.classList.add('border-slate-200', 'text-slate-700');
                }
                btn.setAttribute('aria-pressed', String(isSelected));
            });
        }

        // Change between money and in-kind panels; the inactive panel is also removed from keyboard navigation.
        function switchDonationMode(mode, selectedButton) {
            const panels = [
                document.getElementById('money-donation-panel'),
                document.getElementById('goods-donation-panel')
            ];
            const isGoods = mode === 'goods';
            panels.forEach((panel, index) => {
                const active = isGoods ? index === 1 : index === 0;
                panel.classList.toggle('is-active', active);
                panel.setAttribute('aria-hidden', String(!active));
                panel.inert = !active;
            });
            document.querySelectorAll('.donation-mode-btn').forEach(button => {
                const active = button === selectedButton;
                button.classList.toggle('is-selected', active);
                button.setAttribute('aria-pressed', String(active));
            });
        }

        function handleGoodsDonationSubmit(e) {
            e.preventDefault();
            const form = e.currentTarget;
            const data = new FormData(form);
            const category = data.get('goods-category');
            const quantity = String(data.get('quantity') || '').trim() || 'Belum ditentukan';
            const notes = String(data.get('notes') || '').trim() || 'Tidak ada';
            const message = [
                'Assalamu’alaikum, saya ingin mengoordinasikan donasi barang untuk Panti Asuhan Khadijah II.',
                `Nama: ${String(data.get('name')).trim()}`,
                `Nomor WhatsApp: ${String(data.get('phone')).trim()}`,
                `Jenis donasi: ${category}`,
                `Jumlah/perkiraan: ${quantity}`,
                `Catatan: ${notes}`,
                'Mohon informasi waktu pengantaran yang sesuai. Terima kasih.'
            ].join('\n');
            const url = `https://wa.me/6281973245688?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank', 'noopener,noreferrer');
        }

        function setNominal(amount) {
            selectedNominal = amount;
            document.getElementById('custom-nominal').value = amount.toLocaleString('en-US');
            
            const nomBtns = document.querySelectorAll('.nom-btn');
            nomBtns.forEach(btn => {
                btn.classList.remove('bg-emerald-700', 'text-white');
                btn.classList.add('text-slate-700');
            });
            event.target.classList.add('bg-emerald-700', 'text-white');
        }

        function formatCustomNominal(input) {
            const digits = input.value.replace(/\D/g, '');
            input.value = digits ? Number(digits).toLocaleString('en-US') : '';
        }

        function clearNominalSelection() {
            const nomBtns = document.querySelectorAll('.nom-btn');
            nomBtns.forEach(btn => {
                btn.classList.remove('bg-emerald-700', 'text-white');
            });
        }

        // 8. DONATE MODAL HANDLER
        function openDonateModal(campaignName = 'Donasi Umum') {
            document.getElementById('modal-campaign-title').innerText = campaignName;
            document.getElementById('donate-modal').classList.remove('hidden');
        }

        function closeDonateModal() {
            document.getElementById('donate-modal').classList.add('hidden');
        }

        // 9. FORM SUBMISSION HANDLERS
        function handleDonationSubmit(e) {
            e.preventDefault();
            const name = document.getElementById('donor-name').value;
            const nominal = document.getElementById('custom-nominal').value || selectedNominal || 'Nominal Bebas';
            const phone = document.getElementById('donor-phone').value;

            showToast(`Jazakumullah Khairan, Bpk/Ibu ${name}! Konfirmasi donasi sebesar Rp ${Number(String(nominal).replaceAll(',', '')).toLocaleString('id-ID')} telah diproses.`);
            
            // Reset form
            document.getElementById('donor-name').value = '';
            document.getElementById('donor-phone').value = '';
            document.getElementById('donor-message').value = '';
            document.getElementById('custom-nominal').value = '';
        }

        function handleModalDonationSubmit(e) {
            e.preventDefault();
            const name = document.getElementById('modal-donor-name').value;
            const nominal = document.getElementById('modal-nominal').value;

            closeDonateModal();
            showToast(`Terima kasih Bpk/Ibu ${name}! Donasi sebesar Rp ${Number(String(nominal).replaceAll(',', '')).toLocaleString('id-ID')} telah dicatat.`);

            document.getElementById('modal-donor-name').value = '';
            document.getElementById('modal-donor-phone').value = '';
            document.getElementById('modal-nominal').value = '';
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
