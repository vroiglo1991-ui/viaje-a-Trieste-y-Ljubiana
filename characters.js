// Motor de Monigotes Familiares estilo Headspace / Suntera (cuerpo entero, escala 100% uniforme, ojos interactivos)
const FAMILY_CAST = [
  {
    id: 'inma',
    name: 'Inma',
    role: 'Consejera oficial',
    cardBg: '#E6D4F8',
    fixedQuote: '«Abrigaros que hace frío.»',
    spokenText: 'Abrigaros que hace frío.',
    isPending: false
  },
  {
    id: 'jorge',
    name: 'Jorge',
    role: 'Futbolero ⚽',
    cardBg: '#FFE0A3',
    fixedQuote: '«Vais mucho!»',
    spokenText: 'Vais mucho!',
    isPending: false
  },
  {
    id: 'victor',
    name: 'Víctor',
    role: 'Pelo rubio y guía',
    cardBg: '#FFF0A6',
    fixedQuote: '«Vamos troncs, pasaroslo bien.»',
    spokenText: 'Vamos troncs, pasaroslo bien.',
    isPending: false
  },
  {
    id: 'ana',
    name: 'Ana',
    role: 'Influencer VIP',
    cardBg: '#C6F6E2',
    fixedQuote: '«Las fotos y los vídeos en vertical, para subirlos a las historys.»',
    spokenText: 'Las fotos y los vídeos en vertical, para subirlos a las historys.',
    isPending: false
  },
  {
    id: 'valeria',
    name: 'Valeria · 9 años',
    role: 'Bailarina exploradora',
    cardBg: '#FFD9EE',
    fixedQuote: '«Haceros muchas fotos con filtros.»',
    spokenText: 'Haceros muchas fotos con filtros.',
    isPending: false
  },
  {
    id: 'macarena',
    name: 'Macarena · 6 años',
    role: 'Granota del Levante',
    cardBg: '#D4E6FF',
    fixedQuote: '«Macho Llevant, pasarlo bien.»',
    spokenText: 'Macho Llevant, pasarlo bien.',
    isPending: false
  }
];

let __famSvgUid = 0;
function getCharacterSVG(id, extraClass = '') {
  const uid = ++__famSvgUid;
  switch (id) {
    case 'rosa':
      return `
      <svg viewBox="0 0 200 245" preserveAspectRatio="xMidYMid meet" class="fam-svg ${extraClass}" aria-label="Mamá Rosa">
        <!-- Piernas y zapatitos -->
        <path d="M76,196 L76,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M124,196 L124,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="71" cy="231" rx="13" ry="6.5" fill="#E91E63"/>
        <ellipse cx="129" cy="231" rx="13" ry="6.5" fill="#E91E63"/>
        <!-- Brazos saludando -->
        <path d="M38,146 Q18,134 22,112" stroke="#F0B91E" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M162,146 Q182,134 178,112" stroke="#F0B91E" stroke-width="11" fill="none" stroke-linecap="round"/>
        <!-- Cuerpo monigote amarillo -->
        <path d="M38,198 L38,94 C38,64 56,50 74,55 C84,32 116,32 126,55 C144,50 162,64 162,94 L162,198 Q100,208 38,198 Z" fill="#FFD23F"/>
        <!-- Bolsito viajero rosa -->
        <path d="M54,148 L146,180" stroke="#E91E63" stroke-width="4" opacity="0.7"/>
        <rect x="128" y="166" width="24" height="21" rx="6" fill="#E91E63"/>
        <ellipse cx="64" cy="118" rx="10" ry="6" fill="#FF85A1" opacity="0.75"/>
        <ellipse cx="136" cy="118" rx="10" ry="6" fill="#FF85A1" opacity="0.75"/>
        <g class="eye-group">
          <circle cx="77" cy="94" r="16.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="78" cy="94" r="9" fill="#1E88E5"/>
          <circle class="pupil-track" cx="78" cy="94" r="4.2" fill="#102A43"/>
          <circle cx="82" cy="89" r="2.4" fill="#FFFFFF"/>
          <circle cx="123" cy="94" r="16.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="124" cy="94" r="9" fill="#1E88E5"/>
          <circle class="pupil-track" cx="124" cy="94" r="4.2" fill="#102A43"/>
          <circle cx="128" cy="89" r="2.4" fill="#FFFFFF"/>
        </g>
        <path d="M78,124 C78,146 122,146 122,124 Z" fill="#1E1E24"/>
        <rect x="92" y="124" width="7" height="7" rx="2" fill="#FFFFFF"/>
        <rect x="101" y="124" width="7" height="7" rx="2" fill="#FFFFFF"/>
      </svg>`;

    case 'javier':
      return `
      <svg viewBox="0 0 200 245" preserveAspectRatio="xMidYMid meet" class="fam-svg ${extraClass}" aria-label="Papá Javier">
        <!-- Piernas y zapatos -->
        <path d="M76,196 L76,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M124,196 L124,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="71" cy="231" rx="13" ry="6.5" fill="#2D2327"/>
        <ellipse cx="129" cy="231" rx="13" ry="6.5" fill="#2D2327"/>
        <!-- Brazos -->
        <path d="M40,148 Q18,140 22,118" stroke="#D84315" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M160,148 Q182,160 176,178" stroke="#D84315" stroke-width="11" fill="none" stroke-linecap="round"/>
        <!-- Cuerpo naranja -->
        <path d="M38,198 L45,86 C51,48 76,34 100,34 C124,34 149,48 155,86 L162,198 Q100,208 38,198 Z" fill="#F4511E"/>
        <!-- Cintita viajera -->
        <path d="M54,66 Q100,58 146,66" stroke="#FAF8F5" stroke-width="6.5" fill="none" stroke-linecap="round"/>
        <!-- Barba -->
        <path d="M48,116 C48,168 152,168 152,116 C136,122 120,116 100,116 C80,116 64,122 48,116 Z" fill="#2D2327"/>
        <path d="M84,134 Q100,147 116,134" stroke="#FFFFFF" stroke-width="4.8" fill="none" stroke-linecap="round"/>
        <!-- Gafas y ojos -->
        <g class="eye-group">
          <circle cx="77" cy="94" r="16.5" fill="#FFFFFF" stroke="#1E1E24" stroke-width="5"/>
          <circle cx="123" cy="94" r="16.5" fill="#FFFFFF" stroke="#1E1E24" stroke-width="5"/>
          <path d="M93.5,93 Q100,88 106.5,93" stroke="#1E1E24" stroke-width="5" fill="none"/>
          <circle class="pupil-track" cx="78" cy="94" r="6.6" fill="#1E1E24"/>
          <circle cx="81" cy="90" r="2.2" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="124" cy="94" r="6.6" fill="#1E1E24"/>
          <circle cx="127" cy="90" r="2.2" fill="#FFFFFF"/>
        </g>
      </svg>`;

    case 'inma':
      // INMA: PELO NEGRO, GAFAS Y CUERPO COMPLETO
      return `
      <svg viewBox="0 0 200 245" preserveAspectRatio="xMidYMid meet" class="fam-svg ${extraClass}" aria-label="Inma: pelo negro y gafas">
        <!-- Piernas y zapatos -->
        <path d="M76,196 L76,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M124,196 L124,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="72" cy="231" rx="13" ry="6.5" fill="#7C3AED"/>
        <ellipse cx="128" cy="231" rx="13" ry="6.5" fill="#7C3AED"/>
        <!-- Brazos -->
        <path d="M40,148 Q18,142 22,120" stroke="#F3986B" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M160,148 Q182,142 178,120" stroke="#F3986B" stroke-width="11" fill="none" stroke-linecap="round"/>
        <!-- Melena negra trasera -->
        <path d="M28,178 L28,82 C28,34 58,20 100,20 C142,20 172,34 172,82 L172,178 Q100,188 28,178 Z" fill="#16161D"/>
        <!-- Cuerpo monigote melocotón + jersey morado -->
        <path d="M40,198 L42,92 C44,54 68,42 100,42 C132,42 156,54 158,92 L160,198 Q100,208 40,198 Z" fill="#FFB088"/>
        <path d="M41,152 Q100,162 159,152 L160,198 Q100,208 40,198 Z" fill="#8B5CF6"/>
        <!-- Flequillo negro con onda -->
        <path d="M38,80 C42,38 74,24 104,28 C136,32 158,48 162,80 C142,62 120,56 100,60 C76,64 54,66 38,80 Z" fill="#16161D"/>
        <!-- Gafas estilosas + ojos -->
        <g class="eye-group">
          <rect x="57" y="78" width="35" height="27" rx="11" fill="#FFFFFF" stroke="#16161D" stroke-width="5"/>
          <rect x="108" y="78" width="35" height="27" rx="11" fill="#FFFFFF" stroke="#16161D" stroke-width="5"/>
          <line x1="92" y1="91" x2="108" y2="91" stroke="#16161D" stroke-width="4.8"/>
          <circle class="pupil-track" cx="75" cy="91" r="6.5" fill="#16161D"/>
          <circle cx="78" cy="87" r="2.2" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="126" cy="91" r="6.5" fill="#16161D"/>
          <circle cx="129" cy="87" r="2.2" fill="#FFFFFF"/>
        </g>
        <ellipse cx="58" cy="116" rx="8.5" ry="5" fill="#F26B8A" opacity="0.55"/>
        <ellipse cx="142" cy="116" rx="8.5" ry="5" fill="#F26B8A" opacity="0.55"/>
        <path d="M82,124 Q100,140 118,124" stroke="#16161D" stroke-width="5" fill="none" stroke-linecap="round"/>
      </svg>`;

    case 'jorge':
      // JORGE: PELO NEGRO DE PUNTA, BARBA NEGRA, ROPA AMARILLA Y NEGRA + BALÓN DE FÚTBOL
      return `
      <svg viewBox="0 0 200 245" preserveAspectRatio="xMidYMid meet" class="fam-svg ${extraClass}" aria-label="Jorge: ropa amarilla y negra, pelo negro, barba negra y balón de fútbol">
        <defs>
          <clipPath id="jorgeKitClip${uid}">
            <path d="M38,176 L42,140 L158,140 L162,176 Z"/>
          </clipPath>
        </defs>
        <!-- Piernas y botas de fútbol negras con detalle amarillo -->
        <path d="M74,196 L74,228" stroke="#17171D" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M120,196 L120,228" stroke="#17171D" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="69" cy="231" rx="13" ry="6.5" fill="#17171D"/>
        <ellipse cx="124" cy="231" rx="13" ry="6.5" fill="#17171D"/>
        <rect x="63" y="228" width="10" height="3" rx="1" fill="#FFD23F"/>
        <rect x="119" y="228" width="10" height="3" rx="1" fill="#FFD23F"/>
        <!-- Brazos amarillos y negros -->
        <path d="M40,148 Q18,138 24,116" stroke="#FFD23F" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M160,148 Q180,140 176,120" stroke="#17171D" stroke-width="11" fill="none" stroke-linecap="round"/>
        <!-- Pelo negro de punta -->
        <polygon points="48,58 56,22 74,44 88,16 104,40 120,18 134,45 152,24 154,60" fill="#17171D"/>
        <!-- Cabeza y torso base amarillo futbolero -->
        <path d="M38,198 L44,88 C50,52 74,40 100,40 C126,40 150,52 156,88 L162,198 Q100,208 38,198 Z" fill="#FFD23F"/>
        <!-- Camiseta a franjas amarillas y negras -->
        <g clip-path="url(#jorgeKitClip${uid})">
          <rect x="36" y="138" width="24" height="44" fill="#17171D"/>
          <rect x="60" y="138" width="26" height="44" fill="#FFD23F"/>
          <rect x="86" y="138" width="28" height="44" fill="#17171D"/>
          <rect x="114" y="138" width="26" height="44" fill="#FFD23F"/>
          <rect x="140" y="138" width="24" height="44" fill="#17171D"/>
        </g>
        <!-- Pantalón corto negro con ribete amarillo -->
        <path d="M39,174 L161,174 L162,198 Q100,208 38,198 Z" fill="#17171D"/>
        <line x1="40" y1="176" x2="160" y2="176" stroke="#FFD23F" stroke-width="3"/>
        <!-- Puntas delanteras negras -->
        <path d="M50,56 L58,28 L76,48 L90,21 L105,46 L120,23 L134,48 L150,28 L152,58 Q100,46 50,56 Z" fill="#272730"/>
        <!-- BARBA NEGRA -->
        <path d="M48,112 C48,164 152,164 152,112 C136,118 120,112 100,112 C80,112 64,118 48,112 Z" fill="#17171D"/>
        <path d="M82,130 C82,146 118,146 118,130 Z" fill="#FFFFFF"/>
        <!-- Ojos -->
        <g class="eye-group">
          <circle cx="77" cy="88" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="78" cy="88" r="7" fill="#17171D"/>
          <circle cx="81" cy="84" r="2.3" fill="#FFFFFF"/>
          <circle cx="123" cy="88" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="124" cy="88" r="7" fill="#17171D"/>
          <circle cx="127" cy="84" r="2.3" fill="#FFFFFF"/>
        </g>
        <!-- BALÓN DE FÚTBOL JUNTO AL PIE DERECHO -->
        <g transform="translate(166, 214)">
          <circle cx="0" cy="0" r="19" fill="#FFFFFF" stroke="#17171D" stroke-width="3"/>
          <polygon points="0,-7 6.5,-2 4,5.5 -4,5.5 -6.5,-2" fill="#17171D"/>
          <line x1="0" y1="-7" x2="0" y2="-18" stroke="#17171D" stroke-width="2"/>
          <line x1="6.5" y1="-2" x2="17" y2="-6" stroke="#17171D" stroke-width="2"/>
          <line x1="4" y1="5.5" x2="11" y2="15" stroke="#17171D" stroke-width="2"/>
          <line x1="-4" y1="5.5" x2="-11" y2="15" stroke="#17171D" stroke-width="2"/>
          <line x1="-6.5" y1="-2" x2="-17" y2="-6" stroke="#17171D" stroke-width="2"/>
        </g>
      </svg>`;

    case 'victor':
      // VÍCTOR: MONIGOTE ROJO CON PELO RUBIO DE LADO, PECA ENCIMA DE LA BOCA Y CUERPO ENTERO
      return `
      <svg viewBox="0 0 200 245" preserveAspectRatio="xMidYMid meet" class="fam-svg ${extraClass}" aria-label="Víctor: pelo rubio de lado, peca encima de la boca y cuerpo rojo">
        <!-- Piernas y zapatillas -->
        <path d="M76,196 L76,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M124,196 L124,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="72" cy="231" rx="13" ry="6.5" fill="#1E1E24"/>
        <ellipse cx="128" cy="231" rx="13" ry="6.5" fill="#1E1E24"/>
        <!-- Brazos saludando -->
        <path d="M38,148 Q16,134 22,110" stroke="#C92A37" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M162,148 Q184,134 178,110" stroke="#C92A37" stroke-width="11" fill="none" stroke-linecap="round"/>
        <!-- Cuerpo monigote ROJO VIVO -->
        <path d="M38,198 L42,88 C48,50 70,36 100,36 C130,36 152,50 158,88 L162,198 Q100,208 38,198 Z" fill="#E63946"/>
        <!-- Pantalón / franja inferior -->
        <path d="M39,166 Q100,174 161,166 L162,198 Q100,208 38,198 Z" fill="#2B2D42"/>
        <!-- PELO RUBIO DE LADO -->
        <path d="M36,78 C34,32 72,14 128,18 C158,20 174,36 168,56 C144,48 118,54 88,62 C64,68 48,72 36,78 Z" fill="#F4C430" stroke="#D49B00" stroke-width="3"/>
        <path d="M50,44 C74,24 118,22 152,32" stroke="#FFF2A6" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M64,54 C92,40 124,38 154,44" stroke="#E0A800" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <!-- Ojos grandes -->
        <g class="eye-group">
          <circle cx="77" cy="96" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="78" cy="96" r="7.2" fill="#1E1E24"/>
          <circle cx="81" cy="92" r="2.4" fill="#FFFFFF"/>
          <circle cx="123" cy="96" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="124" cy="96" r="7.2" fill="#1E1E24"/>
          <circle cx="127" cy="92" r="2.4" fill="#FFFFFF"/>
        </g>
        <!-- Peca característica encima de la boca -->
        <circle cx="114" cy="121" r="3.8" fill="#1E1E24"/>
        <!-- Sonrisa -->
        <path d="M80,131 Q100,148 120,131" stroke="#1E1E24" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      </svg>`;

    case 'ana':
      // ANA: MONIGOTE VERDE INFLUENCER CON CUERPO ENTERO
      return `
      <svg viewBox="0 0 200 245" preserveAspectRatio="xMidYMid meet" class="fam-svg ${extraClass}" aria-label="Ana: monigote verde influencer">
        <!-- Piernas y botines -->
        <path d="M76,196 L76,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M124,196 L124,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="72" cy="231" rx="13" ry="6.5" fill="#1E1E24"/>
        <ellipse cx="128" cy="231" rx="13" ry="6.5" fill="#1E1E24"/>
        <!-- Brazo izquierdo -->
        <path d="M36,148 Q16,140 22,118" stroke="#0D9668" stroke-width="11" fill="none" stroke-linecap="round"/>
        <!-- Cuerpo VERDE ESMERALDA -->
        <path d="M38,198 L40,88 C44,50 68,36 100,36 C132,36 156,50 160,88 L162,198 Q100,208 38,198 Z" fill="#10B981"/>
        <!-- Falda / pantalón chic -->
        <path d="M39,166 Q100,174 161,166 L164,198 Q100,208 36,198 Z" fill="#065F46"/>
        <!-- Gafas de sol chic en la cabeza -->
        <g transform="translate(0, -2)">
          <rect x="54" y="30" width="40" height="23" rx="10" fill="#1E1E24" stroke="#FFE033" stroke-width="3.2"/>
          <rect x="106" y="30" width="40" height="23" rx="10" fill="#1E1E24" stroke="#FFE033" stroke-width="3.2"/>
          <line x1="94" y1="41" x2="106" y2="41" stroke="#FFE033" stroke-width="3.2"/>
          <line x1="62" y1="36" x2="73" y2="45" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>
          <line x1="114" y1="36" x2="125" y2="45" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>
        </g>
        <!-- Pendientes dorados -->
        <circle cx="38" cy="108" r="5.5" fill="#FFE033"/>
        <circle cx="162" cy="108" r="5.5" fill="#FFE033"/>
        <!-- Ojos con pestañas -->
        <g class="eye-group">
          <path d="M58,82 L65,88 M66,77 L71,84" stroke="#1E1E24" stroke-width="3" stroke-linecap="round"/>
          <path d="M142,82 L135,88 M134,77 L129,84" stroke="#1E1E24" stroke-width="3" stroke-linecap="round"/>
          <circle cx="77" cy="96" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="78" cy="96" r="7.2" fill="#1E1E24"/>
          <circle cx="81" cy="92" r="2.4" fill="#FFFFFF"/>
          <circle cx="123" cy="96" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="124" cy="96" r="7.2" fill="#1E1E24"/>
          <circle cx="127" cy="92" r="2.4" fill="#FFFFFF"/>
        </g>
        <ellipse cx="58" cy="116" rx="9" ry="5" fill="#FF85C0" opacity="0.6"/>
        <ellipse cx="142" cy="116" rx="9" ry="5" fill="#FF85C0" opacity="0.6"/>
        <path d="M82,124 C82,142 118,142 118,124 Z" fill="#FFFFFF" stroke="#1E1E24" stroke-width="3.2"/>
        <!-- Mini smartphone selfie + destello -->
        <rect x="148" y="122" width="24" height="39" rx="6" transform="rotate(-12 160 141)" fill="#1E1E24" stroke="#FFE033" stroke-width="2.5"/>
        <circle cx="158" cy="134" r="2.8" fill="#FFE033"/>
        <path d="M178,108 L181,114 L187,117 L181,120 L178,126 L175,120 L169,117 L175,114 Z" fill="#FFE033"/>
      </svg>`;

    case 'valeria':
      // VALERIA: 9 AÑOS, ROSA, CON TUTÚ DE BAILARINA Y ZAPATILLAS DE BALLET (MISMA ESCALA)
      return `
      <svg viewBox="0 0 200 245" preserveAspectRatio="xMidYMid meet" class="fam-svg ${extraClass}" aria-label="Valeria: 9 años, monigote rosa con tutú de bailarina">
        <!-- Piernas y zapatillas de ballet -->
        <path d="M78,194 L78,228" stroke="#F8BBD0" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M122,194 L122,228" stroke="#F8BBD0" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M73,214 L83,220 M83,214 L73,220" stroke="#E91E63" stroke-width="2.5"/>
        <path d="M117,214 L127,220 M127,214 L117,220" stroke="#E91E63" stroke-width="2.5"/>
        <ellipse cx="74" cy="231" rx="13" ry="6.5" fill="#E91E63"/>
        <ellipse cx="126" cy="231" rx="13" ry="6.5" fill="#E91E63"/>
        <!-- Brazos de bailarina -->
        <path d="M40,138 Q18,122 24,98" stroke="#FF7AC6" stroke-width="10.5" fill="none" stroke-linecap="round"/>
        <path d="M160,138 Q182,122 176,98" stroke="#FF7AC6" stroke-width="10.5" fill="none" stroke-linecap="round"/>
        <!-- Dos moñitos rosas -->
        <circle cx="56" cy="44" r="18" fill="#FF4DA6"/>
        <circle cx="144" cy="44" r="18" fill="#FF4DA6"/>
        <!-- Cuerpo rosa (misma proporción que el resto) -->
        <path d="M40,174 L43,92 C48,54 70,40 100,40 C130,40 152,54 157,92 L160,174 Z" fill="#FF7AC6"/>
        <!-- Lacitos amarillos -->
        <circle cx="65" cy="50" r="6" fill="#FFE033"/>
        <circle cx="135" cy="50" r="6" fill="#FFE033"/>
        <!-- TUTÚ DE BAILARINA -->
        <path d="M22,188 Q36,160 54,164 L146,164 Q164,160 178,188 Q162,202 146,192 Q130,206 114,194 Q100,208 86,194 Q70,206 54,192 Q38,202 22,188 Z" fill="#FFB3DE" stroke="#E91E63" stroke-width="3"/>
        <path d="M34,180 Q50,164 62,166 L138,166 Q150,164 166,180 Q150,192 134,184 Q118,194 100,185 Q82,194 66,184 Q50,192 34,180 Z" fill="#FFFFFF" opacity="0.72"/>
        <rect x="46" y="159" width="108" height="10" rx="5" fill="#E91E63"/>
        <circle cx="100" cy="164" r="6" fill="#FFE033"/>
        <!-- Ojos grandes -->
        <g class="eye-group">
          <circle cx="78" cy="96" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="79" cy="96" r="7.5" fill="#1E1E24"/>
          <circle cx="82" cy="91" r="2.8" fill="#FFFFFF"/>
          <circle cx="122" cy="96" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="123" cy="96" r="7.5" fill="#1E1E24"/>
          <circle cx="126" cy="91" r="2.8" fill="#FFFFFF"/>
        </g>
        <ellipse cx="60" cy="116" rx="9" ry="5.5" fill="#FF2E93" opacity="0.45"/>
        <ellipse cx="140" cy="116" rx="9" ry="5.5" fill="#FF2E93" opacity="0.45"/>
        <path d="M80,124 C80,145 120,145 120,124 Z" fill="#1E1E24"/>
        <path d="M90,140 Q100,133 110,140" fill="#FF8FAB"/>
      </svg>`;

    case 'macarena':
      // MACARENA: 6 AÑOS, DEL LEVANTE UD (ROJO Y AZUL) CON EXACTA MISMA ESCALA QUE EL RESTO
      return `
      <svg viewBox="0 0 200 245" preserveAspectRatio="xMidYMid meet" class="fam-svg ${extraClass}" aria-label="Macarena: 6 años, camiseta azulgrana del Levante UD">
        <defs>
          <clipPath id="macaBodyClip${uid}">
            <path d="M40,178 L44,92 C48,54 70,40 100,40 C130,40 152,54 156,92 L160,178 Z"/>
          </clipPath>
        </defs>
        <!-- Piernas y botas granotas -->
        <path d="M76,196 L76,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M124,196 L124,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="72" cy="231" rx="13" ry="6.5" fill="#D91E2A"/>
        <ellipse cx="128" cy="231" rx="13" ry="6.5" fill="#004B9B"/>
        <!-- Brazos animando -->
        <path d="M40,144 Q18,132 24,108" stroke="#004B9B" stroke-width="10.5" fill="none" stroke-linecap="round"/>
        <path d="M160,144 Q182,132 176,108" stroke="#D91E2A" stroke-width="10.5" fill="none" stroke-linecap="round"/>
        <!-- Cuerpo con franjas rojas y azules del Levante UD (misma escala que los demás) -->
        <g clip-path="url(#macaBodyClip${uid})">
          <rect x="36" y="38" width="32" height="145" fill="#004B9B"/>
          <rect x="68" y="38" width="32" height="145" fill="#D91E2A"/>
          <rect x="100" y="38" width="32" height="145" fill="#004B9B"/>
          <rect x="132" y="38" width="34" height="145" fill="#D91E2A"/>
        </g>
        <!-- Pantalón corto azul del Levante -->
        <path d="M40,172 L160,172 L162,198 Q130,206 104,196 L96,196 Q70,206 38,198 Z" fill="#003B7A"/>
        <!-- Escudito dorado -->
        <circle cx="124" cy="152" r="7" fill="#FFE033" stroke="#003B7A" stroke-width="2"/>
        <!-- Cinta granota dorada -->
        <path d="M48,70 Q100,58 152,70" stroke="#FFE033" stroke-width="6.5" fill="none" stroke-linecap="round"/>
        <!-- Ojos grandes -->
        <g class="eye-group">
          <circle cx="77" cy="96" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="78" cy="96" r="7.4" fill="#1E1E24"/>
          <circle cx="81" cy="91" r="2.6" fill="#FFFFFF"/>
          <circle cx="123" cy="96" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="124" cy="96" r="7.4" fill="#1E1E24"/>
          <circle cx="127" cy="91" r="2.6" fill="#FFFFFF"/>
        </g>
        <!-- Sonrisa tierna con dientecito -->
        <path d="M80,124 C80,146 120,146 120,124 Z" fill="#1E1E24"/>
        <rect x="94.5" y="124" width="11" height="8.5" rx="2.5" fill="#FFFFFF"/>
      </svg>`;

    case 'santa':
      // PAPÁ NOEL ESTILO MONIGOTE HEADSPACE / SUNTERA CON SACO DE REGALO
      return `
      <svg viewBox="0 0 200 245" preserveAspectRatio="xMidYMid meet" class="fam-svg ${extraClass}" aria-label="Papá Noel">
        <!-- Botas negras -->
        <path d="M74,196 L74,228" stroke="#1E1E24" stroke-width="11" stroke-linecap="round"/>
        <path d="M126,196 L126,228" stroke="#1E1E24" stroke-width="11" stroke-linecap="round"/>
        <ellipse cx="70" cy="231" rx="15" ry="7" fill="#17171D"/>
        <ellipse cx="130" cy="231" rx="15" ry="7" fill="#17171D"/>
        <!-- Brazos saludando con guantes blancos -->
        <path d="M36,144 Q14,128 20,104" stroke="#C81E2B" stroke-width="13" fill="none" stroke-linecap="round"/>
        <path d="M164,144 Q186,128 180,104" stroke="#C81E2B" stroke-width="13" fill="none" stroke-linecap="round"/>
        <circle cx="20" cy="101" r="9" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="2"/>
        <circle cx="180" cy="101" r="9" fill="#FFFFFF" stroke="#E5E0D8" stroke-width="2"/>
        <!-- Cuerpo gordito rojo de Papá Noel -->
        <path d="M32,198 L38,88 C44,54 68,42 100,42 C132,42 156,54 162,88 L168,198 Q100,210 32,198 Z" fill="#D62828"/>
        <!-- Ribete blanco inferior del abrigo -->
        <path d="M30,192 Q100,204 170,192 L170,204 Q100,216 30,204 Z" fill="#FFFFFF"/>
        <!-- Cinturón negro con hebilla dorada -->
        <rect x="34" y="164" width="132" height="16" rx="4" fill="#17171D"/>
        <rect x="86" y="160" width="28" height="24" rx="5" fill="none" stroke="#F4C430" stroke-width="5"/>
        <!-- Gorro navideño con pompón blanco -->
        <path d="M42,68 C46,24 88,10 138,24 C158,30 172,46 174,62 C152,50 126,48 100,54 Z" fill="#D62828"/>
        <circle cx="176" cy="64" r="13" fill="#FFFFFF"/>
        <rect x="38" y="56" width="124" height="18" rx="9" fill="#FFFFFF"/>
        <!-- Cara rosadita y mejillas -->
        <rect x="52" y="74" width="96" height="44" rx="20" fill="#FFD3B6"/>
        <ellipse cx="64" cy="106" rx="9" ry="5.5" fill="#FF6B8B" opacity="0.65"/>
        <ellipse cx="136" cy="106" rx="9" ry="5.5" fill="#FF6B8B" opacity="0.65"/>
        <!-- Ojos alegres interactivos -->
        <g class="eye-group">
          <circle cx="78" cy="92" r="13.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="79" cy="92" r="6.5" fill="#17171D"/>
          <circle cx="81.5" cy="88.5" r="2.3" fill="#FFFFFF"/>
          <circle cx="122" cy="92" r="13.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="123" cy="92" r="6.5" fill="#17171D"/>
          <circle cx="125.5" cy="88.5" r="2.3" fill="#FFFFFF"/>
        </g>
        <!-- Nariz roja simpática -->
        <circle cx="100" cy="104" r="6.5" fill="#E63946"/>
        <!-- Gran barba blanca esponjosa -->
        <path d="M44,112 C38,144 58,168 100,168 C142,168 162,144 156,112 Q128,120 100,114 Q72,120 44,112 Z" fill="#FFFFFF"/>
        <!-- Bigote y sonrisa "Ho Ho Ho" -->
        <path d="M68,118 Q84,108 100,118 Q116,108 132,118 Q116,128 100,122 Q84,128 68,118 Z" fill="#F3EFEA"/>
        <path d="M88,126 C88,140 112,140 112,126 Z" fill="#9E2425"/>
      </svg>`;
  }
  return '';
}
