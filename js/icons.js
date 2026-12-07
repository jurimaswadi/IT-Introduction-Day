/* Hand-drawn SVG icons. Gradients (url(#g-…)) are defined once in index.html. */
(function () {
  'use strict';

  const svg = (body, viewBox = '0 0 48 48') =>
    `<svg viewBox="${viewBox}" aria-hidden="true" focusable="false">${body}</svg>`;

  const ui = (body) =>
    svg(body, '0 0 24 24').replace('<svg ', '<svg fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ');

  window.ICONS = {
    folder: () => svg(`
      <path d="M4 12a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="url(#g-folder-back)" stroke="#d9a63c"/>
      <rect x="9" y="12" width="29" height="19" rx="1.5" fill="#fff" stroke="#f2bfd3" transform="rotate(-5 24 21)"/>
      <rect x="11" y="15" width="28" height="17" rx="1.5" fill="#ffe1ee" stroke="#f5b9d0"/>
      <path d="M3 20a3 3 0 0 1 3-3h36a3 3 0 0 1 3 3l-1.6 18.3a3 3 0 0 1-3 2.7H7.6a3 3 0 0 1-3-2.7z" fill="url(#g-folder-front)" fill-opacity=".95" stroke="#dfae42"/>
      <path d="M6.5 19.6h35" stroke="#fff" stroke-opacity=".85" stroke-linecap="round"/>`),

    /* Folder with a "goes to the web" arrow badge: the Browse all files shortcut. */
    folderLink: () => svg(`
      <path d="M4 12a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="url(#g-folder-back)" stroke="#d9a63c"/>
      <rect x="10" y="14" width="28" height="17" rx="1.5" fill="#e3f1ff" stroke="#a9d4fb"/>
      <path d="M3 20a3 3 0 0 1 3-3h36a3 3 0 0 1 3 3l-1.6 18.3a3 3 0 0 1-3 2.7H7.6a3 3 0 0 1-3-2.7z" fill="url(#g-folder-front)" fill-opacity=".95" stroke="#dfae42"/>
      <path d="M6.5 19.6h35" stroke="#fff" stroke-opacity=".85" stroke-linecap="round"/>
      <circle cx="36.5" cy="36.5" r="8.5" fill="#7db9ee" stroke="#fff" stroke-width="2"/>
      <path d="M33.1 39.9l6.6-6.6M34.9 33.3h4.8v4.8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),

    /* Prototype shortcut for "figma" projects: a phone frame with a tap cursor.
       Deliberately not the Figma logo. */
    figma: () => svg(`
      <rect x="4" y="4" width="40" height="40" rx="10" fill="url(#g-proto)" stroke="#c98fd8"/>
      <rect x="15" y="9" width="18" height="30" rx="3.5" fill="#fff" stroke="#b47cc8" stroke-width="1.4"/>
      <rect x="18" y="14" width="12" height="7" rx="1.5" fill="#ffd3e4"/>
      <rect x="18" y="23.5" width="12" height="2.2" rx="1.1" fill="#d9c2f0"/>
      <rect x="18" y="27.5" width="8" height="2.2" rx="1.1" fill="#d9c2f0"/>
      <path d="M22 35.5h4" stroke="#b47cc8" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M29 26.5l9.5 4-4 1.6 2.6 4.4-2 1.2-2.6-4.4-3 3z" fill="#f896bb" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/>`),

    notepad: () => svg(`
      <rect x="9" y="5" width="30" height="38" rx="3" fill="url(#g-paper)" stroke="#e2a6c0"/>
      <path d="M14 17h20M14 22h20M14 27h20M14 32h13" stroke="#a6cff6" stroke-width="2" stroke-linecap="round"/>
      <rect x="9" y="5" width="30" height="7" rx="3" fill="url(#g-pink)" stroke="#e2a6c0"/>
      <g fill="#fff" stroke="#d27ea3"><circle cx="15" cy="5" r="1.8"/><circle cx="21" cy="5" r="1.8"/><circle cx="27" cy="5" r="1.8"/><circle cx="33" cy="5" r="1.8"/></g>`),

    recycle: (full = true) => svg(`
      ${full ? `
      <path d="M14 12l3.5-7 6 4.5z" fill="#ffb3cf" stroke="#e48bb0"/>
      <path d="M23 11l7-6.5 3.2 7z" fill="#fff1b5" stroke="#e5c55a"/>
      <circle cx="29" cy="9.5" r="3.4" fill="#fff" stroke="#9cc7ef"/>` : ''}
      <path d="M11 14h26l-2.4 26.6a3 3 0 0 1-3 2.7H16.4a3 3 0 0 1-3-2.7z" fill="url(#g-glass)" stroke="#86b6e4"/>
      <rect x="8.5" y="10.5" width="31" height="5" rx="2.5" fill="#e3f1ff" stroke="#86b6e4"/>
      <path d="M18 19l1 20M24 19v20M30 19l-1 20" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".95"/>`),

    video: () => svg(`
      <rect x="5" y="9" width="38" height="30" rx="5" fill="url(#g-pink)" stroke="#e07ca6"/>
      <g fill="#fff" opacity=".85"><rect x="9" y="11.5" width="4" height="3" rx="1"/><rect x="17" y="11.5" width="4" height="3" rx="1"/><rect x="27" y="11.5" width="4" height="3" rx="1"/><rect x="35" y="11.5" width="4" height="3" rx="1"/>
      <rect x="9" y="33.5" width="4" height="3" rx="1"/><rect x="17" y="33.5" width="4" height="3" rx="1"/><rect x="27" y="33.5" width="4" height="3" rx="1"/><rect x="35" y="33.5" width="4" height="3" rx="1"/></g>
      <circle cx="24" cy="24" r="8" fill="#fff"/>
      <path d="M21.8 20v8l6.6-4z" fill="#e8749f"/>`),

    pdf: () => svg(`
      <path d="M11 4h18l9 9v29a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="url(#g-paper)" stroke="#e2a6c0"/>
      <path d="M29 4v7a2 2 0 0 0 2 2h7" fill="#ffe1ee" stroke="#e2a6c0"/>
      <path d="M14 16h10M14 20h16M14 39h18" stroke="#f3c4d7" stroke-width="1.6" stroke-linecap="round"/>
      <rect x="5" y="24" width="27" height="11" rx="3" fill="#f28db5"/>
      <text x="18.5" y="32.4" text-anchor="middle" font-size="8" font-weight="700" fill="#fff" font-family="Segoe UI, Arial, sans-serif">PDF</text>`),

    image: () => svg(`
      <rect x="5" y="8" width="38" height="32" rx="4" fill="#fff" stroke="#9cc4ea"/>
      <rect x="8" y="11" width="32" height="26" rx="2" fill="url(#g-sky)"/>
      <circle cx="31" cy="18" r="4" fill="#fff1b5" stroke="#efcf62"/>
      <path d="M8 32l8-8 6.5 6.5 5-4 12.5 9.5V37H8z" fill="#ffb3cf"/>
      <path d="M8 37v-2.5l8.5-5.5 7.5 5 6-3 10 6z" fill="#f78fb8"/>`),

    link: () => svg(`
      <circle cx="23" cy="23" r="17" fill="url(#g-blue)" stroke="#7aaee2"/>
      <path d="M6 23h34M23 6c-6.5 5-6.5 29 0 34M23 6c6.5 5 6.5 29 0 34M9 14h28M9 32h28" stroke="#fff" stroke-width="1.5" fill="none" opacity=".9"/>
      <circle cx="36" cy="36" r="8.5" fill="#f896bb" stroke="#fff" stroke-width="2"/>
      <path d="M32.6 39.4l6.6-6.6M34.4 32.8h4.8v4.8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),

    about: () => svg(`
      <rect x="5" y="7" width="38" height="27" rx="3.5" fill="#fff" stroke="#c98fae"/>
      <rect x="8" y="10" width="32" height="21" rx="1.8" fill="url(#g-screen)"/>
      <path d="M24 27.5c-5.2-3.4-7.6-6.1-7.6-8.8a3.7 3.7 0 0 1 7.6-1.6 3.7 3.7 0 0 1 7.6 1.6c0 2.7-2.4 5.4-7.6 8.8z" fill="#fff"/>
      <path d="M19.5 34h9l2 6h-13z" fill="#f6dce8" stroke="#c98fae"/>
      <rect x="13" y="40" width="22" height="3.5" rx="1.75" fill="#f6dce8" stroke="#c98fae"/>`),

    file: () => svg(`
      <path d="M12 4h17l8 8v30a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="url(#g-paper)" stroke="#c9a9c0"/>
      <path d="M29 4v6a2 2 0 0 0 2 2h6" fill="#f3e6ef" stroke="#c9a9c0"/>
      <path d="M15 20h16M15 25h16M15 30h10" stroke="#e3cddb" stroke-width="1.8" stroke-linecap="round"/>`),

    bug: () => svg(`
      <path d="M12 4h17l8 8v30a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="url(#g-paper)" stroke="#c9a9c0"/>
      <path d="M29 4v6a2 2 0 0 0 2 2h6" fill="#f3e6ef" stroke="#c9a9c0"/>
      <g stroke="#8a5a76" stroke-width="1.4" stroke-linecap="round"><path d="M18 24l-3-2M18 29h-3.5M18.5 33l-3 2M29 24l3-2M29 29h3.5M28.5 33l3 2M21.5 20l-1.5-2.5M25.5 20l1.5-2.5"/></g>
      <ellipse cx="23.5" cy="29" rx="6" ry="7.5" fill="#f896bb" stroke="#8a5a76" stroke-width="1.2"/>
      <circle cx="23.5" cy="21.5" r="3.2" fill="#8a5a76"/>
      <path d="M23.5 22.5v13" stroke="#8a5a76" stroke-width="1"/>`),

    orb: () => svg(`
      <path d="M12 2.2c.9 5.6 3.5 8.6 9.6 9.8-6.1 1.2-8.7 4.2-9.6 9.8-.9-5.6-3.5-8.6-9.6-9.8 6.1-1.2 8.7-4.2 9.6-9.8z" fill="#fff"/>
      <path d="M19.2 2.8c.3 1.7 1 2.5 2.6 2.8-1.6.3-2.3 1.1-2.6 2.8-.3-1.7-1-2.5-2.6-2.8 1.6-.3 2.3-1.1 2.6-2.8z" fill="#fff9dd"/>`, '0 0 24 24'),

    soundOn: () => ui(`<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>`),
    soundOff: () => ui(`<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>`),
    fullscreen: () => ui(`<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>`),
    power: () => ui(`<path d="M12 3.5v8"/><path d="M6.6 7a7.5 7.5 0 1 0 10.8 0"/>`),
    search: () => ui(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>`),
    back: () => ui(`<path d="M19 12H5M11 6l-6 6 6 6"/>`),
    up: () => ui(`<path d="M12 19V5M6 11l6-6 6 6"/>`),
    prev: () => ui(`<path d="M18 6v12L9 12z" fill="currentColor"/><path d="M6 6v12"/>`),
    next: () => ui(`<path d="M6 6v12l9-6z" fill="currentColor"/><path d="M18 6v12"/>`),
    external: () => ui(`<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>`),
    min: () => ui(`<path d="M7 16h10"/>`),
    max: () => ui(`<rect x="6" y="6" width="12" height="12" rx="1"/>`),
    restore: () => ui(`<rect x="5" y="9" width="10" height="10" rx="1"/><path d="M9 9V5h10v10h-4"/>`),
    close: () => ui(`<path d="M7 7l10 10M17 7L7 17"/>`),
  };

  /* Icon for a project type. */
  window.ICONS.forType = (type) => {
    const fn = window.ICONS[type];
    return fn && ['video', 'pdf', 'image', 'link', 'figma'].includes(type) ? fn() : window.ICONS.file();
  };
})();
