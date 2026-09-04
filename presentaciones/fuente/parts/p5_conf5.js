// Conferencia 5 — Antecedentes de mi vida (original slides 42–47)
module.exports = async function (pres, H) {
  const { P, M, W, CONTENT_TOP: T, CONTENT_BOTTOM: B } = H;
  const NB = ' '; // espacio duro: las referencias bíblicas nunca se parten a fin de línea

  // --- Section cover (slide 42)
  await H.section(pres, {
    n: 5, name: 'Antecedentes de mi vida', title: 'Antecedentes de mi vida',
    verse: 'Y sabemos que en todas las cosas Dios obra para el bien de aquellos que lo aman, quienes han sido llamados para su propósito.',
    ref: `Romanos${NB}8:28`,
    icon: 'LuFootprints',
  });

  // --- 1. Filipenses 1:12 — declaración (versículo, en cursiva sin comillas como el resto de versículos)
  await H.statement(pres, {
    text: 'Quiero que sepan, hermanos, que lo que me ha pasado a mí realmente ha servido para la propagación del evangelio.',
    italic: true, ref: `Filipenses${NB}1:12`, icon: 'LuBookOpen', max: 28,
  });

  // --- 2. ¡Dios nunca desperdicia una pena! (slide 43): icono + frase grande + cita
  {
    const s = H.content(pres, { title: '¡Dios nunca desperdicia una pena!' });
    // Grupo bajado ~0.4" para centrarlo en la banda de contenido; héroe del mismo tamaño que el resto de la conferencia (1.0").
    await H.icon(s, pres, 'LuHandHeart', { x: M, y: T + 0.5, size: 0.52, circleSize: 1.0, circle: P.GOLD, color: P.NAVY });
    H.text(s, [
      { text: 'Dios quiere que tú ministres a las personas que ' },
      { text: '“están pasando por lo que tú pasaste”', options: { color: P.GOLD_DARK } },
      { text: '.' },
    ], { x: M, y: T + 1.65, w: 4.35, h: 1.9, size: 22, bold: true, color: P.NAVY, lineSpacing: 1.15, valign: 'top' });
    H.quote(s, pres, {
      x: 5.4, y: T + 0.45, w: W - M - 5.4, h: 2.85,
      text: 'Y Dios, que tan maravillosamente nos consuela y nos fortalece en nuestras dificultades y pruebas.',
      ref: `2${NB}Corintios${NB}1:3-4`,
      size: 20,
    });
  }

  // --- 3. Resumen: cuatro tipos de experiencias (4 icon cards)
  {
    const s = H.content(pres, { title: 'Cuatro tipos de experiencias' });
    H.text(s, 'Piensa a través de tu vida.', { x: M, y: T + 0.1, w: W - 2 * M, h: 0.35, size: 16, bold: true, color: P.NAVY, valign: 'top' });
    await H.iconCards(s, pres, [
      { icon: 'LuSparkles', title: 'Espirituales', text: 'Decisiones y tiempos significativos con Dios.' },
      { icon: 'LuHeartPulse', title: 'Dolorosas', text: 'Problemas, aflicciones, pruebas que te han enseñado algo.' },
      { icon: 'LuGraduationCap', title: 'Educativas', text: 'Dónde estudiaste y lo que eran tus temas favoritos.' },
      { icon: 'LuChurch', title: 'Ministeriales', text: '¿Cómo has servido en el pasado?' },
    ], { x: M, y: T + 0.8, w: W - 2 * M, h: 2.7, cols: 4, size: 14, gap: 0.3 });
  }

  // Unidad "N DE 4" (misma forma en las diapositivas 4–6 de esta parte): icono 0.6" + kicker + título en línea, frase de entrada debajo (16pt negrita navy).
  const unit = async (s, { x, y, w, icon, n, title, lead, circle = P.GOLD, iconColor = P.NAVY }) => {
    await H.icon(s, pres, icon, { x, y, size: 0.32, circleSize: 0.6, circle, color: iconColor });
    H.text(s, n, { x: x + 0.8, y: y - 0.02, w: w - 0.8, h: 0.22, size: 10, bold: true, color: P.GOLD_DARK, charSpacing: 2, valign: 'middle' });
    H.text(s, title, { x: x + 0.8, y: y + 0.2, w: w - 0.8, h: 0.4, size: 17, bold: true, color: P.NAVY, valign: 'top' });
    H.text(s, lead, { x, y: y + 0.8, w, h: 0.62, size: 16, bold: true, color: P.NAVY, lineSpacing: 1.1, valign: 'top' });
  };

  // --- 4. Experiencias espirituales (slide 44): tarjeta ICE (unidad "1 de 4") + párrafo
  {
    const s = H.content(pres, { title: 'Experiencias espirituales' });
    const CARD_W = 2.8, GAP = 0.4, RX = M + CARD_W + GAP, RW = W - M - RX;
    const cy = T + 0.05, ch = B - T - 0.1, pad = 0.25;
    H.card(s, pres, { x: M, y: cy, w: CARD_W, h: ch, fill: P.ICE, radius: 0.12 });
    // La unidad (≈1.35" de alto) se centra verticalmente en la tarjeta, igual que el párrafo de la derecha.
    await unit(s, { x: M + pad, y: cy + (ch - 1.35) / 2, w: CARD_W - 2 * pad, icon: 'LuSparkles', n: '1 DE 4', title: 'Espirituales', lead: 'Decisiones y tiempos significativos con Dios.' });
    const runs = [
      { text: 'Primero tu experiencia espiritual. Tiempos de decisiones significativas con Dios. Piensa a través de tu vida. ¿Cuándo te has sentido muy cerca de Dios? Apunta las veces con Dios que han tenido un gran significado para ti. Quizá cuando fuiste bautizado, cuando comprometiste tu vida a Cristo, un tiempo devocional con tu familia, o experiencia, conferencia, avivamiento o seminario que cambió tu vida. ' },
      { text: 'Anota tus experiencias espirituales.', options: { bold: true, color: P.NAVY } },
    ];
    const plain = runs.map(r => r.text).join('');
    const size = H.fitSize(plain, RW, ch - 0.2, { max: 16, min: 13, lineSpacing: 1.25 });
    H.text(s, runs, { x: RX, y: cy, w: RW, h: ch, size, color: P.INK, lineSpacing: 1.25, valign: 'middle' });
  }

  // --- 5. Experiencias dolorosas (slide 45): unidad "2 de 4" + párrafo | callout navy con la frase clave
  {
    const s = H.content(pres, { title: 'Experiencias dolorosas' });
    const LW = 4.6;
    await unit(s, { x: M, y: T + 0.05, w: LW, icon: 'LuHeartPulse', n: '2 DE 4', title: 'Dolorosas', lead: 'Luego, escribe tus experiencias dolorosas.' });
    H.text(s, 'Problemas, aflicciones, pruebas que te han enseñado algo. No puedes ser eficaz a menos que tengas la voluntad para hablar sobre estas cosas. Pero una vez que eres honesto con ellos vas a comprender que todos estamos afligidos de alguna manera.',
      { x: M, y: T + 1.45, w: LW, h: 2.1, size: 16, color: P.INK, lineSpacing: 1.25, valign: 'top' });
    H.callout(s, pres, {
      x: 5.6, y: T + 0.05, w: W - M - 5.6, h: 3.5,
      text: 'Las experiencias por las que has pasado, Dios quiere usarlas en tu vida para ayudar a otras personas.', size: 19,
    });
  }

  // --- 6. Experiencias educativas y ministeriales (slides 46–47): dos tarjetas en columnas
  {
    const s = H.content(pres, { title: 'Experiencias educativas y ministeriales' });
    const GAP = 0.3, cw = (W - 2 * M - GAP) / 2, cy = T + 0.05, ch = B - T - 0.1, pad = 0.25;
    const cards = [
      {
        icon: 'LuGraduationCap', n: '3 DE 4', title: 'Educativas', fill: P.ICE, circle: P.GOLD, iconColor: P.NAVY,
        lead: 'Después están tus experiencias educativas.',
        runs: [
          { text: 'Escribe dónde estudiaste, lo que eran tus temas favoritos. Esa es frecuentemente una cosa importante para saber. ¿Qué realmente te gustó en la escuela? ' },
          { text: 'Anota esas cosas.', options: { bold: true, color: P.NAVY } },
        ],
        // Frase de entrada a dos líneas y párrafo corto: cuerpo más aireado para equilibrar con la tarjeta hermana.
        bodyY: 1.8, lineSpacing: 1.4,
      },
      {
        icon: 'LuChurch', n: '4 DE 4', title: 'Ministeriales', fill: P.GOLD_TINT, circle: P.NAVY, iconColor: P.GOLD,
        lead: 'Anota tus experiencias del ministerio.',
        runs: [
          { text: '¿Cómo has servido en el pasado? ¿Qué hiciste en los servicios de la iglesia? Para algunos eso va a quedar en blanco, porque nunca han servido antes. Otros tienen una o dos cosas. Algunos tienen una lista larga de quince o veinte años de servicio.' },
        ],
        bodyY: 1.55, lineSpacing: 1.2,
      },
    ];
    const size = 14;
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i], cx = M + i * (cw + GAP);
      H.card(s, pres, { x: cx, y: cy, w: cw, h: ch, fill: c.fill, radius: 0.12 });
      await unit(s, { x: cx + pad, y: cy + pad, w: cw - 2 * pad, icon: c.icon, n: c.n, title: c.title, lead: c.lead, circle: c.circle, iconColor: c.iconColor });
      H.text(s, c.runs, { x: cx + pad, y: cy + c.bodyY, w: cw - 2 * pad, h: ch - c.bodyY - 0.2, size, color: P.INK, lineSpacing: c.lineSpacing, valign: 'top' });
    }
  }
};
