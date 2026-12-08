/* =====================================================================
   IT Major · Introduction Day: desktop logic
   No build step, no dependencies. Content comes from data.js.
   ===================================================================== */
(function () {
  'use strict';

  const DATA = window.SITE_DATA || {};
  const SITE = Object.assign({ major: 'IT Major', event: 'Majors Introduction Day' }, DATA.site);
  const ICONS = window.ICONS;
  const COURSES = (DATA.courses || []).map((c, i) => ({
    ...c,
    id: String(c.id || slugify(c.name) || 'course-' + i),
    projects: (Array.isArray(c.projects) ? c.projects : []).map((p) => ({
      ...p,
      type: String(p.type || '').trim().toLowerCase(),
    })),
  }));

  const TYPE_LABEL = { video: 'Video', pdf: 'PDF document', image: 'Image', link: 'Internet shortcut', figma: 'Figma prototype' };
  const VIEWER_NAME = { video: 'Media Player', pdf: 'Document Viewer', image: 'Photo Viewer', link: 'Internet Shortcut', figma: 'Figma Shortcut' };
  /* Types that open a small info window with a button to a web page, instead of an embedded preview. */
  const SHORTCUT_TYPES = { link: 'Open link', figma: 'Open prototype' };
  const isShortcut = (type) => Object.prototype.hasOwnProperty.call(SHORTCUT_TYPES, type);
  const BASE_PATH = 'C:\\Users\\IT\\Courses';

  const mqSmall = window.matchMedia('(max-width: 700px)');
  const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isSmall = () => mqSmall.matches;

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);

  /** Create an element. Text is always set with textContent; `html` is only used for our own icon SVGs. */
  function h(tag, props, ...kids) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
      else node.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      node.append(kid.nodeType ? kid : String(kid));
    }
    return node;
  }

  function icon(svg, extraClass, badge) {
    const node = h('span', { class: 'icon' + (extraClass ? ' ' + extraClass : ''), html: svg });
    if (badge) node.append(h('span', { class: 'badge', text: badge, 'aria-hidden': 'true' }));
    return node;
  }

  function slugify(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  function studentsText(p) {
    const s = Array.isArray(p.students) ? p.students.filter(Boolean).join(', ') : p.students || '';
    return s ? 'by ' + s : '';
  }

  const courseById = (id) => COURSES.find((c) => c.id === id);
  const folderIcon = (course) => icon(ICONS.folder(), '', course && course.emoji);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  /**
   * Text for a label that may wrap: course codes such as "CPIT-499" are kept on one line
   * (browsers would otherwise break after the hyphen). The text itself is unchanged.
   */
  function wrapLabel(text) {
    const parts = String(text).split(/(\b[A-Za-z]{2,}-\d+\b)/);
    return parts.map((part, i) => (i % 2 ? h('span', { class: 'nobr', text: part }) : part)).filter((x) => x !== '');
  }

  /**
   * Make an element open on double-click (mouse) or a single tap (touch / pen),
   * select on single click, and open on Enter.
   */
  function bindOpen(node, onOpen, onSelect) {
    let pointer = 'mouse';
    node.addEventListener('pointerdown', (e) => { pointer = e.pointerType || 'mouse'; });
    node.addEventListener('click', (e) => {
      e.stopPropagation();
      if (onSelect) onSelect();
      if (pointer === 'touch' || pointer === 'pen') onOpen();
      else Sound.play('click');
    });
    node.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      if (pointer !== 'touch' && pointer !== 'pen') onOpen();
    });
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); if (onSelect) onSelect(); onOpen(); }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Google Drive                                                        */
  /* ------------------------------------------------------------------ */
  const Drive = {
    /** Pull the FILE_ID out of any common Drive / Docs share link (or accept a bare ID). */
    id(url) {
      if (!url) return null;
      const s = String(url).trim();
      if (/PASTE|YOUR_|REPLACE/i.test(s)) return null;
      const patterns = [/\/file\/d\/([\w-]+)/, /\/d\/([\w-]+)/, /[?&]id=([\w-]+)/];
      let id = null;
      for (const re of patterns) {
        const m = s.match(re);
        if (m) { id = m[1]; break; }
      }
      if (!id && /^[\w-]+$/.test(s)) id = s;
      return id && id.length >= 20 ? id : null;
    },
    preview: (id) => `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`,
    view: (id) => `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`,
  };
  window.DriveHelper = Drive; // handy for checking links in the browser console

  /* ------------------------------------------------------------------ */
  /* Sound (tiny Web Audio blips, no audio files)                        */
  /* ------------------------------------------------------------------ */
  const SOUNDS = {
    click: [[1250, 0, 0.045, 0.02, 'triangle']],
    open: [[660, 0, 0.09, 0.03], [990, 0.06, 0.13, 0.03]],
    close: [[880, 0, 0.08, 0.025], [587, 0.05, 0.11, 0.025]],
    minimize: [[740, 0, 0.07, 0.02], [520, 0.04, 0.1, 0.02]],
    menu: [[1046, 0, 0.06, 0.02, 'triangle']],
    ding: [[784, 0, 0.25, 0.035], [1046, 0.09, 0.32, 0.03]],
    startup: [[523, 0, 0.32, 0.035], [659, 0.13, 0.32, 0.035], [784, 0.26, 0.32, 0.035], [1046, 0.39, 0.6, 0.04]],
    shutdown: [[1046, 0, 0.3, 0.035], [784, 0.15, 0.3, 0.035], [659, 0.3, 0.3, 0.035], [523, 0.45, 0.7, 0.035]],
  };
  const MUTE_KEY = 'itday-muted';

  const Sound = {
    ctx: null,
    muted: (() => { try { return localStorage.getItem(MUTE_KEY) === '1'; } catch (_) { return false; } })(),
    context() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    },
    play(name, { onlyIfUnlocked = false } = {}) {
      if (this.muted) return;
      if (onlyIfUnlocked && (!this.ctx || this.ctx.state !== 'running')) return;
      const ctx = this.context();
      if (!ctx) return;
      for (const [freq, delay, dur, vol, type] of SOUNDS[name] || []) {
        const t = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(vol, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      }
    },
    setMuted(m) {
      this.muted = m;
      try { localStorage.setItem(MUTE_KEY, m ? '1' : '0'); } catch (_) { /* private mode */ }
      renderSoundButton();
      if (!m) this.play('click');
    },
  };

  /* ------------------------------------------------------------------ */
  /* Window manager                                                      */
  /* ------------------------------------------------------------------ */
  const WM = {
    layer: $('#windows'),
    taskbar: $('#task-buttons'),
    wins: [],
    z: 10,
    cascade: 0,
    active: null,

    find(key) { return this.wins.find((w) => w.key === key); },

    /**
     * opts: { key, kind, title, icon, width, height, render(body, win), noResize }
     * If a window with the same key is open, it is brought to the front instead.
     */
    open(opts) {
      const existing = opts.key && this.find(opts.key);
      if (existing) { this.restore(existing); return existing; }

      const titleId = 'wt-' + Math.random().toString(36).slice(2, 9);
      const win = { key: opts.key, kind: opts.kind, state: {}, minimized: false, maximized: false };

      const btnMin = h('button', { class: 'wbtn min', type: 'button', 'aria-label': 'Minimize', title: 'Minimize', html: ICONS.min() });
      const btnMax = h('button', { class: 'wbtn max', type: 'button', 'aria-label': 'Maximize', title: 'Maximize', html: ICONS.max() });
      const btnClose = h('button', { class: 'wbtn close', type: 'button', 'aria-label': 'Close', title: 'Close', html: ICONS.close() });
      win.titleIcon = h('span', { class: 'title-icon' });
      win.titleText = h('span', { class: 'title-text', id: titleId });
      const titlebar = h('header', { class: 'titlebar' }, win.titleIcon, win.titleText, h('div', { class: 'wbtns' }, btnMin, btnMax, btnClose));
      win.body = h('div', { class: 'window-body' });
      win.el = h('section', {
        class: `window kind-${opts.kind || 'app'} opening` + (opts.noResize ? ' no-resize' : ''),
        role: 'dialog',
        'aria-labelledby': titleId,
      }, titlebar, win.body);
      win.btnMax = btnMax;

      // size and position (centre, cascading)
      const area = this.layer.getBoundingClientRect();
      const w = Math.min(opts.width || 640, area.width - 24);
      const hgt = opts.height ? Math.min(opts.height, area.height - 24) : null;
      const step = (this.cascade++ % 6) * 28 - 70;
      win.el.style.width = w + 'px';
      if (hgt) win.el.style.height = hgt + 'px';
      win.el.style.left = clamp((area.width - w) / 2 + step, 8, Math.max(8, area.width - w - 8)) + 'px';
      win.el.style.top = clamp((area.height - (hgt || 220)) / 2 + step - 10, 8, Math.max(8, area.height - (hgt || 220) - 8)) + 'px';

      // taskbar button
      win.taskIcon = h('span', { class: 'icon' });
      win.taskLabel = h('span', { class: 'label' });
      win.taskBtn = h('button', { class: 'task-btn', type: 'button' }, win.taskIcon, win.taskLabel);
      win.taskBtn.addEventListener('click', () => {
        Sound.play('click');
        if (win.minimized) this.restore(win);
        else if (this.active === win) this.minimize(win);
        else this.focus(win);
      });

      // events
      win.el.addEventListener('pointerdown', () => this.focus(win), true);
      win.el.addEventListener('animationend', (e) => { if (e.target === win.el) win.el.classList.remove('opening'); });
      btnMin.addEventListener('click', () => this.minimize(win));
      btnMax.addEventListener('click', () => this.toggleMax(win));
      btnClose.addEventListener('click', () => this.close(win));
      titlebar.addEventListener('dblclick', (e) => { if (!e.target.closest('.wbtn') && !opts.noResize) this.toggleMax(win); });
      makeDraggable(win, titlebar);

      this.layer.append(win.el);
      if (opts.kind !== 'dialog') this.taskbar.append(win.taskBtn);
      this.wins.push(win);
      this.setTitle(win, opts.title, opts.icon);
      if (opts.render) opts.render(win.body, win);
      this.focus(win);
      Sound.play(opts.kind === 'dialog' ? 'ding' : 'open');
      return win;
    },

    setTitle(win, title, svg) {
      win.title = title;
      win.titleText.textContent = title;
      win.taskLabel.textContent = title;
      win.taskBtn.title = title;
      win.el.setAttribute('aria-label', title);
      if (svg) { win.titleIcon.innerHTML = svg; win.taskIcon.innerHTML = svg; }
    },

    focus(win) {
      if (this.active === win && win.el.classList.contains('active')) return;
      win.el.style.zIndex = ++this.z;
      for (const w of this.wins) {
        w.el.classList.toggle('active', w === win);
        w.taskBtn.classList.toggle('active', w === win);
      }
      this.active = win;
    },

    focusTop() {
      const visible = this.wins.filter((w) => !w.minimized).sort((a, b) => b.el.style.zIndex - a.el.style.zIndex);
      if (visible[0]) this.focus(visible[0]);
      else {
        this.active = null;
        for (const w of this.wins) { w.el.classList.remove('active'); w.taskBtn.classList.remove('active'); }
      }
    },

    minimize(win, silent) {
      if (win.minimized) return;
      win.minimized = true;
      win.taskBtn.classList.add('minimized');
      if (!silent) Sound.play('minimize');
      const done = () => { if (win.minimized) win.el.hidden = true; };
      if (mqReduced.matches || !win.el.animate) done();
      else win.el.animate(
        [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(60px) scale(0.85)' }],
        { duration: 170, easing: 'ease-in' },
      ).onfinish = done;
      this.focusTop();
    },

    restore(win) {
      if (win.minimized) {
        win.minimized = false;
        win.el.hidden = false;
        win.taskBtn.classList.remove('minimized');
        if (win.el.animate && !mqReduced.matches) {
          win.el.animate([{ opacity: 0, transform: 'translateY(40px) scale(0.9)' }, { opacity: 1, transform: 'none' }], { duration: 160, easing: 'ease-out' });
        }
      }
      this.focus(win);
    },

    toggleMax(win) {
      win.maximized = !win.maximized;
      win.el.classList.toggle('maximized', win.maximized);
      win.btnMax.innerHTML = win.maximized ? ICONS.restore() : ICONS.max();
      win.btnMax.setAttribute('aria-label', win.maximized ? 'Restore down' : 'Maximize');
      win.btnMax.title = win.maximized ? 'Restore down' : 'Maximize';
      Sound.play('click');
    },

    close(win, silent) {
      const i = this.wins.indexOf(win);
      if (i < 0) return;
      this.wins.splice(i, 1);
      if (win.onClose) win.onClose();
      win.taskBtn.remove();
      if (!silent) Sound.play('close');
      const remove = () => win.el.remove();
      if (silent || mqReduced.matches || !win.el.animate) remove();
      else win.el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.95)' }], { duration: 120 }).onfinish = remove;
      if (this.active === win) { this.active = null; this.focusTop(); }
    },

    closeAll() { [...this.wins].forEach((w) => this.close(w, true)); },

    /** Keep windows reachable after the browser is resized or rotated. */
    keepInView() {
      const area = this.layer.getBoundingClientRect();
      for (const w of this.wins) {
        if (w.minimized) continue;
        const left = parseFloat(w.el.style.left) || 0;
        const top = parseFloat(w.el.style.top) || 0;
        w.el.style.left = clamp(left, 80 - w.el.offsetWidth, Math.max(0, area.width - 80)) + 'px';
        w.el.style.top = clamp(top, 0, Math.max(0, area.height - 40)) + 'px';
      }
    },
  };

  function makeDraggable(win, handle) {
    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.target.closest('.wbtn') || win.maximized || isSmall()) return;
      const el = win.el;
      const area = WM.layer.getBoundingClientRect();
      const startX = e.clientX, startY = e.clientY;
      const left0 = el.offsetLeft, top0 = el.offsetTop;
      let moved = false;
      handle.setPointerCapture(e.pointerId);

      const move = (ev) => {
        const dx = ev.clientX - startX, dy = ev.clientY - startY;
        if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
        if (!moved) { moved = true; document.body.classList.add('dragging'); }
        el.style.left = clamp(left0 + dx, 80 - el.offsetWidth, area.width - 80) + 'px';
        el.style.top = clamp(top0 + dy, 0, area.height - 34) + 'px';
      };
      const up = () => {
        handle.removeEventListener('pointermove', move);
        handle.removeEventListener('pointerup', up);
        handle.removeEventListener('pointercancel', up);
        document.body.classList.remove('dragging');
      };
      handle.addEventListener('pointermove', move);
      handle.addEventListener('pointerup', up);
      handle.addEventListener('pointercancel', up);
    });
  }

  // Clicks inside an iframe never reach the page, so watch for focus moving into one.
  window.addEventListener('blur', () => {
    setTimeout(() => {
      const a = document.activeElement;
      if (a && a.tagName === 'IFRAME') {
        const win = WM.wins.find((w) => w.el.contains(a));
        if (win) WM.focus(win);
      }
    }, 0);
  });
  window.addEventListener('resize', () => WM.keepInView());

  /* ------------------------------------------------------------------ */
  /* Dialog                                                              */
  /* ------------------------------------------------------------------ */
  function showDialog({ title, message, svg, buttons = [{ label: 'OK', primary: true }] }) {
    return WM.open({
      key: 'dialog-' + Date.now(),
      kind: 'dialog',
      title,
      icon: svg || ICONS.about(),
      width: 400,
      noResize: true,
      render(body, win) {
        const actions = buttons.map((b) => h('button', {
          class: 'glossy-btn' + (b.primary ? ' primary' : ''),
          type: 'button',
          text: b.label,
          onclick: () => { WM.close(win, true); if (b.action) b.action(); },
        }));
        body.append(
          h('div', { class: 'dialog-body' }, icon(svg || ICONS.about()), h('p', { text: message })),
          h('div', { class: 'dialog-actions' }, actions),
        );
        setTimeout(() => (actions.find((_, i) => buttons[i].primary) || actions[0]).focus(), 30);
      },
    });
  }

  /* ------------------------------------------------------------------ */
  /* Notepad: Welcome.txt                                                */
  /* ------------------------------------------------------------------ */
  function openWelcome() {
    return WM.open({
      key: 'welcome',
      kind: 'notepad',
      title: 'Welcome.txt - Notepad',
      icon: ICONS.notepad(),
      width: 560,
      height: 470,
      render(body) {
        body.append(
          h('div', { class: 'menubar', 'aria-hidden': 'true' },
            ['File', 'Edit', 'Format', 'View', 'Help'].map((m) => h('span', { text: m }))),
          h('textarea', { class: 'notepad-text', readonly: true, spellcheck: 'false', 'aria-label': 'Welcome.txt' }, DATA.welcome || ''),
        );
      },
    });
  }

  /* ------------------------------------------------------------------ */
  /* Explorer: course folders                                            */
  /* ------------------------------------------------------------------ */
  function openFolder(location) {
    const loc = location || 'root';
    const existing = WM.find('folder:' + loc);
    if (existing) { WM.restore(existing); return existing; }
    return WM.open({
      key: 'folder:' + loc,
      kind: 'explorer',
      title: 'Courses',
      icon: ICONS.folder(),
      width: 820,
      height: 560,
      render(body, win) {
        win.state = { location: loc, history: [], selected: null, query: '' };
        renderExplorer(win);
      },
    });
  }

  function navigate(win, loc, { pushHistory = true } = {}) {
    if (loc === win.state.location) return;
    const other = WM.find('folder:' + loc);
    if (other && other !== win) { WM.restore(other); return; }
    if (pushHistory) win.state.history.push(win.state.location);
    Object.assign(win.state, { location: loc, selected: null, query: '' });
    Sound.play('click');
    renderExplorer(win);
  }

  function renderExplorer(win) {
    const st = win.state;
    const course = st.location === 'root' ? null : courseById(st.location);
    if (!course) st.location = 'root';
    win.key = 'folder:' + st.location;
    WM.setTitle(win, course ? course.name : 'Courses', ICONS.folder());

    const path = course ? `${BASE_PATH}\\${course.name}` : BASE_PATH;

    // toolbar: back, up, address, search
    const backBtn = h('button', { class: 'round-btn', type: 'button', 'aria-label': 'Back', title: 'Back', html: ICONS.back(), disabled: !st.history.length });
    backBtn.addEventListener('click', () => navigate(win, st.history.pop(), { pushHistory: false }));
    const upBtn = h('button', { class: 'round-btn', type: 'button', 'aria-label': 'Up to Courses', title: 'Up to Courses', html: ICONS.up(), disabled: !course });
    upBtn.addEventListener('click', () => navigate(win, 'root'));
    const searchInput = h('input', { type: 'search', placeholder: 'Search', 'aria-label': 'Search this folder' });
    const bar = h('div', { class: 'explorer-bar' },
      backBtn, upBtn,
      h('div', { class: 'address', title: path }, icon(ICONS.folder()), h('span', { class: 'address-text' }, h('bdi', { text: path }))),
      h('label', { class: 'search' }, searchInput, h('span', { html: ICONS.search() })),
    );

    // command bar
    const openCmd = h('button', { class: 'cmd', type: 'button', text: 'Open', disabled: true });
    const driveCmd = h('a', { class: 'cmd', href: '#', target: '_blank', rel: 'noopener', 'aria-disabled': 'true', html: ICONS.external() + '<span>Open in Google Drive</span>' });
    const count = h('span', { class: 'count' });
    const cmdbar = h('div', { class: 'cmdbar' }, openCmd, course ? driveCmd : null, h('span', { class: 'spacer' }), count);

    // navigation pane
    const nav = h('nav', { class: 'navpane', 'aria-label': 'Folders' },
      h('h3', { text: 'Courses' }),
      navItem(icon(ICONS.folder()), 'All courses', st.location === 'root', () => navigate(win, 'root')),
      COURSES.map((c) => navItem(folderIcon(c), c.name, st.location === c.id, () => navigate(win, c.id), true)),
      h('h3', { text: 'Also here' }),
      navItem(icon(ICONS.about()), 'About the IT Major', false, openAbout),
      navItem(icon(ICONS.notepad()), 'Welcome.txt', false, openWelcome),
      navItem(icon(ICONS.recycle(Bin.full)), 'Recycle Bin', false, openRecycleBin),
    );

    // content
    const grid = h('div', { class: 'file-grid', role: 'list' });
    const content = h('div', { class: 'explorer-content' },
      course
        ? h('div', { class: 'folder-head' }, folderIcon(course), h('div', null, h('h2', { text: course.name }), h('p', { text: course.description || '' })))
        : h('div', { class: 'folder-head' }, icon(ICONS.folder()), h('div', null, h('h2', { text: 'Courses' }), h('p', { text: 'Pick a course to see what students made in it.' }))),
      grid,
    );

    const details = h('div', { class: 'details', 'aria-live': 'polite' });

    const items = course
      ? course.projects.map((p, i) => ({
        name: p.title, sub: studentsText(p).replace(/^by /, ''), svg: ICONS.forType(p.type),
        search: [p.title, studentsText(p), p.description, p.type].join(' '),
        project: p, open: () => openProject(course.id, i),
      }))
      : COURSES.map((c) => ({
        name: c.name, sub: c.projects.length + (c.projects.length === 1 ? ' project' : ' projects'), course: c,
        search: [c.name, c.description].join(' '),
        open: () => navigate(win, c.id),
      }));

    function showDetails(item) {
      details.replaceChildren();
      if (!item) {
        const n = course ? course.projects.length : COURSES.length;
        details.append(
          course ? folderIcon(course) : icon(ICONS.folder()),
          h('div', { class: 'details-text' },
            h('strong', { text: course ? course.name : 'Courses' }),
            h('span', { class: 'meta', text: `${n} item${n === 1 ? '' : 's'} · ${isSmall() ? 'tap' : 'double-click'} to open` })),
        );
        return;
      }
      if (item.course) {
        details.append(folderIcon(item.course), h('div', { class: 'details-text' },
          h('strong', { text: item.name }), h('span', { class: 'meta', text: 'File folder · ' + item.sub }),
          h('div', { class: 'desc', text: item.course.description || '' })));
        return;
      }
      const p = item.project;
      details.append(icon(item.svg), h('div', { class: 'details-text' },
        h('strong', { text: p.title, dir: 'auto' }),
        h('span', { class: 'meta', text: [TYPE_LABEL[p.type] || 'File', studentsText(p)].filter(Boolean).join(' · ') }),
        h('div', { class: 'desc', text: p.description || '' })));
    }

    function select(item, node) {
      st.selected = item;
      grid.querySelectorAll('.file-item.selected').forEach((n) => n.classList.remove('selected'));
      if (node) node.classList.add('selected');
      openCmd.disabled = !item;
      const shortcut = !!(item && item.project && isShortcut(item.project.type));
      const id = item && item.project && !shortcut ? Drive.id(item.project.url) : null;
      const href = item && item.project ? (shortcut ? safeUrl(item.project.url) : id && Drive.view(id)) : null;
      driveCmd.setAttribute('aria-disabled', href ? 'false' : 'true');
      driveCmd.href = href || '#';
      driveCmd.lastElementChild.textContent = shortcut ? SHORTCUT_TYPES[item.project.type] : 'Open in Google Drive';
      showDetails(item);
    }

    function renderGrid() {
      const q = st.query.trim().toLowerCase();
      const shown = items.filter((it) => !q || it.search.toLowerCase().includes(q));
      grid.replaceChildren();
      for (const it of shown) {
        const node = h('button', { class: 'file-item', type: 'button', role: 'listitem', title: it.name },
          it.course ? folderIcon(it.course) : icon(it.svg),
          h('span', { class: 'name', dir: 'auto' }, wrapLabel(it.name)),
          it.sub ? h('span', { class: 'sub', text: it.sub }) : null);
        bindOpen(node, it.open, () => select(it, node));
        grid.append(node);
      }
      if (!shown.length) grid.append(h('p', { class: 'empty-note', text: q ? 'No items match your search.' : 'This folder is empty.' }));
      count.textContent = `${shown.length} item${shown.length === 1 ? '' : 's'}`;
      select(null);
    }

    openCmd.addEventListener('click', () => st.selected && st.selected.open());
    searchInput.addEventListener('input', () => { st.query = searchInput.value; renderGrid(); });
    content.addEventListener('click', (e) => { if (!e.target.closest('.file-item')) select(null); });

    win.body.replaceChildren(bar, cmdbar, h('div', { class: 'explorer-main' }, nav, content), details);
    renderGrid();
  }

  function navItem(iconNode, label, current, onClick, indent) {
    return h('button', {
      class: 'nav-item' + (current ? ' current' : '') + (indent ? ' indent' : ''),
      type: 'button',
      'aria-current': current ? 'page' : null,
      onclick: onClick,
    }, iconNode, h('span', null, wrapLabel(label)));
  }

  /* ------------------------------------------------------------------ */
  /* File viewers                                                        */
  /* ------------------------------------------------------------------ */
  const VIEWER_SIZE = { video: [860, 600], pdf: [760, 640], image: [780, 600], link: [460, 420], figma: [460, 420] };

  function openProject(courseId, index) {
    const course = courseById(courseId);
    const p = course && course.projects[index];
    if (!p) return null;
    const key = `file:${courseId}:${index}`;
    const existing = WM.find(key);
    if (existing) { WM.restore(existing); return existing; }
    const type = VIEWER_NAME[p.type] ? p.type : 'link';
    const [w, hgt] = VIEWER_SIZE[type];
    return WM.open({
      key,
      kind: isShortcut(type) ? 'shortcut' : type,
      title: p.title,
      icon: ICONS.forType(p.type),
      width: w,
      height: hgt,
      render(body, win) {
        win.state = { courseId, index };
        renderViewer(win);
      },
    });
  }

  function renderViewer(win) {
    const { courseId, index } = win.state;
    const course = courseById(courseId);
    const p = course.projects[index];
    const type = VIEWER_NAME[p.type] ? p.type : 'link';
    win.key = `file:${courseId}:${index}`;
    WM.setTitle(win, `${p.title} - ${VIEWER_NAME[type]}`, ICONS.forType(p.type));

    if (isShortcut(type)) { win.body.replaceChildren(shortcutView(p, type)); return; }

    // siblings of the same type in this course, for previous / next
    const sameType = course.projects.map((q, i) => (q.type === p.type ? i : -1)).filter((i) => i >= 0);
    const pos = sameType.indexOf(index);
    const go = (delta) => {
      const target = sameType[(pos + delta + sameType.length) % sameType.length];
      const other = WM.find(`file:${courseId}:${target}`);
      if (other) { WM.restore(other); return; }
      win.state.index = target;
      Sound.play('click');
      renderViewer(win);
    };
    const multiple = sameType.length > 1;
    const prevBtn = h('button', { class: 'round-btn', type: 'button', 'aria-label': 'Previous', title: 'Previous', html: ICONS.prev(), disabled: !multiple, onclick: () => go(-1) });
    const nextBtn = h('button', { class: 'round-btn', type: 'button', 'aria-label': 'Next', title: 'Next', html: ICONS.next(), disabled: !multiple, onclick: () => go(1) });

    const media = mediaFrame(p);
    const fsBtn = h('button', {
      class: 'big-orb', type: 'button', 'aria-label': 'Full screen', title: 'Full screen', html: ICONS.fullscreen(),
      onclick: () => goFullscreen(media),
    });
    if (!fullscreenSupported()) fsBtn.hidden = true;

    const id = Drive.id(p.url);
    const info = infoStrip(p, id);

    if (type === 'video') {
      win.body.replaceChildren(
        media,
        h('div', { class: 'wmp-bar' },
          h('div', { class: 'wmp-seek', 'aria-hidden': 'true' }),
          h('div', { class: 'wmp-now' }, h('span', { text: 'Now playing' }), h('strong', { text: p.title })),
          h('div', { class: 'wmp-controls' }, prevBtn, fsBtn, nextBtn),
          h('div', { class: 'wmp-right' })),
        info,
      );
    } else if (type === 'pdf') {
      win.body.replaceChildren(
        h('div', { class: 'doc-toolbar' },
          icon(ICONS.pdf()), h('span', { class: 'fname', text: p.title + '.pdf' }),
          multiple ? prevBtn : null, multiple ? nextBtn : null),
        h('div', { class: 'doc-stage' }, media),
        info,
      );
    } else {
      win.body.replaceChildren(
        h('div', { class: 'photo-stage' }, media),
        h('div', { class: 'photo-bar' }, prevBtn, fsBtn, nextBtn),
        info,
      );
    }
  }

  function mediaFrame(p) {
    const id = Drive.id(p.url);
    const box = h('div', { class: 'media' });
    if (!id) {
      box.append(h('div', { class: 'media-empty' },
        icon(ICONS.forType(p.type)),
        h('strong', { text: 'Coming soon ✿' }),
        h('p', { text: 'This project will be uploaded here shortly.' }),
        h('small', { text: 'Organizers: paste the Google Drive link in data.js' })));
      return box;
    }
    box.append(h('iframe', {
      src: Drive.preview(id),
      title: p.title,
      allow: 'autoplay; fullscreen',
      allowfullscreen: true,
      loading: 'lazy',
    }));
    return box;
  }

  function infoStrip(p, driveId) {
    return h('div', { class: 'viewer-info' },
      h('div', { class: 'text' },
        h('strong', { text: p.title, dir: 'auto' }),
        studentsText(p) ? h('span', { class: 'by', text: studentsText(p) }) : null,
        p.description ? h('p', { class: 'desc', text: p.description }) : null),
      driveId ? h('a', { class: 'glossy-btn', href: Drive.view(driveId), target: '_blank', rel: 'noopener', html: ICONS.external() + '<span>Open in Google Drive</span>' }) : null);
  }

  /** Only http(s) addresses are used as links. */
  function safeUrl(url) {
    const s = String(url || '').trim();
    return /^https?:\/\//i.test(s) ? s : null;
  }

  function shortcutView(p, type) {
    const safe = safeUrl(p.url);
    // Long prototype links are noise to visitors: show only the site name for Figma.
    const shown = safe && type === 'figma' ? new URL(safe).hostname.replace(/^www\./, '') : safe;
    return h('div', { class: 'shortcut' },
      icon(ICONS.forType(type)),
      h('h2', { text: p.title }),
      studentsText(p) ? h('span', { class: 'by', text: studentsText(p) }) : null,
      p.description ? h('p', { text: p.description }) : null,
      safe ? h('code', { text: shown }) : h('p', { text: 'Link coming soon ✿' }),
      safe ? h('a', { class: 'glossy-btn primary', href: safe, target: '_blank', rel: 'noopener', html: ICONS.external() }, h('span', { text: SHORTCUT_TYPES[type] })) : null);
  }

  function fullscreenSupported() {
    return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  }
  function goFullscreen(node) {
    const req = node.requestFullscreen || node.webkitRequestFullscreen;
    if (req) req.call(node);
  }

  /* ------------------------------------------------------------------ */
  /* About the IT Major                                                  */
  /* ------------------------------------------------------------------ */
  function openAbout() {
    const a = DATA.about || {};
    return WM.open({
      key: 'about',
      kind: 'about',
      title: 'About the IT Major',
      icon: ICONS.about(),
      width: 660,
      height: 580,
      render(body) {
        body.append(h('div', { class: 'about' },
          h('div', { class: 'about-hero' }, icon(ICONS.about()),
            h('div', null, h('h2', { text: 'About the IT Major' }), a.tagline ? h('p', { text: a.tagline }) : null)),
          h('div', { class: 'about-body' },
            a.intro ? h('p', { text: a.intro }) : null,
            a.specs && a.specs.length ? [
              h('h3', { text: 'System' }),
              h('dl', { class: 'specs' }, a.specs.map(([k, v]) => [h('dt', { text: k }), h('dd', { text: v })])),
            ] : null,
            studyPlanSection(SITE.studyPlan),
            (a.sections || []).map((s) => [
              h('h3', { text: s.title }),
              h('ul', null, (s.items || []).map((it) => h('li', { text: it }))),
            ]))));
      },
    });
  }

  /** "Study Plan": one collapsible row per level, each with a Code / Course / Credits table. */
  function studyPlanSection(plan) {
    if (!Array.isArray(plan) || !plan.length) return null;
    return [
      h('h3', { text: 'Study Plan' }),
      h('div', { class: 'plan' }, plan.map((lvl) => {
        const courses = lvl.courses || [];
        const total = courses.reduce((sum, c) => sum + (Number(c.credits) || 0), 0);
        const n = courses.length;
        return h('details', { class: 'plan-level' },
          h('summary', null,
            h('span', { class: 'plan-name', text: lvl.level }),
            h('span', { class: 'plan-meta', text: `${n} course${n === 1 ? '' : 's'} · ${total} credit${total === 1 ? '' : 's'}` })),
          h('table', { class: 'plan-table' },
            h('thead', null, h('tr', null,
              h('th', { scope: 'col', text: 'Code' }), h('th', { scope: 'col', text: 'Course' }), h('th', { scope: 'col', class: 'num', text: 'Credits' }))),
            h('tbody', null, courses.map((c) => h('tr', null,
              h('td', { class: 'code', text: c.code || '—' }), h('td', { text: c.name }), h('td', { class: 'num', text: String(c.credits) })))),
            h('tfoot', null, h('tr', null,
              h('td', { colspan: '2', text: 'Total credits' }), h('td', { class: 'num', text: String(total) })))));
      })),
    ];
  }

  /* ------------------------------------------------------------------ */
  /* Recycle Bin easter egg                                              */
  /* ------------------------------------------------------------------ */
  const Bin = { full: true, iconNodes: new Set() };

  function setBinFull(full) {
    Bin.full = full;
    for (const n of Bin.iconNodes) n.innerHTML = ICONS.recycle(full);
  }

  function openRecycleBin() {
    const cfg = DATA.recycleBin || {};
    const allItems = cfg.items || [];
    return WM.open({
      key: 'recycle',
      kind: 'explorer',
      title: 'Recycle Bin',
      icon: ICONS.recycle(true),
      width: 700,
      height: 470,
      render(body, win) {
        const grid = h('div', { class: 'file-grid', role: 'list' });
        const details = h('div', { class: 'details', 'aria-live': 'polite' });
        const count = h('span', { class: 'count' });
        let items = [];

        const showDetails = (it) => {
          details.replaceChildren(icon(it ? ICONS.bug() : ICONS.recycle(Bin.full)), h('div', { class: 'details-text' },
            h('strong', { text: it ? it.name : 'Recycle Bin' }),
            h('span', { class: 'meta', text: it ? it.message : `${items.length} item${items.length === 1 ? '' : 's'}` })));
        };
        const fill = (list) => {
          items = list;
          grid.replaceChildren();
          for (const it of items) {
            const node = h('button', { class: 'file-item', type: 'button', role: 'listitem', title: it.name },
              icon(ICONS.bug()), h('span', { class: 'name', text: it.name }));
            bindOpen(node,
              () => showDialog({ title: it.name, message: it.message, svg: ICONS.bug() }),
              () => {
                grid.querySelectorAll('.selected').forEach((n) => n.classList.remove('selected'));
                node.classList.add('selected');
                showDetails(it);
              });
            grid.append(node);
          }
          if (!items.length) grid.append(h('p', { class: 'empty-note', text: 'The Recycle Bin is empty… for now.' }));
          count.textContent = `${items.length} item${items.length === 1 ? '' : 's'}`;
          showDetails(null);
          setBinFull(items.length > 0);
        };

        const emptyBtn = h('button', { class: 'cmd', type: 'button', text: 'Empty the Recycle Bin' });
        const restoreBtn = h('button', { class: 'cmd', type: 'button', text: 'Restore all items' });
        emptyBtn.addEventListener('click', () => {
          if (!items.length) return;
          showDialog({
            title: 'Delete multiple items',
            message: `Are you sure you want to permanently delete these ${items.length} items?`,
            svg: ICONS.recycle(true),
            buttons: [
              { label: 'Yes', primary: true, action: () => {
                grid.querySelectorAll('.file-item').forEach((n, i) => { n.style.animationDelay = i * 60 + 'ms'; n.classList.add('vanish'); });
                setTimeout(() => {
                  fill([]);
                  setTimeout(() => {
                    showDialog({ title: 'Recycle Bin', message: cfg.emptyMessage || 'The bugs came back.', svg: ICONS.bug() });
                    if (WM.wins.includes(win)) fill(allItems); else setBinFull(true);
                  }, 1400);
                }, 450 + items.length * 60);
              } },
              { label: 'No' },
            ],
          });
        });
        restoreBtn.addEventListener('click', () => showDialog({ title: 'Recycle Bin', message: cfg.restoreMessage || 'Restored.', svg: ICONS.bug() }));

        body.append(
          h('div', { class: 'explorer-bar' },
            h('div', { class: 'address' }, icon(ICONS.recycle(true)), h('span', { class: 'address-text' }, h('bdi', { text: 'C:\\$Recycle.Bin' })))),
          h('div', { class: 'cmdbar' }, emptyBtn, restoreBtn, h('span', { class: 'spacer' }), count),
          h('div', { class: 'explorer-main' }, h('div', { class: 'explorer-content' }, grid)),
          details,
        );
        fill(allItems);
      },
    });
  }

  /* ------------------------------------------------------------------ */
  /* Desktop icons                                                       */
  /* ------------------------------------------------------------------ */
  function buildDesktop() {
    $('#brand-major').textContent = SITE.major;
    $('#brand-event').textContent = SITE.university ? `${SITE.event} · ${SITE.university}` : SITE.event;

    const list = $('#desktop-icons');
    const entries = [
      { label: 'Welcome.txt', node: icon(ICONS.notepad()), open: openWelcome },
      ...COURSES.map((c) => ({ label: c.name, node: folderIcon(c), open: () => openFolder(c.id) })),
      // Opens the shared Drive folder in a new tab (set SITE_DATA.site.allFilesUrl in data.js).
      safeUrl(SITE.allFilesUrl) && {
        label: 'Browse all files',
        node: icon(ICONS.folderLink()),
        open: () => { Sound.play('open'); window.open(safeUrl(SITE.allFilesUrl), '_blank', 'noopener'); },
      },
      { label: 'About the IT Major', node: icon(ICONS.about()), open: openAbout },
      { label: 'Recycle Bin', node: icon(ICONS.recycle(Bin.full)), open: openRecycleBin, bin: true },
    ];
    for (const e of entries.filter(Boolean)) {
      if (e.bin) Bin.iconNodes.add(e.node);
      const btn = h('button', { class: 'desk-icon', type: 'button' }, e.node, h('span', { class: 'label' }, wrapLabel(e.label)));
      bindOpen(btn, () => { clearSelection(); e.open(); }, () => {
        clearSelection();
        btn.classList.add('selected');
      });
      list.append(h('li', null, btn));
    }
    function clearSelection() { list.querySelectorAll('.selected').forEach((n) => n.classList.remove('selected')); }
    $('#desktop').addEventListener('pointerdown', (e) => {
      if (!e.target.closest('.desk-icon')) clearSelection();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Start menu                                                          */
  /* ------------------------------------------------------------------ */
  const startMenu = $('#start-menu');
  const startBtn = $('#start-btn');

  function smItem(iconNode, title, sub, action) {
    return h('li', null, h('button', {
      class: 'sm-item', type: 'button',
      onclick: () => { closeStart(); action(); },
    }, iconNode, h('span', { class: 'txt' }, h('strong', { dir: 'auto' }, wrapLabel(title)), sub ? h('small', { text: sub }) : null)));
  }

  function buildStartMenu() {
    const list = h('ul', { class: 'sm-list', 'aria-label': 'Programs' });
    const search = h('input', { type: 'search', placeholder: 'Search projects…', 'aria-label': 'Search projects' });

    const renderDefault = () => {
      list.replaceChildren(...[
        h('li', { class: 'heading', text: 'Courses' }),
        COURSES.map((c) => smItem(folderIcon(c), c.name, `${c.projects.length} project${c.projects.length === 1 ? '' : 's'}`, () => openFolder(c.id))),
        h('li', { class: 'sep', role: 'separator' }),
        smItem(icon(ICONS.about()), 'About the IT Major', 'What the major is all about', openAbout),
        smItem(icon(ICONS.notepad()), 'Welcome.txt', 'How to use this desktop', openWelcome),
      ].flat());
    };
    const renderResults = (q) => {
      const hits = [];
      for (const c of COURSES) {
        if (c.name.toLowerCase().includes(q)) hits.push(smItem(folderIcon(c), c.name, 'Course folder', () => openFolder(c.id)));
        c.projects.forEach((p, i) => {
          const hay = [p.title, studentsText(p), p.description, c.name].join(' ').toLowerCase();
          if (hay.includes(q)) hits.push(smItem(icon(ICONS.forType(p.type)), p.title, c.name, () => openProject(c.id, i)));
        });
      }
      list.replaceChildren(h('li', { class: 'heading', text: `Results (${hits.length})` }),
        ...(hits.length ? hits : [h('li', { class: 'empty-note', text: 'Nothing found. Try another word.' })]));
    };
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      if (q) renderResults(q); else renderDefault();
    });
    search.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { const first = list.querySelector('.sm-item'); if (first) first.click(); }
    });

    const link = (label, action) => h('button', { class: 'sm-link', type: 'button', text: label, onclick: () => { closeStart(); action(); } });

    startMenu.append(
      h('div', { class: 'sm-left' }, list, h('label', { class: 'sm-search' }, search, h('span', { html: ICONS.search() }))),
      h('div', { class: 'sm-right' },
        h('div', { class: 'sm-avatar', html: ICONS.about() }),
        h('div', { class: 'sm-user', text: 'Visitor' }),
        link('Courses', () => openFolder('root')),
        link('About the IT Major', openAbout),
        link('Welcome.txt', openWelcome),
        link('Recycle Bin', openRecycleBin),
        h('div', { class: 'sm-spacer' }),
        h('button', { class: 'sm-shutdown', type: 'button', html: ICONS.power() + '<span>Shut down</span>', onclick: shutdown })),
    );
    startMenu._reset = () => { search.value = ''; renderDefault(); };
    startMenu._search = search;
    renderDefault();
  }

  function openStart() {
    startMenu._reset();
    startMenu.hidden = false;
    startBtn.setAttribute('aria-expanded', 'true');
    Sound.play('menu');
    if (!isSmall() && window.matchMedia('(hover: hover)').matches) startMenu._search.focus();
  }
  function closeStart() {
    if (startMenu.hidden) return;
    startMenu.hidden = true;
    startBtn.setAttribute('aria-expanded', 'false');
  }

  /* ------------------------------------------------------------------ */
  /* Taskbar: start, sound, full screen, clock, show desktop             */
  /* ------------------------------------------------------------------ */
  function renderSoundButton() {
    const btn = $('#sound-btn');
    btn.innerHTML = Sound.muted ? ICONS.soundOff() : ICONS.soundOn();
    btn.setAttribute('aria-pressed', String(Sound.muted));
    btn.setAttribute('aria-label', Sound.muted ? 'Unmute sounds' : 'Mute sounds');
    btn.title = Sound.muted ? 'Sounds off' : 'Sounds on';
  }

  function buildTaskbar() {
    startBtn.innerHTML = ICONS.orb();
    startBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (startMenu.hidden) openStart(); else closeStart();
    });
    document.addEventListener('pointerdown', (e) => {
      if (!startMenu.hidden && !startMenu.contains(e.target) && !startBtn.contains(e.target)) closeStart();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !startMenu.hidden) { closeStart(); startBtn.focus(); }
    });

    renderSoundButton();
    $('#sound-btn').addEventListener('click', () => Sound.setMuted(!Sound.muted));

    const fsBtn = $('#fullscreen-btn');
    if (!fullscreenSupported()) fsBtn.hidden = true;
    fsBtn.innerHTML = ICONS.fullscreen();
    fsBtn.addEventListener('click', () => {
      if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else goFullscreen(document.documentElement);
    });

    $('#show-desktop').addEventListener('click', () => {
      const visible = WM.wins.filter((w) => !w.minimized);
      if (visible.length) visible.forEach((w) => WM.minimize(w, true));
      Sound.play('minimize');
    });

    const time = $('#clock-time');
    const date = $('#clock-date');
    const clock = $('#clock');
    const tick = () => {
      const now = new Date();
      time.textContent = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
      date.textContent = now.toLocaleDateString([], { day: 'numeric', month: 'numeric', year: 'numeric' });
      clock.title = now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------ */
  /* Boot and shut down                                                  */
  /* ------------------------------------------------------------------ */
  function boot() {
    const el = $('#boot');
    const fill = $('#boot-fill');
    el.hidden = false;
    el.classList.remove('done');
    fill.style.width = '0%';

    const skip = /[?&]noboot\b/.test(location.search);
    const total = skip ? 0 : mqReduced.matches ? 600 : 2400;
    let progress = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      fill.style.width = '100%';
      setTimeout(() => {
        el.classList.add('done');
        setTimeout(() => { el.hidden = true; }, 500);
        openWelcome();
        Sound.play('startup', { onlyIfUnlocked: true });
      }, skip ? 0 : 250);
    };
    if (skip) { finish(); return; }

    const step = () => {
      if (finished) return;
      progress = Math.min(100, progress + 6 + Math.random() * 16);
      fill.style.width = progress + '%';
      if (progress >= 100) finish();
      else setTimeout(step, total / 9 * (0.5 + Math.random()));
    };
    setTimeout(step, 200);
    el.addEventListener('click', finish, { once: true });
  }

  function shutdown() {
    closeStart();
    Sound.play('shutdown');
    const s = $('#shutdown');
    s.classList.remove('bye');
    s.hidden = false;
    setTimeout(() => {
      WM.closeAll();
      setBinFull(true);
      s.classList.add('bye');
      $('#power-on').focus();
    }, 1700);
  }

  function initShutdown() {
    $('#bye-title').textContent = SITE.shutdownTitle || 'See you next semester!';
    $('#bye-sub').textContent = SITE.shutdownSubtitle || '';
    $('.power-icon').innerHTML = ICONS.power();
    $('#power-on').addEventListener('click', () => {
      Sound.context(); // unlock audio so the startup chime can play
      $('#shutdown').hidden = true;
      boot();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Start                                                               */
  /* ------------------------------------------------------------------ */
  $('#boot-orb').innerHTML = ICONS.orb();
  $('#boot-major').textContent = SITE.major;
  $('#boot-sub').textContent = SITE.event;
  document.title = `${SITE.major} · ${SITE.event}`;

  buildDesktop();
  buildStartMenu();
  buildTaskbar();
  initShutdown();
  boot();

  // A tiny API for the browser console.
  window.ITDay = { openFolder, openProject, openWelcome, openAbout, openRecycleBin, shutdown, Drive };
})();
