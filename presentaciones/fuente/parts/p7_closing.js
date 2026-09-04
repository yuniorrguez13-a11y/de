// Closing slide (bookend of the cover)
const path = require('path');
module.exports = async function (pres, H) {
  const { P, M, W, HH } = H;
  const slide = pres.addSlide(); H.state.page++;
  slide.background = { color: P.NAVY };
  const fp = await H.iconData('LuFingerprint', P.NAVY2, 900);
  slide.addImage({ data: fp, x: 5.55, y: 0.55, w: 4.55, h: 4.55 });
  const logo = path.join(__dirname, '..', 'assets', 'logo.png');
  H.card(slide, pres, { x: M, y: 0.5, w: 1.95, h: 1.3, fill: P.WHITE, radius: 0.12 });
  slide.addImage({ path: logo, x: M + 0.18, y: 0.62, w: 1.59, h: 1.06, sizing: { type: 'contain', w: 1.59, h: 1.06 } });
  H.kicker(slide, 'Iglesia Sendas de Justicia · Cuarta Etapa de Discipulado', { x: M, y: 2.15, w: 6.5, color: P.GOLD, size: 12 });
  H.text(slide, 'Conociendo mi Diseño', { x: M, y: 2.55, w: 6.2, h: 1.0, size: 40, bold: true, color: P.WHITE, valign: 'top' });
  H.text(slide, 'Fuimos creados con un diseño único y con un propósito.', { x: M, y: 3.5, w: 6.2, h: 0.5, size: 16, color: P.LIGHT_ON_DARK, valign: 'top' });
  H.text(slide, 'Prof. Tamara González', { x: M, y: 4.55, w: 6, h: 0.35, size: 14, color: P.LIGHT_ON_DARK, valign: 'middle' });
};
