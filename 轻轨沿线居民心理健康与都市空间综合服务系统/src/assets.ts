/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Custom-designed high-fidelity vector assets for the 4th Line fold universe.
// They are self-contained SVG Data URLs, ensuring 100% transparent backgrounds and pixel-level crispness.

export const ASSETS = {
  // bg_collage.png (核心黑白环境拼贴大底图：包含变异大楼、折叠马路、高架桥线条)
  bg_collage: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="100%" height="100%">
    <rect width="1200" height="800" fill="%23050505"/>
    
    <!-- Coordinate grid representing space division -->
    <g stroke="%231a1a1a" stroke-width="1">
      <path d="M 0,100 L 1200,100 M 0,200 L 1200,200 M 0,300 L 1200,300 M 0,400 L 1200,400 M 0,500 L 1200,500 M 0,600 L 1200,600 M 0,700 L 1200,700" />
      <path d="M 100,0 L 100,800 M 200,0 L 200,800 M 300,0 L 300,800 M 400,0 L 400,800 M 500,0 L 500,800 M 600,0 L 600,800 M 700,0 L 700,800 M 800,0 L 800,800 M 900,0 L 900,800 M 1000,0 L 1000,800 M 1100,0 L 1100,800" />
    </g>

    <!-- Radial anomaly grid -->
    <circle cx="600" cy="400" r="300" fill="none" stroke="%23222" stroke-width="1.5" stroke-dasharray="10 10" />
    <circle cx="600" cy="400" r="500" fill="none" stroke="%231a1a1a" stroke-width="1" stroke-dasharray="5 5" />
    
    <!-- Distorted mutated skyscrapers/buildings (geometric folds) -->
    <g opacity="0.6">
      <!-- Building 1: Skewed left -->
      <polygon points="150,650 150,250 250,150 350,250 350,650" fill="%23111111" stroke="%23444" stroke-width="2" />
      <!-- Grid windows on skewed building -->
      <path d="M180,300 h140 M180,350 h140 M180,400 h140 M180,450 h140 M180,500 h140" stroke="%23222" stroke-width="1" />
      <text x="210" y="220" fill="%233b82f6" font-family="monospace" font-size="14" opacity="0.5">SECTION_414_FOLD</text>
      
      <!-- Building 2: Upside down & hanging -->
      <polygon points="850,150 850,450 950,550 1050,450 1050,150" fill="%230d0d0d" stroke="%23333" stroke-width="2" />
      <line x1="950" y1="550" x2="950" y2="150" stroke="%23222" stroke-width="2" />
      <rect x="880" y="200" width="30" height="80" fill="%231a1a1a" stroke="%232e2e2e" />
      <rect x="990" y="200" width="30" height="80" fill="%231a1a1a" stroke="%232e2e2e" />
      <text x="900" y="400" fill="%23ef4444" font-family="monospace" font-size="16" opacity="0.7" transform="rotate(180 950 400)">ERR_COGNITIVE</text>

      <!-- Building 3: Half disintegrated -->
      <path d="M 450,750 L 450,400 L 530,350 L 600,420 L 550,500 L 630,550 L 600,750 Z" fill="%23141414" stroke="%23555" stroke-width="1.5" />
    </g>

    <!-- Folded Roads / Highway Overpass Lines -->
    <g stroke="%23666666" stroke-width="4" fill="none" opacity="0.8">
      <!-- Curved highway sweeping diagonally containing traffic dashes -->
      <path d="M -50,600 C 300,550 400,300 600,300 C 800,300 900,100 1250,50" />
      <!-- Double yellow-like separator (represented in white/gray dashes) -->
      <path d="M -50,600 C 300,550 400,300 600,300 C 800,300 900,100 1250,50" stroke="%23333" stroke-width="1" stroke-dasharray="12 12" />
      
      <!-- Folded loop highway -->
      <path d="M 1100,700 C 1000,500 700,500 700,700 C 700,850 1000,850 1100,700 Z" stroke="%23444" stroke-width="3" />
      
      <!-- Linear track representations of Line 4 -->
      <path d="M 1200,600 L 0,200" stroke="%23ef4444" stroke-width="2" stroke-dasharray="20 10" opacity="0.6" />
    </g>

    <!-- Mathematical vectors & warning annotations -->
    <g fill="%23555" font-family="monospace" font-size="12" opacity="0.6">
      <text x="50" y="50">ANCHOR_POINT_X: [11.44.04]</text>
      <text x="50" y="70">DISSOLUTION_RATE: 94.72%</text>
      <text x="950" y="700">COORD_Z_FOLD: 0.1444</text>
      <circle cx="200" cy="500" r="4" fill="%23ef4444" />
      <line x1="200" y1="500" x2="350" y2="450" stroke="%23ef4444" stroke-width="1" />
      <text x="360" y="455" fill="%23ef4444">OBS_BIAS</text>
    </g>

    <!-- Stylized background text collage elements representing newspaper clippings -->
    <g transform="rotate(-15 150 100)" fill="%23222" font-family="serif" font-size="18" opacity="0.3">
      <text x="100" y="100">COMMUTE FOREVER / 4号线</text>
      <text x="100" y="130">几何空间无端重叠，高架桥段市民心理异化</text>
    </g>
    <g transform="rotate(10 800 600)" fill="%23222" font-family="monospace" font-size="16" opacity="0.4">
      <text x="800" y="600">ATTENTION: FACES ARE DISSOLVING</text>
      <text x="800" y="625">最高观测者正在校准轨道...</text>
    </g>
  </svg>`,

  // item_pedestrians.png (蓝色行人男女)
  item_pedestrians: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
    <!-- Glowing neon-blue silhouette of walking pedestrians -->
    <g filter="drop-shadow(0px 0px 8px %233b82f6)">
      <!-- Male walking silhouette -->
      <path d="M 60,60 C 60,50 70,50 70,60 C 70,70 60,70 60,60 Z M 55,75 L 75,75 L 72,120 L 78,160 L 68,160 L 65,125 L 60,125 L 57,160 L 47,160 L 53,120 Z" fill="%2360a5fa" />
      <path d="M 55,75 L 45,105 L 50,110 L 58,85 Z" fill="%2360a5fa" />
      <path d="M 75,75 L 85,105 L 80,110 L 72,85 Z" fill="%2360a5fa" />

      <!-- Female walking silhouette -->
      <path d="M 130,62 C 130,52 140,52 140,62 C 140,72 130,72 130,62 Z M 125,77 L 145,77 L 150,120 L 144,160 L 136,160 L 138,122 L 132,122 L 128,160 L 120,160 L 120,120 Z" fill="%2393c5fd" />
      <path d="M 125,77 L 115,103 L 120,108 L 127,85 Z" fill="%2393c5fd" />
      <!-- Dress flare pointing to warped spacetime -->
      <polygon points="120,95 150,95 155,125 115,125" fill="%233b82f6" opacity="0.8" />
    </g>
    <!-- Geometric glitch lines wrapping them -->
    <path d="M 20,40 L 180,40 M 30,170 L 170,170" stroke="%233b82f6" stroke-width="1.5" stroke-dasharray="10 5" opacity="0.5" />
    <text x="55" y="190" fill="%2360a5fa" font-family="monospace" font-size="11" letter-spacing="1">LOST_COUPLE_414</text>
  </svg>`,

  // item_goat.png (黑白山羊)
  item_goat: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 250" width="100%" height="100%">
    <!-- High-contrast majestic and creepy black-and-white goat head -->
    <rect width="250" height="250" fill="none" />
    
    <!-- Shadow background -->
    <path d="M 125,50 L 70,110 L 95,200 L 155,200 L 180,110 Z" fill="%23151515" opacity="0.9" />

    <!-- Goat horns (geometric, multi-segmented and curved) -->
    <g stroke="%23e5e7eb" stroke-width="2" fill="%23111" stroke-linejoin="round">
      <!-- Left horn -->
      <path d="M 100,90 C 80,40 40,50 30,80 C 25,95 40,105 55,95 C 75,80 90,95 95,100 Z" />
      <path d="M 45,65 L 55,75 M 55,58 L 68,68 M 70,55 L 82,65" stroke="%23666" stroke-width="1" />
      
      <!-- Right horn -->
      <path d="M 150,90 C 170,40 210,50 220,80 C 225,95 210,105 195,95 C 175,80 160,95 155,100 Z" />
      <path d="M 205,65 L 195,75 M 195,58 L 182,68 M 180,55 L 168,65" stroke="%23666" stroke-width="1" />
    </g>

    <!-- Goat Ears -->
    <polygon points="90,110 40,130 85,135" fill="%23222" stroke="%23999" stroke-width="1" />
    <polygon points="160,110 210,130 165,135" fill="%23222" stroke="%23999" stroke-width="1" />

    <!-- Goat Head front -->
    <polygon points="100,100 150,100 160,140 135,220 115,220 90,140" fill="%230c0c0c" stroke="%23ffffff" stroke-width="2" />
    <polygon points="110,115 140,115 145,140 125,180 105,140" fill="%231a1a1a" stroke="%23666" stroke-width="1" />

    <!-- Warning markings / Pentagram on forehead -->
    <polygon points="125,110 117,126 133,116 117,116 133,126" fill="none" stroke="%23ef4444" stroke-width="1.5" />

    <!-- Glowing Goat Eyes (rectangular, horizontal goat slit, yellow/red) -->
    <g fill="%23facc15" filter="drop-shadow(0 0 4px %23ef4444)">
      <!-- Left eye -->
      <ellipse cx="108" cy="135" rx="14" ry="7" fill="%23facc15" />
      <rect x="98" y="133" width="20" height="4" fill="%23000000" />
      <!-- Right eye -->
      <ellipse cx="142" cy="135" rx="14" ry="7" fill="%23facc15" />
      <rect x="132" y="133" width="20" height="4" fill="%23000000" />
    </g>

    <!-- Nose / Mouth -->
    <path d="M 120,210 L 130,210 L 125,215 Z" fill="%23111" stroke="%23ffffff" stroke-width="1" />
    <path d="M 125,215 L 125,223" stroke="%23ffffff" stroke-width="1" />
    
    <!-- Technical overlay text -->
    <text x="85" y="242" fill="%23ef4444" font-family="monospace" font-size="10" letter-spacing="1">BIAS_GOAT_LEVEL_4</text>
  </svg>`,

  // item_flower.png (黄色百合花)
  item_flower: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
    <!-- High-concentration pollution crystal: Lemon Yellow Lily -->
    <g filter="drop-shadow(0 0 6px %23eab308)">
      <!-- Stem and leaves (deep stylized dark green-gray) -->
      <path d="M 100,110 Q 100,180 80,195" fill="none" stroke="%231e293b" stroke-width="3" />
      <path d="M 98,150 Q 75,140 65,155 Q 85,155 98,150" fill="%23334155" />
      <path d="M 99,130 Q 125,120 135,135 Q 115,135 99,130" fill="%23334155" />

      <!-- Flower petals (Vibrant Lemon-Yellow, geometric lily shapes) -->
      <g stroke="%23ffffff" stroke-width="1.5">
        <!-- Top central petal -->
        <path d="M 100,110 C 90,80 80,40 100,20 C 120,40 110,80 100,110 Z" fill="%23fef08a" />
        <!-- Bottom left petal -->
        <path d="M 100,110 C 70,100 40,90 35,115 C 50,130 80,120 100,110 Z" fill="%23fde047" />
        <!-- Bottom right petal -->
        <path d="M 100,110 C 130,100 160,90 165,115 C 150,130 120,120 100,110 Z" fill="%23fde047" />
        <!-- Mid left petal -->
        <path d="M 100,110 C 75,90 50,55 70,45 C 85,55 95,85 100,110 Z" fill="%23facc15" />
        <!-- Mid right petal -->
        <path d="M 100,110 C 125,90 150,55 130,45 C 115,55 105,85 100,110 Z" fill="%23facc15" />
      </g>

      <!-- Pistils & Orange stamens branching out like spikes -->
      <g stroke="%23ea580c" stroke-width="2" fill="none">
        <path d="M 100,105 Q 85,85 80,82" />
        <circle cx="80" cy="82" r="3" fill="%23ea580c" />
        
        <path d="M 100,105 Q 100,80 100,75" />
        <circle cx="100" cy="75" r="3" fill="%23ea580c" />
        
        <path d="M 100,105 Q 115,85 120,82" />
        <circle cx="120" cy="82" r="3" fill="%23ea580c" />
      </g>
    </g>
    <!-- Geometric energy aura lines -->
    <circle cx="100" cy="110" r="50" fill="none" stroke="%23eab308" stroke-width="1" stroke-dasharray="4 8" opacity="0.5" />
    <text x="60" y="15" fill="%23eab308" font-family="monospace" font-size="10">ANTINA_POLL_X3</text>
  </svg>`,

  // item_sun.png (带触角太阳)
  item_sun: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
    <!-- Creepy sun with writhing tentacles instead of normal rays -->
    <g filter="drop-shadow(0 0 8px %23eab308)">
      <!-- Tentacles (curved, branching paths reaching out) -->
      <g fill="none" stroke="%23111111" stroke-width="4">
        <path d="M 100,60 Q 100,20 80,10" stroke="%23eab308" stroke-width="3" />
        <path d="M 140,100 Q 180,100 190,80" stroke="%23eab308" stroke-width="3" />
        <path d="M 100,140 Q 100,180 120,190" stroke="%23eab308" stroke-width="3" />
        <path d="M 60,100 Q 20,100 10,120" stroke="%23eab308" stroke-width="3" />
        
        <path d="M 128,72 Q 158,42 165,25" stroke="%23facc15" stroke-width="2" />
        <path d="M 128,128 Q 158,158 175,165" stroke="%23facc15" stroke-width="2" />
        <path d="M 72,128 Q 42,158 25,175" stroke="%23facc15" stroke-width="2" />
        <path d="M 72,72 Q 42,42 35,25" stroke="%23facc15" stroke-width="2" />
      </g>
      
      <!-- Central core (dark, heavy circular core with small burning eyes or nested circles) -->
      <circle cx="100" cy="100" r="40" fill="%23000000" stroke="%23eab308" stroke-width="4" />
      <circle cx="100" cy="100" r="28" fill="%23eab308" opacity="0.2" />
      <circle cx="100" cy="100" r="15" fill="%23000000" stroke="%23ea580c" stroke-width="2" />
      
      <!-- Pupil in center of sun -->
      <line x1="90" y1="100" x2="110" y2="100" stroke="%23ffffff" stroke-width="3" />
    </g>
    <!-- Grid annotations -->
    <text x="135" y="150" fill="%23eab308" font-family="monospace" font-size="9">TIME_ANCHOR_1144</text>
  </svg>`,

  // item_bird.png (黑白飞鸟)
  item_bird: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150" width="100%" height="100%">
    <!-- High-contrast geometric/origami black-and-white flying bird -->
    <g transform="translate(10, 10)">
      <!-- Left wing -->
      <polygon points="65,65 10,95 45,55" fill="%23ffffff" stroke="%23000000" stroke-width="2" />
      <!-- Right wing -->
      <polygon points="65,65 110,10 65,40" fill="%23dddddd" stroke="%23000000" stroke-width="2" />
      <!-- Main body -->
      <polygon points="40,55 65,65 65,40" fill="%23888888" stroke="%23000000" stroke-width="2" stroke-linejoin="round" />
      <!-- Tail -->
      <polygon points="65,65 75,115 85,100" fill="%23555555" stroke="%23000000" stroke-width="1.5" />
      <!-- Beak / head -->
      <polygon points="40,55 35,45 45,50" fill="%23ffffff" stroke="%23000000" stroke-width="1.5" />
    </g>
    <!-- Free will transmission waves -->
    <path d="M 50,40 Q 30,30 20,40" stroke="%23ffffff" stroke-width="1" fill="none" opacity="0.6" />
    <path d="M 55,30 Q 25,15 10,32" stroke="%23ffffff" stroke-width="1" fill="none" stroke-dasharray="2 2" opacity="0.4" />
    <text x="20" y="130" fill="%23ffffff" font-family="monospace" font-size="10">RECALL_ZHANG_WEI</text>
  </svg>`,

  // item_subway.png (地铁无脸人群头像组件)
  item_subway: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="100%" height="100%">
    <!-- Faceless white-collar commuter in suits, clutching glowing phone -->
    <g filter="drop-shadow(0 0 5px %233b82f6)">
      <!-- Suit / Shoulders -->
      <path d="M 30,150 L 150,150 L 130,110 L 110,105 L 105,120 L 75,120 L 70,105 L 50,110 Z" fill="%231e293b" stroke="%23475569" stroke-width="2" />
      <!-- V-neck of shirt -->
      <polygon points="75,120 105,120 90,140" fill="%23e2e8f0" />
      <!-- Tie -->
      <polygon points="87,135 93,135 95,160 90,165 85,160" fill="%23ef4444" />
      
      <!-- Oval Head (Totally smooth, greyish faceless skin, no features) -->
      <ellipse cx="90" cy="70" rx="32" ry="42" fill="%2394a3b8" stroke="%23cbd5e1" stroke-width="2" />
      
      <!-- Glowing blue smartphone (held in front, projecting neon cyan/blue light onto head) -->
      <!-- Glow effect on faceless head -->
      <ellipse cx="90" cy="95" rx="15" ry="10" fill="%2360a5fa" opacity="0.4" />
      
      <!-- Smartphone shape -->
      <rect x="78" y="115" width="24" height="42" rx="3" fill="%230f172a" stroke="%2360a5fa" stroke-width="1.5" transform="rotate(-5 90 136)" />
      <!-- Screen glowing blue -->
      <rect x="81" y="118" width="18" height="34" rx="1.5" fill="%2338bdf8" transform="rotate(-5 90 136)" />
      
      <!-- Cybernetic light bar or data stream running through -->
      <line x1="83" y1="125" x2="97" y2="125" stroke="%23ffffff" stroke-width="2" transform="rotate(-5 90 136)" />
      <line x1="83" y1="135" x2="97" y2="135" stroke="%23ffffff" stroke-width="1" transform="rotate(-5 90 136)" opacity="0.7" />
    </g>
    <!-- Static Noise Overlay -->
    <path d="M 5,30 H 175 M 10,140 H 170" stroke="%23ef4444" stroke-width="1" stroke-dasharray="4 12" opacity="0.5" />
    <text x="35" y="175" fill="%2394a3b8" font-family="monospace" font-size="10">FACELESS_COMMUTER_4</text>
  </svg>`,

  // item_eye.png (黑白巨眼)
  item_eye: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="100%" height="100%">
    <!-- Giant cosmic eye of the Supreme Observer -->
    <g filter="drop-shadow(0 0 10px %23ffffff)">
      <!-- Outer eyelids -->
      <path d="M 20,100 C 90,30 210,30 280,100 C 210,170 90,170 20,100 Z" fill="%23090909" stroke="%23ffffff" stroke-width="3" />
      
      <!-- Inner pinkish/grey rim to look realistic and creepy -->
      <path d="M 28,100 C 94,38 206,38 272,100 C 206,162 94,162 28,100 Z" fill="none" stroke="%23555" stroke-width="1" />
      
      <!-- Eyeball (Eerie white) -->
      <path d="M 60,100 C 100,50 200,50 240,100 C 200,150 100,150 60,100 Z" fill="%23ededed" />
      
      <!-- Veins in eyes (creepy lines) -->
      <path d="M 65,100 Q 80,90 90,95 M 65,102 Q 85,112 100,105 M 235,100 Q 220,90 210,95 M 235,102 Q 215,115 200,105" stroke="%23ef4444" stroke-width="1" fill="none" opacity="0.6" />

      <!-- Iris (huge cosmic circle, detailed grey/black lines) -->
      <circle cx="150" cy="100" r="42" fill="%231a1a1a" stroke="%23ffffff" stroke-width="2" />
      <!-- Cryptic runes or circles inside Iris -->
      <circle cx="150" cy="100" r="32" fill="none" stroke="%23888888" stroke-width="1.5" stroke-dasharray="6 4" />
      
      <!-- Pupil (pure endless black void) -->
      <circle cx="150" cy="100" r="20" fill="%23000000" />
      
      <!-- Reflection/glint in eye (crisp white polygons) -->
      <polygon points="140,88 152,82 146,92" fill="%23ffffff" />
      <circle cx="160" cy="112" r="3" fill="%23ffffff" opacity="0.8" />
    </g>
    <!-- Horizontal tracking laser line -->
    <line x1="0" y1="100" x2="300" y2="100" stroke="%23ef4444" stroke-width="1.5" stroke-dasharray="2 8" opacity="0.8" />
    <text x="100" y="190" fill="%23ffffff" font-family="monospace" font-size="10" letter-spacing="2">MAXIMUM_OBSERVER</text>
  </svg>`,

  // item_ink.png (刮刮乐黑色墨迹)
  item_ink: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="100%" height="100%">
    <!-- Masking ink stain splatter texture -->
    <path d="M 30,50 C 60,30 90,20 130,40 Q 150,50 170,80 C 190,110 180,140 150,160 Q 120,180 80,170 C 40,160 20,130 15,100 Q 10,70 30,50 Z" fill="%23010101" stroke="%231a1a1a" stroke-width="3" />
    <path d="M 45,70 Q 70,50 110,65 Q 120,80 145,105 Q 130,140 95,150 Q 55,130 45,70 Z" fill="%230e0e0e" />
    <!-- Noise particles inside -->
    <circle cx="65" cy="90" r="4" fill="%23333333" />
    <circle cx="120" cy="110" r="2.5" fill="%23222222" />
    <circle cx="145" cy="80" r="3" fill="%23444444" />
    <circle cx="85" cy="135" r="5" fill="%23222222" />
    <!-- Distorted boundary lines -->
    <path d="M 12,90 Q 5,100 15,115" stroke="%23333" stroke-width="2" fill="none" />
    <path d="M 160,150 Q 175,155 185,145" stroke="%23333" stroke-width="2" fill="none" />
  </svg>`,

  // layer_yellow.png (黄色虚线圆圈图层)
  layer_yellow: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="100%" height="100%">
    <!-- Yellow guideline ring showing temporal loop or scope -->
    <g filter="drop-shadow(0 0 5px %23eab308)" fill="none">
      <!-- Double yellow dashed concentric circles -->
      <circle cx="110" cy="110" r="100" stroke="%23eab308" stroke-width="2.5" stroke-dasharray="10 8" />
      <circle cx="110" cy="110" r="88" stroke="%23fef08a" stroke-width="1" stroke-dasharray="4 4" opacity="0.7" />
      <circle cx="110" cy="110" r="104" stroke="%23ea580c" stroke-width="1" opacity="0.3" />
      
      <!-- Coordinate marks on the ring -->
      <path d="M 110,2 L 110,12 M 110,218 L 110,208 M 2,110 L 12,110 M 218,110 L 208,110" stroke="%23eab308" stroke-width="3" />
      
      <!-- Crosshair inside -->
      <path d="M 110,80 L 110,140 M 80,110 L 140,110" stroke="%23eab308" stroke-width="1" stroke-dasharray="2 4" opacity="0.6" />
    </g>
    <!-- Warning label -->
    <text x="75" y="145" fill="%23eab308" font-family="monospace" font-size="9" letter-spacing="1" opacity="0.9">CALIB_STAGE_Y</text>
  </svg>`,
};
