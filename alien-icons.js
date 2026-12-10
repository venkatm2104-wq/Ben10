/**
 * Vector Alien Emblems & Visual Identifiers
 * Detailed, responsive SVGs tailored for each alien
 */
const ALIEN_ICONS = {
  heatblast: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="hb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fffb00"/>
          <stop offset="50%" stop-color="#ff5500"/>
          <stop offset="100%" stop-color="#801000"/>
        </radialGradient>
        <linearGradient id="hb-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#ff2200"/>
          <stop offset="60%" stop-color="#ffaa00"/>
          <stop offset="100%" stop-color="#ffffff"/>
        </linearGradient>
      </defs>
      <!-- Aura Glow -->
      <circle cx="50" cy="50" r="44" stroke="#ff4500" stroke-width="1.5" stroke-dasharray="4 2" opacity="0.6"/>
      <circle cx="50" cy="50" r="38" fill="rgba(255, 69, 0, 0.15)"/>
      <!-- Volcanic Shoulders -->
      <path d="M22 82 C25 65 35 60 50 60 C65 60 75 65 78 82 L70 88 L30 88 Z" fill="#3a1c1a" stroke="#ff5500" stroke-width="2"/>
      <path d="M35 68 L42 76 M58 76 L65 68 M50 64 L50 82" stroke="#ffaa00" stroke-width="1.5"/>
      <!-- Magma Head -->
      <path d="M35 48 C35 32 42 22 50 14 C58 22 65 32 65 48 C65 60 58 66 50 66 C42 66 35 60 35 48 Z" fill="url(#hb-glow)" stroke="#ff2200" stroke-width="2"/>
      <!-- Crown Flames -->
      <path d="M42 22 C38 12 46 8 50 2 C54 8 62 12 58 22 C64 16 70 20 66 28 C62 36 60 30 50 24 C40 30 38 36 34 28 C30 20 36 16 42 22 Z" fill="url(#hb-flame)"/>
      <!-- Eyes & Molten Face Cracks -->
      <ellipse cx="44" cy="46" rx="4" ry="2.5" fill="#ffffff" transform="rotate(-10 44 46)"/>
      <ellipse cx="56" cy="46" rx="4" ry="2.5" fill="#ffffff" transform="rotate(10 56 46)"/>
      <path d="M48 54 L52 54" stroke="#3a1c1a" stroke-width="2" stroke-linecap="round"/>
      <path d="M40 38 L43 42 M60 38 L57 42" stroke="#ffeedd" stroke-width="1.5"/>
    </svg>
  `,

  diamondhead: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="dh-facet1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#a0f0ff"/>
          <stop offset="100%" stop-color="#007799"/>
        </linearGradient>
        <linearGradient id="dh-facet2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#00c8e0"/>
        </linearGradient>
      </defs>
      <!-- Crystal Hex Ring -->
      <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" stroke="#00e5ff" stroke-width="1.5" stroke-dasharray="6 3" opacity="0.6"/>
      <!-- Back Crystal Spikes -->
      <polygon points="50,4 42,22 50,30 58,22" fill="#00e5ff" stroke="#a0f0ff" stroke-width="1.5"/>
      <polygon points="26,16 34,30 30,38 20,28" fill="#00a3cc" stroke="#a0f0ff" stroke-width="1.2"/>
      <polygon points="74,16 66,30 70,38 80,28" fill="#00a3cc" stroke="#a0f0ff" stroke-width="1.2"/>
      <!-- Angular Head & Facets -->
      <polygon points="50,24 68,40 64,72 50,86 36,72 32,40" fill="url(#dh-facet1)" stroke="#00e5ff" stroke-width="2"/>
      <polygon points="50,24 50,86 64,72 68,40" fill="url(#dh-facet2)" opacity="0.85"/>
      <polygon points="50,24 32,40 50,56" fill="#70e5ff" opacity="0.7"/>
      <polygon points="50,24 68,40 50,56" fill="#ffffff" opacity="0.5"/>
      <!-- Prismatic Eyes -->
      <polygon points="40,50 46,48 44,54" fill="#ffff00"/>
      <polygon points="60,50 54,48 56,54" fill="#ffff00"/>
      <!-- Lower Jaw Shard -->
      <polygon points="46,74 54,74 50,84" fill="#ffffff"/>
    </svg>
  `,

  xlr8: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xlr-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#00e5ff"/>
          <stop offset="50%" stop-color="#0077b6"/>
          <stop offset="100%" stop-color="#03045e"/>
        </linearGradient>
      </defs>
      <!-- Speed Motion Streaks -->
      <path d="M8 35 L40 35 M4 50 L35 50 M12 65 L44 65" stroke="#00b4d8" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      <!-- Helmet Crest Fin -->
      <path d="M52 10 C62 10 82 22 88 44 C84 42 76 38 70 38 L54 18 Z" fill="#03045e" stroke="#00b4d8" stroke-width="1.5"/>
      <!-- Aerodynamic Cone Head -->
      <path d="M30 60 C32 40 46 22 66 22 C78 22 84 32 84 46 C84 62 70 78 50 78 C38 78 30 72 30 60 Z" fill="url(#xlr-grad)" stroke="#00f0ff" stroke-width="2"/>
      <!-- Dropdown Visor -->
      <path d="M42 42 L72 38 C76 46 76 56 68 62 L46 64 C40 56 40 48 42 42 Z" fill="#111827" stroke="#00e5ff" stroke-width="1.5"/>
      <ellipse cx="58" cy="50" rx="10" ry="4" fill="#00ffcc" opacity="0.9"/>
      <!-- Wheel Pod Accent -->
      <circle cx="50" cy="86" r="8" fill="#111827" stroke="#00b4d8" stroke-width="2"/>
      <circle cx="50" cy="86" r="3" fill="#00ffcc"/>
    </svg>
  `,

  fourarms: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fa-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff4d4d"/>
          <stop offset="100%" stop-color="#990000"/>
        </linearGradient>
      </defs>
      <!-- Dual Quad Muscle Outline -->
      <path d="M14 45 C12 30 24 20 38 28 L34 48 Z" fill="#b30000" stroke="#ff4d4d" stroke-width="1.5"/>
      <path d="M86 45 C88 30 76 20 62 28 L66 48 Z" fill="#b30000" stroke="#ff4d4d" stroke-width="1.5"/>
      <path d="M10 65 C8 52 20 46 32 54 L26 72 Z" fill="#800000" stroke="#ff4d4d" stroke-width="1.5"/>
      <path d="M90 65 C92 52 80 46 68 54 L74 72 Z" fill="#800000" stroke="#ff4d4d" stroke-width="1.5"/>
      <!-- Broad Warrior Head -->
      <polygon points="34,36 66,36 72,62 50,84 28,62" fill="url(#fa-red)" stroke="#ff9999" stroke-width="2"/>
      <!-- Black Tribal Warrior Stripe -->
      <polygon points="46,24 54,24 53,82 47,82" fill="#111111"/>
      <polygon points="50,22 44,34 56,34" fill="#111111"/>
      <!-- Four Eyes -->
      <circle cx="42" cy="45" r="3.5" fill="#ffff00" stroke="#000" stroke-width="0.8"/>
      <circle cx="58" cy="45" r="3.5" fill="#ffff00" stroke="#000" stroke-width="0.8"/>
      <circle cx="37" cy="54" r="2.8" fill="#ffff00" stroke="#000" stroke-width="0.8"/>
      <circle cx="63" cy="54" r="2.8" fill="#ffff00" stroke="#000" stroke-width="0.8"/>
      <!-- Grim Jaw -->
      <path d="M42 70 Q50 74 58 70" stroke="#220000" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,

  upgrade: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="up-eye" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="40%" stop-color="#39ff14"/>
          <stop offset="100%" stop-color="#0b5e0b"/>
        </radialGradient>
      </defs>
      <!-- Mechamorph Body Silhouette -->
      <path d="M30 84 C28 50 34 26 50 26 C66 26 72 50 70 84 Z" fill="#0d1117" stroke="#39ff14" stroke-width="2"/>
      <!-- Galvanic Circuit Lines -->
      <path d="M50 26 L50 40 M38 48 L22 48 M62 48 L78 48 M34 66 L20 74 M66 66 L80 74" stroke="#39ff14" stroke-width="2" stroke-linecap="round"/>
      <circle cx="22" cy="48" r="2.5" fill="#39ff14"/>
      <circle cx="78" cy="48" r="2.5" fill="#39ff14"/>
      <circle cx="20" cy="74" r="2.5" fill="#39ff14"/>
      <circle cx="80" cy="74" r="2.5" fill="#39ff14"/>
      <!-- Central Optical Cyclops Lens -->
      <circle cx="50" cy="52" r="14" fill="#000000" stroke="#39ff14" stroke-width="2.5"/>
      <circle cx="50" cy="52" r="9" fill="url(#up-eye)"/>
      <circle cx="50" cy="52" r="3" fill="#ffffff"/>
      <!-- Cybernetic Hex Frame -->
      <polygon points="50,8 86,28 86,72 50,92 14,72 14,28" stroke="#39ff14" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.4"/>
    </svg>
  `,

  ghostfreak: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="gf-eye" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff00ff"/>
          <stop offset="60%" stop-color="#800080"/>
          <stop offset="100%" stop-color="#2a0845"/>
        </radialGradient>
      </defs>
      <!-- Ghost Shroud Body -->
      <path d="M50 14 C32 14 26 28 26 48 C26 68 34 78 30 88 C38 84 42 78 50 82 C58 86 64 80 70 88 C68 76 74 66 74 48 C74 28 68 14 50 14 Z" fill="#c9c9c9" stroke="#7b2cbf" stroke-width="2"/>
      <!-- Black Seams / Track Lines -->
      <path d="M50 14 C44 26 42 42 46 62 C48 72 50 82 50 82" stroke="#3d0066" stroke-width="2" stroke-dasharray="5 3"/>
      <!-- Mobile Eye Slit -->
      <path d="M38 42 Q50 36 60 44 Q50 52 38 42 Z" fill="#1b1226" stroke="#9d4edd" stroke-width="1.5"/>
      <circle cx="50" cy="44" r="4.5" fill="url(#gf-eye)"/>
      <circle cx="50" cy="44" r="1.5" fill="#ffffff"/>
      <!-- Intangible Wisp Tendril -->
      <path d="M48 82 Q42 94 36 96 M54 82 Q60 94 66 96" stroke="#c9c9c9" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  cannonbolt: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Outer Ball Armor -->
      <circle cx="50" cy="50" r="40" fill="#ffffff" stroke="#ffb703" stroke-width="3"/>
      <!-- Black Contrast Inset -->
      <path d="M22 32 C30 20 70 20 78 32 C68 46 32 46 22 32 Z" fill="#1a1a1a"/>
      <!-- Golden Plating Segments -->
      <path d="M14 50 C14 30 30 14 50 14 C40 24 32 38 32 50 C32 62 40 76 50 86 C30 86 14 70 14 50 Z" fill="#ffb703"/>
      <path d="M86 50 C86 30 70 14 50 14 C60 24 68 38 68 50 C68 62 60 76 50 86 C70 86 86 70 86 50 Z" fill="#ffb703"/>
      <!-- Central Armor Ridge -->
      <ellipse cx="50" cy="50" rx="14" ry="24" fill="#ffffff" stroke="#1a1a1a" stroke-width="2"/>
      <!-- Glowing Eyes -->
      <circle cx="44" cy="40" r="3" fill="#ffff00"/>
      <circle cx="56" cy="40" r="3" fill="#ffff00"/>
    </svg>
  `,

  greymatter: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Galvan Giant Cranium -->
      <ellipse cx="50" cy="44" rx="34" ry="26" fill="#8ecae6" stroke="#023e8a" stroke-width="2"/>
      <!-- Huge Intelligent Eyes -->
      <circle cx="34" cy="44" r="13" fill="#ffffff" stroke="#0077b6" stroke-width="2"/>
      <circle cx="66" cy="44" r="13" fill="#ffffff" stroke="#0077b6" stroke-width="2"/>
      <!-- Horizontal Slit Pupils -->
      <ellipse cx="34" cy="44" rx="4" ry="9" fill="#111827"/>
      <ellipse cx="66" cy="44" rx="4" ry="9" fill="#111827"/>
      <circle cx="32" cy="41" r="2" fill="#00ffea"/>
      <circle cx="64" cy="41" r="2" fill="#00ffea"/>
      <!-- Galvan Suit Stripe -->
      <path d="M46 64 L54 64 L52 86 L48 86 Z" fill="#0077b6"/>
      <path d="M42 58 Q50 63 58 58" stroke="#023e8a" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  ripjaws: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Angler Bioluminescent Lure -->
      <path d="M50 24 C46 10 58 4 64 12" stroke="#06d6a0" stroke-width="2" fill="none"/>
      <circle cx="64" cy="12" r="5" fill="#00ffcc" filter="drop-shadow(0 0 4px #00ffcc)"/>
      <!-- Shark Head -->
      <path d="M24 50 C24 28 42 22 56 24 C72 26 78 40 76 56 C74 68 64 74 50 74 C34 74 24 64 24 50 Z" fill="#1d3557" stroke="#06d6a0" stroke-width="2"/>
      <!-- Hinged Abyssal Jaw & Fangs -->
      <path d="M26 56 Q50 78 74 56 Q50 88 26 56 Z" fill="#e63946" stroke="#f1faee" stroke-width="1.5"/>
      <polygon points="32,58 35,66 38,58" fill="#ffffff"/>
      <polygon points="40,60 44,70 47,60" fill="#ffffff"/>
      <polygon points="48,60 52,71 56,60" fill="#ffffff"/>
      <polygon points="57,59 61,68 64,59" fill="#ffffff"/>
      <!-- Red Abyssal Eye -->
      <circle cx="44" cy="40" r="5" fill="#e63946" stroke="#000" stroke-width="1"/>
      <circle cx="44" cy="40" r="2" fill="#000000"/>
    </svg>
  `,

  stinkfly: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Translucent Insect Wings -->
      <path d="M50 40 C30 15 10 25 18 50 C25 45 40 45 50 48" fill="rgba(128, 185, 24, 0.3)" stroke="#80b918" stroke-width="1.5"/>
      <path d="M50 40 C70 15 90 25 82 50 C75 45 60 45 50 48" fill="rgba(128, 185, 24, 0.3)" stroke="#80b918" stroke-width="1.5"/>
      <!-- 4 Eye Stalks -->
      <path d="M36 34 L22 22 M40 42 L18 40 M64 34 L78 22 M60 42 L82 40" stroke="#55a630" stroke-width="2" stroke-linecap="round"/>
      <circle cx="22" cy="22" r="4.5" fill="#ff9f1c"/>
      <circle cx="18" cy="40" r="4.5" fill="#ff9f1c"/>
      <circle cx="78" cy="22" r="4.5" fill="#ff9f1c"/>
      <circle cx="82" cy="40" r="4.5" fill="#ff9f1c"/>
      <!-- Insectoid Carapace & Maw -->
      <path d="M40 32 C40 26 60 26 60 32 L64 64 C64 74 58 84 50 84 C42 84 36 74 36 64 Z" fill="#283618" stroke="#80b918" stroke-width="2"/>
      <polygon points="44,60 50,68 56,60" fill="#aacc00"/>
    </svg>
  `,

  swampfire: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Fiery Blossom Petals -->
      <path d="M50 10 C42 22 36 28 40 42 C44 28 50 20 50 10 Z" fill="#e63946"/>
      <path d="M50 10 C58 22 64 28 60 42 C56 28 50 20 50 10 Z" fill="#f77f00"/>
      <path d="M32 24 C34 34 38 40 44 46 C38 42 32 34 32 24 Z" fill="#fcbf49"/>
      <path d="M68 24 C66 34 62 40 56 46 C62 42 68 34 68 24 Z" fill="#fcbf49"/>
      <!-- Plant Mask -->
      <path d="M38 42 C38 30 62 30 62 42 L66 70 C66 80 50 86 50 86 C50 86 34 80 34 70 Z" fill="#2d6a4f" stroke="#52b788" stroke-width="2"/>
      <!-- Vine Braids -->
      <path d="M42 46 L34 64 M58 46 L66 64 M50 48 L50 78" stroke="#1b4332" stroke-width="2"/>
      <!-- Glowing Eyes -->
      <polygon points="42,50 48,50 46,56 40,54" fill="#ffee32"/>
      <polygon points="58,50 52,50 54,56 60,54" fill="#ffee32"/>
    </svg>
  `,

  bigchill: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Folded Wing Cloak -->
      <path d="M50 20 C24 32 18 64 24 88 C36 78 46 72 50 82 C54 72 64 78 76 88 C82 64 76 32 50 20 Z" fill="#03045e" stroke="#48cae4" stroke-width="2"/>
      <!-- Ice Shard Wings -->
      <path d="M34 36 L14 46 L28 58 M66 36 L86 46 L72 58" stroke="#90e0ef" stroke-width="1.8"/>
      <!-- Hooded Ghost Mask -->
      <path d="M42 28 C42 22 58 22 58 28 L62 52 C62 60 50 64 50 64 C50 64 38 60 38 52 Z" fill="#0077b6" stroke="#caf0f8" stroke-width="1.5"/>
      <!-- Cyan Frost Eyes -->
      <circle cx="45" cy="40" r="3.5" fill="#00f5d4"/>
      <circle cx="55" cy="40" r="3.5" fill="#00f5d4"/>
      <!-- Frost Crystal Chest Symbol -->
      <polygon points="50,68 53,74 50,80 47,74" fill="#ffffff"/>
    </svg>
  `,

  humungousaur: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Sauropod Titan Head -->
      <path d="M26 62 C24 40 38 24 60 22 C78 24 84 38 84 56 C84 72 74 82 56 82 C40 82 28 78 26 62 Z" fill="#7f4f24" stroke="#936639" stroke-width="2"/>
      <!-- Spiked Brow Plates -->
      <path d="M48 22 L54 12 L60 22 M66 24 L74 16 L76 26" stroke="#582f0e" stroke-width="2" fill="#a68a64"/>
      <!-- Deep Dinosaur Eye -->
      <circle cx="62" cy="38" r="4" fill="#ffdd00" stroke="#000" stroke-width="1"/>
      <circle cx="63" cy="38" r="1.5" fill="#000000"/>
      <!-- Snout & Heavy Jaw -->
      <path d="M72 44 L86 48 L80 62 L66 60" fill="#a68a64" stroke="#582f0e" stroke-width="2"/>
      <polygon points="74,54 78,59 82,54" fill="#ffffff"/>
      <!-- Thick Armored Neck Ridge -->
      <path d="M30 52 C36 50 44 54 44 64" stroke="#582f0e" stroke-width="2.5"/>
    </svg>
  `,

  echoecho: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- White Silicone Dome Head -->
      <circle cx="50" cy="46" r="28" fill="#e0e1dd" stroke="#778da9" stroke-width="2"/>
      <!-- Acoustic Headphone Ear Pods -->
      <rect x="16" y="38" width="8" height="16" rx="4" fill="#415a77" stroke="#1b263b" stroke-width="1.5"/>
      <rect x="76" y="38" width="8" height="16" rx="4" fill="#415a77" stroke="#1b263b" stroke-width="1.5"/>
      <!-- Sonic Wave Mouth Cone -->
      <ellipse cx="50" cy="54" rx="14" ry="10" fill="#0d1b2a" stroke="#00e5ff" stroke-width="2"/>
      <circle cx="50" cy="54" r="5" fill="#00e5ff"/>
      <path d="M42 54 C42 50 58 50 58 54" stroke="#ffffff" stroke-width="1.2"/>
      <!-- Amplified Eyes -->
      <circle cx="42" cy="38" r="4.5" fill="#00f5d4"/>
      <circle cx="58" cy="38" r="4.5" fill="#00f5d4"/>
      <circle cx="42" cy="38" r="1.5" fill="#ffffff"/>
      <circle cx="58" cy="38" r="1.5" fill="#ffffff"/>
    </svg>
  `,

  alienx: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ax-void" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#05051a"/>
          <stop offset="70%" stop-color="#020008"/>
          <stop offset="100%" stop-color="#000000"/>
        </radialGradient>
      </defs>
      <!-- Cosmic Outer Rim -->
      <circle cx="50" cy="50" r="42" stroke="#b5179e" stroke-width="1.8" stroke-dasharray="8 4" opacity="0.8"/>
      <!-- Deep Space Silhouette with Horns -->
      <path d="M30 42 C30 26 40 22 42 8 C44 18 48 20 50 14 C52 20 56 18 58 8 C60 22 70 26 70 42 C70 66 62 82 50 82 C38 82 30 66 30 42 Z" fill="url(#ax-void)" stroke="#f72585" stroke-width="2"/>
      <!-- Sparkling Constellation Stars -->
      <circle cx="40" cy="36" r="1.2" fill="#ffffff"/>
      <circle cx="62" cy="32" r="1.2" fill="#ffffff"/>
      <circle cx="48" cy="46" r="1.5" fill="#7209b7"/>
      <circle cx="56" cy="58" r="1.2" fill="#ffffff"/>
      <circle cx="38" cy="62" r="1" fill="#4cc9f0"/>
      <circle cx="50" cy="72" r="1.3" fill="#ffffff"/>
      <line x1="40" y1="36" x2="48" y2="46" stroke="rgba(255,255,255,0.4)" stroke-width="0.8"/>
      <line x1="48" y1="46" x2="62" y2="32" stroke="rgba(255,255,255,0.4)" stroke-width="0.8"/>
      <!-- Pure Starlight Green Eyes -->
      <ellipse cx="43" cy="38" rx="3.5" ry="5" fill="#39ff14"/>
      <ellipse cx="57" cy="38" rx="3.5" ry="5" fill="#39ff14"/>
    </svg>
  `,

  feedback: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Antenna with Plug Sockets -->
      <path d="M46 22 C34 10 22 14 18 26" stroke="#ffbe0b" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="12" y="24" width="8" height="6" rx="2" fill="#ffbe0b"/>
      <path d="M54 22 C66 10 78 14 82 26" stroke="#ffbe0b" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="80" y="24" width="8" height="6" rx="2" fill="#ffbe0b"/>
      <!-- Conductoid Head -->
      <path d="M38 32 C38 20 62 20 62 32 L66 66 C66 78 50 82 50 82 C50 82 34 78 34 66 Z" fill="#111111" stroke="#ffbe0b" stroke-width="2"/>
      <!-- White Face Marking -->
      <polygon points="50,28 42,46 58,46" fill="#ffffff"/>
      <!-- Glowing Cyclops Eye -->
      <circle cx="50" cy="54" r="7" fill="#39ff14" stroke="#000" stroke-width="1.5"/>
      <circle cx="50" cy="54" r="3" fill="#ffffff"/>
      <!-- Electric Tendril Spark -->
      <path d="M42 70 L48 76 L44 82 M58 70 L52 76 L56 82" stroke="#ffbe0b" stroke-width="1.5"/>
    </svg>
  `,

  waybig: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Giant Fin Blade Crest -->
      <polygon points="50,4 44,36 50,42 56,36" fill="#e63946" stroke="#ffccd5" stroke-width="1.5"/>
      <line x1="50" y1="6" x2="50" y2="38" stroke="#ffffff" stroke-width="1.5"/>
      <!-- Titan Head Frame -->
      <polygon points="34,36 66,36 70,68 50,86 30,68" fill="#f8f9fa" stroke="#e63946" stroke-width="2"/>
      <!-- Cosmic Eye Spikes -->
      <polygon points="40,48 46,46 44,54" fill="#ffff00"/>
      <polygon points="60,48 54,46 56,54" fill="#ffff00"/>
      <!-- Cheeks Fin Accents -->
      <polygon points="26,44 34,48 30,58" fill="#e63946"/>
      <polygon points="74,44 66,48 70,58" fill="#e63946"/>
      <!-- L-Stance Cosmic Ray Beam Aura -->
      <circle cx="50" cy="50" r="44" stroke="#4361ee" stroke-width="1.2" stroke-dasharray="6 4" opacity="0.5"/>
    </svg>
  `,

  rath: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Tiger Ears -->
      <polygon points="26,24 38,16 38,32" fill="#fb5607" stroke="#111" stroke-width="1.5"/>
      <polygon points="74,24 62,16 62,32" fill="#fb5607" stroke="#111" stroke-width="1.5"/>
      <!-- Fierce Appoplexian Head -->
      <polygon points="32,28 68,28 76,58 50,82 24,58" fill="#fb5607" stroke="#000" stroke-width="2"/>
      <!-- Black Tiger Stripes -->
      <polygon points="50,28 47,42 53,42" fill="#111"/>
      <polygon points="30,42 38,44 32,52" fill="#111"/>
      <polygon points="70,42 62,44 68,52" fill="#111"/>
      <!-- White Fur Muzzle & Roar Jaw -->
      <polygon points="40,54 60,54 64,74 50,80 36,74" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
      <path d="M42 64 Q50 72 58 64" fill="#990000" stroke="#000" stroke-width="1.5"/>
      <!-- Retractable Claw Motif -->
      <path d="M22 68 L14 74 L22 80 M78 68 L86 74 L78 80" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Blazing Green Gaze -->
      <polygon points="38,44 45,42 43,48" fill="#39ff14"/>
      <polygon points="62,44 55,42 57,48" fill="#39ff14"/>
    </svg>
  `,

  chromastone: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Prismatic Single Horn -->
      <polygon points="50,8 44,30 50,34 56,30" fill="#f72585" stroke="#7209b7" stroke-width="1.5"/>
      <!-- Crystalline Silicon Head -->
      <polygon points="36,32 64,32 72,62 50,84 28,62" fill="#3a0ca3" stroke="#f72585" stroke-width="2"/>
      <!-- Faceted Silicon Planes -->
      <polygon points="50,34 36,32 44,54" fill="#4361ee" opacity="0.6"/>
      <polygon points="50,34 64,32 56,54" fill="#7209b7" opacity="0.7"/>
      <!-- Cyclopean Single Prismatic Eye -->
      <circle cx="50" cy="48" r="6" fill="#00f5d4" stroke="#ffffff" stroke-width="1.5"/>
      <circle cx="50" cy="48" r="2.5" fill="#ffffff"/>
      <!-- Chest Spikes Accent -->
      <polygon points="46,74 54,74 50,86" fill="#f72585"/>
      <circle cx="50" cy="50" r="42" stroke="#f72585" stroke-width="1" stroke-dasharray="4 4" opacity="0.4"/>
    </svg>
  `,

  wildmutt: `
    <svg viewBox="0 0 100 100" class="alien-svg-art" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Feral Snout & Canine Jowls -->
      <path d="M22 46 C22 30 36 22 56 22 C74 22 86 36 84 56 C82 74 68 82 50 82 C34 82 22 70 22 46 Z" fill="#f77f00" stroke="#d62828" stroke-width="2"/>
      <!-- Sensory Gill Slits on Neck (No eyes!) -->
      <path d="M30 36 C34 38 34 44 30 46" stroke="#003049" stroke-width="2" stroke-linecap="round"/>
      <path d="M26 40 C30 42 30 48 26 50" stroke="#003049" stroke-width="2" stroke-linecap="round"/>
      <path d="M34 48 C38 50 38 56 34 58" stroke="#003049" stroke-width="2" stroke-linecap="round"/>
      <!-- Vicious Fangs & Maw -->
      <path d="M46 54 Q64 56 78 52 Q74 72 52 70 Z" fill="#111111" stroke="#d62828" stroke-width="1.5"/>
      <polygon points="52,55 55,62 58,55" fill="#ffffff"/>
      <polygon points="62,56 66,66 70,56" fill="#ffffff"/>
      <polygon points="56,70 60,63 64,70" fill="#ffffff"/>
      <!-- Back Quills -->
      <path d="M34 24 L28 14 M44 22 L40 10 M54 22 L52 8" stroke="#f77f00" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `
};

window.ALIEN_ICONS = ALIEN_ICONS;
