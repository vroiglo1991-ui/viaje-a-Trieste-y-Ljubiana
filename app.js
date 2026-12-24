document.addEventListener('DOMContentLoaded', () => {
  const STAMPS_KEY = 'viaje_regalo_stamps_v3';
  const FAV_FOOD_KEY = 'viaje_regalo_fav_food_v1';

  let stampedIds = new Set(JSON.parse(localStorage.getItem(STAMPS_KEY) || '[]'));
  let favFoodNames = new Set(JSON.parse(localStorage.getItem(FAV_FOOD_KEY) || '[]'));

  let currentDestFilter = 'all';
  let currentFoodFilter = 'all';
  let currentMapProvider = 'google';
  let currentPlace = TRIP_DATA.places[0];
  let currentLang = 'it';
  let currentPhraseCat = 'Todas';
  let selectedCoffee = TRIP_DATA.coffeeGuide[1];
  let dialogueIdx = 0;
  let cameoIdx = 0;
  let footerQuoteIdx = 0;

  function showToast(msg) {
    const el = document.getElementById('toastEl');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2900);
  }

  function copyText(text) {
    navigator.clipboard?.writeText(text).catch(() => {});
    SoundFX.copy();
    showToast(`Copiado: ${text}`);
  }

  // --- SÍNTESIS DE VOZ ---
  function speak(text, lang = 'es-ES', btnEl = null) {
    SoundFX.click();
    if (!('speechSynthesis' in window)) {
      showToast('Este navegador no soporta voz automática');
      return;
    }
    window.speechSynthesis.cancel();
    document.querySelectorAll('.speaking').forEach(b => b.classList.remove('speaking'));
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = lang.startsWith('es') ? 0.98 : 0.88;
    if (btnEl) {
      btnEl.classList.add('speaking');
      utter.onend = () => btnEl.classList.remove('speaking');
      utter.onerror = () => btnEl.classList.remove('speaking');
    }
    window.speechSynthesis.speak(utter);
  }

  // --- SONIDO ---
  const soundBtn = document.getElementById('soundToggleBtn');
  function syncSoundBtn() {
    soundBtn.textContent = SoundFX.isEnabled() ? '🔊' : '🔇';
  }
  syncSoundBtn();
  soundBtn.addEventListener('click', () => {
    SoundFX.toggle();
    syncSoundBtn();
  });

  // =========================================================
  // INYECTAR TODOS LOS MONIGOTES FAMILIARES EN LA INTERFAZ
  // =========================================================
  function mountStaticCharacterSlots() {
    const slots = {
      parallaxInmaSlot: 'inma',
      parallaxJorgeSlot: 'jorge',
      parallaxValeriaSlot: 'valeria',
      parallaxMacarenaSlot: 'macarena',
      parallaxRosaSlot: 'rosa',
      parallaxAnaSlot: 'ana',
      parallaxVictorSlot: 'victor',
      routeVictorSlot: 'victor',
      routeJorgeSlot: 'jorge',
      foodRosaSlot: 'rosa',
      foodInmaSlot: 'inma',
      chipDadIcon: 'javier',
      chipMomIcon: 'rosa'
    };
    Object.entries(slots).forEach(([slotId, charId]) => {
      const el = document.getElementById(slotId);
      if (el) el.innerHTML = getCharacterSVG(charId);
    });

    // Grid de los 6 familiares en portada
    const castGrid = document.getElementById('familyCastGrid');
    const quoteIndices = {};
    castGrid.innerHTML = FAMILY_CAST.map(member => `
      <article class="family-member-card" style="background:${member.cardBg};" data-member-id="${member.id}">
        <div>
          <div class="fam-name-tag">${member.name}</div>
          <div class="fam-role-tag">${member.role}</div>
        </div>
        ${getCharacterSVG(member.id)}
      </article>
    `).join('');

    castGrid.querySelectorAll('.family-member-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.memberId;
        const member = FAMILY_CAST.find(m => m.id === id);
        if (!member) return;
        quoteIndices[id] = (quoteIndices[id] || 0);
        const line = member.quotes[quoteIndices[id] % member.quotes.length];
        quoteIndices[id]++;
        card.classList.remove('bounce');
        void card.offsetWidth;
        card.classList.add('bounce');
        document.getElementById('familyActiveSpeech').innerHTML = `<strong>${line}</strong>`;
        triggerParentsLogoTalk(line);
        showToast(line);
      });
    });

    // Coro completo de los 8 monigotes en el Footer Divertido
    const allEight = [
      { id: 'rosa', label: 'Rosa', say: '💙 Rosa: "¡Con mi lista de reseñas vamos a comer de lujo!"' },
      { id: 'javier', label: 'Javier', say: '👓 Javier: "¡Asientos 23E y 23F listos para despegar!"' },
      { id: 'inma', label: 'Inma', say: '💜 Inma: "¡Abrigaos mucho y disfrutad cada paseo!"' },
      { id: 'jorge', label: 'Jorge', say: '💙 Jorge: "¡Un brindis en Italia y otro en Eslovenia por nosotros!"' },
      { id: 'victor', label: 'Víctor', say: '🔴 Víctor: "¡Os lo merecéis todo, disfrutad a lo grande!"' },
      { id: 'ana', label: 'Ana', say: '💚 Ana: "¡Mandad vídeos verticales para el Reel familiar! ✨"' },
      { id: 'valeria', label: 'Valeria', say: '🌸 Valeria: "¡Hacedos una foto con los dragones!"' },
      { id: 'macarena', label: 'Macarena', say: '🔴🔵 Macarena: "¡Macho Levante y traedme un imán!"' }
    ];
    const chorus = document.getElementById('footerChorusLine');
    chorus.innerHTML = allEight.map(c => `
      <div class="chorus-member" data-chorus-say="${c.say.replace(/"/g, '&quot;')}">
        <span>${c.label}</span>
        ${getCharacterSVG(c.id)}
      </div>
    `).join('');

    chorus.querySelectorAll('.chorus-member').forEach(el => {
      el.addEventListener('click', () => {
        SoundFX.open();
        showToast(el.dataset.chorusSay);
        triggerParentsLogoTalk(el.dataset.chorusSay);
      });
    });
  }

  // --- CAMEO FLOTANTE INTERACTIVO EN LA ESQUINA ---
  const cameoSequence = [
    { id: 'macarena', bg: '#FFE066', text: '🔴🔵 Macarena (6): "¡Abuelos, Macho Levante hasta en Venecia!"' },
    { id: 'ana', bg: '#FFD6EE', text: '💚 Ana: "¡Acordaos de grabar vídeos verticales para el Reel! ✨"' },
    { id: 'victor', bg: '#FAF8F5', text: '🔴 Víctor: "¡Tocadme para que salude el siguiente de la familia!"' },
    { id: 'valeria', bg: '#E2F8EE', text: '🌸 Valeria (9): "¡Quiero ver foto de los dragones de Liubliana!"' },
    { id: 'jorge', bg: '#FFE066', text: '💙 Jorge: "¡En Venecia pediros unos cicchetti a mi salud!"' },
    { id: 'inma', bg: '#EADCF8', text: '💜 Inma: "¡En la pestaña Comer tenéis las mejores reseñas!"' }
  ];

  function updateFloatingCameo(stepForward = false) {
    if (stepForward) cameoIdx = (cameoIdx + 1) % cameoSequence.length;
    const cur = cameoSequence[cameoIdx];
    const avBtn = document.getElementById('cameoAvatarBtn');
    const bub = document.getElementById('cameoBubble');
    avBtn.style.background = cur.bg;
    avBtn.innerHTML = getCharacterSVG(cur.id);
    bub.textContent = cur.text;
  }

  document.getElementById('cameoAvatarBtn').addEventListener('click', () => {
    SoundFX.open();
    updateFloatingCameo(true);
  });
  document.getElementById('cameoBubble').addEventListener('click', () => {
    SoundFX.open();
    updateFloatingCameo(true);
  });
  document.getElementById('closeCameoBtn').addEventListener('click', () => {
    SoundFX.click();
    document.getElementById('floatingCameo').classList.add('hidden');
  });

  // --- FOOTER DIVERTIDO CON FRASES GIGANTES ---
  const giantFunnyQuotes = [
    '“PROHIBIDO MIRAR EL RELOJ, PROHIBIDO PASAR FRÍO… ¡Y OBLIGATORIO TRAER IMÁN PARA LA NEVERA Y MANDAR FOTOS AL WHATSAPP!”',
    '“DISFRUTAD COMO ENANOS, QUE A LA VUELTA OS EXAMINAMOS DE ITALIANO, DE ESLOVENO Y DE RESEÑAS DE 5 ESTRELLAS.”',
    '“CUATRO DÍAS, DOS PAÍSES, UN LAGO NEVADO Y GÓNDOLAS EN VENECIA: ¡OS LO HABÉIS GANADO CON CRECES, PAPÁS!”',
    '“SI OS PERDÉIS EN VENECIA, SEGUID EL OLOR A PASTELERÍA DE 4,8 ESTRELLAS… ¡MAMÁ ROSA NUNCA FALLA!”',
    '“DE VALENCIA AL ADRIÁTICO CON AMOR DE INMA, JORGE, VÍCTOR, ANA, VALERIA Y MACARENA. ¡OS QUEREMOS!”'
  ];

  document.getElementById('nextFooterQuoteBtn').addEventListener('click', () => {
    SoundFX.stamp();
    footerQuoteIdx = (footerQuoteIdx + 1) % giantFunnyQuotes.length;
    document.getElementById('footerGiantQuote').textContent = giantFunnyQuotes[footerQuoteIdx];
  });

  // =========================================================
  // LOGO INTERACTIVO DE MAMÁ ROSA Y PAPÁ JAVIER
  // =========================================================
  const parentsDialogues = [
    '💙 Rosa: "¿Has visto las reseñas de Kavarna Park?" · 👓 Javier: "¡Esa tarta cae sí o sí!"',
    '🔴 Víctor: "¡Disfrutad del regalazo, papás!" · 💚 Ana: "¡Y mandad vídeos para el Reel!"',
    '🌸 Valeria: "¡Foto con los dragones!" · 🔴🔵 Macarena: "¡Y viva el Levante!"',
    '💜 Inma: "¡Abrigaos bien en Bled!" · 💙 Jorge: "¡Y brindad a nuestra salud!"',
    '👓 Javier: "Asientos 23E y 23F juntitos." · 💙 Rosa: "¡Y con dos maletas de mano cada uno!"',
    '💙 Rosa: "Pasticceria Tonolo en Venecia tiene un 4,8★." · 👓 Javier: "¡Directa a favoritos!"'
  ];

  const logoBtn = document.getElementById('parentsLogoBtn');
  const logoBubble = document.getElementById('logoSpeechBubble');
  const logoSpeechText = document.getElementById('logoSpeechText');

  function triggerParentsLogoTalk(customText = null) {
    SoundFX.open();
    logoBtn.classList.remove('pop');
    void logoBtn.offsetWidth;
    logoBtn.classList.add('pop');

    const line = customText || parentsDialogues[dialogueIdx % parentsDialogues.length];
    if (!customText) dialogueIdx++;
    logoSpeechText.textContent = line;
    logoBubble.classList.add('visible');
    clearTimeout(logoBubble._t);
    logoBubble._t = setTimeout(() => logoBubble.classList.remove('visible'), 4600);
  }

  logoBtn.addEventListener('click', () => triggerParentsLogoTalk());
  document.getElementById('headerTalkBtn').addEventListener('click', () => triggerParentsLogoTalk());

  // Seguimiento suave de ojos en TODOS los monigotes (los 8 familiares)
  function moveAllEyes(normX, normY) {
    const dx = Math.max(-4.5, Math.min(4.5, normX * 4.5));
    const dy = Math.max(-3.5, Math.min(3.5, normY * 3.5));
    document.querySelectorAll('.pupil-track').forEach(p => {
      p.style.transform = `translate(${dx}px, ${dy}px)`;
    });
  }

  window.addEventListener('mousemove', (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    moveAllEyes(nx, ny);
  });

  setInterval(() => {
    document.querySelectorAll('.eye-group').forEach(g => {
      g.classList.add('blink');
      setTimeout(() => g.classList.remove('blink'), 240);
    });
  }, 4000);

  // Clic en las tarjetas grandes de Mamá y Papá
  const momCard = document.getElementById('momCard');
  const dadCard = document.getElementById('dadCard');
  const momClickLines = [
    '💙 Rosa: "¡Con más de 4.000 reseñas buenas nunca se falla!"',
    '💙 Rosa: "¡Qué ilusión este regalo de toda la familia!"',
    '💙 Rosa: "¡En Venecia nos damos un homenaje en Tonolo (4,8★)!"'
  ];
  const dadClickLines = [
    '👓 Javier: "¡Billetes, horarios y conexiones bajo control!"',
    '👓 Javier: "¡En Trieste me pido un Nero frente al mar!"',
    '👓 Javier: "¡Menudo equipazo familiar nos manda de viaje!"'
  ];
  let momClickIdx = 0;
  let dadClickIdx = 0;

  momCard.addEventListener('click', () => {
    SoundFX.open();
    momCard.classList.remove('bounce');
    void momCard.offsetWidth;
    momCard.classList.add('bounce');
    const msg = momClickLines[momClickIdx++ % momClickLines.length];
    document.getElementById('momMoodText').textContent = msg.replace('💙 Rosa: ', '');
    showToast(msg);
  });

  dadCard.addEventListener('click', () => {
    SoundFX.open();
    dadCard.classList.remove('bounce');
    void dadCard.offsetWidth;
    dadCard.classList.add('bounce');
    const msg = dadClickLines[dadClickIdx++ % dadClickLines.length];
    document.getElementById('dadMoodText').textContent = msg.replace('👓 Javier: ', '');
    showToast(msg);
  });

  document.getElementById('askDadFlightsBtn').addEventListener('click', (e) => {
    const speech = 'Resumen de Javier: Volamos el lunes once de enero de Valencia a Trieste a las nueve y veinte, asientos veintitrés E y veintitrés F, código I V L dos G L. Y volvemos el jueves catorce desde Venecia Treviso a las nueve y cuarto de la noche, código T Z M tres G I. Llevamos prioridad y dos piezas de mano cada uno.';
    triggerParentsLogoTalk('👓 Javier: "Ida IVL2GL (11 ene 09:20) · Vuelta TZM3GI (14 ene 21:15) · Asientos 23E y 23F"');
    speak(speech, 'es-ES', e.currentTarget);
  });

  document.getElementById('askMomHotelsBtn').addEventListener('click', (e) => {
    const speech = 'Trucos de Rosa para los hoteles: En Trieste dormimos en Forum Bijoux Rooms; para abrir la puerta principal hay que pulsar el botón del portero exterior, hay siete escalones antes del ascensor y en recepción solo aceptan tarjeta. En Liubliana dormimos dos noches en el Occidental de Barceló, un cuatro estrellas con un nueve en reseñas; recordad llevar la misma tarjeta física de la reserva.';
    triggerParentsLogoTalk('💙 Rosa: "Trieste: botón exterior + 7 escalones + tarjeta. Liubliana: Barceló 4★ + misma tarjeta física."');
    speak(speech, 'es-ES', e.currentTarget);
  });

  // Selector de planes Suntera
  const moodData = {
    ganas: {
      mom: 'Lista para embarcar el 11 de enero con nuestras 2 maletas de mano.',
      dad: 'Asientos juntos 23E y 23F confirmados. ¡Rumbo a Trieste!',
      msg: 'Día 1 Trieste · Día 2 Liubliana · Día 3 Lago Bled · Día 4 Venecia.'
    },
    resenas: {
      mom: '¡Ojos azules en modo radar de sitios de más de 4,5 estrellas!',
      dad: 'Si Rosa e Inma aprueban las reseñas, ¡el éxito está garantizado!',
      msg: 'Tenéis 17 bares, cafés y restaurantes con miles de reseñas en la pestaña "Comer ★".'
    },
    cafe: {
      mom: 'Un "Capo in B" calentito y un strudel en el Caffè San Marco (4.6★).',
      dad: 'Y un "Nero" mirando al mar Adriático en Piazza Unità d’Italia.',
      msg: 'Abajo podéis probar el traductor secreto del café de Trieste.'
    },
    bled: {
      mom: '¡Qué ganas de ver la isla del Lago Bled y probar la tarta Kremšnita original!',
      dad: 'Con abrigo, gorro y guantes, viendo los Alpes nevados desde la orilla.',
      msg: 'El Día 3 está dedicado entero a la postal alpina del Lago Bled.'
    },
    venecia: {
      mom: 'Paseo en Vaporetto por el Gran Canal y pastelitos en Tonolo (4.8★).',
      dad: 'Maletas guardadas en Piazzale Roma y tapitas "cicchetti" recomendadas por Jorge y Víctor.',
      msg: 'El Día 4 cerráis el viaje en Venecia antes del bus directo a Treviso (TSF).'
    },
    tranquilos: {
      mom: 'Hoteles céntricos, paseos llanos y traductor con voz en el bolsillo.',
      dad: 'Todo explicado paso a paso sin prisas. ¡Solo queda disfrutar!',
      msg: 'Cualquier duda durante el viaje podéis preguntarla al asistente IA.'
    }
  };

  document.querySelectorAll('#moodPills .s-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      SoundFX.click();
      document.querySelectorAll('#moodPills .s-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const d = moodData[pill.dataset.mood];
      if (d) {
        document.getElementById('momMoodText').textContent = d.mom;
        document.getElementById('dadMoodText').textContent = d.dad;
        document.getElementById('moodReactionMsg').textContent = d.msg;
      }
    });
  });

  // --- MOTOR PARALLAX ---
  function updateParallax() {
    const vh = window.innerHeight;
    document.querySelectorAll('[data-parallax-band]').forEach(band => {
      const rect = band.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const centerOffset = (rect.top + rect.height / 2) - vh / 2;
      band.querySelectorAll('[data-speed]').forEach(el => {
        const speed = parseFloat(el.dataset.speed || '0.1');
        const y = centerOffset * speed;
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });
    });
  }
  window.addEventListener('scroll', () => requestAnimationFrame(updateParallax), { passive: true });

  // --- NAVEGACIÓN INFERIOR (AL CAMBIAR DE PESTAÑA ROTA EL CAMEO FAMILIAR) ---
  function switchTab(tabId) {
    SoundFX.page();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    document.querySelectorAll('.hs-nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabId}`));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateFloatingCameo(true);
    setTimeout(updateParallax, 60);
  }

  document.querySelectorAll('.hs-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => switchTab(el.dataset.goto));
  });

  // --- LOS 4 DÍAS ---
  function renderDaysOverview() {
    const wrap = document.getElementById('daysOverviewContainer');
    wrap.innerHTML = TRIP_DATA.daysOverview.map((d, idx) => `
      <article class="hs-day-poster poster-c${idx % 4}">
        <div>
          <span class="poster-day-tag">${d.dayNum}</span>
          <h3>${d.place}</h3>
          <p>${d.summary}</p>
        </div>
      </article>
    `).join('');
  }

  // --- ZONAS TURÍSTICAS CON COMENTARIOS DE LOS 6 MONIGOTES FAMILIARES ---
  const zoneFamilyComments = [
    { charId: 'ana', text: '💚 Tip Influencer de Ana: "Foto al atardecer desde el Molo Audace mirando a los palacios."' },
    { charId: 'inma', text: '💜 Nota de Inma: "Tenéis el hotel a 3 minutos andando en llano de este canal."' },
    { charId: 'victor', text: '🔴 Nota de Víctor: "Todo peatonal, cero coches y ambientazo junto al río."' },
    { charId: 'valeria', text: '🌸 Petición de Valeria: "¡Mandadme selfie con uno de los cuatro dragones verdes!"' },
    { charId: 'jorge', text: '💙 Nota de Jorge: "Subid a la barca Pletna y probad la tarta en Kavarna Park."' },
    { charId: 'macarena', text: '🔴🔵 Petición de Macarena: "¡Subid en el barco Vaporetto nº 1 por todo el Gran Canal!"' }
  ];

  const modal = document.getElementById('articleModal');
  let activeModalArticle = null;

  function openArticleModal(art) {
    SoundFX.open();
    activeModalArticle = art;
    document.getElementById('modalRibbon').textContent = `${art.ribbon.toUpperCase()} · ${art.city}`;
    document.getElementById('modalImg').src = art.image;
    document.getElementById('modalImg').alt = art.title;
    document.getElementById('modalTitle').textContent = art.title;
    document.getElementById('modalWalk').textContent = `🚶 ${art.walkTime}`;
    document.getElementById('modalBest').textContent = `✨ ${art.bestMoment}`;
    document.getElementById('modalDesc').textContent = art.audioguide;
    document.getElementById('modalTip').innerHTML = `<strong>💡 Consejo práctico:</strong> ${art.tips}`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeArticleModal() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('closeModalBtn').addEventListener('click', () => {
    SoundFX.click();
    closeArticleModal();
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeArticleModal();
  });
  document.getElementById('modalSpeakBtn').addEventListener('click', (e) => {
    if (activeModalArticle) speak(activeModalArticle.audioguide, 'es-ES', e.currentTarget);
  });
  document.getElementById('modalMapBtn').addEventListener('click', () => {
    if (activeModalArticle) {
      const found = TRIP_DATA.places.find(p => p.id === activeModalArticle.mapPlaceId);
      if (found) {
        currentPlace = found;
        renderMapPlaces();
        updateMapFrame();
      }
    }
    closeArticleModal();
    switchTab('mapas');
  });

  function renderDestFilters() {
    const filters = [
      { id: 'all', label: 'Todos' },
      { id: 'trieste', label: 'Día 1 · Trieste' },
      { id: 'liubliana', label: 'Día 2 · Liubliana' },
      { id: 'bled', label: 'Día 3 · Lago Bled' },
      { id: 'venecia', label: 'Día 4 · Venecia' }
    ];
    const bar = document.getElementById('destFilterBar');
    bar.innerHTML = filters.map(f =>
      `<button class="hs-filter-pill ${f.id === currentDestFilter ? 'active' : ''}" data-df="${f.id}">${f.label}</button>`
    ).join('');
    bar.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        SoundFX.click();
        currentDestFilter = b.dataset.df;
        renderDestFilters();
        renderArticles();
      });
    });
  }

  function renderArticles() {
    const grid = document.getElementById('articlesGrid');
    grid.innerHTML = '';
    const list = currentDestFilter === 'all'
      ? TRIP_DATA.articles
      : TRIP_DATA.articles.filter(a => a.dayKey === currentDestFilter);

    list.forEach((art) => {
      const origIdx = TRIP_DATA.articles.indexOf(art);
      const fc = zoneFamilyComments[origIdx % zoneFamilyComments.length];
      const card = document.createElement('article');
      card.className = 'hs-zone-card';
      card.innerHTML = `
        <div class="hs-zone-photo">
          <img src="${art.image}" alt="${art.title}" loading="lazy" />
          <span class="hs-zone-badge">${art.ribbon.toUpperCase()}</span>
          <span class="hs-zone-sticker">${art.sticker}</span>
        </div>
        <div class="hs-zone-body">
          <div>
            <span class="hs-eyebrow-accent">${art.city}</span>
            <h3>${art.title}</h3>
            <p class="hs-text-muted" style="font-size:0.94rem;">${art.desc}</p>
            <div class="family-inline-comment" data-inline-say="${fc.text.replace(/"/g, '&quot;')}">
              <div class="mini-fam-bubble">${getCharacterSVG(fc.charId)}</div>
              <span>${fc.text}</span>
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button class="hs-action-btn bg-yellow-btn btn-audio">🎧 Crónica 20s</button>
            <button class="hs-action-btn bg-soft-btn btn-more">Ampliar y mapa →</button>
          </div>
        </div>
      `;
      card.querySelector('.hs-zone-photo').addEventListener('click', () => openArticleModal(art));
      card.querySelector('h3').addEventListener('click', () => openArticleModal(art));
      card.querySelector('.btn-more').addEventListener('click', () => openArticleModal(art));
      card.querySelector('.family-inline-comment').addEventListener('click', (e) => {
        e.stopPropagation();
        const txt = e.currentTarget.dataset.inlineSay;
        triggerParentsLogoTalk(txt);
        showToast(txt);
      });
      card.querySelector('.btn-audio').addEventListener('click', (e) => {
        e.stopPropagation();
        speak(art.audioguide, 'es-ES', e.currentTarget);
      });
      grid.appendChild(card);
    });
  }

  // --- COMER ★ ---
  function renderFoodSection() {
    document.getElementById('favFoodCount').textContent = favFoodNames.size;
    const momFoodMsg = document.getElementById('momFoodReaction');
    if (favFoodNames.size === 0) {
      momFoodMsg.innerHTML = 'Pulsad <strong>"⭐ Ver reseñas y fotos"</strong> para abrir Google Maps o guardad vuestros preferidos con <strong>♥</strong>.';
    } else {
      momFoodMsg.innerHTML = `<strong>💙 ¡Rosa e Inma ya llevan ${favFoodNames.size} ${favFoodNames.size === 1 ? 'sitio fichado' : 'sitios fichados'}!</strong> Podéis filtrarlos en "♥ Favoritos".`;
    }

    const filters = [
      { id: 'all', label: `Todos (${TRIP_DATA.gastronomy.length})` },
      { id: 'trieste', label: 'Día 1 · Trieste' },
      { id: 'liubliana', label: 'Día 2 · Liubliana' },
      { id: 'bled', label: 'Día 3 · Lago Bled' },
      { id: 'venecia', label: 'Día 4 · Venecia' },
      { id: 'favs', label: `♥ Favoritos (${favFoodNames.size})` }
    ];

    const bar = document.getElementById('foodFilterBar');
    bar.innerHTML = filters.map(f =>
      `<button class="hs-filter-pill ${f.id === currentFoodFilter ? 'active' : ''}" data-ff="${f.id}">${f.label}</button>`
    ).join('');
    bar.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        SoundFX.click();
        currentFoodFilter = b.dataset.ff;
        renderFoodSection();
      });
    });

    let list = TRIP_DATA.gastronomy;
    if (currentFoodFilter === 'favs') {
      list = list.filter(item => favFoodNames.has(item.name));
    } else if (currentFoodFilter !== 'all') {
      list = list.filter(item => item.city === currentFoodFilter);
    }

    const container = document.getElementById('foodContainer');
    if (list.length === 0) {
      container.innerHTML = `<div class="hs-notice">Todavía no habéis marcado ningún sitio con ♥. Pulsad el corazón en los cafés o restaurantes que más le gusten a Mamá.</div>`;
      return;
    }

    const foodApprovers = ['inma', 'jorge', 'victor', 'ana', 'valeria', 'macarena'];
    container.innerHTML = list.map((item, idx) => {
      const isFav = favFoodNames.has(item.name);
      const approverId = foodApprovers[idx % foodApprovers.length];
      return `
        <article class="hs-food-card ${isFav ? 'is-fav' : ''}">
          <div>
            <div class="hs-food-top">
              <div>
                <span class="hs-eyebrow-accent">${item.dayLabel.toUpperCase()} · ${item.type}</span>
                <h3 style="font-family:var(--font-display); font-size:1.35rem; margin:2px 0 8px;">${item.name}</h3>
              </div>
              <button class="hs-heart-btn ${isFav ? 'active' : ''}" data-fav-name="${item.name}" title="Guardar en favoritos">
                ${isFav ? '♥' : '♡'}
              </button>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; align-items:center;">
              <span class="hs-rating-pill">${item.rating} · ${item.reviewsCount}</span>
              <span class="hs-dist-pill">📍 ${item.distance}</span>
              ${isFav ? `<span class="couple-mini-seal"><span class="chip-mini-holder" style="width:22px;height:22px;">${getCharacterSVG('rosa')}</span> Elegido por Mamá</span>` : ''}
            </div>

            <p style="margin:0; font-size:0.93rem;">${item.whyMomLovesIt}</p>

            <div class="hs-tip-callout" style="display:flex; align-items:center; gap:10px;">
              <span class="chip-mini-holder" style="width:32px;height:32px;background:#FFF;flex-shrink:0;">${getCharacterSVG(approverId)}</span>
              <div><strong>🍽️ Qué pedir aquí:</strong> ${item.mustOrder}</div>
            </div>
          </div>

          <a href="${item.reviewsUrl}" target="_blank" rel="noopener" class="hs-action-btn bg-flame-btn">
            ⭐ Ver reseñas y fotos en Google Maps ↗
          </a>
        </article>
      `;
    }).join('');

    container.querySelectorAll('[data-fav-name]').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.favName;
        if (favFoodNames.has(name)) {
          favFoodNames.delete(name);
          SoundFX.click();
        } else {
          favFoodNames.add(name);
          SoundFX.copy();
          triggerParentsLogoTalk(`💙 Rosa: "¡Apuntado ${name}! Tiene unas reseñas buenísimas."`);
        }
        localStorage.setItem(FAV_FOOD_KEY, JSON.stringify([...favFoodNames]));
        renderFoodSection();
      });
    });
  }

  // --- DECODIFICADOR CAFÉ ---
  function renderCoffeeDecoder() {
    const wrap = document.getElementById('coffeeButtons');
    wrap.innerHTML = '';
    TRIP_DATA.coffeeGuide.forEach(item => {
      const btn = document.createElement('button');
      btn.className = `coffee-hs-btn ${item.say === selectedCoffee.say ? 'active' : ''}`;
      btn.textContent = `☕ ${item.want}`;
      btn.addEventListener('click', () => {
        SoundFX.click();
        selectedCoffee = item;
        document.getElementById('coffeeSay').textContent = `"${item.say}"`;
        document.getElementById('coffeePhon').textContent = `Se pronuncia: ${item.phon}`;
        document.getElementById('coffeeNote').textContent = item.note;
        renderCoffeeDecoder();
      });
      wrap.appendChild(btn);
    });
  }
  document.getElementById('speakCoffeeBtn').addEventListener('click', (e) => {
    speak(selectedCoffee.say, 'it-IT', e.currentTarget);
  });

  // --- RUTA 4 DÍAS (SIN CHECKLIST, CON ÁNIMOS DE CADA MIEMBRO DE LA FAMILIA) ---
  const stageCheerers = [
    { id: 'victor', msg: '🔴 Víctor aplaude esta etapa' },
    { id: 'inma', msg: '💜 Inma celebra con vosotros' },
    { id: 'valeria', msg: '🌸 Valeria quiere foto aquí' },
    { id: 'jorge', msg: '💙 Jorge brinda por esta etapa' },
    { id: 'ana', msg: '💚 Ana pide vídeo para el Reel' },
    { id: 'macarena', msg: '🔴🔵 ¡Macarena os espera en casa!' }
  ];

  function renderTimeline() {
    const container = document.getElementById('missionsTimeline');
    container.innerHTML = '';
    TRIP_DATA.mainMissions.forEach((m, idx) => {
      const isDone = stampedIds.has(m.id);
      const cheer = stageCheerers[idx % stageCheerers.length];
      const item = document.createElement('article');
      item.className = `hs-stage-item ${isDone ? 'done' : ''}`;
      item.innerHTML = `
        <div class="hs-stage-head">
          <span class="hs-stage-day">ETAPA ${idx + 1} · ${m.day}</span>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            ${isDone ? `<span class="couple-mini-seal"><span class="chip-mini-holder" style="width:22px;height:22px;">${getCharacterSVG(cheer.id)}</span> ${cheer.msg}</span>` : ''}
            <button class="hs-action-btn ${isDone ? 'bg-dark-btn' : 'bg-yellow-btn'}" data-stamp-id="${m.id}" style="padding:7px 16px; font-size:0.84rem;">
              ${isDone ? `✓ ${m.stampText}` : 'Marcar completada'}
            </button>
          </div>
        </div>
        <h3 style="font-family:var(--font-display); font-size:1.35rem; margin:0 0 6px;">${m.title}</h3>
        <p style="margin:0; font-size:0.95rem;">${m.desc}</p>
        <div class="hs-tip-callout"><strong>💡 Recomendación:</strong> ${m.tip}</div>
      `;
      container.appendChild(item);
    });

    document.getElementById('stampsCount').textContent = `${stampedIds.size} / ${TRIP_DATA.mainMissions.length}`;
    const routeHostMsg = document.getElementById('routeHostMsg');
    if (stampedIds.size === 0) {
      routeHostMsg.textContent = 'Día 1 Trieste · Día 2 Liubliana · Día 3 Lago Bled · Día 4 Venecia. ¡Marcad cada etapa y toda la familia irá saliendo a celebrarlo!';
    } else if (stampedIds.size === TRIP_DATA.mainMissions.length) {
      routeHostMsg.textContent = '🎉 ¡Las 6 etapas completadas! Toda la familia os espera con los brazos abiertos.';
    } else {
      routeHostMsg.textContent = `¡Ya lleváis ${stampedIds.size} de 6 etapas celebradas con toda la familia!`;
    }

    container.querySelectorAll('[data-stamp-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.stampId;
        if (stampedIds.has(id)) {
          stampedIds.delete(id);
          SoundFX.click();
        } else {
          stampedIds.add(id);
          SoundFX.stamp();
          triggerParentsLogoTalk('🎉 ¡Toda la familia aplaude: otra etapa completada!');
        }
        localStorage.setItem(STAMPS_KEY, JSON.stringify([...stampedIds]));
        renderTimeline();
      });
    });
  }

  // --- VUELOS Y HOTELES (CERO PRECIOS) ---
  function renderVouchers() {
    document.getElementById('flightsContainer').innerHTML = TRIP_DATA.flights.map(f => `
      <article class="hs-voucher-card">
        <div class="hs-voucher-top">
          <span class="hs-eyebrow-accent" style="margin:0;">${f.badge}</span>
          <span class="hs-gift-pill">🎁 Regalo de la familia</span>
        </div>
        <h3 class="hs-title-dark" style="font-size:1.55rem;">${f.fromCity} (${f.fromCode}) ✈ ${f.toCity} (${f.toCode})</h3>
        <div class="hs-detail-row"><span>Vuelo</span><strong>${f.flightNumber}</strong></div>
        <div class="hs-detail-row"><span>Pasajeros y asientos</span><strong>${f.passengers.join('<br>')}</strong></div>
        <div class="hs-detail-row"><span>Equipaje incluido</span><strong>${f.baggage}</strong></div>
        ${f.warning ? `<div class="hs-tip-callout" style="background:#FFF4E5;"><strong>⚠️ Importante:</strong> ${f.warning}</div>` : ''}
        <div class="hs-copy-strip">
          <div>
            <small style="display:block; font-weight:700; color:var(--muted);">LOCALIZADOR DE RESERVA</small>
            <span class="hs-loc-code">${f.bookingRef}</span>
          </div>
          <button class="hs-action-btn bg-flame-btn copy-btn" data-copy="${f.bookingRef}">Copiar código</button>
        </div>
      </article>
    `).join('');

    document.getElementById('hotelsContainer').innerHTML = TRIP_DATA.hotels.map(h => `
      <article class="hs-voucher-card">
        <div class="hs-voucher-top">
          <span class="hs-eyebrow-accent" style="margin:0;">${h.badge}</span>
          <span class="hs-rating-pill">${h.ratingBadge}</span>
        </div>
        <h3 class="hs-title-dark" style="font-size:1.6rem;">${h.name}</h3>
        <p style="margin:0 0 12px;">${h.aboutPlace}</p>

        <div class="hs-tip-callout" style="background:#E8F8F0; margin-bottom:14px;">
          <strong>⭐ Qué dicen las reseñas:</strong> ${h.whatReviewsSay}
        </div>

        <div class="hs-detail-row"><span>Dirección</span><strong>${h.address}</strong></div>
        <div class="hs-detail-row"><span>Contacto</span><strong>${h.phone}</strong></div>
        <div class="hs-detail-row"><span>Referencia</span><strong>${h.bookingRef}</strong></div>
        <div class="hs-detail-row"><span>Horarios</span><strong>Entrada: ${h.checkin}<br>Salida: ${h.checkout}</strong></div>
        <div class="hs-detail-row"><span>Habitación</span><strong>${h.room}</strong></div>

        <div class="hs-tip-callout">
          <strong>🔑 Indicaciones prácticas al llegar:</strong>
          <ul style="margin:6px 0 0; padding-left:18px;">${h.notes.map(n => `<li>${n}</li>`).join('')}</ul>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:16px;">
          <a href="${h.reviewsUrl}" target="_blank" rel="noopener" class="hs-action-btn bg-yellow-btn">⭐ Leer reseñas en Google Maps ↗</a>
          <a href="${h.hotelWebUrl}" target="_blank" rel="noopener" class="hs-action-btn bg-soft-btn">🏨 Ver fotos y ficha del hotel ↗</a>
          <button class="hs-action-btn bg-flame-btn copy-btn" data-copy="${h.address}">📋 Copiar dirección</button>
        </div>
      </article>
    `).join('');

    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy));
    });
  }

  // --- MAPAS Y CIVITATIS ---
  function updateMapFrame() {
    const frame = document.getElementById('embeddedMapFrame');
    document.getElementById('placeTitle').textContent = currentPlace.name;
    document.getElementById('placeAddr').textContent = currentPlace.address;
    document.getElementById('externalGoogleLink').href =
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(currentPlace.address)}`;

    if (currentMapProvider === 'google') {
      frame.src = `https://maps.google.com/maps?q=${currentPlace.query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    } else {
      const d = 0.012;
      const bbox = `${currentPlace.lon - d},${currentPlace.lat - d},${currentPlace.lon + d},${currentPlace.lat + d}`;
      frame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${currentPlace.lat},${currentPlace.lon}`;
    }
  }

  function renderMapPlaces() {
    const container = document.getElementById('mapPlacesContainer');
    container.innerHTML = '';
    TRIP_DATA.places.forEach(p => {
      const btn = document.createElement('button');
      btn.className = `hs-filter-pill ${p.id === currentPlace.id ? 'active' : ''}`;
      btn.textContent = p.name;
      btn.addEventListener('click', () => {
        SoundFX.click();
        currentPlace = p;
        renderMapPlaces();
        updateMapFrame();
      });
      container.appendChild(btn);
    });
  }

  document.getElementById('btnProviderGoogle').addEventListener('click', (e) => {
    SoundFX.click();
    currentMapProvider = 'google';
    e.target.classList.add('active');
    document.getElementById('btnProviderCity').classList.remove('active');
    updateMapFrame();
  });
  document.getElementById('btnProviderCity').addEventListener('click', (e) => {
    SoundFX.click();
    currentMapProvider = 'citymaps';
    e.target.classList.add('active');
    document.getElementById('btnProviderGoogle').classList.remove('active');
    updateMapFrame();
  });

  function renderCivitatis() {
    document.getElementById('civitatisContainer').innerHTML = TRIP_DATA.civitatis.map(c => `
      <article class="hs-subcard">
        <div>
          <span class="hs-eyebrow-accent">${c.city.toUpperCase()}</span>
          <h3 style="font-family:var(--font-display); font-size:1.3rem; margin:4px 0 8px;">${c.title}</h3>
          <p class="hs-text-muted" style="font-size:0.93rem;">${c.desc}</p>
        </div>
        <a href="${c.url}" target="_blank" rel="noopener" class="hs-action-btn bg-yellow-btn">Ver en Civitatis ↗</a>
      </article>
    `).join('');
  }

  // --- TRADUCTOR, SOS E IA ---
  const quickDict = {
    'hola': { it: 'Ciao / Buongiorno', sl: 'Živjo / Dober dan' },
    'gracias': { it: 'Grazie mille', sl: 'Hvala lepa' },
    'por favor': { it: 'Per favore', sl: 'Prosim' },
    'la cuenta': { it: 'Il conto, per favore', sl: 'Račun, prosim' },
    'maleta': { it: 'Dove possiamo lasciare i bagagli?', sl: 'Kje lahko pustimo prtljago?' },
    'agua': { it: 'Acqua naturale, per favore', sl: 'Vodo, prosim' },
    'baño': { it: 'Dov’è il bagno?', sl: 'Kje je stranišče?' },
    'ascensor': { it: 'Dov’è l’ascensore?', sl: 'Kje je dvigalo?' },
    'tarjeta': { it: 'Paghiamo con carta', sl: 'Ali lahko s kartico?' },
    'cafe': { it: 'Un capo in B, per favore', sl: 'Dve kavi, prosim' },
    'ayuda': { it: 'Aiuto, per favore', sl: 'Na pomoč, prosim' },
    'estacion': { it: 'Dov’è la stazione?', sl: 'Kje je postaja?' },
    'bled': { it: 'Autobus per Bled', sl: 'Dve vozovnici za Bled, prosim' },
    'treviso': { it: 'Dov’è l’autobus per l’aeroporto di Treviso?', sl: 'Avtobus za Treviso' }
  };

  function translateInput() {
    const raw = document.getElementById('translatorInput').value.trim();
    if (!raw) return;
    SoundFX.open();
    const norm = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    let found = null;
    for (const [k, v] of Object.entries(quickDict)) {
      if (norm.includes(k)) {
        found = v[currentLang];
        break;
      }
    }
    const outEl = document.getElementById('translatedText');
    if (found) {
      outEl.textContent = found;
    } else {
      const langName = currentLang === 'it' ? 'Italiano' : 'Esloveno';
      outEl.innerHTML = `"${raw}" → <a href="https://translate.google.com/?sl=es&tl=${currentLang}&text=${encodeURIComponent(raw)}&op=translate" target="_blank" rel="noopener" style="color:var(--flame); text-decoration:underline;">Abrir traducción al ${langName} ↗</a>`;
    }
  }

  document.getElementById('translateNowBtn').addEventListener('click', translateInput);
  document.getElementById('translatorInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') translateInput();
  });
  document.getElementById('speakTranslatedBtn').addEventListener('click', (e) => {
    const txt = document.getElementById('translatedText').textContent;
    if (txt && !txt.includes('Tocad cualquier frase')) {
      speak(txt, currentLang === 'it' ? 'it-IT' : 'sl-SI', e.currentTarget);
    }
  });

  function renderPhrases() {
    const list = TRIP_DATA.phrases[currentLang];
    const cats = ['Todas', ...new Set(list.map(p => p.cat))];
    const catWrap = document.getElementById('phraseCategories');
    catWrap.innerHTML = cats.map(c =>
      `<button class="hs-filter-pill ${c === currentPhraseCat ? 'active' : ''}" data-cat="${c}">${c}</button>`
    ).join('');

    catWrap.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        SoundFX.click();
        currentPhraseCat = b.dataset.cat;
        renderPhrases();
      });
    });

    const filtered = currentPhraseCat === 'Todas' ? list : list.filter(p => p.cat === currentPhraseCat);
    const pWrap = document.getElementById('phrasesContainer');
    pWrap.innerHTML = filtered.map((p, idx) => `
      <article class="hs-subcard">
        <div>
          <span class="hs-eyebrow-accent">${p.es}</span>
          <h3 style="font-family:var(--font-display); font-size:1.3rem; margin:4px 0;">${p.target}</h3>
          <span style="font-size:0.85rem; color:var(--muted);">Se dice: <strong>${p.phon}</strong></span>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="hs-action-btn bg-flame-btn speak-p" data-idx="${idx}" style="padding:8px 14px; font-size:0.84rem;">🔊 Escuchar</button>
          <button class="hs-action-btn bg-soft-btn copy-p" data-text="${p.target}" style="padding:8px 14px; font-size:0.84rem;">Copiar</button>
        </div>
      </article>
    `).join('');

    pWrap.querySelectorAll('.speak-p').forEach(b => {
      b.addEventListener('click', (e) => speak(filtered[b.dataset.idx].target, currentLang === 'it' ? 'it-IT' : 'sl-SI', e.currentTarget));
    });
    pWrap.querySelectorAll('.copy-p').forEach(b => {
      b.addEventListener('click', () => copyText(b.dataset.text));
    });
  }

  document.getElementById('langItBtn').addEventListener('click', (e) => {
    SoundFX.click();
    currentLang = 'it';
    currentPhraseCat = 'Todas';
    e.target.classList.add('active');
    document.getElementById('langSlBtn').classList.remove('active');
    renderPhrases();
  });
  document.getElementById('langSlBtn').addEventListener('click', (e) => {
    SoundFX.click();
    currentLang = 'sl';
    currentPhraseCat = 'Todas';
    e.target.classList.add('active');
    document.getElementById('langItBtn').classList.remove('active');
    renderPhrases();
  });

  function renderEmergencies() {
    document.getElementById('emergencyContainer').innerHTML = TRIP_DATA.emergencies.map(e => `
      <article class="hs-subcard">
        <div>
          <span class="hs-eyebrow-accent">${e.ribbon.toUpperCase()}</span>
          <div style="font-family:var(--font-display); font-size:1.75rem; font-weight:900; color:var(--flame); margin:2px 0;">${e.number}</div>
          <h3 style="margin:0 0 6px; font-size:1.05rem;">${e.title}</h3>
          <p class="hs-text-muted" style="font-size:0.9rem;">${e.desc}</p>
        </div>
        ${e.tel ? `<a href="tel:${e.tel}" class="hs-action-btn bg-flame-btn">📞 Llamar ahora</a>` : ''}
      </article>
    `).join('');
  }

  // --- CONSERJE IA ---
  function getBotReply(query) {
    const q = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    if (q.includes('bled')) {
      return '<strong>🏞️ Día 3 · Lago Bled:</strong> Desde la estación central de autobuses de Liubliana salen autobuses directos que tardan solo <strong>50 minutos</strong>. No os perdáis la tarta original <em>Kremšnita</em> en <strong>Kavarna Park (4.5★)</strong> ni comer en <strong>Oštarija Peglez’n (4.6★)</strong>.';
    }
    if (q.includes('venecia') || q.includes('consigna') || (q.includes('maleta') && q.includes('dia 4')) || q.includes('piazzale')) {
      return '<strong>🎭 Día 4 · Venecia y maletas:</strong> Al llegar desde Liubliana a <strong>Piazzale Roma</strong>, tenéis consignas vigiladas allí mismo (<em>Kipoint / Stow Your Bags</em>). Luego coged el barco <strong>Vaporetto Línea 1</strong> por el Gran Canal hasta Rialto y San Marcos. Sobre las 17:45 recogéis las maletas en Piazzale Roma y allí mismo sale el bus directo <strong>ATVO</strong> al aeropuerto de Treviso (~45 min).';
    }
    if (q.includes('treviso') || q.includes('tsf')) {
      return '<strong>🚌 De Venecia al Aeropuerto de Treviso (TSF):</strong> Desde <strong>Piazzale Roma</strong> sale el autobús directo <strong>ATVO Treviso Airport Bus Express</strong> (~45–50 minutos). Como el vuelo sale a las 21:15, tomando el bus sobre las 18:00 iréis con total tranquilidad.';
    }
    if (q.includes('restaurante') || q.includes('comer') || q.includes('resena') || q.includes('bar') || q.includes('cafeteria')) {
      return '<strong>⭐ Favoritos en reseñas (con enlaces en la pestaña "Comer ★"):</strong><br>• <strong>Trieste:</strong> Caffè San Marco (4.6★), Buffet da Pepi (4.5★) y Hostaria Malcanton (4.6★).<br>• <strong>Liubliana:</strong> Slovenska Hiša Figovec (4.6★, a 2 min del hotel), Julija (4.6★) y Cacao (4.6★).<br>• <strong>Lago Bled:</strong> Kavarna Park (4.5★) y Oštarija Peglez’n (4.6★).<br>• <strong>Venecia:</strong> Pasticceria Tonolo (4.8★), Osteria Al Squero (4.7★) y Trattoria Al Gazzettino (4.6★).';
    }
    if (q.includes('apellido') || q.includes('error') || q.includes('lopez')) {
      return '<strong>⚠️ Nota Vuelo de Vuelta (FR7267):</strong> En el billete de papá figura <em>"Francisco Javier Roig López"</em> en lugar de <em>Roig Panach</em>. Tenedlo presente en Venecia-Treviso (localizador <strong>TZM3GI</strong>).';
    }
    if (q.includes('vuelo') || q.includes('avion') || q.includes('asiento')) {
      return '<strong>✈️ Vuelo de Ida (Lun 11 ene):</strong> Valencia 09:20 → Trieste 11:35 · FR 617 · Localizador <strong>IVL2GL</strong> · Asientos 23E y 23F.<br><strong>✈️ Vuelo de Regreso (Jue 14 ene):</strong> Venecia-Treviso 21:15 → Valencia 23:25 · FR7267 · Localizador <strong>TZM3GI</strong>.<br>Ambos con <strong>Embarque Prioritario y 2 piezas de mano</strong>.';
    }
    if (q.includes('puerta') || q.includes('abrimos') || q.includes('entrar') || q.includes('escalon') || (q.includes('trieste') && q.includes('hotel')) || q.includes('forvm')) {
      return '<strong>🔑 Hotel en Trieste (FORVM bijoux ROOMS · Via Valdirivo 30 · 4.6★):</strong><br>• Pulsad el <strong>botón de desbloqueo del portero exterior</strong> junto al nombre del hotel.<br>• Hay <strong>7 escalones</strong> antes del ascensor.<br>• Booking: <strong>6387190112</strong>. En recepción solo tarjeta (no efectivo).';
    }
    if (q.includes('liubliana') && (q.includes('hotel') || q.includes('occidental') || q.includes('barcelo'))) {
      return '<strong>🏨 Hotel en Liubliana (Occidental Ljubljana 4★ Barceló · Slovenska cesta 16 · 9.0/10):</strong><br>• 2 noches (12 al 14 de enero), base para Liubliana y el Lago Bled.<br>• Revisad la <strong>app de Barceló</strong> para el localizador y llevad la <strong>misma tarjeta física</strong> de la reserva.';
    }
    return '¡Preguntadme lo que queráis! Tengo toda la información de <strong>Día 1 Trieste</strong>, <strong>Día 2 Liubliana</strong>, <strong>Día 3 Lago Bled</strong>, <strong>Día 4 Venecia (maletas y bus a Treviso)</strong> y los <strong>sitios con mejores reseñas</strong>.';
  }

  function appendChat(text, isUser) {
    const box = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = `hs-msg ${isUser ? 'hs-msg-user' : 'hs-msg-bot'}`;
    div.innerHTML = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function handleUserQuestion(text) {
    if (!text.trim()) return;
    SoundFX.click();
    appendChat(text, true);
    setTimeout(() => {
      SoundFX.open();
      appendChat(getBotReply(text), false);
    }, 180);
  }

  document.getElementById('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    handleUserQuestion(input.value);
    input.value = '';
  });
  document.querySelectorAll('#chatQuickChips .s-pill').forEach(btn => {
    btn.addEventListener('click', () => handleUserQuestion(btn.dataset.q));
  });

  // Eventos de clic en los monigotes de las bandas parallax y encabezados
  document.querySelectorAll('[data-char-say]').forEach(el => {
    el.addEventListener('click', () => {
      triggerParentsLogoTalk(el.dataset.charSay);
      showToast(el.dataset.charSay);
    });
  });

  // --- INIT ---
  mountStaticCharacterSlots();
  updateFloatingCameo(false);
  renderDaysOverview();
  renderDestFilters();
  renderArticles();
  renderFoodSection();
  renderCoffeeDecoder();
  renderTimeline();
  renderVouchers();
  renderMapPlaces();
  updateMapFrame();
  renderCivitatis();
  renderPhrases();
  renderEmergencies();
  updateParallax();
});
