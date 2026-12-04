// Generates posters/index.html: each link quote as a poster, with a wall view.

// Each poster gets one classic typeface and a background and ink colour that suit it.
// Display typefaces have hairlines that phone screens draw almost invisibly, so on small screens
// each poster uses a sturdier weight (phoneWeight), or the text cut of the same design (phoneFont).
const STYLES = [
  { font: "'Bodoni Moda', serif",          bg: '#6B1E1E', ink: '#F3E9D7', italic: false, phoneWeight: 500 },
  { font: "'EB Garamond', serif",          bg: '#F2EBDD', ink: '#1C1A17', italic: true,  phoneWeight: 500 },
  { font: "'Libre Caslon Text', serif",    bg: '#1F3A2E', ink: '#ECE4CF', italic: false },
  { font: "'Playfair Display', serif",     bg: '#D9A441', ink: '#2A1E0E', italic: false, phoneWeight: 500 },
  { font: "'Cormorant Garamond', serif",   bg: '#18233A', ink: '#F1E6D2', italic: true,  phoneWeight: 600 },
  { font: "'Bodoni Moda', serif",          bg: '#EED6CF', ink: '#5A1F2B', italic: true,  phoneWeight: 500 },
  { font: "'Playfair Display', serif",     bg: '#1E3FAE', ink: '#F5F0E6', italic: true,  phoneWeight: 500 },
  { font: "'DM Serif Display', serif",     bg: '#151413', ink: '#EDE6D6', italic: false, phoneFont: "'DM Serif Text', serif" },
  { font: "'Libre Caslon Text', serif",    bg: '#B9C3A5', ink: '#1F2A1C', italic: true  },
  { font: "'EB Garamond', serif",          bg: '#A8361F', ink: '#FBF3E6', italic: false, phoneWeight: 500 },
  { font: "'DM Serif Display', serif",     bg: '#E4DCCB', ink: '#23314F', italic: true,  phoneFont: "'DM Serif Text', serif" },
  { font: "'Cormorant Garamond', serif",   bg: '#3B2A22', ink: '#E9D9BF', italic: false, phoneWeight: 600 },
];

const FONTS = 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..500;1,6..96,400..500&family=Cormorant+Garamond:ital,wght@0,500..600;1,500..600&family=DM+Serif+Display:ital@0;1&family=DM+Serif+Text:ital@0;1&family=EB+Garamond:ital,wght@0,400..500;1,400..500&family=Libre+Caslon+Text:ital@0;1&family=Playfair+Display:ital,wght@0,400..700;1,400..700&display=swap';

// Bad taste: every poster as a 1999 homepage would have made it, each with its own treatment.
// gf is the Google Fonts family to load (system originals like Comic Sans and Impact come first in
// the stack where people have them). bg can be any CSS background; shadow is a text-shadow; scale
// adjusts the type size for wide or narrow fonts; css is extra styling for the quote itself, and
// inner for the poster's inner box. After the last one, posters mix one style's type with another's
// colours, so new bookmarks still get a combination nobody else has.
const GRADIENT_TEXT = (g) => 'background:' + g + ';-webkit-background-clip:text;background-clip:text;color:transparent;';
const BAD_STYLES = [
  { gf: 'Comic Neue', font: "'Comic Sans MS', 'Comic Neue', cursive", bg: '#FF00FF', ink: '#FFFF00', shadow: '3px 3px 0 #00C000', weight: 700 },
  { gf: 'Uncial Antiqua', font: "Papyrus, 'Uncial Antiqua', fantasy", bg: 'linear-gradient(135deg, #FF8C00, #FF0080)', ink: '#00FFFF', shadow: '2px 2px 0 #000080', scale: 0.85 },
  { gf: 'Anton', font: "Impact, 'Anton', sans-serif", bg: '#00FF00', ink: '#FF0000', shadow: '3px 3px 0 #000', upper: true },
  { gf: 'Lobster', font: "'Lobster', cursive", bg: 'repeating-linear-gradient(45deg, #FFB6C1 0 22px, #FFFFFF 22px 44px)', ink: '#8B008B', shadow: '2px 2px 0 #FFFF00' },
  { gf: 'Creepster', font: "'Creepster', cursive", bg: '#000000', ink: '#39FF14', shadow: '0 0 12px #39FF14', scale: 1.05 },
  { gf: 'Pacifico', font: "'Pacifico', cursive", bg: 'linear-gradient(#00FFFF, #FF00FF)', ink: '#FFFFFF', shadow: '2px 2px 0 #0000FF, 4px 4px 0 #FF0000', scale: 0.85 },
  { gf: 'Press Start 2P', font: "'Press Start 2P', monospace", bg: '#0000AA', ink: '#FFFF55', shadow: '3px 3px 0 #FF55FF', scale: 0.6 },
  { gf: 'Bangers', font: "'Bangers', cursive", bg: 'radial-gradient(circle, #FFFF00, #FF4500)', ink: '#000000', shadow: '3px 3px 0 #FFFFFF', upper: true, scale: 1.05 },
  { gf: 'Dancing Script', font: "'Brush Script MT', 'Dancing Script', cursive", bg: '#FFD1DC', ink: '#FF0000', shadow: '1px 1px 0 #00FF00', weight: 700, scale: 1.1 },
  // Web-safe fonts at their most unsafe: default link blue, spellcheck squiggles, ridge border, tiled background.
  { font: "'Times New Roman', Times, serif", bg: 'repeating-conic-gradient(#C0C0C0 0 25%, #E0E0E0 0 50%) 0 0 / 16px 16px', ink: '#0000EE', shadow: '1px 1px 0 #FFFF00', weight: 700, italic: true,
    css: 'text-decoration: underline wavy #FF0000; text-decoration-thickness: 2px; text-underline-offset: 6px; text-align: center;',
    inner: 'align-items: center; border: 12px ridge #FF00FF; background: radial-gradient(circle, transparent 60%, rgba(255,255,0,.6));' },
  { gf: 'Rye', font: "'Rye', serif", bg: 'repeating-linear-gradient(90deg, #8B4513 0 30px, #A0522D 30px 60px)', ink: '#FFD700', shadow: '2px 2px 0 #000', scale: 0.85 },
  { gf: 'Shrikhand', font: "'Shrikhand', cursive", bg: '#7FFF00', ink: '#FF1493', shadow: '3px 3px 0 #0000FF' },
  // Meme
  { gf: 'Anton', font: "Impact, 'Anton', sans-serif", bg: 'linear-gradient(#6B8CAE, #D9C7A0 70%, #7A6A4F)', ink: '#FFFFFF', upper: true, scale: 1.1,
    shadow: '2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 3px 0 #000', css: 'text-align: center;', inner: 'align-items: center;' },
  { gf: 'Monoton', font: "'Monoton', cursive", bg: '#000000', ink: '#FFFFFF', scale: 0.8, shadow: 'none',
    css: GRADIENT_TEXT('linear-gradient(90deg, #FF0000, #FF8C00, #FFFF00, #00FF00, #00FFFF, #FF00FF)') + 'text-align: center;' },
  { gf: 'Bungee Shade', font: "'Bungee Shade', cursive", bg: '#FFEB3B', ink: '#E91E63', scale: 0.72 },
  { gf: 'Rubik Glitch', font: "'Rubik Glitch', sans-serif", bg: '#111111', ink: '#FF00FF', shadow: '-3px 0 #00FFFF, 3px 0 #FF0000' },
  { gf: 'Nosifer', font: "'Nosifer', cursive", bg: '#FFFFFF', ink: '#CC0000', shadow: '0 4px 2px #660000', scale: 0.6 },
  { gf: 'Fascinate', font: "'Fascinate', cursive", bg: 'radial-gradient(circle at 30% 30%, #9B30FF, #2E0854)', ink: '#FFD700', shadow: '0 0 6px #FF69B4, 3px 3px 0 #000' },
  { gf: 'UnifrakturMaguntia', font: "'UnifrakturMaguntia', cursive", bg: '#FF69B4', ink: '#000000', shadow: '2px 2px 0 #FFFFFF', scale: 1.05, css: 'text-align: center;', inner: 'align-items: center;' },
  // On lined paper, slightly wonky
  { gf: 'Rock Salt', font: "'Rock Salt', cursive", bg: 'repeating-linear-gradient(#FFFFFF 0 28px, #99CCFF 28px 30px)', ink: '#1A1AFF', shadow: 'none', scale: 0.7, css: 'transform: rotate(-4deg);', inner: 'border-left: 6px double #FF6666;' },
  { gf: 'VT323', font: "'VT323', monospace", bg: '#000000', ink: '#33FF33', shadow: '0 0 8px #33FF33', scale: 1.15,
    inner: 'background: repeating-linear-gradient(transparent 0 3px, rgba(0,0,0,.35) 3px 4px);' },
  // Hazard tape
  { gf: 'Orbitron', font: "'Orbitron', sans-serif", bg: 'repeating-linear-gradient(45deg, #FFD700 0 30px, #000000 30px 60px)', ink: '#FFFF00', shadow: '2px 2px 0 #000', weight: 900, scale: 0.8, upper: true,
    css: 'background: #FF0000; padding: 0.6em 0.7em; border: 6px dashed #FFFF00; box-shadow: 0 0 0 6px #FF0000, 8px 8px 0 6px #000; transform: rotate(-3deg); letter-spacing: 0.04em;' },
  { gf: 'Luckiest Guy', font: "'Luckiest Guy', cursive", bg: 'radial-gradient(#FFFF00 22%, transparent 23%) 0 0 / 34px 34px, #FF00FF', ink: '#0000FF', shadow: '3px 3px 0 #FFFFFF, 5px 5px 0 #000' },
  { gf: 'Frijole', font: "'Frijole', cursive", bg: '#00CED1', ink: '#FF4500', shadow: '2px 2px 0 #FFFF00', scale: 0.7 },
  { gf: 'Abril Fatface', font: "'Abril Fatface', serif", bg: 'linear-gradient(135deg, #BF953F, #FCF6BA 30%, #B38728 55%, #FBF5B7 75%, #AA771C)', ink: '#800020', shadow: '1px 1px 0 #FFF', css: 'transform: skewY(-6deg);' },
  { gf: 'Black Ops One', font: "'Black Ops One', cursive", ink: '#FF8C00', shadow: '2px 2px 0 #000',
    bg: 'radial-gradient(circle at 20% 30%, #4B5320 0 18%, transparent 19%), radial-gradient(circle at 70% 60%, #2F3A1F 0 22%, transparent 23%), radial-gradient(circle at 40% 85%, #8B7D56 0 15%, transparent 16%), radial-gradient(circle at 85% 15%, #8B7D56 0 14%, transparent 15%), #6B7B3A' },
  { gf: 'Permanent Marker', font: "'Permanent Marker', cursive", bg: '#FFFFF0', ink: '#FF0000', shadow: 'none', css: 'text-decoration: underline; text-decoration-color: #0000FF; text-decoration-thickness: 4px;' },
  { gf: 'Henny Penny', font: "'Henny Penny', cursive", bg: '#ADFF2F', ink: '#8A2BE2', shadow: '2px 2px 0 #FFFFFF', css: 'transform: rotate(4deg);' },
  // Wanted poster
  { gf: 'Ewert', font: "'Ewert', cursive", bg: 'radial-gradient(circle, #F3D9A4, #C9944A)', ink: '#5C2E00', shadow: 'none', upper: true, scale: 0.8,
    css: 'text-align: center;', inner: 'align-items: center; border: 10px double #5C2E00;' },
  // Graffiti on brick
  { gf: 'Sedgwick Ave Display', font: "'Sedgwick Ave Display', cursive", ink: '#00FF7F', shadow: '3px 3px 0 #000, 0 0 10px #FF00FF', scale: 1.1,
    bg: 'linear-gradient(#5A1E12 2px, transparent 2px) 0 0 / 60px 24px, linear-gradient(90deg, #5A1E12 2px, transparent 2px) 0 0 / 60px 48px, linear-gradient(90deg, #5A1E12 2px, transparent 2px) 30px 24px / 60px 48px, #A0412D' },
  { gf: 'Train One', font: "'Train One', cursive", bg: '#FF6F61', ink: '#FFFFFF', shadow: '4px 4px 0 #2E2EFF', scale: 0.85 },
  // Windows 95 error dialog
  { gf: 'Silkscreen', font: "'Silkscreen', monospace", bg: '#008080', ink: '#000000', shadow: 'none', scale: 0.62,
    css: 'background: #C0C0C0; color: #000; padding: 1.4em 1em 1em; border: 3px outset #FFFFFF; box-shadow: 4px 4px 0 #000; background-image: linear-gradient(#000080, #1084D0); background-size: 100% 0.9em; background-repeat: no-repeat; background-color: #C0C0C0;' },
  { gf: 'Nabla', font: "'Nabla', fantasy", bg: 'repeating-radial-gradient(circle, #1A0033 0 20px, #33006B 20px 40px)', ink: '#FFFFFF', shadow: 'none', scale: 0.85 },
  { gf: 'Bungee Spice', font: "'Bungee Spice', cursive", bg: 'repeating-conic-gradient(#003300 0 10deg, #006600 0 20deg)', ink: '#FFFFFF', shadow: 'none', scale: 0.72 },
  // Flames
  { gf: 'Metal Mania', font: "'Metal Mania', cursive", bg: 'linear-gradient(0deg, #FF0000, #FF8C00 30%, #FFD700 45%, #000000 70%)', ink: '#E0E0E0', shadow: '0 0 8px #FFFFFF, 2px 2px 0 #000', scale: 1.05 },
  { gf: 'Chicle', font: "'Chicle', cursive", bg: '#FFB6F7', ink: '#00E5FF', shadow: '2px 2px 0 #FF00AA, 4px 4px 0 #FF00AA', scale: 1.15 },
  { gf: 'Faster One', font: "'Faster One', cursive", bg: 'repeating-linear-gradient(0deg, #FFD700 0 14px, #FFC400 14px 18px)', ink: '#FF0000', shadow: '-6px 0 0 rgba(255,0,0,.35), -12px 0 0 rgba(255,0,0,.2)', scale: 0.75, css: 'transform: skewX(-12deg);' },
  { gf: 'Vast Shadow', font: "'Vast Shadow', cursive", bg: '#40E0D0', ink: '#FF1493', shadow: 'none', scale: 0.62 },
  { gf: 'Barrio', font: "'Barrio', cursive", bg: '#FFA500', ink: '#4B0082', shadow: '2px 2px 0 #FFFF00', css: 'transform: rotate(-4deg);' },
  { gf: 'Pirata One', font: "'Pirata One', cursive", bg: 'radial-gradient(circle, #F5DEB3, #B8860B)', ink: '#8B0000', shadow: '1px 1px 0 #FFD700', scale: 1.1 },
  { gf: 'Rampart One', font: "'Rampart One', cursive", bg: 'conic-gradient(from 0deg, #FF0000, #FFFF00, #00FF00, #00FFFF, #0000FF, #FF00FF, #FF0000)', ink: '#FFFFFF', shadow: '3px 3px 0 #000', scale: 0.85 },
];

const BAD_FONTS = [...new Set(BAD_STYLES.map(s => s.gf).filter(Boolean))]
  .map(f => 'https://fonts.googleapis.com/css2?family=' + f.replace(/ /g, '+') + (f === 'Comic Neue' ? ':wght@700' : '') + '&display=swap');

// Quotes that are really code or prompts (markdown headings, lists) need a highlighted excerpt.
function looksLikeCode(text) {
  return /^\s*(#{1,6}\s|[-*]\s|---)/m.test(text);
}

// The poster shows the ==highlighted== part of the quote in the note.
// Without a highlight, use the whole quote if it's short, or the first sentence.
function fallbackExcerpt(link) {
  const quote = link.quote;
  if (looksLikeCode(quote)) {
    console.warn('! No poster: highlight part of the quote for ' + link.title);
    return null;
  }
  if (quote.length <= 160) return quote;
  const first = (quote.match(/^[^]*?[.!?](?=\s|$)/) || [quote])[0];
  console.warn((first.length <= 200 ? 'i No highlight, using the first sentence: ' : '! No highlight and the quote is long: ') + link.title);
  return first.length <= 200 ? first : quote;
}

function generatePostersPage(links) {
  const posters = links.filter(l => l.quote).map(link => {
    let excerpt = link.excerpt;
    let marked = link.quoteMarked;
    if (!excerpt) {
      excerpt = fallbackExcerpt(link);
      if (!excerpt) return null;
      marked = link.quote.replace(excerpt, '\u0001' + excerpt + '\u0002');
    }
    return { quote: link.quote, marked, excerpt, title: link.title || link.url, url: link.url, author: link.author || '', note: link.commentary || '' };
  }).filter(Boolean).map((p, i) => ({ ...p, n: i, style: i % STYLES.length }));

  const data = JSON.stringify({ posters, styles: STYLES, badStyles: BAD_STYLES, badFonts: BAD_FONTS }).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bookmarks</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${FONTS}">
  <style>
    * { box-sizing: border-box; }
    html, body { margin: 0; }
    body {
      font-family: 'Playfair Display', serif;
      font-size: 16px;
      background: #F4F1EA;
      color: #1C1A17;
    }
    a { color: inherit; text-decoration: none; }

    /* A poster. Everything inside is sized in --u, which scales with the poster. */
    .poster {
      container-type: size;
      position: relative;
      background: var(--bg);
      color: var(--ink);
      overflow: hidden;
    }
    .poster-inner {
      --u: min(1cqi, 0.72cqb);
      position: absolute;
      inset: 0;
      padding: calc(9 * var(--u));
      display: flex;
      flex-direction: column;
      justify-content: center;
      font-family: var(--font);
    }
    .quote {
      max-width: calc(84 * var(--u));
      font-size: calc(var(--size) * var(--u));
      line-height: 1.22;
      letter-spacing: -0.005em;
      font-style: var(--style);
      hyphens: manual;
    }
    .quote p { margin: 0; text-wrap: pretty; }
    .quote p + p { margin-top: 0.6em; }
    .quote.short p { text-wrap: balance; }
    .quote.full { color: color-mix(in srgb, var(--ink) 80%, var(--bg)); }
    .quote.full mark { background: none; color: var(--ink); }
    /* My note is commentary on the piece, not part of the poster, so it sits in the frame:
       top left, in the same font as the title and controls. */
    .single .note {
      position: fixed;
      top: 22px;
      left: 24px;
      max-width: 26em;
      color: var(--ink);
      line-height: 1.4;
      z-index: 2;
    }
    .single .note p { margin: 0; }
    .single .note p + p { margin-top: 0.6em; }

    /* Wall */
    .wall-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 24px;
      padding: 24px 24px 0;
    }
    .wall-head nav a { margin-right: 20px; color: #0000FF; }
    .wall-head nav a:hover { background: #FBE4EC; }
    h1 {
      font-size: 32px;
      font-weight: 700;
      margin: 48px 24px 32px;
    }
    h1 em { font-weight: 400; }
    .wall {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 16px;
      padding: 0 24px 64px;
    }
    .wall .poster {
      aspect-ratio: 1 / 1.33;
      cursor: pointer;
      transition: transform .35s cubic-bezier(.2,.7,.2,1), box-shadow .35s;
    }
    .wall .poster:hover, .wall .poster:focus-visible {
      transform: translateY(-4px);
      box-shadow: 0 14px 30px -14px rgba(0,0,0,.45);
      outline: none;
    }

    /* Single poster, filling the screen */
    .single { display: none; }
    body.is-single { overflow: hidden; }
    body.is-single .single { display: block; position: fixed; inset: 0; }
    body.is-single .wall-view { display: none; }
    .single .poster { position: absolute; inset: 0; }
    .single .poster-inner { --u: min(1cqi, 0.62cqb); align-items: flex-start; padding-left: max(calc(9 * var(--u)), calc(50cqi - 46 * var(--u))); }
    /* The title and controls share one bar along the bottom. The title takes the room the
       controls leave, and when that gets too narrow the controls wrap onto their own row. */
    .bar {
      position: fixed;
      left: 24px;
      right: 24px;
      bottom: 22px;
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px 40px;
      color: var(--ink);
      font-family: 'Playfair Display', serif;
      font-style: normal;
      line-height: 1.4;
      z-index: 2;
    }
    .meta { flex: 1 1 22em; }
    .meta a:hover { text-decoration: underline; text-underline-offset: 3px; }
    .meta .author { opacity: .85; }
    .controls {
      display: flex;
      gap: 20px;
    }
    .controls > * { white-space: nowrap; }
    .controls a, .controls button {
      font: inherit;
      color: inherit;
      background: none;
      border: 0;
      padding: 0;
      cursor: pointer;
    }
    .controls a:hover, .controls button:hover, .controls [aria-pressed="true"] { text-decoration: underline; text-underline-offset: 3px; }
    .controls .count { opacity: .85; font-variant-numeric: tabular-nums; }
    .single.fresh .poster { animation: fade .5s ease; }
    @keyframes fade { from { opacity: 0; } to { opacity: 1; } }

    @media (max-width: 640px) {
      .wall-head, .wall { padding-left: 16px; padding-right: 16px; }
      h1 { margin-left: 16px; margin-right: 16px; }
      .wall { grid-template-columns: repeat(2, 1fr); gap: 10px; }
      .single .poster-inner { --u: min(1cqi, 0.6cqb); padding: 12cqi 8cqi 30cqi; }
      .bar { left: 16px; right: 16px; }
      .single .note { left: 16px; right: 16px; top: 16px; }
      .controls { flex: 1 1 100%; gap: 16px; }
      .controls .count { display: none; }
      .controls a { margin-left: auto; }
      /* Bodoni Moda has an optical size axis, and some phone browsers draw it at its display
         size, where the hairlines all but vanish. Pin it to a text size so it stays readable. */
      .quote { font-variation-settings: 'opsz' 24; }
      .poster-inner { font-family: var(--phone-font); font-weight: var(--phone-weight); }
    }
    /* Good taste / Bad taste switch, styled like the nav */
    .taste { display: flex; gap: 6px; white-space: nowrap; }
    .taste button {
      font: inherit;
      color: #0000FF;
      background: none;
      border: 0;
      padding: 0 2px;
      cursor: pointer;
    }
    .taste button:hover { background: #FBE4EC; }
    .taste button[aria-pressed="true"] { color: inherit; text-decoration: underline; text-underline-offset: 3px; cursor: default; }
    .taste button[aria-pressed="true"]:hover { background: none; }

    /* Bad taste */
    .poster-inner { text-shadow: var(--shadow, none); text-transform: var(--transform, none); }
    .quote { font-weight: var(--weight, inherit); }
    body.bad {
      font-family: 'Comic Sans MS', 'Comic Neue', cursive;
      background: #000080 radial-gradient(circle, #FFFFFF 1px, transparent 1.5px) 0 0 / 28px 28px;
      color: #FFFF00;
    }
    body.bad .wall-head nav a, body.bad .taste button { color: #00FFFF; text-decoration: underline; }
    body.bad .wall-head nav a:hover, body.bad .taste button:hover { background: #FF00FF; color: #FFFF00; }
    body.bad .taste button[aria-pressed="true"] { color: #FFFF00; }
    body.bad h1 {
      font-size: 44px;
      background: linear-gradient(90deg, #FF0000, #FF8C00, #FFFF00, #00FF00, #00FFFF, #FF00FF);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      filter: drop-shadow(3px 3px 0 #FFFFFF);
    }
    .marquee { display: none; }
    body.bad .marquee {
      display: block;
      overflow: hidden;
      white-space: nowrap;
      margin: -16px 24px 24px;
      padding: 4px 0;
      background: #FFFF00;
      color: #FF0000;
      font-weight: 700;
      border: 3px ridge #C0C0C0;
    }
    .marquee span { display: inline-block; padding-left: 100%; animation: scroll 18s linear infinite; }
    @keyframes scroll { to { transform: translateX(-100%); } }
    body.bad .wall .poster { border: 4px outset #C0C0C0; }
    body.bad .wall .poster:nth-child(3n+1) { transform: rotate(-2deg); }
    body.bad .wall .poster:nth-child(3n+2) { transform: rotate(1.5deg); }
    body.bad .wall .poster:hover, body.bad .wall .poster:focus-visible { transform: rotate(0) scale(1.06); }
    body.bad .bar, body.bad .single .note { font-family: 'Comic Sans MS', 'Comic Neue', cursive; font-weight: 700; }
    /* Bad-taste posters are too loud to read the title and controls off, so they sit on black chips. */
    body.bad .bar > *, body.bad .single .note { background: #000000; color: #FFFF00; padding: 4px 8px; border: 2px solid #FF00FF; }

    @media (max-width: 640px) {
      .wall-head { flex-wrap: wrap; }
      body.bad .marquee { margin-left: 16px; margin-right: 16px; }
      body.bad h1 { font-size: 34px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .single .poster { animation: none; }
      .wall .poster { transition: none; }
      .marquee span { animation: none; padding-left: 0; }
    }
  </style>
</head>
<body>

  <div class="wall-view">
    <div class="wall-head">
      <nav>
        <a href="/">Home</a>
        <a href="/posters">Bookmarks</a>
        <a href="/ideas">Ideas</a>
      </nav>
      <div class="taste" role="group" aria-label="Taste">
        <button type="button" data-taste="good" aria-pressed="true">Good taste</button>
        <button type="button" data-taste="bad" aria-pressed="false">Bad taste</button>
      </div>
    </div>
    <h1>Bookmarks</h1>
    <div class="marquee" aria-hidden="true"><span>★ Welcome to my homepage!!! ★ Best viewed in Netscape Navigator at 800x600 ★ Sign my guestbook ★ This site is under construction ★</span></div>
    <main class="wall" id="wall"></main>
  </div>

  <div class="single" id="single" aria-live="polite"></div>

  <script>
    const { posters, styles, badStyles, badFonts } = ${data};

    // Good taste or bad taste, remembered between visits.
    let bad = false;
    try { bad = localStorage.getItem('taste') === 'bad'; } catch (e) {}
    // Bad taste: each poster its own style; past the end of the list, one style's type with another's colours.
    function badStyle(i) {
      const n = badStyles.length;
      if (i < n) return badStyles[i];
      const c = badStyles[(i + 7 * Math.floor(i / n)) % n];
      return { ...badStyles[i % n], bg: c.bg, ink: c.ink, shadow: c.shadow };
    }
    const styleOf = p => bad ? badStyle(p.n) : styles[p.style];

    function setTaste(isBad) {
      bad = isBad;
      try { localStorage.setItem('taste', bad ? 'bad' : 'good'); } catch (e) {}
      // One stylesheet per font, so a font that fails to load doesn't take the others with it.
      if (bad && !document.querySelector('link[data-bad]')) {
        badFonts.forEach(href => {
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = href;
          link.dataset.bad = '';
          document.head.appendChild(link);
        });
      }
      document.body.classList.toggle('bad', bad);
      document.querySelectorAll('[data-taste]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.taste === 'bad') === bad)));
      document.getElementById('wall').innerHTML = posters.map((p, i) => posterHTML(p, i, 'a')).join('');
      if (current >= 0) show(current);
    }

    document.querySelector('.taste').addEventListener('click', e => {
      const b = e.target.closest('[data-taste]');
      if (b) setTaste(b.dataset.taste === 'bad');
    });

    function sizeFor(text) {
      const n = text.length;
      if (n <= 110) return 8.4;
      if (n <= 200) return 6.6;
      if (n <= 280) return 5.8;
      if (n <= 380) return 5.0;
      if (n <= 480) return 4.4;
      return 3.9;
    }

    function esc(s) {
      return s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    }

    // The full quote, as paragraphs, with the poster's excerpt marked.
    function fullHTML(p) {
      return esc(p.marked).split(/\\n+/).map(t => '<p>' + t.trim() + '</p>').join('')
        .replace(/\u0001([^]*?)\u0002/g, (m, x) => '<mark>' + x.split('</p><p>').join('</mark></p><p><mark>') + '</mark>');
    }

    function noteHTML(text) {
      return text.split(/\\n+/).map(t => '<p>' + esc(t.trim()) + '</p>').join('');
    }

    function posterHTML(p, i, tag, full) {
      const s = styleOf(p);
      const text = full ? p.quote : p.excerpt;
      const paras = full ? fullHTML(p) : p.excerpt.split(/\\n+/).map(t => '<p>' + esc(t.trim()) + '</p>').join('');
      const vars = '--bg:' + s.bg + ';--ink:' + s.ink + ';--font:' + esc(s.font) +
        ';--phone-font:' + esc(s.phoneFont || s.font) + ';--phone-weight:' + (s.phoneWeight || s.weight || 400) +
        ';--style:' + (s.italic ? 'italic' : 'normal') + ';--size:' + (sizeFor(text) * (s.scale || 1)).toFixed(2) +
        (s.shadow ? ';--shadow:' + s.shadow : '') + (s.weight ? ';--weight:' + s.weight : '') +
        (s.upper ? ';--transform:uppercase' : '');
      const attrs = tag === 'a' ? ' href="#' + (i + 1) + '" aria-label="Poster ' + (i + 1) + ': ' + esc(p.title) + '"' : '';
      return '<' + tag + ' class="poster" style="' + vars + '"' + attrs + '>' +
        '<div class="poster-inner"' + (s.inner ? ' style="' + s.inner + '"' : '') + '><div class="quote' + (full ? ' full' : '') + (text.length < 160 ? ' short' : '') + '"' + (s.css ? ' style="' + s.css + '"' : '') + '>' + paras + '</div></div>' +
        '</' + tag + '>';
    }

    function metaHTML(p) {
      return '<div class="meta"><a href="' + esc(p.url) + '">' + esc(p.title) + '</a>' +
        (p.author ? '<br><span class="author">' + esc(p.author) + '</span>' : '') + '</div>';
    }

    document.getElementById('wall').innerHTML = posters.map((p, i) => posterHTML(p, i, 'a')).join('');

    const single = document.getElementById('single');
    let current = -1;
    let full = false;
    let note = false;

    function show(i) {
      single.classList.toggle('fresh', i !== current);
      current = (i + posters.length) % posters.length;
      const p = posters[current];
      const s = styleOf(p);
      const frame = '--ink:' + s.ink;
      // Full quote and Note stay on as you move between posters, for those that have one.
      const showFull = full && p.excerpt !== p.quote;
      const showNote = note && !!p.note;
      const toggle = (m, on, label) => '<button type="button" data-mode="' + m + '" aria-pressed="' + on + '">' + label + '</button>';
      single.innerHTML = posterHTML(p, current, 'div', showFull) +
        (showNote ? '<div class="note" style="' + frame + '">' + noteHTML(p.note) + '</div>' : '') +
        '<div class="bar" style="' + frame + '">' + metaHTML(p) +
        '<div class="controls">' +
          (p.excerpt !== p.quote ? toggle('full', showFull, 'Full quote') : '') +
          (p.note ? toggle('note', showNote, 'Note') : '') +
          '<span class="count">' + (current + 1) + ' of ' + posters.length + '</span>' +
          '<button type="button" data-go="-1">Previous</button>' +
          '<button type="button" data-go="1">Next</button>' +
          '<a href="#">View all</a>' +
        '</div></div>';
      document.body.classList.add('is-single');
      makeRoomForNote();
      document.title = posters[current].title + ' – Bookmarks';
      document.querySelector('meta[name=theme-color]')?.setAttribute('content', s.bg);
    }

    // On small screens a long note can reach the quote. Only then, move the quote down to clear it.
    function makeRoomForNote() {
      const note = single.querySelector('.note');
      const inner = single.querySelector('.poster-inner');
      const quote = single.querySelector('.quote');
      if (!inner) return;
      inner.style.paddingTop = '';
      if (!note) return;
      const overlap = note.getBoundingClientRect().bottom + 24 - quote.getBoundingClientRect().top;
      if (overlap > 0) inner.style.paddingTop = (parseFloat(getComputedStyle(inner).paddingTop) + overlap * 2) + 'px';
    }
    window.addEventListener('resize', () => { if (current >= 0) makeRoomForNote(); });

    function go(step) { location.hash = '#' + (((current + step + posters.length) % posters.length) + 1); }

    function route() {
      const n = parseInt(location.hash.slice(1), 10);
      if (n >= 1 && n <= posters.length) {
        show(n - 1);
      } else {
        const was = current;
        current = -1;
        document.body.classList.remove('is-single');
        document.title = 'Bookmarks';
        if (was >= 0) document.querySelectorAll('.wall .poster')[was]?.focus({ preventScroll: false });
      }
    }

    single.addEventListener('click', e => {
      const m = e.target.closest('[data-mode]');
      if (m) {
        if (m.dataset.mode === 'full') full = m.getAttribute('aria-pressed') !== 'true';
        else note = m.getAttribute('aria-pressed') !== 'true';
        return show(current);
      }
      const btn = e.target.closest('[data-go]');
      if (btn) return go(+btn.dataset.go);
      if (e.target.closest('a, .bar, .note')) return;
      // Click the left third to go back, anywhere else to go forward.
      go(e.clientX < window.innerWidth / 3 ? -1 : 1);
    });

    document.addEventListener('keydown', e => {
      if (current < 0) return;
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'Escape') location.hash = '';
    });

    let touchX = null;
    single.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    single.addEventListener('touchend', e => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    });

    window.addEventListener('hashchange', route);
    if (bad) setTaste(true);
    route();
  </script>
</body>
</html>`;
}

module.exports = { generatePostersPage };
