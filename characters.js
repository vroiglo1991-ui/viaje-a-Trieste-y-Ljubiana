// Motor de Monigotes Familiares estilo Headspace / Suntera (cuerpo entero, ojos interactivos y parpadeo)
const FAMILY_CAST = [
  {
    id: 'inma',
    name: 'Inma',
    role: 'Consejera oficial',
    cardBg: '#E6D4F8',
    fixedQuote: '«¡Abrigaos bien en Bled y disfrutad cada cafetería!»',
    spokenText: 'Hola papás, soy Inma. Abrigaos bien en el Lago Bled y disfrutad cada cafetería con calma.'
  },
  {
    id: 'jorge',
    name: 'Jorge',
    role: 'Barba azul y ruta',
    cardBg: '#FFE0A3',
    fixedQuote: '«¡Brindad a nuestra salud en Trieste y Venecia!»',
    spokenText: 'Hola, soy Jorge. Brindad a nuestra salud en Trieste y probad unas tapitas en Venecia.'
  },
  {
    id: 'victor',
    name: 'Víctor',
    role: 'Pelo rubio y guía',
    cardBg: '#FFF0A6',
    fixedQuote: '«Cero prisas: este viaje es para disfrutarlo al máximo.»',
    spokenText: 'Hola papás, soy Víctor. Cero prisas y cero agobios, este viaje es para disfrutarlo al máximo.'
  },
  {
    id: 'ana',
    name: 'Ana',
    role: 'Influencer VIP',
    cardBg: '#C6F6E2',
    fixedQuote: '«¡Mandad vídeos verticales para el Reel del viaje!»',
    spokenText: 'Hola, soy Ana. Acordaos de mandar vídeos en vertical desde el Gran Canal y el Lago Bled.'
  },
  {
    id: 'valeria',
    name: 'Valeria · 9 años',
    role: 'Bailarina exploradora',
    cardBg: '#FFD9EE',
    fixedQuote: '«¡Abuelos, haced fotos a los dragones de Liubliana!»',
    spokenText: 'Hola abuelos, soy Valeria. Haced muchas fotos a los dragones de Liubliana y al castillo del Lago Bled.'
  },
  {
    id: 'macarena',
    name: 'Macarena · 6 años',
    role: 'Granota del Levante',
    cardBg: '#D4E6FF',
    fixedQuote: '«¡Macho Levante en Italia y traedme un imán!»',
    spokenText: 'Hola abuelos, soy Macarena. Macho Levante hasta en Italia y traedme un imán chulo para la nevera.'
  }
];

let __famSvgUid = 0;
function getCharacterSVG(id, extraClass = '') {
  const uid = ++__famSvgUid;
  switch (id) {
    case 'rosa':
      return `
      <svg viewBox="0 0 200 240" class="fam-svg ${extraClass}" aria-label="Mamá Rosa">
        <!-- Piernas y zapatitos -->
        <path d="M74,195 L74,225" stroke="#1E1E24" stroke-width="10" stroke-linecap="round"/>
        <path d="M126,195 L126,225" stroke="#1E1E24" stroke-width="10" stroke-linecap="round"/>
        <ellipse cx="69" cy="228" rx="14" ry="7" fill="#E91E63"/>
        <ellipse cx="131" cy="228" rx="14" ry="7" fill="#E91E63"/>
        <!-- Brazos saludando -->
        <path d="M36,144 Q14,132 18,110" stroke="#F0B91E" stroke-width="12" fill="none" stroke-linecap="round"/>
        <path d="M164,144 Q186,132 182,110" stroke="#F0B91E" stroke-width="12" fill="none" stroke-linecap="round"/>
        <!-- Cuerpo monigote amarillo -->
        <path d="M34,198 L34,92 C34,62 54,48 72,53 C82,28 118,28 128,53 C146,48 166,62 166,92 L166,198 Q100,210 34,198 Z" fill="#FFD23F"/>
        <!-- Bolsito viajero rosa -->
        <path d="M52,148 L148,180" stroke="#E91E63" stroke-width="4" opacity="0.7"/>
        <rect x="130" y="166" width="26" height="22" rx="6" fill="#E91E63"/>
        <ellipse cx="64" cy="116" rx="11" ry="6.5" fill="#FF85A1" opacity="0.75"/>
        <ellipse cx="136" cy="116" rx="11" ry="6.5" fill="#FF85A1" opacity="0.75"/>
        <g class="eye-group">
          <circle cx="77" cy="92" r="17" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="78" cy="92" r="9.4" fill="#1E88E5"/>
          <circle class="pupil-track" cx="78" cy="92" r="4.4" fill="#102A43"/>
          <circle cx="82" cy="87" r="2.5" fill="#FFFFFF"/>
          <circle cx="123" cy="92" r="17" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="124" cy="92" r="9.4" fill="#1E88E5"/>
          <circle class="pupil-track" cx="124" cy="92" r="4.4" fill="#102A43"/>
          <circle cx="128" cy="87" r="2.5" fill="#FFFFFF"/>
        </g>
        <path d="M78,122 C78,146 122,146 122,122 Z" fill="#1E1E24"/>
        <rect x="92" y="122" width="7" height="7" rx="2" fill="#FFFFFF"/>
        <rect x="101" y="122" width="7" height="7" rx="2" fill="#FFFFFF"/>
      </svg>`;

    case 'javier':
      return `
      <svg viewBox="0 0 200 240" class="fam-svg ${extraClass}" aria-label="Papá Javier">
        <!-- Piernas y zapatos -->
        <path d="M74,195 L74,225" stroke="#1E1E24" stroke-width="10" stroke-linecap="round"/>
        <path d="M126,195 L126,225" stroke="#1E1E24" stroke-width="10" stroke-linecap="round"/>
        <ellipse cx="69" cy="228" rx="14" ry="7" fill="#2D2327"/>
        <ellipse cx="131" cy="228" rx="14" ry="7" fill="#2D2327"/>
        <!-- Brazos -->
        <path d="M38,146 Q16,138 20,116" stroke="#D84315" stroke-width="12" fill="none" stroke-linecap="round"/>
        <path d="M162,146 Q184,158 178,176" stroke="#D84315" stroke-width="12" fill="none" stroke-linecap="round"/>
        <!-- Cuerpo naranja -->
        <path d="M36,198 L44,82 C50,42 76,24 100,24 C124,24 150,42 156,82 L164,198 Q100,210 36,198 Z" fill="#F4511E"/>
        <!-- Cintita viajera -->
        <path d="M52,60 Q100,52 148,60" stroke="#FAF8F5" stroke-width="7" fill="none" stroke-linecap="round"/>
        <!-- Barba -->
        <path d="M46,114 C46,168 154,168 154,114 C138,120 122,114 100,114 C78,114 62,120 46,114 Z" fill="#2D2327"/>
        <path d="M84,132 Q100,146 116,132" stroke="#FFFFFF" stroke-width="4.8" fill="none" stroke-linecap="round"/>
        <!-- Gafas y ojos -->
        <g class="eye-group">
          <circle cx="76" cy="90" r="17" fill="#FFFFFF" stroke="#1E1E24" stroke-width="5.2"/>
          <circle cx="124" cy="90" r="17" fill="#FFFFFF" stroke="#1E1E24" stroke-width="5.2"/>
          <path d="M93,89 Q100,84 107,89" stroke="#1E1E24" stroke-width="5.2" fill="none"/>
          <circle class="pupil-track" cx="77" cy="90" r="6.8" fill="#1E1E24"/>
          <circle cx="80" cy="86" r="2.2" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="125" cy="90" r="6.8" fill="#1E1E24"/>
          <circle cx="128" cy="86" r="2.2" fill="#FFFFFF"/>
        </g>
      </svg>`;

    case 'inma':
      // INMA: PELO NEGRO, GAFAS Y CUERPO COMPLETO
      return `
      <svg viewBox="0 0 200 245" class="fam-svg ${extraClass}" aria-label="Inma: pelo negro y gafas">
        <!-- Piernas y zapatos -->
        <path d="M76,196 L76,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M124,196 L124,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="72" cy="231" rx="13" ry="6.5" fill="#7C3AED"/>
        <ellipse cx="128" cy="231" rx="13" ry="6.5" fill="#7C3AED"/>
        <!-- Brazos -->
        <path d="M40,148 Q18,142 22,120" stroke="#F3986B" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M160,148 Q182,142 178,120" stroke="#F3986B" stroke-width="11" fill="none" stroke-linecap="round"/>
        <!-- Melena negra trasera -->
        <path d="M26,178 L26,80 C26,30 58,14 100,14 C142,14 174,30 174,80 L174,178 Q100,188 26,178 Z" fill="#16161D"/>
        <!-- Cuerpo monigote melocotón + jersey morado -->
        <path d="M40,198 L42,92 C44,54 68,42 100,42 C132,42 156,54 158,92 L160,198 Q100,208 40,198 Z" fill="#FFB088"/>
        <path d="M41,152 Q100,162 159,152 L160,198 Q100,208 40,198 Z" fill="#8B5CF6"/>
        <!-- Flequillo negro con onda -->
        <path d="M38,80 C42,36 74,22 104,26 C136,30 158,46 162,80 C142,62 120,56 100,60 C76,64 54,66 38,80 Z" fill="#16161D"/>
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
      // JORGE: PELO DE PUNTA, BARBA AZUL Y CUERPO COMPLETO
      return `
      <svg viewBox="0 0 200 245" class="fam-svg ${extraClass}" aria-label="Jorge: pelo de punta y barba azul">
        <!-- Piernas y zapatillas -->
        <path d="M76,196 L76,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M124,196 L124,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="72" cy="231" rx="13" ry="6.5" fill="#1D63DC"/>
        <ellipse cx="128" cy="231" rx="13" ry="6.5" fill="#1D63DC"/>
        <!-- Brazos -->
        <path d="M38,150 Q16,140 22,118" stroke="#36B09D" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M162,150 Q184,140 178,118" stroke="#36B09D" stroke-width="11" fill="none" stroke-linecap="round"/>
        <!-- Pelo de punta arriba -->
        <polygon points="46,56 54,18 74,42 86,10 104,38 122,12 134,43 154,22 156,58" fill="#1D63DC"/>
        <!-- Cuerpo monigote -->
        <path d="M38,198 L44,86 C50,52 74,40 100,40 C126,40 150,52 156,86 L162,198 Q100,208 38,198 Z" fill="#45C4B0"/>
        <!-- Camiseta/pantalón abajo -->
        <path d="M39,166 Q100,174 161,166 L162,198 Q100,208 38,198 Z" fill="#1E3A8A"/>
        <!-- Puntas delanteras -->
        <path d="M48,54 L58,24 L76,46 L89,15 L105,44 L122,17 L134,46 L151,26 L152,56 Q100,44 48,54 Z" fill="#1E40AF"/>
        <!-- Barba azul vibrante -->
        <path d="M48,112 C48,166 152,166 152,112 C136,118 120,112 100,112 C80,112 64,118 48,112 Z" fill="#1D63DC"/>
        <path d="M82,130 C82,148 118,148 118,130 Z" fill="#FFFFFF"/>
        <!-- Ojos -->
        <g class="eye-group">
          <circle cx="77" cy="88" r="16.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="78" cy="88" r="7" fill="#1E1E24"/>
          <circle cx="81" cy="84" r="2.3" fill="#FFFFFF"/>
          <circle cx="123" cy="88" r="16.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="124" cy="88" r="7" fill="#1E1E24"/>
          <circle cx="127" cy="84" r="2.3" fill="#FFFFFF"/>
        </g>
      </svg>`;

    case 'victor':
      // VÍCTOR: MONIGOTE ROJO CON PELO RUBIO DE LADO, PECA ENCIMA DE LA BOCA Y CUERPO ENTERO
      return `
      <svg viewBox="0 0 200 245" class="fam-svg ${extraClass}" aria-label="Víctor: pelo rubio de lado, peca encima de la boca y cuerpo rojo">
        <!-- Piernas y zapatillas -->
        <path d="M76,196 L76,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M124,196 L124,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="72" cy="231" rx="14" ry="6.5" fill="#1E1E24"/>
        <ellipse cx="128" cy="231" rx="14" ry="6.5" fill="#1E1E24"/>
        <!-- Brazos saludando -->
        <path d="M38,148 Q16,134 22,110" stroke="#C92A37" stroke-width="11" fill="none" stroke-linecap="round"/>
        <path d="M162,148 Q184,134 178,110" stroke="#C92A37" stroke-width="11" fill="none" stroke-linecap="round"/>
        <!-- Cuerpo monigote ROJO VIVO -->
        <path d="M38,198 L42,88 C48,50 70,36 100,36 C130,36 152,50 158,88 L162,198 Q100,208 38,198 Z" fill="#E63946"/>
        <!-- Pantalón / franja inferior de cuerpo -->
        <path d="M39,166 Q100,174 161,166 L162,198 Q100,208 38,198 Z" fill="#2B2D42"/>
        <!-- PELO RUBIO DE LADO (tupé dorado muy visible y estiloso) -->
        <path d="M36,78 C34,32 72,10 128,14 C158,16 176,34 168,56 C144,48 118,54 88,62 C64,68 48,72 36,78 Z" fill="#F4C430" stroke="#D49B00" stroke-width="3"/>
        <path d="M50,42 C74,20 118,18 152,30" stroke="#FFF2A6" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M64,54 C92,40 124,38 154,44" stroke="#E0A800" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <!-- Ojos grandes -->
        <g class="eye-group">
          <circle cx="77" cy="96" r="16.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="78" cy="96" r="7.2" fill="#1E1E24"/>
          <circle cx="81" cy="92" r="2.4" fill="#FFFFFF"/>
          <circle cx="123" cy="96" r="16.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="124" cy="96" r="7.2" fill="#1E1E24"/>
          <circle cx="127" cy="92" r="2.4" fill="#FFFFFF"/>
        </g>
        <!-- LA PECA CARACTERÍSTICA ENCIMA DE LA BOCA -->
        <circle cx="114" cy="121" r="3.8" fill="#1E1E24"/>
        <!-- Sonrisa simpática -->
        <path d="M80,131 Q100,148 120,131" stroke="#1E1E24" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      </svg>`;

    case 'ana':
      // ANA: MONIGOTE VERDE INFLUENCER CON CUERPO ENTERO
      return `
      <svg viewBox="0 0 200 245" class="fam-svg ${extraClass}" aria-label="Ana: monigote verde influencer">
        <!-- Piernas y botines -->
        <path d="M76,196 L76,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <path d="M124,196 L124,228" stroke="#1E1E24" stroke-width="9.5" stroke-linecap="round"/>
        <ellipse cx="72" cy="231" rx="13" ry="6.5" fill="#1E1E24"/>
        <ellipse cx="128" cy="231" rx="13" ry="6.5" fill="#1E1E24"/>
        <!-- Brazo izquierdo -->
        <path d="M36,148 Q16,140 22,118" stroke="#0D9668" stroke-width="11" fill="none" stroke-linecap="round"/>
        <!-- Cuerpo VERDE ESMERALDA -->
        <path d="M36,198 L40,88 C44,50 68,36 100,36 C132,36 156,50 160,88 L164,198 Q100,208 36,198 Z" fill="#10B981"/>
        <!-- Falda / pantalón chic -->
        <path d="M38,166 Q100,174 162,166 L166,198 Q100,208 34,198 Z" fill="#065F46"/>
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
      // VALERIA: 9 AÑOS, ROSA, CON TUTÚ DE BAILARINA BIEN VISIBLE Y ZAPATILLAS DE BALLET
      return `
      <svg viewBox="0 0 200 245" class="fam-svg ${extraClass}" aria-label="Valeria: 9 años, monigote rosa con tutú de bailarina">
        <!-- Piernas y zapatillas de ballet rosas -->
        <path d="M80,192 L80,228" stroke="#F8BBD0" stroke-width="9" stroke-linecap="round"/>
        <path d="M120,192 L120,228" stroke="#F8BBD0" stroke-width="9" stroke-linecap="round"/>
        <!-- Cintas cruzadas de ballet -->
        <path d="M75,214 L85,220 M85,214 L75,220" stroke="#E91E63" stroke-width="2.5"/>
        <path d="M115,214 L125,220 M125,214 L115,220" stroke="#E91E63" stroke-width="2.5"/>
        <ellipse cx="76" cy="231" rx="12" ry="6" fill="#E91E63"/>
        <ellipse cx="124" cy="231" rx="12" ry="6" fill="#E91E63"/>
        <!-- Brazos de bailarina abiertos -->
        <path d="M44,136 Q18,120 24,96" stroke="#FF7AC6" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M156,136 Q182,120 176,96" stroke="#FF7AC6" stroke-width="10" fill="none" stroke-linecap="round"/>
        <!-- Dos moñitos rosas simpáticos -->
        <circle cx="56" cy="48" r="19" fill="#FF4DA6"/>
        <circle cx="144" cy="48" r="19" fill="#FF4DA6"/>
        <!-- Cuerpo rosa -->
        <path d="M44,174 L46,96 C50,60 72,46 100,46 C128,46 150,60 154,96 L156,174 Z" fill="#FF7AC6"/>
        <!-- Lacitos amarillos en los moños -->
        <circle cx="65" cy="54" r="6" fill="#FFE033"/>
        <circle cx="135" cy="54" r="6" fill="#FFE033"/>
        <!-- TUTÚ DE BAILARINA VAPOROSO Y MUY VISIBLE (varias capas con ondas) -->
        <path d="M22,188 Q36,160 54,164 L146,164 Q164,160 178,188 Q162,202 146,192 Q130,206 114,194 Q100,208 86,194 Q70,206 54,192 Q38,202 22,188 Z" fill="#FFB3DE" stroke="#E91E63" stroke-width="3"/>
        <path d="M34,180 Q50,164 62,166 L138,166 Q150,164 166,180 Q150,192 134,184 Q118,194 100,185 Q82,194 66,184 Q50,192 34,180 Z" fill="#FFFFFF" opacity="0.72"/>
        <!-- Cinturón del tutú con estrellita -->
        <rect x="48" y="159" width="104" height="10" rx="5" fill="#E91E63"/>
        <circle cx="100" cy="164" r="6" fill="#FFE033"/>
        <!-- Ojos grandes brillantes -->
        <g class="eye-group">
          <circle cx="79" cy="100" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="80" cy="100" r="7.5" fill="#1E1E24"/>
          <circle cx="83" cy="95" r="2.8" fill="#FFFFFF"/>
          <circle cx="121" cy="100" r="16" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="122" cy="100" r="7.5" fill="#1E1E24"/>
          <circle cx="125" cy="95" r="2.8" fill="#FFFFFF"/>
        </g>
        <ellipse cx="62" cy="120" rx="9" ry="5.5" fill="#FF2E93" opacity="0.45"/>
        <ellipse cx="138" cy="120" rx="9" ry="5.5" fill="#FF2E93" opacity="0.45"/>
        <path d="M80,127 C80,148 120,148 120,127 Z" fill="#1E1E24"/>
        <path d="M90,143 Q100,136 110,143" fill="#FF8FAB"/>
      </svg>`;

    case 'macarena':
      // MACARENA: 6 AÑOS, DEL LEVANTE UD (ROJO Y AZUL) CON CUERPO ENTERO Y PANTALÓN AZUL
      return `
      <svg viewBox="0 0 200 245" class="fam-svg ${extraClass}" aria-label="Macarena: 6 años, camiseta azulgrana del Levante UD">
        <defs>
          <clipPath id="macaBodyClip${uid}">
            <path d="M46,184 L50,108 C54,72 74,58 100,58 C126,58 146,72 150,108 L154,184 Z"/>
          </clipPath>
        </defs>
        <!-- Piernas y botas de fútbol granotas -->
        <path d="M80,196 L80,228" stroke="#1E1E24" stroke-width="9" stroke-linecap="round"/>
        <path d="M120,196 L120,228" stroke="#1E1E24" stroke-width="9" stroke-linecap="round"/>
        <ellipse cx="76" cy="231" rx="12" ry="6" fill="#D91E2A"/>
        <ellipse cx="124" cy="231" rx="12" ry="6" fill="#004B9B"/>
        <!-- Brazos animando -->
        <path d="M48,144 Q24,132 28,108" stroke="#004B9B" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M152,144 Q176,132 172,108" stroke="#D91E2A" stroke-width="10" fill="none" stroke-linecap="round"/>
        <!-- Cuerpo pequeñito con FRANJAS ROJAS Y AZULES DEL LEVANTE UD -->
        <g clip-path="url(#macaBodyClip${uid})">
          <rect x="40" y="54" width="30" height="135" fill="#004B9B"/>
          <rect x="70" y="54" width="30" height="135" fill="#D91E2A"/>
          <rect x="100" y="54" width="30" height="135" fill="#004B9B"/>
          <rect x="130" y="54" width="30" height="135" fill="#D91E2A"/>
        </g>
        <!-- Pantalón corto azul del Levante -->
        <path d="M48,176 L152,176 L154,202 Q126,208 104,198 L96,198 Q74,208 46,202 Z" fill="#003B7A"/>
        <!-- Escudito dorado -->
        <circle cx="122" cy="158" r="7" fill="#FFE033" stroke="#003B7A" stroke-width="2"/>
        <!-- Cinta granota dorada -->
        <path d="M54,86 Q100,74 146,86" stroke="#FFE033" stroke-width="6.5" fill="none" stroke-linecap="round"/>
        <!-- Ojazos enormes -->
        <g class="eye-group">
          <circle cx="80" cy="110" r="15.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="81" cy="110" r="7.4" fill="#1E1E24"/>
          <circle cx="84" cy="105" r="2.6" fill="#FFFFFF"/>
          <circle cx="120" cy="110" r="15.5" fill="#FFFFFF"/>
          <circle class="pupil-track" cx="121" cy="110" r="7.4" fill="#1E1E24"/>
          <circle cx="124" cy="105" r="2.6" fill="#FFFFFF"/>
        </g>
        <!-- Sonrisa súper tierna con dientecito -->
        <path d="M80,135 C80,157 120,157 120,135 Z" fill="#1E1E24"/>
        <rect x="94.5" y="135" width="11" height="8.5" rx="2.5" fill="#FFFFFF"/>
      </svg>`;
  }
  return '';
}
