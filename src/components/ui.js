/* the design's shared button shapes; *Shape leaves out display, for responsive show/hide */
const shape = 'min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-bold transition-opacity hover:opacity-85';
export const solidShape = `${shape} bg-ink text-white`;
export const outlineShape = `${shape} border border-ink text-ink`;
export const solid = `inline-flex ${solidShape}`;
export const outline = `inline-flex ${outlineShape}`;
export const eyebrow = 'mb-3 text-[12px] font-bold uppercase tracking-[0.28em] text-sapphire';
export const h2 = 'm-0 font-display text-[36px] font-semibold leading-[1.1] sm:text-[52px]';
