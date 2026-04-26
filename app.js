/* ===== FiguReal App v2 ===== */

// ===== AUCTION DATA (with images) =====
const auctionData = [
    { id: 1, title: 'S.H.Figuarts 孫悟空 身勝手の極意', series: 'ドラゴンボール超', grade: 'SS', price: 12500, bids: 23, endTime: Date.now() + 10200000, category: 'scale', verified: true, hot: true, image: 'images/fig-goku.png', seller: 'collector_tanaka' },
    { id: 2, title: 'ねんどろいど 初音ミク V4X', series: 'VOCALOID', grade: 'S', price: 4800, bids: 15, endTime: Date.now() + 28800000, category: 'nendo', verified: true, hot: false, image: 'images/fig-miku.png', seller: 'miku_love' },
    { id: 3, title: 'POP UP PARADE ゼロツー', series: 'ダーリン・イン・ザ・フランキス', grade: 'A', price: 3200, bids: 8, endTime: Date.now() + 43200000, category: 'scale', verified: true, hot: false, image: 'images/fig-zerotwo.png', seller: 'anime_collector' },
    { id: 4, title: 'METAL BUILD フリーダムガンダム', series: '機動戦士ガンダムSEED', grade: 'SS', price: 32000, bids: 31, endTime: Date.now() + 3600000, category: 'scale', verified: true, hot: true, image: 'images/fig-gundam.png', seller: 'gunpla_master' },
    { id: 5, title: 'figma リンク トワイライトプリンセス', series: 'ゼルダの伝説', grade: 'S', price: 7200, bids: 12, endTime: Date.now() + 72000000, category: 'figma', verified: true, hot: false, image: 'images/fig-link.png', seller: 'game_figures' },
    { id: 6, title: 'ALTER 1/7 セイバー オルタ', series: 'Fate/stay night', grade: 'SS', price: 18500, bids: 19, endTime: Date.now() + 14400000, category: 'scale', verified: true, hot: true, image: 'images/fig-saber.png', seller: 'fate_otaku' },
    { id: 7, title: '一番くじ ルフィ ギア5', series: 'ONE PIECE', grade: 'A', price: 5500, bids: 9, endTime: Date.now() + 86400000, category: 'prize', verified: true, hot: false, image: 'images/fig-luffy.png', seller: 'onepiece_fan' },
    { id: 8, title: 'ねんどろいど 竈門炭治郎', series: '鬼滅の刃', grade: 'S', price: 3600, bids: 11, endTime: Date.now() + 57600000, category: 'nendo', verified: true, hot: false, image: 'images/fig-tanjiro.png', seller: 'kimetsu_shop' },
];

// ===== TOAST SYSTEM =====
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.classList.add('removing'); setTimeout(() => toast.remove(), 300); }, 3000);
}

// ===== RENDER AUCTION CARDS =====
function renderAuctionCards(filter = 'all', sort = 'ending') {
    const grid = document.getElementById('auctionGrid');
    if (!grid) return;
    let items = filter === 'all' ? [...auctionData] : auctionData.filter(i => i.category === filter);
    
    // Sort
    switch (sort) {
        case 'price-asc': items.sort((a, b) => a.price - b.price); break;
        case 'price-desc': items.sort((a, b) => b.price - a.price); break;
        case 'bids': items.sort((a, b) => b.bids - a.bids); break;
        case 'ending': default: items.sort((a, b) => a.endTime - b.endTime); break;
    }
    
    grid.innerHTML = items.map(item => `
        <div class="auction-card" data-id="${item.id}" onclick="handleCardClick(${item.id})">
            <div class="auction-card-img">
                <img src="${item.image}" alt="${item.title}" onerror="this.style.display='none'">
                ${item.verified ? '<div class="auction-badge badge-verified">✓ 鑑定済み</div>' : ''}
                ${item.hot ? '<div class="auction-badge badge-hot" style="left:auto;right:10px;top:auto;bottom:10px">🔥 注目</div>' : ''}
                <div class="auction-grade grade-${item.grade.toLowerCase()}">${item.grade}</div>
            </div>
            <div class="auction-card-body">
                <div class="auction-card-title">${item.title}</div>
                <div class="auction-card-series">${item.series}</div>
                <div class="auction-card-meta">
                    <div><div class="auction-price-label">現在価格</div><div class="auction-price">¥${item.price.toLocaleString()}</div></div>
                    <div class="auction-bids">${item.bids}件の入札</div>
                </div>
                <div class="auction-countdown${item.endTime - Date.now() < 3600000 ? ' ending-soon' : ''}" data-end="${item.endTime}">⏱ ${formatCountdown(item.endTime)}</div>
            </div>
        </div>
    `).join('');
}

// ===== HANDLE CARD CLICK =====
function handleCardClick(id) {
    // Navigate to detail page (or open modal on index page)
    if (window.location.pathname.includes('index') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
        openAuctionModal(id);
    } else {
        window.location.href = `detail.html?id=${id}`;
    }
}

// ===== FORMAT COUNTDOWN =====
function formatCountdown(endTime) {
    const diff = endTime - Date.now();
    if (diff <= 0) return '終了';
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if (h > 24) return `残り ${Math.floor(h / 24)}日 ${h % 24}時間`;
    return `残り ${h}時間 ${m}分 ${s}秒`;
}

// ===== UPDATE COUNTDOWNS =====
function updateCountdowns() {
    document.querySelectorAll('.auction-countdown[data-end]').forEach(el => {
        const endTime = parseInt(el.dataset.end);
        el.textContent = '⏱ ' + formatCountdown(endTime);
        if (endTime - Date.now() < 3600000) el.classList.add('ending-soon');
    });
}

// ===== OPEN AUCTION MODAL =====
function openAuctionModal(id) {
    const item = auctionData.find(i => i.id === id);
    if (!item) return;
    const modal = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    content.innerHTML = `
        <div class="modal-hero" style="background:var(--bg-tertiary);border-radius:var(--radius-lg) var(--radius-lg) 0 0;overflow:hidden;display:flex;align-items:center;justify-content:center">
            <img src="${item.image}" alt="${item.title}" style="width:100%;height:100%;object-fit:cover">
            <div class="modal-grade-badge grade-${item.grade.toLowerCase()}">${item.grade}</div>
        </div>
        <div style="padding:24px 40px 40px">
            <div class="modal-title">${item.title}</div>
            <div class="modal-series">${item.series} · 出品者: ${item.seller}</div>
            <div class="modal-info-grid">
                <div class="modal-info-item"><span class="modal-info-label">現在価格</span><span class="modal-info-value price-accent">¥${item.price.toLocaleString()}</span></div>
                <div class="modal-info-item"><span class="modal-info-label">入札数</span><span class="modal-info-value">${item.bids}件</span></div>
                <div class="modal-info-item"><span class="modal-info-label">グレード</span><span class="modal-info-value">${item.grade}</span></div>
                <div class="modal-info-item"><span class="modal-info-label">残り時間</span><span class="modal-info-value">${formatCountdown(item.endTime)}</span></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px">
                <span style="padding:4px 12px;border-radius:12px;background:rgba(52,211,153,0.15);color:var(--success);font-size:0.75rem;font-weight:600">✓ 鑑定済み</span>
                <span style="padding:4px 12px;border-radius:12px;background:rgba(212,168,67,0.15);color:var(--accent);font-size:0.75rem;font-weight:600">🛡️ 100%本物保証</span>
                <span style="padding:4px 12px;border-radius:12px;background:rgba(100,100,200,0.15);color:#aaf;font-size:0.75rem;font-weight:600">📦 プロ梱包</span>
            </div>
            <a href="detail.html?id=${item.id}" style="display:block;text-align:center;color:var(--accent);font-size:0.85rem;margin-bottom:16px;font-weight:600">📋 鑑定レポートを見る →</a>
            <div class="modal-bid-form">
                <input type="text" class="modal-bid-input" placeholder="¥${(item.price + 500).toLocaleString()} 以上" id="bidInput">
                <button class="btn btn-primary btn-lg" onclick="placeBid(${item.id})">入札する</button>
            </div>
        </div>
    `;
    modal.classList.add('active');
}

// ===== PLACE BID =====
function placeBid(id) {
    const item = auctionData.find(i => i.id === id);
    const input = document.getElementById('bidInput');
    const amount = parseInt(input.value.replace(/[^0-9]/g, ''));
    if (!amount || amount <= item.price) {
        showToast(`¥${(item.price + 500).toLocaleString()} 以上の金額を入力してください`, 'error');
        return;
    }
    item.price = amount;
    item.bids += 1;
    showToast(`¥${amount.toLocaleString()} で入札しました！`, 'success');
    document.getElementById('modalOverlay').classList.remove('active');
    renderAuctionCards(currentFilter, currentSort);
}

// ===== STATE =====
let currentFilter = 'all';
let currentSort = 'ending';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    // --- Render auction cards ---
    renderAuctionCards();
    setInterval(updateCountdowns, 1000);

    // --- Filter buttons ---
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderAuctionCards(currentFilter, currentSort);
        });
    });

    // --- Sort dropdown ---
    const sortSelect = document.getElementById('auctionSort');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            currentSort = sortSelect.value;
            renderAuctionCards(currentFilter, currentSort);
        });
    }

    // --- Navbar scroll ---
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // --- Hero stat counter animation ---
    const statNums = document.querySelectorAll('.hero-stat-number[data-target]');
    if (statNums.length) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNums.forEach(el => {
                        const target = parseFloat(el.dataset.target);
                        const decimal = parseInt(el.dataset.decimal || '0');
                        const duration = 2000;
                        const start = Date.now();
                        const tick = () => {
                            const elapsed = Date.now() - start;
                            const progress = Math.min(elapsed / duration, 1);
                            const ease = 1 - Math.pow(1 - progress, 3);
                            const val = ease * target;
                            el.textContent = decimal ? val.toFixed(decimal) : Math.floor(val).toLocaleString();
                            if (progress < 1) requestAnimationFrame(tick);
                        };
                        tick();
                    });
                    observer.disconnect();
                }
            });
        });
        observer.observe(document.querySelector('.hero-stats'));
    }

    // --- Flow Tabs ---
    document.querySelectorAll('.flow-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.flow-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.flow-panel').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.querySelector(`.flow-panel[data-panel="${tab.dataset.tab}"]`)?.classList.add('active');
        });
    });

    // --- Pricing Toggle ---
    const pricingToggle = document.getElementById('pricingToggle');
    if (pricingToggle) {
        pricingToggle.addEventListener('click', () => {
            pricingToggle.classList.toggle('active');
            const isBuyer = pricingToggle.classList.contains('active');
            document.querySelectorAll('.toggle-label').forEach(l => l.classList.remove('active'));
            document.querySelector(`.toggle-label[data-role="${isBuyer ? 'buyer' : 'seller'}"]`).classList.add('active');
            document.querySelectorAll('.pricing-panel').forEach(p => p.classList.remove('active'));
            document.querySelector(`.pricing-panel[data-pricing="${isBuyer ? 'buyer' : 'seller'}"]`).classList.add('active');
        });
    }

    // --- Modal Close ---
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    if (modalOverlay) {
        modalClose?.addEventListener('click', () => modalOverlay.classList.remove('active'));
        modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) modalOverlay.classList.remove('active'); });
    }

    // --- Auth Modal ---
    const authOverlay = document.getElementById('authModalOverlay');
    const authClose = document.getElementById('authModalClose');
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    const ctaSignupBtn = document.getElementById('ctaSignupBtn');
    const heroStartBtn = document.getElementById('heroStartBtn');
    
    function openAuthModal(tab = 'login') {
        if (!authOverlay) return;
        authOverlay.classList.add('active');
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.auth === tab));
        document.querySelectorAll('.auth-panel').forEach(p => p.classList.toggle('active', p.dataset.authPanel === tab));
    }
    
    loginBtn?.addEventListener('click', () => openAuthModal('login'));
    signupBtn?.addEventListener('click', () => openAuthModal('signup'));
    ctaSignupBtn?.addEventListener('click', () => openAuthModal('signup'));
    heroStartBtn?.addEventListener('click', () => openAuthModal('signup'));
    authClose?.addEventListener('click', () => authOverlay.classList.remove('active'));
    authOverlay?.addEventListener('click', (e) => { if (e.target === authOverlay) authOverlay.classList.remove('active'); });

    // Auth tab switching
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.querySelector(`.auth-panel[data-auth-panel="${tab.dataset.auth}"]`)?.classList.add('active');
        });
    });

    // Auth type buttons
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Login/Signup submit
    document.getElementById('loginSubmitBtn')?.addEventListener('click', () => {
        authOverlay.classList.remove('active');
        showToast('ログインしました！', 'success');
    });
    document.getElementById('signupSubmitBtn')?.addEventListener('click', () => {
        authOverlay.classList.remove('active');
        showToast('アカウントを作成しました！🎉', 'success');
    });

    // --- FAQ Accordion ---
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            const item = q.parentElement;
            const wasActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
        });
    });

    // --- Search ---
    const searchInput = document.getElementById('searchInput');
    const searchDropdown = document.getElementById('searchDropdown');
    if (searchInput && searchDropdown) {
        searchInput.addEventListener('input', () => {
            const q = searchInput.value.toLowerCase().trim();
            if (q.length < 1) { searchDropdown.classList.remove('active'); return; }
            const results = auctionData.filter(i => 
                i.title.toLowerCase().includes(q) || i.series.toLowerCase().includes(q)
            );
            if (results.length === 0) { searchDropdown.classList.remove('active'); return; }
            searchDropdown.innerHTML = results.map(r => `
                <div class="search-result" onclick="handleCardClick(${r.id})">
                    <img src="${r.image}" alt="">
                    <div class="search-result-info">
                        <div class="search-result-name">${r.title}</div>
                        <div class="search-result-meta">${r.series} · ¥${r.price.toLocaleString()}</div>
                    </div>
                </div>
            `).join('');
            searchDropdown.classList.add('active');
        });
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-search')) searchDropdown.classList.remove('active');
        });
    }

    // --- Hamburger Menu ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
        });
    }

    // --- Scroll Reveal ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        revealObserver.observe(section);
    });

    // --- Detail Page Tabs ---
    document.querySelectorAll('.detail-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.detail-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.detail-tab-panel').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.querySelector(`.detail-tab-panel[data-dtab-panel="${tab.dataset.dtab}"]`)?.classList.add('active');
        });
    });

    // --- Detail Page Thumbs ---
    document.querySelectorAll('.detail-thumb').forEach(thumb => {
        thumb.addEventListener('click', () => {
            document.querySelectorAll('.detail-thumb').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            const mainImg = document.getElementById('mainImg');
            if (mainImg) {
                mainImg.src = thumb.querySelector('img').src;
                mainImg.style.transform = thumb.querySelector('img').style.transform || '';
                mainImg.style.filter = thumb.querySelector('img').style.filter || '';
            }
        });
    });

    // --- Detail Page Bid ---
    document.getElementById('detailBidBtn')?.addEventListener('click', () => {
        const input = document.getElementById('detailBidInput');
        const amount = parseInt(input?.value.replace(/[^0-9]/g, ''));
        if (amount && amount > 12500) {
            showToast(`¥${amount.toLocaleString()} で入札しました！`, 'success');
            document.querySelector('.detail-price').textContent = `¥${amount.toLocaleString()}`;
        } else {
            showToast('¥13,000 以上の金額を入力してください', 'error');
        }
    });

    // --- Dashboard Tabs ---
    document.querySelectorAll('.dash-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.dash-panel').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.querySelector(`.dash-panel[data-dash-panel="${tab.dataset.dashtab}"]`)?.classList.add('active');
        });
    });

    // ===== SELL PAGE LOGIC =====
    const sellNextBtn = document.getElementById('sellNextBtn');
    const sellPrevBtn = document.getElementById('sellPrevBtn');
    let sellStep = 1;

    function updateSellStep() {
        document.querySelectorAll('.sell-step-panel').forEach(p => p.classList.remove('active'));
        document.querySelector(`.sell-step-panel[data-step-panel="${sellStep}"]`)?.classList.add('active');
        document.querySelectorAll('.sell-progress-step').forEach((s, i) => {
            s.classList.remove('active', 'done');
            if (i + 1 < sellStep) s.classList.add('done');
            if (i + 1 === sellStep) s.classList.add('active');
        });
        document.querySelectorAll('.sell-progress-line').forEach((l, i) => {
            l.classList.toggle('active', i < sellStep - 1);
        });
        if (sellPrevBtn) sellPrevBtn.style.visibility = sellStep === 1 ? 'hidden' : 'visible';
        if (sellNextBtn) sellNextBtn.textContent = sellStep === 4 ? '出品する 🎉' : '次へ →';
        
        if (sellStep === 4) buildConfirmSummary();
    }

    sellNextBtn?.addEventListener('click', () => {
        if (sellStep < 4) { sellStep++; updateSellStep(); }
        else {
            const agree = document.getElementById('agreeTerms');
            if (agree && !agree.checked) { showToast('出品規約への同意が必要です', 'error'); return; }
            document.getElementById('sellSuccessModal')?.classList.add('active');
            showToast('出品が完了しました！🎉', 'success');
        }
    });
    sellPrevBtn?.addEventListener('click', () => {
        if (sellStep > 1) { sellStep--; updateSellStep(); }
    });

    // --- Photo Upload ---
    const dropZone = document.getElementById('photoDropZone');
    const photoInput = document.getElementById('photoInput');
    const previewGrid = document.getElementById('photoPreviewGrid');
    
    dropZone?.addEventListener('click', () => photoInput?.click());
    dropZone?.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.style.borderColor = 'var(--accent)'; });
    dropZone?.addEventListener('dragleave', () => { dropZone.style.borderColor = ''; });
    dropZone?.addEventListener('drop', (e) => { e.preventDefault(); dropZone.style.borderColor = ''; handleFiles(e.dataTransfer.files); });
    photoInput?.addEventListener('change', () => handleFiles(photoInput.files));

    function handleFiles(files) {
        if (!previewGrid) return;
        Array.from(files).forEach(file => {
            if (!file.type.startsWith('image/')) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                const div = document.createElement('div');
                div.className = 'photo-preview';
                div.innerHTML = `<img src="${e.target.result}"><div class="remove-photo" onclick="this.parentElement.remove()">×</div>`;
                previewGrid.appendChild(div);
            };
            reader.readAsDataURL(file);
        });
        // Trigger AI pre-screening
        setTimeout(() => runAiPrescreening(), 500);
    }

    function runAiPrescreening() {
        const el = document.getElementById('aiPrescreening');
        const fill = document.getElementById('aiProgressFill');
        const text = document.getElementById('aiProgressText');
        const result = document.getElementById('aiScreenResult');
        if (!el) return;
        el.style.display = 'block';
        result.style.display = 'none';
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                text.textContent = '分析完了！';
                setTimeout(() => { result.style.display = 'block'; }, 500);
            }
            fill.style.width = progress + '%';
            if (progress < 100) text.textContent = `分析中... ${Math.floor(progress)}%`;
        }, 200);
    }

    // --- Sell page selectors ---
    document.querySelectorAll('.condition-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.condition-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    document.querySelectorAll('.size-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('.size-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
        });
    });
    document.querySelectorAll('.listing-type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.listing-type-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const isAuction = btn.dataset.listing === 'auction';
            const startGroup = document.getElementById('startPriceGroup');
            const fixedGroup = document.getElementById('fixedPriceGroup');
            if (startGroup) startGroup.style.display = isAuction ? 'flex' : 'none';
            if (fixedGroup) fixedGroup.style.display = isAuction ? 'none' : 'flex';
        });
    });
    document.querySelectorAll('.auth-type-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('.auth-type-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
        });
    });

    function buildConfirmSummary() {
        const summary = document.getElementById('confirmSummary');
        if (!summary) return;
        const name = document.getElementById('itemName')?.value || '未入力';
        const cat = document.getElementById('itemCategory')?.value || '未選択';
        const price = document.getElementById('startPrice')?.value || document.getElementById('fixedPrice')?.value || '未入力';
        const dur = document.getElementById('auctionDuration')?.value || '7';
        const size = document.querySelector('.size-option.active')?.dataset.size || 'M';
        const condition = document.querySelector('.condition-btn.active')?.textContent || '未選択';
        summary.innerHTML = `
            <div class="confirm-row"><span>商品名</span><span>${name}</span></div>
            <div class="confirm-row"><span>カテゴリ</span><span>${cat}</span></div>
            <div class="confirm-row"><span>開始価格</span><span>${price}</span></div>
            <div class="confirm-row"><span>期間</span><span>${dur}日間</span></div>
            <div class="confirm-row"><span>状態</span><span>${condition}</span></div>
            <div class="confirm-row"><span>FiguBox</span><span>サイズ ${size}</span></div>
        `;
    }

    // --- Detail countdown ---
    const detailCountdown = document.getElementById('detailCountdown');
    if (detailCountdown) {
        setInterval(() => {
            const endTime = Date.now() + 10200000; // mock
            detailCountdown.textContent = formatCountdown(endTime);
        }, 1000);
    }

    // --- sellStartBtn on index ---
    document.getElementById('sellStartBtn')?.addEventListener('click', () => {
        window.location.href = 'sell.html';
    });
});
