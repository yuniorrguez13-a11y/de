// Conferencia 1 — Mi propósito en la vida (original slides 2–7)
module.exports = async function (pres, H) {
  const { P, M, W, CONTENT_TOP: T, CONTENT_BOTTOM: B } = H;
  const NB = ' '; // espacio duro para referencias bíblicas

  // --- Section cover
  await H.section(pres, {
    n: 1, name: 'Mi propósito en la vida', title: 'Mi propósito en la vida',
    verse: 'Jesús dijo: “Para esto yo he nacido y para esto he venido al mundo, para dar testimonio de la verdad”.', ref: `Juan${NB}18:37`,
    icon: 'LuCompass',
  });

  // --- Tres tipos de personas (3 numbered cards)
  {
    const s = H.content(pres, { title: 'Tres tipos de personas' });
    H.numberCards(s, pres, [
      { text: 'Aquellos que parecen no darse cuenta de las cosas que pasan a su alrededor.' },
      { text: 'Aquellos que preguntan: ¿Qué ha sucedido?' },
      { text: 'Aquellos que hacen que las cosas sucedan.' },
    ], { x: M, y: T + 0.45, w: W - 2 * M, h: 2.4, cols: 3, size: 17 });
  }

  // --- Valorar cómo fui creado (párrafo a ancho completo + callout al pie)
  {
    const s = H.content(pres, { title: 'Valorar cómo fui creado' });
    H.text(s, 'Tú fuiste diseñado por Dios no para mezclarte con todos, sino para destacar en medio de todos. El diseño individual es algo tan verdadero de la humanidad como lo es su naturaleza.',
      { x: M, y: T + 0.05, w: 7.4, h: 1.25, size: 17, lineSpacing: 1.2, valign: 'top' });
    await H.icon(s, pres, 'LuSparkles', { x: M, y: T + 1.55, size: 0.3, circleSize: 0.55, circle: P.GOLD, color: P.NAVY });
    H.text(s, 'Un diseño único', { x: M + 0.7, y: T + 1.55, w: 5, h: 0.55, size: 15, bold: true, color: P.NAVY, valign: 'middle' });
    H.callout(s, pres, { x: M, y: B - 1.15, w: W - 2 * M, h: 1.1, text: '“Dios te hizo de esta manera porque Él quería que tú fueras perpetuamente raro”.', size: 20 });
  }

  // --- Un diseño único (Salmo 139:16 + principio)
  {
    const s = H.content(pres, { title: 'Un diseño único' });
    H.quote(s, pres, { x: M, y: T + 0.3, w: 4.1, h: 2.9, text: 'Mi embrión vieron tus ojos, y en tu libro estaban escritas todas aquellas cosas que fueron formadas sin faltar una de ellas.', ref: `Salmo${NB}139:16`, size: 17 });
    H.text(s, 'Cada cosa en el universo de Dios revela la infinidad de Dios, la diversidad de Dios, la individualidad de Dios. Dios crea diferentes individualidades. Dios mantiene la identidad y la individualidad de cada cosa que Él ha creado.',
      { x: 5.05, y: T + 0.3, w: 4.35, h: 2.9, size: 17, lineSpacing: 1.2, valign: 'middle' });
  }

  // --- ¿En qué somos semejantes a Dios? (3 icon cards)
  {
    const s = H.content(pres, { title: '¿En qué somos semejantes a Dios?' });
    H.text(s, [
      { text: 'Todo lo que Dios hizo es perfecto y completo.', options: { bold: true, color: P.NAVY, breakLine: true } },
      { text: 'Cada cosa es única (ej.: ningún copo de nieve es igual a otro).' },
    ], { x: M, y: T + 0.05, w: W - 2 * M, h: 0.65, size: 15, lineSpacing: 1.15 });
    await H.iconCards(s, pres, [
      { icon: 'LuBrain', title: 'Mente', text: 'Para gobernarse a sí mismo por la verdad de Dios.' },
      { icon: 'LuScale', title: 'Voluntad', text: 'Elecciones.' },
      { icon: 'LuHeart', title: 'Emociones', text: 'Consecuencias.' },
    ], { x: M, y: T + 0.95, w: W - 2 * M, h: 2.2, cols: 3, size: 15 });
  }

  // --- Dios nos creó con un diseño único (numbered list + callout)
  {
    const s = H.content(pres, { title: 'Dios nos creó con un diseño único' });
    H.bullets(s, [
      [{ text: 'Dios tomó una materia física; lo que nos dio la vida fue su aliento, por eso es que ' }, { text: 'somos seres espirituales', options: { bold: true, color: P.NAVY } }, { text: '.' }],
      [{ text: 'Dios nos creó como ' }, { text: 'un ser único e individual para discernir', options: { bold: true, color: P.NAVY } }, { text: ' el bien y el mal. La ley de la naturaleza está impresa en el diseño interno de cada individuo.' }],
      [{ text: 'Dios ha hecho todo y le ha dado un orden. Hasta los animales tienen un orden. Charles Montesquieu dijo que es raro que el único ser que Dios hizo con la mentalidad de razonar es el que no vive según el ' }, { text: 'orden y diseño', options: { bold: true, color: P.NAVY } }, { text: ' que Dios planeó para él.' }],
      [{ text: 'Dios es el que conoce cómo debe funcionar el ser que ha creado. Dio los 10 mandamientos para que el hombre se guiara por ellos. Esos mandamientos están ' }, { text: 'impresos en nuestro corazón', options: { bold: true, color: P.NAVY } }, { text: '.' }],
    ], { x: M, y: T + 0.05, w: W - 2 * M, h: 2.85, size: 14, numbered: true, gap: 10, lineSpacing: 1.15 });
    H.callout(s, pres, { x: M, y: T + 3.0, w: W - 2 * M, h: 0.6, text: 'Cada persona fue creada por Dios para que sea única y distinta.', size: 16 });
  }

  // --- La individualidad
  {
    const s = H.content(pres, { title: 'La individualidad' });
    H.quote(s, pres, { x: M, y: T + 0.05, w: W - 2 * M, h: 1.1, text: 'Todas las cosas por él fueron hechas, y sin él nada de lo que ha sido hecho, fue hecho.', ref: `Juan${NB}1:3`, size: 16 });
    H.listCard(s, pres, { x: M, y: T + 1.45, w: W - 2 * M, h: 2.1, tone: 'ice', title: 'Declaración del principio de individualidad', items: [
      'Cada cosa en el universo de Dios revela la infinidad de Dios, la diversidad de Dios, la individualidad de Dios.',
      'Dios crea diferentes individualidades.',
      'Dios mantiene la identidad y la individualidad de cada cosa que Él ha creado.',
    ], size: 13, titleSize: 14, gap: 14 });
  }

  // --- ¿Qué muestra que soy “yo”? (two columns)
  {
    const s = H.content(pres, { title: '¿Qué muestra que soy “yo”?' });
    const colW = (W - 2 * M - 0.3) / 2;
    H.card(s, pres, { x: M, y: T + 0.05, w: colW, h: 3.5, fill: P.ICE, radius: 0.12 });
    H.card(s, pres, { x: M + colW + 0.3, y: T + 0.05, w: colW, h: 3.5, fill: P.GOLD_TINT, radius: 0.12 });
    await H.icon(s, pres, 'LuFingerprint', { x: M + 0.25, y: T + 0.3, size: 0.32, circleSize: 0.6, circle: P.GOLD, color: P.NAVY });
    H.text(s, 'Identificación externa', { x: M + 1.0, y: T + 0.3, w: colW - 1.2, h: 0.6, size: 16, bold: true, color: P.NAVY, valign: 'middle' });
    H.bullets(s, ['Mi perfil o silueta', 'Mis manos son únicas', 'Mis huellas son únicas', 'Mi nombre es mi propiedad', 'Mi fotografía'], { x: M + 0.25, y: T + 1.1, w: colW - 0.5, h: 2.3, size: 16, gap: 12 });
    await H.icon(s, pres, 'LuHeart', { x: M + colW + 0.55, y: T + 0.3, size: 0.32, circleSize: 0.6, circle: P.NAVY, color: P.GOLD });
    H.text(s, 'Identificación interna', { x: M + colW + 1.3, y: T + 0.3, w: colW - 1.2, h: 0.6, size: 16, bold: true, color: P.NAVY, valign: 'middle' });
    H.bullets(s, ['Pensamientos', 'Elecciones', 'Talentos / habilidades', 'Carácter', 'Mi corazón y mi alma'], { x: M + colW + 0.55, y: T + 1.1, w: colW - 0.5, h: 2.3, size: 16, gap: 12 });
  }
};
