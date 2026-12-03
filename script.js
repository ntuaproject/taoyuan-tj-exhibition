document.addEventListener('DOMContentLoaded', () => {
    /* 1. 頂部導覽列陰影與手機版選單 */
    const header = document.querySelector('.site-header');
    const navToggle = document.querySelector('.nav-toggle');
    const siteNav = document.querySelector('.site-nav');

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 20);
    });

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', String(!expanded));
            siteNav.classList.toggle('open');
        });

        siteNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                siteNav.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* 2. 捲動進場動畫 (IntersectionObserver) */
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    reveals.forEach(el => revealObserver.observe(el));

    /* 3. 雙場域切換頁籤 */
    const siteTabs = document.querySelectorAll('.site-tab');
    const sitePanels = document.querySelectorAll('.site-panel');

    siteTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = 'panel-' + tab.dataset.site;
            siteTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            sitePanels.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            document.getElementById(targetId).classList.add('active');
        });
    });

    /* 4. 場域內視圖模式切換（捲簾 vs 熱點） */
    document.querySelectorAll('.showcase-visual').forEach(container => {
        const modeBtns = container.querySelectorAll('.mode-btn');
        const panes = container.querySelectorAll('.visual-pane');

        modeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                modeBtns.forEach(b => b.classList.remove('active'));
                panes.forEach(p => p.classList.remove('active'));

                btn.classList.add('active');
                document.getElementById(btn.dataset.target).classList.add('active');
            });
        });
    });

    /* 5. 今昔／空間滑動對比捲簾 (支援滑鼠與觸控) */
    document.querySelectorAll('.ba-slider').forEach(slider => {
        const beforeLayer = slider.querySelector('.ba-before');
        const handle = slider.querySelector('.ba-handle');
        let isDragging = false;

        const updatePosition = (clientX) => {
            const rect = slider.getBoundingClientRect();
            let x = clientX - rect.left;
            x = Math.max(0, Math.min(x, rect.width));
            const percent = (x / rect.width) * 100;
            beforeLayer.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
            handle.style.left = `${percent}%`;
        };

        slider.addEventListener('mousedown', (e) => {
            isDragging = true;
            updatePosition(e.clientX);
        });

        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            updatePosition(e.clientX);
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        slider.addEventListener('touchstart', (e) => {
            isDragging = true;
            updatePosition(e.touches[0].clientX);
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            updatePosition(e.touches[0].clientX);
        }, { passive: true });

        window.addEventListener('touchend', () => {
            isDragging = false;
        });
    });

    /* 6. 空間熱點互動解說 */
    const hotspotData = {
        '49-h1': {
            title: '第一進與左右護龍前半段（1950–1969 保密局徵用區）',
            body: '設有押房 18 間、主管辦公室、衛兵宿舍、伙房與軍械室，側門外設有崗哨亭。當時房間空間擁擠且陰暗潮濕，曾關押多名高階軍政人士。'
        },
        '49-h2': {
            title: '側門與外圍竹林圍牆',
            body: '愛吾廬占地面積約 6,663 平方公尺，周圍環繞圍牆與竹林，地點幽閉隱密，因而成為戰後初期情治單位選作感訓所的空間條件之一。'
        },
        '49-h3': {
            title: '第二進空間（徐氏親族日常起居區）',
            body: '1950 年代古厝一分為二後，徐氏家族仍持續居住於第二進，與保密局感訓所共同生活近二十年，呈現日常居家與政治監禁交會的特殊記憶。'
        },
        '18-h1': {
            title: '3F｜文化展覽、教室與祈禱室',
            body: '延續歷史建築之教育推廣功能，提供多元文化展覽空間、研習教室與尊重不同宗教信仰的祈禱室。'
        },
        '18-h2': {
            title: '2F｜親子空間與法律諮詢室',
            body: '提供新住民家庭與移工朋友免費法律諮詢、親子共讀與家庭支持服務，實踐當代人權與法治關懷。'
        },
        '18-h3': {
            title: '1F｜新住民聯合服務與移工中心',
            body: '服務桃園約 17 萬名新住民與移工人口，將昔日警察權力象徵的廳舍轉化為友善包容的城市客廳。'
        }
    };

    document.querySelectorAll('.hotspot').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.dataset.info;
            const data = hotspotData[key];
            if (!data) return;

            if (key.startsWith('49')) {
                document.getElementById('hc49-title').textContent = data.title;
                document.getElementById('hc49-body').textContent = data.body;
            } else {
                document.getElementById('hc18-title').textContent = data.title;
                document.getElementById('hc18-body').textContent = data.body;
            }
        });
    });

    /* 7. 桃園轉型正義歷史路徑圖互動節點 */
    const routeData = {
        node1: {
            tag: '踏查起點｜空間脈絡',
            title: '桃園火車站周邊行政街區紋理',
            desc: '早期桃園行政區緊鄰火車站分布，包含舊桃園市政府、武陵派出所及警察局日式宿舍群。1947 年 3 月 1 日，來自臺北的青年學生即在此集結並攔截北上火車，揭開桃園二二八事件的歷史序幕。',
            edu: '臺藝大古蹟系師生帶領武陵高中、文華國小學子實地走讀街口紋理，對比 1945 年中研院舊航照圖與現況街景。'
        },
        node2: {
            tag: '站點 02｜桃園區復興路 135 號（序號 18）',
            title: '桃園市新住民文化會館（原新竹縣警察局桃園分駐所）',
            desc: '此處曾是 1947 年二二八事件警民衝突的歷史現場，戰後歷經 1955 年與 1979 年改建為標準警察廳舍。2015 年登錄為歷史建築，現已轉型為服務桃園 17 萬新住民與移工的多元公共空間。',
            edu: '文華國小「社會領域」與武陵高中「探究與實作」課程將在此進行街角觀察與多元文化共學，思考歷史空間如何走向當代共生。'
        },
        node3: {
            tag: '站點 03｜蘆竹區南崁路二段 228 巷（序號 49）',
            title: '桃園市蘆竹「愛吾廬」（徐厝／原保密局桃園感訓所）',
            desc: '竣工於 1920 年的傳統閩式三進二院四合院。1950–1969 年曾被徵用半數空間作為白色恐怖時期感訓所（天牢）。現為桃園市政府列冊追蹤之私有建築，外觀保留完整。',
            edu: '臺藝大古蹟系學生透過傳統建築匠藝史、AutoCAD 測繪與 SketchUp 空間建模，記錄建物構造與歷史脈絡，並以尊重私有產權與去標籤化原則進行公共轉譯。'
        }
    };

    document.querySelectorAll('.route-node').forEach(node => {
        node.addEventListener('click', () => {
            document.querySelectorAll('.route-node').forEach(n => n.classList.remove('active'));
            node.classList.add('active');

            const info = routeData[node.dataset.route];
            if (!info) return;

            document.getElementById('rd-tag').textContent = info.tag;
            document.getElementById('rd-title').textContent = info.title;
            document.getElementById('rd-desc').textContent = info.desc;
            document.querySelector('.route-edu-link').innerHTML = `<strong>跨校共學連結：</strong>${info.edu}`;
        });
    });

    /* 【修改處 8】觀展共鳴複選互動 + 串接 Google 表單 */
    const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSfXIXCDdgcmoAApCg4_2ye9xyc9roavtC39QWCoQTVOYTU3Dw/formResponse';
    const GOOGLE_FORM_ENTRY_ID = 'entry.662054477';

    const thanksEl = document.getElementById('res-thanks');
    document.querySelectorAll('.res-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('voted')) return;
            btn.classList.add('voted');

            const labelText = btn.querySelector('.res-text') ? btn.querySelector('.res-text').textContent.trim() : btn.dataset.key || '';
            if (thanksEl) {
                thanksEl.textContent = '感謝您的回饋！';
            }

            if (typeof window.gtag === 'function') {
                window.gtag('event', 'visitor_resonance_click', {
                    resonance_key: btn.dataset.key || '',
                    resonance_label: labelText
                });
            }

            if (labelText && GOOGLE_FORM_ACTION && GOOGLE_FORM_ENTRY_ID) {
                const payload = new URLSearchParams();
                payload.append(GOOGLE_FORM_ENTRY_ID, labelText);

                fetch(GOOGLE_FORM_ACTION, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
                    },
                    body: payload.toString()
                }).catch(() => {
                    // no-cors 模式下背景送出，略過網路例外避免干擾使用者
                });
            }
        });
    });
});