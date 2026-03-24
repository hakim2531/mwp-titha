const API_URL = "http://localhost:3000/products";
let allProducts = [];
let cartTotal = 0;

const fetchProducts = async () => {
    try {
        console.log("Menghubungkan ke server database...");
        setTimeout(async () => {
            const response = await axios.get(API_URL);
            allProducts = response.data;

            renderCatalog(allProducts);
            applyFilter('Peringkat Atas');
        }, 500);

    } catch (err) {
        console.error("Gagal konek ke server! Pastikan npx json-server db.json jalan.", err);
    }
};

function renderCatalog(products) {
    const list = document.getElementById('main-product-list');
    if (!list) return;
    list.innerHTML = '';
    products.forEach(product => {
        list.appendChild(createCard(product));
    });
}

function renderRecommendedCards(products) {
    const container = document.getElementById('reco-product-list');
    if (!container) return;
    container.innerHTML = "";
    products.forEach(product => container.appendChild(createCard(product)));
}

function createCard(product) {
    const km = (Math.random() * 4 + 1).toFixed(1);
    const card = document.createElement('div');
    card.className = 'product-card-premium';
    card.innerHTML = `
        <div class="wishlist-container">
            <button class="love-btn" onclick="toggleLove(this)">
                <ion-icon name="heart"></ion-icon>
            </button>
        </div>
        <div class="card-img-wrapper">
            <img src="${product.image}" alt="${product.title}">
            <span class="badge-distance">
                <ion-icon name="location"></ion-icon> ${km} km
            </span>
        </div>
        <div class="card-content">
            <div class="stats-row">
                <span class="rating-box">
                    <ion-icon name="star"></ion-icon> ${product.rating.rate}
                </span>
                <span style="font-size:12px;color:#888;">
                    <ion-icon name="heart"></ion-icon> <span class="l-count">0</span> suka
                </span>
            </div>
            <h4 class="card-title">${product.title}</h4>
            <p class="card-price" style="color:#2b78e4; font-weight:900;">Rp ${product.price.toLocaleString('id-ID')}</p>
            <div class="action-row">
                <button class="rent-action-btn" onclick="addToCart(event)">Mulai Sewa</button>
                <button class="mini-cart-btn" onclick="addToCart(event)">
                    <ion-icon name="cart-outline"></ion-icon>
                </button>
            </div>
        </div>`;
    return card;
}

function performFilter() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const cat = document.getElementById('categoryFilter').value.toLowerCase();
    const sort = document.getElementById('sortOptions').value;

    let filtered = allProducts.filter(p => p.title.toLowerCase().includes(query));

    if (cat !== 'all') {
        filtered = filtered.filter(p => p.category.toLowerCase() === cat);
    }

    if (sort === 'priceLowHigh') filtered.sort((a, b) => a.price - b.price);
    else if (sort === 'priceHighLow') filtered.sort((a, b) => b.price - a.price);
    else if (sort === 'nameAZ') filtered.sort((a, b) => a.title.localeCompare(b.title));

    renderCatalog(filtered);
}

window.applyFilter = function (type) {
    const filterText = document.getElementById('current-filter-text');

    if (filterText) filterText.innerText = "Berdasarkan: " + type;

    document.getElementById('filterDropdown').classList.remove('show-filter');
    const arrow = document.getElementById('arrow-icon');
    if (arrow) arrow.classList.remove('rotate-arrow');

    if (type === 'Peringkat Atas') {
        const topRated = allProducts.filter(p => p.rating.rate >= 4.0);
        renderRecommendedCards(topRated.slice(0, 4));
    }
    else if (type === 'Terdekat') {
        renderRecommendedCards(allProducts.slice(0, 3));
    }
    else if (type === 'Ikuti') {
        document.getElementById('reco-product-list').innerHTML = `
            <div style="width: 100%; grid-column: 1 / -1; display: flex; flex-direction: column; align-items: center; padding: 40px; color: #aaa;">
                <ion-icon name="storefront-outline" style="font-size: 48px; margin-bottom: 10px;"></ion-icon>
                <p>Belum ada toko yang diikuti di Surabaya.</p>
            </div>`;
    }
};

window.toggleLove = function (btn) {
    // 1. Tambah/Hapus class 'active' untuk warna merah
    btn.classList.toggle('active');

    // 2. Cari elemen angka suka (.l-count) di dalam kartu yang sama
    const card = btn.closest('.product-card-premium');
    const countSpan = card.querySelector('.l-count');

    // 3. Ambil angka saat ini
    let currentCount = parseInt(countSpan.innerText);

    // 4. Logika Tambah/Kurang:
    if (btn.classList.contains('active')) {
        countSpan.innerText = currentCount + 1; // Jika jadi merah, +1
    } else {
        countSpan.innerText = currentCount - 1; // Jika abu-abu lagi, -1
    }
};

window.addToCart = (e) => {
    e.stopPropagation();
    cartTotal++;
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.innerText = cartTotal;
        badge.classList.remove('badge-bump');
        void badge.offsetWidth;
        badge.classList.add('badge-bump');
    }
    showToast("Berhasil simpan ke server!");
};

function showToast(m) {
    const c = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = 'toast-msg';
    t.innerHTML = `<span>${m}</span>`;
    c.appendChild(t);
    setTimeout(() => {
        t.style.animation = "slideIn 0.5s reverse forwards";
        setTimeout(() => t.remove(), 500);
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();


    const fBtn = document.getElementById('filterBtn');
    if (fBtn) {
        fBtn.onclick = () => {
            document.getElementById('filterDropdown').classList.toggle('show-filter');
            document.getElementById('arrow-icon').classList.toggle('rotate-arrow');
        };
    }

    // Event Listeners untuk Search & Filter (Gunakan 'change' untuk select)
    document.getElementById('searchInput').addEventListener('input', performFilter);
    document.getElementById('categoryFilter').addEventListener('change', performFilter);
    document.getElementById('sortOptions').addEventListener('change', performFilter);

    const heroBtn = document.querySelector('.hero-action-btn');
    if (heroBtn) {
        heroBtn.onclick = () => {
            document.querySelector('.products').scrollIntoView({ behavior: 'smooth' });
        };
    }

    function performFilter() {
        const query = document.getElementById('searchInput').value.toLowerCase();
        const cat = document.getElementById('categoryFilter').value.toLowerCase();
        const sort = document.getElementById('sortOptions').value;

        // 1. Filter data seperti biasa
        let filtered = allProducts.filter(p => p.title.toLowerCase().includes(query));

        if (cat !== 'all') {
            filtered = filtered.filter(p => p.category.toLowerCase() === cat);
        }

        // 2. Sorting
        if (sort === 'priceLowHigh') filtered.sort((a, b) => a.price - b.price);
        else if (sort === 'priceHighLow') filtered.sort((a, b) => b.price - a.price);
        else if (sort === 'nameAZ') filtered.sort((a, b) => a.title.localeCompare(b.title));

        // 3. LOGIKA "TIDAK DITEMUKAN"
        const list = document.getElementById('main-product-list');
        if (!list) return;

        if (filtered.length === 0) {
            // Jika hasil filter kosong, tampilkan pesan error
            list.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 50px; color: #aaa;">
                <ion-icon name="search-outline" style="font-size: 60px; margin-bottom: 15px; opacity: 0.5;"></ion-icon>
                <h3 style="color: #fff;">Maaf, barang "${query}" tidak ditemukan</h3>
                <p>Coba kata kunci lain atau pilih kategori yang berbeda.</p>
            </div>
        `;
        } else {
            // Jika ada barangnya, render seperti biasa
            renderCatalog(filtered);
        }
    }

    function performFilter() {
    // 1. Ambil nilai input
    const query = document.getElementById('searchInput').value.toLowerCase();
    const cat = document.getElementById('categoryFilter').value.toLowerCase();
    const sort = document.getElementById('sortOptions').value;

    // 2. Logika Filter
    let filtered = allProducts.filter(p => p.title.toLowerCase().includes(query));

    if (cat !== 'all') {
        filtered = filtered.filter(p => p.category.toLowerCase() === cat);
    }

    // 3. Logika Sorting
    if (sort === 'priceLowHigh') filtered.sort((a, b) => a.price - b.price);
    else if (sort === 'priceHighLow') filtered.sort((a, b) => b.price - a.price);
    else if (sort === 'nameAZ') filtered.sort((a, b) => a.title.localeCompare(b.title));

    // 4. CEK APAKAH DATA ADA ATAU TIDAK
    const list = document.getElementById('main-product-list');
    if (!list) return;

    if (filtered.length === 0) {
        // TAMPILAN JIKA TIDAK ADA BARANG
        list.innerHTML = `
            <div class="empty-state">
                <ion-icon name="search-outline"></ion-icon>
                <h3>Maaf, barang tidak ditemukan</h3>
                <p>Coba cari dengan kata kunci lain atau pilih kategori yang berbeda.</p>
            </div>
        `;
    } else {
        // RENDER DATA SEPERTI BIASA JIKA ADA
        renderCatalog(filtered);
    }
}
});