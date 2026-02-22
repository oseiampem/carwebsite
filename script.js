/* ============================================================
   KB's Motors — Premium Automotive Marketplace
   Main Application Script
   ============================================================ */

(() => {
    'use strict';

    // ===================== DATA =====================

    const WHATSAPP_NUMBER = '233543590706';
    const GHANA_CITIES = ['Accra','Kumasi','Takoradi','Tamale','Cape Coast','Tema','Sunyani','Ho','Koforidua','Bolgatanga','Wa','Techiman'];

    // Unsplash car images
    const carImages = [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1542362567-b07e54358753?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1606611013016-969c19ba27a5?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1597007066540-091c2f3af9f4?w=600&h=400&fit=crop',
        'https://images.unsplash.com/photo-1625231334401-3c66a12bd28d?w=600&h=400&fit=crop',
    ];

    // Vehicle listings data
    const vehicles = [
        { id: 1, year: 2023, make: 'Toyota', model: 'Camry', price: 320000, mileage: '12,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Foreign Used', body: 'Sedan', location: 'Accra', verified: true },
        { id: 2, year: 2022, make: 'Mercedes-Benz', model: 'GLE 350', price: 850000, mileage: '18,500 km', transmission: 'Automatic', fuel: 'Diesel', condition: 'Foreign Used', body: 'SUV', location: 'East Legon, Accra', verified: true },
        { id: 3, year: 2024, make: 'Toyota', model: 'Land Cruiser Prado', price: 1200000, mileage: '5,200 km', transmission: 'Automatic', fuel: 'Diesel', condition: 'Brand New', body: 'SUV', location: 'Tema', verified: true },
        { id: 4, year: 2021, make: 'Honda', model: 'Civic', price: 210000, mileage: '35,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Foreign Used', body: 'Sedan', location: 'Kumasi', verified: false },
        { id: 5, year: 2020, make: 'Hyundai', model: 'Tucson', price: 280000, mileage: '42,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Ghana Used', body: 'SUV', location: 'Takoradi', verified: false },
        { id: 6, year: 2023, make: 'BMW', model: 'X5 xDrive40i', price: 920000, mileage: '8,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Foreign Used', body: 'SUV', location: 'Accra', verified: true },
        { id: 7, year: 2019, make: 'Toyota', model: 'Corolla', price: 155000, mileage: '65,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Ghana Used', body: 'Sedan', location: 'Cape Coast', verified: false },
        { id: 8, year: 2022, make: 'Ford', model: 'Ranger Wildtrak', price: 480000, mileage: '22,000 km', transmission: 'Automatic', fuel: 'Diesel', condition: 'Foreign Used', body: 'Pickup', location: 'Tamale', verified: true },
        { id: 9, year: 2023, make: 'Kia', model: 'Sportage', price: 350000, mileage: '10,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Brand New', body: 'SUV', location: 'Accra', verified: true },
        { id: 10, year: 2020, make: 'Nissan', model: 'Kicks', price: 195000, mileage: '38,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Foreign Used', body: 'Crossover', location: 'Sunyani', verified: false },
        { id: 11, year: 2021, make: 'Volkswagen', model: 'Golf 8', price: 265000, mileage: '28,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Foreign Used', body: 'Hatchback', location: 'Ho', verified: false },
        { id: 12, year: 2024, make: 'Lexus', model: 'RX 350', price: 980000, mileage: '3,500 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Brand New', body: 'SUV', location: 'Accra', verified: true },
        { id: 13, year: 2018, make: 'Toyota', model: 'Hilux', price: 290000, mileage: '78,000 km', transmission: 'Manual', fuel: 'Diesel', condition: 'Ghana Used', body: 'Pickup', location: 'Bolgatanga', verified: false },
        { id: 14, year: 2022, make: 'Audi', model: 'Q7 55 TFSI', price: 870000, mileage: '15,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Foreign Used', body: 'SUV', location: 'Accra', verified: true },
        { id: 15, year: 2023, make: 'Hyundai', model: 'Elantra', price: 230000, mileage: '9,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Brand New', body: 'Sedan', location: 'Tema', verified: false },
        { id: 16, year: 2019, make: 'Honda', model: 'CR-V', price: 310000, mileage: '48,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Foreign Used', body: 'SUV', location: 'Koforidua', verified: false },
        { id: 17, year: 2025, make: 'Porsche', model: 'Cayenne', price: 2100000, mileage: '1,200 km', transmission: 'Automatic', fuel: 'Hybrid', condition: 'Brand New', body: 'SUV', location: 'Accra', verified: true },
        { id: 18, year: 2021, make: 'Kia', model: 'Cerato', price: 175000, mileage: '32,000 km', transmission: 'Automatic', fuel: 'Petrol', condition: 'Ghana Used', body: 'Sedan', location: 'Wa', verified: false },
        { id: 19, year: 2022, make: 'Land Rover', model: 'Defender 110', price: 1350000, mileage: '11,000 km', transmission: 'Automatic', fuel: 'Diesel', condition: 'Foreign Used', body: 'SUV', location: 'Accra', verified: true },
        { id: 20, year: 2020, make: 'Nissan', model: 'Almera', price: 125000, mileage: '55,000 km', transmission: 'Manual', fuel: 'Petrol', condition: 'Ghana Used', body: 'Sedan', location: 'Techiman', verified: false },
    ];

    // Auction data
    const auctions = [
        { id: 101, year: 2022, make: 'Mercedes-Benz', model: 'C300', currentBid: 380000, buyNow: 520000, location: 'Accra', verified: true, hoursLeft: 4, minutesLeft: 23 },
        { id: 102, year: 2023, make: 'BMW', model: '330i', currentBid: 420000, buyNow: 580000, location: 'Tema', verified: true, hoursLeft: 12, minutesLeft: 45 },
        { id: 103, year: 2021, make: 'Toyota', model: 'RAV4', currentBid: 240000, buyNow: 340000, location: 'Kumasi', verified: false, hoursLeft: 8, minutesLeft: 10 },
        { id: 104, year: 2020, make: 'Audi', model: 'A4', currentBid: 290000, buyNow: 400000, location: 'Accra', verified: true, hoursLeft: 23, minutesLeft: 55 },
        { id: 105, year: 2023, make: 'Lexus', model: 'ES 350', currentBid: 550000, buyNow: 720000, location: 'Accra', verified: true, hoursLeft: 6, minutesLeft: 30 },
        { id: 106, year: 2019, make: 'Honda', model: 'Accord', currentBid: 180000, buyNow: 260000, location: 'Takoradi', verified: false, hoursLeft: 2, minutesLeft: 14 },
        { id: 107, year: 2022, make: 'Ford', model: 'Explorer', currentBid: 410000, buyNow: 560000, location: 'Tamale', verified: false, hoursLeft: 16, minutesLeft: 8 },
        { id: 108, year: 2024, make: 'Toyota', model: 'Highlander', currentBid: 520000, buyNow: 680000, location: 'Accra', verified: true, hoursLeft: 48, minutesLeft: 0 },
        { id: 109, year: 2021, make: 'Hyundai', model: 'Santa Fe', currentBid: 260000, buyNow: 370000, location: 'Cape Coast', verified: false, hoursLeft: 10, minutesLeft: 33 },
        { id: 110, year: 2023, make: 'Kia', model: 'Sorento', currentBid: 340000, buyNow: 460000, location: 'Sunyani', verified: false, hoursLeft: 19, minutesLeft: 50 },
        { id: 111, year: 2020, make: 'Volkswagen', model: 'Tiguan', currentBid: 220000, buyNow: 310000, location: 'Ho', verified: false, hoursLeft: 5, minutesLeft: 42 },
        { id: 112, year: 2022, make: 'Porsche', model: 'Macan', currentBid: 780000, buyNow: 950000, location: 'Accra', verified: true, hoursLeft: 36, minutesLeft: 15 },
        { id: 113, year: 2021, make: 'Land Rover', model: 'Discovery Sport', currentBid: 390000, buyNow: 520000, location: 'Tema', verified: true, hoursLeft: 14, minutesLeft: 27 },
        { id: 114, year: 2019, make: 'Nissan', model: 'Pathfinder', currentBid: 210000, buyNow: 300000, location: 'Koforidua', verified: false, hoursLeft: 7, minutesLeft: 55 },
        { id: 115, year: 2023, make: 'Mercedes-Benz', model: 'GLC 300', currentBid: 620000, buyNow: 800000, location: 'Accra', verified: true, hoursLeft: 28, minutesLeft: 38 },
    ];

    // Dealers
    const dealers = [
        { name: 'Platinum Auto Ghana', location: 'East Legon, Accra', initials: 'PA', desc: 'Authorized dealer specializing in premium European vehicles. Over 15 years of excellence in the Ghanaian automotive market with a reputation for quality and integrity.' },
        { name: 'Kumasi Motors Ltd', location: 'Adum, Kumasi', initials: 'KM', desc: 'The Ashanti Region\'s leading vehicle dealership offering a wide range of Japanese and Korean vehicles at competitive prices with comprehensive after-sales support.' },
        { name: 'Coastal Auto Hub', location: 'Takoradi', initials: 'CA', desc: 'Western Region\'s trusted name in quality pre-owned vehicles. Specializing in SUVs and pickup trucks built for Ghana\'s diverse terrain.' },
        { name: 'Savannah Vehicle Centre', location: 'Tamale', initials: 'SV', desc: 'Northern Ghana\'s premier automotive destination. Providing durable and reliable vehicles suited for the northern road conditions and lifestyle.' },
        { name: 'Tema Port Auto Sales', location: 'Community 1, Tema', initials: 'TP', desc: 'Direct port importers offering the freshest foreign used vehicles at the best prices. All vehicles come with complete documentation and customs clearance.' },
        { name: 'Golden Gate Motors', location: 'Osu, Accra', initials: 'GG', desc: 'Luxury and performance vehicle specialists. Home to the finest selection of Mercedes-Benz, BMW, Audi, and Range Rover vehicles in Ghana.' },
    ];

    // ===================== DOM =====================

    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

    // ===================== NAVIGATION =====================

    function initNavigation() {
        const navLinks = $$('[data-page]');
        const pages = $$('.page');
        const mobileToggle = $('#mobileToggle');
        const mainNav = $('#mainNav');

        function showPage(pageId) {
            pages.forEach(p => p.classList.remove('active'));
            const target = $(`#page-${pageId}`);
            if (target) target.classList.add('active');

            navLinks.forEach(l => {
                l.classList.toggle('active', l.dataset.page === pageId && l.closest('.main-nav'));
            });

            mainNav.classList.remove('open');
            mobileToggle.classList.remove('open');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        navLinks.forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                showPage(link.dataset.page);
            });
        });

        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
            mobileToggle.classList.toggle('open');
        });

        // Header scroll effect
        window.addEventListener('scroll', () => {
            $('#siteHeader').classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // ===================== HERO =====================

    function initHero() {
        // Particles
        const container = $('#heroParticles');
        if (container) {
            for (let i = 0; i < 30; i++) {
                const p = document.createElement('div');
                p.className = 'hero-particle';
                p.style.left = Math.random() * 100 + '%';
                p.style.top = Math.random() * 100 + '%';
                p.style.animationDelay = Math.random() * 4 + 's';
                p.style.animationDuration = (3 + Math.random() * 3) + 's';
                container.appendChild(p);
            }
        }

        // Counter animation
        $$('.stat-num[data-count]').forEach(el => {
            const target = parseInt(el.dataset.count);
            let current = 0;
            const inc = target / 60;
            const timer = setInterval(() => {
                current += inc;
                if (current >= target) { current = target; clearInterval(timer); }
                el.textContent = Math.floor(current).toLocaleString() + (target >= 1000 ? '+' : '+');
            }, 25);
        });
    }

    // ===================== VEHICLE CARDS =====================

    function formatPrice(price) {
        return '₵' + price.toLocaleString();
    }

    function getCarName(v) {
        return `${v.year} ${v.make} ${v.model}`;
    }

    function createVehicleCard(v, idx) {
        const imgUrl = carImages[idx % carImages.length];
        const name = getCarName(v);
        return `
        <div class="vehicle-card" style="animation-delay:${(idx % 6) * 0.05}s">
            <div class="card-image">
                <img src="${imgUrl}" alt="${name}" loading="lazy" onerror="this.style.display='none'">
                <div class="card-badge">
                    ${v.verified ? '<span class="badge badge-verified">✓ Verified</span>' : ''}
                    <span class="badge badge-condition">${v.condition}</span>
                </div>
            </div>
            <div class="card-body">
                <h3 class="card-title">${name}</h3>
                <div class="card-price">${formatPrice(v.price)}</div>
                <div class="card-specs">
                    <span class="spec-tag">${v.mileage}</span>
                    <span class="spec-tag">${v.transmission}</span>
                    <span class="spec-tag">${v.fuel}</span>
                    <span class="spec-tag">${v.body}</span>
                </div>
                <div class="card-meta">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    ${v.location}
                </div>
                <div class="card-actions">
                    <button class="btn btn-outline btn-sm" onclick="KBMotors.viewDetails(${v.id})">View Details</button>
                    <button class="btn btn-gold btn-sm" onclick="KBMotors.contactSeller('${name}')">Contact Seller</button>
                </div>
            </div>
        </div>`;
    }

    // ===================== FEATURED =====================

    function renderFeatured() {
        const featured = vehicles.filter(v => v.verified).slice(0, 6);
        const grid = $('#featuredGrid');
        if (grid) grid.innerHTML = featured.map((v, i) => createVehicleCard(v, i)).join('');
    }

    // ===================== BUY CARS =====================

    function initBuyPage() {
        // Populate filter dropdowns
        const makes = [...new Set(vehicles.map(v => v.make))].sort();
        const years = [...new Set(vehicles.map(v => v.year))].sort((a, b) => b - a);
        const locations = [...new Set(vehicles.map(v => v.location.split(',').pop().trim()))].sort();

        const makeSelect = $('#filterMake');
        makes.forEach(m => { const o = document.createElement('option'); o.value = m; o.textContent = m; makeSelect.appendChild(o); });

        const yearSelect = $('#filterYear');
        years.forEach(y => { const o = document.createElement('option'); o.value = y; o.textContent = y; yearSelect.appendChild(o); });

        const locSelect = $('#filterLocation');
        GHANA_CITIES.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; locSelect.appendChild(o); });

        // Filter logic
        const filterIds = ['filterMake','filterPrice','filterYear','filterTransmission','filterFuel','filterCondition','filterBody','filterLocation'];
        filterIds.forEach(id => {
            const el = $(`#${id}`);
            if (el) el.addEventListener('change', applyFilters);
        });

        $('#filterReset').addEventListener('click', () => {
            filterIds.forEach(id => { const el = $(`#${id}`); if (el) el.value = ''; });
            applyFilters();
        });

        // Mobile filter toggle
        $('#filterToggleMobile').addEventListener('click', () => {
            $('#filtersSidebar').classList.toggle('open');
        });
        $('#filterApplyMobile').addEventListener('click', () => {
            $('#filtersSidebar').classList.remove('open');
        });

        applyFilters();
    }

    function applyFilters() {
        const make = $('#filterMake').value;
        const priceRange = $('#filterPrice').value;
        const year = $('#filterYear').value;
        const trans = $('#filterTransmission').value;
        const fuel = $('#filterFuel').value;
        const cond = $('#filterCondition').value;
        const body = $('#filterBody').value;
        const loc = $('#filterLocation').value;

        let filtered = vehicles.filter(v => {
            if (make && v.make !== make) return false;
            if (year && v.year !== parseInt(year)) return false;
            if (trans && v.transmission !== trans) return false;
            if (fuel && v.fuel !== fuel) return false;
            if (cond && v.condition !== cond) return false;
            if (body && v.body !== body) return false;
            if (loc && !v.location.includes(loc)) return false;
            if (priceRange) {
                const [min, max] = priceRange.split('-').map(Number);
                if (v.price < min || v.price > max) return false;
            }
            return true;
        });

        const grid = $('#listingsGrid');
        if (grid) {
            grid.innerHTML = filtered.length
                ? filtered.map((v, i) => createVehicleCard(v, v.id - 1)).join('')
                : '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:60px 0;">No vehicles match your filters. Try adjusting your criteria.</p>';
        }
        $('#resultsCount').textContent = `${filtered.length} vehicle${filtered.length !== 1 ? 's' : ''} found`;
    }

    // ===================== AUCTIONS =====================

    function renderAuctions() {
        const grid = $('#auctionsGrid');
        if (!grid) return;

        // Set absolute end times
        auctions.forEach(a => {
            if (!a.endTime) {
                a.endTime = Date.now() + (a.hoursLeft * 3600000) + (a.minutesLeft * 60000) + Math.floor(Math.random() * 3600000);
            }
        });

        grid.innerHTML = auctions.map((a, i) => {
            const name = getCarName(a);
            const imgUrl = carImages[(i + 5) % carImages.length];
            return `
            <div class="vehicle-card auction-card" style="animation-delay:${(i % 6) * 0.05}s">
                <div class="card-image">
                    <img src="${imgUrl}" alt="${name}" loading="lazy" onerror="this.style.display='none'">
                    <div class="card-badge">
                        ${a.verified ? '<span class="badge badge-verified">✓ Verified</span>' : ''}
                        <span class="badge badge-auction">AUCTION</span>
                    </div>
                </div>
                <div class="card-body">
                    <h3 class="card-title">${name}</h3>
                    <div class="card-bid-section">
                        <div><span class="bid-label">Current Bid</span><div class="bid-amount">${formatPrice(a.currentBid)}</div></div>
                    </div>
                    <div class="auction-timer" data-end="${a.endTime}" id="timer-${a.id}">
                        <div class="timer-unit"><span class="timer-num" data-d>00</span><span class="timer-label">Days</span></div>
                        <div class="timer-unit"><span class="timer-num" data-h>00</span><span class="timer-label">Hrs</span></div>
                        <div class="timer-unit"><span class="timer-num" data-m>00</span><span class="timer-label">Min</span></div>
                        <div class="timer-unit"><span class="timer-num" data-s>00</span><span class="timer-label">Sec</span></div>
                    </div>
                    <div class="card-meta">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                        ${a.location}
                    </div>
                    <div class="card-actions">
                        <button class="btn btn-outline btn-sm" onclick="KBMotors.placeBid(${a.id})">Place Bid</button>
                        <button class="btn btn-gold btn-sm" onclick="KBMotors.buyNow(${a.id})">Buy Now ${formatPrice(a.buyNow)}</button>
                    </div>
                </div>
            </div>`;
        }).join('');

        startAuctionTimers();
    }

    function startAuctionTimers() {
        function tick() {
            const now = Date.now();
            $$('.auction-timer').forEach(timer => {
                const end = parseInt(timer.dataset.end);
                let diff = Math.max(0, end - now);
                const d = Math.floor(diff / 86400000); diff %= 86400000;
                const h = Math.floor(diff / 3600000); diff %= 3600000;
                const m = Math.floor(diff / 60000); diff %= 60000;
                const s = Math.floor(diff / 1000);
                const dEl = timer.querySelector('[data-d]');
                const hEl = timer.querySelector('[data-h]');
                const mEl = timer.querySelector('[data-m]');
                const sEl = timer.querySelector('[data-s]');
                if (dEl) dEl.textContent = String(d).padStart(2, '0');
                if (hEl) hEl.textContent = String(h).padStart(2, '0');
                if (mEl) mEl.textContent = String(m).padStart(2, '0');
                if (sEl) sEl.textContent = String(s).padStart(2, '0');
            });
            requestAnimationFrame(tick);
        }
        tick();
    }

    // ===================== DEALERS =====================

    function renderDealers() {
        const grid = $('#dealersGrid');
        if (!grid) return;
        grid.innerHTML = dealers.map(d => `
        <div class="dealer-card">
            <div class="dealer-avatar">${d.initials}</div>
            <h3>${d.name}</h3>
            <p class="dealer-location">${d.location}</p>
            <div class="dealer-verified">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                Verified Dealer
            </div>
            <p class="dealer-desc">${d.desc}</p>
            <button class="btn btn-outline btn-sm" data-page="buy">View Inventory</button>
        </div>`).join('');

        // Attach nav listeners to dealer buttons
        grid.querySelectorAll('[data-page]').forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                $$('.page').forEach(p => p.classList.remove('active'));
                $(`#page-${btn.dataset.page}`).classList.add('active');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
    }

    // ===================== FORMS =====================

    function initForms() {
        // Sell form
        const sellForm = $('#sellForm');
        if (sellForm) {
            sellForm.addEventListener('submit', e => {
                e.preventDefault();
                showToast('Your listing has been submitted for review. We\'ll be in touch shortly!');
                sellForm.reset();
            });
        }

        // Image upload trigger
        const uploadArea = $('#imageUpload');
        const fileInput = $('#sellImages');
        if (uploadArea && fileInput) {
            uploadArea.addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', () => {
                const count = fileInput.files.length;
                if (count) uploadArea.querySelector('p').textContent = `${count} image${count > 1 ? 's' : ''} selected`;
            });
        }

        // Contact form
        const contactForm = $('#contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', e => {
                e.preventDefault();
                showToast('Message sent successfully! We\'ll get back to you soon.');
                contactForm.reset();
            });
        }

        // Login form
        const loginForm = $('#loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', e => {
                e.preventDefault();
                showToast('Login functionality coming soon. Stay tuned!');
            });
        }
    }

    // ===================== MODAL =====================

    function openModal(content) {
        const overlay = $('#modalOverlay');
        const body = $('#modalBody');
        body.innerHTML = content;
        overlay.classList.add('open');
    }

    function closeModal() {
        $('#modalOverlay').classList.remove('open');
    }

    function initModal() {
        $('#modalClose').addEventListener('click', closeModal);
        $('#modalOverlay').addEventListener('click', e => {
            if (e.target === e.currentTarget) closeModal();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') closeModal();
        });
    }

    // ===================== TOAST =====================

    function showToast(msg) {
        const toast = $('#toast');
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    }

    // ===================== PUBLIC API =====================

    window.KBMotors = {
        contactSeller(carName) {
            const msg = encodeURIComponent(`Hello, I'm interested in the ${carName} listed on KB's Motors.`);
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
        },

        viewDetails(id) {
            const v = vehicles.find(v => v.id === id);
            if (!v) return;
            const name = getCarName(v);
            openModal(`
                <h2>${name}</h2>
                <p class="modal-price">${formatPrice(v.price)}</p>
                <div class="modal-specs">
                    <div class="modal-spec"><span class="modal-spec-label">Year</span><span class="modal-spec-value">${v.year}</span></div>
                    <div class="modal-spec"><span class="modal-spec-label">Make</span><span class="modal-spec-value">${v.make}</span></div>
                    <div class="modal-spec"><span class="modal-spec-label">Model</span><span class="modal-spec-value">${v.model}</span></div>
                    <div class="modal-spec"><span class="modal-spec-label">Mileage</span><span class="modal-spec-value">${v.mileage}</span></div>
                    <div class="modal-spec"><span class="modal-spec-label">Transmission</span><span class="modal-spec-value">${v.transmission}</span></div>
                    <div class="modal-spec"><span class="modal-spec-label">Fuel Type</span><span class="modal-spec-value">${v.fuel}</span></div>
                    <div class="modal-spec"><span class="modal-spec-label">Condition</span><span class="modal-spec-value">${v.condition}</span></div>
                    <div class="modal-spec"><span class="modal-spec-label">Body Type</span><span class="modal-spec-value">${v.body}</span></div>
                    <div class="modal-spec"><span class="modal-spec-label">Location</span><span class="modal-spec-value">${v.location}</span></div>
                    <div class="modal-spec"><span class="modal-spec-label">Status</span><span class="modal-spec-value">${v.verified ? '✓ Verified' : 'Standard'}</span></div>
                </div>
                <div class="card-actions">
                    <button class="btn btn-gold" onclick="KBMotors.contactSeller('${name}')">Contact Seller via WhatsApp</button>
                </div>
            `);
        },

        placeBid(id) {
            const a = auctions.find(a => a.id === id);
            if (!a) return;
            const name = getCarName(a);
            const suggestedBid = a.currentBid + 5000;
            openModal(`
                <h2>Place Bid</h2>
                <p style="color:var(--text-secondary);margin-bottom:20px">${name}</p>
                <p style="margin-bottom:8px;font-size:0.82rem;color:var(--text-muted)">Current Bid: <strong style="color:var(--gold)">${formatPrice(a.currentBid)}</strong></p>
                <div class="form-group" style="margin-bottom:24px">
                    <label for="bidAmount">Your Bid (₵)</label>
                    <input type="number" id="bidAmount" value="${suggestedBid}" min="${a.currentBid + 1000}" style="width:100%;padding:12px 16px;background:var(--bg-primary);color:var(--text-primary);border:1px solid var(--border);border-radius:var(--radius-sm);">
                </div>
                <button class="btn btn-gold btn-full" onclick="KBMotors.confirmBid(${id})">Confirm Bid</button>
            `);
        },

        confirmBid(id) {
            closeModal();
            showToast('Your bid has been placed successfully!');
        },

        buyNow(id) {
            const a = auctions.find(a => a.id === id);
            if (!a) return;
            const name = getCarName(a);
            KBMotors.contactSeller(`${name} (Buy Now - ${formatPrice(a.buyNow)})`);
        }
    };

    // ===================== INIT =====================

    function init() {
        initNavigation();
        initHero();
        renderFeatured();
        initBuyPage();
        renderAuctions();
        renderDealers();
        initForms();
        initModal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
