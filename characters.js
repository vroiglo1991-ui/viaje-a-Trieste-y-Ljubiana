// Motor de Monigotes Familiares estilo Headspace / Suntera (con seguimiento de ojos y parpadeo)
const FAMILY_CAST = [
  {
    id: 'inma',
    name: 'Inma',
    role: 'Consejera Oficial ✨',
    cardBg: '#D8B9F2',
    quotes: [
      '💜 Inma: "¡Abrigaos bien en el Lago Bled y disfrutad cada cafetería!"',
      '💜 Inma: "¡Ya le he pasado a Mamá los sitios con mejores reseñas!"',
      '💜 Inma: "¡Queremos foto diaria en Piazza Unità y en el Puente Triple!"'
    ]
  },
  {
    id: 'jorge',
    name: 'Jorge',
    role: 'Barba Azul & Ruta ⚡',
    cardBg: '#FFB84D',
    quotes: [
      '💙 Jorge: "¡En Trieste y Venecia brindad a nuestra salud!"',
      '💙 Jorge: "¡Ese tren del aeropuerto al centro está chupado, Javier!"',
      '💙 Jorge: "¡Probad las tapitas cicchetti en Cantina Do Spade!"'
    ]
  },
  {
    id: 'victor',
    name: 'Víctor',
    role: 'Director Creativo 🔴',
    cardBg: '#FFE066',
    quotes: [
      '🔴 Víctor: "¡Cero prisas y cero agobios: este viaje es para disfrutarlo al 100%!"',
      '🔴 Víctor: "¡Id marcando las etapas completadas que os sigo la pista!"',
      '🔴 Víctor: "¡Ese Capo in B en Trieste os va a saber a gloria!"'
    ]
  },
  {
    id: 'ana',
    name: 'Ana',
    role: 'Influencer VIP 📸',
    cardBg: '#A7F3D0',
    quotes: [
      '💚 Ana: "¡Mandad vídeos en vertical para montar el Reel del viaje!"',
      '💚 Ana: "¡Luz de atardecer en el Gran Canal = fotón asegurado! ✨"',
      '💚 Ana: "¡Posad en el Puente de los Dragones como auténticos influencers!"'
    ]
  },
  {
    id: 'valeria',
    name: 'Valeria · 9 años',
    role: 'Exploradora Rosa 🌸',
    cardBg: '#FFD6EE',
    quotes: [
      '🌸 Valeria: "¡Abuelos, hacedle muchas fotos a los dragones de Liubliana!"',
      '🌸 Valeria: "¡Quiero ver el castillo encima de la roca del Lago Bled!"',
      '🌸 Valeria: "¡Pasadlo súper bien y comed muchos pasteles!"'
    ]
  },
  {
    id: 'macarena',
    name: 'Macarena · 6 años',
    role: 'Granota a Tope 🔴🔵',
    cardBg: '#CFE2FF',
    quotes: [
      '🔴🔵 Macarena: "¡Abuelos, Macho Levante hasta en Italia y Eslovenia!"',
      '🔴🔵 Macarena: "¡Traedme un imán chulo para la nevera!"',
      '🔴🔵 Macarena: "¡Subid en el barco grande de Venecia!"'
    ]
  }
];

let __famSvgUid = 0;
function getCharacterSVG(id, extraClass = '') {
  const uid = ++__famSvgUid;
  switch (id) {
    case 'rosa':
      return `
      <svg viewBox="0 0 200 190" class="fam-svg ${extraClass}" aria-label="Mamá Rosa">
        <path d="M22,190 L22,96 C22,66 44,52 64,57 C74,30 126,30 136,57 C156,52 178,66 178,96 L178,190 Z" fill="#FFD23F"/>
        <ellipse cx="62" cy="122" rx="11" ry="6.5" fill="#FF9EBB" opacity="0.75"/>
        <ellipse cx="138" cy="122" rx="11" ry="6.5" fill="#FF9EBB" opacity="0.75"/>
        <g class="eye-group">
          <circle cx="76" cy="96" r="18" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="77" cy="96" r="9.8" fill="#1E88E5"/>
          <circle class="pupil-track" cx="77" cy="96" r="4.6" fill="#102A43"/>
          <circle cx="81" cy="91" r="2.5" fill="#FFFFFF"/>
          <circle cx="124" cy="96" r="18" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="125" cy="96" r="9.8" fill="#1E88E5"/>
          <circle class="pupil-track" cx="125" cy="96" r="4.6" fill="#102A43"/>
          <circle cx="129" cy="91" r="2.5" fill="#FFFFFF"/>
        </g>
        <path d="M76,128 C76,154 124,154 124,128 Z" fill="#1E1E24"/>
        <rect x="91" y="128" width="7.5" height="7.5" rx="2" fill="#FFFFFF"/>
        <rect x="101.5" y="128" width="7.5" height="7.5" rx="2" fill="#FFFFFF"/>
      </svg>`;

    case 'javier':
      return `
      <svg viewBox="0 0 200 190" class="fam-svg ${extraClass}" aria-label="Papá Javier">
        <path d="M28,190 L38,84 C45,42 74,24 100,24 C126,24 155,42 162,84 L172,190 Z" fill="#F4511E"/>
        <path d="M40,118 C40,176 160,176 160,118 C144,124 126,118 100,118 C74,118 56,124 40,118 Z" fill="#2D2327"/>
        <path d="M82,136 Q100,152 118,136" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/>
        <g class="eye-group">
          <circle cx="75" cy="94" r="18" fill="#FFFFFF" stroke="#1E1E24" stroke-width="5.5"/>
          <circle cx="125" cy="94" r="18" fill="#FFFFFF" stroke="#1E1E24" stroke-width="5.5"/>
          <path d="M93,93 Q100,88 107,93" stroke="#1E1E24" stroke-width="5.5" fill="none"/>
          <circle class="pupil-track" cx="76" cy="94" r="7" fill="#1E1E24"/>
          <circle cx="79" cy="90" r="2.2" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="126" cy="94" r="7" fill="#1E1E24"/>
          <circle cx="129" cy="90" r="2.2" fill="#FFFFFF"/>
        </g>
      </svg>`;

    case 'inma':
      // INMA: PELO NEGRO Y GAFAS
      return `
      <svg viewBox="0 0 200 190" class="fam-svg ${extraClass}" aria-label="Inma: pelo negro y gafas">
        <!-- Melena negra trasera redondeada -->
        <path d="M20,190 L20,84 C20,32 54,14 100,14 C146,14 180,32 180,84 L180,190 Z" fill="#16161D"/>
        <!-- Cuerpo monigote turquesa suave / melocotón -->
        <path d="M36,190 L38,94 C40,56 66,44 100,44 C134,44 160,56 162,94 L164,190 Z" fill="#FFB088"/>
        <!-- Flequillo negro con onda estilosa arriba -->
        <path d="M34,82 C38,36 72,22 104,26 C138,30 162,46 166,82 C146,62 122,56 100,60 C74,64 52,66 34,82 Z" fill="#16161D"/>
        <!-- Gafas estilosas + ojos -->
        <g class="eye-group">
          <rect x="55" y="80" width="36" height="28" rx="12" fill="#FFFFFF" stroke="#16161D" stroke-width="5.2"/>
          <rect x="109" y="80" width="36" height="28" rx="12" fill="#FFFFFF" stroke="#16161D" stroke-width="5.2"/>
          <line x1="91" y1="93" x2="109" y2="93" stroke="#16161D" stroke-width="5"/>
          <circle class="pupil-track" cx="74" cy="94" r="6.8" fill="#16161D"/>
          <circle cx="77" cy="90" r="2.2" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="128" cy="94" r="6.8" fill="#16161D"/>
          <circle cx="131" cy="90" r="2.2" fill="#FFFFFF"/>
        </g>
        <!-- Mejillas y sonrisa -->
        <ellipse cx="56" cy="120" rx="9" ry="5" fill="#F26B8A" opacity="0.55"/>
        <ellipse cx="144" cy="120" rx="9" ry="5" fill="#F26B8A" opacity="0.55"/>
        <path d="M80,128 Q100,146 120,128" stroke="#16161D" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      </svg>`;

    case 'jorge':
      // JORGE: PELO DE PUNTA Y BARBA AZUL
      return `
      <svg viewBox="0 0 200 190" class="fam-svg ${extraClass}" aria-label="Jorge: pelo de punta y barba azul">
        <!-- Pelo de punta cañero arriba -->
        <polygon points="44,58 52,18 74,44 86,10 104,40 122,12 134,45 156,22 158,60" fill="#1D63DC"/>
        <!-- Cuerpo monigote -->
        <path d="M32,190 L40,86 C46,52 72,40 100,40 C128,40 154,52 160,86 L168,190 Z" fill="#45C4B0"/>
        <!-- Puntas delanteras superpuestas -->
        <path d="M46,56 L56,24 L75,48 L89,15 L105,46 L122,17 L134,48 L153,26 L154,58 Q100,46 46,56 Z" fill="#1E40AF"/>
        <!-- BARBA AZUL VIBRANTE REDONDEADA -->
        <path d="M42,116 C42,176 158,176 158,116 C140,123 122,116 100,116 C78,116 60,123 42,116 Z" fill="#1D63DC"/>
        <!-- Sonrisa blanca dentro de la barba azul -->
        <path d="M80,136 C80,156 120,156 120,136 Z" fill="#FFFFFF"/>
        <!-- Ojos grandes expresivos -->
        <g class="eye-group">
          <circle cx="76" cy="90" r="17.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="77" cy="90" r="7.5" fill="#1E1E24"/>
          <circle cx="80" cy="86" r="2.4" fill="#FFFFFF"/>
          <circle cx="124" cy="90" r="17.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="125" cy="90" r="7.5" fill="#1E1E24"/>
          <circle cx="128" cy="86" r="2.4" fill="#FFFFFF"/>
        </g>
      </svg>`;

    case 'victor':
      // VÍCTOR: MONIGOTE ROJO CON UNA PECA ENCIMA DE LA BOCA Y CON PELO DE LADO
      return `
      <svg viewBox="0 0 200 190" class="fam-svg ${extraClass}" aria-label="Víctor: rojo con pelo de lado y peca encima de la boca">
        <!-- Cuerpo monigote ROJO VIVO -->
        <path d="M30,190 L36,86 C42,48 68,34 100,34 C132,34 158,48 164,86 L170,190 Z" fill="#E63946"/>
        <!-- PELO DE LADO (tupé/onda barrida hacia la derecha con mucho estilo) -->
        <path d="M36,76 C36,34 74,14 126,18 C154,20 174,34 168,54 C146,48 118,54 88,62 C64,68 48,70 36,76 Z" fill="#1E1E24"/>
        <path d="M44,48 C68,24 114,22 152,32" stroke="#3A3A44" stroke-width="4" fill="none" stroke-linecap="round"/>
        <!-- Ojos grandes -->
        <g class="eye-group">
          <circle cx="76" cy="96" r="17.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="77" cy="96" r="7.8" fill="#1E1E24"/>
          <circle cx="80" cy="92" r="2.5" fill="#FFFFFF"/>
          <circle cx="124" cy="96" r="17.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="125" cy="96" r="7.8" fill="#1E1E24"/>
          <circle cx="128" cy="92" r="2.5" fill="#FFFFFF"/>
        </g>
        <!-- LA PECA CARACTERÍSTICA ENCIMA DE LA BOCA -->
        <circle cx="115" cy="123" r="3.8" fill="#1E1E24"/>
        <!-- Sonrisa simpática -->
        <path d="M78,133 Q100,151 122,133" stroke="#1E1E24" stroke-width="6" fill="none" stroke-linecap="round"/>
      </svg>`;

    case 'ana':
      // ANA: MONIGOTE TIPO INFLUENCER DE COLOR VERDE
      return `
      <svg viewBox="0 0 200 190" class="fam-svg ${extraClass}" aria-label="Ana: monigote verde influencer">
        <!-- Cuerpo monigote VERDE ESMERALDA INFLUENCER -->
        <path d="M26,190 L30,90 C34,50 64,34 100,34 C136,34 166,50 170,90 L174,190 Z" fill="#10B981"/>
        <!-- Gafas de sol chic de influencer subidas en la cabeza -->
        <g transform="translate(0, -4)">
          <rect x="52" y="32" width="42" height="24" rx="11" fill="#1E1E24" stroke="#FFE033" stroke-width="3.5"/>
          <rect x="106" y="32" width="42" height="24" rx="11" fill="#1E1E24" stroke="#FFE033" stroke-width="3.5"/>
          <line x1="94" y1="43" x2="106" y2="43" stroke="#FFE033" stroke-width="3.5"/>
          <line x1="60" y1="38" x2="72" y2="48" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
          <line x1="114" y1="38" x2="126" y2="48" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
        </g>
        <!-- Pendientes estrella/aro dorados de influencer -->
        <circle cx="30" cy="112" r="6" fill="#FFE033"/>
        <circle cx="170" cy="112" r="6" fill="#FFE033"/>
        <!-- Ojos con pestañas glamurosas -->
        <g class="eye-group">
          <path d="M56,84 L63,90 M64,79 L69,86" stroke="#1E1E24" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M144,84 L137,90 M136,79 L131,86" stroke="#1E1E24" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="76" cy="98" r="17" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="77" cy="98" r="7.8" fill="#1E1E24"/>
          <circle cx="80" cy="94" r="2.6" fill="#FFFFFF"/>
          <circle cx="124" cy="98" r="17" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="125" cy="98" r="7.8" fill="#1E1E24"/>
          <circle cx="128" cy="94" r="2.6" fill="#FFFFFF"/>
        </g>
        <!-- Sonrisa glam + móvil haciendo selfie/story -->
        <ellipse cx="56" cy="120" rx="10" ry="5.5" fill="#FF85C0" opacity="0.6"/>
        <ellipse cx="144" cy="120" rx="10" ry="5.5" fill="#FF85C0" opacity="0.6"/>
        <path d="M80,128 C80,149 120,149 120,128 Z" fill="#FFFFFF" stroke="#1E1E24" stroke-width="3.5"/>
        <!-- Mini smartphone selfie asomando con destello -->
        <rect x="142" y="132" width="26" height="42" rx="6" transform="rotate(-12 155 153)" fill="#1E1E24" stroke="#FFE033" stroke-width="2.5"/>
        <circle cx="153" cy="144" r="3" fill="#FFE033"/>
        <path d="M174,118 L177,125 L184,128 L177,131 L174,138 L171,131 L164,128 L171,125 Z" fill="#FFE033"/>
      </svg>`;

    case 'valeria':
      // VALERIA: 9 AÑOS, DE COLOR ROSA
      return `
      <svg viewBox="0 0 200 190" class="fam-svg ${extraClass}" aria-label="Valeria: 9 años, monigote rosa">
        <!-- Dos moñitos / coletas rosas simpáticas de niña de 9 años -->
        <circle cx="52" cy="52" r="20" fill="#FF5CAD"/>
        <circle cx="148" cy="52" r="20" fill="#FF5CAD"/>
        <!-- Cuerpo monigote ROSA (un poquito más bajita, 9 años) -->
        <path d="M34,190 L38,102 C42,64 68,48 100,48 C132,48 158,64 162,102 L166,190 Z" fill="#FF7AC6"/>
        <!-- Lacito / estrellita amarilla en el moñito -->
        <circle cx="62" cy="58" r="6" fill="#FFE033"/>
        <circle cx="138" cy="58" r="6" fill="#FFE033"/>
        <!-- Ojos grandes brillantes de niña -->
        <g class="eye-group">
          <circle cx="77" cy="106" r="17" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="78" cy="106" r="8.2" fill="#1E1E24"/>
          <circle cx="81" cy="101" r="3" fill="#FFFFFF"/>
          <circle cx="123" cy="106" r="17" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="124" cy="106" r="8.2" fill="#1E1E24"/>
          <circle cx="127" cy="101" r="3" fill="#FFFFFF"/>
        </g>
        <ellipse cx="58" cy="128" rx="10" ry="6" fill="#FF3B9A" opacity="0.5"/>
        <ellipse cx="142" cy="128" rx="10" ry="6" fill="#FF3B9A" opacity="0.5"/>
        <path d="M78,136 C78,160 122,160 122,136 Z" fill="#1E1E24"/>
        <path d="M88,154 Q100,145 112,154" fill="#FF8FAB"/>
      </svg>`;

    case 'macarena':
      // MACARENA: 6 AÑOS, DEL LEVANTE UD (ROJO Y AZUL BLAUGRANA)
      return `
      <svg viewBox="0 0 200 190" class="fam-svg ${extraClass}" aria-label="Macarena: 6 años, roja y azul del Levante">
        <defs>
          <clipPath id="macaBodyClip${uid}">
            <path d="M40,190 L44,114 C48,76 70,62 100,62 C130,62 152,76 156,114 L160,190 Z"/>
          </clipPath>
        </defs>
        <!-- Cuerpo pequeñito de 6 años con FRANJAS ROJAS Y AZULES DEL LEVANTE UD -->
        <g clip-path="url(#macaBodyClip${uid})">
          <rect x="35" y="55" width="33" height="140" fill="#004B9B"/>
          <rect x="68" y="55" width="32" height="140" fill="#D91E2A"/>
          <rect x="100" y="55" width="32" height="140" fill="#004B9B"/>
          <rect x="132" y="55" width="35" height="140" fill="#D91E2A"/>
        </g>
        <!-- Gorrito / cinta granota con estrellita dorada -->
        <path d="M48,90 Q100,78 152,90" stroke="#FFE033" stroke-width="7" fill="none" stroke-linecap="round"/>
        <!-- Ojazos enormes de peque de 6 años -->
        <g class="eye-group">
          <circle cx="78" cy="116" r="16.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="79" cy="116" r="8" fill="#1E1E24"/>
          <circle cx="82" cy="111" r="3" fill="#FFFFFF"/>
          <circle cx="122" cy="116" r="16.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="123" cy="116" r="8" fill="#1E1E24"/>
          <circle cx="126" cy="111" r="3" fill="#FFFFFF"/>
        </g>
        <!-- Sonrisa súper tierna con dientecito de 6 años -->
        <path d="M78,144 C78,168 122,168 122,144 Z" fill="#1E1E24"/>
        <rect x="94" y="144" width="11" height="9" rx="2.5" fill="#FFFFFF"/>
      </svg>`;
  }
  return '';
}
