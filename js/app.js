/**
 * Royal Engg. Works (Regd.) - Multi-Page Controller, Theme Switcher & Specs Explorer
 */
(() => {
  const DATA = window.ROYAL_DATA;
  const THEME_KEY = "royal-theme";

  // 1. Light / Dark theme controller
  const rootEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");

  function getActiveTheme() {
    return rootEl.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    const mode = theme === "light" ? "light" : "dark";
    rootEl.setAttribute("data-theme", mode);
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    if (themeBtn) {
      const isLight = mode === "light";
      const label = themeBtn.querySelector(".theme-label");
      themeBtn.setAttribute("aria-pressed", String(isLight));
      themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      if (label) label.textContent = isLight ? "Dark Mode" : "Light Mode";
    }
  }

  applyTheme(getActiveTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(getActiveTheme() === "light" ? "dark" : "light");
    });
  }

  // 2. Shared header scroll state and mobile navigation drawer
  const siteNav = document.getElementById("site-nav");
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");

  function setDrawerOpen(open) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    const labelEl = navToggle.querySelector(".nav-toggle-label");
    if (labelEl) {
      labelEl.textContent = open ? "Close" : "Menu";
    } else {
      navToggle.textContent = open ? "Close" : "Menu";
    }
    if (open) mobileDrawer.removeAttribute("hidden");
    else mobileDrawer.setAttribute("hidden", "");
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });
  }

  if (siteNav) {
    window.addEventListener("scroll", () => {
      siteNav.classList.toggle("is-compact", window.scrollY > 40);
    }, { passive: true });
  }

  if (!DATA) return;

  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rangeMap = (v, inMin, inMax, outMin = 0, outMax = 1) => {
    const t = clamp((v - inMin) / (inMax - inMin));
    return lerp(outMin, outMax, t);
  };
  const smootherstep = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // 3. Hero scroll-driven press stroke sequence (index.html)
  const heroTrack = document.getElementById("hero-stage");
  if (heroTrack) {
    const bgLayer = document.getElementById("stage-bg-layer");
    const pressRig = document.getElementById("press-rig");
    const pressRam = document.getElementById("press-ram");
    const dieGlow = document.getElementById("die-heat-glow");
    const bedGlint = document.getElementById("bed-coined-glint");
    const introCopy = document.getElementById("hero-intro-copy");
    const revealBackdrop = document.getElementById("forged-reveal-backdrop");
    const revealPanel = document.getElementById("forged-reveal-panel");
    const revealCard = revealPanel ? revealPanel.querySelector(".forged-reveal-card") : null;
    const scrollHint = document.getElementById("scroll-hint");
    const canvas = document.getElementById("fx-canvas");
    const ctx = canvas.getContext("2d");

    // Critically damped scroll spring + heavy press cushion spring (C1/C2 continuous)
    const SPRING_OMEGA = 15.5;
    const RECOIL_OMEGA = 15.0;

    let heroTop = 0;
    let heroHeight = heroTrack.offsetHeight || 3600;
    let heroScrollable = 1;
    let viewportWidth = window.innerWidth;
    let viewportHeight = window.innerHeight;

    let targetProgress = 0;
    let smoothProgress = 0;
    let progressVelocity = 0;
    let lastProgress = 0;
    let recoilOffset = 0;
    let recoilVel = 0;
    let impactFired = false;
    let initialized = false;
    let stageRaf = null;
    let lastFrameTime = performance.now();
    let lastDomProgress = -1;
    let lastDomRecoil = -999;
    let canvasCleared = false;

    const dust = [];
    const sparks = [];
    let cw = 0;
    let ch = 0;

    function updateHeroMetrics() {
      const rect = heroTrack.getBoundingClientRect();
      heroTop = rect.top + window.scrollY;
      heroHeight = heroTrack.offsetHeight;
      viewportWidth = window.innerWidth;
      viewportHeight = window.innerHeight;
      heroScrollable = Math.max(1, heroHeight - viewportHeight);
    }

    function stepSpring(dt) {
      const exp = Math.exp(-SPRING_OMEGA * dt);
      const diff = smoothProgress - targetProgress;
      const temp = (progressVelocity + SPRING_OMEGA * diff) * dt;
      progressVelocity = (progressVelocity - SPRING_OMEGA * temp) * exp;
      smoothProgress = targetProgress + (diff + temp) * exp;
      if (Math.abs(targetProgress - smoothProgress) < 0.00006 && Math.abs(progressVelocity) < 0.0004) {
        smoothProgress = targetProgress;
        progressVelocity = 0;
      }
    }

    function stepRecoil(dt) {
      if (recoilOffset === 0 && recoilVel === 0) return;
      const exp = Math.exp(-RECOIL_OMEGA * dt);
      const temp = (recoilVel + RECOIL_OMEGA * recoilOffset) * dt;
      recoilVel = (recoilVel - RECOIL_OMEGA * temp) * exp;
      recoilOffset = (recoilOffset + temp) * exp;
      if (Math.abs(recoilOffset) < 0.01 && Math.abs(recoilVel) < 0.05) {
        recoilOffset = 0;
        recoilVel = 0;
      }
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = canvas.clientWidth;
      ch = canvas.clientHeight;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initDust() {
      dust.length = 0;
      for (let i = 0; i < 32; i++) {
        dust.push({
          x: Math.random() * (cw || 1280),
          y: Math.random() * (ch || 720),
          r: 0.8 + Math.random() * 1.7,
          vx: 0.1 + Math.random() * 0.2,
          vy: -0.08 + Math.random() * 0.16,
          alpha: 0.09 + Math.random() * 0.26
        });
      }
    }

    function spawnDieSparks(count = 46) {
      if (!pressRig || reducedMotion.matches) return;
      const rect = pressRig.getBoundingClientRect();
      // Exact contact point on the 1024x1024 press cutout layer
      const originX = rect.left + rect.width * 0.5835;
      const originY = rect.top + rect.height * 0.645;
      for (let i = 0; i < count; i++) {
        const side = i % 2 === 0 ? 1 : -1;
        const spread = (Math.random() - 0.35) * 0.85;
        const speed = 3.8 + Math.random() * 10.2;
        sparks.push({
          x: originX + (Math.random() - 0.5) * 28,
          y: originY + (Math.random() - 0.5) * 6,
          vx: side * Math.cos(spread) * speed,
          vy: -Math.abs(Math.sin(spread) * speed) * 0.72 - Math.random() * 2.4,
          life: 1.0,
          decay: 0.015 + Math.random() * 0.018,
          size: 1.8 + Math.random() * 2.4
        });
      }
    }

    function renderParticles(dt) {
      if (reducedMotion.matches || (smoothProgress > 0.74 && sparks.length === 0)) {
        if (!canvasCleared && sparks.length === 0) {
          ctx.clearRect(0, 0, cw, ch);
          canvasCleared = true;
        }
        return;
      }

      canvasCleared = false;
      ctx.clearRect(0, 0, cw, ch);
      const dtScale = dt * 60;

      for (const d of dust) {
        d.x += d.vx * dtScale;
        d.y += d.vy * dtScale;
        if (d.x > cw + 10) d.x = -10;
        if (d.y < -10) d.y = ch + 10;
        if (d.y > ch + 10) d.y = -10;
        ctx.fillStyle = `rgba(255, 210, 165, ${d.alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (sparks.length === 0) return;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const prevX = s.x;
        const prevY = s.y;
        s.x += s.vx * dtScale;
        s.y += s.vy * dtScale;
        s.vy += 0.22 * dtScale;
        s.vx *= Math.pow(0.985, dtScale);
        s.life -= s.decay * dtScale;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(255, ${Math.round(135 + 120 * s.life)}, ${Math.round(65 * s.life)}, ${s.life})`;
        ctx.lineWidth = s.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 97px / 1024px vertical travel matches die contact on the cutout ram layer
    const MAX_RAM_PCT = 9.45;

    function renderHeroFrame(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      const scrollY = window.scrollY;
      targetProgress = clamp((scrollY - heroTop) / heroScrollable);

      if (!initialized || reducedMotion.matches) {
        smoothProgress = targetProgress;
        progressVelocity = 0;
        recoilOffset = 0;
        recoilVel = 0;
        initialized = true;
      } else {
        stepSpring(dt);
        stepRecoil(dt);
      }

      const p = smoothProgress;

      // Single downward cushion thud when crossing BDC going forward (no high-frequency shake)
      if (p >= 0.495 && lastProgress < 0.495 && !impactFired) {
        impactFired = true;
        if (!reducedMotion.matches) {
          recoilVel = 64;
        }
        spawnDieSparks(48);
      } else if (!reducedMotion.matches && p >= 0.495 && p <= 0.58 && Math.random() < 0.36 * (dt * 60)) {
        spawnDieSparks(3);
      } else if (p < 0.44) {
        impactFired = false;
      }

      if (Math.abs(p - lastDomProgress) > 0.00001 || Math.abs(recoilOffset - lastDomRecoil) > 0.002) {
        const bgZoom = 1 + smootherstep(rangeMap(p, 0.0, 0.74)) * 0.26;
        bgLayer.style.transform = `translate3d(0, 0, 0) scale(${bgZoom.toFixed(5)})`;

        // Sweeping right-to-center glide + camera close-up + brisk pullback before reveal
        const centerCurve = smootherstep(rangeMap(p, 0.0, 0.32));
        const zoomIn = smootherstep(rangeMap(p, 0.02, 0.48));
        const zoomSettle = smootherstep(rangeMap(p, 0.56, 0.74));
        const pressScale = 1 + zoomIn * 0.94 - zoomSettle * 0.14;

        let baseRightShift = 0;
        if (viewportWidth >= 1200) baseRightShift = 22;
        else if (viewportWidth >= 1024) baseRightShift = 15;
        else if (viewportWidth >= 768) baseRightShift = 8;
        const targetShift = viewportWidth < 768 ? -5.5 : -4.2;
        const shiftX = lerp(baseRightShift, targetShift, centerCurve);

        let ramPct = 0;
        if (p >= 0.15 && p < 0.48) {
          const t = rangeMap(p, 0.15, 0.48);
          ramPct = 0.5 * (1 - Math.cos(Math.PI * t)) * MAX_RAM_PCT;
        } else if (p >= 0.48 && p <= 0.55) {
          ramPct = MAX_RAM_PCT;
        } else if (p > 0.55 && p < 0.74) {
          const t = rangeMap(p, 0.55, 0.74);
          ramPct = 0.5 * (1 + Math.cos(Math.PI * t)) * MAX_RAM_PCT;
        }

        pressRig.style.transform = `translate3d(${shiftX.toFixed(4)}%, ${recoilOffset.toFixed(3)}px, 0) scale(${pressScale.toFixed(5)})`;
        pressRam.style.transform = `translate3d(0, ${ramPct.toFixed(4)}%, 0)`;

        const heatIn = smootherstep(rangeMap(p, 0.45, 0.50));
        const heatOut = 1 - smootherstep(rangeMap(p, 0.55, 0.74));
        const heatAlpha = clamp(heatIn * heatOut);
        dieGlow.style.opacity = (heatAlpha * 0.92).toFixed(4);
        dieGlow.style.transform = `translate3d(-50%, -50%, 0) scale(${(0.88 + heatAlpha * 0.25).toFixed(4)})`;
        bedGlint.style.opacity = clamp(smootherstep(rangeMap(p, 0.48, 0.53)) * (1 - smootherstep(rangeMap(p, 0.64, 0.76)))).toFixed(4);

        const introFade = 1 - smootherstep(rangeMap(p, 0.05, 0.22));
        introCopy.style.opacity = introFade.toFixed(4);
        introCopy.style.transform = `translate3d(${(-28 * (1 - introFade)).toFixed(2)}px, 0, 0)`;

        // Particles fade out before full backdrop blur settles
        canvas.style.opacity = (1 - smootherstep(rangeMap(p, 0.62, 0.73))).toFixed(4);

        // Background blur starts ahead of the card and surges fast so machinery is softly blurred on entry
        const blurT = rangeMap(p, 0.67, 0.74);
        const blurAlpha = 1 - Math.pow(1 - blurT, 3);
        if (revealBackdrop) {
          revealBackdrop.style.opacity = blurAlpha.toFixed(4);
        }

        const revealAlpha = smootherstep(rangeMap(p, 0.70, 0.78));
        revealPanel.style.opacity = revealAlpha.toFixed(4);
        if ("inert" in revealPanel) revealPanel.inert = revealAlpha < 0.08;
        if (revealCard) {
          revealCard.style.transform = `translate3d(0, ${(18 * (1 - revealAlpha)).toFixed(2)}px, 0) scale(${(0.955 + 0.045 * revealAlpha).toFixed(5)})`;
          revealCard.style.pointerEvents = revealAlpha > 0.5 ? "auto" : "none";
        }

        if (scrollHint) {
          scrollHint.style.opacity = (1 - smootherstep(rangeMap(p, 0.01, 0.11))).toFixed(4);
        }

        lastDomProgress = p;
        lastDomRecoil = recoilOffset;
      }

      lastProgress = p;
      renderParticles(dt);

      const springSettled = Math.abs(targetProgress - smoothProgress) < 0.00006 && Math.abs(progressVelocity) < 0.0004;
      const recoilSettled = recoilOffset === 0 && recoilVel === 0;
      const inView = scrollY >= heroTop - viewportHeight - 40 && scrollY <= heroTop + heroHeight + 40;
      const keepDustRunning = inView && p < 0.74 && !document.hidden;

      return !reducedMotion.matches && (!springSettled || !recoilSettled || sparks.length > 0 || keepDustRunning);
    }

    function tickHeroLoop(now) {
      stageRaf = null;
      const shouldContinue = renderHeroFrame(now);
      if (shouldContinue) {
        stageRaf = requestAnimationFrame(tickHeroLoop);
      }
    }

    function scheduleStageTick() {
      if (stageRaf === null) {
        lastFrameTime = performance.now();
        stageRaf = requestAnimationFrame(tickHeroLoop);
      }
    }

    updateHeroMetrics();
    resizeCanvas();
    initDust();

    window.addEventListener("load", () => {
      updateHeroMetrics();
      scheduleStageTick();
    });
    window.addEventListener("resize", () => {
      updateHeroMetrics();
      resizeCanvas();
      scheduleStageTick();
    }, { passive: true });
    if (typeof ResizeObserver === "function") {
      new ResizeObserver(() => {
        updateHeroMetrics();
        scheduleStageTick();
      }).observe(heroTrack);
    }
    window.addEventListener("scroll", scheduleStageTick, { passive: true });
    scheduleStageTick();

    const forgeWordStage = document.getElementById("forge-word-stage");
    const forgeAnvilFlash = document.getElementById("forge-anvil-flash");
    if (forgeWordStage && !reducedMotion.matches) {
      const words = Array.from(forgeWordStage.querySelectorAll(".forge-word"));
      let wordIdx = 0;

      const strikeNextWord = () => {
        if (document.hidden || smoothProgress > 0.22 || words.length < 2) return;
        const currentEl = words[wordIdx];
        wordIdx = (wordIdx + 1) % words.length;
        const nextEl = words[wordIdx];

        words.forEach((w) => w.classList.remove("is-exiting", "is-striking"));
        currentEl.classList.remove("is-active");
        currentEl.classList.add("is-exiting");

        window.setTimeout(() => {
          nextEl.classList.add("is-active", "is-striking");
          if (forgeAnvilFlash) {
            forgeAnvilFlash.classList.remove("is-flashing");
            requestAnimationFrame(() => {
              requestAnimationFrame(() => forgeAnvilFlash.classList.add("is-flashing"));
            });
          }
        }, 160);

        window.setTimeout(() => {
          currentEl.classList.remove("is-exiting");
        }, 235);
      };

      window.setTimeout(() => {
        strikeNextWord();
        window.setInterval(strikeNextWord, 2600);
      }, 1700);
    }
  }

  // 4. Drive System mechanical anatomy hotspots (drive-system.html)
  const anatomyWrap = document.getElementById("anatomy-press-wrap");
  if (anatomyWrap) {
    const anatomyTabs = document.getElementById("anatomy-tabs");
    const anatomyBadge = document.getElementById("anatomy-badge");
    const anatomyTitle = document.getElementById("anatomy-title");
    const anatomySummary = document.getElementById("anatomy-summary");
    const anatomyBullets = document.getElementById("anatomy-bullets");
    const anatomyMetric = document.getElementById("anatomy-metric");
    const anatomyRamDemo = document.getElementById("anatomy-ram-demo");
    const demoRamBtn = document.getElementById("btn-demo-ram");

    let activeHotspotId = DATA.hotspots[0].id;

    if (demoRamBtn && anatomyRamDemo) {
      demoRamBtn.addEventListener("click", () => {
        const cycling = anatomyRamDemo.classList.toggle("is-cycling");
        demoRamBtn.setAttribute("aria-pressed", String(cycling));
        demoRamBtn.textContent = cycling ? "Stop Ram Cycle" : "Cycle Ram";
      });
    }

    function renderAnatomy(id) {
      activeHotspotId = id;
      const item = DATA.hotspots.find((h) => h.id === id) || DATA.hotspots[0];

      anatomyBadge.textContent = item.badge;
      anatomyTitle.textContent = item.title;
      anatomySummary.textContent = item.summary;
      anatomyMetric.textContent = item.metric;
      anatomyBullets.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join("");

      anatomyWrap.querySelectorAll(".hotspot-pin").forEach((btn) => {
        const active = btn.dataset.id === id;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      anatomyTabs.querySelectorAll(".anatomy-tab").forEach((btn) => {
        const active = btn.dataset.id === id;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }

    DATA.hotspots.forEach((h, i) => {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "hotspot-pin";
      pin.dataset.id = h.id;
      pin.innerHTML = `<span class="hotspot-dot">${i + 1}</span>`;
      pin.style.left = `${h.x}%`;
      pin.style.top = `${h.y}%`;
      pin.setAttribute("aria-label", `${i + 1}. ${h.title}`);
      pin.setAttribute("aria-pressed", "false");
      pin.addEventListener("click", () => renderAnatomy(h.id));
      anatomyWrap.appendChild(pin);

      const tab = document.createElement("button");
      tab.type = "button";
      tab.role = "tab";
      tab.className = "anatomy-tab";
      tab.dataset.id = h.id;
      tab.textContent = `${i + 1}. ${h.title.split(" ")[0]}`;
      tab.setAttribute("aria-selected", "false");
      tab.addEventListener("click", () => renderAnatomy(h.id));
      anatomyTabs.appendChild(tab);
    });

    renderAnatomy(activeHotspotId);
  }

  // 5. Specifications Explorer (specifications.html)
  const seriesTabsEl = document.getElementById("series-tabs");
  if (seriesTabsEl) {
    const specPhotoEl = document.getElementById("spec-series-img");
    const specBadgeEl = document.getElementById("spec-series-badge");
    const specNameEl = document.getElementById("spec-series-name");
    const specSubEl = document.getElementById("spec-series-sub");
    const tonnagePillsEl = document.getElementById("tonnage-pills");
    const kpiGridEl = document.getElementById("kpi-grid");
    const tableWrapEl = document.getElementById("full-table-wrap");
    const specTableEl = document.getElementById("spec-table");
    const toggleTableBtn = document.getElementById("btn-toggle-table");
    const toggleChartBtn = document.getElementById("btn-toggle-chart");
    const chartWrapEl = document.getElementById("spec-chart-wrap");
    const chartImgEl = document.getElementById("spec-chart-img");
    const specFilterWrap = document.getElementById("spec-filter-wrap");
    const specFilterInput = document.getElementById("spec-filter");
    const clearFilterBtn = document.getElementById("btn-clear-filter");
    const emptyStateEl = document.getElementById("spec-empty-state");
    const emptySeriesEl = document.getElementById("empty-series-name");
    const emptyQueryEl = document.getElementById("empty-filter-query");
    const resetFilterBtn = document.getElementById("btn-reset-spec-filter");
    const quoteSelectedBtn = document.getElementById("btn-quote-selected");

    const params = new URLSearchParams(window.location.search);
    const requestedSeries = params.get("series");
    const initialSeries = DATA.series.find((x) => x.id === requestedSeries) || DATA.series[0];
    let activeSeriesId = initialSeries.id;
    let activeColIdx = Math.min(3, initialSeries.columns.length - 1);

    function renderSpecs() {
      const s = DATA.series.find((x) => x.id === activeSeriesId) || DATA.series[0];
      if (activeColIdx >= s.columns.length) activeColIdx = 0;

      seriesTabsEl.querySelectorAll(".series-tab").forEach((b) => {
        const active = b.dataset.id === s.id;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      if (specPhotoEl && s.image) {
        specPhotoEl.src = s.image;
        specPhotoEl.alt = `${s.name} machine photograph`;
      }
      specBadgeEl.textContent = s.badge;
      specNameEl.textContent = s.name;
      specSubEl.textContent = s.subtitle;

      if (toggleChartBtn && chartWrapEl && chartImgEl) {
        if (s.chartImage) {
          toggleChartBtn.removeAttribute("hidden");
          chartImgEl.src = s.chartImage;
          chartImgEl.alt = `Published specification chart for ${s.name}`;
        } else {
          toggleChartBtn.setAttribute("hidden", "");
          toggleChartBtn.setAttribute("aria-expanded", "false");
          toggleChartBtn.textContent = "View Original Spec Chart";
          chartWrapEl.setAttribute("hidden", "");
        }
      }

      tonnagePillsEl.innerHTML = "";
      s.columns.forEach((col, idx) => {
        const pill = document.createElement("button");
        pill.type = "button";
        const active = idx === activeColIdx;
        pill.className = "tonnage-pill" + (active ? " is-active" : "");
        pill.textContent = col;
        pill.setAttribute("aria-pressed", String(active));
        pill.addEventListener("click", () => {
          activeColIdx = idx;
          renderSpecs();
        });
        tonnagePillsEl.appendChild(pill);
      });

      kpiGridEl.innerHTML = s.highlightKeys.map((hk) => {
        const row = s.rows.find((r) => r.param === hk.row);
        const val = row ? row.values[activeColIdx] : "N/A";
        return `
          <div class="kpi-card">
            <span class="kpi-label">${hk.label}</span>
            <span class="kpi-value">${val}</span>${hk.unit ? `<span class="kpi-unit">${hk.unit}</span>` : ""}
          </div>`;
      }).join("");

      const query = specFilterInput ? specFilterInput.value.trim().toLowerCase() : "";
      if (clearFilterBtn) {
        if (query) clearFilterBtn.removeAttribute("hidden");
        else clearFilterBtn.setAttribute("hidden", "");
      }

      const filteredRows = query
        ? s.rows.filter((r) => r.param.toLowerCase().includes(query))
        : s.rows;

      if (filteredRows.length === 0) {
        specTableEl.innerHTML = "";
        if (emptyStateEl) {
          emptySeriesEl.textContent = s.name;
          emptyQueryEl.textContent = specFilterInput.value.trim();
          emptyStateEl.removeAttribute("hidden");
        }
      } else {
        if (emptyStateEl) emptyStateEl.setAttribute("hidden", "");
        const headerHtml = `<thead><tr><th>Specification Parameter</th>${
          s.columns.map((c, idx) => `<th class="${idx === activeColIdx ? "is-selected-col" : ""}">${c}</th>`).join("")
        }</tr></thead>`;
        const bodyHtml = `<tbody>${
          filteredRows.map((r) => `<tr><td>${r.param}</td>${
            r.values.map((v, idx) => `<td class="${idx === activeColIdx ? "is-selected-col" : ""}">${v}</td>`).join("")
          }</tr>`).join("")
        }</tbody>`;
        specTableEl.innerHTML = headerHtml + bodyHtml;
      }

      const chosenModel = s.columns[activeColIdx];
      quoteSelectedBtn.textContent = `Quote ${chosenModel} Model`;
      quoteSelectedBtn.href = `./contact.html?series=${encodeURIComponent(s.id)}&model=${encodeURIComponent(chosenModel)}`;
    }

    DATA.series.forEach((s) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.role = "tab";
      tab.className = "series-tab";
      tab.dataset.id = s.id;
      tab.textContent = s.name;
      tab.setAttribute("aria-selected", "false");
      tab.addEventListener("click", () => {
        activeSeriesId = s.id;
        activeColIdx = Math.min(3, s.columns.length - 1);
        renderSpecs();
      });
      seriesTabsEl.appendChild(tab);
    });

    toggleTableBtn.addEventListener("click", () => {
      const isHidden = tableWrapEl.hasAttribute("hidden");
      if (isHidden) {
        tableWrapEl.removeAttribute("hidden");
        if (specFilterWrap) specFilterWrap.removeAttribute("hidden");
        toggleTableBtn.setAttribute("aria-expanded", "true");
        toggleTableBtn.textContent = "Hide Full Specification Table";
      } else {
        tableWrapEl.setAttribute("hidden", "");
        if (specFilterWrap) specFilterWrap.setAttribute("hidden", "");
        toggleTableBtn.setAttribute("aria-expanded", "false");
        toggleTableBtn.textContent = "Show Full Specification Table";
      }
    });

    if (toggleChartBtn && chartWrapEl) {
      toggleChartBtn.addEventListener("click", () => {
        const isHidden = chartWrapEl.hasAttribute("hidden");
        if (isHidden) {
          chartWrapEl.removeAttribute("hidden");
          toggleChartBtn.setAttribute("aria-expanded", "true");
          toggleChartBtn.textContent = "Hide Original Spec Chart";
        } else {
          chartWrapEl.setAttribute("hidden", "");
          toggleChartBtn.setAttribute("aria-expanded", "false");
          toggleChartBtn.textContent = "View Original Spec Chart";
        }
      });
    }

    function clearSpecFilter() {
      if (!specFilterInput) return;
      specFilterInput.value = "";
      renderSpecs();
      specFilterInput.focus();
    }

    if (specFilterInput) specFilterInput.addEventListener("input", renderSpecs);
    if (clearFilterBtn) clearFilterBtn.addEventListener("click", clearSpecFilter);
    if (resetFilterBtn) resetFilterBtn.addEventListener("click", clearSpecFilter);

    renderSpecs();
  }

  // 6. Machine Range 11-line catalog + plant photo gallery (machine-range.html)
  const catalogFeatured = document.getElementById("catalog-featured");
  const catalogDirectory = document.getElementById("catalog-directory");
  if (catalogFeatured && catalogDirectory) {
    const filterBtns = Array.from(document.querySelectorAll(".catalog-filter-btn"));
    const countLabel = document.getElementById("catalog-count");
    const plantGrid = document.getElementById("plant-photo-grid");
    let activeCategory = "all";

    function buildActions(m) {
      const specsBtn = m.seriesId
        ? `<a href="./specifications.html?series=${encodeURIComponent(m.seriesId)}" class="machine-card-action">View Specs</a>`
        : "";
      const quoteUrl = `./contact.html?line=${encodeURIComponent(m.rfqOption)}&model=${encodeURIComponent(m.range)}`;
      return `${specsBtn}<a href="${quoteUrl}" class="machine-card-action">Request Quote</a>`;
    }

    function renderCatalog() {
      const items = activeCategory === "all"
        ? DATA.machineCatalog
        : DATA.machineCatalog.filter((m) => m.category === activeCategory);

      if (countLabel) {
        countLabel.textContent = `Showing ${items.length} of ${DATA.machineCatalog.length} machine lines`;
      }

      const featuredItems = activeCategory === "all" ? items.filter((m) => m.featured) : [];
      const directoryItems = activeCategory === "all" ? items.filter((m) => !m.featured) : items;

      if (featuredItems.length === 0) {
        catalogFeatured.setAttribute("hidden", "");
        catalogFeatured.innerHTML = "";
      } else {
        catalogFeatured.removeAttribute("hidden");
        catalogFeatured.innerHTML = featuredItems.map((m) => `
          <article class="machine-featured-card">
            <div class="machine-photo-frame">
              <img src="${m.image}" alt="${m.name}" loading="lazy" />
            </div>
            <div>
              <span class="machine-tag">${m.tag}</span>
              <h3>${m.name}</h3>
              <div><span class="machine-range">${m.range}</span></div>
              <p>${m.desc}</p>
              <div class="machine-specs-line">${m.specsSummary}</div>
              <div class="catalog-actions">${buildActions(m)}</div>
            </div>
          </article>`).join("");
      }

      if (directoryItems.length === 0) {
        catalogDirectory.setAttribute("hidden", "");
        catalogDirectory.innerHTML = "";
      } else {
        catalogDirectory.removeAttribute("hidden");
        catalogDirectory.innerHTML = directoryItems.map((m) => `
          <article class="machine-dir-row">
            <div class="machine-dir-photo">
              <img src="${m.image}" alt="${m.name}" loading="lazy" />
            </div>
            <div>
              <span class="machine-tag">${m.tag}</span>
              <h3>${m.name}</h3>
              <p><span class="machine-range">${m.range}</span> ${m.desc}</p>
            </div>
            <div class="machine-specs-line">${m.specsSummary}</div>
            <div class="catalog-actions">${buildActions(m)}</div>
          </article>`).join("");
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category || "all";
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderCatalog();
      });
    });

    renderCatalog();

    if (plantGrid && Array.isArray(DATA.plantPhotos)) {
      plantGrid.innerHTML = DATA.plantPhotos.map((p) => `
        <figure class="photo-card">
          <img src="${p.src}" alt="${p.caption}" loading="lazy" />
          <figcaption>${p.caption}</figcaption>
        </figure>`).join("");
    }
  }

  // 7. Direct Factory RFQ form with URL prefill and inline validation (contact.html)
  const rfqForm = document.getElementById("rfq-form");
  if (rfqForm) {
    const rfqName = document.getElementById("rfq-name");
    const rfqPhone = document.getElementById("rfq-phone");
    const rfqMachine = document.getElementById("rfq-machine");
    const rfqTonnage = document.getElementById("rfq-tonnage");
    const errName = document.getElementById("err-name");
    const errPhone = document.getElementById("err-phone");
    const rfqStatus = document.getElementById("rfq-status");
    const copyRfqBtn = document.getElementById("btn-copy-rfq");
    const clearRfqBtn = document.getElementById("btn-clear-rfq");

    const params = new URLSearchParams(window.location.search);
    const paramSeries = params.get("series");
    const paramLine = params.get("line");
    const paramModel = params.get("model");

    if (paramSeries && rfqMachine) {
      const s = DATA.series.find((x) => x.id === paramSeries);
      if (s && s.rfqOption) {
        const opt = Array.from(rfqMachine.options).find((o) => o.value === s.rfqOption || o.text === s.rfqOption);
        if (opt) rfqMachine.value = opt.value;
        if (rfqTonnage && paramModel) rfqTonnage.value = `${s.name} | ${paramModel}`;
      }
    } else if (paramLine && rfqMachine) {
      const opt = Array.from(rfqMachine.options).find((o) => o.value === paramLine || o.text === paramLine);
      if (opt) rfqMachine.value = opt.value;
      if (rfqTonnage && paramModel) rfqTonnage.value = paramModel;
    } else if (paramModel && rfqTonnage) {
      rfqTonnage.value = paramModel;
    }

    function setStatus(message, state = "info") {
      rfqStatus.className = "rfq-status is-visible";
      if (state === "error") rfqStatus.classList.add("is-error");
      if (state === "success") rfqStatus.classList.add("is-success");
      rfqStatus.textContent = message;
    }

    function validateField(input, errorEl, validator) {
      const message = validator(input.value.trim());
      errorEl.textContent = message;
      input.setAttribute("aria-invalid", message ? "true" : "false");
      return !message;
    }

    function validateName(val) {
      if (!val) return "Enter your name or company.";
      if (val.length < 2) return "Name must be at least 2 characters.";
      return "";
    }

    function validatePhone(val) {
      if (!val) return "Enter a phone or WhatsApp number.";
      const digits = val.replace(/\D/g, "");
      if (digits.length < 7) return "Enter at least 7 digits for a valid phone number.";
      return "";
    }

    function validateAllFields() {
      const okName = validateField(rfqName, errName, validateName);
      const okPhone = validateField(rfqPhone, errPhone, validatePhone);
      if (!okName) {
        rfqName.focus();
        return false;
      }
      if (!okPhone) {
        rfqPhone.focus();
        return false;
      }
      return true;
    }

    rfqName.addEventListener("blur", () => validateField(rfqName, errName, validateName));
    rfqPhone.addEventListener("blur", () => validateField(rfqPhone, errPhone, validatePhone));
    rfqName.addEventListener("input", () => {
      if (rfqName.getAttribute("aria-invalid") === "true") validateField(rfqName, errName, validateName);
    });
    rfqPhone.addEventListener("input", () => {
      if (rfqPhone.getAttribute("aria-invalid") === "true") validateField(rfqPhone, errPhone, validatePhone);
    });

    function buildEnquiryBody() {
      const name = rfqName.value.trim() || "Prospective Buyer";
      const phone = rfqPhone.value.trim() || "Not provided";
      const machine = rfqMachine.value;
      const tonnage = rfqTonnage.value.trim() || "Standard";
      const notes = document.getElementById("rfq-notes").value.trim() || "Please share quotation and delivery timeline.";

      return [
        "Machine Enquiry | Royal Engg. Works (Regd.)",
        `Customer / Company: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Machine Line: ${machine}`,
        `Required Tonnage / Model: ${tonnage}`,
        `Notes: ${notes}`
      ].join("\n");
    }

    rfqForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateAllFields()) {
        setStatus("Check fields: enter your name/company and a valid phone number before generating the email.", "error");
        return;
      }
      const subject = encodeURIComponent(`Quotation Request: ${rfqMachine.value}`);
      const body = encodeURIComponent(buildEnquiryBody());
      setStatus("Prepared: opening email client addressed to royalenggworks85@yahoo.com (CC: vikasshori85@yahoo.com).", "success");
      window.location.href = `mailto:royalenggworks85@yahoo.com?cc=vikasshori85@yahoo.com&subject=${subject}&body=${body}`;
    });

    copyRfqBtn.addEventListener("click", async () => {
      if (!validateAllFields()) {
        setStatus("Check fields: enter your name/company and a valid phone number before copying.", "error");
        return;
      }
      const text = buildEnquiryBody();
      try {
        await navigator.clipboard.writeText(text);
        setStatus("Copied: enquiry text is in your clipboard, ready for WhatsApp (+91 8146100090 / +91 9888302623) or email.", "success");
      } catch {
        setStatus(`Copy manually: ${text}`, "info");
      }
    });

    clearRfqBtn.addEventListener("click", () => {
      rfqForm.reset();
      errName.textContent = "";
      errPhone.textContent = "";
      rfqName.setAttribute("aria-invalid", "false");
      rfqPhone.setAttribute("aria-invalid", "false");
      rfqStatus.className = "rfq-status";
      rfqStatus.textContent = "";
      rfqName.focus();
    });
  }
})();
