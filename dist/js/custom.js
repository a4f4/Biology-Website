document.addEventListener('DOMContentLoaded', () => {
    const inPages = window.location.pathname.includes('/pages/');
    const base = inPages ? '../' : '';

    if (!document.querySelector('.top-navbar')) {
        const container = document.querySelector('.boxed-container') || document.body;
        const navHTML = `
        <nav class="top-navbar" aria-label="Thanh điều hướng chính">
            <div class="navbar-inner">
                <a href="${base}index.html" class="nav-logo" id="scrollTopLogo" title="Trang chủ / Lên đầu trang">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 4C9 4 9 10 12 12C15 14 15 20 19 20" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
                        <path d="M19 4C15 4 15 10 12 12C9 14 9 20 5 20" stroke="#84E482" stroke-width="2.2" stroke-linecap="round"/>
                        <line x1="7" y1="7" x2="17" y2="7" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
                        <line x1="7" y1="17" x2="17" y2="17" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
                    </svg>
                </a>
                <div class="nav-links">
                    <div class="nav-dropdown">
                        <div class="nav-split">
                            <a href="${base}index.html#noi-dung-nghien-cuu" class="nav-item">Nội dung nghiên cứu</a>
                            <button type="button" class="nav-arrow-btn" aria-label="Mở danh sách mục nghiên cứu">▾</button>
                        </div>
                        <div class="dropdown-menu">
                            <a href="${base}pages/a.html">1. Khái niệm về mRNA</a>
                            <a href="${base}pages/b.html">2. Hoạt động của vaccine</a>
                            <a href="${base}pages/c.html">3. Điểm khác biệt với vaccine truyền thống</a>
                            <a href="${base}pages/d.html">4. Quy trình sản xuất (5 bước)</a>
                            <a href="${base}pages/e.html">5. Ưu điểm, rủi ro &amp; bảo quản</a>
                            <a href="${base}pages/f.html">6. Ứng dụng thực tiễn</a>
                        </div>
                    </div>
                    <div class="nav-dropdown">
                        <button type="button" class="nav-item nav-dropdown-trigger">Các thông tin ▾</button>
                        <div class="dropdown-menu">
                            <a href="${base}pages/nucleotide.html">Nucleotide là gì?</a>
                            <a href="${base}pages/lnp.html">Hạt nano lipid (LNP)</a>
                            <a href="${base}pages/ribosome.html">Ribosome &amp; Quá trình dịch mã</a>
                            <a href="${base}members.html">Phân chia thành viên nhóm</a>
                        </div>
                    </div>
                </div>
                <div class="nav-actions">
                    <button type="button" class="nav-icon-btn" id="openSearchBtn" title="Tìm kiếm nội dung" aria-label="Tìm kiếm">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </button>
                    <div class="settings-wrap">
                        <button type="button" class="nav-icon-btn" id="openSettingsBtn" title="Cài đặt giao diện" aria-label="Cài đặt">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <circle cx="12" cy="12" r="3"></circle>
                                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                            </svg>
                        </button>
                        <div class="settings-panel" id="settingsPanel">
                            <div class="settings-row">
                                <label>Giao diện</label>
                                <div class="theme-options">
                                    <button type="button" class="setting-chip active" data-theme="light">Sáng</button>
                                    <button type="button" class="setting-chip" data-theme="sepia">Dịu mắt</button>
                                    <button type="button" class="setting-chip" data-theme="dark">Tối</button>
                                </div>
                            </div>
                            <div class="settings-row">
                                <label for="brightnessRange">Độ sáng: <span id="brightnessVal">100%</span></label>
                                <input type="range" id="brightnessRange" min="70" max="115" value="100">
                            </div>
                            <div class="settings-row">
                                <label>Cỡ chữ</label>
                                <div class="font-options">
                                    <button type="button" class="setting-chip" data-font="sm">Nhỏ</button>
                                    <button type="button" class="setting-chip active" data-font="md">Vừa</button>
                                    <button type="button" class="setting-chip" data-font="lg">Lớn</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
        <div class="search-modal" id="searchModal">
            <div class="search-box">
                <div class="search-input-wrap">
                    <input type="text" id="siteSearchInput" placeholder="Nhập từ khóa (vd: nucleotide, LNP, Spike, bảo quản, COVID-19...)" autocomplete="off">
                    <button type="button" id="closeSearchBtn" aria-label="Đóng tìm kiếm">✕</button>
                </div>
                <div class="search-results" id="searchResults"></div>
            </div>
        </div>`;
        container.insertAdjacentHTML('afterbegin', navHTML);
    }

    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    document.body.prepend(progressBar);

    const topBtn = document.createElement('button');
    topBtn.className = 'back-to-top';
    topBtn.setAttribute('aria-label', 'Lên đầu trang');
    topBtn.textContent = '↑';
    document.body.appendChild(topBtn);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${percent}%`;

        if (scrollTop > 220) {
            topBtn.classList.add('show');
        } else {
            topBtn.classList.remove('show');
        }
    });

    topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.querySelectorAll('.feature-inner').forEach((card) => {
        const link = card.querySelector('.feature-title a');
        if (!link) return;

        card.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            window.location.href = link.getAttribute('href');
        });
    });

    document.querySelectorAll('.accordion-item').forEach((details) => {
        const summary = details.querySelector('.accordion-header');
        const content = details.querySelector('.accordion-content');
        if (!summary || !content) return;

        let animation = null;

        summary.addEventListener('click', (e) => {
            e.preventDefault();
            if (animation) animation.cancel();

            if (!details.open) {
                const startHeight = details.offsetHeight;
                details.open = true;
                const endHeight = details.offsetHeight;

                animation = details.animate(
                    { height: [`${startHeight}px`, `${endHeight}px`] },
                    { duration: 300, easing: 'ease-out' }
                );
                animation.onfinish = () => { animation = null; };
            } else {
                const startHeight = details.offsetHeight;
                const endHeight = details.offsetHeight - content.offsetHeight;

                animation = details.animate(
                    { height: [`${startHeight}px`, `${endHeight}px`] },
                    { duration: 250, easing: 'ease-in' }
                );
                animation.onfinish = () => {
                    details.open = false;
                    animation = null;
                };
            }
        });
    });

    const scrollTopLogo = document.getElementById('scrollTopLogo');
    if (scrollTopLogo && scrollTopLogo.getAttribute('href') === '#top') {
        scrollTopLogo.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    document.querySelectorAll('.nav-arrow-btn, .nav-dropdown-trigger').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const parent = btn.closest('.nav-dropdown');
            document.querySelectorAll('.nav-dropdown').forEach((d) => {
                if (d !== parent) d.classList.remove('open');
            });
            parent.classList.toggle('open');
        });
    });

    const settingsBtn = document.getElementById('openSettingsBtn');
    const settingsPanel = document.getElementById('settingsPanel');
    const brightnessRange = document.getElementById('brightnessRange');
    const brightnessVal = document.getElementById('brightnessVal');

    const applyTheme = (theme) => {
        document.body.classList.remove('theme-light', 'theme-sepia', 'theme-dark');
        document.body.classList.add(`theme-${theme}`);
        document.querySelectorAll('[data-theme]').forEach((b) => {
            b.classList.toggle('active', b.dataset.theme === theme);
        });
        localStorage.setItem('site-theme', theme);
    };

    const applyFont = (size) => {
        document.documentElement.classList.remove('font-sm', 'font-md', 'font-lg');
        document.documentElement.classList.add(`font-${size}`);
        document.querySelectorAll('[data-font]').forEach((b) => {
            b.classList.toggle('active', b.dataset.font === size);
        });
        localStorage.setItem('site-font', size);
    };

    const applyBrightness = (val) => {
        document.documentElement.style.filter = `brightness(${val}%)`;
        if (brightnessVal) brightnessVal.textContent = `${val}%`;
        if (brightnessRange) brightnessRange.value = val;
        localStorage.setItem('site-brightness', val);
    };

    applyTheme(localStorage.getItem('site-theme') || 'light');
    applyFont(localStorage.getItem('site-font') || 'md');
    applyBrightness(localStorage.getItem('site-brightness') || '100');

    if (settingsBtn && settingsPanel) {
        settingsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            settingsPanel.classList.toggle('open');
        });

        document.querySelectorAll('[data-theme]').forEach((btn) => {
            btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
        });

        document.querySelectorAll('[data-font]').forEach((btn) => {
            btn.addEventListener('click', () => applyFont(btn.dataset.font));
        });

        if (brightnessRange) {
            brightnessRange.addEventListener('input', (e) => applyBrightness(e.target.value));
        }
    }

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-dropdown')) {
            document.querySelectorAll('.nav-dropdown').forEach((d) => d.classList.remove('open'));
        }
        if (settingsPanel && !e.target.closest('.settings-wrap')) {
            settingsPanel.classList.remove('open');
        }
    });

    const searchIndex = [
        { title: '1. Khái niệm về mRNA', url: `${base}pages/a.html`, keywords: 'khai niem mrna rna thong tin ribosome cau truc mu 5 duoi poly a an toan dna' },
        { title: '2. Hoạt động của vaccine', url: `${base}pages/b.html`, keywords: 'hoat dong lnp hat nano lipid endosome ph axit mhc lop 1 lop 2 cd8 cd4 te bao b khang the igg prr tlr' },
        { title: '3. Điểm khác nhau với vaccine truyền thống', url: `${base}pages/c.html`, keywords: 'so sanh khac nhau truyen thong bat hoat giam doc luc pfizer moderna spike bang so sanh uu diem han che' },
        { title: '4. Quy trình sản xuất (5 bước)', url: `${base}pages/d.html`, keywords: 'quy trinh san xuat 5 buoc khuon adn plasmid e coli phien ma arn polymerase tinh sach boc vo lipid dong lo kiem dinh' },
        { title: '5. Ưu điểm, rủi ro & cách bảo quản', url: `${base}pages/e.html`, keywords: 'uu diem rui ro tac dung phu bao quan sot nhe sung dau soc phan ve viem co tim chi phi tiem nhac lai' },
        { title: '6. Ứng dụng của vaccine mRNA', url: `${base}pages/f.html`, keywords: 'ung dung covid 19 rsv mresvia cum mua mrna 1010 ung thu hac to merck tim mach chuyen hoa lnp' },
        { title: 'Thuật ngữ: Nucleotide', url: `${base}pages/nucleotide.html`, keywords: 'nucleotide don phan adn arn a u g c duong bazo nito nhom photphat' },
        { title: 'Phân chia thành viên nhóm', url: `${base}members.html`, keywords: 'thanh vien nhom truong nhom van minh han thai son duy ngoc dung huy minh lam web' }
    ];

    const normalizeVN = (str) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const searchModal = document.getElementById('searchModal');
    const openSearchBtn = document.getElementById('openSearchBtn');
    const closeSearchBtn = document.getElementById('closeSearchBtn');
    const searchInput = document.getElementById('siteSearchInput');
    const searchResults = document.getElementById('searchResults');

    const renderSearch = (query) => {
        if (!searchResults) return;
        const q = normalizeVN(query.trim());
        const matched = q
            ? searchIndex.filter((item) => normalizeVN(item.title + ' ' + item.keywords).includes(q))
            : searchIndex;

        if (matched.length === 0) {
            searchResults.innerHTML = '<div class="search-empty">Không tìm thấy nội dung phù hợp.</div>';
            return;
        }

        searchResults.innerHTML = matched.map((item) => `
            <a href="${item.url}" class="search-result-item">
                <div class="search-result-title">${item.title}</div>
                <div class="search-result-desc">Bấm để mở trang: ${item.url}</div>
            </a>
        `).join('');
    };

    if (openSearchBtn && searchModal) {
        openSearchBtn.addEventListener('click', () => {
            searchModal.classList.add('open');
            renderSearch('');
            setTimeout(() => searchInput && searchInput.focus(), 50);
        });
        closeSearchBtn.addEventListener('click', () => searchModal.classList.remove('open'));
        searchModal.addEventListener('click', (e) => {
            if (e.target === searchModal) searchModal.classList.remove('open');
        });
        searchInput.addEventListener('input', (e) => renderSearch(e.target.value));
    }
});