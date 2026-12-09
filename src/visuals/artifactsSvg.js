/**
 * Modular, high-detail steampunk SVG illustrations for all 11 Narva Quest artifacts.
 * Art direction: weathered antique limestone, forged iron, brushed brass, hammered copper,
 * blued tempered steel, crystal ice glints, and warm amber glow.
 *
 * All 11 artifacts preserve exact master-canvas (1000x1000) alignment in 'scene' context,
 * while 'thumb' and 'inspector' contexts optimize framing/angles for inventory & 3D inspection.
 */

let instanceCounter = 0;

function nextPrefix(id) {
  instanceCounter += 1;
  return `art_${id}_${instanceCounter}`;
}

/**
 * Generates radial gear teeth path around (cx, cy).
 */
function buildGearRingPath(cx, cy, innerR, outerR, teethCount) {
  const step = (Math.PI * 2) / teethCount;
  let d = '';
  for (let i = 0; i < teethCount; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.32;
    const a3 = a0 + step * 0.68;
    const a4 = a0 + step * 0.78;
    const p0x = cx + Math.cos(a0) * innerR;
    const p0y = cy + Math.sin(a0) * innerR;
    const p1x = cx + Math.cos(a1) * innerR;
    const p1y = cy + Math.sin(a1) * innerR;
    const p2x = cx + Math.cos(a2) * outerR;
    const p2y = cy + Math.sin(a2) * outerR;
    const p3x = cx + Math.cos(a3) * outerR;
    const p3y = cy + Math.sin(a3) * outerR;
    const p4x = cx + Math.cos(a4) * innerR;
    const p4y = cy + Math.sin(a4) * innerR;
    d += `${i === 0 ? 'M' : 'L'} ${p0x.toFixed(1)} ${p0y.toFixed(1)} `;
    d += `L ${p1x.toFixed(1)} ${p1y.toFixed(1)} `;
    d += `L ${p2x.toFixed(1)} ${p2y.toFixed(1)} `;
    d += `L ${p3x.toFixed(1)} ${p3y.toFixed(1)} `;
    d += `L ${p4x.toFixed(1)} ${p4y.toFixed(1)} `;
  }
  return `${d}Z`;
}

/**
 * Builds a complete spoked steampunk background gear centered at (cx, cy).
 */
function buildSpokedGearMarkup(cx, cy, innerR, outerR, teeth, fillId, strokeColor, cls) {
  const teethPath = buildGearRingPath(cx, cy, innerR, outerR, teeth);
  const rimInner = innerR * 0.72;
  const hubR = innerR * 0.28;
  const spokes = Array.from({ length: 6 }, (_, i) => {
    const a = (i * 60) * (Math.PI / 180);
    const x1 = cx + Math.cos(a) * hubR;
    const y1 = cy + Math.sin(a) * hubR;
    const x2 = cx + Math.cos(a) * rimInner;
    const y2 = cy + Math.sin(a) * rimInner;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="url(#${fillId})" stroke-width="${Math.max(4, innerR * 0.12).toFixed(1)}" stroke-linecap="round"/>`;
  }).join('');

  return `
    <g class="bg-gear ${cls}" style="transform-origin: ${cx}px ${cy}px;">
      <path d="${teethPath}" fill="url(#${fillId})" stroke="${strokeColor}" stroke-width="1.8"/>
      <circle cx="${cx}" cy="${cy}" r="${rimInner.toFixed(1)}" fill="#161412" stroke="${strokeColor}" stroke-width="2"/>
      ${spokes}
      <circle cx="${cx}" cy="${cy}" r="${hubR.toFixed(1)}" fill="url(#${fillId})" stroke="${strokeColor}" stroke-width="1.8"/>
      <circle cx="${cx}" cy="${cy}" r="${(hubR * 0.42).toFixed(1)}" fill="#1B191C"/>
    </g>`;
}

/**
 * Generates an Archimedean spiral path for the coiled steel mainspring.
 */
function buildSpiralPath(cx, cy, startR, endR, turns, samples = 260) {
  let d = '';
  const totalAngle = turns * Math.PI * 2;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const angle = t * totalAngle - Math.PI / 2;
    const r = startR + (endR - startR) * t;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
}

const ARTIFACT_RENDERERS = {
  /**
   * 1. Clockmaker's Magic Lantern (150 x 210) — UNCHANGED (already approved)
   */
  lantern(p) {
    return `
    <svg viewBox="0 0 150 210" class="artifact-svg svg-lantern" aria-hidden="true">
      <defs>
        <linearGradient id="${p}_cop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E5A25D"/>
          <stop offset="45%" stop-color="#B87333"/>
          <stop offset="100%" stop-color="#5E3415"/>
        </linearGradient>
        <linearGradient id="${p}_brs" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF0A8"/>
          <stop offset="45%" stop-color="#D4AF37"/>
          <stop offset="100%" stop-color="#7B5C15"/>
        </linearGradient>
        <radialGradient id="${p}_glow" cx="50%" cy="52%" r="50%">
          <stop offset="0%" stop-color="#FFFCE6" stop-opacity="1"/>
          <stop offset="35%" stop-color="#FFD166" stop-opacity="0.95"/>
          <stop offset="72%" stop-color="#FF9F1C" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#FF9F1C" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${p}_halo" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stop-color="#FFD166" stop-opacity="0.55"/>
          <stop offset="65%" stop-color="#FF9F1C" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#FF9F1C" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <circle cx="75" cy="118" r="68" fill="url(#${p}_halo)" class="lantern-halo"/>
      <circle cx="75" cy="18" r="11" fill="none" stroke="#3B3F58" stroke-width="4.5"/>
      <circle cx="75" cy="18" r="11" fill="none" stroke="#8C93B0" stroke-width="1.2" stroke-dasharray="14 28"/>
      <rect x="69" y="27" width="12" height="10" rx="3" fill="url(#${p}_brs)" stroke="#53390E" stroke-width="1.2"/>
      <path d="M 48 56 C 48 39, 102 39, 102 56 Z" fill="url(#${p}_cop)" stroke="#4C2910" stroke-width="1.5"/>
      <path d="M 32 68 L 46 54 L 104 54 L 118 68 Z" fill="url(#${p}_cop)" stroke="#4C2910" stroke-width="1.6"/>
      <rect x="28" y="66" width="94" height="7" rx="3" fill="url(#${p}_brs)" stroke="#5A4111" stroke-width="1.2"/>
      <polygon points="36,73 114,73 106,154 44,154" fill="#2A1D14" opacity="0.72"/>
      <polygon points="38,74 112,74 104,153 46,153" fill="url(#${p}_glow)" class="lantern-glass-glow"/>
      <g class="lantern-flame">
        <path d="M 75 94 C 84 108, 86 126, 75 136 C 64 126, 66 108, 75 94 Z" fill="#FF9F1C"/>
        <path d="M 75 102 C 80 112, 81 124, 75 132 C 69 124, 70 112, 75 102 Z" fill="#FFF7C2"/>
      </g>
      <line x1="36" y1="73" x2="44" y2="154" stroke="url(#${p}_brs)" stroke-width="4"/>
      <line x1="59" y1="73" x2="62" y2="154" stroke="url(#${p}_brs)" stroke-width="3.2"/>
      <line x1="91" y1="73" x2="88" y2="154" stroke="url(#${p}_brs)" stroke-width="3.2"/>
      <line x1="114" y1="73" x2="106" y2="154" stroke="url(#${p}_brs)" stroke-width="4"/>
      <g fill="#FFF3B0" opacity="0.9">
        <path d="M 49 98 L 51 103 L 56 105 L 51 107 L 49 112 L 47 107 L 42 105 L 47 103 Z"/>
        <path d="M 101 98 L 103 103 L 108 105 L 103 107 L 101 112 L 99 107 L 94 105 L 99 103 Z"/>
        <circle cx="51" cy="132" r="2.2"/>
        <circle cx="99" cy="132" r="2.2"/>
      </g>
      <rect x="38" y="152" width="74" height="8" rx="3" fill="url(#${p}_brs)" stroke="#5A4111" stroke-width="1.2"/>
      <polygon points="44,160 106,160 94,174 56,174" fill="url(#${p}_cop)" stroke="#4C2910" stroke-width="1.5"/>
      <path d="M 65 174 L 85 174 L 79 190 L 75 202 L 71 190 Z" fill="url(#${p}_brs)" stroke="#5A4111" stroke-width="1.2"/>
    </svg>`;
  },

  /**
   * 2. Crystal Lens of Time (360 x 360)
   * Upgraded: bright translucent crystal glass, crisp diagonal ice-blue & gold glints,
   * high-contrast Roman numerals & minute ticks on brushed brass chapter bezel.
   */
  lens(p, context = 'scene') {
    const isPreview = context !== 'scene';
    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    const numMarkup = numerals
      .map((num, idx) => {
        const angle = (idx * 30 - 90) * (Math.PI / 180);
        const x = 180 + Math.cos(angle) * 158;
        const y = 180 + Math.sin(angle) * 158;
        return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-family="Georgia, serif" font-size="${isPreview ? '14.5' : '12.5'}" font-weight="800" fill="#2A1B04" stroke="#FFF4C2" stroke-width="0.35" transform="rotate(${idx * 30} ${x.toFixed(1)} ${y.toFixed(1)})">${num}</text>`;
      })
      .join('');

    const ticks = Array.from({ length: 60 }, (_, idx) => {
      const a = (idx * 6 - 90) * (Math.PI / 180);
      const isMajor = idx % 5 === 0;
      const r1 = isMajor ? 142 : 145;
      const r2 = 149;
      return `<line x1="${(180 + Math.cos(a) * r1).toFixed(1)}" y1="${(180 + Math.sin(a) * r1).toFixed(1)}" x2="${(180 + Math.cos(a) * r2).toFixed(1)}" y2="${(180 + Math.sin(a) * r2).toFixed(1)}" stroke="${isMajor ? '#FFF3B8' : '#705116'}" stroke-width="${isMajor ? '2' : '1.1'}" opacity="0.85"/>`;
    }).join('');

    const screws = Array.from({ length: 8 }, (_, idx) => {
      const a = (idx * 45 + 22.5) * (Math.PI / 180);
      const sx = 180 + Math.cos(a) * 173;
      const sy = 180 + Math.sin(a) * 173;
      return `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="4" fill="#FFF3BA" stroke="#4D3408" stroke-width="1.3"/>
              <line x1="${(sx - 2.4).toFixed(1)}" y1="${(sy - 0.8).toFixed(1)}" x2="${(sx + 2.4).toFixed(1)}" y2="${(sy + 0.8).toFixed(1)}" stroke="#4D3408" stroke-width="1.2"/>`;
    }).join('');

    return `
    <svg viewBox="0 0 360 360" class="artifact-svg svg-lens" aria-hidden="true">
      <defs>
        <linearGradient id="${p}_rim" x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stop-color="#FFF2B0"/>
          <stop offset="30%" stop-color="#DEB642"/>
          <stop offset="68%" stop-color="#A67B1F"/>
          <stop offset="100%" stop-color="#61430C"/>
        </linearGradient>
        <linearGradient id="${p}_track" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F8DF8A"/>
          <stop offset="50%" stop-color="#CCA235"/>
          <stop offset="100%" stop-color="#8C6616"/>
        </linearGradient>
        <radialGradient id="${p}_glass" cx="34%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="${isPreview ? '0.62' : '0.38'}"/>
          <stop offset="32%" stop-color="#CAF4F8" stop-opacity="${isPreview ? '0.34' : '0.16'}"/>
          <stop offset="72%" stop-color="#8AD6DE" stop-opacity="${isPreview ? '0.24' : '0.10'}"/>
          <stop offset="92%" stop-color="#FFE08A" stop-opacity="${isPreview ? '0.42' : '0.26'}"/>
          <stop offset="100%" stop-color="#FFF5C4" stop-opacity="${isPreview ? '0.58' : '0.38'}"/>
        </radialGradient>
        <linearGradient id="${p}_diagGlint" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E6FCFF" stop-opacity="0.72"/>
          <stop offset="48%" stop-color="#FFFFFF" stop-opacity="0.52"/>
          <stop offset="100%" stop-color="#FFE28A" stop-opacity="0.42"/>
        </linearGradient>
        <linearGradient id="${p}_sheen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
          <stop offset="42%" stop-color="#D8FBFF" stop-opacity="0"/>
          <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.72"/>
          <stop offset="58%" stop-color="#FFD166" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
        <clipPath id="${p}_clip">
          <circle cx="180" cy="180" r="144"/>
        </clipPath>
      </defs>

      <!-- Outer stepped brass bezel with screws -->
      <circle cx="180" cy="180" r="177" fill="none" stroke="#4D340A" stroke-width="4"/>
      <circle cx="180" cy="180" r="173" fill="none" stroke="url(#${p}_rim)" stroke-width="11"/>
      <circle cx="180" cy="180" r="158" fill="none" stroke="url(#${p}_track)" stroke-width="24"/>
      <circle cx="180" cy="180" r="146" fill="none" stroke="#4C3409" stroke-width="3.2"/>
      <circle cx="180" cy="180" r="169" fill="none" stroke="#FFF4BE" stroke-width="1.4" opacity="0.8"/>

      ${numMarkup}
      ${ticks}
      ${screws}

      <!-- Bright translucent convex crystal dome -->
      <circle cx="180" cy="180" r="144" fill="url(#${p}_glass)"/>

      <!-- Crisp static diagonal crystal reflection bands (blue-ice + warm gold) -->
      <g clip-path="url(#${p}_clip)">
        <polygon points="20,164 166,18 228,18 20,226" fill="url(#${p}_diagGlint)" opacity="${isPreview ? '0.68' : '0.42'}"/>
        <polygon points="104,344 342,106 356,128 126,358" fill="url(#${p}_diagGlint)" opacity="${isPreview ? '0.42' : '0.26'}"/>
        <rect x="-180" y="-40" width="210" height="440" fill="url(#${p}_sheen)" class="lens-sheen" transform="rotate(24 180 180)"/>
      </g>

      <!-- Convex glass rim specular arcs -->
      <path d="M 74 108 A 122 122 0 0 1 228 62" fill="none" stroke="#FFFFFF" stroke-width="7.5" stroke-linecap="round" opacity="0.72"/>
      <path d="M 62 142 A 120 120 0 0 1 82 96" fill="none" stroke="#BDF3F8" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
      <path d="M 282 240 A 122 122 0 0 1 174 302" fill="none" stroke="#FFD97D" stroke-width="5" stroke-linecap="round" opacity="0.62"/>
      <!-- Subtle diamond crystal sparkle -->
      <path d="M 116 88 L 120 100 L 132 104 L 120 108 L 116 120 L 112 108 L 100 104 L 112 100 Z" fill="#FFFFFF" opacity="${isPreview ? '0.92' : '0.65'}"/>
    </svg>`;
  },

  /**
   * 3. Coiled Steel Mainspring (220 x 220)
   * Upgraded: high-contrast tempered blued-steel ribbon with crisp specular ridges,
   * deep beveled spacing between turns, bold stepped brass arbor & sculpted outer hook-catch.
   */
  spring(p) {
    const spiralMain = buildSpiralPath(110, 110, 26, 89, 4.35, 240);
    const spiralHighlight = buildSpiralPath(108.6, 108.6, 26, 89, 4.35, 240);
    const spiralShadow = buildSpiralPath(111.8, 112.2, 26, 89, 4.35, 240);

    return `
    <svg viewBox="0 0 220 220" class="artifact-svg svg-spring" aria-hidden="true">
      <defs>
        <linearGradient id="${p}_steelRibbon" x1="10%" y1="5%" x2="90%" y2="95%">
          <stop offset="0%" stop-color="#B8CCE8"/>
          <stop offset="25%" stop-color="#5B739E"/>
          <stop offset="55%" stop-color="#283552"/>
          <stop offset="82%" stop-color="#4A608A"/>
          <stop offset="100%" stop-color="#141B2D"/>
        </linearGradient>
        <linearGradient id="${p}_steelEdge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F0F6FF"/>
          <stop offset="40%" stop-color="#9BB7E0" stop-opacity="0.85"/>
          <stop offset="70%" stop-color="#3A4B6E" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#D2E2FA" stop-opacity="0.8"/>
        </linearGradient>
        <radialGradient id="${p}_hub" cx="32%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#FFF4BA"/>
          <stop offset="42%" stop-color="#DCB33E"/>
          <stop offset="78%" stop-color="#9C6F16"/>
          <stop offset="100%" stop-color="#4F3508"/>
        </radialGradient>
        <radialGradient id="${p}_back" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#1E253B" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#0D111D" stop-opacity="0.92"/>
        </radialGradient>
      </defs>

      <!-- Outer machined retaining barrel ring -->
      <circle cx="110" cy="110" r="97" fill="url(#${p}_back)" stroke="#687A9E" stroke-width="4.5"/>
      <circle cx="110" cy="110" r="93.5" fill="none" stroke="#101524" stroke-width="2.5"/>

      <!-- Prominent sculpted outer hook-catch / bridle on top-right -->
      <g>
        <path d="M 181 48 L 208 36 C 215 34, 218 42, 214 52 L 204 72 L 190 66 L 196 52 L 178 60 Z"
              fill="url(#${p}_hub)" stroke="#3E2806" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="202" cy="48" r="3.5" fill="#2A334D" stroke="#FFF2B0" stroke-width="1"/>
        <!-- Riveted clamp gripping outermost spring turn -->
        <rect x="172" y="47" width="16" height="22" rx="3" fill="url(#${p}_hub)" stroke="#3E2806" stroke-width="1.6" transform="rotate(28 180 58)"/>
      </g>

      <!-- Multi-layered 3D tempered blued-steel spiral -->
      <!-- Deep cast shadow under coils -->
      <path d="${spiralShadow}" fill="none" stroke="#080B14" stroke-width="13.5" stroke-linecap="round"/>
      <!-- Dark tempered steel core edge -->
      <path d="${spiralMain}" fill="none" stroke="#161F34" stroke-width="11.5" stroke-linecap="round"/>
      <!-- Main metallic blued-steel body -->
      <path d="${spiralMain}" fill="none" stroke="url(#${p}_steelRibbon)" stroke-width="8.2" stroke-linecap="round"/>
      <!-- Crisp bright top-left polished steel specular ridge -->
      <path d="${spiralHighlight}" fill="none" stroke="url(#${p}_steelEdge)" stroke-width="2.6" stroke-linecap="round"/>

      <!-- Stepped heavy brass central arbor & winding collet -->
      <circle cx="110" cy="110" r="30" fill="#101422" opacity="0.7"/>
      <circle cx="110" cy="110" r="27" fill="url(#${p}_hub)" stroke="#3F2A06" stroke-width="2.4"/>
      <circle cx="110" cy="110" r="21" fill="none" stroke="#FFF4BE" stroke-width="1.2" opacity="0.8"/>
      <!-- 4 tiny steel collet pins -->
      <circle cx="110" cy="89" r="2.3" fill="#2B344D" stroke="#FFF1B0" stroke-width="0.7"/>
      <circle cx="110" cy="131" r="2.3" fill="#2B344D" stroke="#FFF1B0" stroke-width="0.7"/>
      <circle cx="89" cy="110" r="2.3" fill="#2B344D" stroke="#FFF1B0" stroke-width="0.7"/>
      <circle cx="131" cy="110" r="2.3" fill="#2B344D" stroke="#FFF1B0" stroke-width="0.7"/>
      <!-- Square steel winding shaft -->
      <rect x="100" y="100" width="20" height="20" rx="3" fill="#25304A" stroke="#F8DF88" stroke-width="2"/>
      <line x1="103" y1="110" x2="117" y2="110" stroke="#A6BEE3" stroke-width="2"/>
      <line x1="110" y1="103" x2="110" y2="117" stroke="#A6BEE3" stroke-width="2"/>
    </svg>`;
  },

  /**
   * 4. Carved Stone Frame / Baroque Steampunk Arch (560 x 760)
   * Preserves exact alignment: global (500, 520) -> X:220..780, Y:140..900.
   * Local dial center: (280, 260), Gong top: (280, 30), Lantern left hook: (10, 48),
   * Weight right pulley: (500, 304), Pendulum cavity: X:182..378 Y:442..635,
   * Seal pedestal socket: (280, 708).
   *
   * Upgraded:
   * - Darker, warmer aged limestone/granite with chamfered ashlar blocks & deep shadows
   * - Stepped baroque cornice, fluted side pilasters, massive stepped pedestal + metal corner plates
   * - Riveted wrought-iron & brass straps, chunky ornate left Lantern bracket & right Weight pulley
   * - Exposed interlocking brass/copper background gears behind arch & inside pendulum niche
   * - Copper conduit pipes with brass flanges linking Gong -> Dial -> Seal pedestal
   */
  frame(p) {
    // Ashlar masonry courses on left & right flanks with dark mortar + subtle warm bevel
    const masonryY = [166, 206, 246, 286, 326, 366, 406, 448, 492, 536, 580];
    const masonryLines = masonryY
      .map((y, idx) => {
        const stagger = idx % 2 === 0 ? 124 : 138;
        const rStagger = idx % 2 === 0 ? 436 : 422;
        return `
          <line x1="92" y1="${y}" x2="180" y2="${y}" stroke="#26231F" stroke-width="2.2"/>
          <line x1="92" y1="${y + 2}" x2="180" y2="${y + 2}" stroke="#9C9282" stroke-width="1" opacity="0.42"/>
          <line x1="${stagger}" y1="${y}" x2="${stagger}" y2="${y + 40}" stroke="#26231F" stroke-width="1.8" opacity="0.72"/>
          <line x1="380" y1="${y}" x2="468" y2="${y}" stroke="#26231F" stroke-width="2.2"/>
          <line x1="380" y1="${y + 2}" x2="468" y2="${y + 2}" stroke="#9C9282" stroke-width="1" opacity="0.35"/>
          <line x1="${rStagger}" y1="${y}" x2="${rStagger}" y2="${y + 40}" stroke="#26231F" stroke-width="1.8" opacity="0.72"/>
        `;
      })
      .join('');

    const rivet = (cx, cy, r = 3.2) =>
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#E8C766" stroke="#2D1E07" stroke-width="1.2"/>
       <circle cx="${(cx - r * 0.3).toFixed(1)}" cy="${(cy - r * 0.3).toFixed(1)}" r="${(r * 0.36).toFixed(1)}" fill="#FFF6C8"/>`;

    return `
    <svg viewBox="0 0 560 760" class="artifact-svg svg-frame" aria-hidden="true">
      <defs>
        <!-- Aged warm dark limestone / weathered granite -->
        <linearGradient id="${p}_stoneMain" x1="8%" y1="4%" x2="92%" y2="96%">
          <stop offset="0%" stop-color="#9A9182"/>
          <stop offset="28%" stop-color="#766E62"/>
          <stop offset="65%" stop-color="#524C44"/>
          <stop offset="100%" stop-color="#312D28"/>
        </linearGradient>
        <linearGradient id="${p}_stoneTrim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#B0A696"/>
          <stop offset="45%" stop-color="#787064"/>
          <stop offset="100%" stop-color="#3C3731"/>
        </linearGradient>
        <linearGradient id="${p}_stoneDeep" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#5E574D"/>
          <stop offset="100%" stop-color="#272420"/>
        </linearGradient>
        <linearGradient id="${p}_iron" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#5A6178"/>
          <stop offset="45%" stop-color="#2E3244"/>
          <stop offset="100%" stop-color="#141722"/>
        </linearGradient>
        <linearGradient id="${p}_brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F8DF86"/>
          <stop offset="45%" stop-color="#C89D2E"/>
          <stop offset="100%" stop-color="#6A4C10"/>
        </linearGradient>
        <linearGradient id="${p}_copper" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#6B3715"/>
          <stop offset="35%" stop-color="#DF9555"/>
          <stop offset="65%" stop-color="#B86B2D"/>
          <stop offset="100%" stop-color="#4F260C"/>
        </linearGradient>
        <linearGradient id="${p}_wave" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#FF9F1C" stop-opacity="0"/>
          <stop offset="45%" stop-color="#FFD166" stop-opacity="0.92"/>
          <stop offset="55%" stop-color="#FFF8D6" stop-opacity="1"/>
          <stop offset="100%" stop-color="#FF9F1C" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="${p}_nicheShadow" cx="50%" cy="46%" r="54%">
          <stop offset="0%" stop-color="#14151E" stop-opacity="0.88"/>
          <stop offset="72%" stop-color="#0D0E15" stop-opacity="0.96"/>
          <stop offset="100%" stop-color="#06070B" stop-opacity="1"/>
        </radialGradient>
        <mask id="${p}_archMask">
          <rect x="0" y="0" width="560" height="760" fill="white"/>
          <!-- Circular hollow dial niche centered at (280, 260) -->
          <circle cx="280" cy="260" r="154" fill="black"/>
          <!-- Hollow lower archway for pendulum (local X:182..378, Y:442..635) -->
          <path d="M 184 636 L 184 522 A 96 96 0 0 1 376 522 L 376 636 Z" fill="black"/>
        </mask>
      </defs>

      <!-- ===== LAYER A: EXPOSED BACKGROUND GEARS (peeking behind arch & inside pendulum cavity) ===== -->
      <g class="frame-bg-gears">
        <!-- Upper-left brass gear peeking out behind baroque shoulder -->
        ${buildSpokedGearMarkup(106, 168, 42, 50, 14, `${p}_brass`, '#4E360A', 'bg-gear-cw')}
        <!-- Upper-right copper gear peeking out behind right shoulder -->
        ${buildSpokedGearMarkup(458, 174, 46, 54, 16, `${p}_copper`, '#4A230B', 'bg-gear-ccw')}
        <!-- Lower-right side brass cog peeking out near pulley -->
        ${buildSpokedGearMarkup(462, 412, 34, 41, 12, `${p}_brass`, '#4E360A', 'bg-gear-cw')}
        <!-- Deep recessed archway gears tucked into upper arch corners above pendulum bob -->
        <g opacity="0.68">
          ${buildSpokedGearMarkup(214, 482, 32, 38, 14, `${p}_copper`, '#3C1D0A', 'bg-gear-ccw')}
          ${buildSpokedGearMarkup(348, 492, 28, 34, 12, `${p}_brass`, '#4A3309', 'bg-gear-cw')}
        </g>
      </g>

      <!-- ===== LAYER B: MASSIVE SCULPTED WROUGHT-IRON BRACKETS (LEFT LANTERN & RIGHT WEIGHT PULLEY) ===== -->
      <!-- Left ornate forged-iron lantern arm -> hook tip lands at local (10, 48) -->
      <g class="bracket-lantern">
        <!-- Vertical iron wall plate bolted to upper-left stone flank -->
        <rect x="86" y="88" width="22" height="72" rx="4" fill="url(#${p}_iron)" stroke="#12141E" stroke-width="2"/>
        ${rivet(97, 100, 3.2)}
        ${rivet(97, 124, 3.2)}
        ${rivet(97, 148, 3.2)}
        <!-- Heavy upper cantilever beam curving to hook -->
        <path d="M 92 104 C 66 96, 36 82, 16 54 C 10 46, 8 36, 15 34 C 23 32, 24 44, 14 49"
              fill="none" stroke="#161926" stroke-width="13" stroke-linecap="round"/>
        <path d="M 92 104 C 66 96, 36 82, 16 54 C 10 46, 8 36, 15 34 C 23 32, 24 44, 14 49"
              fill="none" stroke="url(#${p}_iron)" stroke-width="8.5" stroke-linecap="round"/>
        <path d="M 90 101 C 65 93, 37 80, 17 52"
              fill="none" stroke="#8C95B4" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
        <!-- Forged decorative lower S-scroll brace -->
        <path d="M 90 144 C 60 142, 46 122, 44 96 C 43 82, 54 78, 60 88"
              fill="none" stroke="#161926" stroke-width="9" stroke-linecap="round"/>
        <path d="M 90 144 C 60 142, 46 122, 44 96 C 43 82, 54 78, 60 88"
              fill="none" stroke="url(#${p}_iron)" stroke-width="5.5" stroke-linecap="round"/>
        <!-- Brass reinforcement collar & bolt -->
        <circle cx="52" cy="87" r="6" fill="url(#${p}_brass)" stroke="#3E2A08" stroke-width="1.6"/>
        <circle cx="52" cy="87" r="2.2" fill="#262A3B"/>
      </g>

      <!-- Right massive forged-iron & spoked brass pulley bracket -> wheel center at local (500, 304) -->
      <g class="bracket-pulley">
        <!-- Forged wall mounting plate -->
        <rect x="454" y="274" width="22" height="74" rx="4" fill="url(#${p}_iron)" stroke="#12141E" stroke-width="2"/>
        ${rivet(465, 286, 3.2)}
        ${rivet(465, 311, 3.2)}
        ${rivet(465, 336, 3.2)}
        <!-- Cantilever arm + lower scroll strut -->
        <path d="M 468 292 L 516 292 L 516 314 L 468 338 Z" fill="url(#${p}_iron)" stroke="#12141E" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 472 332 C 492 336, 504 328, 508 314" fill="none" stroke="#858EA8" stroke-width="1.8" opacity="0.55"/>
        <!-- Large grooved brass pulley sheave centered at (500, 304) -->
        <circle cx="500" cy="304" r="20" fill="#1C1E2B" stroke="url(#${p}_brass)" stroke-width="5.5"/>
        <circle cx="500" cy="304" r="13" fill="none" stroke="#6E4F12" stroke-width="2"/>
        <line x1="500" y1="291" x2="500" y2="317" stroke="url(#${p}_brass)" stroke-width="3"/>
        <line x1="487" y1="304" x2="513" y2="304" stroke="url(#${p}_brass)" stroke-width="3"/>
        <circle cx="500" cy="304" r="6.5" fill="url(#${p}_brass)" stroke="#3D2907" stroke-width="1.8"/>
        <circle cx="500" cy="304" r="2.4" fill="#1E2130"/>
      </g>

      <!-- ===== LAYER C: CARVED AGED LIMESTONE ARCHITECTURE (WITH DIAL & ARCHWAY CUTOUTS) ===== -->
      <g mask="url(#${p}_archMask)">
        <!-- Stepped baroque crown cornice supporting the Exchange Gong at (280, 30) -->
        <path d="M 186 78 L 210 56 Q 280 20 350 56 L 374 78 L 398 96 L 162 96 Z"
              fill="url(#${p}_stoneTrim)" stroke="#23201C" stroke-width="2.8"/>
        <!-- Molded cornice steps -->
        <rect x="150" y="92" width="260" height="14" rx="3" fill="url(#${p}_stoneTrim)" stroke="#23201C" stroke-width="2.2"/>
        <rect x="134" y="106" width="292" height="12" rx="2" fill="url(#${p}_stoneDeep)" stroke="#23201C" stroke-width="2"/>
        <!-- Baroque scroll volutes left & right of crown -->
        <path d="M 102 184 C 102 128, 128 112, 164 114" fill="none" stroke="#ABA190" stroke-width="4" opacity="0.5"/>
        <path d="M 458 184 C 458 128, 432 112, 396 114" fill="none" stroke="#2B2723" stroke-width="4" opacity="0.6"/>

        <!-- Main heavy ashlar stone body -->
        <path d="M 94 184
                 C 94 112, 168 72, 280 72
                 C 392 72, 466 112, 466 184
                 L 474 632
                 L 86 632 Z"
              fill="url(#${p}_stoneMain)" stroke="#23201C" stroke-width="3.2"/>

        <!-- Chamfered ashlar stone courses & block joints -->
        ${masonryLines}

        <!-- Subtle weathered stone fissures & carved shadow pockets -->
        <g stroke="#221F1B" stroke-width="1.4" fill="none" opacity="0.55">
          <path d="M 104 264 L 116 270 L 122 282"/>
          <path d="M 442 224 L 434 236 L 440 246"/>
          <path d="M 106 508 L 114 522"/>
          <path d="M 450 554 L 440 564 L 444 574"/>
        </g>

        <!-- Deep carved relief pilasters flanking the lower archway -->
        <g>
          <!-- Left fluted pilaster -->
          <rect x="100" y="396" width="66" height="224" rx="3" fill="url(#${p}_stoneDeep)" stroke="#221F1B" stroke-width="2.4"/>
          <rect x="94" y="390" width="78" height="16" rx="2" fill="url(#${p}_stoneTrim)" stroke="#221F1B" stroke-width="2"/>
          <rect x="94" y="610" width="78" height="18" rx="2" fill="url(#${p}_stoneTrim)" stroke="#221F1B" stroke-width="2"/>
          <line x1="118" y1="414" x2="118" y2="602" stroke="#221F1B" stroke-width="3.5"/>
          <line x1="120" y1="414" x2="120" y2="602" stroke="#9C9282" stroke-width="1.2" opacity="0.45"/>
          <line x1="133" y1="414" x2="133" y2="602" stroke="#221F1B" stroke-width="3.5"/>
          <line x1="135" y1="414" x2="135" y2="602" stroke="#9C9282" stroke-width="1.2" opacity="0.45"/>
          <line x1="148" y1="414" x2="148" y2="602" stroke="#221F1B" stroke-width="3.5"/>
          <line x1="150" y1="414" x2="150" y2="602" stroke="#9C9282" stroke-width="1.2" opacity="0.45"/>

          <!-- Right fluted pilaster -->
          <rect x="394" y="396" width="66" height="224" rx="3" fill="url(#${p}_stoneDeep)" stroke="#221F1B" stroke-width="2.4"/>
          <rect x="388" y="390" width="78" height="16" rx="2" fill="url(#${p}_stoneTrim)" stroke="#221F1B" stroke-width="2"/>
          <rect x="388" y="610" width="78" height="18" rx="2" fill="url(#${p}_stoneTrim)" stroke="#221F1B" stroke-width="2"/>
          <line x1="412" y1="414" x2="412" y2="602" stroke="#221F1B" stroke-width="3.5"/>
          <line x1="414" y1="414" x2="414" y2="602" stroke="#9C9282" stroke-width="1.2" opacity="0.4"/>
          <line x1="427" y1="414" x2="427" y2="602" stroke="#221F1B" stroke-width="3.5"/>
          <line x1="429" y1="414" x2="429" y2="602" stroke="#9C9282" stroke-width="1.2" opacity="0.4"/>
          <line x1="442" y1="414" x2="442" y2="602" stroke="#221F1B" stroke-width="3.5"/>
          <line x1="444" y1="414" x2="444" y2="602" stroke="#9C9282" stroke-width="1.2" opacity="0.4"/>
        </g>

        <!-- Steampunk forged-iron & riveted brass structural straps clamping the stone pillars -->
        <g>
          <rect x="88" y="458" width="84" height="14" rx="2" fill="url(#${p}_iron)" stroke="#12141E" stroke-width="1.8"/>
          ${rivet(102, 465, 2.8)} ${rivet(130, 465, 2.8)} ${rivet(158, 465, 2.8)}
          <rect x="88" y="556" width="84" height="14" rx="2" fill="url(#${p}_iron)" stroke="#12141E" stroke-width="1.8"/>
          ${rivet(102, 563, 2.8)} ${rivet(130, 563, 2.8)} ${rivet(158, 563, 2.8)}

          <rect x="388" y="458" width="84" height="14" rx="2" fill="url(#${p}_iron)" stroke="#12141E" stroke-width="1.8"/>
          ${rivet(402, 465, 2.8)} ${rivet(430, 465, 2.8)} ${rivet(458, 465, 2.8)}
          <rect x="388" y="556" width="84" height="14" rx="2" fill="url(#${p}_iron)" stroke="#12141E" stroke-width="1.8"/>
          ${rivet(402, 563, 2.8)} ${rivet(430, 563, 2.8)} ${rivet(458, 563, 2.8)}
        </g>

        <!-- Forged gate hinge pins projecting into lower archway (reference to Narva stone arch) -->
        <g fill="url(#${p}_iron)" stroke="#10121A" stroke-width="1.8">
          <rect x="164" y="492" width="24" height="12" rx="2"/>
          <rect x="164" y="576" width="24" height="12" rx="2"/>
          <rect x="372" y="492" width="24" height="12" rx="2"/>
          <rect x="372" y="576" width="24" height="12" rx="2"/>
        </g>

        <!-- Golden energy wave overlay (sweeps upward during Stage 11 launch) -->
        <rect x="70" y="30" width="420" height="720" fill="url(#${p}_wave)" class="frame-energy-wave" opacity="0"/>
      </g>

      <!-- ===== LAYER D: COPPER CONDUIT PIPES WITH BRASS FLANGES (GONG -> DIAL -> SEAL) ===== -->
      <g class="frame-copper-pipes">
        <!-- Vertical copper steam/acoustic riser from Gong down to Dial top -->
        <rect x="274" y="46" width="12" height="58" fill="url(#${p}_copper)" stroke="#3D1C08" stroke-width="1.6"/>
        <rect x="269" y="64" width="22" height="7" rx="2" fill="url(#${p}_brass)" stroke="#3F2B08" stroke-width="1.2"/>
        <rect x="269" y="88" width="22" height="7" rx="2" fill="url(#${p}_brass)" stroke="#3F2B08" stroke-width="1.2"/>

        <!-- Left copper conduit from Dial flank down pilaster to Seal pedestal -->
        <path d="M 148 346 L 132 362 L 132 642 L 178 688 L 224 688"
              fill="none" stroke="#3A1B08" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M 148 346 L 132 362 L 132 642 L 178 688 L 224 688"
              fill="none" stroke="url(#${p}_copper)" stroke-width="7.5" stroke-linejoin="round" stroke-linecap="round"/>
        <!-- Brass pipe flanges (left) -->
        <rect x="125" y="424" width="14" height="8" rx="2" fill="url(#${p}_brass)" stroke="#3F2B08" stroke-width="1.2"/>
        <rect x="125" y="512" width="14" height="8" rx="2" fill="url(#${p}_brass)" stroke="#3F2B08" stroke-width="1.2"/>
        <rect x="125" y="596" width="14" height="8" rx="2" fill="url(#${p}_brass)" stroke="#3F2B08" stroke-width="1.2"/>

        <!-- Right copper conduit from Dial flank down pilaster to Seal pedestal -->
        <path d="M 412 346 L 428 362 L 428 642 L 382 688 L 336 688"
              fill="none" stroke="#3A1B08" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M 412 346 L 428 362 L 428 642 L 382 688 L 336 688"
              fill="none" stroke="url(#${p}_copper)" stroke-width="7.5" stroke-linejoin="round" stroke-linecap="round"/>
        <!-- Brass pipe flanges (right) -->
        <rect x="421" y="424" width="14" height="8" rx="2" fill="url(#${p}_brass)" stroke="#3F2B08" stroke-width="1.2"/>
        <rect x="421" y="512" width="14" height="8" rx="2" fill="url(#${p}_brass)" stroke="#3F2B08" stroke-width="1.2"/>
        <rect x="421" y="596" width="14" height="8" rx="2" fill="url(#${p}_brass)" stroke="#3F2B08" stroke-width="1.2"/>
      </g>

      <!-- ===== LAYER E: RIVETED BRASS DIAL BEZEL & DEEP ARCHWAY MOULDING ===== -->
      <!-- Stone keystone & deep inner shadow ring around dial (280, 260) -->
      <circle cx="280" cy="260" r="168" fill="none" stroke="#24201C" stroke-width="14"/>
      <circle cx="280" cy="260" r="160" fill="none" stroke="url(#${p}_brass)" stroke-width="10"/>
      <circle cx="280" cy="260" r="154" fill="none" stroke="#3B2707" stroke-width="3"/>
      <!-- 12 brass mounting rivets around dial housing -->
      ${Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 + 15) * (Math.PI / 180);
        return rivet((280 + Math.cos(a) * 165).toFixed(1), (260 + Math.sin(a) * 165).toFixed(1), 3);
      }).join('')}

      <!-- Deep beveled stone archway rim over pendulum cavity -->
      <path d="M 184 636 L 184 522 A 96 96 0 0 1 376 522 L 376 636"
            fill="none" stroke="#1E1B18" stroke-width="9"/>
      <path d="M 177 636 L 177 522 A 103 103 0 0 1 383 522 L 383 636"
            fill="none" stroke="url(#${p}_stoneTrim)" stroke-width="5"/>
      <!-- Carved stone keystone at arch apex -->
      <polygon points="264,414 296,414 290,434 270,434" fill="url(#${p}_stoneTrim)" stroke="#24201C" stroke-width="2"/>

      <!-- ===== LAYER F: MASSIVE STEPPED PEDESTAL WITH FORGED CORNER PLATES & SEAL SOCKET ===== -->
      <!-- Upper pedestal molding slab -->
      <path d="M 64 628 L 496 628 L 508 644 L 52 644 Z" fill="url(#${p}_stoneTrim)" stroke="#1E1B18" stroke-width="2.6"/>
      <!-- Main pedestal masonry block -->
      <path d="M 52 644 L 508 644 L 520 664 L 520 738 L 40 738 L 40 664 Z"
            fill="url(#${p}_stoneMain)" stroke="#1E1B18" stroke-width="3"/>
      <!-- Pedestal stone vertical seams -->
      <line x1="156" y1="644" x2="156" y2="738" stroke="#24201C" stroke-width="2.2"/>
      <line x1="404" y1="644" x2="404" y2="738" stroke="#24201C" stroke-width="2.2"/>
      <!-- Heavy bottom plinth slab -->
      <rect x="28" y="736" width="504" height="20" rx="3" fill="url(#${p}_stoneDeep)" stroke="#161412" stroke-width="2.8"/>
      <line x1="34" y1="739" x2="526" y2="739" stroke="#ABA190" stroke-width="1.4" opacity="0.45"/>

      <!-- Riveted forged-iron & brass corner reinforcement plates on pedestal -->
      <g>
        <!-- Left corner plate -->
        <path d="M 40 664 L 84 664 L 84 680 L 58 680 L 58 738 L 40 738 Z" fill="url(#${p}_iron)" stroke="#12141E" stroke-width="2"/>
        ${rivet(49, 673, 2.8)} ${rivet(72, 672, 2.8)} ${rivet(49, 704, 2.8)} ${rivet(49, 728, 2.8)}
        <!-- Right corner plate -->
        <path d="M 520 664 L 476 664 L 476 680 L 502 680 L 502 738 L 520 738 Z" fill="url(#${p}_iron)" stroke="#12141E" stroke-width="2"/>
        ${rivet(511, 673, 2.8)} ${rivet(488, 672, 2.8)} ${rivet(511, 704, 2.8)} ${rivet(511, 728, 2.8)}
      </g>

      <!-- Recessed brass-bolted Seal Socket at local (280, 708) -->
      <circle cx="280" cy="708" r="64" fill="url(#${p}_iron)" stroke="#141620" stroke-width="3"/>
      <circle cx="280" cy="708" r="56" fill="#23201D" stroke="url(#${p}_brass)" stroke-width="6"/>
      <circle cx="280" cy="708" r="46" fill="url(#${p}_nicheShadow)" stroke="#8B681C" stroke-width="2" stroke-dasharray="6 4"/>
      ${Array.from({ length: 8 }, (_, i) => {
        const a = (i * 45) * (Math.PI / 180);
        return rivet((280 + Math.cos(a) * 60).toFixed(1), (708 + Math.sin(a) * 60).toFixed(1), 2.8);
      }).join('')}
    </svg>`;
  },

  /**
   * 5. Golden Clock Hands (240 x 240 in scene; zoomed 10:10 framing in thumb/inspector)
   * Upgraded: richer baroque pierced filigree, sculpted counterweights, glowing faceted ruby centerpiece,
   * and classic 10:10 spread in inventory/inspector previews so hands never overlap into a single line!
   */
  hands(p, context = 'scene') {
    const isPreview = context !== 'scene';
    const viewBox = isPreview ? '24 14 192 192' : '0 0 240 240';
    const hourTransform = isPreview ? ' transform="rotate(-60 120 120)"' : '';
    const minTransform = isPreview ? ' transform="rotate(60 120 120)"' : '';

    return `
    <svg viewBox="${viewBox}" class="artifact-svg svg-hands${isPreview ? ' is-preview-spread' : ''}" aria-hidden="true">
      <defs>
        <linearGradient id="${p}_gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF6C4"/>
          <stop offset="38%" stop-color="#E5BC42"/>
          <stop offset="76%" stop-color="#B0811A"/>
          <stop offset="100%" stop-color="#69480A"/>
        </linearGradient>
        <linearGradient id="${p}_goldEdge" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#6B4A0C"/>
          <stop offset="50%" stop-color="#FFF4B8"/>
          <stop offset="100%" stop-color="#6B4A0C"/>
        </linearGradient>
        <radialGradient id="${p}_ruby" cx="32%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#FFB8C2"/>
          <stop offset="28%" stop-color="#E61E32"/>
          <stop offset="72%" stop-color="#9A0B18"/>
          <stop offset="100%" stop-color="#4A0309"/>
        </radialGradient>
      </defs>

      <!-- Hour Hand (shorter, baroque pierced spade filigree + scrolled counterweight) -->
      <g class="clock-hand clock-hand-hour"${hourTransform}>
        <!-- Counterweight loop -->
        <path d="M 111 138 C 107 150, 120 158, 120 158 C 120 158, 133 150, 129 138 L 124 120 L 116 120 Z"
              fill="url(#${p}_gold)" stroke="#4C3208" stroke-width="1.8"/>
        <circle cx="120" cy="143" r="4.2" fill="#171B2B" stroke="#4C3208" stroke-width="1.2"/>
        <!-- Ornate filigree shaft & spade head -->
        <path d="M 114 120 L 115.5 82 C 103 77, 102 64, 113 55 C 110 47, 115 41, 120 34 C 125 41, 130 47, 127 55 C 138 64, 137 77, 124.5 82 L 126 120 Z"
              fill="url(#${p}_gold)" stroke="#4C3208" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Pierced filigree cutouts -->
        <circle cx="120" cy="68" r="5.5" fill="#171B2B" stroke="#4C3208" stroke-width="1.3"/>
        <circle cx="120" cy="51" r="2.6" fill="#171B2B" stroke="#4C3208" stroke-width="1"/>
        <line x1="120" y1="84" x2="120" y2="112" stroke="#FFF6C4" stroke-width="1.6" opacity="0.7"/>
      </g>

      <!-- Minute Hand (longer, slender baroque fleur-de-lis lance) -->
      <g class="clock-hand clock-hand-minute"${minTransform}>
        <!-- Counterweight crescent tail -->
        <path d="M 114 146 C 110 154, 120 162, 120 162 C 120 162, 130 154, 126 146 L 123 120 L 117 120 Z"
              fill="url(#${p}_gold)" stroke="#4C3208" stroke-width="1.6"/>
        <circle cx="120" cy="149" r="3" fill="#171B2B" stroke="#4C3208" stroke-width="1"/>
        <!-- Slender ornate lance shaft -->
        <path d="M 115.5 120 L 117 58 C 109 54, 108 44, 116 39 L 120 14 L 124 39 C 132 44, 131 54, 123 58 L 124.5 120 Z"
              fill="url(#${p}_gold)" stroke="#4C3208" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Pierced filigree eye & ridge -->
        <circle cx="120" cy="48" r="4.2" fill="#171B2B" stroke="#4C3208" stroke-width="1.2"/>
        <line x1="120" y1="62" x2="120" y2="110" stroke="#FFF6C4" stroke-width="1.4" opacity="0.75"/>
      </g>

      <!-- Central beaded brass bezel & faceted ruby jewel hub -->
      <circle cx="120" cy="120" r="17.5" fill="url(#${p}_gold)" stroke="#4C3208" stroke-width="2.2"/>
      <circle cx="120" cy="120" r="13.5" fill="none" stroke="#FFF4BE" stroke-width="1.2" stroke-dasharray="3 2.5"/>
      <circle cx="120" cy="120" r="10.2" fill="url(#${p}_ruby)" stroke="#FFF2B2" stroke-width="1.5"/>
      <!-- Ruby facet gleam -->
      <polygon points="116,114 123,114 126,119 120,124 114,119" fill="#FFCBD4" opacity="0.48"/>
      <circle cx="116.5" cy="116" r="2.2" fill="#FFFFFF" opacity="0.9"/>
    </svg>`;
  },

  /**
   * 6. Golden Crane Pendulum (160 x 380 in scene; zoomed lower bob framing in thumb/inspector)
   * Upgraded: dramatic dark-patinated embossed medallion field behind a bright sculpted Golden Crane
   * so the crane silhouette pops crisply in both the scene and inventory!
   */
  pendulum(p, context = 'scene') {
    const isPreview = context !== 'scene';
    const viewBox = isPreview ? '10 185 140 198' : '0 0 160 380';

    return `
    <svg viewBox="${viewBox}" class="artifact-svg svg-pendulum" aria-hidden="true">
      <defs>
        <linearGradient id="${p}_rod" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#704E10"/>
          <stop offset="42%" stop-color="#FFF0A8"/>
          <stop offset="72%" stop-color="#C99C2A"/>
          <stop offset="100%" stop-color="#5A3D0B"/>
        </linearGradient>
        <radialGradient id="${p}_bobRim" cx="34%" cy="28%" r="72%">
          <stop offset="0%" stop-color="#FFF6C2"/>
          <stop offset="44%" stop-color="#D4AF37"/>
          <stop offset="80%" stop-color="#8C6214"/>
          <stop offset="100%" stop-color="#4A3207"/>
        </radialGradient>
        <radialGradient id="${p}_medallionBg" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#3E2A14"/>
          <stop offset="58%" stop-color="#22170C"/>
          <stop offset="100%" stop-color="#120C06"/>
        </radialGradient>
        <linearGradient id="${p}_craneGold" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="#FFF8CC"/>
          <stop offset="45%" stop-color="#F2C84B"/>
          <stop offset="100%" stop-color="#B27D1A"/>
        </linearGradient>
      </defs>

      <!-- Top suspension yoke (visible in full scene) -->
      <circle cx="80" cy="14" r="9.5" fill="url(#${p}_rod)" stroke="#442E08" stroke-width="2"/>
      <circle cx="80" cy="14" r="3.6" fill="#1A1D2B"/>

      <!-- Slender brass pendulum rod -->
      <rect x="75.5" y="21" width="9" height="232" rx="3" fill="url(#${p}_rod)" stroke="#4C340A" stroke-width="1.5"/>
      <!-- Ornate decorative regulating collar -->
      <ellipse cx="80" cy="212" rx="13" ry="6" fill="url(#${p}_rod)" stroke="#4C340A" stroke-width="1.6"/>
      <ellipse cx="80" cy="238" rx="9" ry="4" fill="url(#${p}_rod)" stroke="#4C340A" stroke-width="1.4"/>

      <!-- Heavy golden pendulum bob -->
      <circle cx="80" cy="308" r="61" fill="url(#${p}_bobRim)" stroke="#442D07" stroke-width="3.2"/>
      <circle cx="80" cy="308" r="53" fill="none" stroke="#FFF4BE" stroke-width="2" stroke-dasharray="5 3.5" opacity="0.88"/>
      <!-- Deep dark-bronze recessed medallion field for high crane contrast -->
      <circle cx="80" cy="308" r="47" fill="url(#${p}_medallionBg)" stroke="#8F6717" stroke-width="2.4"/>

      <!-- Crisp high-contrast sculpted flying Golden Crane relief -->
      <g transform="translate(80 308)">
        <!-- Subtle golden sunburst rays behind crane -->
        <g stroke="#D4AF37" stroke-width="1" opacity="0.28">
          <line x1="-36" y1="0" x2="36" y2="0"/>
          <line x1="0" y1="-36" x2="0" y2="36"/>
          <line x1="-26" y1="-26" x2="26" y2="26"/>
          <line x1="26" y1="-26" x2="-26" y2="26"/>
        </g>
        <!-- Raised Golden Crane body & outstretched wings -->
        <g fill="url(#${p}_craneGold)" stroke="#3B2406" stroke-width="1.4" stroke-linejoin="round">
          <!-- Back/upper soaring wing -->
          <path d="M -6 -4 C -20 -26, -6 -40, 12 -36 C 6 -24, 9 -12, 8 -4 Z"/>
          <!-- Trailing lower wing -->
          <path d="M -8 -1 C -28 -16, -40 -6, -37 8 C -24 3, -15 5, -6 5 Z"/>
          <!-- Graceful torso, arched neck & pointed beak -->
          <path d="M -26 11 C -12 0, 4 -5, 18 -7 C 26 -9, 32 -15, 42 -15 C 35 -9, 29 -4, 22 0 C 12 7, -4 11, -20 16 Z"/>
        </g>
        <!-- Feather striations & trailing crane legs -->
        <g stroke="#FFF6C4" stroke-width="1.2" stroke-linecap="round" opacity="0.75">
          <line x1="-10" y1="-16" x2="3" y2="-28"/>
          <line x1="-4" y1="-12" x2="6" y2="-22"/>
          <line x1="-28" y1="-2" x2="-14" y2="0"/>
        </g>
        <path d="M -18 11 L -38 23 M -13 13 L -32 29" stroke="#F2C84B" stroke-width="2.6" stroke-linecap="round"/>
      </g>

      <!-- Bottom regulating finial -->
      <polygon points="72,366 88,366 80,380" fill="url(#${p}_rod)" stroke="#4C340A" stroke-width="1.5"/>
    </svg>`;
  },

  /**
   * 7. Exchange Gong / Chime Resonator (150 x 150) — UNCHANGED (already approved)
   */
  gong(p) {
    const shells = Array.from({ length: 8 }, (_, idx) => {
      const deg = idx * 45;
      return `<g transform="rotate(${deg} 75 80)">
        <path d="M 68 35 Q 75 44 82 35" fill="none" stroke="#5A2810" stroke-width="2"/>
        <path d="M 71 34 Q 75 40 79 34" fill="none" stroke="#F8C88C" stroke-width="1.1" opacity="0.7"/>
      </g>`;
    }).join('');

    return `
    <svg viewBox="0 0 150 150" class="artifact-svg svg-gong" aria-hidden="true">
      <defs>
        <radialGradient id="${p}_cup" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#FFE0A3"/>
          <stop offset="30%" stop-color="#D98341"/>
          <stop offset="70%" stop-color="#A64D21"/>
          <stop offset="100%" stop-color="#4A1E0A"/>
        </radialGradient>
        <linearGradient id="${p}_arch" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF0A8"/>
          <stop offset="50%" stop-color="#D4AF37"/>
          <stop offset="100%" stop-color="#6F4F11"/>
        </linearGradient>
      </defs>

      <path d="M 16 132 L 16 74 A 59 59 0 0 1 134 74 L 134 132"
            fill="none" stroke="url(#${p}_arch)" stroke-width="9" stroke-linecap="round"/>
      <path d="M 16 132 L 16 74 A 59 59 0 0 1 134 74 L 134 132"
            fill="none" stroke="#5C400D" stroke-width="1.6"/>
      <circle cx="75" cy="12" r="7" fill="url(#${p}_arch)" stroke="#5C400D" stroke-width="1.5"/>
      <rect x="8" y="128" width="22" height="10" rx="3" fill="url(#${p}_arch)" stroke="#5C400D" stroke-width="1.5"/>
      <rect x="120" y="128" width="22" height="10" rx="3" fill="url(#${p}_arch)" stroke="#5C400D" stroke-width="1.5"/>

      <g class="gong-bowl">
        <circle cx="75" cy="80" r="47" fill="url(#${p}_cup)" stroke="url(#${p}_arch)" stroke-width="4.5"/>
        <circle cx="75" cy="80" r="35" fill="none" stroke="#5A2810" stroke-width="1.6" opacity="0.65"/>
        <circle cx="75" cy="80" r="15" fill="url(#${p}_arch)" stroke="#5A2810" stroke-width="1.8"/>
        <circle cx="71" cy="76" r="4.5" fill="#FFF7C8" opacity="0.75"/>
        ${shells}
      </g>

      <g class="gong-hammer">
        <line x1="128" y1="120" x2="112" y2="70" stroke="url(#${p}_arch)" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="98" y="61" width="20" height="12" rx="4" fill="url(#${p}_arch)" stroke="#5C400D" stroke-width="1.5" transform="rotate(-18 108 67)"/>
        <circle cx="128" cy="120" r="5" fill="#2B2D42" stroke="#D4AF37" stroke-width="1.5"/>
      </g>
    </svg>`;
  },

  /**
   * 8. Heavy Granite Weight with Chain (110 x 340 in scene; zoomed lower weight in thumb/inspector)
   * Upgraded: sharply chiseled granite facets, speckled winter stone texture, frosty bevel lines,
   * and bold riveted brass hoops with top/bottom collars.
   */
  weight(p, context = 'scene') {
    const isPreview = context !== 'scene';
    const viewBox = isPreview ? '5 144 100 198' : '0 0 110 340';

    const chainLinks = Array.from({ length: 11 }, (_, idx) => {
      const y = 26 + idx * 15;
      const rx = idx % 2 === 0 ? 6 : 3.2;
      return `<ellipse cx="55" cy="${y}" rx="${rx}" ry="9.2" fill="none" stroke="#363B52" stroke-width="3.8"/>
              <ellipse cx="53.8" cy="${y - 1}" rx="${Math.max(1.5, rx - 1.6)}" ry="6.8" fill="none" stroke="#AAB4CE" stroke-width="1.2" opacity="0.75"/>`;
    }).join('');

    return `
    <svg viewBox="${viewBox}" class="artifact-svg svg-weight" aria-hidden="true">
      <defs>
        <linearGradient id="${p}_graniteLeft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#A6AEBC"/>
          <stop offset="55%" stop-color="#6F7786"/>
          <stop offset="100%" stop-color="#4A505E"/>
        </linearGradient>
        <linearGradient id="${p}_graniteMid" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#7D8494"/>
          <stop offset="55%" stop-color="#4E5463"/>
          <stop offset="100%" stop-color="#2E323D"/>
        </linearGradient>
        <linearGradient id="${p}_graniteRight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4B505E"/>
          <stop offset="100%" stop-color="#1E2029"/>
        </linearGradient>
        <linearGradient id="${p}_brass" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#6E4D10"/>
          <stop offset="30%" stop-color="#FFF0A8"/>
          <stop offset="68%" stop-color="#D4AF37"/>
          <stop offset="100%" stop-color="#5C3E0B"/>
        </linearGradient>
      </defs>

      <!-- Top hanging ring -->
      <circle cx="55" cy="14" r="10" fill="none" stroke="url(#${p}_brass)" stroke-width="4.2"/>

      <!-- Forged steel chain -->
      ${chainLinks}

      <!-- Heavy forged brass eye bolt & top crown cap -->
      <circle cx="55" cy="188" r="10.5" fill="none" stroke="url(#${p}_brass)" stroke-width="5"/>
      <polygon points="32,198 78,198 84,208 26,208" fill="url(#${p}_brass)" stroke="#3D2907" stroke-width="1.8"/>

      <!-- Sharply chiseled 3-plane faceted granite body -->
      <!-- Left sunlit facet -->
      <polygon points="26,208 42,208 38,324 26,308 16,226"
               fill="url(#${p}_graniteLeft)" stroke="#181A22" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Center main facet -->
      <polygon points="42,208 68,208 72,324 38,324"
               fill="url(#${p}_graniteMid)" stroke="#181A22" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Right shadowed facet -->
      <polygon points="68,208 84,208 94,226 84,308 72,324"
               fill="url(#${p}_graniteRight)" stroke="#181A22" stroke-width="2.2" stroke-linejoin="round"/>

      <!-- Crisp chiseled facet highlight ridges & winter frost rime -->
      <line x1="42" y1="208" x2="38" y2="324" stroke="#D7E6F0" stroke-width="1.8" opacity="0.65"/>
      <line x1="68" y1="208" x2="72" y2="324" stroke="#181A22" stroke-width="2" opacity="0.8"/>
      <path d="M 21 225 L 34 217 L 48 224 L 64 214 L 82 221" fill="none" stroke="#E0FBFC" stroke-width="2.6" stroke-linecap="round" opacity="0.82"/>
      <!-- Granite mineral speckles -->
      <g fill="#E0FBFC" opacity="0.72">
        <circle cx="31" cy="256" r="1.8"/>
        <circle cx="52" cy="268" r="1.6"/>
        <circle cx="62" cy="254" r="1.5"/>
        <circle cx="48" cy="282" r="1.8"/>
        <circle cx="76" cy="274" r="1.4"/>
      </g>
      <g fill="#161820" opacity="0.65">
        <circle cx="46" cy="258" r="2"/>
        <circle cx="58" cy="276" r="1.8"/>
        <circle cx="34" cy="274" r="1.6"/>
      </g>

      <!-- Heavy riveted brass hoops (upper & lower bands) -->
      <rect x="14" y="230" width="82" height="15" rx="3" fill="url(#${p}_brass)" stroke="#3E2907" stroke-width="2"/>
      <rect x="18" y="288" width="74" height="15" rx="3" fill="url(#${p}_brass)" stroke="#3E2907" stroke-width="2"/>
      <!-- Raised brass rivets -->
      <g fill="#FFF5C0" stroke="#3E2907" stroke-width="1.1">
        <circle cx="28" cy="237.5" r="3"/>
        <circle cx="55" cy="237.5" r="3.2"/>
        <circle cx="82" cy="237.5" r="3"/>
        <circle cx="31" cy="295.5" r="3"/>
        <circle cx="55" cy="295.5" r="3.2"/>
        <circle cx="79" cy="295.5" r="3"/>
      </g>

      <!-- Bottom brass cap & finial -->
      <polygon points="36,324 74,324 64,332 46,332" fill="url(#${p}_brass)" stroke="#3E2907" stroke-width="1.6"/>
      <polygon points="48,332 62,332 55,341" fill="url(#${p}_brass)" stroke="#3E2907" stroke-width="1.4"/>
    </svg>`;
  },

  /**
   * 9. Star Reactor / Crystal Star (180 x 180) — UNCHANGED (already approved)
   */
  star(p) {
    const pts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i * 22.5 - 90) * (Math.PI / 180);
      const r = i % 2 === 0 ? (i % 4 === 0 ? 74 : 58) : 23;
      pts.push(`${(90 + Math.cos(a) * r).toFixed(1)},${(90 + Math.sin(a) * r).toFixed(1)}`);
    }
    const contacts = Array.from({ length: 8 }, (_, idx) => {
      const a = (idx * 45) * (Math.PI / 180);
      const cx = 90 + Math.cos(a) * 80;
      const cy = 90 + Math.sin(a) * 80;
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="#B87333" stroke="#FFF0A8" stroke-width="1.4"/>`;
    }).join('');

    return `
    <svg viewBox="0 0 180 180" class="artifact-svg svg-star" aria-hidden="true">
      <defs>
        <radialGradient id="${p}_core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="32%" stop-color="#FFF0A8"/>
          <stop offset="68%" stop-color="#FFD166"/>
          <stop offset="100%" stop-color="#FF9F1C"/>
        </radialGradient>
        <radialGradient id="${p}_aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFD166" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="#FF9F1C" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#FF9F1C" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${p}_ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF0A8"/>
          <stop offset="50%" stop-color="#D4AF37"/>
          <stop offset="100%" stop-color="#765412"/>
        </linearGradient>
      </defs>

      <circle cx="90" cy="90" r="88" fill="url(#${p}_aura)" class="star-aura"/>
      <circle cx="90" cy="90" r="80" fill="none" stroke="url(#${p}_ring)" stroke-width="6"/>
      <circle cx="90" cy="90" r="71" fill="none" stroke="#6B4A10" stroke-width="2" stroke-dasharray="10 6"/>
      ${contacts}
      <polygon points="${pts.join(' ')}" fill="url(#${p}_core)" stroke="#9C6914" stroke-width="2" stroke-linejoin="round"/>
      <g stroke="#FFFFFF" stroke-width="1.2" opacity="0.75">
        <line x1="90" y1="16" x2="90" y2="164"/>
        <line x1="16" y1="90" x2="164" y2="90"/>
        <line x1="49" y1="49" x2="131" y2="131"/>
        <line x1="131" y1="49" x2="49" y2="131"/>
      </g>
      <circle cx="90" cy="90" r="15" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="90" cy="90" r="20" fill="none" stroke="#D4AF37" stroke-width="2.5"/>
    </svg>`;
  },

  /**
   * 10. Two Golden Fishes in Toothed Gear Ring (340 x 340) — UNCHANGED (already approved)
   */
  fishes(p) {
    const outerGear = buildGearRingPath(170, 170, 146, 158, 48);

    const singleFish = (idSuffix) => `
      <g class="golden-fish-${idSuffix}">
        <path d="M 170 42
                 C 226 42, 272 78, 286 130
                 C 292 152, 290 170, 278 188
                 C 272 164, 260 156, 250 162
                 C 256 144, 250 112, 224 88
                 C 202 68, 178 66, 158 72
                 C 150 62, 156 44, 170 42 Z"
              fill="url(#${p}_fishGold)" stroke="#6B4810" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M 206 49 C 234 40, 262 56, 275 84 C 254 78, 232 68, 206 58 Z"
              fill="url(#${p}_fin)" stroke="#8B6215" stroke-width="1.3"/>
        <path d="M 276 178 C 296 196, 292 222, 276 232 C 274 212, 268 202, 258 198 C 246 210, 240 220, 236 206 C 248 190, 260 180, 268 172 Z"
              fill="url(#${p}_fin)" stroke="#7A5312" stroke-width="1.5"/>
        <path d="M 190 68 C 192 86, 206 96, 218 92 C 210 80, 202 72, 190 68 Z"
              fill="url(#${p}_fin)" stroke="#7A5312" stroke-width="1.2"/>
        <g fill="none" stroke="#8C6214" stroke-width="1.3" opacity="0.65">
          <path d="M 204 62 Q 214 68 208 77"/>
          <path d="M 222 72 Q 232 80 226 90"/>
          <path d="M 240 88 Q 250 98 242 108"/>
          <path d="M 254 108 Q 264 118 256 128"/>
          <path d="M 264 132 Q 272 142 264 150"/>
        </g>
        <circle cx="174" cy="54" r="4.2" fill="#2B1A08" stroke="#FFF2B0" stroke-width="1.3"/>
        <circle cx="173" cy="53" r="1.4" fill="#FFFFFF"/>
      </g>`;

    return `
    <svg viewBox="0 0 340 340" class="artifact-svg svg-fishes" aria-hidden="true">
      <defs>
        <linearGradient id="${p}_gear" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF0A8"/>
          <stop offset="45%" stop-color="#D4AF37"/>
          <stop offset="100%" stop-color="#7B5612"/>
        </linearGradient>
        <linearGradient id="${p}_fishGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF6C4"/>
          <stop offset="40%" stop-color="#E8BC44"/>
          <stop offset="80%" stop-color="#B87333"/>
          <stop offset="100%" stop-color="#7A4915"/>
        </linearGradient>
        <linearGradient id="${p}_fin" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFE699" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#D4882A" stop-opacity="0.65"/>
        </linearGradient>
        <mask id="${p}_ringMask">
          <rect width="340" height="340" fill="white"/>
          <circle cx="170" cy="170" r="134" fill="black"/>
        </mask>
      </defs>

      <path d="${outerGear}" fill="url(#${p}_gear)" stroke="#62430E" stroke-width="1.5" mask="url(#${p}_ringMask)"/>
      <circle cx="170" cy="170" r="134" fill="none" stroke="#FFF1AC" stroke-width="1.8" opacity="0.7"/>
      <circle cx="170" cy="170" r="98" fill="none" stroke="url(#${p}_gear)" stroke-width="3.5" stroke-dasharray="18 10" opacity="0.65"/>
      ${singleFish('a')}
      <g transform="rotate(180 170 170)">
        ${singleFish('b')}
      </g>
    </svg>`;
  },

  /**
   * 11. Great Seal of Narva 1585 (180 x 180) — UNCHANGED (already approved)
   */
  seal(p) {
    return `
    <svg viewBox="0 0 180 180" class="artifact-svg svg-seal" aria-hidden="true">
      <defs>
        <radialGradient id="${p}_med" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FFF2AE"/>
          <stop offset="38%" stop-color="#D4AF37"/>
          <stop offset="76%" stop-color="#9A6623"/>
          <stop offset="100%" stop-color="#4F2E0D"/>
        </radialGradient>
        <linearGradient id="${p}_shield" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3B4D7A"/>
          <stop offset="55%" stop-color="#222E4D"/>
          <stop offset="100%" stop-color="#141B30"/>
        </linearGradient>
        <path id="${p}_textArc" d="M 90, 90 m -63, 0 a 63,63 0 1,1 126,0 a 63,63 0 1,1 -126,0"/>
      </defs>

      <circle cx="90" cy="90" r="85" fill="url(#${p}_med)" stroke="#4C2E0C" stroke-width="3"/>
      <circle cx="90" cy="90" r="78" fill="none" stroke="#FFF4BE" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.85"/>
      <circle cx="90" cy="90" r="53" fill="#5D3B10" stroke="#FFF0A8" stroke-width="2"/>
      <text font-family="Georgia, serif" font-size="9.5" font-weight="700" fill="#3B2206" letter-spacing="1.45">
        <textPath href="#${p}_textArc" startOffset="50%" text-anchor="middle">• SIGILLUM CIVITATIS NARVAE • 1585</textPath>
      </text>
      <path d="M 58 54 L 122 54 L 122 96 C 122 120, 104 134, 90 140 C 76 134, 58 120, 58 96 Z"
            fill="url(#${p}_shield)" stroke="#FFE898" stroke-width="2.6"/>
      <g stroke="#FFF1B2" stroke-linecap="round">
        <line x1="68" y1="68" x2="112" y2="68" stroke-width="2.6"/>
        <line x1="76" y1="63" x2="76" y2="73" stroke-width="2.2"/>
      </g>
      <g fill="#FFD166" stroke="#5A3C0B" stroke-width="0.9">
        <path d="M 70 84 Q 90 76 108 84 Q 90 92 70 84 Z"/>
        <polygon points="71,84 64,79 64,89"/>
        <path d="M 110 99 Q 90 91 72 99 Q 90 107 110 99 Z"/>
        <polygon points="109,99 116,94 116,104"/>
      </g>
      <path d="M 70 114 Q 90 120 112 110" fill="none" stroke="#FFF1B2" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="104" y1="108" x2="107" y2="117" stroke="#FFF1B2" stroke-width="2"/>
      <circle cx="90" cy="60" r="3.4" fill="#FFD166" stroke="#4D330A" stroke-width="0.8"/>
      <circle cx="77" cy="124" r="3.4" fill="#FFD166" stroke="#4D330A" stroke-width="0.8"/>
      <circle cx="103" cy="124" r="3.4" fill="#FFD166" stroke="#4D330A" stroke-width="0.8"/>
    </svg>`;
  },
};

/**
 * Optional per-artifact PNG override map.
 * To swap any individual layer to a raster PNG later, simply place the file in
 * ./assets/artifacts/ and set its key here to `true` (e.g. lantern: true).
 */
export const PNG_OVERRIDES = {};

/**
 * Returns HTML markup for a single artifact (SVG by default, or PNG with automatic SVG fallback).
 * @param {string} artifactId
 * @param {string} [pngPath]
 * @param {'scene'|'thumb'|'inspector'} [context='scene']
 */
export function renderArtifactMarkup(artifactId, pngPath = '', context = 'scene') {
  const renderer = ARTIFACT_RENDERERS[artifactId];
  const prefix = nextPrefix(artifactId);
  const svgHtml = renderer ? renderer(prefix, context) : '';

  if (PNG_OVERRIDES[artifactId] && pngPath) {
    return `<img src="${pngPath}" alt="" class="artifact-png" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block';" /><div class="artifact-svg-fallback" style="display:none">${svgHtml}</div>`;
  }

  return svgHtml;
}
