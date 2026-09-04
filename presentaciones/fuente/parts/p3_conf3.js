// Conferencia 3 — Oportunidades de tu corazón (original: título de slide 17 + slides 20–26)
module.exports = async function (pres, H) {
  const { P, M, W, CONTENT_TOP: T, CONTENT_BOTTOM: B } = H;
  const CW = W - 2 * M; // 8.8
  const NB = ' '; // espacio duro para referencias bíblicas

  // --- Section cover
  await H.section(pres, {
    n: 3, name: 'Oportunidades de tu corazón', title: 'Oportunidades\nde tu corazón',
    subtitle: 'Advirtiendo el pulso de tu corazón',
    icon: 'LuHeartPulse',
  });

  // --- 1. Tu corazón determina tres cosas (3 tarjetas numeradas con versículo + callout)
  {
    const s = H.content(pres, { title: 'Tu corazón determina tres cosas' });
    const items = [
      { title: 'Por qué dices las cosas que dices', quote: '“De la abundancia del corazón habla la boca”.', ref: `Mateo${NB}12:34` },
      { title: 'Por qué te sientes como te sientes', ref: `Hebreos${NB}4:12`, quote: [
        { text: 'La Palabra de Dios ', options: { fontFace: 'Calibri', italic: false } },
        { text: '“discierne los pensamientos y las intenciones del corazón”.', options: { fontFace: 'Cambria', italic: true } },
      ] },
      { title: 'Por qué actúas de la manera que lo haces', quote: '“Guarda tu corazón, porque de él mana la vida”.', ref: `Proverbios${NB}4:23` },
    ];
    const gap = 0.25, cw = (CW - 2 * gap) / 3, ch = 2.4, cy = T + 0.05, pad = 0.22;
    items.forEach((it, i) => {
      const cx = M + i * (cw + gap);
      H.card(s, pres, { x: cx, y: cy, w: cw, h: ch, fill: P.ICE, radius: 0.12 });
      H.text(s, String(i + 1), { x: cx + pad, y: cy + 0.18, w: 0.45, h: 0.6, size: 28, bold: true, color: P.GOLD, valign: 'middle' });
      H.text(s, it.title, { x: cx + pad + 0.5, y: cy + 0.18, w: cw - 2 * pad - 0.5, h: 0.6, size: 14, bold: true, color: P.NAVY, valign: 'middle', lineSpacing: 1.05 });
      // Si la cita viene como runs, la caja queda en Calibri regular y solo el run bíblico lleva Cambria itálica
      // (pptxgenjs no respeta italic:false en un run cuando la caja es itálica).
      const runs = Array.isArray(it.quote);
      H.text(s, it.quote, { x: cx + pad, y: cy + 0.85, w: cw - 2 * pad, h: 1.0, size: 13.5, font: runs ? undefined : 'Cambria', italic: !runs, color: P.INK, lineSpacing: 1.2, valign: 'top' });
      H.text(s, it.ref.toUpperCase(), { x: cx + pad, y: cy + ch - 0.5, w: cw - 2 * pad, h: 0.3, size: 11, bold: true, color: P.GOLD_DARK, charSpacing: 1.5, valign: 'middle' });
    });
    H.callout(s, pres, { x: M, y: cy + ch + 0.3, w: CW, h: 0.8, size: 15,
      text: 'Fisiológicamente cada uno de nosotros tiene un pulso único del corazón. Cada persona tiene un ritmo ligeramente diferente.' });
  }

  // --- 2. Dios pone el deseo en tu corazón (frase clave + cita + párrafo)
  {
    const s = H.content(pres, { title: 'Dios pone el deseo en tu corazón' });
    H.text(s, 'Esta motivación dada por Dios sirve como\nun sistema interno de guía para nuestras vidas.',
      { x: M, y: T + 0.05, w: CW, h: 0.7, size: 18, bold: true, color: P.NAVY, lineSpacing: 1.1, valign: 'top' });
    H.quote(s, pres, { x: M, y: T + 1.0, w: 4.1, h: 2.45, size: 24,
      text: 'Dios ha puesto en sus corazones el ejecutar su propósito.', ref: `Apocalipsis${NB}17:17` });
    H.text(s, 'La realidad es que Dios dice que Él pone el deseo en tu corazón para hacer ciertas cosas a fin de lograr Su propósito.',
      { x: 5.05, y: T + 1.0, w: 4.35, h: 2.45, size: 17, lineSpacing: 1.25, valign: 'middle' });
  }

  // --- 3. Tú eliges cómo usarlo (párrafo + dos tarjetas contrapuestas)
  {
    const s = H.content(pres, { title: 'Tú eliges cómo usarlo' });
    H.text(s, 'La Biblia hace muy claro que tu corazón fue diseñado por Dios, pero no obstante, tú eliges usarlo para bien o para mal; para propósitos egoístas o para su servicio.',
      { x: M, y: T + 0.05, w: CW, h: 0.8, size: 16, lineSpacing: 1.2, valign: 'top' });
    const gap = 0.3, cw = (CW - gap) / 2, cy = T + 0.95, ch = 2.6, pad = 0.25;
    const refRun = (r, extra = {}) => ({ text: '(' + r + ')', options: { fontFace: 'Calibri', italic: false, fontSize: 12, color: P.GOLD_DARK, bold: true, ...extra } });
    const qRun = (q) => ({ text: q, options: { fontFace: 'Cambria', italic: true, fontSize: 18, color: P.NAVY, breakLine: true } });
    // Left: ambición egoísta
    H.card(s, pres, { x: M, y: cy, w: cw, h: ch, fill: P.ICE, radius: 0.12 });
    await H.icon(s, pres, 'LuX', { x: M + pad, y: cy + pad, size: 0.3, circleSize: 0.58, circle: P.NAVY, color: P.GOLD });
    H.text(s, 'Tú puedes tener una…', { x: M + pad + 0.75, y: cy + pad, w: cw - 2 * pad - 0.75, h: 0.58, size: 15, color: P.INK, valign: 'middle' });
    H.text(s, [qRun('“Ambición egoísta en tu corazón”'), refRun(`Santiago${NB}3:14`)],
      { x: M + pad, y: cy + 0.95, w: cw - 2 * pad, h: ch - 1.2, size: 18, lineSpacing: 1.2, valign: 'top' });
    // Right: servir al Señor
    const rx = M + cw + gap;
    H.card(s, pres, { x: rx, y: cy, w: cw, h: ch, fill: P.GOLD_TINT, radius: 0.12 });
    await H.icon(s, pres, 'LuHandHeart', { x: rx + pad, y: cy + pad, size: 0.32, circleSize: 0.58, circle: P.GOLD, color: P.NAVY });
    H.text(s, 'O puedes…', { x: rx + pad + 0.75, y: cy + pad, w: cw - 2 * pad - 0.75, h: 0.58, size: 15, color: P.INK, valign: 'middle' });
    H.text(s, [
      qRun('“Servir al Señor con todo tu corazón”'), refRun(`1${NB}Samuel${NB}12:20`, { breakLine: true, paraSpaceAfter: 8 }),
      qRun('“Haciendo la voluntad de Dios de corazón”'), refRun(`Efesios${NB}6:6`),
    ], { x: rx + pad, y: cy + 0.95, w: cw - 2 * pad, h: ch - 1.2, size: 18, lineSpacing: 1.2, valign: 'top' });
  }

  // --- 4. Tomando un EKG espiritual — Primer paso (fila de paso + párrafo/callout + filas con icono)
  {
    const s = H.content(pres, { title: 'Tomando un electrocardiograma (EKG) espiritual' });
    await H.icon(s, pres, 'LuListChecks', { x: M, y: T, size: 0.3, circleSize: 0.55, circle: P.GOLD, color: P.NAVY });
    H.text(s, 'Primer paso: descubre tus logros', { x: M + 0.7, y: T, w: CW - 0.7, h: 0.55, size: 19, bold: true, color: P.NAVY, valign: 'middle' });
    H.text(s, 'Tus momentos culminantes de cosas que hiciste bien y disfrutaste durante tus años de:',
      { x: M, y: T + 0.8, w: 4.4, h: 0.9, size: 17, lineSpacing: 1.25, valign: 'top' });
    H.callout(s, pres, { x: M, y: T + 2.2, w: 4.4, h: 1.25, size: 19, text: 'Toma tu tiempo,\ntrata de escribirlo.' });
    H.card(s, pres, { x: 5.4, y: T + 0.75, w: W - M - 5.4, h: 2.7, fill: P.ICE, radius: 0.12 });
    await H.iconRows(s, pres, [
      { icon: 'LuBaby', title: 'Niño' },
      { icon: 'LuUser', title: 'Adolescente' },
      { icon: 'LuUsers', title: 'Adulto' },
    ], { x: 6.3, y: T + 0.95, w: 3.0, h: 2.3, rowH: 0.77, size: 17, circleSize: 0.55, boldTitles: true });
  }

  // --- 5. Tomando un EKG espiritual — Segundo paso (misma fila de paso + dos tarjetas numeradas a todo el ancho)
  {
    const s = H.content(pres, { title: 'Tomando un electrocardiograma (EKG) espiritual' });
    await H.icon(s, pres, 'LuCompass', { x: M, y: T, size: 0.3, circleSize: 0.55, circle: P.GOLD, color: P.NAVY });
    H.text(s, 'Segundo paso: descubre la dirección motivada de tu corazón', { x: M + 0.7, y: T, w: CW - 0.7, h: 0.55, size: 19, bold: true, color: P.NAVY, valign: 'middle' });
    H.numberCards(s, pres, [
      { text: 'Examina tus logros y descubre qué te motivó a hacerlo.' },
      { text: 'Revisa la lista que viene a continuación e identifícate con alguno de los ejemplos.' },
    ], { x: M, y: T + 0.8, w: CW, h: B - T - 0.8, cols: 1, size: 17, numSize: 28 });
  }

  // --- 6. Tres clases de corazones (3 icon cards)
  {
    const s = H.content(pres, { title: 'Hay básicamente tres clases de corazones' });
    await H.iconCards(s, pres, [
      { icon: 'LuUsers', title: 'Gente', text: 'Algunas personas prefieren trabajar con gente.' },
      { icon: 'LuHammer', title: 'Cosas', text: 'Algunos prefieren trabajar con cosas.' },
      { icon: 'LuBookOpen', title: 'Información', text: 'Otros prefieren trabajar con información.' },
    ], { x: M, y: T + 0.45, w: CW, h: 2.65, cols: 3, size: 16, circleSize: 0.8 });
  }

  // --- 7. Realizando tus habilidades (cita + dato grande)
  {
    const s = H.content(pres, { title: 'Realizando tus habilidades' });
    H.quote(s, pres, { x: M, y: T + 0.35, w: 4.4, h: 2.8, size: 24,
      text: 'Le he dado (Dios) capacidad, habilidad y conocimiento en toda clase de construcción.', ref: `Éxodo${NB}31:3` });
    const rx = 5.4, rw = W - M - rx, ry = T + 0.55;
    H.text(s, 'UNA PERSONA PROMEDIO TIENE', { x: rx, y: ry, w: rw, h: 0.3, size: 11, bold: true, color: P.GOLD_DARK, charSpacing: 2, valign: 'middle' });
    H.text(s, '500–600', { x: rx, y: ry + 0.35, w: rw, h: 1.35, size: 68, bold: true, color: P.GOLD, valign: 'middle', lineSpacing: 1.0 });
    H.text(s, 'habilidades diferentes', { x: rx, y: ry + 1.8, w: rw, h: 0.5, size: 22, bold: true, color: P.NAVY, valign: 'top' });
  }

  // --- 8. Cinco conceptos incorrectos (5 tarjetas "Mito": 2 arriba, 3 abajo)
  {
    const s = H.content(pres, { title: 'Cinco conceptos incorrectos acerca de las habilidades (talentos)' });
    const mitos = [
      'La gente no nace con habilidades. Todas las habilidades deben ser adquiridas a través de la experiencia.',
      'Hay habilidades que deben aprenderse; son principalmente aprendidas en el aula.',
      'Si tienes ciertas habilidades, estarás muy consciente de que las tienes.',
      'Las habilidades que uso en el trabajo son solo utilizables en ese ambiente. No podría usarlas en el ministerio.',
      'La mayoría de la gente solo tiene muy pocas habilidades.',
    ];
    const gap = 0.25, pad = 0.22;
    const topH = 1.5, botH = 1.65, y0 = T + 0.1, y1 = y0 + topH + 0.25; // bloque 1.55 → 4.95 (≤ B)
    const w3 = (CW - 2 * gap) / 3, w2 = (CW - gap) / 2;
    const mito = (i, x, y, w, h) => {
      H.card(s, pres, { x, y, w, h, fill: i % 2 === 0 ? P.ICE : P.GOLD_TINT, radius: 0.12 });
      H.text(s, 'MITO ' + (i + 1), { x: x + pad, y: y + 0.16, w: w - 2 * pad, h: 0.26, size: 11, bold: true, color: P.GOLD_DARK, charSpacing: 2, valign: 'middle' });
      H.text(s, mitos[i], { x: x + pad, y: y + 0.46, w: w - 2 * pad, h: h - 0.58, size: 13, color: P.INK, lineSpacing: 1.15, valign: 'top' });
    };
    for (let i = 0; i < 2; i++) mito(i, M + i * (w2 + gap), y0, w2, topH);
    for (let i = 2; i < 5; i++) mito(i, M + (i - 2) * (w3 + gap), y1, w3, botH);
  }

  // --- 9. Statement
  await H.statement(pres, { text: 'Descubre tus habilidades motivadas.', icon: 'LuTarget' });
};
