document.addEventListener('DOMContentLoaded', () => {
  const STAMPS_KEY = 'viaje_regalo_stamps_v4';
  const FAV_FOOD_KEY = 'viaje_regalo_fav_food_v1';
  const LARGE_TEXT_KEY = 'viaje_large_text_v1';

  let stampedIds = new Set(JSON.parse(localStorage.getItem(STAMPS_KEY) || '[]'));
  let favFoodNames = new Set(JSON.parse(localStorage.getItem(FAV_FOOD_KEY) || '[]'));

  let currentDestFilter = 'all';
  let currentFoodFilter = 'all';
  let currentMapProvider = 'google';
  let currentPlace = TRIP_DATA.places[0];
  let currentLang = 'it';
  let currentPhraseCat = 'Todas';
  let selectedCoffee = TRIP_DATA.coffeeGuide[1];
  let footerQuoteIdx = 0;

  // =========================================================
  // UN SOLO BOCADILLO BREVE CON BOTÓN DE CERRAR
  // =========================================================
  const voiceBar = document.getElementById('singleVoiceBar');
  const voiceBarText = document.getElementById('singleVoiceText');
  const closeVoiceBarBtn = document.getElementById('closeVoiceBarBtn');

  function hideSingleNotice(cancelAudio = false) {
    voiceBar.classList.remove('show');
    clearTimeout(voiceBar._t);
    if (cancelAudio && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      document.querySelectorAll('.speaking').forEach(b => b.classList.remove('speaking'));
    }
  }

  function showSingleNotice(msg, autoHideMs = 4500) {
    voiceBarText.textContent = msg;
    voiceBar.classList.add('show');
    clearTimeout(voiceBar._t);
    if (autoHideMs > 0) {
      voiceBar._t = setTimeout(() => voiceBar.classList.remove('show'), autoHideMs);
    }
  }

  closeVoiceBarBtn.addEventListener('click', () => {
    SoundFX.click();
    hideSingleNotice(true);
  });

  function copyText(text) {
    navigator.clipboard?.writeText(text).catch(() => {});
    SoundFX.copy();
    showSingleNotice(`Copiado: ${text}`, 3200);
  }

  // =========================================================
  // BOTÓN LETRA GRANDE A+ (CON PERSISTENCIA)
  // =========================================================
  const fontBtn = document.getElementById('fontToggleBtn');
  function applyLargeText(enabled) {
    document.documentElement.classList.toggle('large-text', enabled);
    fontBtn.classList.toggle('active', enabled);
    fontBtn.setAttribute('aria-pressed', String(enabled));
    fontBtn.textContent = enabled ? 'Letra A+ activa' : 'Letra grande A+';
  }

  let isLargeText = localStorage.getItem(LARGE_TEXT_KEY) === 'true';
  applyLargeText(isLargeText);

  fontBtn.addEventListener('click', () => {
    SoundFX.click();
    isLargeText = !isLargeText;
    localStorage.setItem(LARGE_TEXT_KEY, String(isLargeText));
    applyLargeText(isLargeText);
    showSingleNotice(isLargeText ? 'Letra grande A+ activada' : 'Tamaño de letra estándar (18 px)', 2600);
  });

  // =========================================================
  // SÍNTESIS DE VOZ (TOCAR PERSONAJE = SOLO ESCUCHAR VOZ)
  // =========================================================
  function speak(text, lang = 'es-ES', btnEl = null, labelNotice = null) {
    SoundFX.click();
    if (!('speechSynthesis' in window)) {
      showSingleNotice('Este navegador no soporta lectura en voz alta.', 3500);
      return;
    }
    window.speechSynthesis.cancel();
    document.querySelectorAll('.speaking').forEach(b => b.classList.remove('speaking'));
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = lang.startsWith('es') ? 0.96 : 0.88;
    if (btnEl) btnEl.classList.add('speaking');
    if (labelNotice) showSingleNotice(`🔊 ${labelNotice}`, 6500);

    utter.onend = () => {
      if (btnEl) btnEl.classList.remove('speaking');
    };
    utter.onerror = () => {
      if (btnEl) btnEl.classList.remove('speaking');
    };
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
  // MONTAR TODOS LOS MONIGOTES DE CUERPO COMPLETO
  // =========================================================
  function mountCharacters() {
    const slots = {
      momFullStage: 'rosa',
      dadFullStage: 'javier',
      parallaxInmaSlot: 'inma',
      parallaxJorgeSlot: 'jorge',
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

    // Tarjetas de los 6 familiares: bocadillo fijo bajo cada nombre + cuerpo completo + tocar solo voz
    const castGrid = document.getElementById('familyCastGrid');
    castGrid.innerHTML = FAMILY_CAST.map(member => `
      <article class="family-member-card" style="background:${member.cardBg};" data-member-id="${member.id}" role="button" tabindex="0" aria-label="Tocar para escuchar la voz de ${member.name}">
        <div class="fam-card-header">
          <div class="fam-name-tag">${member.name}</div>
          <div class="fam-role-tag">${member.role}</div>
        </div>
        <div class="fam-fixed-bubble">${member.fixedQuote}</div>
        <div class="fam-body-stage">${getCharacterSVG(member.id)}</div>
        <span class="fam-voice-hint">🔊 Tocar para escuchar</span>
      </article>
    `).join('');

    castGrid.querySelectorAll('.family-member-card').forEach(card => {
      const playMember = () => {
        const member = FAMILY_CAST.find(m => m.id === card.dataset.memberId);
        if (!member) return;
        card.classList.remove('bounce');
        void card.offsetWidth;
        card.classList.add('bounce');
        speak(member.spokenText, 'es-ES', null, `${member.name} os saluda`);
      };
      card.addEventListener('click', playMember);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playMember();
        }
      });
    });

    // Coro de los 8 monigotes en el footer
    const allEight = [
      { id: 'rosa', label: 'Rosa', voice: 'Soy Rosa. Con esta lista de reseñas y la parada en Tonolo vamos a disfrutar muchísimo.' },
      { id: 'javier', label: 'Javier', voice: 'Soy Javier. Todo organizado paso a paso, a disfrutar del viaje.' },
      { id: 'inma', label: 'Inma', voice: 'Soy Inma. Abrigaos bien y disfrutad cada paseo sin prisas.' },
      { id: 'jorge', label: 'Jorge', voice: 'Soy Jorge. Un brindis en Italia y otro en Eslovenia por toda la familia.' },
      { id: 'victor', label: 'Víctor', voice: 'Soy Víctor. Os merecéis este regalazo, pasadlo en grande.' },
      { id: 'ana', label: 'Ana', voice: 'Soy Ana. Mandad vídeos en vertical para montar el recuerdo del viaje.' },
      { id: 'valeria', label: 'Valeria', voice: 'Soy Valeria. Hacedos muchas fotos con los dragones de Liubliana.' },
      { id: 'macarena', label: 'Macarena', voice: 'Soy Macarena. Macho Levante y traedme un imán chulo.' }
    ];
    const chorus = document.getElementById('footerChorusLine');
    chorus.innerHTML = allEight.map(c => `
      <div class="chorus-member" data-voice="${c.voice.replace(/"/g, '&quot;')}" data-name="${c.label}">
        <span>${c.label}</span>
        ${getCharacterSVG(c.id)}
      </div>
    `).join('');

    chorus.querySelectorAll('.chorus-member').forEach(el => {
      el.addEventListener('click', () => {
        speak(el.dataset.voice, 'es-ES', null, `Despedida de ${el.dataset.name}`);
      });
    });
  }

  // Tarjetas grandes de Rosa y Javier: tocar solo reproduce su voz
  const momCard = document.getElementById('momCard');
  const dadCard = document.getElementById('dadCard');

  function playMomVoice() {
    momCard.classList.remove('bounce');
    void momCard.offsetWidth;
    momCard.classList.add('bounce');
    speak('Hola, soy Rosa. Si un sitio tiene más de cuatro con cinco estrellas y buenas reseñas, entramos seguro. Qué ganas del homenaje en Pasticceria Tonolo en Venecia.', 'es-ES', null, 'Escuchando a Mamá Rosa');
  }
  function playDadVoice() {
    dadCard.classList.remove('bounce');
    void dadCard.offsetWidth;
    dadCard.classList.add('bounce');
    speak('Hola, soy Javier. Horarios, hoteles y conexiones bajo control. Solo nos queda disfrutar estos cuatro días sin prisas.', 'es-ES', null, 'Escuchando a Papá Javier');
  }

  momCard.addEventListener('click', playMomVoice);
  momCard.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playMomVoice(); } });
  dadCard.addEventListener('click', playDadVoice);
  dadCard.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playDadVoice(); } });

  // Logo de cabecera: vuelve a Inicio
  document.getElementById('parentsLogoBtn').addEventListener('click', () => {
    switchTab('revista');
  });

  // Seguimiento suave de ojos y parpadeo
  function moveAllEyes(normX, normY) {
    const dx = Math.max(-4, Math.min(4, normX * 4));
    const dy = Math.max(-3, Math.min(3, normY * 3));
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
      setTimeout(() => g.classList.remove('blink'), 230);
    });
  }, 4200);

  // Resúmenes hablados de Vuelos y Hoteles (SIN localizadores ni asientos)
  document.getElementById('askDadFlightsBtn').addEventListener('click', (e) => {
    const speech = 'Resumen de vuelos: volamos el lunes once de enero de Valencia a Trieste a las nueve y veinte, con llegada a las once y treinta y cinco. Y volvemos el jueves catorce desde Venecia Treviso a las nueve y cuarto de la noche. Ambos vuelos están confirmados con embarque prioritario y dos piezas de mano por persona. Recordad llevar los localizadores en vuestra carpeta privada.';
    speak(speech, 'es-ES', e.currentTarget, 'Resumen de vuelos (sin códigos privados)');
  });

  document.getElementById('askMomHotelsBtn').addEventListener('click', (e) => {
    const speech = 'Trucos para los hoteles: en Trieste dormimos una noche en Forum Bijoux Rooms; para abrir el portal pulsad el botón exterior del portero, hay siete escalones antes del ascensor y en recepción solo aceptan tarjeta. En Liubliana dormimos dos noches en el Occidental de Barceló; recordad llevar la misma tarjeta física con la que se hizo la reserva.';
    speak(speech, 'es-ES', e.currentTarget, 'Trucos prácticos de los hoteles');
  });

  // Frases del footer (sin mayúsculas largas)
  const giantFunnyQuotes = [
    '“Prohibido mirar el reloj, prohibido pasar frío… ¡y obligatorio traer un imán para la nevera y mandar fotos al WhatsApp!”',
    '“Disfrutad como nunca, que a la vuelta os examinamos de italiano, de esloveno y de sitios con 5 estrellas.”',
    '“Cuatro días, dos países, un lago nevado y Venecia en calma: ¡os lo habéis ganado con creces, papás!”',
    '“Si dudáis dónde merendar en Venecia, seguid el camino hasta Pasticceria Tonolo: ¡Mamá Rosa nunca falla!”',
    '“De Valencia al Adriático con todo el cariño de Inma, Jorge, Víctor, Ana, Valeria y Macarena. ¡Os queremos!”'
  ];
  document.getElementById('nextFooterQuoteBtn').addEventListener('click', () => {
    SoundFX.stamp();
    footerQuoteIdx = (footerQuoteIdx + 1) % giantFunnyQuotes.length;
    document.getElementById('footerGiantQuote').textContent = giantFunnyQuotes[footerQuoteIdx];
  });

  // =========================================================
  // PARALLAX Y NAVEGACIÓN
  // =========================================================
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

  function switchTab(tabId, scrollTargetId = null) {
    SoundFX.page();
    hideSingleNotice(true);
    document.querySelectorAll('.hs-nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabId}`));
    if (scrollTargetId) {
      setTimeout(() => {
        const target = document.getElementById(scrollTargetId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setTimeout(updateParallax, 80);
  }

  document.querySelectorAll('.hs-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => switchTab(el.dataset.goto));
  });

  // =========================================================
  // PORTADA: LOS 4 DÍAS Y LUGARES
  // =========================================================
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

  const zoneFamilyComments = [
    { charId: 'ana', text: 'Consejo de Ana: «Foto al atardecer desde el Molo Audace mirando a los palacios.»', voice: 'Soy Ana. Haceos una foto al atardecer desde el Molo Audace mirando a los palacios.' },
    { charId: 'inma', text: 'Nota de Inma: «Tenéis el hotel a solo 3 minutos andando en llano de este canal.»', voice: 'Soy Inma. Tenéis el hotel a solo tres minutos andando en llano de este canal.' },
    { charId: 'victor', text: 'Nota de Víctor: «Todo peatonal, cero coches y ambientazo junto al río.»', voice: 'Soy Víctor. En Liubliana todo el centro es peatonal, sin coches y muy cómodo junto al río.' },
    { charId: 'valeria', text: 'Recado de Valeria: «¡Mandadme un selfie con los cuatro dragones verdes!»', voice: 'Soy Valeria. Mandadme una foto con uno de los cuatro dragones verdes de Liubliana.' },
    { charId: 'jorge', text: 'Nota de Jorge: «Subid a la barca Pletna y probad la tarta en Kavarna Park.»', voice: 'Soy Jorge. Subid a la barca Pletna y probad la tarta en Kavarna Park.' },
    { charId: 'macarena', text: 'Recado de Macarena: «¡Subid al barco Vaporetto número 1 por el Gran Canal!»', voice: 'Soy Macarena. Subid al barco Vaporetto número uno por todo el Gran Canal.' }
  ];

  const modal = document.getElementById('articleModal');
  let activeModalArticle = null;

  function openArticleModal(art) {
    SoundFX.open();
    activeModalArticle = art;
    document.getElementById('modalRibbon').textContent = `${art.ribbon} · ${art.city}`;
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
    hideSingleNotice(true);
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
    if (activeModalArticle) speak(activeModalArticle.audioguide, 'es-ES', e.currentTarget, `Audioguía: ${activeModalArticle.city}`);
  });
  document.getElementById('modalMapBtn').addEventListener('click', () => {
    if (activeModalArticle) {
      openPlaceInMap(activeModalArticle.mapPlaceId);
    }
    closeArticleModal();
  });

  function openPlaceInMap(placeId) {
    const found = TRIP_DATA.places.find(p => p.id === placeId);
    if (found) {
      currentPlace = found;
      renderMapPlaces();
      updateMapFrame();
    }
    switchTab('mapas', 'helpMapSection');
  }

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
          <span class="hs-zone-badge">${art.ribbon}</span>
          <span class="hs-zone-sticker">${art.sticker}</span>
        </div>
        <div class="hs-zone-body">
          <div>
            <span class="hs-eyebrow-accent">${art.city}</span>
            <h3>${art.title}</h3>
            <p class="hs-text-muted">${art.desc}</p>
            <div class="family-inline-comment" title="Tocar para escuchar">
              <div class="mini-fam-bubble">${getCharacterSVG(fc.charId)}</div>
              <span>${fc.text}</span>
            </div>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button class="hs-action-btn bg-yellow-btn btn-audio">🎧 Crónica 20 s</button>
            <button class="hs-action-btn bg-soft-btn btn-more">Ampliar y mapa →</button>
          </div>
        </div>
      `;
      card.querySelector('.hs-zone-photo').addEventListener('click', () => openArticleModal(art));
      card.querySelector('h3').addEventListener('click', () => openArticleModal(art));
      card.querySelector('.btn-more').addEventListener('click', () => openArticleModal(art));
      card.querySelector('.family-inline-comment').addEventListener('click', (e) => {
        e.stopPropagation();
        speak(fc.voice, 'es-ES', null, fc.text);
      });
      card.querySelector('.btn-audio').addEventListener('click', (e) => {
        e.stopPropagation();
        speak(art.audioguide, 'es-ES', e.currentTarget, `Audioguía: ${art.city}`);
      });
      grid.appendChild(card);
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
        document.getElementById('coffeeSay').textContent = `“${item.say}”`;
        document.getElementById('coffeePhon').textContent = `Se pronuncia: ${item.phon}`;
        document.getElementById('coffeeNote').textContent = item.note;
        renderCoffeeDecoder();
      });
      wrap.appendChild(btn);
    });
  }
  document.getElementById('speakCoffeeBtn').addEventListener('click', (e) => {
    speak(selectedCoffee.say, 'it-IT', e.currentTarget, `Italiano: ${selectedCoffee.say}`);
  });

  // =========================================================
  // TAB 2: RUTA (PAGADO/POR PAGAR/LLEVAR + TONOLO + DÍA 4 CON RELOJ Y PLAN B)
  // =========================================================
  const stageCheerers = [
    { id: 'victor', msg: 'Víctor aplaude esta etapa' },
    { id: 'inma', msg: 'Inma celebra con vosotros' },
    { id: 'valeria', msg: 'Valeria quiere foto aquí' },
    { id: 'jorge', msg: 'Jorge brinda por esta etapa' },
    { id: 'macarena', msg: '¡Toda la familia os espera en casa!' }
  ];

  function renderTonoloCardHTML() {
    const t = TRIP_DATA.tonoloTribute;
    return `
      <span class="hs-eyebrow-accent" style="color:#AD1457;">🌸 ${t.badge}</span>
      <h2 class="hs-title-dark" style="margin-bottom:8px;">${t.title}</h2>
      <div style="margin-bottom:12px;">
        <span class="hs-rating-pill">${t.rating}</span>
      </div>
      <p class="hs-text-dark" style="margin-bottom:14px;">${t.intro}</p>
      <div class="tonolo-grid">
        <div class="tonolo-info-box">
          <strong>🍰 Qué pedir</strong>
          ${t.whatToOrder}
        </div>
        <div class="tonolo-info-box">
          <strong>⏰ Hora recomendada</strong>
          ${t.recommendedTime}
        </div>
        <div class="tonolo-info-box" style="grid-column: 1 / -1;">
          <strong>📍 Dirección exacta</strong>
          ${t.address}
        </div>
      </div>
      <p style="margin:0 0 16px; font-size:0.92rem;"><strong>Nota:</strong> ${t.note}</p>
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <a href="${t.reviewsUrl}" target="_blank" rel="noopener" class="hs-action-btn bg-flame-btn">⭐ Abrir Tonolo en Google Maps ↗</a>
        <button type="button" class="hs-action-btn bg-dark-btn btn-tonolo-map">🗺️ Ver en el mapa de Ayuda</button>
      </div>
    `;
  }

  function renderTimeline() {
    const container = document.getElementById('missionsTimeline');
    container.innerHTML = '';
    TRIP_DATA.mainMissions.forEach((m, idx) => {
      const isDone = stampedIds.has(m.id);
      const cheer = stageCheerers[idx % stageCheerers.length];
      const dayMeta = TRIP_DATA.daysOverview.find(d => d.dayKey === m.dayKey);

      const moneyHTML = (m.showDaySummary && dayMeta) ? `
        <div class="day-money-grid">
          <div class="money-pill-box money-paid">
            <strong>✅ Ya pagado</strong>
            ${dayMeta.paid}
          </div>
          <div class="money-pill-box money-paythere">
            <strong>💳 Pagar allí</strong>
            ${dayMeta.payThere}
          </div>
          <div class="money-pill-box money-carry">
            <strong>🎒 Llevar a mano</strong>
            ${dayMeta.carry}
          </div>
        </div>
      ` : '';

      const item = document.createElement('article');
      item.className = `hs-stage-item ${isDone ? 'done' : ''}`;
      item.innerHTML = `
        <div class="hs-stage-head">
          <span class="hs-stage-day">Etapa ${idx + 1} · ${m.day}</span>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            ${isDone ? `<span class="couple-mini-seal"><span class="chip-mini-holder" style="width:24px;height:24px;">${getCharacterSVG(cheer.id)}</span> ${cheer.msg}</span>` : ''}
            <button class="hs-action-btn ${isDone ? 'bg-dark-btn' : 'bg-yellow-btn'}" data-stamp-id="${m.id}" style="padding:8px 16px; font-size:0.88rem;">
              ${isDone ? `✓ ${m.stampText}` : 'Marcar completada'}
            </button>
          </div>
        </div>
        <h3 style="font-family:var(--font-display); font-size:1.3rem; margin:0 0 6px;">${m.title}</h3>
        <p style="margin:0;">${m.desc}</p>
        ${moneyHTML}
        <div class="hs-tip-callout"><strong>💡 Recomendación:</strong> ${m.tip}</div>
      `;
      container.appendChild(item);
    });

    document.getElementById('stampsCount').textContent = `${stampedIds.size} / ${TRIP_DATA.mainMissions.length}`;
    const routeHostMsg = document.getElementById('routeHostMsg');
    if (stampedIds.size === 0) {
      routeHostMsg.textContent = 'En cada día veréis claro qué está ya pagado, qué se paga allí y qué llevar a mano.';
    } else if (stampedIds.size === TRIP_DATA.mainMissions.length) {
      routeHostMsg.textContent = '🎉 ¡Todas las etapas completadas! Toda la familia os espera con los brazos abiertos.';
    } else {
      routeHostMsg.textContent = `¡Ya lleváis ${stampedIds.size} de ${TRIP_DATA.mainMissions.length} etapas completadas!`;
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
          showSingleNotice('🎉 ¡Etapa marcada como completada!', 2800);
        }
        localStorage.setItem(STAMPS_KEY, JSON.stringify([...stampedIds]));
        renderTimeline();
      });
    });

    // Bloque propio Homenaje a Rosa (Tonolo) en Día 4
    const tonoloBlock = document.getElementById('tonoloRouteBlock');
    tonoloBlock.innerHTML = renderTonoloCardHTML();
    tonoloBlock.querySelector('.btn-tonolo-map')?.addEventListener('click', () => openPlaceInMap('tonolo'));

    // Bloque Día 4 con reloj + Plan B
    const clockBlock = document.getElementById('day4ClockBlock');
    clockBlock.innerHTML = `
      <span class="hs-eyebrow-accent">Día 4 · Jueves 14 enero · Horario clave</span>
      <h2 class="hs-title-dark">Día 4 con reloj (sin perder el vuelo)</h2>
      <p class="hs-text-muted">Una única línea de tiempo desde que salís del hotel en Liubliana hasta embarcar en Treviso:</p>

      <div class="clock-timeline">
        ${TRIP_DATA.day4Timeline.map(step => `
          <div class="clock-step step-${step.highlight}">
            <span class="clock-time-badge">⏰ ${step.time}</span>
            <h4>${step.label}</h4>
            <p>${step.detail}</p>
          </div>
        `).join('')}
      </div>

      <div class="plan-b-box">
        <h3>🚨 Plan B si perdéis algún autobús</h3>
        ${TRIP_DATA.day4PlanB.map(pb => `
          <div class="plan-b-item">
            <strong>${pb.title}</strong>
            <div>${pb.text}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // =========================================================
  // TAB 3: VUELOS Y HOTELES (PRIVACIDAD PROTEGIDA)
  // =========================================================
  function renderVouchers() {
    document.getElementById('flightsContainer').innerHTML = TRIP_DATA.flights.map(f => `
      <article class="hs-voucher-card">
        <div class="hs-voucher-top">
          <span class="hs-eyebrow-accent" style="margin:0;">${f.badge}</span>
          <span class="hs-confirmed-pill">✓ Reserva confirmada</span>
        </div>
        <h3 class="hs-title-dark" style="font-size:1.45rem;">${f.fromCity} (${f.fromCode}) ✈ ${f.toCity} (${f.toCode})</h3>
        <div class="hs-detail-row"><span>Vuelo</span><strong>${f.flightNumber}</strong></div>
        <div class="hs-detail-row"><span>Estado</span><strong>${f.statusText}</strong></div>
        <div class="hs-detail-row"><span>Equipaje incluido</span><strong>${f.baggage}</strong></div>
        <div class="hs-tip-callout" style="background:#F1EAFC;">
          <strong>🔒 Datos privados:</strong> ${f.privacyNote}
        </div>
        ${f.warning ? `<div class="hs-tip-callout" style="background:#FFF3DE; border-left:4px solid #C25E00;"><strong>⚠️ Importante:</strong> ${f.warning}</div>` : ''}
      </article>
    `).join('');

    document.getElementById('hotelsContainer').innerHTML = TRIP_DATA.hotels.map(h => `
      <article class="hs-voucher-card">
        <div class="hs-voucher-top">
          <span class="hs-eyebrow-accent" style="margin:0;">${h.badge}</span>
          <span class="hs-confirmed-pill">✓ Reserva confirmada</span>
        </div>
        <h3 class="hs-title-dark" style="font-size:1.5rem;">${h.name}</h3>
        <div style="margin-bottom:10px;"><span class="hs-rating-pill">${h.ratingBadge}</span></div>
        <p style="margin:0 0 12px;">${h.aboutPlace}</p>

        <div class="hs-tip-callout" style="background:#E8F8F0; margin-bottom:14px;">
          <strong>⭐ Qué dicen las reseñas:</strong> ${h.whatReviewsSay}
        </div>

        <div class="hs-detail-row"><span>Estado</span><strong>${h.statusText}</strong></div>
        <div class="hs-detail-row"><span>Dirección</span><strong>${h.address}</strong></div>
        <div class="hs-detail-row"><span>Contacto</span><strong>${h.phone}</strong></div>
        <div class="hs-detail-row"><span>Horarios</span><strong>Entrada: ${h.checkin}<br>Salida: ${h.checkout}</strong></div>
        <div class="hs-detail-row"><span>Habitación</span><strong>${h.room}</strong></div>

        <div class="hs-tip-callout">
          <strong>🔑 Indicaciones prácticas al llegar:</strong>
          <ul style="margin:6px 0 0; padding-left:20px;">${h.notes.map(n => `<li>${n}</li>`).join('')}</ul>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:16px;">
          <a href="${h.reviewsUrl}" target="_blank" rel="noopener" class="hs-action-btn bg-yellow-btn">⭐ Ver reseñas en Google Maps ↗</a>
          <a href="${h.hotelWebUrl}" target="_blank" rel="noopener" class="hs-action-btn bg-soft-btn">🏨 Ver ficha del hotel ↗</a>
          <button class="hs-action-btn bg-flame-btn copy-btn" data-copy="${h.address}">📋 Copiar dirección</button>
        </div>
      </article>
    `).join('');

    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy));
    });
  }

  // =========================================================
  // TAB 4: COMER (CON SPOTLIGHT DE TONOLO + FAVORITOS)
  // =========================================================
  function renderFoodSection() {
    document.getElementById('favFoodCount').textContent = favFoodNames.size;
    const momFoodMsg = document.getElementById('momFoodReaction');
    if (favFoodNames.size === 0) {
      momFoodMsg.innerHTML = 'Pulsad <strong>«Ver reseñas en Google Maps»</strong> o guardad vuestros preferidos con <strong>♥</strong>.';
    } else {
      momFoodMsg.innerHTML = `<strong>¡Ya lleváis ${favFoodNames.size} ${favFoodNames.size === 1 ? 'sitio guardado' : 'sitios guardados'}!</strong> Podéis verlos juntos en «♥ Favoritos».`;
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

    // Bloque destacado Homenaje a Rosa (Tonolo) cuando se ve Venecia o Todos
    const spotlight = document.getElementById('tonoloComerSpotlight');
    if (currentFoodFilter === 'all' || currentFoodFilter === 'venecia') {
      spotlight.innerHTML = `<article class="hs-block tonolo-tribute-block" style="box-shadow:none;">${renderTonoloCardHTML()}</article>`;
      spotlight.querySelector('.btn-tonolo-map')?.addEventListener('click', () => openPlaceInMap('tonolo'));
    } else {
      spotlight.innerHTML = '';
    }

    let list = TRIP_DATA.gastronomy;
    if (currentFoodFilter === 'favs') {
      list = list.filter(item => favFoodNames.has(item.name));
    } else if (currentFoodFilter !== 'all') {
      list = list.filter(item => item.city === currentFoodFilter);
    }

    const container = document.getElementById('foodContainer');
    if (list.length === 0) {
      container.innerHTML = `<div class="hs-notice">Todavía no habéis marcado ningún sitio con ♥. Pulsad el corazón en los cafés o restaurantes que más os gusten.</div>`;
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
                <span class="hs-eyebrow-accent">${item.dayLabel} · ${item.type}</span>
                <h3 style="font-family:var(--font-display); font-size:1.3rem; margin:2px 0 8px;">${item.name}</h3>
              </div>
              <button class="hs-heart-btn ${isFav ? 'active' : ''}" data-fav-name="${item.name}" aria-label="Guardar ${item.name} en favoritos" title="Guardar en favoritos">
                ${isFav ? '♥' : '♡'}
              </button>
            </div>

            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px; align-items:center;">
              <span class="hs-rating-pill">${item.rating} · ${item.reviewsCount}</span>
              <span class="hs-dist-pill">📍 ${item.distance}</span>
              ${isFav ? `<span class="couple-mini-seal"><span class="chip-mini-holder" style="width:24px;height:24px;">${getCharacterSVG('rosa')}</span> Favorito de Rosa</span>` : ''}
            </div>

            <p style="margin:0;">${item.whyMomLovesIt}</p>

            <div class="hs-tip-callout" style="display:flex; align-items:center; gap:10px;">
              <span class="chip-mini-holder" style="width:34px;height:34px;background:#FFF;flex-shrink:0;">${getCharacterSVG(approverId)}</span>
              <div><strong>🍽️ Qué pedir:</strong> ${item.mustOrder}</div>
            </div>
          </div>

          <a href="${item.reviewsUrl}" target="_blank" rel="noopener" class="hs-action-btn bg-flame-btn">
            ⭐ Ver reseñas en Google Maps ↗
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
          showSingleNotice(`♥ Guardado en favoritos: ${name}`, 2800);
        }
        localStorage.setItem(FAV_FOOD_KEY, JSON.stringify([...favFoodNames]));
        renderFoodSection();
      });
    });
  }

  // =========================================================
  // TAB 5: AYUDA (EMERGENCIAS · TRADUCTOR · MAPA CON CARGA · ASISTENTE)
  // =========================================================
  const mapFrame = document.getElementById('embeddedMapFrame');
  const mapOverlay = document.getElementById('mapLoadingOverlay');
  let mapFallbackTimer = null;

  mapFrame.addEventListener('load', () => {
    clearTimeout(mapFallbackTimer);
    mapOverlay.classList.add('hidden');
  });

  function updateMapFrame() {
    document.getElementById('placeTitle').textContent = currentPlace.name;
    document.getElementById('placeAddr').textContent = currentPlace.address;
    document.getElementById('mapLoadingAddr').textContent = `${currentPlace.name} · ${currentPlace.address}`;
    document.getElementById('externalGoogleLink').href =
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(currentPlace.address)}`;

    // Mostrar estado «Cargando mapa…» mientras carga el iframe
    mapOverlay.classList.remove('hidden');
    clearTimeout(mapFallbackTimer);
    mapFallbackTimer = setTimeout(() => {
      mapOverlay.classList.add('hidden');
    }, 5500);

    if (currentMapProvider === 'google') {
      mapFrame.src = `https://maps.google.com/maps?q=${currentPlace.query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    } else {
      const d = 0.012;
      const bbox = `${currentPlace.lon - d},${currentPlace.lat - d},${currentPlace.lon + d},${currentPlace.lat + d}`;
      mapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${currentPlace.lat},${currentPlace.lon}`;
    }
  }

  document.getElementById('copyPlaceAddrBtn').addEventListener('click', () => {
    copyText(currentPlace.address);
  });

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
          <span class="hs-eyebrow-accent">${c.city}</span>
          <h3 style="font-family:var(--font-display); font-size:1.22rem; margin:4px 0 8px;">${c.title}</h3>
          <p class="hs-text-muted">${c.desc}</p>
        </div>
        <a href="${c.url}" target="_blank" rel="noopener" class="hs-action-btn bg-yellow-btn">Ver en Civitatis ↗</a>
      </article>
    `).join('');
  }

  // --- TRADUCTOR ---
  const quickDict = {
    'hola': { it: 'Ciao / Buongiorno', sl: 'Živjo / Dober dan' },
    'gracias': { it: 'Grazie mille', sl: 'Hvala lepa' },
    'por favor': { it: 'Per favore', sl: 'Prosim' },
    'la cuenta': { it: 'Il conto, per favore', sl: 'Račun, prosim' },
    'maleta': { it: 'Dove possiamo lasciare i bagagli?', sl: 'Kje lahko pustimo prtljago?' },
    'agua': { it: 'Acqua naturale, per favore', sl: 'Vodo, prosim' },
    'bano': { it: 'Dov’è il bagno?', sl: 'Kje je stranišče?' },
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
      outEl.innerHTML = `"${raw}" → <a href="https://translate.google.com/?sl=es&tl=${currentLang}&text=${encodeURIComponent(raw)}&op=translate" target="_blank" rel="noopener" style="color:var(--flame-text); text-decoration:underline;">Abrir traducción al ${langName} ↗</a>`;
    }
  }

  document.getElementById('translateNowBtn').addEventListener('click', translateInput);
  document.getElementById('translatorInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') translateInput();
  });
  document.getElementById('speakTranslatedBtn').addEventListener('click', (e) => {
    const txt = document.getElementById('translatedText').textContent;
    if (txt && !txt.includes('Tocad cualquier frase')) {
      speak(txt, currentLang === 'it' ? 'it-IT' : 'sl-SI', e.currentTarget, txt);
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
          <h3 style="font-family:var(--font-display); font-size:1.25rem; margin:4px 0;">${p.target}</h3>
          <span style="font-size:0.9rem; color:var(--muted);">Se dice: <strong>${p.phon}</strong></span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="hs-action-btn bg-flame-btn speak-p" data-idx="${idx}" style="padding:9px 15px; font-size:0.88rem;">🔊 Escuchar</button>
          <button class="hs-action-btn bg-soft-btn copy-p" data-text="${p.target}" style="padding:9px 15px; font-size:0.88rem;">Copiar</button>
        </div>
      </article>
    `).join('');

    pWrap.querySelectorAll('.speak-p').forEach(b => {
      b.addEventListener('click', (e) => {
        const phrase = filtered[b.dataset.idx].target;
        speak(phrase, currentLang === 'it' ? 'it-IT' : 'sl-SI', e.currentTarget, phrase);
      });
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
          <span class="hs-eyebrow-accent">${e.ribbon}</span>
          <div style="font-family:var(--font-display); font-size:1.55rem; font-weight:900; color:var(--flame-text); margin:2px 0;">${e.number}</div>
          <h3 style="margin:0 0 6px; font-size:1.05rem;">${e.title}</h3>
          <p class="hs-text-muted">${e.desc}</p>
        </div>
        ${e.tel ? `<a href="tel:${e.tel}" class="hs-action-btn bg-flame-btn">📞 Llamar ahora</a>` : ''}
      </article>
    `).join('');
  }

  // --- ASISTENTE DEL VIAJE (PRIVACIDAD PROTEGIDA: SIN LOCALIZADORES NI ASIENTOS) ---
  function getBotReply(query) {
    const q = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    if (q.includes('tonolo') || q.includes('homenaje') || q.includes('pasteleria')) {
      return '<strong>🌸 Homenaje a Rosa · Pasticceria Tonolo (4.8★):</strong><br>• <strong>Dirección:</strong> Calle S. Pantalon 3764, Dorsoduro (a 10 min andando desde Piazzale Roma).<br>• <strong>Qué pedir:</strong> Espresso o cappuccino con <em>fritole</em> venecianas, milhojas de crema o <em>bignè</em>.<br>• <strong>Hora recomendada:</strong> 12:20 – 13:15 (justo al dejar las maletas) o a las 16:30 de merienda.';
    }
    if (q.includes('pagado') || q.includes('pagar') || q.includes('dinero') || q.includes('efectivo')) {
      return '<strong>💳 Qué está pagado y qué se paga allí:</strong><br>• <strong>Ya pagado:</strong> Los dos vuelos (con prioridad y 2 maletas de mano) y los dos hoteles (Trieste y Liubliana).<br>• <strong>Pagar allí:</strong> Tren de Trieste (~5 €), buses entre ciudades/Bled (~10–15 €), consigna en Venecia (~7–10 €), Vaporetto (~9,50 €), bus ATVO a Treviso (~12 €), tasas turísticas y comidas.';
    }
    if (q.includes('reloj') || q.includes('plan b') || q.includes('dia 4') || q.includes('venecia') || q.includes('treviso') || q.includes('consigna')) {
      return '<strong>⏰ Reloj del Día 4 (Venecia → Treviso):</strong><br>• 08:00–08:30 Salir del hotel → 09:00 bus a Venecia.<br>• 12:00 Dejar maletas en Piazzale Roma → 12:20 Homenaje a Rosa en <strong>Tonolo</strong>.<br>• <strong>17:30 Hora límite</strong> para volver a Piazzale Roma y recoger maletas.<br>• <strong>18:00 Último bus cómodo</strong> ATVO a Treviso (vuelo 21:15).<br>• <strong>Plan B:</strong> Si perdéis el ATVO, hay tren desde Santa Lucia a Treviso Centrale + taxi (10 min), o taxi directo desde Piazzale Roma (~35–40 min).';
    }
    if (q.includes('bled')) {
      return '<strong>🏞️ Día 3 · Lago Bled:</strong> Autobús directo desde la estación central de Liubliana (~50 min, ~12 € ida/vuelta). No os perdáis la tarta <em>Kremšnita</em> en <strong>Kavarna Park (4.5★)</strong> ni comer en <strong>Oštarija Peglez’n (4.6★)</strong>.';
    }
    if (q.includes('vuelo') || q.includes('avion') || q.includes('asiento') || q.includes('localizador')) {
      return '<strong>✈️ Vuelos (Reserva confirmada):</strong><br>• <strong>Ida (Lun 11 ene):</strong> Valencia 09:20 → Trieste 11:35 (FR 617).<br>• <strong>Regreso (Jue 14 ene):</strong> Venecia-Treviso 21:15 → Valencia 23:25 (FR 7267).<br>Por privacidad, los localizadores y números de asiento están en vuestra <strong>carpeta privada / papel</strong>.';
    }
    if (q.includes('puerta') || q.includes('abrimos') || q.includes('escalon') || (q.includes('trieste') && q.includes('hotel')) || q.includes('forvm')) {
      return '<strong>🔑 Hotel Trieste (FORVM bijoux ROOMS · Via Valdirivo 30):</strong><br>• Reserva confirmada (localizador y PIN en carpeta privada).<br>• Pulsad el <strong>botón exterior del portero</strong> junto al nombre del hotel.<br>• Hay <strong>7 escalones</strong> antes del ascensor y en recepción solo aceptan tarjeta.';
    }
    if (q.includes('liubliana') && (q.includes('hotel') || q.includes('occidental') || q.includes('barcelo'))) {
      return '<strong>🏨 Hotel Liubliana (Occidental Ljubljana 4★ · Slovenska cesta 16):</strong><br>• Reserva confirmada para 2 noches (12 al 14 enero).<br>• Llevad la <strong>misma tarjeta física</strong> usada en la reserva y el código en la app de Barceló o en papel.';
    }
    return '¡Preguntadme lo que necesitéis! Puedo ayudaros con el <strong>reloj y Plan B del Día 4</strong>, <strong>Pasticceria Tonolo</strong>, <strong>qué está pagado y qué se paga allí</strong>, el <strong>Lago Bled</strong> o cómo entrar a los <strong>hoteles</strong>.';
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

  // Clic en monigotes de bandas parallax / encabezados: solo reproducir voz + 1 aviso breve cerrable
  document.querySelectorAll('[data-voice]').forEach(el => {
    el.addEventListener('click', () => {
      speak(el.dataset.voice, 'es-ES', null, el.dataset.label || 'Escuchando mensaje familiar');
    });
  });

  // --- INIT ---
  mountCharacters();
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
