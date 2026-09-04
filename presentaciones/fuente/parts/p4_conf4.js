// Conferencia 4 — Mi personalidad (original slides 27–41)
module.exports = async function (pres, H) {
  const { P, M, W, CONTENT_TOP: T, CONTENT_BOTTOM: B } = H;
  const CW = W - 2 * M; // 8.8
  const NB = ' '; // espacio duro: "2 Corintios 12:9-10" nunca se parte a fin de línea

  // Iconos fijos por temperamento (se usan en toda la parte)
  const ICON = { colerico: 'LuFlame', sanguineo: 'LuSun', flematico: 'LuHandshake', melancolico: 'LuBird' };

  // Icono pequeño en círculo dorado a la derecha del título (identidad del temperamento)
  async function titleIcon(s, icon) {
    await H.icon(s, pres, icon, { x: W - M - 0.56, y: 0.64, size: 0.29, circleSize: 0.56, circle: P.GOLD, color: P.NAVY });
  }

  // --- Portada de la conferencia
  await H.section(pres, {
    n: 4, name: 'Mi personalidad', title: 'Mi personalidad',
    subtitle: 'Diferencia individual que distingue una persona de otra',
    icon: 'LuUsers',
  });

  // --- 1. Áreas fuertes y áreas débiles (dos listCard numeradas + frase en negrita)
  {
    const s = H.content(pres, { title: 'Áreas fuertes y áreas débiles' });
    const colW = (CW - 0.3) / 2, x2 = M + colW + 0.3, cardH = 2.6;
    H.listCard(s, pres, {
      x: M, y: T + 0.05, w: colW, h: cardH, tone: 'ice', title: 'Áreas fuertes', numbered: true, size: 14, items: [
        'Cada persona tiene sus áreas fuertes.',
        // Referencias con espacios duros + guion no separable (U+2011): la referencia baja entera de línea, nunca partida
        [{ text: 'Su actitud sobre sus áreas fuertes debe ser: ' }, { text: '“Gracias, Señor”', options: { bold: true, color: P.NAVY } }, { text: ` (Salmo${NB}139:13‑14).` }],
        'Busque maximizar el impacto de sus áreas fuertes.',
      ],
    });
    H.listCard(s, pres, {
      x: x2, y: T + 0.05, w: colW, h: cardH, tone: 'gold', title: 'Áreas débiles', numbered: true, size: 14, items: [
        'Cada persona tiene sus áreas débiles.',
        [{ text: 'Su actitud sobre las áreas débiles debe ser: ' }, { text: '“Yo confío en ti, Señor”', options: { bold: true, color: P.NAVY } }, { text: ` (2${NB}Corintios${NB}12:9‑10).` }],
        'Busque minimizar el impacto de sus áreas débiles.',
      ],
    });
    // Fila icono + frase: ≥0.3" de aire bajo las tarjetas (círculos en fy+0.05) y termina en 5.0" = B-0.05
    const fy = T + 0.05 + cardH + 0.3, fh = 0.6;
    await H.icon(s, pres, 'LuTrendingUp', { x: M + 0.05, y: fy + (fh - 0.5) / 2, size: 0.27, circleSize: 0.5, circle: P.GOLD, color: P.NAVY });
    H.text(s, 'Descubra lo que sabe hacer bien\ny hágalo más.', { x: M + 0.7, y: fy, w: colW - 0.7, h: fh, size: 14, bold: true, color: P.NAVY, valign: 'middle' });
    await H.icon(s, pres, 'LuTrendingDown', { x: x2 + 0.05, y: fy + (fh - 0.5) / 2, size: 0.27, circleSize: 0.5, circle: P.NAVY, color: P.GOLD });
    H.text(s, 'Descubra lo que no sabe hacer bien\ny hágalo menos.', { x: x2 + 0.7, y: fy, w: colW - 0.7, h: fh, size: 14, bold: true, color: P.NAVY, valign: 'middle' });
  }

  // --- 2. Las dimensiones del comportamiento (cuadrícula 2×2 con icono + apodo de conducta)
  {
    const s = H.content(pres, { title: 'Las dimensiones del comportamiento' });
    const items = [
      { icon: ICON.colerico, title: 'Colérico', text: 'Dominante · León · Tarea' },
      { icon: ICON.sanguineo, title: 'Sanguíneo', text: 'Influyente · Hombre · Gente' },
      { icon: ICON.melancolico, title: 'Melancólico', text: 'Cauteloso · Águila · Tarea' },
      { icon: ICON.flematico, title: 'Flemático', text: 'Sociable · Buey · Gente' },
    ];
    const gap = 0.3, cw = (CW - gap) / 2, ch = (3.35 - gap) / 2, y0 = T + 0.1;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const cx = M + (i % 2) * (cw + gap), cy = y0 + Math.floor(i / 2) * (ch + gap);
      H.card(s, pres, { x: cx, y: cy, w: cw, h: ch, fill: P.ICE, radius: 0.12 });
      const d = 0.78;
      await H.icon(s, pres, it.icon, { x: cx + 0.3, y: cy + (ch - d) / 2, size: 0.42, circleSize: d, circle: P.GOLD, color: P.NAVY });
      H.text(s, it.title, { x: cx + 0.3 + d + 0.3, y: cy + 0.3, w: cw - d - 0.9, h: 0.45, size: 20, bold: true, color: P.NAVY, valign: 'middle' });
      H.text(s, it.text, { x: cx + 0.3 + d + 0.3, y: cy + 0.78, w: cw - d - 0.9, h: 0.45, size: 14, color: P.INK, valign: 'middle' });
    }
  }

  // --- Plantilla: tres diapositivas por temperamento
  async function temperamento(c) {
    // (a) Perfil
    {
      const s = H.content(pres, { title: `El temperamento ${c.nombre}` });
      H.text(s, c.rasgos, { x: M, y: T - 0.06, w: CW, h: 0.4, size: 13, italic: true, color: P.MUTED, valign: 'middle' });
      const top = T + 0.6, bodyH = 2.1, leftW = 2.7;
      // Etiqueta grande con el apodo + icono
      H.card(s, pres, { x: M, y: top, w: leftW, h: bodyH, fill: P.ICE, radius: 0.12 });
      const d = 0.95;
      await H.icon(s, pres, c.icon, { x: M + (leftW - d) / 2, y: top + 0.2, size: 0.5, circleSize: d, circle: P.GOLD, color: P.NAVY });
      H.text(s, c.nombre.toUpperCase(), { x: M + 0.15, y: top + 1.25, w: leftW - 0.3, h: 0.25, size: 11, bold: true, color: P.GOLD_DARK, charSpacing: 2, align: 'center', valign: 'middle' });
      H.text(s, c.apodo, { x: M + 0.15, y: top + 1.5, w: leftW - 0.3, h: 0.5, size: 21, bold: true, color: P.NAVY, align: 'center', valign: 'middle' });
      // Los puntos del perfil, centrados verticalmente respecto a la tarjeta (bodyH).
      // c.perfilLines: líneas reales al renderizar (estHeight sobreestima con estas frases); si no, estimación.
      const bw = CW - leftW - 0.35, gap = 8, size = 15;
      const bh = Math.min(bodyH, c.perfilLines
        ? c.perfilLines * size * 1.2 * 1.1 / 72 + (c.perfil.length - 1) * gap / 72 + 0.06
        : H.estHeight(c.perfil.join('\n'), size, bw - 0.35, 1.1) + c.perfil.length * gap / 72);
      H.bullets(s, c.perfil, { x: M + leftW + 0.35, y: top + (bodyH - bh) / 2, w: bw, h: bh, size, gap });
      // Lema
      H.callout(s, pres, { x: M, y: top + bodyH + 0.3, w: CW, h: 0.6, text: `Su lema es: “${c.lema}”`, size: 16 });
    }

    // (b) Virtudes y debilidades
    {
      const s = H.content(pres, { title: `Virtudes y debilidades del ${c.nombre}`, titleW: CW - 0.9 });
      await titleIcon(s, c.icon);
      const gapX = 0.3, wV = c.split ? c.split[0] : (CW - gapX) / 2, wD = CW - gapX - wV;
      // Con alturas explícitas (heights) el par de tarjetas se centra verticalmente en el área útil;
      // en los demás casos arranca arriba (T + 0.05).
      const y0Base = T + 0.05, maxH = B - y0Base, pad = 0.25, gap = c.gap ?? 4;
      const y0 = c.heights ? y0Base + (maxH - Math.max(...c.heights)) / 2 : y0Base;
      const joinV = c.virtudes.join('\n'), joinD = c.debilidades.join('\n');
      const fit = (txt, w, n) => H.fitSize(txt, w - 2 * pad - 0.25, maxH - 0.4 - 0.45 - n * gap / 72, { max: 15, min: 11, lineSpacing: 1.1 });
      const size = c.size || Math.min(fit(joinV, wV, c.virtudes.length), fit(joinD, wD, c.debilidades.length));
      const need = (txt, w, n) => Math.min(maxH, 0.4 + 0.45 + H.estHeight(txt, size, w - 2 * pad - 0.25, 1.1) + n * gap / 72 + 0.12);
      // Alturas de las tarjetas: fullHeight → ambas a tope; heights → explícitas (estHeight sobreestima en textos largos);
      // debCols → Virtudes a contenido y Debilidades a tope; por defecto ambas iguales (la mayor de las dos).
      let hV, hD;
      if (c.fullHeight) hV = hD = maxH;
      else if (c.heights) [hV, hD] = c.heights;
      else if (c.debCols) { hV = need(joinV, wV, c.virtudes.length); hD = maxH; }
      else hV = hD = Math.max(need(joinV, wV, c.virtudes.length), need(joinD, wD, c.debilidades.length));
      H.listCard(s, pres, { x: M, y: y0, w: wV, h: hV, tone: 'ice', title: 'Virtudes', items: c.virtudes, size, gap });
      const xD = M + wV + gapX;
      if (!c.debCols) {
        H.listCard(s, pres, { x: xD, y: y0, w: wD, h: hD, tone: 'gold', title: 'Debilidades', items: c.debilidades, size, gap });
      } else {
        // Lista larga de frases cortas: dos columnas de viñetas dentro de la tarjeta dorada;
        // los ítems sobrantes (frases largas) van a lo ancho, debajo de las columnas.
        const [n1, n2] = c.debCols;
        const col1 = c.debilidades.slice(0, n1), col2 = c.debilidades.slice(n1, n1 + n2), tail = c.debilidades.slice(n1 + n2);
        H.card(s, pres, { x: xD, y: y0, w: wD, h: hD, fill: P.GOLD_TINT, radius: 0.12 });
        H.text(s, 'Debilidades', { x: xD + pad, y: y0 + pad * 0.8, w: wD - 2 * pad, h: 0.4, size: 15, bold: true, color: P.GOLD_DARK, valign: 'middle' });
        const by = y0 + pad * 0.8 + 0.45, innerW = wD - 2 * pad, colGap = 0.3, colW = (innerW - colGap) / 2;
        // c.colH: alto real de las columnas (estHeight sobreestima con frases cortas); si no, estimación.
        const colH = c.colH || Math.max(...[col1, col2].map(col => H.estHeight(col.join('\n'), size, colW - 0.25, 1.1) + col.length * gap / 72));
        H.bullets(s, col1, { x: xD + pad, y: by, w: colW, h: colH, size, gap });
        H.bullets(s, col2, { x: xD + pad + colW + colGap, y: by, w: colW, h: colH, size, gap });
        if (tail.length) H.bullets(s, tail, { x: xD + pad, y: by + colH, w: innerW, h: y0 + hD - pad * 0.8 - (by + colH), size, gap });
      }
    }

    // (c) Ejemplo bíblico
    {
      const s = H.content(pres, { title: `${c.ejemplo}, ${c.nombre}`, titleW: CW - 3 });
      H.text(s, 'Ejemplo bíblico', { x: W - M - 2.95, y: 0.64, w: 2.0, h: 0.56, size: 11, italic: true, color: P.MUTED, align: 'right', valign: 'middle' });
      await titleIcon(s, c.icon);
      const rows = [['Áreas fuertes', 'Áreas débiles']];
      const n = Math.max(c.fuertes.length, c.debiles.length);
      // Celdas como objetos {text}: con strings, H.table evalúa `c.bold` (String.prototype.bold) y pone todo el cuerpo en negrita.
      // La celda sobrante de la columna corta lleva un guion en MUTED para que la fila no parezca incompleta.
      const cell = (t) => t ? { text: t } : { text: '—', options: { color: P.MUTED } };
      for (let i = 0; i < n; i++) rows.push([cell(c.fuertes[i]), cell(c.debiles[i])]);
      const size = c.tableSize || 12;
      const rowH = c.rowH || Math.min(0.37, (3.3) / rows.length);
      H.table(s, pres, rows, { x: M, y: T + 0.1, w: CW, colW: [4.4, 4.4], size, headerSize: size, rowH });
    }
  }

  // --- 3–5. Colérico
  await temperamento({
    nombre: 'colérico', icon: ICON.colerico, apodo: 'El poderoso',
    rasgos: 'Obstinado, práctico, valiente, orgulloso, insensible, dominante, sarcástico',
    perfil: [
      'Quieren estar a cargo: son fuertes, establecer metas les da energías.',
      'Su área de trabajo refleja más función que forma.',
      'Ellos quieren resultados y quieren las cosas hechas a su manera.',
      'Pueden ser demandantes e impacientes.',
    ],
    perfilLines: 5,
    lema: 'Hazlo a mi manera y ahora',
    fullHeight: true, gap: 3, size: 13,
    virtudes: [
      'Tiene fuerte voluntad.',
      'No hay otro temperamento que tenga tantas cualidades naturales para edificar un carácter bueno y firme.',
      'Es una persona práctica.',
      'Tiene una mente aguda.',
      'Actúa en forma rápida y atrevida.',
      'La adversidad no lo hace desmayar. Él nunca se desalienta.',
    ],
    debilidades: [
      'La persona colérica es dura.',
      'Es impetuoso y violento.',
      'Demasiada confianza en sí misma.',
      'Es arrogante y dominante.',
      'Es astuto.',
      'Es vengativo.',
      'Si es criminal, es muy peligroso.',
      'En general tiene una naturaleza prosaica (tiene poca apreciación para las cosas finas de la vida, solamente aprecia los valores utilitarios).',
    ],
    ejemplo: 'Pablo',
    fuertes: [
      'Obtener resultados inmediatos', 'Persistencia', 'Tomar el liderazgo', 'Aceptar retos', 'Tomar decisiones rápidas',
      'Resolver problemas', 'Autosuficiencia', 'Dominantes · Dirigentes · Dinámicos', 'Ellos son los que mueven estilos mundiales',
    ],
    debiles: [
      'Falta de sensibilidad hacia los demás', 'Pasar por alto riesgos y precauciones', 'Tomar demasiadas responsabilidades',
      'Exigir demasiado de los demás', 'Impaciencia', 'Inflexible, no ceder', 'No prestar atención a los detalles', 'Disgustarse por las restricciones',
    ],
  });

  // --- 6–8. Sanguíneo
  await temperamento({
    nombre: 'sanguíneo', icon: ICON.sanguineo, apodo: 'El popular',
    rasgos: 'Entusiasta, cálido, conversador, generoso, inseguro, exagerado, desorganizado, egocéntrico',
    perfil: [
      'Ellos quieren que todo sea divertido.',
      'Sus áreas de trabajo son un poco desarregladas, desorganizadas y con colecciones.',
      'Con frecuencia tienen necesidad de la gente, actividad y conversación.',
      'Pueden ser egocéntricos.',
    ],
    perfilLines: 6,
    lema: 'Véanme',
    size: 13, split: [5.0, 3.5], heights: [2.3, 1.7], // a 13pt ambas tarjetas abrazan su contenido (~0.3" abajo)
    virtudes: [
      'La persona sanguínea tiene una habilidad dada por Dios para vivir en el presente.',
      'Penetra en los sentimientos y pensamientos de los otros.',
      'Se caracteriza por la ternura y la simpatía.',
      'Tiene gran potencialidad para vivir una vida abundante.',
    ],
    debilidades: [
      'Es posible que sea inconstante y superficial.',
      'No se puede confiar en él.',
    ],
    ejemplo: 'Pedro',
    fuertes: ['Optimista', 'Ser agradable', 'Saber cómo expresarse', 'Interactivo', 'Entusiasta', 'Causar una buena impresión', 'Persuasivo', 'Positivamente amigable'],
    debiles: ['No terminar lo que empieza', 'Sobrepromover', 'Sobreestimar los resultados esperados', 'No juzgar bien la capacidad de los demás', 'Impulsivo', 'Llegar a conclusiones muy rápido', 'Tomar muchas responsabilidades', 'Hablar demasiado'],
  });

  // --- 9–11. Flemático
  await temperamento({
    nombre: 'flemático', icon: ICON.flematico, apodo: 'El pacificador',
    rasgos: 'Sereno, simpático, eficiente, organizado, indolente, egoísta, testarudo, indeciso',
    perfil: [
      'Son de trato agradable, pacífico, alegre y relajado.',
      'Su área de trabajo es informal y sencilla.',
      'Prefieren no estar involucrados si el asunto causa conflictos.',
      'Pueden no cumplir sus compromisos y no llegar a las metas debido a que no llevan prisa.',
    ],
    perfilLines: 5,
    lema: '¿Cuál es la diferencia?',
    size: 13, split: [4.0, 4.5], heights: [2.35, 2.35], // 5 líneas por lado a 13pt; alto real (estHeight sobreestima)
    virtudes: [
      'La persona flemática tiene buen genio y es fácil de congeniar con él.',
      'Es de espíritu sereno y es persona de confianza.',
      'Tiene una mente práctica.',
    ],
    debilidades: [
      'La persona flemática se caracteriza por su lentitud.',
      'Es perezoso.',
      'Es oportunista.',
      'Es indiferente en lo de otros.',
      'Es altanero.',
    ],
    ejemplo: 'Abraham',
    fuertes: ['Dar apoyo', 'Lealtad', 'Consistencia', 'Ser complaciente', 'Buen oyente', 'Autocontrol', 'Desempeñarse conforme a los patrones establecidos'],
    debiles: ['Resistirse al cambio', 'Sobreposesivo', 'Indecisión', 'Indirecto con los demás', 'Le da trabajo cumplir con las fechas límite', 'Postergar', 'Demasiado indulgente', 'Falta de iniciativa'],
  });

  // --- 12–14. Melancólico
  await temperamento({
    nombre: 'melancólico', icon: ICON.melancolico, apodo: 'El perfecto',
    rasgos: 'Idealista, talentoso, leal, sacrificado, crítico, legalista, vengativo, inestable',
    perfil: [
      'Ellos piensan que cualquier cosa que se haga debe hacerse bien.',
      'Su área de trabajo es ordenada y todo está en su lugar.',
      'Son idealistas y el hecho de pensar les da energías.',
      'Con frecuencia son temperamentales y pueden ser artistas.',
    ],
    perfilLines: 4,
    lema: 'Por favor, entiéndanme',
    size: 13, split: [3.4, 5.1], debCols: [5, 4], colH: 1.5, heights: [3.1, 3.1], // Virtudes ocupa 8 líneas con split 3.4
    virtudes: [
      'Tiene una naturaleza rica y sensitiva.',
      'Hace todo de una manera cabal y profunda.',
      'Tiene el don de saber cuáles son sus limitaciones.',
      'Es fiel.',
      'Es digno de confianza.',
    ],
    debilidades: [
      'Es egoísta e infortunado.',
      'Es muy sensible.',
      'Es intransigente.',
      'Es difícil congeniar con él.',
      'Es pesimista.',
      'Es orgulloso.',
      'Es de naturaleza pasiva.',
      'Es probable que sea incapaz de ser práctico.',
      'Es indeciso.',
      'A menudo se sienten llamados a dedicarse a una obra que abarca toda su vida, idealizada y difícil.',
    ],
    ejemplo: 'Moisés',
    fuertes: ['Ordenado', 'Autodisciplinado', 'Concienzudo', 'Analítico', 'Competente', 'Preciso', 'Diplomático con la gente'],
    debiles: ['Indecisión', 'Demasiado rígido', 'Evitar las controversias', 'Sensible a la crítica', 'Inversión excesiva de tiempo en los detalles', 'Autoestima baja', 'Inflexibilidad en la metodología', 'Pesimismo'],
  });

  // --- 15. Maneras más efectivas de conectarse (iconRows)
  {
    // Corte manual del título (evita la viuda "personalidades"); titleSize fijo porque el auto-ajuste cuenta el salto como dos líneas y bajaría a 22pt.
    const s = H.content(pres, { title: 'Maneras más efectivas de conectarse\ncon estos tipos de personalidades', titleSize: 28 });
    await H.iconRows(s, pres, [
      { icon: ICON.colerico, title: 'Colérico', text: 'Comuníquele que usted lo aprecia a él y su trabajo.' },
      { icon: ICON.sanguineo, title: 'Sanguíneo', text: 'Dele atención y aprobación.' },
      { icon: ICON.flematico, title: 'Flemático', text: 'Aprenda a respetarlo.' },
      { icon: ICON.melancolico, title: 'Melancólico', text: 'Reconozca su necesidad emocional por el orden y la sensibilidad.' },
    ], { x: M, y: T + 0.35, w: CW, h: 3.2, rowH: 0.8, size: 18, circleSize: 0.5 }); // filas 1.8→5.0; círculos de 0.5 en filas de 0.8 → 0.3" de aire entre ellos y ≥0.3" bajo el título de dos líneas
  }
};
