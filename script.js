// ==========================================================================
// Affan Runs Ads — Shared Script
// ==========================================================================

// Dark/Light Theme Handler
(function() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const savedCountry = localStorage.getItem('country');
    if (savedCountry) {
        document.documentElement.setAttribute('data-country', savedCountry);
        document.addEventListener('DOMContentLoaded', () => {
            document.body.setAttribute('data-country', savedCountry);
        });
    }
})();

// Preloader — dismiss promptly (zero artificial 500ms blank delay)
(function() {
    const dismissPreloader = () => {
        const pre = document.querySelector('.preloader');
        if (pre) pre.classList.add('hidden');
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => requestAnimationFrame(dismissPreloader));
    } else {
        requestAnimationFrame(dismissPreloader);
    }
    window.addEventListener('load', dismissPreloader);
})();

// Scroll Reveal & 3D Tilt Animations
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length > 0) {
        const revealOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, revealOptions);
        reveals.forEach(reveal => revealObserver.observe(reveal));
    }

    // 3D Tilt Effect (desktop hover pointers only; cached bounds + rAF throttled)
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canHover) {
        const tiltCards = document.querySelectorAll('.metric-card, .calc-inputs-card, .calc-outputs-card, .profile-image-wrapper, .skill-item, .benefit-card, .testimonial-card, .case-study-card');
        tiltCards.forEach(card => {
            card.classList.add('tilt-card');
            let rect = null;
            let tiltRafId = 0;
            let lastX = 0;
            let lastY = 0;

            card.addEventListener('mouseenter', () => {
                rect = card.getBoundingClientRect();
                card.classList.add('is-tilting');
            }, { passive: true });

            card.addEventListener('mousemove', (e) => {
                lastX = e.clientX;
                lastY = e.clientY;
                if (tiltRafId) return;
                tiltRafId = window.requestAnimationFrame(() => {
                    tiltRafId = 0;
                    if (!rect) rect = card.getBoundingClientRect();
                    if (!rect.width || !rect.height) return;
                    const x = lastX - rect.left;
                    const y = lastY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = ((y - centerY) / centerY) * -5;
                    const rotateY = ((x - centerX) / centerX) * 5;
                    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
                });
            }, { passive: true });

            card.addEventListener('mouseleave', () => {
                if (tiltRafId) {
                    window.cancelAnimationFrame(tiltRafId);
                    tiltRafId = 0;
                }
                rect = null;
                card.classList.remove('is-tilting');
                card.style.transform = '';
            }, { passive: true });
        });
    }

    // Pause off-screen ambient loop animations & background-tab orbs
    const orbContainer = document.querySelector('.bg-glow-orb-container');
    if (orbContainer) {
        document.addEventListener('visibilitychange', () => {
            orbContainer.classList.toggle('anim-paused', document.hidden);
        });
    }

    const animPauseTargets = document.querySelectorAll(
        '.hero, .marquee-container, .about, .mentorship-teaser, .ads-calculator-section, .experience, .reels-preview, .case-studies-hub, .metric-card, .calc-inputs-card, .calc-outputs-card, .benefit-card, .testimonial-card, .skill-item, .success-card'
    );
    if (animPauseTargets.length > 0 && 'IntersectionObserver' in window) {
        const animPauseObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                entry.target.classList.toggle('anim-paused', !entry.isIntersecting);
            });
        }, { rootMargin: '120px 0px' });
        animPauseTargets.forEach(el => animPauseObserver.observe(el));
    }
});

// Theme toggle button setup
document.addEventListener('DOMContentLoaded', () => {
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    });
});

// Dynamic Scroll Progress Bar + Unified Passive Scroll Controller
document.addEventListener('DOMContentLoaded', () => {
    const progressContainer = document.createElement('div');
    progressContainer.className = 'scroll-progress-container';

    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';

    progressContainer.appendChild(progressBar);
    document.body.prepend(progressContainer);

    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('backToTop');
    const supportsScrollTimeline = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline', 'scroll()');

    let docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
    let scrollTicking = false;
    let resizeTicking = false;

    const updateScrollUI = () => {
        scrollTicking = false;
        const scrollTop = window.scrollY;
        if (!supportsScrollTimeline) {
            const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
            progressBar.style.transform = `scaleX(${ratio})`;
        }
        if (navbar) {
            navbar.classList.toggle('scrolled', scrollTop > 50);
        }
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', scrollTop > 400);
        }
    };

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            scrollTicking = true;
            window.requestAnimationFrame(updateScrollUI);
        }
    }, { passive: true });

    window.addEventListener('resize', () => {
        if (!resizeTicking) {
            resizeTicking = true;
            window.requestAnimationFrame(() => {
                resizeTicking = false;
                docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
                updateScrollUI();
            });
        }
    }, { passive: true });

    window.addEventListener('load', () => {
        docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
        updateScrollUI();
    }, { passive: true });

    updateScrollUI();
});

// Mobile Menu Toggle + Resources Dropdown
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    const toggle = document.querySelector('.menu-toggle');
    if (navLinks) {
        const open = navLinks.classList.toggle('mobile-active');
        if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
}

function closeMenu() {
    const navLinks = document.getElementById('navLinks');
    const toggle = document.querySelector('.menu-toggle');
    if (navLinks) navLinks.classList.remove('mobile-active');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('.nav-dropdown.open').forEach(dd => {
        dd.classList.remove('open');
        const btn = dd.querySelector('.nav-dropdown-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
    });
}

document.addEventListener('click', (e) => {
    const nav = document.getElementById('navbar');
    const navLinks = document.getElementById('navLinks');
    if (nav && navLinks && !nav.contains(e.target)) {
        closeMenu();
    } else if (!e.target.closest('.nav-dropdown')) {
        document.querySelectorAll('.nav-dropdown.open').forEach(dd => {
            dd.classList.remove('open');
            const btn = dd.querySelector('.nav-dropdown-trigger');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMenu();
    }
});

// Intersection Observer for scroll animations
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };

const staggerGroups = [
    { parent: '.skills-grid', child: '.skill-item', delay: 100 },
    { parent: '.metrics', child: '.metric-card', delay: 150 },
    { parent: '.timeline', child: '.timeline-item', delay: 200 },
    { parent: '.contact-links', child: '.contact-item', delay: 150 },
    { parent: '.reels-grid', child: '.reel-card', delay: 80 },
    { parent: '.reels-preview-grid', child: '.reel-card', delay: 80 },
    { parent: '.benefits-grid', child: '.benefit-card', delay: 100 },
    { parent: '.testimonials-carousel-container', child: '.testimonial-card', delay: 150 },
];

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            staggerGroups.forEach(group => {
                if (entry.target.matches(group.parent)) {
                    const items = entry.target.querySelectorAll(group.child);
                    items.forEach((item, index) => {
                        setTimeout(() => item.classList.add('visible'), index * group.delay);
                    });
                }
            });
        }
    });
}, observerOptions);

document.querySelectorAll(
    '.section-header, .about-text, .skills-grid, .metrics, .timeline, .contact-links, .reels-grid, .reels-preview-grid, .benefits-grid, .testimonials-carousel-container, .contact-form'
).forEach(el => observer.observe(el));

// Floating particles - only generated on mobile/tablet viewports to avoid overhead on desktop
const particlesContainer = document.getElementById('particles');
if (particlesContainer && window.innerWidth < 1024) {
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Smooth scroll for in-page anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href.length < 2) return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ==========================================================================
// Reel modal / lightbox — used on portfolio.html
// ==========================================================================
// REELS data — YouTube-hosted (fast: grid shows YouTube's own thumbnail
// image, the actual player only loads when someone clicks to watch).
//
// TO ADD A REEL:
// 1. Upload the video to YouTube (Shorts works great for 9:16 vertical).
// 2. Copy the video ID from the URL, e.g. youtube.com/shorts/dQw4w9WgXcQ
//    -> the ID is "dQw4w9WgXcQ"
// 3. Add an entry below with that youtubeId.
//
// (Legacy support: if you'd rather self-host, set "src" to a /videos/*.mp4
// path instead of youtubeId and leave youtubeId blank.)
const REELS = [
    {
        id: 'reel-1',
        title: 'Case Study: $0.02 CPR Campaign',
        category: 'case-study',
        youtubeId: 'qYadKfnz2CA',
        src: '',
        badge: 'Case Study'
    },
    {
        id: 'reel-2',
        title: 'Client Review — E-commerce Brand',
        category: 'review',
        youtubeId: 'B2vHEkw9rG0',
        src: '',
        badge: 'Review'
    },
    {
        id: 'reel-3',
        title: 'Behind the Scenes: Ad Creative Testing',
        category: 'content',
        youtubeId: 'JbqUXA6x6TY',
        src: '',
        badge: 'Content'
    },
    {
        id: 'reel-4',
        title: 'Case Study: 11% CTR Breakdown',
        category: 'case-study',
        youtubeId: 'UCM9a6_SfKE',
        src: '',
        badge: 'Case Study'
    },
    {
        id: 'reel-5',
        title: 'Client Review — SaaS Launch',
        category: 'review',
        youtubeId: 'pNZZTZHFrf0',
        src: '',
        badge: 'Review'
    },
    {
        id: 'reel-6',
        title: 'Mentorship Student Result',
        category: 'mentorship',
        youtubeId: 'HjbjXVJOb-M',
        src: '',
        badge: 'Mentorship'
    }
];

function reelThumbUrl(reel) {
    if (reel.youtubeId) return `https://img.youtube.com/vi/${reel.youtubeId}/hqdefault.jpg`;
    return '';
}

function renderReelsGrid(containerId, limit) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    const items = limit ? REELS.slice(0, limit) : REELS;
    grid.innerHTML = items.map(reel => {
        const thumb = reelThumbUrl(reel);
        const media = thumb
            ? `<img class="reel-thumb" src="${thumb}" alt="${reel.title}" loading="lazy">`
            : (reel.src ? `<video muted loop playsinline preload="metadata" src="${reel.src}#t=0.5"></video>` : '');
        return `
        <div class="reel-card" data-category="${reel.category}" data-id="${reel.id}" tabindex="0" role="button" aria-label="Play ${reel.title}">
            ${media}
            <span class="reel-badge">${reel.badge}</span>
            <div class="reel-play-icon">
                <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <div class="reel-caption">
                <h4>${reel.title}</h4>
            </div>
        </div>`;
    }).join('');

    grid.querySelectorAll('.reel-card').forEach(card => {
        card.addEventListener('click', () => openReelModal(card.dataset.id));
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') openReelModal(card.dataset.id);
        });
    });
}

function openReelModal(reelId) {
    const reel = REELS.find(r => r.id === reelId);
    if (!reel) return;
    const modal = document.getElementById('reelModal');
    const inner = document.getElementById('reelModalInner');
    const meta = document.getElementById('reelModalMeta');
    if (!modal || !inner) return;

    if (reel.youtubeId) {
        inner.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${reel.youtubeId}?autoplay=1&rel=0&playsinline=1" title="${reel.title}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    } else if (reel.src) {
        inner.innerHTML = `<video src="${reel.src}" controls autoplay playsinline loop></video>`;
    } else {
        inner.innerHTML = `<p style="color:#999;padding:2rem;text-align:center;">Add a youtubeId for this reel in script.js</p>`;
    }

    if (meta) meta.innerHTML = `<span>${reel.badge}</span> — ${reel.title}`;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeReelModal() {
    const modal = document.getElementById('reelModal');
    const inner = document.getElementById('reelModalInner');
    if (!modal) return;
    modal.classList.remove('open');
    if (inner) inner.innerHTML = '';
    document.body.style.overflow = '';
}

function filterReels(category) {
    document.querySelectorAll('.reel-card').forEach(card => {
        const match = category === 'all' || card.dataset.category === category;
        card.style.display = match ? '' : 'none';
    });
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Home page mini preview (first 3 reels)
    if (document.getElementById('reelsPreviewGrid')) {
        renderReelsGrid('reelsPreviewGrid', 3);
    }
    // Full portfolio grid
    if (document.getElementById('reelsFullGrid')) {
        renderReelsGrid('reelsFullGrid');
    }

    const modal = document.getElementById('reelModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeReelModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeReelModal();
        });
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => filterReels(btn.dataset.filter));
    });

    // ==========================================================================
    // Meta Ads Performance Calculator Logic
    // ==========================================================================
    const calcBudgetRange = document.getElementById('calc-budget-range');
    const calcBudgetNum = document.getElementById('calc-budget');
    const calcCpcRange = document.getElementById('calc-cpc-range');
    const calcCpcNum = document.getElementById('calc-cpc');
    const calcConvRange = document.getElementById('calc-conv-range');
    const calcConvNum = document.getElementById('calc-conv');
    const calcAovRange = document.getElementById('calc-aov-range');
    const calcAovNum = document.getElementById('calc-aov');
    const calcMarginRange = document.getElementById('calc-margin-range');
    const calcMarginNum = document.getElementById('calc-margin');

    if (calcBudgetRange && calcBudgetNum) {
        const resClicks = document.getElementById('res-clicks');
        const resPurchases = document.getElementById('res-purchases');
        const resRevenue = document.getElementById('res-revenue');
        const resRoas = document.getElementById('res-roas');
        const resProfit = document.getElementById('res-profit');
        const coachTip = document.getElementById('calc-coach-tip');
        const exportBtn = document.getElementById('btn-export-calc');

        // Restore values from localStorage
        const storedBudget = localStorage.getItem('calc_budget');
        const storedCpc = localStorage.getItem('calc_cpc');
        const storedConv = localStorage.getItem('calc_conv');
        const storedAov = localStorage.getItem('calc_aov');
        const storedMargin = localStorage.getItem('calc_margin');

        if (storedBudget) { calcBudgetNum.value = storedBudget; calcBudgetRange.value = storedBudget; }
        if (storedCpc) { calcCpcNum.value = storedCpc; calcCpcRange.value = storedCpc; }
        if (storedConv) { calcConvNum.value = storedConv; calcConvRange.value = storedConv; }
        if (storedAov) { calcAovNum.value = storedAov; calcAovRange.value = storedAov; }
        if (storedMargin && calcMarginNum && calcMarginRange) { calcMarginNum.value = storedMargin; calcMarginRange.value = storedMargin; }

        function formatCurrency(val) {
            const isNegative = val < 0;
            const absVal = Math.abs(val);
            const activeCountry = localStorage.getItem('country') || 'usa';
            if (activeCountry === 'pakistan') {
                const formatted = new Intl.NumberFormat('en-PK', {
                    style: 'currency',
                    currency: 'PKR',
                    maximumFractionDigits: 0
                }).format(absVal);
                return isNegative ? `-${formatted}` : formatted;
            } else {
                const formatted = new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    maximumFractionDigits: 0
                }).format(absVal);
                return isNegative ? `-${formatted}` : formatted;
            }
        }

        function formatNumber(val) {
            return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(val);
        }

        function calculatePerformance() {
            const budget = parseFloat(calcBudgetNum.value) || 0;
            const cpc = parseFloat(calcCpcNum.value) || 0.01; // Avoid divide by zero
            const conv = parseFloat(calcConvNum.value) || 0;
            const aov = parseFloat(calcAovNum.value) || 0;
            const margin = parseFloat(calcMarginNum ? calcMarginNum.value : 0) || 0;

            const clicks = budget / cpc;
            const purchases = clicks * (conv / 100);
            const revenue = purchases * aov;
            const roas = budget > 0 ? (revenue / budget) : 0;
            const cogsValue = revenue * (margin / 100);
            const profit = revenue - budget - cogsValue;

            if (resClicks) resClicks.textContent = formatNumber(clicks);
            if (resPurchases) resPurchases.textContent = formatNumber(purchases);
            if (resRevenue) resRevenue.textContent = formatCurrency(revenue);
            if (resRoas) resRoas.textContent = roas.toFixed(2) + 'x';
            
            if (resProfit) {
                resProfit.textContent = formatCurrency(profit);
                if (profit >= 0) {
                    resProfit.style.color = '#2ecc71';
                    resProfit.textContent = '+' + formatCurrency(profit);
                } else {
                    resProfit.style.color = '#e74c3c';
                }
            }

            // Save variables to localStorage
            localStorage.setItem('calc_budget', budget);
            localStorage.setItem('calc_cpc', cpc);
            localStorage.setItem('calc_conv', conv);
            localStorage.setItem('calc_aov', aov);
            localStorage.setItem('calc_margin', margin);

            // Update Visual Progress Bar
            const calcEfficiencyBar = document.getElementById('calcEfficiencyBar');
            if (calcEfficiencyBar) {
                const barWidth = Math.min(Math.max((roas / 3.5) * 100, 10), 100);
                calcEfficiencyBar.style.width = barWidth + '%';

                // Colorize bar gradient dynamically based on profitability
                if (roas < 1.0) {
                    calcEfficiencyBar.style.background = 'linear-gradient(to right, #e74c3c, #f39c12)';
                } else if (roas < 2.5) {
                    calcEfficiencyBar.style.background = 'linear-gradient(to right, #f39c12, var(--gold))';
                } else {
                    calcEfficiencyBar.style.background = 'linear-gradient(to right, var(--gold), #2ecc71)';
                }
            }

            if (coachTip) {
                if (roas < 1.0) {
                    coachTip.innerHTML = `<p>🔴 <strong>Critique:</strong> Your simulated campaign is not profitable (${roas.toFixed(2)}x ROAS). Decreasing your CPC or lifting your conversion rate is essential to reach profitability.</p>`;
                    coachTip.style.borderColor = 'rgba(231, 76, 60, 0.4)';
                } else if (roas < 2.5) {
                    coachTip.innerHTML = `<p>🟡 <strong>Healthy:</strong> You are moderately profitable (${roas.toFixed(2)}x ROAS). Let's test custom high-CTR hook creatives to reduce CPC and amplify this return!</p>`;
                    coachTip.style.borderColor = 'rgba(212, 175, 55, 0.4)';
                } else {
                    coachTip.innerHTML = `<p>🏆 <strong>Scalable:</strong> Outstanding metrics (${roas.toFixed(2)}x ROAS)! This funnel is primed for high-budget scaling. Contact Affan to scale your monthly ads.</p>`;
                    coachTip.style.borderColor = 'rgba(46, 204, 113, 0.4)';
                }
            }
        }

        // Link range slider and number input
        function setupSyncedInputs(rangeEl, numEl) {
            rangeEl.addEventListener('input', () => {
                numEl.value = rangeEl.value;
                calculatePerformance();
            });
            numEl.addEventListener('input', () => {
                rangeEl.value = numEl.value;
                calculatePerformance();
            });
        }

        setupSyncedInputs(calcBudgetRange, calcBudgetNum);
        setupSyncedInputs(calcCpcRange, calcCpcNum);
        setupSyncedInputs(calcConvRange, calcConvNum);
        setupSyncedInputs(calcAovRange, calcAovNum);
        if (calcMarginRange && calcMarginNum) {
            setupSyncedInputs(calcMarginRange, calcMarginNum);
        }

        // Export Report Handler
        if (exportBtn) {
            exportBtn.addEventListener('click', () => {
                const budget = calcBudgetNum.value;
                const cpc = calcCpcNum.value;
                const conv = calcConvNum.value;
                const aov = calcAovNum.value;
                const clicks = resClicks ? resClicks.textContent : "0";
                const purchases = resPurchases ? resPurchases.textContent : "0";
                const revenue = resRevenue ? resRevenue.textContent : "$0";
                const roas = resRoas ? resRoas.textContent : "0x";
                const profit = resProfit ? resProfit.textContent : "$0";

                const activeCountry = localStorage.getItem('country') || 'usa';
                const currencySymbol = activeCountry === 'pakistan' ? 'PKR ' : '$';
                const textReport = `===================================================
AFFAN RUNS ADS - META PERFORMANCE SIMULATION REPORT
===================================================

[CAMPAIGN INPUT VARIABLES]
- Monthly Ad Spend: ${currencySymbol}${parseFloat(budget).toLocaleString()}
- Average Cost Per Click (CPC): ${currencySymbol}${parseFloat(cpc).toFixed(2)}
- Conversion Rate (CVR): ${parseFloat(conv).toFixed(1)}%
- Average Order Value (AOV): ${currencySymbol}${parseFloat(aov).toLocaleString()}

[SIMULATED PERFORMANCE RESULTS]
- Estimated Clicks: ${clicks}
- Estimated Purchases: ${purchases}
- Total Estimated Revenue: ${revenue}
- Estimated Net Profit: ${profit}
- Return on Ad Spend (ROAS): ${roas}

[AFFAN'S ACQUISITION STRATEGY ADVICE]
If your ROAS is below 2.5x, we recommend deploying dynamic creative
hook testing models. Slicing CPC down and lifting CVR through structured
survey presell routes are proven ways to unlock highly profitable scaling.

Let's scale your brand together.
Website: https://affanrunsads.work/
Contact: affanrunsads@gmail.com
===================================================`;

                const blob = new Blob([textReport], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const tempLink = document.createElement('a');
                tempLink.href = url;
                tempLink.download = `AffanRunsAds_Simulation_Report.txt`;
                document.body.appendChild(tempLink);
                tempLink.click();
                document.body.removeChild(tempLink);
                URL.revokeObjectURL(url);
            });
        }

        // Initial calculation
        calculatePerformance();
    }

    // ==========================================================================
    // Testimonial Carousel sliding logic
    // ==========================================================================
    const testimonialsTrack = document.getElementById('testimonialsTrack');
    const carouselPrev = document.getElementById('carouselPrev');
    const carouselNext = document.getElementById('carouselNext');
    const carouselDotsContainer = document.getElementById('carouselDots');

    if (testimonialsTrack && carouselPrev && carouselNext && carouselDotsContainer) {
        const slides = testimonialsTrack.querySelectorAll('.testimonial-slide');
        let currentIndex = 0;
        let autoSlideTimer = null;

        // Create pagination dots
        slides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
            dot.setAttribute('role', 'button');
            dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetAutoSlide();
            });
            carouselDotsContainer.appendChild(dot);
        });

        const dots = carouselDotsContainer.querySelectorAll('.carousel-dot');

        function updateCarousel() {
            // Translate track
            testimonialsTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            // Update active dot
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
        }

        function goToSlide(index) {
            currentIndex = index;
            updateCarousel();
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
        }

        // Add event listeners to navigation buttons
        carouselNext.addEventListener('click', () => {
            nextSlide();
            resetAutoSlide();
        });

        carouselPrev.addEventListener('click', () => {
            prevSlide();
            resetAutoSlide();
        });

        // Auto slide every 6 seconds
        function startAutoSlide() {
            autoSlideTimer = setInterval(nextSlide, 6000);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideTimer);
            startAutoSlide();
        }

        startAutoSlide();
    }

    // ==========================================================================
    // Contact Form Validation & Success Card Transitions
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const contactFormContainer = document.getElementById('contactFormContainer');

    if (contactForm && contactFormContainer) {
        const inputName = document.getElementById('contact-name');
        const inputEmail = document.getElementById('contact-email');
        const inputInterest = document.getElementById('contact-interest');
        const inputMessage = document.getElementById('contact-message');

        const groupName = document.getElementById('group-name');
        const groupEmail = document.getElementById('group-email');
        const groupMessage = document.getElementById('group-message');

        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(String(email).toLowerCase());
        }

        // Live validation on input
        if (inputName) {
            inputName.addEventListener('input', () => {
                if (inputName.value.trim().length > 0) {
                    groupName.classList.remove('invalid');
                }
            });
        }
        if (inputEmail) {
            inputEmail.addEventListener('input', () => {
                if (validateEmail(inputEmail.value.trim())) {
                    groupEmail.classList.remove('invalid');
                }
            });
        }
        if (inputMessage) {
            inputMessage.addEventListener('input', () => {
                if (inputMessage.value.trim().length > 0) {
                    groupMessage.classList.remove('invalid');
                }
            });
        }

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            let firstInvalidEl = null;

            // Name verification
            if (!inputName || inputName.value.trim() === '') {
                isValid = false;
                groupName.classList.add('invalid', 'invalid-shake');
                firstInvalidEl = inputName;
                setTimeout(() => groupName.classList.remove('invalid-shake'), 400);
            } else {
                groupName.classList.remove('invalid');
            }

            // Email verification
            if (!inputEmail || !validateEmail(inputEmail.value.trim())) {
                isValid = false;
                groupEmail.classList.add('invalid', 'invalid-shake');
                if (!firstInvalidEl) firstInvalidEl = inputEmail;
                setTimeout(() => groupEmail.classList.remove('invalid-shake'), 400);
            } else {
                groupEmail.classList.remove('invalid');
            }

            // Message verification
            if (!inputMessage || inputMessage.value.trim() === '') {
                isValid = false;
                groupMessage.classList.add('invalid', 'invalid-shake');
                if (!firstInvalidEl) firstInvalidEl = inputMessage;
                setTimeout(() => groupMessage.classList.remove('invalid-shake'), 400);
            } else {
                groupMessage.classList.remove('invalid');
            }

            if (!isValid) {
                if (firstInvalidEl) firstInvalidEl.focus();
                return;
            }

            // Formulate mailto + WhatsApp URLs
            const rawName = inputName.value.trim();
            const rawEmail = inputEmail.value.trim();
            const rawInterest = inputInterest ? inputInterest.value : 'Meta Ads';
            const rawMessage = inputMessage.value.trim();

            const nameVal = encodeURIComponent(rawName);
            const emailVal = encodeURIComponent(rawEmail);
            const interestVal = encodeURIComponent(rawInterest);
            const messageVal = encodeURIComponent(rawMessage);

            const mailtoUrl = `mailto:affanrunsads@gmail.com?subject=Inquiry from ${nameVal} regarding ${interestVal}&body=Sender Name: ${nameVal}%0D%0ASender Email: ${emailVal}%0D%0AInterest: ${interestVal}%0D%0A%0D%0AMessage:%0D%0A${messageVal}`;
            const waText = `Hi Affan! I'm ${rawName}.\n\nInterest: ${rawInterest}\nEmail: ${rawEmail}\n\n${rawMessage}`;
            const waUrl = `https://wa.me/923302617263?text=${encodeURIComponent(waText)}`;

            // Keep original form element hidden instead of destroying listeners via innerHTML replace
            contactForm.style.display = 'none';
            const existingSuccess = document.getElementById('contactSuccessCard');
            if (existingSuccess) existingSuccess.remove();

            const successWrap = document.createElement('div');
            successWrap.id = 'contactSuccessCard';
            successWrap.className = 'success-card';
            successWrap.innerHTML = `
                <div class="success-icon-wrapper">✓</div>
                <h3 class="success-title">Ready to Send!</h3>
                <p class="success-desc">
                    Choose the fastest way to reach Muhammad Affan Khan — WhatsApp gets the quickest reply (usually within a few hours).
                </p>
                <div class="success-buttons" style="max-width: 340px;">
                    <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp">Send via WhatsApp (Fastest)</a>
                    <a href="${mailtoUrl}" class="btn btn-primary">Send via Email App</a>
                    <button type="button" class="btn" id="successCopyMsgBtn">Copy Message Text</button>
                    <button type="button" class="btn btn-ghost" id="successResetBtn">Edit / Send Another</button>
                </div>
            `;
            contactFormContainer.appendChild(successWrap);

            const copyMsgBtn = document.getElementById('successCopyMsgBtn');
            if (copyMsgBtn) {
                copyMsgBtn.addEventListener('click', () => {
                    const plainCopy = `To: affanrunsads@gmail.com\nWhatsApp: +92 330 2617263\n\n${waText}`;
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(plainCopy).then(() => { copyMsgBtn.textContent = 'Copied!'; }).catch(() => {});
                    }
                });
            }

            const successResetBtn = document.getElementById('successResetBtn');
            if (successResetBtn) {
                successResetBtn.addEventListener('click', () => {
                    successWrap.remove();
                    contactForm.style.display = '';
                    contactForm.reset();
                });
            }
        });
    }

    // ==========================================================================
    // Clipboard Utility Operations
    // ==========================================================================
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyPhoneBtn = document.getElementById('copyPhoneBtn');
    const emailCard = document.getElementById('contact-email-card');
    const phoneCard = document.getElementById('contact-phone-card');

    function performCopy(textToCopy, tooltipEl) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(textToCopy)
                .then(() => showCopiedFeedback(tooltipEl))
                .catch(() => fallbackCopy(textToCopy, tooltipEl));
        } else {
            fallbackCopy(textToCopy, tooltipEl);
        }
    }

    function fallbackCopy(text, tooltipEl) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed'; // Avoid scrolling
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showCopiedFeedback(tooltipEl);
        } catch (err) {
            console.error('Fallback copy failed', err);
        }
        document.body.removeChild(textArea);
    }

    function showCopiedFeedback(tooltipEl) {
        if (!tooltipEl) return;
        const originalText = tooltipEl.textContent;
        tooltipEl.textContent = 'Copied!';
        tooltipEl.style.opacity = '1';
        tooltipEl.style.visibility = 'visible';

        setTimeout(() => {
            tooltipEl.textContent = originalText;
            tooltipEl.style.opacity = '';
            tooltipEl.style.visibility = '';
        }, 2000);
    }

    if (copyEmailBtn) {
        const tooltip = copyEmailBtn.querySelector('.copy-tooltip');
        copyEmailBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Avoid triggering card click
            performCopy('affanrunsads@gmail.com', tooltip);
        });
    }

    if (copyPhoneBtn) {
        const tooltip = copyPhoneBtn.querySelector('.copy-tooltip');
        copyPhoneBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Avoid triggering card click
            performCopy('+92 330 2617263', tooltip);
        });
    }

    // Clicking the cards triggers their default respective actions
    if (emailCard) {
        emailCard.addEventListener('click', (e) => {
            // Check if copy button was clicked
            if (e.target.closest('#copyEmailBtn')) return;
            window.location.href = 'mailto:affanrunsads@gmail.com';
        });
    }

    if (phoneCard) {
        phoneCard.addEventListener('click', (e) => {
            // Check if copy button was clicked
            if (e.target.closest('#copyPhoneBtn')) return;
            window.location.href = 'tel:+923302617263';
        });
    }

    // ==========================================================================
    // Interactive FAQ Accordions Handler
    // ==========================================================================
    const faqToggles = document.querySelectorAll('.faq-toggle');
    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const item = toggle.closest('.faq-item');
            const answer = item.querySelector('.faq-answer');
            const icon = toggle.querySelector('.faq-icon');

            const isOpen = item.classList.contains('active');

            // Close other FAQs for a clean accordion user experience
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                const otherAnswer = otherItem.querySelector('.faq-answer');
                const otherIcon = otherItem.querySelector('.faq-icon');
                if (otherAnswer) otherAnswer.style.maxHeight = '0';
                if (otherIcon) otherIcon.textContent = '+';
            });

            if (!isOpen) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                if (icon) icon.textContent = '−';
            }
        });
    });

    // ==========================================================================
    // "Discovery Call" Interactive Scheduler Modal Handler
    // ==========================================================================
    const openSchedulerBtn = document.getElementById('openSchedulerBtn');
    const closeSchedulerBtn = document.getElementById('closeSchedulerBtn');
    const schedulerModal = document.getElementById('schedulerModal');
    const confirmScheduleBtn = document.getElementById('confirmScheduleBtn');
    const submitScheduleBtn = document.getElementById('submitScheduleBtn');
    const closeSuccessSchedulerBtn = document.getElementById('closeSuccessSchedulerBtn');

    const step1 = document.getElementById('schedulerStep1');
    const step2 = document.getElementById('schedulerStep2');
    const stepSuccess = document.getElementById('schedulerStepSuccess');

    const schedulerDate = document.getElementById('scheduler-date');
    const schedulerTime = document.getElementById('scheduler-time');
    const schedulerBrand = document.getElementById('scheduler-brand');
    const schedulerEmail = document.getElementById('scheduler-email');

    const successDateText = document.getElementById('success-date-text');
    const successTimeText = document.getElementById('success-time-text');

    // Pre-populate date with tomorrow
    if (schedulerDate) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        schedulerDate.value = tomorrow.toISOString().split('T')[0];
        schedulerDate.min = tomorrow.toISOString().split('T')[0];
    }

    if (openSchedulerBtn && schedulerModal) {
        openSchedulerBtn.addEventListener('click', () => {
            schedulerModal.classList.add('open');
            document.body.style.overflow = 'hidden';

            // Reset to step 1
            if (step1) step1.style.display = 'block';
            if (step2) step2.style.display = 'none';
            if (stepSuccess) stepSuccess.style.display = 'none';
        });

        const closeModalFunc = () => {
            schedulerModal.classList.remove('open');
            document.body.style.overflow = '';
        };

        if (closeSchedulerBtn) closeSchedulerBtn.addEventListener('click', closeModalFunc);
        if (closeSuccessSchedulerBtn) closeSuccessSchedulerBtn.addEventListener('click', closeModalFunc);
        schedulerModal.addEventListener('click', (e) => {
            if (e.target === schedulerModal) closeModalFunc();
        });

        // Step 1 to Step 2 Transition
        if (confirmScheduleBtn && step1 && step2) {
            confirmScheduleBtn.addEventListener('click', () => {
                if (!schedulerDate.value) {
                    schedulerDate.focus();
                    return;
                }
                step1.style.display = 'none';
                step2.style.display = 'block';
            });
        }

        // Final Submission
        if (submitScheduleBtn && step2 && stepSuccess) {
            submitScheduleBtn.addEventListener('click', () => {
                if (!schedulerBrand.value.trim()) {
                    schedulerBrand.focus();
                    return;
                }
                if (!schedulerEmail.value.trim() || !schedulerEmail.value.includes('@')) {
                    schedulerEmail.focus();
                    return;
                }

                const dateVal = schedulerDate.value;
                const timeVal = schedulerTime.value;
                const brandVal = schedulerBrand.value.trim();
                const emailVal = schedulerEmail.value.trim();

                if (successDateText) successDateText.textContent = dateVal;
                if (successTimeText) successTimeText.textContent = timeVal;

                // Formulate WhatsApp + Email booking triggers
                const mailtoUrl = `mailto:affanrunsads@gmail.com?subject=Discovery Session Requested - ${encodeURIComponent(brandVal)}&body=Brand/Company: ${encodeURIComponent(brandVal)}%0D%0AContact Email: ${encodeURIComponent(emailVal)}%0D%0ASelected Date: ${encodeURIComponent(dateVal)}%0D%0ASelected Time Slot: ${encodeURIComponent(timeVal)}%0D%0A%0D%0APlease send the Zoom invitation link to confirm this booking.`;
                const waBookText = `Hi Affan! I'd like to book a 15-min Discovery Call:\n• Brand: ${brandVal}\n• Date: ${dateVal}\n• Slot (EST): ${timeVal}\n• Email: ${emailVal}\n\nPlease confirm availability!`;
                const waBookUrl = `https://wa.me/923302617263?text=${encodeURIComponent(waBookText)}`;

                const waBookBtn = document.getElementById('schedulerWaConfirmBtn');
                const mailBookBtn = document.getElementById('schedulerMailConfirmBtn');
                if (waBookBtn) waBookBtn.href = waBookUrl;
                if (mailBookBtn) mailBookBtn.href = mailtoUrl;

                // Show Success Step
                step2.style.display = 'none';
                stepSuccess.style.display = 'block';
            });
        }
    }

    // Auto-fill Interest query parameter if passed in URL
    const urlParams = new URLSearchParams(window.location.search);
    const interestParam = urlParams.get('interest');
    const planParam = urlParams.get('plan');
    const contactInterestSelect = document.getElementById('contact-interest');
    const contactMessageTextarea = document.getElementById('contact-message');

    if (contactInterestSelect && interestParam) {
        // Find matching option
        for (let i = 0; i < contactInterestSelect.options.length; i++) {
            if (contactInterestSelect.options[i].text.toLowerCase().includes(interestParam.toLowerCase()) ||
                interestParam.toLowerCase().includes(contactInterestSelect.options[i].text.toLowerCase())) {
                contactInterestSelect.selectedIndex = i;
                break;
            }
        }
    }
    if (contactMessageTextarea && planParam) {
        contactMessageTextarea.value = `Hi Affan, I'm interested in scaling my business using the custom [${planParam}] package. Let's audit my current Meta Ads campaigns!`;
    }

    // ==========================================================================
    // Back to Top Smooth Scroll Visibility Controller (visibility handled in unified scroll loop)
    // ==========================================================================
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Premium Mouse Tracer Highlights (cached bounds + rAF throttled)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('.case-study-card').forEach(card => {
            let rect = null;
            let tracerRafId = 0;
            let lastX = 0;
            let lastY = 0;

            card.addEventListener('mouseenter', () => {
                rect = card.getBoundingClientRect();
            }, { passive: true });

            card.addEventListener('mousemove', (e) => {
                lastX = e.clientX;
                lastY = e.clientY;
                if (tracerRafId) return;
                tracerRafId = window.requestAnimationFrame(() => {
                    tracerRafId = 0;
                    if (!rect) rect = card.getBoundingClientRect();
                    card.style.setProperty('--mouse-x', `${lastX - rect.left}px`);
                    card.style.setProperty('--mouse-y', `${lastY - rect.top}px`);
                });
            }, { passive: true });

            card.addEventListener('mouseleave', () => {
                if (tracerRafId) {
                    window.cancelAnimationFrame(tracerRafId);
                    tracerRafId = 0;
                }
                rect = null;
            }, { passive: true });
        });
    }

    // ==========================================================================
    // Country Localization Engine (Non-Blocking, Zero Reload)
    // ==========================================================================
    const countrySelectorBtn = document.getElementById('countrySelectorBtn');
    const countryDropdownMenu = document.getElementById('countryDropdownMenu');
    const navCountryFlag = document.getElementById('nav-country-flag');
    const navCountryName = document.getElementById('nav-country-name');

    // 1. Setup Active Country on Body and UI (no full page reload!)
    function setCountry(country) {
        localStorage.setItem('country', country);
        document.documentElement.setAttribute('data-country', country);
        document.body.setAttribute('data-country', country);

        if (country === 'pakistan') {
            if (navCountryFlag) navCountryFlag.textContent = '🇵🇰';
            if (navCountryName) navCountryName.textContent = 'PKR';
        } else {
            if (navCountryFlag) navCountryFlag.textContent = '🇺🇸';
            if (navCountryName) navCountryName.textContent = 'USD';
        }

        adjustCalculatorConfig(country);
        window.dispatchEvent(new CustomEvent('affan:countrychange', { detail: { country } }));
    }

    // 2. Adjust Ranges and Labels on the Performance Calculator
    function adjustCalculatorConfig(country) {
        const budgetLabel = document.querySelector('label[for="calc-budget-range"]');
        const budgetRange = document.getElementById('calc-budget-range');
        const budgetNum = document.getElementById('calc-budget');

        const cpcLabel = document.querySelector('label[for="calc-cpc-range"]');
        const cpcRange = document.getElementById('calc-cpc-range');
        const cpcNum = document.getElementById('calc-cpc');

        const aovLabel = document.querySelector('label[for="calc-aov-range"]');
        const aovRange = document.getElementById('calc-aov-range');
        const aovNum = document.getElementById('calc-aov');

        if (!budgetRange) return; // Calculator is not on this page

        if (country === 'pakistan') {
            // Pakistan specific benchmarks & currency (Rs/PKR)
            if (budgetLabel) budgetLabel.textContent = 'Monthly Ad Spend (PKR Rs)';
            if (cpcLabel) cpcLabel.textContent = 'Average Cost Per Click (CPC) (PKR Rs)';
            if (aovLabel) aovLabel.textContent = 'Average Order Value (AOV) (PKR Rs)';

            // Adjust ranges and defaults for PKR
            budgetRange.min = "10000";
            budgetRange.max = "5000000";
            budgetRange.step = "10000";
            if (parseFloat(budgetNum.value) < 10000 || parseFloat(budgetNum.value) === 10000) {
                budgetRange.value = "250000";
                budgetNum.value = "250000";
            }
            const minBudgetSpan = budgetRange.parentNode.querySelector('.calc-range-output span:first-child');
            const maxBudgetSpan = budgetRange.parentNode.querySelector('.calc-range-output span:last-child');
            if (minBudgetSpan) minBudgetSpan.textContent = 'Rs 10K';
            if (maxBudgetSpan) maxBudgetSpan.textContent = 'Rs 5M+';

            cpcRange.min = "1";
            cpcRange.max = "150";
            cpcRange.step = "1";
            if (parseFloat(cpcNum.value) < 1) {
                cpcRange.value = "20";
                cpcNum.value = "20";
            }
            const minCpcSpan = cpcRange.parentNode.querySelector('.calc-range-output span:first-child');
            const maxCpcSpan = cpcRange.parentNode.querySelector('.calc-range-output span:last-child');
            if (minCpcSpan) minCpcSpan.textContent = 'Rs 1';
            if (maxCpcSpan) maxCpcSpan.textContent = 'Rs 150';

            aovRange.min = "500";
            aovRange.max = "50000";
            aovRange.step = "100";
            if (parseFloat(aovNum.value) < 500) {
                aovRange.value = "4500";
                aovNum.value = "4500";
            }
            const minAovSpan = aovRange.parentNode.querySelector('.calc-range-output span:first-child');
            const maxAovSpan = aovRange.parentNode.querySelector('.calc-range-output span:last-child');
            if (minAovSpan) minAovSpan.textContent = 'Rs 500';
            if (maxAovSpan) maxAovSpan.textContent = 'Rs 50K';

        } else {
            // US specific benchmarks & currency ($)
            if (budgetLabel) budgetLabel.textContent = 'Monthly Ad Spend ($)';
            if (cpcLabel) cpcLabel.textContent = 'Average Cost Per Click (CPC) ($)';
            if (aovLabel) aovLabel.textContent = 'Average Order Value (AOV) ($)';

            // Reset US ranges
            budgetRange.min = "1000";
            budgetRange.max = "100000";
            budgetRange.step = "1000";
            if (parseFloat(budgetNum.value) > 100000) {
                budgetRange.value = "10000";
                budgetNum.value = "10000";
            }
            const minBudgetSpan = budgetRange.parentNode.querySelector('.calc-range-output span:first-child');
            const maxBudgetSpan = budgetRange.parentNode.querySelector('.calc-range-output span:last-child');
            if (minBudgetSpan) minBudgetSpan.textContent = '$1,000';
            if (maxBudgetSpan) maxBudgetSpan.textContent = '$100,000+';

            cpcRange.min = "0.10";
            cpcRange.max = "5.00";
            cpcRange.step = "0.05";
            if (parseFloat(cpcNum.value) > 5) {
                cpcRange.value = "0.80";
                cpcNum.value = "0.80";
            }
            const minCpcSpan = cpcRange.parentNode.querySelector('.calc-range-output span:first-child');
            const maxCpcSpan = cpcRange.parentNode.querySelector('.calc-range-output span:last-child');
            if (minCpcSpan) minCpcSpan.textContent = '$0.10';
            if (maxCpcSpan) maxCpcSpan.textContent = '$5.00';

            aovRange.min = "10";
            aovRange.max = "1000";
            aovRange.step = "5";
            if (parseFloat(aovNum.value) > 1000) {
                aovRange.value = "75";
                aovNum.value = "75";
            }
            const minAovSpan = aovRange.parentNode.querySelector('.calc-range-output span:first-child');
            const maxAovSpan = aovRange.parentNode.querySelector('.calc-range-output span:last-child');
            if (minAovSpan) minAovSpan.textContent = '$10';
            if (maxAovSpan) maxAovSpan.textContent = '$1,000';
        }

        // Re-execute calculations with corrected parameters
        if (typeof calculatePerformance === 'function') {
            calculatePerformance();
        }
    }

    // 3. Auto-detect currency silently (no blocking popup modal!)
    let activeCountry = localStorage.getItem('country');
    if (!activeCountry) {
        try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
            activeCountry = /karachi|islamabad|lahore/i.test(tz) ? 'pakistan' : 'usa';
        } catch (e) {
            activeCountry = 'usa';
        }
    }
    setCountry(activeCountry);

    // 4. Navbar Selector Toggle Handlers
    if (countrySelectorBtn && countryDropdownMenu) {
        countrySelectorBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            countryDropdownMenu.classList.toggle('open');
        });

        document.addEventListener('click', () => {
            countryDropdownMenu.classList.remove('open');
        });

        const dropdownItems = document.querySelectorAll('.country-dropdown-item');
        dropdownItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const selectedCountry = item.dataset.country;
                countryDropdownMenu.classList.remove('open');
                setCountry(selectedCountry);
            });
        });
    }

    // 5. Accessible Resources Dropdown Toggle in Shared Header
    document.querySelectorAll('.nav-dropdown-trigger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const wrap = btn.closest('.nav-dropdown');
            const willOpen = !wrap.classList.contains('open');
            document.querySelectorAll('.nav-dropdown.open').forEach(d => {
                d.classList.remove('open');
                const t = d.querySelector('.nav-dropdown-trigger');
                if (t) t.setAttribute('aria-expanded', 'false');
            });
            wrap.classList.toggle('open', willOpen);
            btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
    });

    // 6. Site-wide Floating WhatsApp Quick-Chat Button (if not already present)
    if (!document.querySelector('.wa-float') && !document.body.classList.contains('no-wa-float')) {
        const waBtn = document.createElement('a');
        waBtn.className = 'wa-float';
        waBtn.target = '_blank';
        waBtn.rel = 'noopener noreferrer';
        const pageName = document.title.split('|')[0].trim() || 'affanrunsads.work';
        const waMsg = `Hi Affan! I visited ${pageName} on affanrunsads.work and would like to discuss Meta Ads for my business.`;
        waBtn.href = `https://wa.me/923302617263?text=${encodeURIComponent(waMsg)}`;
        waBtn.setAttribute('aria-label', 'Chat with Affan Runs Ads on WhatsApp (03302617263)');
        waBtn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z"/></svg><span>WhatsApp</span>`;
        document.body.appendChild(waBtn);
    }

    // 7. Blog Hub Search & Category Filter (if present)
    const blogSearch = document.getElementById('blogSearchInput');
    const blogFilterBtns = document.querySelectorAll('[data-blog-filter]');
    const blogCards = document.querySelectorAll('.blog-card-link');
    if (blogCards.length > 0 && (blogSearch || blogFilterBtns.length > 0)) {
        let currentCat = 'all';
        const applyBlogFilter = () => {
            const q = (blogSearch ? blogSearch.value : '').trim().toLowerCase();
            let shown = 0;
            blogCards.forEach(card => {
                const cat = (card.dataset.cat || 'all').toLowerCase();
                const text = card.textContent.toLowerCase();
                const okCat = currentCat === 'all' || cat.includes(currentCat);
                const okQuery = !q || text.includes(q);
                const visible = okCat && okQuery;
                card.style.display = visible ? '' : 'none';
                if (visible) shown++;
            });
            const countEl = document.getElementById('blogResultCount');
            if (countEl) countEl.textContent = `${shown} article${shown === 1 ? '' : 's'} shown`;
        };
        if (blogSearch) blogSearch.addEventListener('input', applyBlogFilter);
        blogFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                currentCat = btn.dataset.blogFilter;
                blogFilterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                applyBlogFilter();
            });
        });
        applyBlogFilter();
    }

    // Custom cursor removed for low RAM desktop performance optimization
});
