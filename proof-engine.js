/* ==========================================================================
   Affan Runs Ads — Forensic Proof Vault (18 Receipts), Audio Waveform Players,
   Turnaround Comparison Lab, Body-Locked Mobile Lightbox & Ctrl+K Palette
   Zero external dependencies • Full PKR / USD localization • NDA-safe text
   ========================================================================== */

(function () {
    'use strict';

    // Detect active country mode synchronized with script.js (defaults safely to USD)
    function isPK() {
        const attr = document.documentElement.getAttribute('data-country')
            || (document.body && document.body.getAttribute('data-country'));
        if (attr === 'pakistan') return true;
        if (attr === 'usa') return false;
        try {
            return localStorage.getItem('country') === 'pakistan';
        } catch (e) {
            return false;
        }
    }

    // Pick PKR or USD string seamlessly from { usd, pkr } or plain string
    function pickCur(val) {
        if (val && typeof val === 'object') {
            return isPK() ? val.pkr : val.usd;
        }
        return val || '';
    }

    // Single source of truth for all 18 real Meta Ads Manager / DM screenshots.
    // Strict NDA privacy: zero client brand names appear anywhere in text or alt tags.
    // USD-billed screenshots show PKR equivalents at ~Rs 278/$ when Pakistan is selected.
    const RECEIPTS = [
        {
            id: 'r-853-chats',
            img: 'images/receipt-853-chats-pkr14461.jpg',
            badge: '853 Chats • PKR 17',
            badgeType: 'longterm',
            context: 'Long-Term Campaign',
            contextTone: 'green',
            title: '853 Conversations @ PKR 16.95 Across PKR 14,461 Spend',
            summary: 'Meta AI flagged this active engagement campaign to scale: 229 chats at PKR 14.41 in the last 7 days alone (56,681 reach).',
            categories: ['all', 'multi', 'lowcpr'],
            stats: [
                ['Conversations', '853 Started'],
                ['Cost / Chat', 'PKR 16.95 (7d: PKR 14.41)'],
                ['Spend Shown', 'PKR 14,461.77 (Rs 500/day)'],
                ['Reach / Impr.', '56,681 • 118,016 (1.4 freq)']
            ],
            why: 'Five live ad variations rotated at a healthy 1.4 average frequency, maintaining consistent lead flow long enough for Meta AI to explicitly recommend scaling.',
            honesty: 'Full "Maximum" window screenshot showing real sustained spend (PKR 14,461.77) and Meta\'s own 7-day performance insight — zero early-sample distortion.'
        },
        {
            id: 'r-49x-drop',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.16.11_PM.jpeg',
            badge: { usd: '$9.91 → $0.20', pkr: 'PKR 2,755 → PKR 56' },
            badgeType: 'benchmark',
            context: 'Same-Account Proof',
            contextTone: 'gold',
            title: '49.5× Lower Conversation Cost Inside One Account',
            summary: {
                usd: 'Active account with $1,623.09 total spend: existing campaign at $9.91/chat vs Affan\'s campaign at $0.20/chat.',
                pkr: 'Active account with PKR 451,219 total spend: existing campaign at PKR 2,755/chat vs Affan\'s campaign at PKR 56/chat.'
            },
            categories: ['all', 'lowcpr', 'benchmark'],
            stats: [
                ['Account Spend', { usd: '$1,623.09', pkr: 'PKR 451,219 (eq.)' }],
                ['Other Campaign', { usd: '$9.91 / chat ($733.48)', pkr: 'PKR 2,755 / chat (PKR 203.9K)' }],
                ['Affan Campaign', { usd: '$0.20 / chat ($4.44)', pkr: 'PKR 56 / chat (PKR 1,234)' }],
                ['Cost Drop', '-98% (49.5× cheaper)']
            ],
            why: 'Same product, same market, same ad account — replacing weak broad ad copy and structure with targeted messaging hooks cut cost per conversation dramatically.',
            honesty: {
                usd: 'Campaign-level comparison snapshot showing exact spend on both rows ($733.48 vs early $4.44 scaling test). Sustained blended CPR must always be monitored as budget scales.',
                pkr: 'Original account is billed in USD (PKR equivalents shown at ~Rs 278/$). Exact spend shown on both rows (PKR 203.9K vs early PKR 1,234 test).'
            }
        },
        {
            id: 'r-cpr-002',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.16.11_PM_1.jpeg',
            badge: { usd: '$0.02 CPR', pkr: 'PKR 5.6 CPR' },
            badgeType: 'lowcpr',
            context: 'Multi-Result Test',
            contextTone: 'green',
            title: {
                usd: '52 Messaging Conversations at $0.02 Each',
                pkr: '52 Messaging Conversations at PKR 5.6 Each'
            },
            summary: {
                usd: 'Two winning Sales-objective variations pulling 52 conversations for $1.11 and 11 conversations for $0.23.',
                pkr: 'Two winning Sales-objective variations pulling 52 conversations for PKR 309 and 11 conversations for PKR 64.'
            },
            categories: ['all', 'lowcpr'],
            stats: [
                ['Cost / Result', { usd: '$0.02', pkr: 'PKR 5.6 (eq.)' }],
                ['Results', '63 Chats (52 + 11)'],
                ['Spend Shown', { usd: '$1.34 total ($1.11 + $0.23)', pkr: 'PKR 373 total (309 + 64)' }],
                ['Objective', 'Sales / Messaging']
            ],
            why: 'Direct-response scroll-stopper paired with frictionless messaging flow pushed engagement high enough to unlock ultra-cheap auction delivery.',
            honesty: {
                usd: 'Low-spend campaign window shown transparently so you can see the exact spend ($1.11 + $0.23) behind the $0.02 CPR benchmark — not cherry-picked without context.',
                pkr: 'Original account billed in USD (PKR eq. ~Rs 278/$). Low-spend window shown transparently (PKR 309 + PKR 64) — never cherry-picked without spend context.'
            }
        },
        {
            id: 'r-roas-1267',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.16.13_PM_3.jpeg',
            badge: '12.67x ROAS',
            badgeType: 'multi',
            context: 'Multi-Sale Day',
            contextTone: 'green',
            title: '8 Website Purchases @ PKR 187.22 CPP',
            summary: 'Active apparel sales campaign generating 8 purchases in a single day with 4.34% CTR on PKR 1,497.74 spend.',
            categories: ['all', 'multi'],
            stats: [
                ['Purchase ROAS', '12.67x'],
                ['Purchases', '8 Website Sales'],
                ['Cost / Purchase', 'PKR 187.22'],
                ['Spend / CTR', 'PKR 1,497.74 • 4.34%']
            ],
            why: 'Fresh apparel creative hook kept frequency low (1.28) and CPC at PKR 15.60 while feeding Meta clean Purchase events on a PKR 1,800 daily budget.',
            honesty: 'Single-day Ads Manager view ("Today" window). Real net bank profit should always factor COGS, shipping, and COD return rate inside the Simulator.'
        },
        {
            id: 'r-roas-1403',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.18.37_PM_3.jpeg',
            badge: '14.03x ROAS',
            badgeType: 'multi',
            context: 'Multi-Sale Day',
            contextTone: 'green',
            title: 'Broad Ad Set Delivering 4 Purchases @ PKR 253',
            summary: 'Consolidated Broad targeting hitting 14.03x Purchase ROAS on PKR 1,013.94 spend with healthy 1.2 frequency.',
            categories: ['all', 'multi', 'retarget'],
            stats: [
                ['Purchase ROAS', '14.03x'],
                ['Purchases', '4 Website Sales'],
                ['Cost / Purchase', 'PKR 253.49'],
                ['Spend / Reach', 'PKR 1,013.94 • 985']
            ],
            why: 'Stripping away over-narrow interest stacking let Meta\'s retrieval algorithm hunt highest-intent shoppers automatically across a clean broad pool.',
            honesty: 'Single-day Ads Manager view ("Today" window). Best read alongside 7-day rolling MER and delivered COD orders.'
        },
        {
            id: 'r-11-sales',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.16.12_PM_2.jpeg',
            badge: '11 Sales / Day',
            badgeType: 'multi',
            context: 'Multi-Sale Day',
            contextTone: 'green',
            title: '11 Combined Website Purchases Across 2 Live Campaigns',
            summary: '8 purchases @ PKR 227.72 CPP + 3 purchases @ PKR 445.70 CPP running simultaneously in one Pakistani store.',
            categories: ['all', 'multi'],
            stats: [
                ['Total Sales', '11 Website Purchases'],
                ['Winner Campaign', '8 Sales @ PKR 227.72'],
                ['Scale Copy', '3 Sales @ PKR 445.70'],
                ['Combined Spend', '~PKR 3,160 Today']
            ],
            why: 'Clean horizontal campaign duplication paired with separate creative angles scaled daily order volume without cannibalizing the winning campaign.',
            honesty: 'Live "Today" snapshot captured mid-day; client brand header inside the screenshot belongs strictly to the account owner (NDA-safe captioning applied).'
        },
        {
            id: 'r-roas-1102',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.18.37_PM_2.jpeg',
            badge: '11.02x ROAS',
            badgeType: 'multi',
            context: 'Multi-Sale Day',
            contextTone: 'green',
            title: 'Retargeting Layer: 5 Purchases @ PKR 303.57',
            summary: 'Active sales retargeting campaign capturing warm visitors at 11.02x ROAS on PKR 1,517.84 daily spend.',
            categories: ['all', 'multi', 'retarget'],
            stats: [
                ['Purchase ROAS', '11.02x'],
                ['Purchases', '5 Website Sales'],
                ['Cost / Purchase', 'PKR 303.57'],
                ['Spend / Freq', 'PKR 1,517.84 • 1.3']
            ],
            why: 'Low frequency (1.3) prevented ad fatigue among warm audiences while objection-focused creatives closed hesitant cart viewers profitably.',
            honesty: 'Single-day retargeting view ("Today" window). Retargeting naturally converts warmer traffic, so it complements cold acquisition rather than replacing it.'
        },
        {
            id: 'r-roas-1089',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.16.12_PM_3.jpeg',
            badge: '10.89x ROAS',
            badgeType: 'multi',
            context: 'Multi-Sale Day',
            contextTone: 'green',
            title: 'Accessories Campaign: 3 Sales @ PKR 110.14 CPP',
            summary: 'High-efficiency e-commerce sales ad turning PKR 330.43 spend into 3 website purchases at 10.89x ROAS.',
            categories: ['all', 'multi'],
            stats: [
                ['Purchase ROAS', '10.89x'],
                ['Purchases', '3 Website Sales'],
                ['Cost / Purchase', 'PKR 110.14'],
                ['Spend / CPM', 'PKR 330.43 • PKR 190']
            ],
            why: 'Sub-PKR 200 CPM paired with clear product presentation and impulse-friendly pricing delivered rapid sub-PKR 115 customer acquisition.',
            honesty: 'Single-day Ads Manager snapshot ("Today" window, PKR 330.43 spent).'
        },
        {
            id: 'r-roas-629',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.16.14_PM.jpeg',
            badge: '6.29x ROAS',
            badgeType: 'multi',
            context: 'Multi-Sale Day',
            contextTone: 'green',
            title: 'Bundle Scaling Offer: 6 Sales @ PKR 190.57 CPP',
            summary: 'Higher-AOV bundle campaign reaching 4,062 shoppers with 6 website purchases on PKR 1,143.44 spend.',
            categories: ['all', 'multi'],
            stats: [
                ['Purchase ROAS', '6.29x'],
                ['Purchases', '6 Website Sales'],
                ['Cost / Purchase', 'PKR 190.57'],
                ['Reach / Spend', '4,062 • PKR 1,143.44']
            ],
            why: 'Bundling increased order value enough to absorb higher CPMs while keeping cost per purchase under PKR 200.',
            honesty: 'Single-day "Today" Ads Manager view on a PKR 1,500 daily budget.'
        },
        {
            id: 'r-roas-911',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.18.37_PM_1.jpeg',
            badge: '9.11x ROAS',
            badgeType: 'multi',
            context: 'Multi-Sale Day',
            contextTone: 'green',
            title: 'Carousel Sales Format: 3 Sales @ PKR 494.78',
            summary: 'Multi-card carousel sales campaign reaching 2,082 people at 9.11x ROAS on PKR 1,484.34 daily spend.',
            categories: ['all', 'multi'],
            stats: [
                ['Purchase ROAS', '9.11x'],
                ['Purchases', '3 Website Sales'],
                ['Cost / Purchase', 'PKR 494.78'],
                ['Spend / Freq', 'PKR 1,484.34 • 1.7']
            ],
            why: 'Carousel storytelling lets shoppers browse multiple variants directly in-feed, lifting purchase intent before clicking out to Shopify.',
            honesty: 'Single-day "Today" Ads Manager snapshot on a PKR 2,000 daily budget.'
        },
        {
            id: 'r-dm-events',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.16.12_PM.jpeg',
            badge: 'Client DM',
            badgeType: 'dm',
            context: 'Unedited Client Chat',
            contextTone: 'gold',
            title: '"Everything Is Good Masha Allah — All Thanks to You"',
            summary: 'Client confirming 2 live events booked from campaigns and approving next-week scaling.',
            categories: ['all', 'dm'],
            stats: [
                ['Format', 'Direct Client DM'],
                ['Outcome', '2 Events Booked'],
                ['Next Step', 'Approved to Scale'],
                ['Authenticity', 'Unedited Message']
            ],
            why: 'Ads only matter when they translate into real bookings and happy founders who confirm the business model works.',
            honesty: 'Real Instagram DM screenshot preserved with privacy in mind — no fabricated testimonials or scripted praise.'
        },
        {
            id: 'r-cpr-003',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.16.12_PM_1.jpeg',
            badge: { usd: '$0.03 CPR', pkr: 'PKR 8.5 CPR' },
            badgeType: 'lowcpr',
            context: 'Multi-Result Test',
            contextTone: 'green',
            title: {
                usd: '63 Conversations Started at $0.0306 Each',
                pkr: '63 Conversations Started at PKR 8.51 Each'
            },
            summary: {
                usd: 'Winning messaging ad creative generating 63 real inbox chats on just $1.93 spent.',
                pkr: 'Winning messaging ad creative generating 63 real inbox chats on just PKR 537 spent.'
            },
            categories: ['all', 'lowcpr'],
            stats: [
                ['Cost / Chat', { usd: '$0.0306', pkr: 'PKR 8.51 (eq.)' }],
                ['Conversations', '63 Started'],
                ['Spend Shown', { usd: '$1.93', pkr: 'PKR 537 (eq.)' }],
                ['Objective', 'Sales / Messaging']
            ],
            why: 'Strong curiosity hook lowered CPM and kept inbox conversation volume extremely cost-efficient.',
            honesty: {
                usd: 'Compact test-spend snapshot ($1.93 spent). Always evaluate chat-to-sale close rate alongside CPR.',
                pkr: 'Original account billed in USD (PKR eq. ~Rs 278/$). Compact test-spend snapshot (PKR 537 spent). Always pair CPR with close rate.'
            }
        },
        {
            id: 'r-menu-3123',
            img: 'images/receipt-menu-3123-roas.jpg',
            badge: '31.23x ROAS',
            badgeType: 'early',
            context: 'Early Intraday',
            contextTone: 'amber',
            title: 'Menu Creative Test: PKR 172.92 Purchase • 31.23x ROAS',
            summary: 'Active food/menu sales ad generating 1 website purchase on PKR 172.92 spend with 167 reach and 1.2 frequency.',
            categories: ['all', 'creative'],
            stats: [
                ['Purchase ROAS', '31.23x (1 sale)'],
                ['Cost / Purchase', 'PKR 172.92'],
                ['Reach / Impr.', '167 • 197 (1.2 freq)'],
                ['Spend Shown', 'PKR 172.92 (early)']
            ],
            why: 'Showing all 12 flavor/menu options visually in the first frame attracted an instant high-AOV website buyer on minimal test spend.',
            honesty: 'EARLY SINGLE-PURCHASE WINDOW (1 sale, PKR 172.92 spent). Shared openly to demonstrate creative conversion speed — never passed off as 30-day blended ROAS.'
        },
        {
            id: 'r-ctr-1111',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.18.36_PM.jpeg',
            badge: '11.11% CTR',
            badgeType: 'early',
            context: 'Early Intraday',
            contextTone: 'amber',
            title: 'AI Video Creative Test: 11.11% CTR • 23.01x ROAS',
            summary: 'Early same-day snapshot from an AI video creative test scoring 11.11% CTR and PKR 11.08 CPC.',
            categories: ['all', 'creative'],
            stats: [
                ['CTR (all)', '11.11%'],
                ['Purchase ROAS', '23.01x (1 sale)'],
                ['Cost / Click', 'PKR 11.08'],
                ['Spend Shown', 'PKR 110.76 (early)']
            ],
            why: 'Testing bold AI-generated video hooks created immediate pattern-interrupt in the feed — driving 9 link clicks from just 90 impressions.',
            honesty: 'EARLY INTRADAY WINDOW (1 purchase, PKR 110.76 spent). Shared openly to prove creative CTR strength — never misrepresented as a 30-day average ROAS.'
        },
        {
            id: 'r-ctr-1773',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.18.36_PM_1.jpeg',
            badge: '17.73% CTR',
            badgeType: 'early',
            context: 'Early Intraday',
            contextTone: 'amber',
            title: 'AI Video #5 Test: 17.73% CTR • PKR 5.92 CPC',
            summary: 'Early same-day creative test pulling 23 link clicks from 141 impressions with 1 fast purchase.',
            categories: ['all', 'creative'],
            stats: [
                ['CTR (all)', '17.73%'],
                ['Cost / Click', 'PKR 5.92'],
                ['Purchase ROAS', '43.57x (1 sale)'],
                ['Spend Shown', 'PKR 147.99 (early)']
            ],
            why: 'High thumb-stop creative hook generated ultra-cheap qualified clicks (PKR 5.92) immediately upon launch.',
            honesty: 'EARLY INTRADAY WINDOW (1 purchase, PKR 147.99 spent). Shown transparently as a creative engagement proof point — real scaling ROAS settles over 7-day volume.'
        },
        {
            id: 'r-retarget-1314',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.18.37_PM.jpeg',
            badge: '13.14x ROAS',
            badgeType: 'early',
            context: 'Early Intraday',
            contextTone: 'amber',
            title: 'Retargeting Snapshot: 5.69% CTR • PKR 7.42 CPC',
            summary: 'Early same-day snapshot from active retargeting producing 18 link clicks and 1 sale on PKR 155.91.',
            categories: ['all', 'retarget', 'creative'],
            stats: [
                ['Purchase ROAS', '13.14x (1 sale)'],
                ['CTR / CPC', '5.69% • PKR 7.42'],
                ['Reach', '352 warm users'],
                ['Spend Shown', 'PKR 155.91 (early)']
            ],
            why: 'Consistent reminder creatives re-engaged recent store visitors at low frequency (1.05) and sub-PKR 8 CPC.',
            honesty: 'EARLY INTRADAY WINDOW (1 purchase, PKR 155.91 spent). Same campaign scaled later in the day to 5 purchases @ 11.02x ROAS (see receipt r-roas-1102).'
        },
        {
            id: 'r-massager-3395',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.16.13_PM_2.jpeg',
            badge: '33.95x ROAS',
            badgeType: 'early',
            context: 'Early Intraday',
            contextTone: 'amber',
            title: 'Problem-Solution Product: PKR 73.61 First Sale',
            summary: 'Early same-day test capturing 1 purchase on PKR 73.61 spent with 2.63% CTR on a PKR 2,500 daily budget.',
            categories: ['all', 'creative'],
            stats: [
                ['Purchase ROAS', '33.95x (1 sale)'],
                ['Cost / Purchase', 'PKR 73.61'],
                ['CTR / CPC', '2.63% • PKR 14.72'],
                ['Spend Shown', 'PKR 73.61 (early)']
            ],
            why: 'Demonstrating visible pain-point relief in the opening frame attracted instant buyer intent early in the day.',
            honesty: 'EARLY INTRADAY WINDOW (1 purchase, PKR 73.61 spent). Transparently labeled so buyers never confuse early ROAS spikes with full-month blended ROAS.'
        },
        {
            id: 'r-early-225',
            img: 'images/WhatsApp_Image_2026-10-22_at_9.16.13_PM.jpeg',
            badge: 'Early Spike',
            badgeType: 'early',
            context: 'Early Intraday',
            contextTone: 'amber',
            title: 'First-Impression Purchase (Shown Honestly With Context)',
            summary: 'Single early-morning purchase recorded at PKR 7.15 spend — the exact same campaign later hit 8 sales @ 12.67x ROAS.',
            categories: ['all', 'creative'],
            stats: [
                ['Purchase ROAS', '225.87x (1 sale)'],
                ['Spend Shown', 'PKR 7.15 (early)'],
                ['Later Same Day', '8 sales @ 12.67x ROAS'],
                ['Context', 'Extreme Early Sample']
            ],
            why: 'Some marketers crop spend and brag about "225x ROAS". We refuse to. This was a lucky early impression on a winner that later settled cleanly at 8 sales & 12.67x ROAS.',
            honesty: 'RADICAL TRANSPARENCY: PKR 7.15 spend / 1 purchase is NOT a scalable ROAS — it is published solely to contrast hype screenshots with our real multi-sale proof.'
        }
    ];

    const TURNAROUND_CASES = [
        {
            id: 'chat-cpr',
            tab: 'Same-Account CPR',
            label: { usd: 'Real Account • $1,623.09 Spend', pkr: 'Real Account • PKR 451,219 Spend (eq.)' },
            beforeTitle: 'Previous Setup (Same Account)',
            beforeStat: { usd: '$9.91', pkr: 'PKR 2,755' },
            beforeSub: {
                usd: 'Cost per Messaging Conversation • $733.48 spent (74 chats)',
                pkr: 'Cost per Messaging Conversation • PKR 203.9K spent (74 chats)'
            },
            beforeBullets: [
                'Weak generic offer & high-friction ad angle',
                { usd: 'Poor auction efficiency inside $1.6K+ account', pkr: 'Poor auction efficiency inside PKR 450K+ account' },
                'Paying nearly 50× more per started conversation'
            ],
            afterTitle: "Affan's Engineered Campaign",
            afterStat: { usd: '$0.20', pkr: 'PKR 56' },
            afterSub: {
                usd: 'Cost per Messaging Conversation • $4.44 test (22 chats)',
                pkr: 'Cost per Messaging Conversation • PKR 1,234 test (22 chats)'
            },
            afterBullets: [
                'Direct-response messaging hook tailored for clicks',
                'Cleaner campaign delivery inside the exact same account',
                { usd: '98% lower cost per conversation (-$9.71 saved/chat)', pkr: '98% lower cost per conversation (-PKR 2,699 saved/chat)' }
            ],
            delta: '-98% Cost',
            receiptId: 'r-49x-drop'
        },
        {
            id: 'ecom-roas',
            tab: 'Fashion E-Com',
            label: { usd: 'Case Study • USA & UAE (45 Days)', pkr: 'Case Study • E-Commerce Scale (45 Days)' },
            beforeTitle: 'Before Affan Runs Ads',
            beforeStat: '1.5x',
            beforeSub: {
                usd: 'ROAS • $32.00 CPA • 180 monthly purchases',
                pkr: 'ROAS • Rs 2,500 CPA • 180 monthly purchases'
            },
            beforeBullets: [
                'Heavy ad fatigue & overlapping narrow interest sets',
                'Unstructured funnel with weak thumb-stop hooks (1.1% CTR)',
                'Scaling past modest spend caused instant profit drain'
            ],
            afterTitle: 'After 45-Day Rebuild',
            afterStat: '5.2x',
            afterSub: {
                usd: 'ROAS • $8.50 CPA • 1,200+ monthly purchases ($145K rev)',
                pkr: 'ROAS • Rs 750 CPA • 1,200+ monthly purchases (Rs 1.2M rev)'
            },
            afterBullets: [
                'Consolidated Advantage+ Shopping (ASC+) + broad signals',
                'Weekly vertical hook sprints lifted CTR to 3.8%',
                '6.6× higher monthly conversion volume profitably'
            ],
            delta: '+247% ROAS',
            receiptId: 'r-roas-1267'
        },
        {
            id: 'saas-cpl',
            tab: 'SaaS Trial Funnel',
            label: 'Case Study • B2B Web App',
            beforeTitle: 'Before Funnel Rebuild',
            beforeStat: { usd: '$3.50', pkr: 'Rs 950' },
            beforeSub: 'Cost Per Trial Signup • 0.95% CTR • 4.2% trial→paid',
            beforeBullets: [
                'High bidding costs competing against global SaaS giants',
                'Low-intent clicks flooding trial signups without converting',
                'Weak 1.8 : 1 LTV:CAC limiting growth budget'
            ],
            afterTitle: 'After Pre-Qual Funnel',
            afterStat: { usd: '$0.15', pkr: 'Rs 40' },
            afterSub: 'Cost Per Trial Signup • 4.5% CTR • 12.8% paid',
            afterBullets: [
                'Workflow-first video hooks targeting real user pain',
                'Micro pre-qualification step eliminated passive clickers',
                'Watch-time retargeting drove 6 : 1 LTV:CAC'
            ],
            delta: '-95.7% CPL',
            receiptId: 'r-853-chats'
        }
    ];

    function getCmdItems() {
        const pk = isPK();
        return [
            { group: 'Instant Proof', icon: '🏆', title: 'Open 853 Chats @ PKR 16.95 (Long-Term Proof)', sub: 'PKR 14,461.77 spent • Meta AI "Scale" insight', action: () => openProofLightbox('r-853-chats') },
            { group: 'Instant Proof', icon: '🧾', title: pk ? 'Open PKR 5.6 CPR Raw Receipt' : 'Open $0.02 CPR Raw Receipt', sub: pk ? '52 + 11 messaging conversations (PKR 373 spent eq.)' : '52 + 11 messaging conversations ($1.34 spent)', action: () => openProofLightbox('r-cpr-002') },
            { group: 'Instant Proof', icon: '⚡', title: 'Open 49.5× Cheaper Same-Account Proof', sub: pk ? 'PKR 2,755 → PKR 56 per chat (PKR 451K spend eq.)' : '$9.91 → $0.20 per conversation ($1,623 spend)', action: () => openProofLightbox('r-49x-drop') },
            { group: 'Instant Proof', icon: '📈', title: 'Open 12.67x Multi-Sale Day (8 Purchases)', sub: 'PKR 187.22 CPP • 4.34% CTR', action: () => openProofLightbox('r-roas-1267') },
            { group: 'Instant Proof', icon: '🎯', title: 'Open 14.03x Broad Ad Set Proof', sub: '4 purchases @ PKR 253.49 CPP', action: () => openProofLightbox('r-roas-1403') },
            { group: 'Instant Proof', icon: '🍽️', title: 'Open 31.23x Menu Creative Test', sub: 'Early sample • PKR 172.92 spend', action: () => openProofLightbox('r-menu-3123') },
            { group: 'Instant Proof', icon: '🔥', title: 'Open 11.11% CTR AI Video Proof', sub: 'Early intraday creative engagement test', action: () => openProofLightbox('r-ctr-1111') },
            { group: 'Instant Proof', icon: '💬', title: 'Open Unedited Client DM Receipt', sub: '"Everything is good Masha Allah"', action: () => openProofLightbox('r-dm-events') },
            { group: 'Core Tools & Pages', icon: '🏛️', title: 'Forensic Proof Vault (All 18 Receipts + 3 Voice Notes)', sub: 'testimonials.html', href: 'testimonials.html' },
            { group: 'Core Tools & Pages', icon: '🩺', title: 'Free 2-Min Meta Ads Audit & PDF Report', sub: 'audit.html', href: 'audit.html' },
            { group: 'Core Tools & Pages', icon: '🧮', title: '15-Input Real-Profit & COD ROAS Simulator', sub: 'simulator.html', href: 'simulator.html' },
            { group: 'Core Tools & Pages', icon: '📊', title: pk ? 'Case Studies (5.2x, 12.4x, Rs 40 SaaS)' : 'Case Studies (5.2x, 12.4x, $0.15 SaaS)', sub: 'case-studies.html', href: 'case-studies.html' },
            { group: 'Core Tools & Pages', icon: '💼', title: 'Services & Packages', sub: 'services.html', href: 'services.html' },
            { group: 'Core Tools & Pages', icon: '📍', title: 'Meta Ads Expert in Karachi', sub: 'meta-ads-expert-karachi.html', href: 'meta-ads-expert-karachi.html' },
            { group: 'Core Tools & Pages', icon: '🎬', title: 'Portfolio & Reels', sub: 'portfolio.html', href: 'portfolio.html' },
            { group: 'Core Tools & Pages', icon: '🎓', title: 'Mentorship Program', sub: 'mentorship.html', href: 'mentorship.html' },
            { group: 'Core Tools & Pages', icon: '👤', title: 'About Muhammad Affan Khan', sub: 'about.html', href: 'about.html' },
            { group: 'Core Tools & Pages', icon: '📚', title: 'All 24 Performance Marketing Guides', sub: 'blog.html', href: 'blog.html' },
            { group: 'Core Tools & Pages', icon: '📅', title: 'Contact / Book Discovery Call', sub: 'contact.html', href: 'contact.html' },
            { group: 'Direct Action', icon: '💚', title: 'Chat on WhatsApp (03302617263)', sub: 'Fastest reply — discuss your ad account', href: 'https://wa.me/923302617263?text=Hi%20Affan!%20I%20checked%20your%20Proof%20Vault%20on%20affanrunsads.work%20and%20want%20to%20discuss%20Meta%20Ads.', external: true },
            { group: 'Top Guides', icon: '📘', title: 'COD Return Rates Playbook (Pakistan)', sub: 'blog-cod-return-rates-pakistan.html', href: 'blog-cod-return-rates-pakistan.html' },
            { group: 'Top Guides', icon: '🔧', title: 'Disabled / Restricted Ad Account Recovery', sub: 'blog-facebook-ad-account-disabled-restricted-pakistan.html', href: 'blog-facebook-ad-account-disabled-restricted-pakistan.html' },
            { group: 'Top Guides', icon: '📡', title: 'Fix Low EMQ in Meta Pixel & CAPI', sub: 'blog-how-to-fix-event-match-quality-capi.html', href: 'blog-how-to-fix-event-match-quality-capi.html' },
            { group: 'Top Guides', icon: '💰', title: 'Meta Ads Cost & Pricing in Pakistan', sub: 'blog-facebook-ads-cost-pricing-pakistan.html', href: 'blog-facebook-ads-cost-pricing-pakistan.html' },
            { group: 'Top Guides', icon: '📉', title: 'Why Your Meta Ads ROAS Suddenly Dropped', sub: 'blog-why-meta-roas-dropped-troubleshooting.html', href: 'blog-why-meta-roas-dropped-troubleshooting.html' },
            { group: 'Top Guides', icon: '🛍️', title: 'Meta Ads for Shopify & Clothing Brands PK', sub: 'blog-meta-ads-shopify-clothing-brands-pakistan.html', href: 'blog-meta-ads-shopify-clothing-brands-pakistan.html' },
            { group: 'Top Guides', icon: '📲', title: 'WhatsApp Lead Ads for Karachi Local Niches', sub: 'blog-whatsapp-lead-ads-real-estate-clinics-karachi.html', href: 'blog-whatsapp-lead-ads-real-estate-clinics-karachi.html' }
        ];
    }

    let activeReceiptIdx = 0;
    let activeVaultFilter = 'all';
    let savedScrollY = 0;
    let isScrollLocked = false;

    function esc(s) {
        return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    function fmtTime(sec) {
        if (!isFinite(sec) || sec < 0) return '0:00';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return m + ':' + String(s).padStart(2, '0');
    }

    // Bulletproof mobile + desktop background scroll lock for open dialogs
    function lockPageScroll() {
        if (isScrollLocked) return;
        savedScrollY = window.scrollY || window.pageYOffset || 0;
        isScrollLocked = true;
        document.documentElement.classList.add('modal-scroll-lock');
        document.body.classList.add('modal-scroll-lock');
        document.body.style.top = '-' + savedScrollY + 'px';
    }

    function unlockPageScrollIfClear() {
        const anyOpen = document.querySelector('dialog.proof-dialog[open], dialog.cmd-dialog[open]');
        if (anyOpen || !isScrollLocked) return;
        isScrollLocked = false;
        document.documentElement.classList.remove('modal-scroll-lock');
        document.body.classList.remove('modal-scroll-lock');
        document.body.style.top = '';
        window.scrollTo({ top: savedScrollY, behavior: 'instant' });
    }

    // ------------------------------------------------------------------
    // 1. NATIVE <dialog> FORENSIC PROOF LIGHTBOX (Body-locked + Mobile Sheet)
    // ------------------------------------------------------------------
    function ensureLightbox() {
        let dlg = document.getElementById('proofLightbox');
        if (dlg) return dlg;
        dlg = document.createElement('dialog');
        dlg.id = 'proofLightbox';
        dlg.className = 'proof-dialog';
        dlg.setAttribute('aria-label', 'Forensic Ad Account Proof Viewer');
        dlg.innerHTML = `
            <div class="proof-dialog-card" id="proofDlgCard">
                <div class="proof-dialog-topbar">
                    <span class="proof-top-counter" id="proofDlgTopCounter">1 / ${RECEIPTS.length}</span>
                    <span class="proof-top-hint">Scroll down for breakdown ↓</span>
                    <button type="button" class="proof-top-close" id="proofDlgTopClose" aria-label="Close proof viewer">✕</button>
                </div>
                <button type="button" class="proof-dialog-close" id="proofDlgClose" aria-label="Close proof viewer">✕</button>
                <div class="proof-dialog-media">
                    <img id="proofDlgImg" src="" alt="Verified Meta Ads campaign screenshot" loading="eager" decoding="sync">
                    <div class="proof-dialog-nav">
                        <button type="button" class="proof-nav-btn" id="proofDlgPrev" aria-label="Previous receipt">← Prev</button>
                        <span id="proofDlgCounter">1 / ${RECEIPTS.length}</span>
                        <button type="button" class="proof-nav-btn" id="proofDlgNext" aria-label="Next receipt">Next →</button>
                    </div>
                </div>
                <div class="proof-dialog-info">
                    <span class="proof-ctx-badge" id="proofDlgCtx"></span>
                    <h3 id="proofDlgTitle"></h3>
                    <p class="proof-dlg-summary" id="proofDlgSummary"></p>
                    <div class="proof-dlg-stats" id="proofDlgStats"></div>
                    <div class="proof-dlg-block">
                        <strong>Why It Worked</strong>
                        <p id="proofDlgWhy"></p>
                    </div>
                    <div class="proof-dlg-honesty" id="proofDlgHonesty"></div>
                    <div class="proof-dlg-actions">
                        <a id="proofDlgWa" href="https://wa.me/923302617263" target="_blank" rel="noopener" class="btn btn-whatsapp">Ask Affan to Build This for Me</a>
                        <a href="audit.html" class="btn btn-primary">Free 2-Min Audit →</a>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(dlg);

        dlg.addEventListener('click', (e) => {
            if (e.target === dlg) dlg.close();
        });
        dlg.addEventListener('close', unlockPageScrollIfClear);
        dlg.addEventListener('cancel', () => setTimeout(unlockPageScrollIfClear, 0));
        dlg.querySelector('#proofDlgClose').addEventListener('click', () => dlg.close());
        dlg.querySelector('#proofDlgTopClose').addEventListener('click', () => dlg.close());
        dlg.querySelector('#proofDlgPrev').addEventListener('click', () => stepReceipt(-1));
        dlg.querySelector('#proofDlgNext').addEventListener('click', () => stepReceipt(1));
        document.addEventListener('keydown', (e) => {
            if (!dlg.open) return;
            if (e.key === 'Escape') { e.preventDefault(); dlg.close(); }
            if (e.key === 'ArrowRight') stepReceipt(1);
            if (e.key === 'ArrowLeft') stepReceipt(-1);
        });
        return dlg;
    }

    function renderReceiptInDialog(idx) {
        const r = RECEIPTS[idx];
        if (!r) return;
        const dlg = ensureLightbox();
        const title = pickCur(r.title);
        const badge = pickCur(r.badge);
        const summary = pickCur(r.summary);
        const honesty = pickCur(r.honesty);
        const counterTxt = (idx + 1) + ' / ' + RECEIPTS.length;

        const img = dlg.querySelector('#proofDlgImg');
        img.src = r.img;
        img.alt = title + ' — Affan Runs Ads verified screenshot';
        const ctx = dlg.querySelector('#proofDlgCtx');
        ctx.textContent = r.context + ' • ' + badge;
        ctx.className = 'proof-ctx-badge tone-' + r.contextTone;
        dlg.querySelector('#proofDlgTitle').textContent = title;
        dlg.querySelector('#proofDlgSummary').textContent = summary;
        dlg.querySelector('#proofDlgCounter').textContent = counterTxt;
        dlg.querySelector('#proofDlgTopCounter').textContent = counterTxt + ' • ' + badge;
        dlg.querySelector('#proofDlgStats').innerHTML = r.stats.map(s => `
            <div class="proof-stat-cell"><span>${esc(pickCur(s[0]))}</span><strong>${esc(pickCur(s[1]))}</strong></div>
        `).join('');
        dlg.querySelector('#proofDlgWhy').textContent = r.why;
        dlg.querySelector('#proofDlgHonesty').innerHTML = '<strong>Transparency Note:</strong> ' + esc(honesty);
        const waText = `Hi Affan! I just inspected your receipt "${title}" (${badge}) on affanrunsads.work. Can you run a strategy like this for my brand?`;
        dlg.querySelector('#proofDlgWa').href = 'https://wa.me/923302617263?text=' + encodeURIComponent(waText);

        // Reset inner mobile scroll to top when switching receipts
        const card = dlg.querySelector('#proofDlgCard');
        if (card) card.scrollTop = 0;
        const info = dlg.querySelector('.proof-dialog-info');
        if (info) info.scrollTop = 0;
    }

    function openProofLightbox(receiptId) {
        const idx = RECEIPTS.findIndex(r => r.id === receiptId);
        activeReceiptIdx = idx >= 0 ? idx : 0;
        const dlg = ensureLightbox();
        renderReceiptInDialog(activeReceiptIdx);
        lockPageScroll();
        if (typeof dlg.showModal === 'function') {
            if (!dlg.open) dlg.showModal();
        } else {
            dlg.setAttribute('open', '');
        }
    }

    function stepReceipt(delta) {
        activeReceiptIdx = (activeReceiptIdx + delta + RECEIPTS.length) % RECEIPTS.length;
        renderReceiptInDialog(activeReceiptIdx);
    }

    window.openProofLightbox = openProofLightbox;

    // Delegate click on any [data-receipt] trigger across the entire page
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-receipt]');
        if (!trigger) return;
        const id = trigger.dataset.receipt;
        if (!id) return;
        e.preventDefault();
        openProofLightbox(id);
    });

    // ------------------------------------------------------------------
    // 2. FORENSIC PROOF VAULT GRID (Homepage preview + Testimonials full)
    // ------------------------------------------------------------------
    function buildReceiptCardHtml(r) {
        const toneLbl = r.contextTone === 'green' ? '✓ ' : (r.contextTone === 'amber' ? '◐ ' : '★ ');
        const title = pickCur(r.title);
        const badge = pickCur(r.badge);
        const summary = pickCur(r.summary);
        return `
        <article class="receipt-card" data-receipt-cat="${r.categories.join(' ')}" data-receipt="${r.id}" tabindex="0" role="button" aria-label="Inspect receipt: ${esc(title)}">
            <div class="receipt-card-top">
                <span class="proof-ctx-badge tone-${r.contextTone}">${toneLbl}${esc(r.context)}</span>
                <span class="receipt-kpi-chip">${esc(badge)}</span>
            </div>
            <div class="receipt-img-wrap">
                <img src="${r.img}" alt="${esc(title)} — Affan Runs Ads verified screenshot" loading="lazy" decoding="async">
                <div class="receipt-zoom-hint">🔍 Inspect Full Breakdown</div>
            </div>
            <div class="receipt-card-body">
                <h3>${esc(title)}</h3>
                <p>${esc(summary)}</p>
                <div class="receipt-mini-metrics">
                    <span><strong>${esc(pickCur(r.stats[0][1]))}</strong> ${esc(pickCur(r.stats[0][0]))}</span>
                    <span><strong>${esc(pickCur(r.stats[1][1]))}</strong> ${esc(pickCur(r.stats[1][0]))}</span>
                </div>
            </div>
        </article>`;
    }

    function applyVaultFilter(cat) {
        activeVaultFilter = cat;
        const fullGrid = document.getElementById('proofVaultGrid');
        if (!fullGrid) return;
        const countEl = document.getElementById('proofVaultCount');
        let shown = 0;
        fullGrid.querySelectorAll('.receipt-card').forEach(card => {
            const match = cat === 'all' || (card.dataset.receiptCat || '').split(' ').includes(cat);
            card.style.display = match ? '' : 'none';
            if (match) shown++;
        });
        if (countEl) countEl.textContent = `Showing ${shown} of ${RECEIPTS.length} real receipts`;
    }

    function renderProofGrids() {
        const fullGrid = document.getElementById('proofVaultGrid');
        if (fullGrid) {
            fullGrid.innerHTML = RECEIPTS.map(buildReceiptCardHtml).join('');
            applyVaultFilter(activeVaultFilter);
        }

        const previewGrid = document.getElementById('homeProofPreviewGrid');
        if (previewGrid) {
            const picks = ['r-853-chats', 'r-49x-drop', 'r-cpr-002', 'r-roas-1267', 'r-11-sales', 'r-roas-1403'];
            previewGrid.innerHTML = picks.map(id => RECEIPTS.find(r => r.id === id)).filter(Boolean).map(buildReceiptCardHtml).join('');
        }
    }

    function initProofVaultGrid() {
        renderProofGrids();
        const filterBtns = document.querySelectorAll('[data-proof-filter]');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                applyVaultFilter(btn.dataset.proofFilter);
            });
        });

        document.addEventListener('keydown', (e) => {
            if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('receipt-card')) {
                e.preventDefault();
                openProofLightbox(e.target.dataset.receipt);
            }
        });
    }

    // ------------------------------------------------------------------
    // 3. WHATSAPP-STYLE CUSTOM AUDIO WAVEFORM PLAYERS
    // ------------------------------------------------------------------
    const WAVE_PATTERNS = [
        [28, 46, 72, 58, 92, 65, 38, 84, 96, 52, 74, 42, 66, 90, 56, 34, 78, 95, 62, 48, 80, 70, 36, 86, 60, 44, 76, 88, 50, 32, 68, 54, 40, 62, 30, 22],
        [22, 36, 62, 84, 48, 70, 96, 54, 40, 78, 64, 88, 44, 30, 72, 92, 58, 38, 82, 68, 94, 52, 34, 76, 60, 86, 46, 32, 66, 80, 42, 56, 74, 48, 28, 20],
        [34, 62, 44, 88, 72, 50, 94, 66, 38, 82, 90, 48, 76, 58, 30, 86, 68, 96, 42, 64, 78, 54, 92, 36, 70, 84, 46, 60, 88, 52, 40, 74, 56, 32, 48, 26]
    ];
    let activeAudio = null;

    function initVoicePlayers() {
        document.querySelectorAll('.voice-player[data-src]').forEach((el, pIdx) => {
            const src = el.dataset.src;
            const title = el.dataset.title || `Client Voice Review #${pIdx + 1}`;
            const sub = el.dataset.sub || 'Unedited WhatsApp audio review';
            const quote = el.dataset.quote || '';
            const badgeLbl = el.dataset.badge || '🎙 Verified Audio';
            const fallbackDur = parseFloat(el.dataset.duration || '0');
            const barsData = WAVE_PATTERNS[pIdx % WAVE_PATTERNS.length];

            const audio = new Audio(src);
            audio.preload = 'metadata';

            el.innerHTML = `
                <div class="vp-top">
                    <span class="vp-badge">${esc(badgeLbl)}</span>
                    <span class="vp-time"><span class="vp-cur">0:00</span> / <span class="vp-dur">${fmtTime(fallbackDur)}</span></span>
                </div>
                <div class="vp-title">${esc(title)}</div>
                <div class="vp-sub">${esc(sub)}</div>
                ${quote ? `<blockquote class="vp-quote">${esc(quote)}</blockquote>` : ''}
                <div class="vp-controls">
                    <button type="button" class="vp-play" aria-label="Play ${esc(title)}">▶</button>
                    <div class="vp-wave" role="slider" tabindex="0" aria-label="Audio progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                        ${barsData.map((h, i) => `<span class="vp-bar" data-idx="${i}" style="height:${h}%;"></span>`).join('')}
                    </div>
                    <button type="button" class="vp-speed" aria-label="Playback speed">1x</button>
                </div>
            `;

            const playBtn = el.querySelector('.vp-play');
            const wave = el.querySelector('.vp-wave');
            const bars = Array.from(el.querySelectorAll('.vp-bar'));
            const curEl = el.querySelector('.vp-cur');
            const durEl = el.querySelector('.vp-dur');
            const speedBtn = el.querySelector('.vp-speed');
            const speeds = [1, 1.5, 2];
            let sIdx = 0;

            const updateBars = () => {
                const dur = audio.duration || fallbackDur || 1;
                const pct = Math.min(Math.max(audio.currentTime / dur, 0), 1);
                const filledCount = Math.round(pct * bars.length);
                bars.forEach((b, i) => b.classList.toggle('is-played', i < filledCount));
                curEl.textContent = fmtTime(audio.currentTime);
                if (isFinite(audio.duration) && audio.duration > 0) {
                    durEl.textContent = fmtTime(audio.duration);
                }
                wave.setAttribute('aria-valuenow', String(Math.round(pct * 100)));
            };

            audio.addEventListener('loadedmetadata', updateBars);
            audio.addEventListener('timeupdate', updateBars);
            audio.addEventListener('ended', () => {
                el.classList.remove('is-playing');
                playBtn.textContent = '▶';
                bars.forEach(b => b.classList.remove('is-played'));
                curEl.textContent = '0:00';
            });

            playBtn.addEventListener('click', () => {
                if (audio.paused) {
                    if (activeAudio && activeAudio !== audio) {
                        activeAudio.pause();
                    }
                    activeAudio = audio;
                    audio.play().catch(() => {});
                } else {
                    audio.pause();
                }
            });
            audio.addEventListener('play', () => {
                el.classList.add('is-playing');
                playBtn.textContent = '❚❚';
            });
            audio.addEventListener('pause', () => {
                el.classList.remove('is-playing');
                playBtn.textContent = '▶';
            });

            wave.addEventListener('click', (e) => {
                const rect = wave.getBoundingClientRect();
                const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
                const dur = audio.duration || fallbackDur;
                if (dur > 0) {
                    audio.currentTime = ratio * dur;
                    updateBars();
                }
            });
            wave.addEventListener('keydown', (e) => {
                const dur = audio.duration || fallbackDur;
                if (!dur) return;
                if (e.key === 'ArrowRight') { audio.currentTime = Math.min(dur, audio.currentTime + 3); updateBars(); }
                if (e.key === 'ArrowLeft') { audio.currentTime = Math.max(0, audio.currentTime - 3); updateBars(); }
            });

            speedBtn.addEventListener('click', () => {
                sIdx = (sIdx + 1) % speeds.length;
                audio.playbackRate = speeds[sIdx];
                speedBtn.textContent = speeds[sIdx] + 'x';
            });
        });

        // Hero mini voice-review shortcut pill scrolls to the featured raw player
        const miniVoice = document.getElementById('heroMiniVoiceBtn');
        if (miniVoice) {
            miniVoice.addEventListener('click', () => {
                const targetPlayer = document.querySelector('.voice-player.is-raw-featured') || document.querySelector('.voice-player');
                if (targetPlayer) {
                    targetPlayer.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    setTimeout(() => {
                        const pb = targetPlayer.querySelector('.vp-play');
                        if (pb && !targetPlayer.classList.contains('is-playing')) pb.click();
                    }, 480);
                } else {
                    window.location.href = 'testimonials.html#voice-reviews';
                }
            });
        }
    }

    // ------------------------------------------------------------------
    // 4. INTERACTIVE "BEFORE VS. AFFAN" TURNAROUND COMPARISON SLIDER
    // ------------------------------------------------------------------
    let turnaroundRenderFn = null;

    function initTurnaroundLab() {
        const host = document.getElementById('turnaroundLab');
        if (!host) return;
        let current = 0;
        let split = 50;

        const render = () => {
            const c = TURNAROUND_CASES[current];
            host.innerHTML = `
                <div class="tl-tabs" role="tablist" aria-label="Before and after turnaround scenarios">
                    ${TURNAROUND_CASES.map((t, i) => `
                        <button type="button" class="tl-tab ${i === current ? 'active' : ''}" role="tab" aria-selected="${i === current}" data-tl-idx="${i}">${esc(t.tab)}</button>
                    `).join('')}
                </div>
                <div class="tl-stage" id="tlStage" style="--split:${split}%;">
                    <div class="tl-side tl-after">
                        <span class="tl-pill tl-pill-good">✓ ${esc(c.afterTitle)}</span>
                        <div class="tl-big tl-good">${esc(pickCur(c.afterStat))}</div>
                        <div class="tl-sub">${esc(pickCur(c.afterSub))}</div>
                        <ul>${c.afterBullets.map(b => `<li>${esc(pickCur(b))}</li>`).join('')}</ul>
                    </div>
                    <div class="tl-side tl-before" id="tlBeforeClip">
                        <span class="tl-pill tl-pill-bad">✕ ${esc(c.beforeTitle)}</span>
                        <div class="tl-big tl-bad">${esc(pickCur(c.beforeStat))}</div>
                        <div class="tl-sub">${esc(pickCur(c.beforeSub))}</div>
                        <ul>${c.beforeBullets.map(b => `<li>${esc(pickCur(b))}</li>`).join('')}</ul>
                    </div>
                    <div class="tl-handle" aria-hidden="true"><span>⇄</span></div>
                    <input type="range" id="tlRange" class="tl-range" min="15" max="85" value="${split}" aria-label="Drag to compare before and after Affan Runs Ads">
                </div>
                <div class="tl-footer">
                    <span class="tl-meta">${esc(pickCur(c.label))}</span>
                    <span class="tl-delta">${esc(c.delta)}</span>
                    <button type="button" class="btn btn-primary" data-receipt="${c.receiptId}" style="width:auto;padding:0.6rem 1.15rem;font-size:0.84rem;">🔍 Inspect Raw Screenshot</button>
                </div>
            `;

            host.querySelectorAll('[data-tl-idx]').forEach(btn => {
                btn.addEventListener('click', () => {
                    current = Number(btn.dataset.tlIdx);
                    split = 50;
                    render();
                });
            });

            const range = host.querySelector('#tlRange');
            const stage = host.querySelector('#tlStage');
            range.addEventListener('input', () => {
                split = Number(range.value);
                stage.style.setProperty('--split', split + '%');
            });
        };

        turnaroundRenderFn = render;
        render();
    }

    // ------------------------------------------------------------------
    // 5. SITE-WIDE CTRL+K / ⌘+K COMMAND PALETTE
    // ------------------------------------------------------------------
    function initCommandPalette() {
        const navRight = document.querySelector('nav#navbar .nav-right');
        if (navRight && !document.getElementById('cmdPaletteTrigger')) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'cmdPaletteTrigger';
            btn.className = 'cmd-trigger-btn';
            btn.setAttribute('aria-label', 'Open quick proof and site search (Ctrl+K)');
            btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg><span class="cmd-kbd">⌘K</span>`;
            const themeBtn = navRight.querySelector('.theme-toggle-btn');
            if (themeBtn) navRight.insertBefore(btn, themeBtn);
            else navRight.appendChild(btn);
            btn.addEventListener('click', openCmd);
        }

        let dlg = document.getElementById('proofCmdPalette');
        if (!dlg) {
            dlg = document.createElement('dialog');
            dlg.id = 'proofCmdPalette';
            dlg.className = 'cmd-dialog';
            dlg.setAttribute('aria-label', 'Quick search receipts, tools, and guides');
            dlg.innerHTML = `
                <div class="cmd-box">
                    <div class="cmd-head">
                        <input type="search" id="cmdInput" placeholder="Search proof, 853 chats, PKR, COD, Karachi, audit..." autocomplete="off">
                        <button type="button" id="cmdCloseBtn" aria-label="Close search">ESC</button>
                    </div>
                    <div class="cmd-list" id="cmdList"></div>
                </div>
            `;
            document.body.appendChild(dlg);
            dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
            dlg.addEventListener('close', unlockPageScrollIfClear);
            dlg.addEventListener('cancel', () => setTimeout(unlockPageScrollIfClear, 0));
            dlg.querySelector('#cmdCloseBtn').addEventListener('click', () => dlg.close());
            dlg.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    e.stopPropagation();
                    dlg.close();
                }
            });
        }

        const input = dlg.querySelector('#cmdInput');
        const list = dlg.querySelector('#cmdList');

        const renderList = (q) => {
            const term = (q || '').trim().toLowerCase();
            const items = getCmdItems();
            const filtered = items.filter(it => !term || (it.title + ' ' + it.sub + ' ' + it.group).toLowerCase().includes(term));
            if (filtered.length === 0) {
                list.innerHTML = `<div class="cmd-empty">No matches found — try "853", "PKR", "ROAS", "COD", or "Audit".</div>`;
                return;
            }
            let lastGroup = '';
            list.innerHTML = filtered.map((it, i) => {
                const hdr = it.group !== lastGroup ? `<div class="cmd-group">${esc(it.group)}</div>` : '';
                lastGroup = it.group;
                return `${hdr}<button type="button" class="cmd-item" data-cmd-i="${i}"><span class="cmd-ico">${it.icon}</span><span class="cmd-txt"><strong>${esc(it.title)}</strong><small>${esc(it.sub)}</small></span><span class="cmd-go">↵</span></button>`;
            }).join('');
            list.querySelectorAll('.cmd-item').forEach(btn => {
                btn.addEventListener('click', () => {
                    const item = filtered[Number(btn.dataset.cmdI)];
                    dlg.close();
                    if (item.action) item.action();
                    else if (item.external) window.open(item.href, '_blank', 'noopener,noreferrer');
                    else if (item.href) window.location.href = item.href;
                });
            });
        };

        input.addEventListener('input', () => renderList(input.value));
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                dlg.close();
            }
        });

        function openCmd() {
            input.value = '';
            renderList('');
            lockPageScroll();
            if (typeof dlg.showModal === 'function') {
                if (!dlg.open) dlg.showModal();
            } else {
                dlg.setAttribute('open', '');
            }
            setTimeout(() => input.focus(), 20);
        }

        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (dlg.open) dlg.close();
                else openCmd();
            }
        });
    }

    // Re-render ALL dynamic proof views live when user toggles PKR <-> USD
    window.addEventListener('affan:countrychange', () => {
        renderProofGrids();
        if (turnaroundRenderFn) turnaroundRenderFn();
        const dlg = document.getElementById('proofLightbox');
        if (dlg && dlg.open) {
            renderReceiptInDialog(activeReceiptIdx);
        }
    });

    // Boot cleanly once DOM is ready
    const boot = () => {
        initProofVaultGrid();
        initVoicePlayers();
        initTurnaroundLab();
        initCommandPalette();
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
