// One cat per zodiac sign, drawn in the two-ink linocut style of /portal/img/domains/fortune.
window.ZODIAC_CATS = (() => {
  "use strict";
  const C = "#F2E8D0", G = "#D9A941", R = "#B9563A", K = "#1C1020", W = "#7FA8C9";
  const line = (d, color, width) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const EYES = {
    open: `<circle cx="-11" cy="0" r="4.6" fill="${K}"/><circle cx="11" cy="0" r="4.6" fill="${K}"/><circle cx="-9.500" cy="-1.500" r="1.600" fill="${C}"/><circle cx="12.500" cy="-1.500" r="1.600" fill="${C}"/>`,
    keen: `<path d="M-19-5l14 4c-2 7-12 7-14-4zM19-5l-14 4c2 7 12 7 14-4z" fill="${K}"/>`,
    soft: line("M-18 1c3-6 10-6 13 0M5 1c3-6 10-6 13 0", K, 2.8),
    shut: line("M-18-2c3 6 10 6 13 0M5-2c3 6 10 6 13 0", K, 2.8),
  };
  const ears = `<path d="M-28-6l-2-28 18 13zM28-6l2-28-18 13z" fill="${C}"/>`;
  const face = (eyes, fill = C) => `<path d="M-30 4c-2-15 8-25 30-25S32-11 30 4C27 18 15 24 0 24S-27 18-30 4z" fill="${fill}"/>${EYES[eyes]}<path d="M-4 8h8l-4 5z" fill="${R}"/>${line("M0 13c-2 4-7 4-9 1M0 13c2 4 7 4 9 1M-24 8l-13-3M-24 12l-12 3M24 8l13-3M24 12l12 3", K, 1.9)}`;
  const cat = (eyes) => ears + face(eyes);
  const at = (x, y, s, art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
  const fish = (x, y, flip, color) => `<g transform="translate(${x} ${y}) scale(${flip} 1)"><path d="M-13 0c6-9 17-9 23 0-6 9-17 9-23 0z" fill="${color}"/><path d="M-11 0l-9-7v14z" fill="${color}"/><circle cx="4" cy="-1.500" r="1.500" fill="${K}"/></g>`;
  const ART = {
    aries: at(0, 6, 1, cat("keen")) + line("M-13-17c-10-12-28-8-28 6 0 11 14 12 15 3 0-5-6-5-7-2M13-17c10-12 28-8 28 6 0 11-14 12-15 3 0-5 6-5 7-2", G, 6),
    taurus: at(0, 8, 1, cat("shut")) + `<path d="M-15-14c-16 0-26-8-25-26 5 10 14 14 28 13zM15-14c16 0 26-8 25-26-5 10-14 14-28 13z" fill="${G}"/>` + line("M-4 23a5 5 0 1 0 8 0", G, 2.8),
    gemini: at(-19, 2, .72, cat("open")) + at(20, 12, .72, ears.replaceAll(C, G) + face("soft", G)),
    cancer: at(0, 4, .9, cat("soft")) + `<path d="M-46 20c-6-16 2-28 12-27-4 6-3 9 2 10 6-1 7-5 5-10 9 8 7 23-6 28zM46 20c6-16-2-28-12-27 4 6 3 9-2 10-6-1-7-5-5-10-9 8-7 23 6 28z" fill="${R}"/>` + line("M-33 22l14 14M33 22L19 36", R, 7),
    leo: `<path d="M0-44l11 9 14-5 5 13 14 5-3 14 7 12-11 9-2 14-14 2L10 40 0 34l-10 6-11-11-14-2-2-14-11-9 7-12-3-14 14-5 5-13 14 5z" fill="${R}"/><path d="M0-34l9 7 11-3 4 10 11 4-2 11 5 10-8 7-3 11-11 2-8 8-8-5-8 5-8-8-11-2-3-11-8-7 5-10-2-11 11-4 4-10 11 3z" fill="${G}"/>` + at(0, 3, .82, face("keen")),
    virgo: at(-4, 7, .98, cat("shut")) + line("M34 40C40 18 38-6 30-30", G, 3.5) + [[-24, 1], [-14, 1], [-4, 1], [-19, -1], [-9, -1]].map(([y, side]) => `<path d="M${33 + (y + 30) * .1} ${y}c${side * 3}-9 ${side * 10}-11 ${side * 13}-10 ${-side} 7 ${-side * 5} 12 ${-side * 13} 10z" fill="${G}"/>`).join("") + `<circle cx="-22" cy="-16" r="4" fill="${G}"/><g fill="${R}"><circle cx="-22" cy="-23" r="4"/><circle cx="-29" cy="-17" r="4"/><circle cx="-15" cy="-17" r="4"/><circle cx="-26" cy="-10" r="4"/><circle cx="-18" cy="-10" r="4"/></g>`,
    libra: at(0, 14, .88, cat("open")) + line("M0-14v-26M-34-36h68", G, 3.5) + line("M-34-36l-9 18M-34-36l9 18M34-36l-9 18M34-36l9 18", G, 1.8) + `<path d="M-46-18h24c-1 9-6 12-12 12s-11-3-12-12zM22-18h24c-1 9-6 12-12 12s-11-3-12-12z" fill="${G}"/><circle cx="0" cy="-41" r="4" fill="${R}"/>`,
    scorpio: at(-5, 9, .96, cat("keen")) + line("M22 34c22 0 26-20 20-36-5-14-18-22-30-22", R, 8) + `<path d="M14-33c-12-3-18 5-15 15 5-6 11-6 17-3z" fill="${G}"/><g fill="${G}"><circle cx="40" cy="22" r="2.500"/><circle cx="44" cy="8" r="2.500"/><circle cx="39" cy="-7" r="2.500"/><circle cx="28" cy="-18" r="2.500"/></g>`,
    sagittarius: at(-4, 8, .94, cat("open")) + line("M14-42c24 4 34 22 28 46", G, 4) + line("M14-42L42 4", C, 1.4) + line("M-2 6L40-32", R, 3.5) + `<path d="M46-38l-15 3 11 12z" fill="${R}"/>`,
    capricorn: at(0, 6, 1, cat("soft")) + `<path d="M-17-13c-4-12-2-22 5-33 1 13 4 22 7 31zM17-13c4-12 2-22-5-33-1 13-4 22-7 31z" fill="${G}"/><path d="M-7 28c1 8 4 12 7 16 3-4 6-8 7-16-4 2-10 2-14 0z" fill="${G}"/>` + line("M-15-24l6-2M-15-33l5-2M15-24l-6-2M15-33l-5-2", R, 2),
    aquarius: at(0, 13, .9, cat("shut")) + `<path d="M-24-44h30l-3 6c8 4 9 14 2 20h-28c-7-6-6-16 2-20z" fill="${G}"/>` + line("M8-34c14-2 22 6 24 18M8-27c9 0 16 5 18 14", W, 4) + line("M-44 42c6-6 11-6 17 0s11 6 17 0 11-6 17 0 11 6 17 0 11-6 17 0", W, 4),
    pisces: at(0, 2, .84, cat("open")) + fish(-22, -36, 1, G) + fish(24, 38, -1, R) + line("M-4-36c40-2 54 40 30 66", W, 2),
  };
  // A cat on its own, 100 wide.
  const one = (sign) => `<svg viewBox="-50 -50 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${ART[sign]}</svg>`;
  // Two cats under the night sky; the shape between them follows the two elements.
  const SIGN_OF = {
    fire: `<path d="M0-18c10 9 15 17 11 26-3 7-19 7-22 0-2-6 1-9 4-13 1 4 3 5 5 5 1-7-1-11 2-18z" fill="${R}"/>`,
    earth: `<path d="M-19 14L-5-12l8 13 5-7 12 20z" fill="${G}"/>`,
    air: line("M-18-5h24c8 0 8-11 0-11M-18 3h32c8 0 8 11 0 11M-14 11h14", C, 3.6),
    water: `<path d="M0-18c8 11 13 17 13 23 0 16-26 16-26 0 0-6 5-12 13-23z" fill="${W}"/>`,
  };
  const pair = (a, b, ea, eb) => `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="210" fill="#0C1929"/><g fill="${G}">${[[24, 40], [70, 18], [128, 34], [180, 14], [236, 32], [292, 16], [338, 42]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 4 : 2.800}"/>`).join("")}</g>${line("M24 40L70 18l58 16 52-20 56 18 56-16 46 26", G, 1.4)}<path d="M0 210v-22c60-18 120-18 180-6s120 10 180-4v32z" fill="#243E5C"/>${at(92, 122, 1.32, ART[a])}${at(268, 122, 1.32, ART[b])}${ea === eb ? at(180, 118, 1.15, SIGN_OF[ea]) : at(180, 92, 1, SIGN_OF[ea]) + at(180, 142, 1, SIGN_OF[eb])}</svg>`;
  return { one, pair };
})();
