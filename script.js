(function () {
    'use strict';

    /* ════════════════════════════════════════════════
       CONFIG — edit your stuff here
    ════════════════════════════════════════════════ */
    const DISCORD_ID = '303188562168250369';
    /* Put the AirFlex bot invite link here (the "Add bot" button) */
    const AIRFLEX_INVITE = 'https://airflex.fun/';

    /* Works: badge = live | ended | sold | removed. link is optional. */
    const WORKS = [
        { title: 'xZenith AI Programmer', kind: 'AI Tool', badge: 'down', label: 'Go Down 11/15', icon: 'fas fa-robot', featured: true,
          desc: 'An AI that connects to Roblox Studio projects to help with Lua coding, powered by the GPT 6 Luna model. It has made 894 people happy in total. Shutting down on 11/15.',
          tags: ['Luau', 'React', 'JSON'], link: { url: 'https://www.xzenith.net/', text: 'Visit', icon: 'fas fa-arrow-up-right-from-square' } },
        { title: 'AirFlex', kind: 'Discord Bot', badge: 'live', label: 'Live', icon: 'fas fa-star',
          desc: 'Rates your Discord profile: username (2c / 4c / OG), badges and avatar, with a live preview and a final score from 0 to 10.',
          tags: ['JavaScript', 'Node.js', 'discord.js', 'Canvas'], link: { url: 'https://www.airflex.fun/', text: 'Visit', icon: 'fas fa-arrow-up-right-from-square' } },
        { title: 'AirProtect', kind: 'Discord Bot', badge: 'private', label: 'No Public', icon: 'fas fa-shield-halved',
          desc: 'An all-in-one bot built to protect one specific server, 0km: anti-raid, welcome messages, boosts, commands, tickets and logs.',
          tags: ['JavaScript', 'Node.js', 'discord.js'] },
        { title: 'zlarp Luxury Clip Pack', kind: 'Public App', badge: 'live', label: 'Live', icon: 'fas fa-film',
          desc: 'A searchable library of 600+ luxury POV clips in nine categories, ready to use in your edits.',
          tags: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'TypeScript'], link: { url: 'https://zlarp.com/apps/zlarp-luxury-clip-pack', text: 'Visit', icon: 'fas fa-arrow-up-right-from-square' } },
        { title: 'AntiMalware', kind: 'Security Tool', badge: 'live', label: 'Live', icon: 'fas fa-bug-slash',
          desc: 'A program I built for myself and several people whose PCs were suffering from honeypot. Still active today.',
          tags: ['Python', 'Node.js', '.exe'] },
        { title: 'Peakx Hub', kind: 'Browser Extension', badge: 'private', label: 'No Public', icon: 'fas fa-puzzle-piece',
          desc: 'A Chrome / Brave extension for larp on roblox.com. It edits the real page (Robux, friends, followers, badges, avatar and items) and keeps the changes after a refresh. Visual only.',
          tags: ['JavaScript', 'HTML', 'CSS'] },
        { title: 'School Proxies', kind: 'Web Proxy', badge: 'patched', label: 'Patched', icon: 'fas fa-school',
          desc: 'A mini browser made to be used on school Chromebooks, hosted on htmlhoster. A lot of people used it.',
          tags: ['JavaScript', 'JSON'], link: { url: 'https://htmlhoster.com/p/FRB3WQ2C/public/', text: 'Open', icon: 'fas fa-arrow-up-right-from-square' } },
        { title: 'Window Personalizations', kind: 'Windhawk Mod', badge: 'removed', label: 'Removed', icon: 'fab fa-windows',
          desc: 'Windhawk mods built with C/C++, including Taskbar Personalization with 4 customization modes. It reached 8.1k downloads before I removed it from Windhawk; the source is still on GitHub.',
          tags: ['C', 'C++'], link: { url: 'https://github.com/zk23/TaskbarWin', text: 'GitHub', icon: 'fab fa-github' } },
        { title: 'Discord Username Checker', kind: 'Discord Tool', badge: 'sold', label: 'Sold', icon: 'fas fa-terminal',
          desc: 'A command-line tool from 2024 that found available 3- and 4-letter Discord usernames. Free at first, then sold to someone who still sells it. I still have my old, outdated copy.',
          tags: ['Python'] },
        { title: 'External Injector', kind: 'Roblox External', badge: 'ended', label: 'Discontinued', icon: 'fas fa-crosshairs',
          desc: 'An external I built with a team for one specific Roblox game, with Aimbot + ESP. We sold it, but the game lost its players and the project died with it.',
          tags: ['C++', 'C#'] },
        { title: 'TZexecutor', kind: 'Roblox Executor', badge: 'ended', label: 'Abandoned', icon: 'fas fa-microchip',
          desc: 'A Roblox executor built in 2023 with Cheat Engine. I planned for it to be server-side and used it against one game, then got banned. After many Roblox updates I abandoned it, but I still keep the files.',
          tags: ['C++', 'DLL', 'Cheat Engine'] },
        { title: 'DeepSeek Coder Jailbreak', kind: 'AI Model', badge: 'ended', label: 'Abandoned', icon: 'fas fa-brain',
          desc: 'In 2025 I took the MIT-licensed open-source version and jailbroke it for myself only. It lived on another PC, so it was left behind when I moved on from that machine.',
          tags: ['JavaScript', 'Node.js'] },
        { title: 'PKX Agent', kind: 'AI Agent', badge: 'removed', label: 'Deleted', icon: 'fas fa-bolt',
          desc: 'My own agent running the qwen3.8:27b model, hosted with Ollama. It helped me with debugging, but it has been deleted.',
          tags: ['Node.js', 'Ollama'] },
    ];

    /* Icon for each language / tool. dev = devicon path, fa = Font Awesome class, mono = force white */
    const DEV = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';
    const LANG_ICONS = {
        'Luau': { dev: 'lua/lua-original.svg', mono: true },
        'React': { dev: 'react/react-original.svg' },
        'JSON': { dev: 'json/json-original.svg', mono: true },
        'JavaScript': { dev: 'javascript/javascript-original.svg' },
        'JavaScript (ES6+)': { dev: 'javascript/javascript-original.svg' },
        'TypeScript': { dev: 'typescript/typescript-original.svg' },
        'Node.js': { dev: 'nodejs/nodejs-original.svg' },
        'discord.js': { fa: 'fab fa-discord' },
        'Canvas': { fa: 'fas fa-palette' },
        'Python': { dev: 'python/python-original.svg' },
        '.exe': { fa: 'fab fa-windows' },
        'C': { dev: 'c/c-original.svg' },
        'C++': { dev: 'cplusplus/cplusplus-original.svg' },
        'C#': { dev: 'csharp/csharp-original.svg' },
        'DLL': { fa: 'fas fa-puzzle-piece' },
        'Cheat Engine': { fa: 'fas fa-gears' },
        'Ollama': { fa: 'fas fa-robot' },
        'HTML': { dev: 'html5/html5-original.svg' },
        'HTML5': { dev: 'html5/html5-original.svg' },
        'CSS': { dev: 'css3/css3-original.svg' },
        'CSS3': { dev: 'css3/css3-original.svg' },
        'Tailwind CSS': { dev: 'tailwindcss/tailwindcss-original.svg' },
    };
    const MAX_TAGS = 3;

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    /* ════════════════ Works render ════════════════ */
    const langChip = t => {
        const ic = LANG_ICONS[t];
        const icon = !ic ? '' : ic.dev ? `<img src="${DEV + ic.dev}" alt=""${ic.mono ? ' class="mono"' : ''} loading="lazy">` : `<i class="${ic.fa}"></i>`;
        return `<span>${icon}${esc(t)}</span>`;
    };
    const grid = $('#worksGrid');
    if (grid) {
        grid.innerHTML = WORKS.map((w, i) => {
            const shown = w.tags.length > MAX_TAGS ? w.tags.slice(0, MAX_TAGS - 1) : w.tags;
            const more = w.tags.length > MAX_TAGS ? `<button class="more" data-work="${i}" aria-label="Show all languages">More...</button>` : '';
            return `
            <article class="work glass reveal${w.featured ? ' featured' : ''}">
                <div class="pattern" aria-hidden="true">${`<i class="${w.icon}"></i>`.repeat(48)}</div>
                <div class="work-head">
                    <div class="work-tags">${shown.map(langChip).join('')}${more}</div>
                    <span class="badge ${w.badge}">${esc(w.label)}</span>
                </div>
                <div class="work-foot">
                    <div>
                        <p class="work-kind">${esc(w.kind)}</p>
                        <h3 class="work-title">${esc(w.title)}</h3>
                        <p class="work-desc">${esc(w.desc)}</p>
                    </div>
                    ${w.link ? `<a class="work-link" href="${esc(w.link.url)}" target="_blank" rel="noopener noreferrer"><i class="${w.link.icon}"></i>${esc(w.link.text)}</a>` : ''}
                </div>
            </article>`;
        }).join('');

        /* "More..." → popup with every language */
        const modal = $('#langModal');
        let lastFocus = null;
        const closeLang = () => { modal.classList.remove('open'); lastFocus && lastFocus.focus(); };
        grid.addEventListener('click', e => {
            const btn = e.target.closest('.more');
            if (!btn) return;
            const w = WORKS[+btn.dataset.work];
            $('#langTitle').textContent = w.title;
            $('#langList').innerHTML = w.tags.map(langChip).join('');
            lastFocus = btn;
            modal.classList.add('open');
            $('#langClose').focus();
        });
        $('#langClose').addEventListener('click', closeLang);
        modal.addEventListener('click', e => { if (e.target === modal) closeLang(); });
        addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeLang(); });

        if (matchMedia('(hover: hover)').matches) {
            grid.addEventListener('pointermove', e => {
                const card = e.target.closest('.work');
                if (!card) return;
                const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
                card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
                card.style.setProperty('--my', (e.clientY - r.top) + 'px');
                if (reduceMotion) return;
                card.classList.add('hot');
                card.style.transform = `perspective(900px) rotateX(${((.5 - py) * 13).toFixed(2)}deg) rotateY(${((px - .5) * 16).toFixed(2)}deg) translateY(-6px) scale(1.015)`;
            });
            grid.addEventListener('pointerout', e => {
                const card = e.target.closest('.work');
                if (!card || card.contains(e.relatedTarget)) return;
                card.classList.remove('hot');
                card.style.transform = '';
            });
        }
    }

    /* Stats come from the WORKS list, so they stay right when you add projects */
    const liveCount = WORKS.filter(w => w.badge === 'live').length;
    [['#statProjects', WORKS.length], ['#statLive', liveCount], ['#cornerLive', liveCount]].forEach(([sel, n]) => {
        const el = $(sel);
        if (el) { el.dataset.count = n; el.textContent = n; }
    });

    /* ════════════════ Background music (corner button) ════════════════ */
    const audio = $('#bgAudio'), musicIcon = $('#musicIcon');
    audio.volume = .25;
    const syncIcons = () => { musicIcon.className = audio.paused ? 'fas fa-volume-xmark' : 'fas fa-volume-high'; };
    const play = () => audio.play().catch(() => {});
    const toggle = () => audio.paused ? play() : audio.pause();
    audio.addEventListener('play', syncIcons);
    audio.addEventListener('pause', syncIcons);
    $('#musicToggle').addEventListener('click', toggle);

    /* ════════════════ Enter screen ════════════════ */
    const overlay = $('#enterOverlay');
    const enter = () => {
        if (document.body.classList.contains('entered')) return;
        document.body.classList.add('entered');
        overlay.classList.add('gone');
        play();
        countUp();
    };
    overlay.addEventListener('click', enter);
    overlay.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enter(); } });
    overlay.focus();

    /* ════════════════ Count up ════════════════ */
    function countUp() {
        $$('[data-count]').forEach(el => {
            const end = parseInt(el.dataset.count, 10) || 0, t0 = performance.now();
            (function tick(t) {
                const p = Math.min(1, (t - t0) / 900);
                el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
                if (p < 1) requestAnimationFrame(tick);
            })(t0);
        });
    }

    /* ════════════════ About panel ════════════════ */
    const panel = $('#aboutPanel');
    const closePanel = () => panel.classList.remove('open');
    $('#aboutBtn').addEventListener('click', () => { panel.classList.add('open'); $('#aboutClose').focus(); });
    $('#aboutClose').addEventListener('click', closePanel);
    panel.addEventListener('click', e => { if (e.target === panel) closePanel(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });

    /* ════════════════ Sections: reveal + dots + scroll buttons ════════════════ */
    const wrapper = $('#siteWrapper');
    const sections = $$('.section', wrapper);
    const dots = $$('.scroll-dot');
    const go = i => sections[i] && sections[i].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    window.scrollToSection = go;
    $$('[data-go]').forEach(b => b.addEventListener('click', () => go(+b.dataset.go)));
    dots.forEach(d => d.addEventListener('click', () => go(+d.dataset.section)));

    /* blocks of a section animate in again every time it scrolls into view */
    sections.forEach(sec => $$('.reveal', sec).forEach((el, i) => el.style.setProperty('--i', i)));
    const viewIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting)),
        { root: wrapper, rootMargin: '-30% 0px -30% 0px' });
    sections.forEach(sec => viewIO.observe(sec));

    const dotIO = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { const i = sections.indexOf(e.target); dots.forEach((d, j) => d.classList.toggle('active', i === j)); }
    }), { root: wrapper, rootMargin: '-45% 0px -45% 0px' });
    sections.forEach(s => dotIO.observe(s));

    /* ════════════════ Discord RPC (Lanyard, live over WebSocket) ════════════════ */
    const VERB = { 0: 'Playing', 1: 'Streaming', 2: 'Listening to', 3: 'Watching', 5: 'Competing in' };
    const STATUS_TEXT = { online: 'online', idle: 'idle', dnd: 'do not disturb', offline: 'offline' };
    const assetUrl = (appId, a) => {
        if (!a) return null;
        if (a.startsWith('mp:')) return 'https://media.discordapp.net/' + a.slice(3);
        if (a.startsWith('spotify:')) return 'https://i.scdn.co/image/' + a.slice(8);
        return appId ? `https://cdn.discordapp.com/app-assets/${appId}/${a}.png` : null;
    };
    /* Discord profile badges (from public_flags) */
    const BADGE_ICON = id => `https://cdn.discordapp.com/badge-icons/${id}.png`;
    const BADGES = [
        [1 << 0, 'Discord Staff', '5e74e9b61934fc1f67c65515d1f7e60d'],
        [1 << 1, 'Partnered Server Owner', '3f9748e53446a137a052f3454e2de41e'],
        [1 << 2, 'HypeSquad Events', 'bf01d1073931f921909045f3a39fd264'],
        [1 << 3, 'Bug Hunter', '2717692c7dca7289b35297368a940dd0'],
        [1 << 6, 'HypeSquad Bravery', '8a88d63823d8a71cd5e390baa45efa02'],
        [1 << 7, 'HypeSquad Brilliance', '011940fd013da3f7fb926e4a1cd2e618'],
        [1 << 8, 'HypeSquad Balance', '3aa41de486fa12454c3761e8e223442e'],
        [1 << 9, 'Early Supporter', '7060786766c9c840eb3019e725d2b358'],
        [1 << 14, 'Bug Hunter Gold', '848f79194d4be5ff5f81505cbd0ce1e6'],
        [1 << 17, 'Early Verified Bot Developer', '6df5892e0f35b051f8b61eace34f4967'],
        [1 << 18, 'Moderator Programs Alumni', 'fee1624003e2fee35cb398e125dc479b'],
        [1 << 22, 'Active Developer', '6bdc42827a38498929a4920da12695d9'],
    ];
    const NITRO = ['Nitro', '2ba85e8026a8614b640c2837bcdfe21b'];
    function renderBadges(u) {
        const flags = u.public_flags || 0;
        const list = BADGES.filter(([bit]) => flags & bit).map(([, name, id]) => [name, id]);
        /* Discord doesn't expose Nitro publicly; name styles / animated avatar are Nitro-only perks */
        if (u.display_name_styles || (u.avatar && u.avatar.startsWith('a_'))) list.unshift(NITRO);
        $('#rpcBadges').innerHTML = list.map(([name, id]) => `<img src="${BADGE_ICON(id)}" alt="${esc(name)}" title="${esc(name)}" loading="lazy">`).join('');
    }

    const CDN = 'https://cdn.discordapp.com/';
    const ICON = { 0: 'fas fa-gamepad', 1: 'fas fa-video', 2: 'fas fa-headphones', 3: 'fas fa-tv', 5: 'fas fa-trophy' };
    const avatarUrl = u => u.avatar
        ? `${CDN}avatars/${u.id}/${u.avatar}.${u.avatar.startsWith('a_') ? 'gif' : 'png'}?size=256`
        : `${CDN}embed/avatars/${Number((BigInt(u.id) >> 22n) % 6n)}.png`;
    const decoUrl = u => { const a = u.avatar_decoration_data && u.avatar_decoration_data.asset; return a ? `${CDN}avatar-decoration-presets/${a}.png?size=160` : null; };
    const fmtT = ms => { const t = Math.max(0, Math.floor(ms / 1000)); return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
    $('#addBot').href = AIRFLEX_INVITE;

    /* Spotify progress bar (ticks every second from Lanyard's timestamps) */
    let spot = null;
    function tickSpotify() {
        if (!spot) return;
        const now = Date.now(), p = Math.min(1, Math.max(0, (now - spot.start) / (spot.end - spot.start)));
        $('#actFill').style.width = (p * 100) + '%';
        $('#actCur').textContent = fmtT(Math.min(now, spot.end) - spot.start);
    }
    setInterval(tickSpotify, 1000);

    /* Virginia Beach clock: shown in the activity card when there is nothing to show */
    const TZ = 'America/New_York';
    const fTime = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' });
    const fZone = new Intl.DateTimeFormat('en-US', { timeZone: TZ, timeZoneName: 'long' });
    let clockMode = true;
    function tickClock() {
        if (!clockMode) return;
        const d = new Date(), z = fZone.formatToParts(d).find(p => p.type === 'timeZoneName');
        $('#actTitle').textContent = fTime.format(d);
        $('#actSub').textContent = z ? z.value : 'Eastern Time';
    }
    function setClock(on) {
        clockMode = on;
        $('#actCard').classList.toggle('clock', on);
        if (on) { $('#actIcon').className = 'fas fa-location-dot'; $('#actHead').textContent = 'Virginia Beach'; tickClock(); }
    }
    setClock(true);
    setInterval(tickClock, 1000);

    function renderPresence(d) {
        /* Lanyard sends an empty state when the user isn't monitored: keep the static card */
        if (!d || !d.discord_user) return;
        const u = d.discord_user || {};
        const status = d.discord_status || 'offline';
        const dot = $('#rpcDot');
        dot.className = 'rpc-dot ' + status;
        dot.title = STATUS_TEXT[status] || status;
        renderBadges(u);

        /* avatar, decoration, display name, username */
        if (u.id) $('#pcAv').src = avatarUrl(u);
        const deco = decoUrl(u), decoEl = $('#pcDeco');
        decoEl.hidden = !deco;
        if (deco) decoEl.src = deco;
        $('#pcName').textContent = u.global_name || u.username || 'k940';
        $('#pcUser').textContent = '@' + (u.username || 'k940');

        /* custom status (emoji + text), or the presence label */
        const acts = d.activities || [];
        const custom = acts.find(a => a.type === 4);
        let st = '';
        if (custom && custom.emoji) {
            st += custom.emoji.id
                ? `<img src="${CDN}emojis/${custom.emoji.id}.${custom.emoji.animated ? 'gif' : 'png'}?size=32" alt="">`
                : `<span>${esc(custom.emoji.name || '')}</span>`;
        }
        const text = custom && custom.state ? custom.state : (custom && custom.emoji ? '' : (STATUS_TEXT[status] || status));
        if (text) st += `<span>${esc(text)}</span>`;
        $('#pcStatus').innerHTML = st;

        /* activity mini card */
        const act = acts.find(a => a.type !== 4);
        const card = $('#actCard'), head = $('#actHead'), icon = $('#actIcon'), title = $('#actTitle'), sub = $('#actSub');
        const wrap = $('#actArtWrap'), art = $('#actArt'), small = $('#actArtSmall'), prog = $('#actProg');
        let big = null, smallSrc = null;
        spot = null; prog.hidden = true; setClock(false);

        if (d.listening_to_spotify && d.spotify) {
            const sp = d.spotify;
            icon.className = 'fab fa-spotify';
            head.textContent = 'Listening to Spotify';
            title.textContent = sp.song;
            sub.textContent = String(sp.artist || '').replace(/;\s*/g, ', ');
            big = sp.album_art_url;
            if (sp.timestamps && sp.timestamps.start && sp.timestamps.end) {
                spot = sp.timestamps;
                $('#actEnd').textContent = fmtT(spot.end - spot.start);
                prog.hidden = false;
                tickSpotify();
            }
        } else if (act) {
            icon.className = ICON[act.type] || 'fas fa-gamepad';
            head.textContent = `${VERB[act.type] || 'Playing'} ${act.name}`;
            title.textContent = act.details || act.name;
            sub.textContent = act.state || '';
            big = assetUrl(act.application_id, act.assets && act.assets.large_image);
            smallSrc = assetUrl(act.application_id, act.assets && act.assets.small_image);
        } else {
            setClock(true);
        }
        wrap.hidden = !big;
        if (big) art.src = big;
        small.hidden = !smallSrc;
        if (smallSrc) small.src = smallSrc;
    }

    /* ════════════════ 3D tilt (hero card) ════════════════ */
    const stage = $('#stage'), pcard = $('#pcard');
    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
        let raf = 0;
        stage.addEventListener('pointerenter', () => stage.classList.add('hot'));
        stage.addEventListener('pointermove', e => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const r = stage.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
                pcard.style.setProperty('--mx', (px * 100) + '%');
                pcard.style.setProperty('--my', (py * 100) + '%');
                pcard.style.transform = `rotateX(${((.5 - py) * 14).toFixed(2)}deg) rotateY(${((px - .5) * 14).toFixed(2)}deg)`;
            });
        });
        stage.addEventListener('pointerleave', () => { stage.classList.remove('hot'); pcard.style.transform = ''; });
    }

    /* ════════════════ Stat card: cursor tilt + idle sway (about section) ════════════════ */
    (function statTilt() {
        const wrap = $('#statWrap'), card = $('#statCard'), sec = $('#about');
        if (!wrap || !card || reduceMotion) return;
        let x = 0, y = 0, hot = false, px = .5, py = .5, last = performance.now();
        wrap.addEventListener('pointerenter', () => { hot = true; });
        wrap.addEventListener('pointerleave', () => { hot = false; });
        wrap.addEventListener('pointermove', e => {
            const r = wrap.getBoundingClientRect();
            px = (e.clientX - r.left) / r.width; py = (e.clientY - r.top) / r.height;
            card.style.setProperty('--gx', (px * 100) + '%'); card.style.setProperty('--gy', (py * 100) + '%');
        });
        (function loop(now) {
            requestAnimationFrame(loop);
            const dt = Math.min(.05, (now - last) / 1000); last = now;
            if (!sec.classList.contains('in-view')) return;
            const tx = hot ? (.5 - py) * 32 : Math.sin(now / 1700) * 4;
            const ty = hot ? (px - .5) * 20 : Math.sin(now / 2300) * 8;
            const k = 1 - Math.exp(-dt * (hot ? 12 : 4));
            x += (tx - x) * k; y += (ty - y) * k;
            card.style.transform = `rotateX(${x.toFixed(2)}deg) rotateY(${y.toFixed(2)}deg)`;
        })(last);
    })();

    /* ════════════════ Cat that follows the cursor inside the profile card ════════════════ */
    (function cat() {
        const el = $('#cat'), home = $('#home');
        if (!el) return;
        const W = 56, H = 42;
        let x = 0, y = 0, face = 1, px = null, py = null, idle = 0, state = '', ready = false, last = performance.now();
        const rest = () => ({ x: pcard.offsetWidth - 118, y: -H + 8 });   /* sits on the top edge of the card */
        const setState = s => { if (s !== state) { el.className = 'cat ' + s; state = s; } };
        const place = () => { el.style.setProperty('--f', face); el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 54px)`; };
        const aim = e => {
            const r = stage.getBoundingClientRect(), k = pcard.offsetWidth / r.width;
            px = (e.clientX - r.left) * k; py = (e.clientY - r.top) * k;
        };
        stage.addEventListener('pointermove', aim);
        stage.addEventListener('pointerdown', aim);
        stage.addEventListener('pointerleave', () => { px = py = null; });
        if (reduceMotion) { const r = rest(); x = r.x; y = r.y; place(); setState('sit'); return; }
        (function loop(now) {
            requestAnimationFrame(loop);
            const dt = Math.min(.05, (now - last) / 1000); last = now;
            if (!document.body.classList.contains('entered') || !home.classList.contains('in-view')) return;
            const cw = pcard.offsetWidth, ch = pcard.offsetHeight;
            if (!ready) { const r = rest(); x = r.x; y = r.y; ready = true; place(); }
            let tx, ty;
            if (px !== null) {
                const dx = px - (x + W / 2), dy = py - (y + H * .8), d = Math.hypot(dx, dy), stop = 52;
                if (d > stop) { tx = x + dx * (1 - stop / d); ty = y + dy * (1 - stop / d); } else { tx = x; ty = y; }
                if (Math.abs(dx) > 4) face = dx > 0 ? 1 : -1;
            } else { const r = rest(); tx = r.x; ty = r.y; }
            tx = Math.min(cw - W + 8, Math.max(-8, tx)); ty = Math.min(ch - H + 8, Math.max(-H + 8, ty));
            const mx = tx - x, my = ty - y, dist = Math.hypot(mx, my), sp = Math.min(230, dist * 5);
            if (dist > 1.5) { x += mx / dist * sp * dt; y += my / dist * sp * dt; if (px === null && Math.abs(mx) > 4) face = mx > 0 ? 1 : -1; }
            if (sp > 16) { idle = 0; setState('walk'); } else { idle += dt; setState(idle > 7 ? 'sit sleep' : idle > .5 ? 'sit' : ''); }
            place();
        })(last);
    })();

    (function presence() {
        let ws, beat;
        const connect = () => {
            try { ws = new WebSocket('wss://api.lanyard.rest/socket'); } catch (e) { return poll(); }
            ws.onmessage = ev => {
                const m = JSON.parse(ev.data);
                if (m.op === 1) {
                    clearInterval(beat);
                    beat = setInterval(() => ws.readyState === 1 && ws.send('{"op":3}'), m.d.heartbeat_interval);
                    ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_ID } }));
                } else if (m.op === 0 && (m.t === 'INIT_STATE' || m.t === 'PRESENCE_UPDATE')) {
                    renderPresence(m.d);
                }
            };
            ws.onclose = () => { clearInterval(beat); setTimeout(connect, 5000); };
        };
        const poll = async () => {
            try {
                const r = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`);
                const j = await r.json();
                if (j.success) renderPresence(j.data);
            } catch (e) { /* keep the static card */ }
        };
        poll();
        connect();
    })();

})();
