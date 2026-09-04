// Conferencia 6 — Extender el Reino (original slides 48–54)
module.exports = async function (pres, H) {
  const { P, M, W, CONTENT_TOP: T, CONTENT_BOTTOM: B } = H;
  const CW = W - 2 * M; // 8.8
  const NB = ' '; // espacio duro: "1 Corintios 6:19" nunca se parte a fin de línea

  // --- Portada de la conferencia
  await H.section(pres, {
    n: 6, name: 'Extender el Reino', title: 'Extender el Reino',
    verse: 'Porque la tierra será llena del conocimiento de la gloria de Jehová, como las aguas cubren el mar.', ref: `Habacuc${NB}2:14`,
    icon: 'LuGlobe',
  });

  // --- Cuatro verdades (4 numberCards 2×2, referencia en dorado debajo de cada frase; cortes forzados para dos líneas parejas, sin huérfanas)
  {
    const s = H.content(pres, { title: 'Cuatro verdades' });
    const truth = (txt, ref) => ref
      ? [{ text: txt, options: { breakLine: true } }, { text: ref, options: { color: P.GOLD_DARK, bold: true, fontSize: 11 } }]
      : txt;
    H.numberCards(s, pres, [
      { text: truth('Que aprendamos que las normas\ndel Reino de Dios son buenas.', `Mateo${NB}22:34-40`) },
      { text: truth('Que el Reino de Dios\nesté dentro de nosotros.', `Romanos${NB}14:17; 1${NB}Corintios${NB}6:19; Gálatas${NB}5:22-23`) },
      { text: truth('Que cumplamos nuestro rol:\nembajadores de Dios.', `2${NB}Corintios${NB}5:20; Efesios${NB}5:20; Mateo${NB}28:18-20`) },
      { text: truth('Que el Reino de Dios\nesté en toda la sociedad.') },
    ], { x: M, y: T + 0.05, w: CW, h: B - T - 0.12, cols: 2, size: 15, gap: 0.3 });
  }

  // --- Saturar la sociedad con sus valores (dos tarjetas ser / hacer)
  {
    // corte forzado del título (dos líneas equilibradas, sin dejar "valores" viuda); 28pt como el resto de títulos de dos líneas
    const s = H.content(pres, { title: 'El Reino de Dios se extiende a través\nde saturar la sociedad con sus valores', titleSize: 28 });
    // título de dos líneas → las tarjetas empiezan más abajo; altura 2.95" (cierran en 4.90" ≤ CONTENT_BOTTOM) para que el relleno inferior de las refs (≈0.3") iguale al lateral
    const gap = 0.3, cw = (CW - gap) / 2, h = 2.95, y0 = T + 0.5;
    const cols = [
      { x: M, fill: P.ICE, icon: 'LuFingerprint', circle: P.GOLD, iconColor: P.NAVY, label: 'Integridad', sub: '(ser)',
        key: 'Integridad =\nsantidad = amor.', refs: `Génesis${NB}1:26-28; 1${NB}Tesalonicenses${NB}1:1-12; Juan; Salmo${NB}7:8; 1${NB}Reyes${NB}9:4-5` },
      { x: M + cw + gap, fill: P.GOLD_TINT, icon: 'LuHammer', circle: P.NAVY, iconColor: P.GOLD, label: 'Trabajo', sub: '(hacer)',
        key: 'Amor en acción.', refs: `Mateo${NB}5:48; 1${NB}Pedro${NB}1:14-16` },
    ];
    for (const c of cols) {
      H.card(s, pres, { x: c.x, y: y0, w: cw, h, fill: c.fill, radius: 0.12 });
      // círculo 0.6" / icono 0.32" (misma unidad icono + etiqueta que en la diapositiva 57)
      await H.icon(s, pres, c.icon, { x: c.x + 0.3, y: y0 + 0.25, size: 0.32, circleSize: 0.6, circle: c.circle, color: c.iconColor });
      H.text(s, [
        { text: c.label, options: { bold: true, color: P.NAVY } },
        { text: ' ' + c.sub, options: { color: P.MUTED } },
      ], { x: c.x + 1.05, y: y0 + 0.2, w: cw - 1.3, h: 0.7, size: 17, valign: 'middle' });
      H.text(s, c.key, { x: c.x + 0.3, y: y0 + 1.05, w: cw - 0.6, h: 0.9, size: 24, bold: true, color: P.NAVY, valign: 'top', lineSpacing: 1.1 });
      H.text(s, c.refs, { x: c.x + 0.3, y: y0 + 2.07, w: cw - 0.6, h: 0.6, size: 14, color: P.MUTED, valign: 'top', lineSpacing: 1.25 });
    }
  }

  // --- ¿Cómo desarrollar la tarea? (tabla 5 columnas)
  {
    const s = H.content(pres, { title: '¿Cómo desarrollar la tarea?' });
    // pila superior bajada 0.12" para repartir el aire entre título, subtítulo, etiqueta y tabla
    H.text(s, 'Practicar el amor diariamente en la esfera de la sociedad donde Dios nos ha puesto para influir.',
      { x: M, y: 1.24, w: CW, h: 0.3, size: 14, color: P.INK, valign: 'middle' });
    const colW = [1.5, 1.85, 1.85, 1.85, 1.75];
    H.text(s, 'ÁREA DE NECESIDAD', { x: M + colW[0], y: 1.62, w: CW - colW[0], h: 0.22, size: 10.5, bold: true, color: P.GOLD_DARK, charSpacing: 2, align: 'center', valign: 'middle' });
    const rows = [
      ['Área de servicio', 'Sabiduría', 'Física', 'Espiritual', 'Social'],
      ['Familia',
        'Estudiar un proverbio en el devocional familiar cada día de la semana.',
        'Lavar los platos después de la cena, tres veces esta semana.',
        'Pedir a cada niño que haga la oración familiar un día a la semana.',
        'Llevar a mi esposa a una salida especial, sin los niños.'],
      ['Iglesia',
        'Enfocar un devocional acerca de cómo aplicar lo aprendido en el sermón del domingo.',
        'Ayudar este fin de semana con la limpieza de la iglesia.',
        'Orar 15 minutos cada día de esta semana por el pastor y los líderes de la iglesia.',
        'Sacar a pasear a un niño de la iglesia.'],
      ['Comunidad',
        'Visitar a los líderes electos de la comunidad para aprender sobre las necesidades locales y cómo poder ayudar.',
        'Recoger la basura que encuentre en la calle mientras camino cada día de esta semana.',
        'Invitar a mi vecino a cenar o a tomar café este fin de semana.',
        'Jugar al fútbol con los niños de los alrededores este fin de semana.'],
      ['Área de influencia',
        'Aconsejar, discipular, aplicar mi don.',
        'Mi servicio en cualquier lugar con excelencia.',
        'Conectarme con personas que Dios me muestre para ayudar.',
        'Relaciones a cualquier nivel.'],
    ];
    // Celdas de datos como objetos {text}: evita que la cadena se marque en negrita (String.prototype.bold)
    const data = rows.map((r, i) => i === 0 ? r : r.map(c => ({ text: c })));
    H.table(s, pres, data, { x: M, y: 1.92, w: CW, colW, size: 10, headerSize: 10.5, firstColBold: true });
  }

  // --- Transformación (dos listCards personal / social con icono)
  {
    const s = H.content(pres, { title: 'Transformación' });
    const gap = 0.3, cw = (CW - gap) / 2, y0 = T + 0.05, h = B - y0;
    // 15pt en ambas tarjetas; gap menor a la izquierda (6 ítems) para conservar aire bajo el último bullet
    H.listCard(s, pres, { x: M, y: y0, w: cw, h, tone: 'ice', title: 'TRANSFORMACIÓN PERSONAL', items: [
      'Una respuesta a las necesidades de otros.',
      'Conciencia del amor de Dios.',
      'Creatividad y dependencia de Dios.',
      'Habilidad para mostrar a Dios con amor.',
      'Intimidad con Dios.',
      'Amando a nuestros enemigos.',
    ], size: 15, titleSize: 13, gap: 8 });
    await H.icon(s, pres, 'LuUser', { x: M + cw - 0.25 - 0.55, y: y0 + 0.13, size: 0.3, circleSize: 0.55, circle: P.GOLD, color: P.NAVY });
    H.listCard(s, pres, { x: M + cw + gap, y: y0, w: cw, h, tone: 'navy', title: 'TRANSFORMACIÓN SOCIAL', items: [
      'Representar su gran agenda.',
      'Representar su agenda menor.',
      'Hacer visible el Reino de Dios.',
      'Dios, el director de nuestras relaciones.',
      'Un mensaje claro para los escépticos.',
    ], size: 15, titleSize: 13, gap: 20 });
    await H.icon(s, pres, 'LuUsers', { x: M + 2 * cw + gap - 0.25 - 0.55, y: y0 + 0.13, size: 0.3, circleSize: 0.55, circle: P.GOLD, color: P.NAVY });
  }

  // --- ¿Cómo discipular una nación? (etiqueta + párrafo | cita Isaías 2:2 + callout)
  {
    const s = H.content(pres, { title: '¿Cómo discipular una nación?' });
    const lw = 4.15, qx = M + lw + 0.35, qw = W - M - qx;
    H.text(s, 'UN CAMBIO DE REFORMA NACIONAL', { x: M, y: T + 0.08, w: lw, h: 0.25, size: 11, bold: true, color: P.GOLD_DARK, charSpacing: 2, valign: 'middle' });
    H.text(s, 'La única protección para una nación es un pueblo saturado del conocimiento de Dios y abrazado a la responsabilidad.',
      { x: M, y: T + 0.45, w: lw, h: 1.95, size: 20, color: P.INK, lineSpacing: 1.2, valign: 'top' });
    H.quote(s, pres, { x: qx, y: T + 0.05, w: qw, h: 2.15,
      text: 'Acontecerá que al final de los tiempos será confirmado el monte de la casa de Jehová como cabeza de los montes; será exaltado sobre los collados y correrán a Él todas las naciones.',
      ref: `Isaías${NB}2:2`, size: 14 });
    // corte forzado: dos líneas equilibradas (sin huérfana de dos palabras)
    H.callout(s, pres, { x: M, y: T + 2.55, w: CW, h: B - T - 2.55, text: 'La saturación de los valores y principios en la vida diaria\ndeterminará la cultura de una nación.', size: 17 });
  }

  // --- Declaración: la calidad del pueblo (corte forzado para dos líneas parejas)
  await H.statement(pres, {
    text: 'La calidad del pueblo determinará\nla calidad de una nación.',
    sub: 'Fuimos creados por Dios para administrar su mundo material y para crear la cultura humana que revela la imagen plena de Dios.',
    icon: 'LuMap',
  });

  // --- Esferas de influencia en la sociedad (dos tarjetas ICE con 4 filas icono + esfera + valor/nombre)
  {
    const s = H.content(pres, { title: 'Esferas de influencia en la sociedad' });
    H.text(s, `COLOSENSES${NB}1:15-20`, { x: M, y: 1.16, w: CW, h: 0.25, size: 11, bold: true, color: P.GOLD_DARK, charSpacing: 2, valign: 'middle' });
    const items = [
      { icon: 'LuLandmark', title: 'Gobierno', value: 'Justicia', name: '“Rey de Reyes”' },
      { icon: 'LuHouse', title: 'Familia', value: 'Amor y crianza', name: '“El Padre celestial”' },
      { icon: 'LuChurch', title: 'Iglesia', value: 'Misericordia y santidad', name: '“El supremo y sumo sacerdote”' },
      { icon: 'LuMicroscope', title: 'Ciencia y tecnología', value: 'Orden y poder', name: '“El Creador”' },
      { icon: 'LuCoins', title: 'Economía', value: 'Provisión', name: '“Dios es nuestro proveedor”' },
      { icon: 'LuGraduationCap', title: 'Educación', value: 'Conocimiento', name: '“El gran Maestro”' },
      { icon: 'LuNewspaper', title: 'Medios de comunicación', value: 'Verdad', name: '“Dios es la Palabra viva”' },
      { icon: 'LuMusic', title: 'Celebraciones', titleSub: '(artes y deportes)', value: 'Belleza', name: '“El alfarero, el Creador”', extra: `Cantar${NB}de${NB}los${NB}Cantares` },
    ];
    // tarjetas algo más abajo (T + 0.22) para separarlas de la etiqueta; vpad 0.2 da aire a la primera y última fila
    const gap = 0.3, cw = (CW - gap) / 2, y0 = T + 0.22, h = B - y0;
    const pad = 0.22, vpad = 0.2, d = 0.5, perCol = 4, rowH = (h - 2 * vpad) / perCol;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const col = Math.floor(i / perCol), row = i % perCol;
      const cx = M + col * (cw + gap);
      if (row === 0) H.card(s, pres, { x: cx, y: y0, w: cw, h, fill: P.ICE, radius: 0.12 });
      const ry = y0 + vpad + row * rowH;
      await H.icon(s, pres, it.icon, { x: cx + pad, y: ry + (rowH - d) / 2, size: 0.26, circleSize: d, circle: P.GOLD, color: P.NAVY });
      const runs = [{ text: it.title, options: { bold: true, color: P.NAVY, fontSize: 14 } }];
      if (it.titleSub) runs.push({ text: ' ' + it.titleSub, options: { color: P.MUTED, fontSize: 12 } });
      runs[runs.length - 1].options.breakLine = true;
      runs.push(
        { text: it.value, options: { color: P.INK } },
        { text: ' · ', options: { color: P.MUTED } },
        { text: it.name, options: { italic: true, bold: true, color: P.GOLD_DARK } },
      );
      if (it.extra) runs.push({ text: ' (' + it.extra + ')', options: { color: P.MUTED } });
      const tx = cx + pad + d + 0.15;
      H.text(s, runs, { x: tx, y: ry, w: cx + cw - pad - tx, h: rowH, size: 12.5, lineSpacing: 1.0, valign: 'middle' });
    }
  }

  // --- Declaración final: vocación y llamado
  await H.statement(pres, {
    text: 'Vocación y llamado son una misma cosa: es tan santo ser pastor como ser gerente. Somos llamados a llenar la tierra con su gloria.',
    ref: `Habacuc${NB}2:14`,
    icon: 'LuGlobe',
  });
};
