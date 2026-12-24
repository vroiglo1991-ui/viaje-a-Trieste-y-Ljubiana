document.addEventListener('DOMContentLoaded', () => {
  const STAMPS_KEY = 'viaje_regalo_stamps_v5';
  const FAV_FOOD_KEY = 'viaje_regalo_fav_food_v1';
  const NOW_STEP_KEY = 'viaje_now_step_v1';

  let stampedIds = new Set(JSON.parse(localStorage.getItem(STAMPS_KEY) || '[]'));
  let favFoodNames = new Set(JSON.parse(localStorage.getItem(FAV_FOOD_KEY) || '[]'));

  let activeTabId = 'revista';
  let currentDestFilter = 'all';
  let currentFoodFilter = 'all';
  let cafeOnlyMode = false;
  let currentTicketFilter = 'Todos';
  let currentMapsCityFilter = 'all';
  let currentMapProvider = 'google';
  let currentPlace = TRIP_DATA.places[0];
  let currentLang = 'it';
  let currentPhraseCat = 'Todas';
  let selectedCoffee = TRIP_DATA.coffeeGuide[1];
  let footerQuoteIdx = 0;
  let peekDirIdx = 0;
  let peekCharIdx = 0;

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
    hideCharPeek();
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
  // FASE 5 (9): MONIGOTE ANIMADO PUNTUAL (IZQ / DER / ABAJO)
  // =========================================================
  const charPeekPop = document.getElementById('charPeekPop');
  const charPeekAvatar = document.getElementById('charPeekAvatar');
  const charPeekName = document.getElementById('charPeekName');
  const charPeekQuote = document.getElementById('charPeekQuote');
  const closeCharPeekBtn = document.getElementById('closeCharPeekBtn');
  const peekDirections = ['enter-left', 'enter-right', 'enter-bottom'];
  const peekEligible = FAMILY_CAST.filter(m => !m.isPending);

  function hideCharPeek() {
    clearTimeout(charPeekPop._t);
    charPeekPop.hidden = true;
    charPeekPop.classList.remove('enter-left', 'enter-right', 'enter-bottom');
  }

  function triggerCharPeek(specificId = null) {
    // No solapar con el aviso de voz si está abierto
    if (voiceBar.classList.contains('show')) return;
    const member = specificId
      ? FAMILY_CAST.find(m => m.id === specificId)
      : peekEligible[peekCharIdx++ % peekEligible.length];
    if (!member) return;

    const dir = peekDirections[peekDirIdx++ % peekDirections.length];
    charPeekAvatar.innerHTML = getCharacterSVG(member.id);
    charPeekName.textContent = member.name;
    charPeekQuote.textContent = member.fixedQuote;

    charPeekPop.classList.remove('enter-left', 'enter-right', 'enter-bottom');
    charPeekPop.hidden = false;
    void charPeekPop.offsetWidth;
    charPeekPop.classList.add(dir);

    clearTimeout(charPeekPop._t);
    charPeekPop._t = setTimeout(() => hideCharPeek(), 5200);
  }

  closeCharPeekBtn.addEventListener('click', () => {
    SoundFX.click();
    hideCharPeek();
  });

  // =========================================================
  // BOTONES FIJOS DE CABECERA: CITYMAPPER Y GOOGLE MAPS (CONTEXTUALES)
  // =========================================================
  const headerCmLink = document.getElementById('headerCitymapperLink');
  const headerGmLink = document.getElementById('headerGoogleMapsLink');

  function getContextualPlace() {
    const cityDefaultPlaceId = {
      trieste: 'forvm',
      liubliana: 'occidental',
      bled: 'bled',
      venecia: 'piazzale'
    };

    if (activeTabId === 'maps') {
      return currentPlace;
    }
    if (activeTabId === 'comer' && cityDefaultPlaceId[currentFoodFilter]) {
      const id = currentFoodFilter === 'venecia' ? 'tonolo' : cityDefaultPlaceId[currentFoodFilter];
      return TRIP_DATA.places.find(p => p.id === id) || null;
    }
    if (activeTabId === 'ruta') {
      const step = getActiveStep();
      return TRIP_DATA.places.find(p => p.id === step.placeId) || null;
    }
    if (activeTabId === 'billetes') {
      const step = getActiveStep();
      const hotelId = step.cityKey === 'trieste' ? 'forvm' : (step.cityKey === 'venecia' ? 'tsf' : 'occidental');
      return TRIP_DATA.places.find(p => p.id === hotelId) || null;
    }
    if (activeTabId === 'revista' && cityDefaultPlaceId[currentDestFilter]) {
      return TRIP_DATA.places.find(p => p.id === cityDefaultPlaceId[currentDestFilter]) || null;
    }
    return null;
  }

  function updateHeaderMapLinks() {
    if (!headerCmLink || !headerGmLink) return;
    const place = getContextualPlace();

    if (place) {
      headerGmLink.href = buildGoogleMapsUrl(`${place.name}, ${place.address}`);
      headerGmLink.title = `Abrir Google Maps: ${place.name}`;
      headerGmLink.setAttribute('aria-label', `Abrir Google Maps con destino ${place.name}`);

      if (place.citymapper) {
        headerCmLink.href = buildCitymapperUrl(place.lat, place.lon, place.name, place.address);
        headerCmLink.title = `Abrir Citymapper: ${place.name}`;
        headerCmLink.setAttribute('aria-label', `Abrir Citymapper con destino ${place.name}`);
      } else {
        headerCmLink.href = 'https://citymapper.com/webapp';
        headerCmLink.title = 'Abrir Citymapper en tu ubicación actual';
        headerCmLink.setAttribute('aria-label', 'Abrir Citymapper en tu ubicación actual');
      }
    } else {
      headerGmLink.href = 'https://www.google.com/maps/@?api=1&map_action=map';
      headerGmLink.title = 'Abrir Google Maps en tu ubicación actual';
      headerGmLink.setAttribute('aria-label', 'Abrir Google Maps en tu ubicación actual');

      headerCmLink.href = 'https://citymapper.com/webapp';
      headerCmLink.title = 'Abrir Citymapper en tu ubicación actual';
      headerCmLink.setAttribute('aria-label', 'Abrir Citymapper en tu ubicación actual');
    }
  }

  // =========================================================
  // FASE 5 (11): SONIDO CLARO (NUNCA SILENCIADO SIN AVISAR)
  // =========================================================
  const soundBtn = document.getElementById('soundToggleBtn');
  function syncSoundBtn() {
    const on = SoundFX.isEnabled();
    soundBtn.classList.toggle('is-muted', !on);
    soundBtn.setAttribute('aria-pressed', String(on));
    if (on) {
      soundBtn.textContent = '🔊 Sonido';
      soundBtn.setAttribute('aria-label', 'Sonido activado. Toca para apagar');
    } else {
      soundBtn.textContent = '🔇 Sonido apagado, toca para activar';
      soundBtn.setAttribute('aria-label', 'Sonido apagado, toca para activar');
    }
  }
  syncSoundBtn();
  soundBtn.addEventListener('click', () => {
    const nowOn = SoundFX.toggle();
    syncSoundBtn();
    showSingleNotice(nowOn ? '🔊 Sonido activado' : '🔇 Sonido apagado, toca arriba para activar', 2800);
  });

  // =========================================================
  // SÍNTESIS DE VOZ
  // =========================================================
  function speak(text, lang = 'es-ES', btnEl = null, labelNotice = null) {
    SoundFX.click();
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      showSingleNotice(labelNotice || text, 3500);
      return;
    }
    window.speechSynthesis.cancel();
    document.querySelectorAll('.speaking').forEach(b => b.classList.remove('speaking'));
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = lang.startsWith('es') ? 0.96 : 0.88;
    if (btnEl) btnEl.classList.add('speaking');
    if (labelNotice) showSingleNotice(`🔊 ${labelNotice}`, 5500);

    utter.onend = () => { if (btnEl) btnEl.classList.remove('speaking'); };
    utter.onerror = () => { if (btnEl) btnEl.classList.remove('speaking'); };
    window.speechSynthesis.speak(utter);
  }

  function playFamilyFixedPhrase(charId) {
    if (charId === 'rosa') {
      speak('Si tiene más de cuatro con cinco estrellas y buenas reseñas, entramos seguro. Qué ganas de Tonolo en Venecia.', 'es-ES', null, 'Mamá Rosa');
      return;
    }
    if (charId === 'javier') {
      speak('Horarios, hoteles y conexiones bajo control. Solo nos queda disfrutar sin prisas.', 'es-ES', null, 'Papá Javier');
      return;
    }
    const member = FAMILY_CAST.find(m => m.id === charId);
    if (!member) return;
    if (member.isPending) {
      SoundFX.click();
      showSingleNotice(`${member.name}: frase pendiente`, 3200);
      return;
    }
    speak(member.spokenText, 'es-ES', null, `${member.name}: ${member.fixedQuote}`);
  }

  // =========================================================
  // FASE 2: MODO «HOY / AHORA» (CON localStorage Y SIN GEOLOCALIZACIÓN)
  // =========================================================
  function getTodayTripDateISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function isWithinTripDates(iso) {
    return iso >= '2027-01-11' && iso <= '2027-01-14';
  }

  function loadInitialNowStepIdx() {
    const saved = localStorage.getItem(NOW_STEP_KEY);
    if (saved !== null) {
      const parsed = parseInt(saved, 10);
      if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= TRIP_DATA.nowSteps.length) {
        return parsed;
      }
    }
    const todayISO = getTodayTripDateISO();
    if (isWithinTripDates(todayISO)) {
      const matchIdx = TRIP_DATA.nowSteps.findIndex(s => s.dateISO === todayISO);
      if (matchIdx >= 0) return matchIdx;
    }
    return 0;
  }

  let nowStepIdx = loadInitialNowStepIdx();

  function getActiveStep() {
    if (nowStepIdx >= TRIP_DATA.nowSteps.length) {
      return TRIP_DATA.nowSteps[TRIP_DATA.nowSteps.length - 1];
    }
    return TRIP_DATA.nowSteps[nowStepIdx];
  }

  function renderHoyAhora() {
    const todayISO = getTodayTripDateISO();
    const inTrip = isWithinTripDates(todayISO);
    const total = TRIP_DATA.nowSteps.length;
    const badgeEl = document.getElementById('hoyModeBadge');
    const dayEl = document.getElementById('hoyDayHeading');
    const progEl = document.getElementById('hoyProgressPill');
    const timeEl = document.getElementById('hoyTimeHint');
    const titleEl = document.getElementById('hoyStepTitle');
    const detailEl = document.getElementById('hoyStepDetail');
    const arrivedBtn = document.getElementById('btnArrivedNow');
    const prevBtn = document.getElementById('btnPrevNow');
    const resetBtn = document.getElementById('btnResetNow');
    const moodHint = document.getElementById('moodContextHint');

    if (nowStepIdx >= total) {
      badgeEl.textContent = '✓ Viaje completado';
      badgeEl.classList.add('is-today');
      dayEl.textContent = '¡Bienvenidos de vuelta a Valencia!';
      progEl.textContent = `${total} de ${total} pasos`;
      timeEl.textContent = '11 – 14 enero 2027 · ¡Objetivo cumplido!';
      titleEl.textContent = 'Habéis completado todos los pasos del itinerario';
      detailEl.textContent = 'Esperamos que hayáis disfrutado muchísimo de Trieste, Liubliana, Lago Bled y Venecia.';
      arrivedBtn.hidden = true;
      prevBtn.hidden = false;
      resetBtn.hidden = false;
      moodHint.textContent = 'Accesos rápidos directos para vuestro último tramo en Venecia:';
      return;
    }

    const step = TRIP_DATA.nowSteps[nowStepIdx];
    const cityNames = { trieste: 'Trieste', liubliana: 'Liubliana', bled: 'Lago Bled', venecia: 'Venecia' };

    if (inTrip) {
      badgeEl.textContent = 'Hoy / Ahora · En marcha';
      badgeEl.classList.add('is-today');
    } else {
      badgeEl.textContent = 'Hoy / Ahora · Próximo paso';
      badgeEl.classList.remove('is-today');
    }

    dayEl.textContent = step.dayLabel;
    progEl.textContent = `Paso ${nowStepIdx + 1} de ${total}`;
    timeEl.textContent = step.timeHint;
    titleEl.textContent = step.title;
    detailEl.textContent = step.detail;

    arrivedBtn.hidden = false;
    arrivedBtn.textContent = nowStepIdx === total - 1 ? '✓ Ya hemos llegado a Valencia' : '✓ Ya hemos llegado';
    prevBtn.hidden = nowStepIdx === 0;
    resetBtn.hidden = nowStepIdx === 0;
    moodHint.textContent = `Ajustado automáticamente a vuestra etapa actual (${cityNames[step.cityKey]}):`;
  }

  document.getElementById('btnArrivedNow').addEventListener('click', () => {
    SoundFX.stamp();
    nowStepIdx = Math.min(TRIP_DATA.nowSteps.length, nowStepIdx + 1);
    localStorage.setItem(NOW_STEP_KEY, String(nowStepIdx));
    renderHoyAhora();
    renderMapsSection();
    updateHeaderMapLinks();
    triggerCharPeek();
  });

  document.getElementById('btnPrevNow').addEventListener('click', () => {
    SoundFX.click();
    nowStepIdx = Math.max(0, nowStepIdx - 1);
    localStorage.setItem(NOW_STEP_KEY, String(nowStepIdx));
    renderHoyAhora();
    renderMapsSection();
    updateHeaderMapLinks();
  });

  document.getElementById('btnResetNow').addEventListener('click', () => {
    SoundFX.click();
    nowStepIdx = 0;
    localStorage.setItem(NOW_STEP_KEY, '0');
    renderHoyAhora();
    renderMapsSection();
    updateHeaderMapLinks();
    showSingleNotice('Itinerario reiniciado al primer paso del Día 1.', 2600);
  });

  // =========================================================
  // FASE 5 (10): BOTONES DE ÁNIMO CON ACCIÓN REAL
  // =========================================================
  document.querySelectorAll('[data-mood-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      SoundFX.open();
      const action = btn.dataset.moodAction;
      const step = getActiveStep();

      if (action === 'tired') {
        switchTab('ruta', `route-day-${step.dayKey}`);
        setTimeout(() => {
          const card = document.getElementById(`route-day-${step.dayKey}`);
          if (card) {
            card.classList.add('highlight-focus');
            setTimeout(() => card.classList.remove('highlight-focus'), 3200);
          }
        }, 120);
        showSingleNotice(`🛋️ Descanso y Plan B para el Día ${step.dayIndex}`, 3500);
      } else if (action === 'hungry') {
        currentFoodFilter = step.cityKey;
        cafeOnlyMode = false;
        renderFoodSection();
        switchTab('comer');
        showSingleNotice('🍽️ Restaurantes con mejores reseñas para vuestra ciudad actual', 3200);
      } else if (action === 'coffee') {
        currentFoodFilter = step.cityKey;
        cafeOnlyMode = true;
        renderFoodSection();
        switchTab('comer');
        showSingleNotice('☕ Mostrando cafeterías y pastelerías de vuestra ciudad actual', 3200);
      } else if (action === 'lost') {
        openPlaceInMap(step.placeId);
        showSingleNotice('🧭 Ubicación de hoy abierta en Maps', 3200);
      }
    });
  });

  // =========================================================
  // MONTAR MONIGOTES DE CUERPO COMPLETO Y FRASES FIJAS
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

    // Grid de los 6 familiares con frases fijas exactas
    const castGrid = document.getElementById('familyCastGrid');
    castGrid.innerHTML = FAMILY_CAST.map(member => `
      <article class="family-member-card" style="background:${member.cardBg};" data-member-id="${member.id}" role="button" tabindex="0" aria-label="${member.isPending ? `${member.name}, frase pendiente` : `Tocar para escuchar a ${member.name}`}">
        <div class="fam-card-header">
          <div class="fam-name-tag">${member.name}</div>
          <div class="fam-role-tag">${member.role}</div>
        </div>
        <div class="fam-fixed-bubble ${member.isPending ? 'is-pending' : ''}">${member.fixedQuote}</div>
        <div class="fam-body-stage">${getCharacterSVG(member.id)}</div>
        <span class="fam-voice-hint">${member.isPending ? '⏳ Frase pendiente' : '🔊 Tocar para escuchar'}</span>
      </article>
    `).join('');

    castGrid.querySelectorAll('.family-member-card').forEach(card => {
      const onActivate = () => {
        card.classList.remove('bounce');
        void card.offsetWidth;
        card.classList.add('bounce');
        playFamilyFixedPhrase(card.dataset.memberId);
      };
      card.addEventListener('click', onActivate);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onActivate();
        }
      });
    });

    // Coro de los 8 monigotes en el footer (mismas frases fijas)
    const allEight = [
      { id: 'rosa', label: 'Rosa' },
      { id: 'javier', label: 'Javier' },
      { id: 'inma', label: 'Inma' },
      { id: 'jorge', label: 'Jorge' },
      { id: 'victor', label: 'Víctor' },
      { id: 'ana', label: 'Ana' },
      { id: 'valeria', label: 'Valeria' },
      { id: 'macarena', label: 'Macarena' }
    ];
    const chorus = document.getElementById('footerChorusLine');
    chorus.innerHTML = allEight.map(c => `
      <div class="chorus-member" role="button" tabindex="0" data-char-id="${c.id}" aria-label="Escuchar a ${c.label}">
        <span>${c.label}</span>
        ${getCharacterSVG(c.id)}
      </div>
    `).join('');

    // Delegación común para todos los monigotes con data-char-id
    document.querySelectorAll('[data-char-id]').forEach(el => {
      const activate = () => playFamilyFixedPhrase(el.dataset.charId);
      el.addEventListener('click', activate);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  // Tarjetas grandes de Rosa y Javier
  const momCard = document.getElementById('momCard');
  const dadCard = document.getElementById('dadCard');
  function bounceAndPlay(el, id) {
    el.classList.remove('bounce');
    void el.offsetWidth;
    el.classList.add('bounce');
    playFamilyFixedPhrase(id);
  }
  momCard.addEventListener('click', () => bounceAndPlay(momCard, 'rosa'));
  momCard.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bounceAndPlay(momCard, 'rosa'); } });
  dadCard.addEventListener('click', () => bounceAndPlay(dadCard, 'javier'));
  dadCard.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bounceAndPlay(dadCard, 'javier'); } });

  // Logo de cabecera: vuelve a Inicio
  document.getElementById('parentsLogoBtn').addEventListener('click', () => switchTab('revista'));

  // Seguimiento suave de ojos y parpadeo (respetando prefers-reduced-motion)
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reducedMotionQuery.matches) {
    window.addEventListener('mousemove', (e) => {
      const dx = Math.max(-4, Math.min(4, ((e.clientX / window.innerWidth) * 2 - 1) * 4));
      const dy = Math.max(-3, Math.min(3, ((e.clientY / window.innerHeight) * 2 - 1) * 3));
      document.querySelectorAll('.pupil-track').forEach(p => {
        p.style.transform = `translate(${dx}px, ${dy}px)`;
      });
    });
    setInterval(() => {
      document.querySelectorAll('.eye-group').forEach(g => {
        g.classList.add('blink');
        setTimeout(() => g.classList.remove('blink'), 230);
      });
    }, 4200);
  }

  // Resúmenes hablados de Vuelos y Hoteles (SIN localizadores ni asientos)
  document.getElementById('askDadFlightsBtn').addEventListener('click', (e) => {
    const speech = 'Resumen de vuelos: volamos el lunes once de enero de Valencia a Trieste a las nueve y veinte, con llegada a las once y treinta y cinco. Y volvemos el jueves catorce desde Venecia Treviso a las nueve y cuarto de la noche. Ambos vuelos están confirmados con embarque prioritario y dos piezas de mano por persona. Los localizadores van en vuestra carpeta privada.';
    speak(speech, 'es-ES', e.currentTarget, 'Resumen de vuelos (sin códigos privados)');
  });

  document.getElementById('askMomHotelsBtn').addEventListener('click', (e) => {
    const speech = 'Trucos para los hoteles: en Trieste dormimos una noche en Forum Bijoux Rooms; para abrir el portal pulsad el botón exterior del portero, hay siete escalones antes del ascensor y en recepción solo aceptan tarjeta. En Liubliana dormimos dos noches en el Occidental de Barceló; recordad llevar la misma tarjeta física con la que se hizo la reserva.';
    speak(speech, 'es-ES', e.currentTarget, 'Trucos prácticos de los hoteles');
  });

  // Frases del footer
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
  // PARALLAX Y NAVEGACIÓN (6 PESTAÑAS)
  // =========================================================
  function updateParallax() {
    if (reducedMotionQuery.matches) return;
    const vh = window.innerHeight;
    document.querySelectorAll('[data-parallax-band]').forEach(band => {
      const rect = band.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const centerOffset = (rect.top + rect.height / 2) - vh / 2;
      band.querySelectorAll('[data-speed]').forEach(el => {
        const speed = parseFloat(el.dataset.speed || '0.1');
        el.style.transform = `translate3d(0, ${(centerOffset * speed).toFixed(1)}px, 0)`;
      });
    });
  }
  window.addEventListener('scroll', () => requestAnimationFrame(updateParallax), { passive: true });

  function switchTab(tabId, scrollTargetId = null) {
    activeTabId = tabId;
    SoundFX.page();
    hideSingleNotice(true);
    hideCharPeek();
    document.querySelectorAll('.hs-nav-btn, #headerMapsBtn').forEach(b => {
      const active = b.dataset.tab === tabId;
      b.classList.toggle('active', active);
      if (active) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabId}`));
    updateHeaderMapLinks();

    if (scrollTargetId) {
      setTimeout(() => {
        const target = document.getElementById(scrollTargetId);
        if (target) target.scrollIntoView({ behavior: reducedMotionQuery.matches ? 'auto' : 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotionQuery.matches ? 'auto' : 'smooth' });
    }

    // Entrada puntual de monigote al entrar a Ruta, Comer o Billetes (sin tapar botones)
    if (tabId === 'ruta' || tabId === 'comer' || tabId === 'tickets') {
      setTimeout(() => triggerCharPeek(), 350);
    }
    setTimeout(updateParallax, 80);
  }

  document.querySelectorAll('.hs-nav-btn, #headerMapsBtn').forEach(btn => {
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
    document.getElementById('closeModalBtn').focus();
  }

  function closeArticleModal() {
    hideSingleNotice(true);
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('closeModalBtn').addEventListener('click', () => { SoundFX.click(); closeArticleModal(); });
  modal.addEventListener('click', (e) => { if (e.target === modal) closeArticleModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeArticleModal(); });
  document.getElementById('modalSpeakBtn').addEventListener('click', (e) => {
    if (activeModalArticle) speak(activeModalArticle.audioguide, 'es-ES', e.currentTarget, `Audioguía: ${activeModalArticle.city}`);
  });
  document.getElementById('modalMapBtn').addEventListener('click', () => {
    if (activeModalArticle) openPlaceInMap(activeModalArticle.mapPlaceId);
    closeArticleModal();
  });

  function openPlaceInMap(placeId) {
    const found = TRIP_DATA.places.find(p => p.id === placeId);
    if (found) {
      currentPlace = found;
      renderMapPlaces();
      updateMapFrame();
    }
    switchTab('maps', 'helpMapSection');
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
        updateHeaderMapLinks();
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
      const card = document.createElement('article');
      card.className = 'hs-zone-card';
      card.innerHTML = `
        <div class="hs-zone-photo">
          <img src="${art.image}" alt="${art.city}: ${art.title}" loading="lazy" />
          <span class="hs-zone-badge">${art.ribbon}</span>
          <span class="hs-zone-sticker">${art.sticker}</span>
        </div>
        <div class="hs-zone-body">
          <div>
            <span class="hs-eyebrow-accent">${art.city}</span>
            <h3>${art.title}</h3>
            <p class="hs-text-muted">${art.desc}</p>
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
  // FASE 3: RUTA UNIFORME (7 BLOQUES POR DÍA) + TONOLO + RELOJ
  // =========================================================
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
        <button type="button" class="hs-action-btn bg-dark-btn btn-tonolo-map">🗺️ Ver en Maps</button>
      </div>
    `;
  }

  function renderTimeline() {
    const container = document.getElementById('missionsTimeline');
    container.innerHTML = '';

    TRIP_DATA.daysOverview.forEach((day, idx) => {
      const isDone = stampedIds.has(day.id);
      const item = document.createElement('article');
      item.id = `route-day-${day.dayKey}`;
      item.className = `hs-stage-item ${isDone ? 'done' : ''}`;
      item.innerHTML = `
        <div class="hs-stage-head">
          <span class="hs-stage-day">${day.dayNum} · ${day.place}</span>
          <button class="hs-action-btn ${isDone ? 'bg-dark-btn' : 'bg-yellow-btn'}" data-stamp-id="${day.id}" style="padding:9px 16px; font-size:0.88rem;">
            ${isDone ? `✓ ${day.stampText}` : 'Marcar día completado'}
          </button>
        </div>

        <h3 style="font-family:var(--font-display); font-size:1.35rem; margin:0 0 6px;">${day.title}</h3>

        <div class="route-uniform-grid">
          <div class="route-info-box route-box-full">
            <strong>🚌 Traslado</strong>
            ${day.traslado}
          </div>
          <div class="route-info-box">
            <strong>🧳 Maletas</strong>
            ${day.maletas}
          </div>
          <div class="route-info-box">
            <strong>🍽️ Comida</strong>
            ${day.comida}
          </div>
          <div class="route-info-box route-box-rest">
            <strong>🛋️ Descanso</strong>
            ${day.descanso}
          </div>
          <div class="route-info-box route-box-limit">
            <strong>⏰ Hora límite</strong>
            ${day.horaLimite}
          </div>
          <div class="route-info-box route-box-full route-box-planb">
            <strong>🚨 Plan B</strong>
            ${day.planB}
          </div>
        </div>

        <div class="day-money-grid">
          <div class="money-pill-box money-paid">
            <strong>✅ Ya pagado</strong>
            ${day.paid}
          </div>
          <div class="money-pill-box money-paythere">
            <strong>💳 Por pagar allí</strong>
            ${day.payThere}
          </div>
          <div class="money-pill-box money-carry">
            <strong>🎒 Llevar a mano</strong>
            ${day.carry}
          </div>
        </div>
      `;
      container.appendChild(item);
    });

    document.getElementById('stampsCount').textContent = `${stampedIds.size} / ${TRIP_DATA.daysOverview.length}`;
    const routeHostMsg = document.getElementById('routeHostMsg');
    if (stampedIds.size === 0) {
      routeHostMsg.textContent = 'Cada día incluye traslado, maletas, comida, descanso, hora límite, Plan B y pagado/por pagar.';
    } else if (stampedIds.size === TRIP_DATA.daysOverview.length) {
      routeHostMsg.textContent = '🎉 ¡Los 4 días completados! Toda la familia os espera con los brazos abiertos.';
    } else {
      routeHostMsg.textContent = `¡Ya lleváis ${stampedIds.size} de ${TRIP_DATA.daysOverview.length} días marcados como completados!`;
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
          triggerCharPeek();
        }
        localStorage.setItem(STAMPS_KEY, JSON.stringify([...stampedIds]));
        renderTimeline();
      });
    });

    // Bloque propio Homenaje a Rosa (Tonolo)
    const tonoloBlock = document.getElementById('tonoloRouteBlock');
    tonoloBlock.innerHTML = renderTonoloCardHTML();
    tonoloBlock.querySelector('.btn-tonolo-map')?.addEventListener('click', () => openPlaceInMap('tonolo'));

    // Bloque Día 4 con reloj + Plan B
    const clockBlock = document.getElementById('day4ClockBlock');
    clockBlock.innerHTML = `
      <span class="hs-eyebrow-accent">Día 4 · Jueves 14 enero · Línea de tiempo</span>
      <h2 class="hs-title-dark">Día 4 paso a paso (y Plan B)</h2>
      <p class="hs-text-muted">Horarios confirmados y tramos con hora exacta pendiente de confirmar marcados con claridad:</p>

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
  // FASE 4: SECCIÓN BILLETES Y TOURS
  // =========================================================
  function renderTicketsSection() {
    const cats = ['Todos', 'Transporte', 'Tours'];
    const filterBar = document.getElementById('ticketsFilterBar');
    filterBar.innerHTML = cats.map(c =>
      `<button class="hs-filter-pill ${c === currentTicketFilter ? 'active' : ''}" data-tf="${c}">${c}</button>`
    ).join('');

    filterBar.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        SoundFX.click();
        currentTicketFilter = b.dataset.tf;
        renderTicketsSection();
      });
    });

    const list = currentTicketFilter === 'Todos'
      ? TRIP_DATA.ticketsAndTours
      : TRIP_DATA.ticketsAndTours.filter(t => t.category === currentTicketFilter);

    const container = document.getElementById('ticketsContainer');
    container.innerHTML = list.map(t => `
      <article class="ticket-card ${t.statusType === 'warning' ? 'is-warning' : ''}">
        <div>
          <div class="ticket-top-badges">
            <span class="hs-eyebrow-accent" style="margin:0;">${t.dayTag}</span>
            <span class="ticket-status-pill ${t.statusType}">${t.status}</span>
          </div>
          <h3 style="font-family:var(--font-display); font-size:1.25rem; margin:8px 0;">${t.title}</h3>
          <div class="ticket-duration">${t.duration}</div>
          <p class="hs-text-muted" style="margin:10px 0 0;">${t.desc}</p>
        </div>
        <a href="${t.url}" target="_blank" rel="noopener" class="hs-action-btn ${t.statusType === 'warning' ? 'bg-soft-btn' : 'bg-flame-btn'}">
          ${t.btnLabel}
        </a>
      </article>
    `).join('');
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
  // TAB 4: COMER (CON SPOTLIGHT DE TONOLO + FILTRO CAFÉS)
  // =========================================================
  document.getElementById('clearCafeFilterBtn').addEventListener('click', () => {
    SoundFX.click();
    cafeOnlyMode = false;
    renderFoodSection();
  });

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
        cafeOnlyMode = false;
        renderFoodSection();
        updateHeaderMapLinks();
      });
    });

    document.getElementById('cafeOnlyNotice').hidden = !cafeOnlyMode;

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
    if (cafeOnlyMode) {
      list = list.filter(item => item.isCafe);
    }

    const container = document.getElementById('foodContainer');
    if (list.length === 0) {
      container.innerHTML = `<div class="hs-notice">No hay sitios en este filtro todavía. Probad a quitar el filtro o a guardar favoritos con ♥.</div>`;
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
  // SECCIÓN MAPS (VOLVER AL HOTEL, DESTINOS, TAXISTA Y MAPA INCRUSTADO)
  // =========================================================
  function buildGoogleMapsUrl(destinationText) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destinationText)}`;
  }

  function buildCitymapperUrl(lat, lon, name, address) {
    return `https://citymapper.com/directions?endcoord=${encodeURIComponent(`${lat},${lon}`)}&endname=${encodeURIComponent(name)}&endaddress=${encodeURIComponent(address)}`;
  }

  function renderMapsSection() {
    // 1. Tarjeta «Volver al hotel» de la ciudad actual
    const step = getActiveStep();
    const hotelCard = document.getElementById('mapsBackToHotelCard');
    let targetPlace;
    let kickerText;
    let titleText;
    let descText;

    if (step.cityKey === 'trieste') {
      targetPlace = TRIP_DATA.places.find(p => p.id === 'forvm');
      kickerText = 'Hotel de hoy · Trieste';
      titleText = '🏨 Volver al hotel en Trieste';
      descText = `${targetPlace.name} · ${targetPlace.address}`;
    } else if (step.cityKey === 'liubliana' || step.cityKey === 'bled') {
      targetPlace = TRIP_DATA.places.find(p => p.id === 'occidental');
      kickerText = step.cityKey === 'bled' ? 'Hotel de esta noche · Liubliana' : 'Hotel de hoy · Liubliana';
      titleText = '🏨 Volver al hotel en Liubliana';
      descText = `${targetPlace.name} · ${targetPlace.address}`;
    } else {
      targetPlace = TRIP_DATA.places.find(p => p.id === 'piazzale');
      kickerText = 'Punto base de hoy · Venecia (Día 4)';
      titleText = '🧳 Volver a Piazzale Roma (Maletas y bus ATVO)';
      descText = 'Piazzale Roma, 30135 Venezia (consignas y bus ATVO de 45 min a Treviso)';
    }

    const gUrl = buildGoogleMapsUrl(`${targetPlace.name}, ${targetPlace.address}`);
    const cmUrl = targetPlace.citymapper
      ? buildCitymapperUrl(targetPlace.lat, targetPlace.lon, targetPlace.name, targetPlace.address)
      : null;

    hotelCard.innerHTML = `
      <div>
        <span class="hs-eyebrow-accent">${kickerText}</span>
        <h3 class="maps-quick-title">${titleText}</h3>
        <p class="hs-text-muted" style="margin:4px 0 12px;">${descText}</p>
      </div>
      <div class="maps-btn-row">
        <a href="${gUrl}" target="_blank" rel="noopener" class="hs-action-btn bg-flame-btn">🗺️ Google Maps ↗</a>
        ${cmUrl ? `<a href="${cmUrl}" target="_blank" rel="noopener" class="hs-action-btn bg-citymapper-btn">🟢 Citymapper ↗</a>` : ''}
      </div>
      ${!cmUrl ? `<p class="maps-coverage-note">Citymapper no cubre esta ciudad; usad Google Maps.</p>` : ''}
    `;

    // 2. Filtros y destinos del viaje por día/ciudad
    const cityFilters = [
      { id: 'all', label: `Todos (${TRIP_DATA.places.length})` },
      { id: 'trieste', label: 'Día 1 · Trieste' },
      { id: 'liubliana', label: 'Día 2 · Liubliana' },
      { id: 'bled', label: 'Día 3 · Lago Bled' },
      { id: 'venecia', label: 'Día 4 · Venecia (con Citymapper)' }
    ];
    const filterBar = document.getElementById('mapsCityFilterBar');
    filterBar.innerHTML = cityFilters.map(f =>
      `<button class="hs-filter-pill ${f.id === currentMapsCityFilter ? 'active' : ''}" data-mcf="${f.id}">${f.label}</button>`
    ).join('');
    filterBar.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        SoundFX.click();
        currentMapsCityFilter = b.dataset.mcf;
        renderMapsSection();
      });
    });

    const filteredPlaces = currentMapsCityFilter === 'all'
      ? TRIP_DATA.places
      : TRIP_DATA.places.filter(p => p.cityKey === currentMapsCityFilter);

    const destGrid = document.getElementById('mapsDestinationsGrid');
    destGrid.innerHTML = filteredPlaces.map(p => {
      const destGoogle = buildGoogleMapsUrl(`${p.name}, ${p.address}`);
      const destCm = p.citymapper ? buildCitymapperUrl(p.lat, p.lon, p.name, p.address) : null;
      return `
        <article class="maps-dest-card">
          <div>
            <span class="hs-eyebrow-accent">${p.cityLabel}</span>
            <h3 style="font-family:var(--font-display); font-size:1.22rem; margin:4px 0 4px;">${p.name}</h3>
            <p class="maps-dest-addr">📍 ${p.address}</p>
            ${!destCm ? `<p class="maps-coverage-note">Solo Google Maps (Citymapper no cubre esta zona)</p>` : ''}
          </div>
          <div class="maps-btn-row">
            <a href="${destGoogle}" target="_blank" rel="noopener" class="hs-action-btn bg-flame-btn">🗺️ Google Maps ↗</a>
            ${destCm ? `<a href="${destCm}" target="_blank" rel="noopener" class="hs-action-btn bg-citymapper-btn">🟢 Citymapper ↗</a>` : ''}
          </div>
        </article>
      `;
    }).join('');

    // 3. Direcciones de cada hotel en texto grande e idioma local (Modo taxista)
    const taxiGrid = document.getElementById('mapsTaxiHotelsGrid');
    taxiGrid.innerHTML = TRIP_DATA.taxiHotels.map(h => {
      const hGoogle = buildGoogleMapsUrl(`${h.hotelName}, ${h.localAddress}`);
      return `
        <article class="taxi-card">
          <div>
            <span class="hs-eyebrow-accent">${h.langTag}</span>
            <h3 class="taxi-hotel-name">${h.hotelName}</h3>
          </div>
          <div class="taxi-big-address">${h.localAddress}</div>
          <p class="taxi-local-phrase">🚕 ${h.taxiPhrase}</p>
          <div class="maps-btn-row">
            <a href="${hGoogle}" target="_blank" rel="noopener" class="hs-action-btn bg-flame-btn">🗺️ Google Maps ↗</a>
            <button type="button" class="hs-action-btn bg-soft-btn taxi-copy-btn" data-copy="${h.localAddress}">📋 Copiar dirección</button>
          </div>
        </article>
      `;
    }).join('');

    taxiGrid.querySelectorAll('.taxi-copy-btn').forEach(btn => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy));
    });
  }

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
    document.getElementById('externalGoogleLink').href = buildGoogleMapsUrl(`${currentPlace.name}, ${currentPlace.address}`);

    const cmLink = document.getElementById('externalCitymapperLink');
    if (currentPlace.citymapper) {
      cmLink.hidden = false;
      cmLink.href = buildCitymapperUrl(currentPlace.lat, currentPlace.lon, currentPlace.name, currentPlace.address);
    } else {
      cmLink.hidden = true;
      cmLink.removeAttribute('href');
    }
    updateHeaderMapLinks();

    mapOverlay.classList.remove('hidden');
    clearTimeout(mapFallbackTimer);
    if (!navigator.onLine) {
      document.getElementById('mapLoadingAddr').textContent = `Sin conexión: usad la dirección de arriba (${currentPlace.address})`;
      return;
    }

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

  document.getElementById('copyPlaceAddrBtn').addEventListener('click', () => copyText(currentPlace.address));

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
  document.getElementById('translatorInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') translateInput(); });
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

  // --- ASISTENTE DEL VIAJE (DATOS UNIFICADOS Y PRIVACIDAD PROTEGIDA) ---
  function getBotReply(query) {
    const q = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    if ((q.includes('trieste') && q.includes('liubliana')) || q.includes('flixbus') || q.includes('tren')) {
      return '<strong>🚌 Tramo Trieste → Liubliana (Día 2):</strong><br>• <strong>Recomendado: FlixBus (1 h 20)</strong> · hora exacta pendiente de confirmar.<br>• <strong>Tren (09:03–12:00):</strong> lento, <strong>no recomendado</strong>.<br>Tenéis ambos enlaces en la pestaña <strong>Billetes</strong>.';
    }
    if (q.includes('tonolo') || q.includes('homenaje') || q.includes('pasteleria')) {
      return '<strong>🌸 Homenaje a Rosa · Pasticceria Tonolo (4.8★):</strong><br>• <strong>Dirección:</strong> Calle S. Pantalon 3764, Dorsoduro (a 10 min andando desde Piazzale Roma).<br>• <strong>Qué pedir:</strong> Espresso o cappuccino con <em>fritole</em> venecianas, milhojas de crema o <em>bignè</em>.';
    }
    if (q.includes('reloj') || q.includes('plan b') || q.includes('dia 4') || q.includes('venecia') || q.includes('treviso') || q.includes('consigna')) {
      return '<strong>⏰ Día 4 (Liubliana → Venecia → Treviso):</strong><br>• FlixBus Liubliana → Venecia Piazzale Roma (<strong>2 h 45 min</strong>, hora de salida pendiente de confirmar).<br>• Consignas en Piazzale Roma → <strong>Tonolo</strong> y Gran Canal.<br>• Bus directo ATVO a Treviso: <strong>17:30–18:15 (45 min)</strong>. Vuelo FR 7267 sale a las <strong>21:15</strong>.<br>• <strong>Plan B:</strong> Si perdéis el ATVO, siguiente ATVO, tren desde Santa Lucia a Treviso Centrale + taxi, o taxi directo.';
    }
    if (q.includes('bled')) {
      return '<strong>🏞️ Día 3 · Lago Bled:</strong> Autobús directo desde la estación central de Liubliana: <strong>1 h con margen (50 min de trayecto)</strong> (horario exacto pendiente de confirmar), o excursión guiada en Civitatis (pestaña <strong>Billetes</strong>). Parada dulce en <strong>Kavarna Park (4.5★)</strong>.';
    }
    if (q.includes('vuelo') || q.includes('avion') || q.includes('asiento') || q.includes('localizador')) {
      return '<strong>✈️ Vuelos (Reserva confirmada):</strong><br>• <strong>Ida (Lun 11 ene):</strong> Valencia 09:20 → Trieste 11:35 (FR 617).<br>• <strong>Regreso (Jue 14 ene):</strong> Venecia-Treviso 21:15 → Valencia 23:25 (FR 7267).<br>Por privacidad, localizadores y asientos van en vuestra <strong>carpeta privada / papel</strong>.';
    }
    if (q.includes('puerta') || q.includes('abrimos') || q.includes('escalon') || (q.includes('trieste') && q.includes('hotel')) || q.includes('forvm')) {
      return '<strong>🔑 Hotel Trieste (FORVM bijoux ROOMS · Via Valdirivo 30):</strong><br>• Reserva confirmada (localizador y PIN en carpeta privada).<br>• Pulsad el <strong>botón exterior del portero</strong> junto al nombre del hotel.<br>• Hay <strong>7 escalones</strong> antes del ascensor y en recepción solo aceptan tarjeta.';
    }
    if (q.includes('liubliana') && (q.includes('hotel') || q.includes('occidental') || q.includes('barcelo'))) {
      return '<strong>🏨 Hotel Liubliana (Occidental Ljubljana 4★ · Slovenska cesta 16):</strong><br>• Reserva confirmada para 2 noches (12 al 14 enero).<br>• Llevad la <strong>misma tarjeta física</strong> usada en la reserva y el código en la app de Barceló o en papel.';
    }
    return '¡Preguntadme lo que necesitéis! Puedo ayudaros con <strong>Trieste → Liubliana (FlixBus 1 h 20)</strong>, <strong>Lago Bled (1 h con margen, 50 min de trayecto)</strong>, <strong>Pasticceria Tonolo</strong>, el <strong>Día 4 (ATVO 17:30–18:15, 45 min)</strong> o los <strong>hoteles</strong>.';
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

  // =========================================================
  // FASE 6: REGISTRO PWA (SERVICE WORKER + AVISO SIN CONEXIÓN)
  // =========================================================
  const offlinePill = document.getElementById('offlineStatusPill');
  function updateOfflineIndicator(swReady = false) {
    if (!navigator.onLine) {
      offlinePill.hidden = false;
      offlinePill.textContent = '✈ Modo sin conexión · Guía lista';
    } else if (swReady || navigator.serviceWorker?.controller) {
      offlinePill.hidden = false;
      offlinePill.textContent = '✓ Disponible sin conexión';
    }
  }

  window.addEventListener('online', () => {
    updateOfflineIndicator(true);
    updateMapFrame();
  });
  window.addEventListener('offline', () => {
    updateOfflineIndicator(true);
    showSingleNotice('✈ Sin conexión: itinerario, traductor básico y emergencias siguen disponibles.', 4200);
  });

  if ('serviceWorker' in navigator) {
    let swReloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloaded) return;
      swReloaded = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
        reg.update().catch(() => {});
        if (reg.active || navigator.serviceWorker.controller) {
          updateOfflineIndicator(true);
        }
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' || worker.state === 'activated') {
              updateOfflineIndicator(true);
            }
          });
        });
      }).catch(() => {});
    });
  }

  // =========================================================
  // ENTRADILLA NAVIDEÑA EDITORIAL CON NIEVE INTERACTIVA EN CANVAS
  // =========================================================
  function initChristmasSplash() {
    const SPLASH_KEY = 'viaje_xmas_splash_opened_v1';
    const splashEl = document.getElementById('xmasSplashGate');
    const openBtn = document.getElementById('xmasOpenBtn');
    const canvas = document.getElementById('xmasSnowCanvas');
    if (!splashEl || !openBtn) return;

    let alreadyOpened = false;
    try {
      alreadyOpened = sessionStorage.getItem(SPLASH_KEY) === '1';
    } catch (_) {}

    if (alreadyOpened) {
      splashEl.remove();
      document.body.classList.remove('splash-open');
      return;
    }

    document.body.classList.add('splash-open');
    requestAnimationFrame(() => openBtn.focus());

    // --- Motor interactivo de copos de nieve + chispas doradas ---
    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    const flakes = [];
    const sparkles = [];
    const ctx = canvas ? canvas.getContext('2d') : null;

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createFlake(randomY = true) {
      const layer = Math.random(); // 0 = lejos, 1 = cerca
      const isGold = Math.random() < 0.16;
      const isCrystal = !isGold && layer > 0.72 && Math.random() < 0.45;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12 - Math.random() * 40,
        r: isGold ? (1.2 + Math.random() * 1.8) : (1.1 + layer * 3.1),
        vy: 0.32 + layer * 0.95,
        vx: (Math.random() - 0.5) * 0.3,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.008 + Math.random() * 0.015,
        driftAmp: 0.35 + layer * 0.65,
        alpha: isGold ? (0.45 + Math.random() * 0.45) : (0.25 + layer * 0.65),
        gold: isGold,
        crystal: isCrystal,
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.012
      };
    }

    function spawnSparkle(x, y, burst = false) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? (1.6 + Math.random() * 5.2) : (0.3 + Math.random() * 1.1);
      sparkles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 0.6 : 0.2),
        r: burst ? (1.4 + Math.random() * 2.6) : (1.0 + Math.random() * 1.6),
        life: 1,
        decay: burst ? (0.016 + Math.random() * 0.014) : (0.024 + Math.random() * 0.02),
        gold: Math.random() < 0.72
      });
    }

    function drawCrystal(c, x, y, r, rot, alpha) {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.strokeStyle = `rgba(255, 252, 245, ${alpha.toFixed(3)})`;
      c.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(0, -r * 1.75);
        c.stroke();
        c.rotate(Math.PI / 3);
      }
      c.restore();
    }

    function renderFrame(staticOnly = false) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const windBias = pointer.active ? ((pointer.x / Math.max(width, 1)) - 0.5) * 0.9 : 0;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!staticOnly) {
          f.driftPhase += f.driftSpeed;
          f.rot += f.rotSpeed;
          f.x += f.vx + Math.sin(f.driftPhase) * f.driftAmp + windBias * (f.r * 0.28);
          f.y += f.vy;

          // Interacción suave con el dedo / cursor (brisa radial)
          if (pointer.active) {
            const dx = f.x - pointer.x;
            const dy = f.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const radius = 125;
            if (distSq < radius * radius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / radius) * 2.4;
              f.x += (dx / dist) * force + pointer.vx * 0.08;
              f.y += (dy / dist) * force + pointer.vy * 0.06;
            }
          }

          if (f.y > height + 18) {
            f.y = -12;
            f.x = Math.random() * width;
          }
          if (f.x > width + 18) f.x = -12;
          if (f.x < -18) f.x = width + 12;
        }

        if (f.crystal) {
          drawCrystal(ctx, f.x, f.y, f.r, f.rot, f.alpha);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = f.gold
            ? `rgba(232, 193, 112, ${f.alpha.toFixed(3)})`
            : `rgba(255, 252, 246, ${f.alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // Dibujar chispas doradas del cursor y la explosión al abrir el sello
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.98;
        s.vy = s.vy * 0.98 + 0.03;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(244, 206, 122, ${s.life.toFixed(3)})`
          : `rgba(255, 253, 248, ${(s.life * 0.9).toFixed(3)})`;
        ctx.fill();
      }

      pointer.vx *= 0.85;
      pointer.vy *= 0.85;

      if (!staticOnly) {
        rafId = requestAnimationFrame(() => renderFrame(false));
      }
    }

    function onPointerMove(e) {
      const cx = e.clientX;
      const cy = e.clientY;
      if (pointer.active) {
        pointer.vx = Math.max(-24, Math.min(24, cx - pointer.x));
        pointer.vy = Math.max(-24, Math.min(24, cy - pointer.y));
      }
      pointer.x = cx;
      pointer.y = cy;
      pointer.active = true;
      if (!reducedMotionQuery.matches && sparkles.length < 70 && Math.random() < 0.45) {
        spawnSparkle(cx, cy, false);
      }
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    if (canvas && ctx) {
      resizeCanvas();
      const count = width < 600 ? 64 : 105;
      for (let i = 0; i < count; i++) flakes.push(createFlake(true));

      if (reducedMotionQuery.matches) {
        renderFrame(true);
      } else {
        window.addEventListener('resize', resizeCanvas);
        splashEl.addEventListener('pointermove', onPointerMove, { passive: true });
        splashEl.addEventListener('pointerdown', onPointerMove, { passive: true });
        splashEl.addEventListener('pointerleave', onPointerLeave, { passive: true });
        renderFrame(false);
      }
    }

    let closing = false;
    function openSplash() {
      if (closing) return;
      closing = true;
      try {
        sessionStorage.setItem(SPLASH_KEY, '1');
      } catch (_) {}
      SoundFX.unlock();
      SoundFX.stamp();

      // Destello dorado radial desde el centro del sello al abrir
      if (!reducedMotionQuery.matches && canvas && ctx) {
        const rect = openBtn.getBoundingClientRect();
        const bx = rect.left + rect.width / 2;
        const by = rect.top + rect.height / 2;
        for (let i = 0; i < 42; i++) spawnSparkle(bx, by, true);
      }

      document.removeEventListener('keydown', onSplashKeydown);

      const startFade = () => {
        splashEl.classList.add('is-opening');
        const waitMs = reducedMotionQuery.matches ? 180 : 880;
        const cleanup = () => {
          if (!splashEl.isConnected) return;
          if (rafId) cancelAnimationFrame(rafId);
          window.removeEventListener('resize', resizeCanvas);
          splashEl.remove();
          document.documentElement.classList.add('splash-dismissed');
          document.body.classList.remove('splash-open');
          const mainEl = document.getElementById('mainContent');
          if (mainEl) mainEl.focus({ preventScroll: true });
        };
        splashEl.addEventListener('transitionend', (e) => {
          if (e.target === splashEl) cleanup();
        }, { once: true });
        setTimeout(cleanup, waitMs + 90);
      };

      setTimeout(startFade, reducedMotionQuery.matches ? 0 : 160);
    }

    function onSplashKeydown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        openSplash();
      } else if (e.key === 'Tab') {
        e.preventDefault();
        openBtn.focus();
      }
    }

    openBtn.addEventListener('click', openSplash);
    document.addEventListener('keydown', onSplashKeydown);
  }

  // --- INIT ---
  initChristmasSplash();
  mountCharacters();
  renderHoyAhora();
  renderDaysOverview();
  renderDestFilters();
  renderArticles();
  renderFoodSection();
  renderCoffeeDecoder();
  renderTimeline();
  renderTicketsSection();
  renderVouchers();
  renderMapsSection();
  renderMapPlaces();
  updateMapFrame();
  renderPhrases();
  renderEmergencies();
  updateHeaderMapLinks();
  updateParallax();
  updateOfflineIndicator(false);
});
