// Conferencia 2 — Descubrir mi FORMA (original slides 8–19; de la 17 solo la lista de dones)
module.exports = async function (pres, H) {
  const { P, M, W, CONTENT_TOP: T, CONTENT_BOTTOM: B } = H;
  const CW = W - 2 * M; // 8.8
  // Espacios de no separación en referencias bíblicas: entre el número y el libro ("1 Corintios", "2 Timoteo")
  // y entre el libro y el capítulo ("Gálatas 4:19", "Hechos 18:3") para que nunca se partan a fin de línea.
  const nb = (str) => str
    .replace(/\b([12]) (Corintios|Timoteo|Tesalonicenses|Pedro|Juan|Reyes|Samuel|Crónicas)/g, '$1 $2')
    .replace(/([A-ZÁÉÍÓÚ][a-záéíóúñ]+\.?) (\d+:\d+)/g, '$1 $2');
  // Filas icono + título (+ texto) con altura propia por fila (r.h); icono y bloque de texto centrados verticalmente.
  // r.runs permite pasar runs propios (p. ej. fragmentos en negrita navy) en lugar de title/text.
  const varRows = async (s, rows, { x, y, w, d = 0.5, size = 14, rowH = 0.6 }) => {
    let ry = y;
    for (const r of rows) {
      const h = r.h || rowH;
      await H.icon(s, pres, r.icon, { x, y: ry + (h - d) / 2, size: d * 0.52, circleSize: d, circle: P.GOLD, color: P.NAVY });
      const content = r.runs || (r.text
        ? [{ text: r.title, options: { bold: true, color: P.NAVY, breakLine: true } }, { text: r.text, options: { color: P.INK } }]
        : r.title);
      H.text(s, content, { x: x + d + 0.22, y: ry, w: w - d - 0.22, h, size, color: P.INK, lineSpacing: 1.1, valign: 'middle' });
      ry += h;
    }
    return ry;
  };

  // --- Portada de la conferencia
  await H.section(pres, {
    n: 2, name: 'Descubrir mi FORMA', title: 'Descubrir mi FORMA',
    verse: 'Tus manos me hicieron y me formaron.', ref: nb('Job 10:8a'),
    icon: 'LuHand',
  });

  // --- 1. Fuiste formado con un propósito — dos filas icono + texto y cierre en tarjeta navy con icono
  //     (el versículo Job 10:8a ya va en la portada anterior; no se repite aquí)
  {
    const s = H.content(pres, { title: 'Fuiste formado con un propósito' });
    await varRows(s, [
      { icon: 'LuTarget', title: 'Con un propósito', text: 'No por accidente, pero sí por una razón.', h: 0.85 },
      { icon: 'LuFingerprint', title: 'Eres único', text: 'No hay nadie más que tú en el mundo. Si no cumples el propósito para el que Él te ha formado, nadie más podrá hacerlo (al menos como tú), porque Él te hizo único.', h: 1.05 },
    ], { x: M, y: T + 0.08, w: CW, d: 0.6, size: 15 }); // termina en T+1.98; círculo 0.6 = tamaño estándar "en línea"
    // Tercera idea de la autora como remate: tarjeta navy + icono (separación 0.32" con las filas)
    const cy = T + 2.3, ch = B - cy - 0.05, cd = 0.75; // 1.25 de alto → termina en B-0.05
    H.card(s, pres, { x: M, y: cy, w: CW, h: ch, fill: P.NAVY, radius: 0.12 });
    await H.icon(s, pres, 'LuPuzzle', { x: M + 0.4, y: cy + (ch - cd) / 2, size: cd * 0.52, circleSize: cd, circle: P.GOLD, color: P.NAVY });
    H.text(s, 'Eres maravillosamente complejo.', { x: M + 0.4 + cd + 0.35, y: cy, w: CW - cd - 1.1, h: ch, size: 24, bold: true, color: P.WHITE, valign: 'middle' });
  }

  // --- 2. ¿Cuáles son las cosas que te formaron? — acrónimo FORMA
  {
    const s = H.content(pres, { title: '¿Cuáles son las cosas que te formaron?' });
    const rows = [
      ['F', 'ormación espiritual'],
      ['O', 'portunidades de tu corazón'],
      ['R', 'ecursos o habilidades'],
      ['M', 'i personalidad'],
      ['A', 'ntecedentes de mi vida'],
    ];
    const rowH = 0.576, gap = 0.13, x0 = M, w0 = 5.6; // 5×0.576 + 4×0.13 = 3.4 → misma base que la tarjeta navy
    rows.forEach(([l, rest], i) => {
      const y = T + 0.05 + i * (rowH + gap);
      H.card(s, pres, { x: x0, y, w: w0, h: rowH, fill: P.ICE, radius: 0.1 });
      H.text(s, [
        { text: l, options: { fontSize: 30, bold: true, color: P.GOLD_DARK } },
        { text: rest, options: { fontSize: 19, bold: true, color: P.NAVY } },
      ], { x: x0 + 0.3, y, w: w0 - 0.5, h: rowH, size: 19, valign: 'middle' });
    });
    // Tarjeta navy de apoyo: "Cinco cosas" + FORMA (grupo icono+kicker+FORMA centrado verticalmente en la tarjeta)
    const cx = x0 + w0 + 0.35, cw = W - M - cx;
    H.card(s, pres, { x: cx, y: T + 0.05, w: cw, h: 3.4, fill: P.NAVY, radius: 0.12 });
    await H.icon(s, pres, 'LuHand', { x: cx + cw / 2 - 0.5, y: T + 0.6, size: 0.55, circleSize: 1.0, circle: P.GOLD, color: P.NAVY });
    H.kicker(s, 'Cinco cosas', { x: cx, y: T + 1.85, w: cw, h: 0.3, color: P.GOLD, align: 'center', size: 11 });
    H.text(s, 'FORMA', { x: cx, y: T + 2.15, w: cw, h: 0.9, size: 44, bold: true, color: P.WHITE, align: 'center', valign: 'middle', charSpacing: 4 });
  }

  // --- 3. Ejemplo: el apóstol Pablo (I) — iconRows
  {
    const s = H.content(pres, { title: 'Ejemplo: el apóstol Pablo' });
    H.text(s, 'Ejemplos de personas y la FORMA en que fueron creados.', { x: M, y: T - 0.02, w: CW, h: 0.3, size: 13, italic: true, color: P.MUTED, valign: 'top' });
    // alturas por fila (2 líneas → 0.62, 3 líneas → 0.88): 0.62+0.88+0.88+0.62 = 3.0 → termina en T+3.42 (0.18" antes de B)
    await varRows(s, [
      { icon: 'LuGift', title: 'Dones espirituales', text: nb('Predicador, apóstol y maestro (2 Timoteo 1:11).'), h: 0.62 },
      { icon: 'LuHeart', title: 'Pasión del corazón', text: nb('Que los cristianos no judíos maduraran en su fe a punto de que estas congregaciones se consolidaran (Gálatas 4:19).'), h: 0.88 },
      { icon: 'LuHammer', title: 'Habilidades', text: nb('Era fabricante de carpas: tenía la habilidad de fabricar con sus manos y de debatir; orador asombroso, inteligente y pensaba rápidamente (Hechos 18:3).'), h: 0.88 },
      { icon: 'LuFlame', title: 'Personalidad', text: nb('Colérico (Gálatas 1:13-14).'), h: 0.62 },
    ], { x: M, y: T + 0.42, w: CW, d: 0.48, size: 14 });
  }

  // --- 4. El apóstol Pablo (II): sus experiencias — tabla
  {
    const s = H.content(pres, { title: 'El apóstol Pablo: sus experiencias' });
    const d = (t) => ({ text: t, options: { bold: false } }); // el cuerpo de la tabla no va en negrita
    H.table(s, pres, [
      ['Experiencias', 'Descripción'],
      ['Espirituales', d('Mirando a Esteban cuando fue apedreado, la conversión en el camino a Damasco, los 3 años de maduración en Arabia y la visión que recibió de Dios.')],
      ['Dolorosas', d(nb('El aguijón en la carne (2 Corintios 11:23-27).'))],
      ['Educativas', d(nb('Estudió a los pies de Gamaliel (Hechos 22:3).'))],
      ['Ministeriales', d('Lea el libro de los Hechos.')],
    ], { x: M, y: T + 0.1, w: CW, colW: [2.3, 6.5], size: 14, headerSize: 13, rowH: [0.5, 0.95, 0.65, 0.65, 0.65], firstColBold: true }); // 3.4 → termina en T+3.5
  }

  // --- 5. El misionero William Carey — avatar + nombre a la izquierda (centrados en la altura de la tarjeta) y tarjeta navy
  {
    const s = H.content(pres, { title: 'El misionero William Carey' });
    // grupo izquierdo: círculo 1.4 (T+0.55→T+1.95) + nombre + subtítulo (→T+2.95): 0.5" de aire arriba y abajo respecto a la tarjeta (T+0.05→T+3.45)
    await H.icon(s, pres, 'LuGlobe', { x: M, y: T + 0.55, size: 0.75, circleSize: 1.4, circle: P.GOLD, color: P.NAVY });
    H.text(s, 'William Carey', { x: M, y: T + 2.15, w: 2.7, h: 0.45, size: 20, bold: true, color: P.NAVY, valign: 'middle' });
    H.text(s, 'Misionero y reformador', { x: M, y: T + 2.6, w: 2.7, h: 0.35, size: 13, color: P.MUTED, valign: 'top' });
    const cx = 3.55, cw = W - M - cx;
    H.card(s, pres, { x: cx, y: T + 0.05, w: cw, h: 3.4, fill: P.NAVY, radius: 0.12 });
    // Dos párrafos de la autora en su orden original ("Modeló una cosmovisión bíblica." cierra el primero); centrados en la tarjeta.
    H.text(s, [
      { text: 'Fue un misionero y reformador que usó todos los medios disponibles para iluminar cada faceta oscura de la vida del pueblo de India con la luz de la verdad. Modeló una cosmovisión bíblica.', options: { breakLine: true } },
      { text: 'Como tal, es el personaje central de la historia de la modernización de India y pionero del movimiento misionero moderno cristiano occidental.' },
    ], { x: cx + 0.35, y: T + 0.3, w: cw - 0.7, h: 2.9, size: 16, color: P.WHITE, lineSpacing: 1.2, spaceAfter: 10, valign: 'middle' });
  }

  // --- 6. Tu don prepara el camino para ti — cita + párrafo
  {
    const s = H.content(pres, { title: 'Tu don prepara el camino para ti' });
    H.quote(s, pres, { x: M, y: T + 0.05, w: 3.6, h: 3.4, text: 'El don del hombre le abre camino, y lo lleva ante la presencia de los grandes.', ref: nb('Proverbios 18:16'), size: 19 });
    const para = 'La educación en sí misma no garantiza nada; es tu don lo que va a ser la clave para tu éxito. Tú no te das cuenta de que el don en que te has estado sentando está cargado de bendición. El mundo no se va a mover para ti solo por el hecho de que tú seas muy listo. Sin embargo, cada vez que tú ejercites tu don, el mundo no solo va a hacer lugar para ti, sino que también te va a pagar por ello. Cualquiera, incluyéndote a ti mismo, que llega a descubrir su don y lo desarrolla, se va a convertir en alguien muy comercial.';
    const pw = W - M - 4.5, ph = 3.35;
    H.text(s, para, { x: 4.5, y: T + 0.08, w: pw, h: ph, size: 16, lineSpacing: 1.2, valign: 'top' });
  }

  // --- 7. Desarrollando tu don — párrafo + ejemplos bíblicos + definición
  {
    const s = H.content(pres, { title: 'Desarrollando tu don' });
    // párrafo a 16pt centrado verticalmente frente al bloque derecho (T → T+2.58)
    H.text(s, 'El don o el talento no es algo que aprendemos. Es algo que Dios nos da. Es algo que necesitamos descubrir y desarrollar o avivar. Nadie más puede activar tu don por ti. Tú tienes que hacerlo por ti mismo. Tú desarrollas o activas tu don por medio de desarrollarlo, refinarlo, mejorarlo y por medio de usarlo.',
      { x: M, y: T + 0.0, w: 4.55, h: 2.58, size: 16, lineSpacing: 1.2, valign: 'middle' });
    H.kicker(s, 'Ejemplos bíblicos', { x: 5.55, y: T + 0.0, w: 3.85, h: 0.25, size: 11 });
    // rowH 0.46 con círculo 0.36 → 0.10" de aire entre círculos (como en "Precauciones"); bloque termina en T+2.58
    await H.iconRows(s, pres, [
      { icon: 'LuBriefcase', title: 'José: administración' },
      { icon: 'LuHandHeart', title: 'Ester: intercesora' },
      { icon: 'LuScrollText', title: 'Daniel: profeta' },
      { icon: 'LuCrown', title: 'David: liderazgo' },
      { icon: 'LuHammer', title: 'Nehemías: liderazgo' },
    ], { x: 5.55, y: T + 0.28, w: 3.85, h: 2.3, rowH: 0.46, size: 14, circleSize: 0.36, boldTitles: true });
    H.callout(s, pres, { x: M, y: T + 2.85, w: CW, h: 0.75, fill: P.GOLD_TINT, color: P.INK, bold: false, align: 'left', text: [
      { text: 'Definición de don espiritual: ', options: { bold: true, color: P.GOLD_DARK } },
      { text: 'una gracia especial impartida y usada por la unción del Espíritu Santo para servir al cuerpo de Cristo y cumplir la Gran Comisión.' },
    ], size: 14 });
  }

  // --- 8. Diez verdades sobre los dones espirituales — dos tarjetas numeradas 1-5 / 6-10
  {
    const s = H.content(pres, { title: 'Diez verdades sobre los dones espirituales' });
    const truths = [
      'Solo los creyentes tienen dones espirituales (1 Corintios 2:14).',
      'Cada cristiano tiene por lo menos un don (1 Corintios 7:7).',
      'Nadie recibe todos los dones espirituales (1 Corintios 12:27).',
      'No todos tienen el mismo. Dios quiere variedad (1 Corintios 12:29).',
      'No puedes ganar o trabajar por un don espiritual. Es algo que Dios da (Efesios 4:7).',
      'El Espíritu Santo decide qué don debo recibir (1 Corintios 12:11).',
      'Los dones que te han sido otorgados son permanentes (Romanos 11:29).',
      'Debes desarrollar los dones que Dios te da (1 Timoteo 4:14).',
      'Es un pecado desperdiciar los dones que Dios te dio (1 Corintios 4:1-2; Mateo 25:14-30).',
      'Usando tus dones glorificas a Dios y creces (Juan 15:8).',
    ].map(nb);
    const colW = (CW - 0.3) / 2, cardH = 3.4, pad = 0.28;
    const numbered = (items, startAt) => items.map((t, i) => ({
      text: t, options: { bullet: { type: 'number', numberStartAt: startAt, indent: 24 }, paraSpaceAfter: 7, breakLine: i < items.length - 1 },
    }));
    [[truths.slice(0, 5), 1, P.ICE], [truths.slice(5), 6, P.GOLD_TINT]].forEach(([items, startAt, fill], k) => {
      const x = M + k * (colW + 0.3);
      H.card(s, pres, { x, y: T + 0.05, w: colW, h: cardH, fill, radius: 0.12 });
      H.text(s, numbered(items, startAt), { x: x + pad, y: T + 0.05 + pad, w: colW - 2 * pad, h: cardH - 2 * pad, size: 13, lineSpacing: 1.12, valign: 'middle' });
    });
  }

  // --- 9. Precauciones acerca de los dones espirituales — filas icono + frase (6), con alturas por fila
  {
    const s = H.content(pres, { title: 'Precauciones acerca de los dones espirituales' });
    // Mismo tratamiento en las seis filas: frase en INK regular con el fragmento que la autora subraya en el
    // original en negrita navy; la explicación de la fila 2 va como segunda línea MUTED en itálica.
    const em = (t) => ({ text: t, options: { bold: true, color: P.NAVY } });
    const rows = [
      { icon: 'LuSparkles', runs: [{ text: 'No confundas los dones con ' }, em('los talentos naturales'), { text: '.' }] },
      { icon: 'LuSprout', h: 0.8, runs: [
        { text: 'No confundas los dones con ' }, em('el fruto del Espíritu'), { text: '.', options: { breakLine: true } },
        { text: 'El fruto del Espíritu muestra mi madurez; el don muestra mi ministerio.', options: { color: P.MUTED, italic: true } },
      ] },
      { icon: 'LuLayers', runs: [em('Necesitas el fruto y los dones'), { text: ' en tu vida.' }] },
      { icon: 'LuChurch', runs: [{ text: 'No confundas los dones con ' }, em('las funciones ministeriales oficiales'), { text: '.' }] },
      { icon: 'LuEye', runs: [{ text: 'Sé consciente de la ' }, em('tendencia a proyectar tus dones'), { text: '.' }] },
      // NOTA (a confirmar por la autora): el original dice "Los dones te hacen superior a otros. No eres superior/inferior.";
      // se añade el "no" porque la frase siguiente lo contradice y parece una errata.
      { icon: 'LuScale', runs: [{ text: 'Los dones ' }, em('no te hacen superior a otros'), { text: '. No eres superior ni inferior.' }] },
    ];
    // círculo 0.4 con rowH 0.56 → 0.16" uniforme entre círculos; 5×0.56 + 0.8 = 3.6 → termina en T+3.55 = 5.0"
    await varRows(s, rows, { x: M, y: T - 0.05, w: CW, d: 0.4, size: 14, rowH: 0.56 });
  }

  // --- 10. 1 Corintios 13 — declaración (versículo) con referencia aprobada y línea de cierre de la autora
  await H.statement(pres, {
    text: 'Si yo hablara los idiomas de hombres y aun de los ángeles… Si pudiera hablar en lenguas, si tuviera el don de la proclamación inspirada, si tuviera todo el conocimiento, y si tuviera toda la fe para mover montañas, pero si no tengo amor, no soy nada. No hace ningún bien.',
    italic: true, ref: nb('1 Corintios 13:1-3'), sub: 'Recuerda que usar tus dones sin amor no tiene ningún valor.', max: 24,
  });

  // --- 11. Verifica tu impresión inicial — párrafo a la izquierda + tarjeta dorada con icono a la derecha
  //     (evita dos "frases centradas" seguidas tras la declaración navy anterior)
  {
    const s = H.content(pres, { title: 'Verifica tu impresión inicial' });
    const y0 = T + 0.25, h0 = 3.1; // termina en T+3.35
    H.text(s, 'Mientras lees la lista, verifica tu impresión inicial concerniente a ti mismo en relación con cada uno de los dones.',
      { x: M, y: y0, w: 4.6, h: h0, size: 20, lineSpacing: 1.25, valign: 'middle' });
    const cx = 5.6, cw = W - M - cx; // 3.8
    H.card(s, pres, { x: cx, y: y0, w: cw, h: h0, fill: P.GOLD_TINT, radius: 0.12 });
    await H.icon(s, pres, 'LuListChecks', { x: cx + cw / 2 - 0.45, y: y0 + 0.58, size: 0.48, circleSize: 0.9, circle: P.GOLD, color: P.NAVY });
    H.text(s, 'Recuerda que puedes tener varios dones.', { x: cx + 0.35, y: y0 + 1.68, w: cw - 0.7, h: 1.1, size: 19, bold: true, color: P.GOLD_DARK, align: 'center', valign: 'middle', lineSpacing: 1.15 });
  }

  // --- 12. Dones espirituales — dos tarjetas con letras (test)
  {
    const s = H.content(pres, { title: 'Dones espirituales' });
    const lists = [
      { ref: nb('Romanos 12:6-8'), tone: 'ice', items: [['A', 'Ayuda'], ['B', 'Liderazgo'], ['C', 'Hospitalidad'], ['D', 'Servicio'], ['E', 'Administración'], ['F', 'Discernimiento'], ['G', 'Fe'], ['H', 'Dar'], ['I', 'Misericordia']] },
      { ref: nb('1 Corintios 12:8-10'), tone: 'gold', items: [['J', 'Palabra de sabiduría'], ['K', 'Exhortación'], ['L', 'Enseñanza'], ['M', 'Pastor'], ['N', 'Apóstol'], ['O', 'Misionero'], ['P', 'Profecía'], ['Q', 'Evangelismo'], ['R', 'Intercesión']] },
    ];
    const colW = (CW - 0.3) / 2, cardH = 3.4, pad = 0.28;
    lists.forEach((L, k) => {
      const x = M + k * (colW + 0.3);
      const fill = L.tone === 'gold' ? P.GOLD_TINT : P.ICE;
      H.card(s, pres, { x, y: T + 0.05, w: colW, h: cardH, fill, radius: 0.12 });
      H.kicker(s, L.ref, { x: x + pad, y: T + 0.05 + pad * 0.7, w: colW - 2 * pad, h: 0.3, size: 11 });
      // dos columnas dentro de cada tarjeta: 5 + 4 (la primera columna más ancha donde hay nombres largos)
      const half = 5;
      const mk = (items) => { const r = []; items.forEach(([l, name], i) => { r.push({ text: l + '  ', options: { bold: true, color: P.GOLD_DARK } }); r.push({ text: name, options: { color: P.INK, breakLine: i < items.length - 1 } }); }); return r; };
      const innerW = colW - 2 * pad, c1 = L.tone === 'gold' ? 2.3 : 1.9, c2 = innerW - c1;
      H.text(s, mk(L.items.slice(0, half)), { x: x + pad, y: T + 0.05 + 0.8, w: c1, h: cardH - 1.0, size: 15, lineSpacing: 1.1, spaceAfter: 12, valign: 'top' });
      H.text(s, mk(L.items.slice(half)), { x: x + pad + c1, y: T + 0.05 + 0.8, w: c2, h: cardH - 1.0, size: 15, lineSpacing: 1.1, spaceAfter: 12, valign: 'top' });
    });
  }

  // --- 13. El punto de convergencia — proceso de 4 pasos + callout
  {
    const s = H.content(pres, { title: 'El punto de convergencia llega cuando usted honra la FORMA única como ha sido creado', titleSize: 22 });
    // título + descripción en un solo bloque de texto (los títulos de dos líneas no chocan con el cuerpo)
    const step = (title, txt) => ({ text: [{ text: title, options: { bold: true, color: P.NAVY, breakLine: true } }, { text: txt, options: { color: P.INK } }] });
    // el título ocupa dos líneas (hasta ≈1.38"): las tarjetas bajan a T+0.3 y miden 2.0 (→ T+2.3); el callout va a 0.3" (T+2.6 → T+3.55 = 5.0")
    H.numberCards(s, pres, [
      step('Cuando nacemos', 'Dios pone sus dones.'),
      step('Conocemos a Jesús', 'Y conocemos esos dones.'),
      step('Experiencias', 'En la vida: matrimonio, carrera.'),
      step('Legado', 'Generaciones venideras.'),
    ], { x: M, y: T + 0.3, w: CW, h: 2.0, cols: 4, size: 14 });
    H.callout(s, pres, { x: M, y: T + 2.6, w: CW, h: 0.95, size: 18, text: [
      { text: 'El diseño de Dios en tu vida:', options: { breakLine: true } },
      { text: 'estas experiencias son para moldear tu FORMA única.' },
    ] });
  }

  // --- 14. Nivel de excelencia en tus dones — tarjeta navy vertical con icono a la IZQUIERDA + tres filas con el "10" a la derecha
  //     (composición invertida respecto a la 2 y la 13 de esta conferencia para no repetir plantilla)
  {
    const s = H.content(pres, { title: 'Nivel de excelencia en tus dones' });
    const items = [
      { what: 'puntos en lo que haces', label: 'Competencia' },
      { what: 'puntos en lo que dices', label: 'Sabiduría' },
      { what: 'puntos en tu obediencia', label: 'Carácter' },
    ];
    const y0 = T + 0.05, cx = M, cw = 3.1; // tarjeta navy a la izquierda
    H.card(s, pres, { x: cx, y: y0, w: cw, h: 3.4, fill: P.NAVY, radius: 0.12 });
    await H.icon(s, pres, 'LuAward', { x: cx + cw / 2 - 0.5, y: y0 + 0.58, size: 0.55, circleSize: 1.0, circle: P.GOLD, color: P.NAVY });
    H.text(s, 'Tus valores tienen que estar formados.', { x: cx + 0.3, y: y0 + 1.83, w: cw - 0.6, h: 1.4, size: 18, bold: true, color: P.WHITE, align: 'center', valign: 'middle', lineSpacing: 1.15 });
    const x0 = cx + cw + 0.35, w0 = W - M - x0, rowH = 1.02, gap = 0.17; // filas a la derecha: 3×1.02 + 2×0.17 = 3.4
    items.forEach((it, i) => {
      const y = y0 + i * (rowH + gap);
      H.card(s, pres, { x: x0, y, w: w0, h: rowH, fill: P.ICE, radius: 0.12 });
      H.text(s, '10', { x: x0 + 0.3, y, w: 1.0, h: rowH, size: 40, bold: true, color: P.GOLD, valign: 'middle' });
      H.text(s, it.what, { x: x0 + 1.35, y: y + 0.2, w: w0 - 1.6, h: 0.36, size: 17, bold: true, color: P.NAVY, valign: 'middle' });
      H.kicker(s, it.label, { x: x0 + 1.35, y: y + 0.58, w: w0 - 1.6, h: 0.26, size: 11 });
    });
  }
};
