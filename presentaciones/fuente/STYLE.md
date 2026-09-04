# Guía de estilo y API — deck "Conociendo mi Diseño"

Rediseño (2026) de una presentación de 2006 de la Iglesia Sendas de Justicia (Prof. Tamara González).
Objetivo: **ultra limpio, moderno, muy presentable**, conservando las frases de la autora.

## Archivos
- `design.js` — paleta, tipografía y componentes (API abajo). **No lo modifiques**; si te falta algo, constrúyelo en tu parte con `H.text`/`H.card`/`H.icon`.
- `parts/pN_*.js` — cada parte exporta `module.exports = async function (pres, H) { ... }` y añade sus diapositivas en orden.
- `parts/p1_conf1.js` — **ejemplo de referencia**: léelo completo antes de escribir.
- `build.js` — `node build.js --parts p2 --out out/p2.pptx` construye solo tu parte (o todo, sin `--parts`).
- `render.sh` — `./render.sh out/p2.pptx` → PDF + `out/p2_img/slide-N.jpg` (míralos TODOS con la herramienta de lectura de imágenes).
- `../content_original.md` — texto original completo por diapositiva (`<!-- Slide number: N -->`).
- `../orig-thumbs-{1..5}.jpg` — miniaturas del original, para ver énfasis/estructura.

## Lienzo
16:9 = 10" × 5.625". Margen `M = 0.6`. En diapositivas de contenido el área útil va de `y = H.CONTENT_TOP (1.45)` a `y = H.CONTENT_BOTTOM (5.05)` (3.6" de alto, 8.8" de ancho). El pie de página (título del curso + número) ya lo pone `H.content`.

## Paleta (`H.P`)
- `NAVY` 1B2A49 — dominante: fondos de portadas/secciones/declaraciones, títulos, texto destacado.
- `GOLD` D9A441 — acento: círculos de iconos, numerales grandes, kickers en fondo oscuro. `GOLD_DARK` A8792A para texto dorado sobre blanco. `GOLD_TINT` FBF4E3 tarjeta suave dorada (citas).
- `ICE` F1F4F9 — tarjeta suave azulada (contenido). `WHITE`.
- `INK` 1F2A3C texto; `MUTED` 6B7787 secundario; `LINE` D8DFEA hairlines; `LIGHT_ON_DARK` C9D3E6 texto secundario sobre navy; `NAVY2` 26395F tarjetas sobre navy.
- Regla 60/30/10: mucho blanco/navy, ICE/GOLD_TINT de apoyo, GOLD solo como acento pequeño. Nunca colores fuera de la paleta.

## Tipografía
- Calibri para todo; **Cambria itálica solo para citas bíblicas** (lo hace `H.quote`/`H.statement({italic:true})`).
- Título de diapositiva 28pt bold navy (automático). Kicker 10pt dorado mayúsculas (automático: "CONFERENCIA N · NOMBRE").
- Cuerpo 14–17pt. Mínimo absoluto 11pt (solo tablas densas: 9–10pt). Etiquetas 10–12pt.
- Texto de cuerpo alineado a la izquierda; centrado solo en declaraciones/callouts.

## Motivo visual
Huella dactilar (identidad/diseño único) en fondos navy + **iconos Lucide dentro de círculos dorados**. Sin líneas de acento bajo títulos, sin barras/franjas de color, sin sombras fuertes, sin degradados, sin clip art.

## Variedad obligatoria
No repitas el mismo layout en dos diapositivas seguidas. Menú:
1. `numberCards` — listas de 3–6 puntos con numeral dorado grande.
2. `iconCards` — categorías/conceptos con icono (2–4 columnas; 2 filas máx).
3. `iconRows` — filas icono + título + descripción (máx 5).
4. `listCard` ×2 — comparación dos columnas (fuerte/débil, externo/interno, ser/hacer).
5. `quote` + párrafo — versículo en tarjeta dorada + texto al lado.
6. `callout` — frase clave en tarjeta navy (junto a un párrafo o al pie).
7. `table` — tablas nativas (encabezado navy, cebra ICE).
8. `statement` — diapositiva navy con una sola frase grande (transiciones, versículos, "descubre…").
9. Párrafo + `bullets` numerados con negritas (`[{text}, {text, options:{bold:true,color:P.NAVY}}]`).
Toda diapositiva de contenido lleva al menos un elemento visual (icono, tarjeta, tabla, callout o cita).

## Contenido — reglas
- **Conserva las frases de la autora.** Puedes corregir ortografía, acentos, puntuación y concordancia (tú→tu posesivo, "planeo"→"planeó", "Montesquiú"→"Montesquieu", "Génisis"→"Génesis", "Acontecedera"→"Acontecerá", "determinara"→"determinará", "elasunto"→"el asunto", "casa que se haga"→"cosa que se haga", "hagadebe"→"haga debe", "de el mana"→"de él mana", "nuestros corazón"→"nuestro corazón", "Cautelosa"→"Cauteloso", "límites"→"límites").
- Palabras EN MAYÚSCULAS de énfasis → negrita navy en minúsculas normales (salvo siglas/acrónimos como FORMA, EKG y los nombres de sección).
- Comillas: usa comillas dobles rectas "…" o «…»; no dupliques comillas.
- No inventes contenido ni citas nuevas. Puedes añadir solo micro-etiquetas estructurales (p. ej. "Paso 1", "Lema:", "Ejemplo bíblico") y dividir una diapositiva sobrecargada en dos.
- Referencias bíblicas: formato "Juan 18:37", "1 Corintios 12:11", "2 Timoteo 1:11", "Salmo 139:16". Colócalas en `ref` de `quote`, o entre paréntesis al final de la frase.
- Idioma: español, con signos ¿¡ de apertura.

## API (`H`) — firmas
```js
const { P, M, W, CONTENT_TOP: T, CONTENT_BOTTOM: B } = H;   // W=10, M=0.6, T=1.45, B=5.05
await H.section(pres, { n, name, title, subtitle?, verse?, ref?, icon? })     // portada de conferencia (navy). `name` alimenta el kicker de las siguientes.
const s = H.content(pres, { title, titleSize? })                              // diapositiva blanca con kicker + título + pie
await H.statement(pres, { text, icon?, ref?, sub?, italic?, size?, max? })    // navy, frase grande centrada; italic:true = Cambria (versículo)
H.text(s, 'texto' | runs, { x,y,w,h, size, color, bold, italic, align, valign, font, lineSpacing, spaceAfter, charSpacing })
H.bullets(s, items, { x,y,w,h, size, numbered?, gap?, color? })  // items: 'str' | {text,bold} | [{text},{text,options:{bold:true,color:P.NAVY}}]
H.card(s, pres, { x,y,w,h, fill?, radius?, line?, shadow? })
await H.icon(s, pres, 'LuHeart', { x,y, size, circle?: P.GOLD, circleSize?, color? })   // react-icons Lucide (Lu*), también Fa*/Hi*/Tb*/Pi*
H.quote(s, pres, { x,y,w,h, text, ref?, size?, dark?, fill?, align?, valign? })
H.callout(s, pres, { x,y,w,h, text, size?, fill?, color?, bold? })
H.listCard(s, pres, { x,y,w,h, title?, items, tone: 'ice'|'gold'|'navy'|'white', numbered?, size?, titleSize? })
H.numberCards(s, pres, [{ num?, title?, text }], { x,y,w,h, cols, size?, titleSize?, numSize? })
await H.iconCards(s, pres, [{ icon, title, text }], { x,y,w,h, cols, size?, circle?, iconColor? })
await H.iconRows(s, pres, [{ icon, title, text? }], { x,y,w,h, rowH?, size?, circleSize? })
H.table(s, pres, rows, { x,y,w, colW:[...], size?, headerSize?, rowH?, header?: true, zebra?: true, firstColBold?, align? })
H.fitSize(text, wIn, hIn, { max, min })   // estimación de tamaño que cabe; úsala para textos largos
```
Iconos disponibles (Lucide): LuFingerprint LuHeart LuHeartPulse LuCompass LuUsers LuUser LuSparkles LuBookOpen LuGift LuBrain LuEye LuHand LuCrown LuGlobe LuActivity LuLightbulb LuTarget LuPuzzle LuShield LuFlame LuSprout LuMap LuLayers LuScale LuChurch LuHouse LuBuilding2 LuGraduationCap LuHammer LuMessageCircle LuStar LuCheck LuX LuQuote LuFootprints LuMountain LuSun LuBaby LuPenLine LuListChecks LuScrollText LuHandHeart LuCircleCheck LuCircleX LuTrendingUp LuAward LuBookMarked LuHandshake LuBriefcase LuMusic LuNewspaper LuMicroscope LuCoins LuLandmark LuBird LuCat LuDog (cualquier nombre de https://lucide.dev con prefijo Lu; si no existe, `node -e "console.log(!!require('react-icons/lu').LuNombre)"`).

## Proceso de trabajo (obligatorio)
1. Lee `STYLE.md`, `design.js` (solo firmas) y `parts/p1_conf1.js`. Lee tu rango en `../content_original.md` y mira la miniatura original correspondiente.
2. Planifica cada diapositiva: layout + texto final. Divide diapositivas sobrecargadas; nunca más de ~90 palabras por diapositiva de contenido salvo tablas.
3. Escribe `parts/pN_xxx.js`. Construye: `node build.js --parts pN --out out/pN.pptx`. Renderiza: `./render.sh out/pN.pptx`.
4. **Mira cada imagen** `out/pN_img/slide-*.jpg` con la herramienta de lectura. Busca: texto desbordado o cortado, solapes, elementos a <0.3" entre sí, márgenes <0.5", huecos enormes, texto minúsculo, tarjetas medio vacías, tildes/typos.
5. Corrige y vuelve a renderizar hasta que quede limpio. Solo entonces termina.
6. Devuelve un informe breve: lista de diapositivas producidas (título + layout), cambios de texto que hiciste más allá de ortografía, y cualquier duda.
