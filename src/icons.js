// Spójny zestaw ikonek SVG (currentColor)
const wrap = (body, vb = '0 0 24 24') =>
  `<svg class="ico" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

const PAW_PATH = '<ellipse cx="16" cy="21.2" rx="7.5" ry="6.1" fill="currentColor" stroke="none"/><ellipse cx="7.4" cy="13.4" rx="3.1" ry="4.1" fill="currentColor" stroke="none" transform="rotate(-18 7.4 13.4)"/><ellipse cx="12.9" cy="7.3" rx="3.1" ry="4.2" fill="currentColor" stroke="none" transform="rotate(-6 12.9 7.3)"/><ellipse cx="19.1" cy="7.3" rx="3.1" ry="4.2" fill="currentColor" stroke="none" transform="rotate(6 19.1 7.3)"/><ellipse cx="24.6" cy="13.4" rx="3.1" ry="4.1" fill="currentColor" stroke="none" transform="rotate(18 24.6 13.4)"/>';

export const ICONS = {
  paw: `<svg class="ico ico-paw" viewBox="0 0 32 32" fill="none" aria-hidden="true">${PAW_PATH}</svg>`,
  dog: wrap('<path d="M4 10.5 6 6l3 1.5h6L18 6l2 4.5-.8 4.2a4.7 4.7 0 0 1-4.4 3.8H9.2a4.7 4.7 0 0 1-4.4-3.8L4 10.5Z"/><circle cx="9.6" cy="14" r=".85" fill="currentColor" stroke="none"/><circle cx="14.4" cy="14" r=".85" fill="currentColor" stroke="none"/><path d="M10.3 17.2h3.4l-.8 1.5h-1.8l-.8-1.5Z" fill="currentColor" stroke="none"/><path d="M12 17.5v1.8"/>'),
  ads: wrap('<rect x="8" y="3" width="8" height="4" rx="1.2"/><path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M8 11h8M8 15h5.5"/>'),
  upgrade: wrap('<circle cx="12" cy="12" r="9"/><path d="M12 16.5V7.8M8.3 11.2 12 7.5l3.7 3.7"/>'),
  help: wrap('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.55 2.55 0 1 1 4.1 2c-.9.6-1.6 1.1-1.6 2.3"/><circle cx="12" cy="17.1" r=".85" fill="currentColor" stroke="none"/>'),
  soundOn: wrap('<path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5H4Z"/><path d="M15.4 9.2a4.1 4.1 0 0 1 0 5.6M17.9 6.7a7.6 7.6 0 0 1 0 10.6"/>'),
  soundOff: wrap('<path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5H4Z"/><path d="m15.8 9.6 4.7 4.8m0-4.8-4.7 4.8"/>'),
  close: wrap('<path d="M6 6l12 12M18 6 6 18"/>'),
  arrow: wrap('<path d="M4 12h15M13 6l6 6-6 6"/>'),
  warn: wrap('<path d="M12 3.8 21.6 20H2.4L12 3.8Z"/><path d="M12 9.6v4.6"/><circle cx="12" cy="16.9" r=".8" fill="currentColor" stroke="none"/>'),
  pin: wrap('<path d="M12 21s7-5.8 7-11.4A7 7 0 0 0 5 9.6C5 15.2 12 21 12 21Z"/><circle cx="12" cy="9.6" r="2.5"/>'),
  check: wrap('<path d="m4.5 12.5 5 5L19.5 6.5"/>'),
  reset: wrap('<path d="M4 4v6h6"/><path d="M5.4 15a7.5 7.5 0 1 0 1.7-7.9L4 10"/>'),
  flag: wrap('<path d="M5 21V4M5 4h11l-2 3.6L16 11H5"/>'),
  clock: wrap('<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>'),
  heart: wrap('<path d="M12 20.2S4 15.6 4 9.6a4.2 4.2 0 0 1 8-1.6 4.2 4.2 0 0 1 8 1.6c0 6-8 10.6-8 10.6Z"/>'),
  wallet: wrap('<path d="M3.5 8.5A2.5 2.5 0 0 1 6 6h11.5A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5v-8Z"/><path d="M15 11.5h5v3h-5a1.5 1.5 0 0 1 0-3Z"/>'),
  clean: wrap('<path d="M9 3.5h6l1 3.2H8L9 3.5Z"/><path d="M8.2 6.7h7.6l1 11.1a2 2 0 0 1-2 2.2H9.2a2 2 0 0 1-2-2.2l1-11.1Z"/><path d="M10 10.5v5.5M14 10.5v5.5"/>'),
  menu: wrap('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  sparkle: wrap('<path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18l-1.8-5.4L4.5 10.8 10.2 9 12 3.5Z"/><path d="m18.6 16.4.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/>'),
  coin: wrap('<circle cx="12" cy="12" r="8.6"/><path d="M14.7 9.4c-.6-.8-1.6-1.2-2.8-1.2-1.6 0-2.7.8-2.7 2 0 2.9 5.8 1.3 5.8 4.2 0 1.3-1.2 2.2-3.1 2.2-1.3 0-2.4-.5-3.1-1.4M12 6.6v10.8"/>'),
};
