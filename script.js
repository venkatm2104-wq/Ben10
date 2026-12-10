/**
 * OMNITRIX // CODON STREAM - Core Controller
 * Orchestrates Canvas particle effects, 3D Dial interaction,
 * Search & Filtering, Battle Simulation, and Biometric Synchronization.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Ensure data and audio are loaded
  const aliens = window.ALIENS_DATA || [];
  const icons = window.ALIEN_ICONS || {};
  const audio = window.omnitrixAudio;

  // State Management
  let currentAlienIndex = 0;
  let currentBezelAngle = 0;
  let activeMode = "active"; // active | recharge | destruct | recalibrated
  let destructInterval = null;
  let currentTab = "catalog";
  
  // Catalog Filter State
  let activeEraFilter = "all";
  let activeClassFilter = "all";
  let activeSort = "default";
  let searchQuery = "";

  // Quiz State
  let currentQuizStep = 0;
  let quizScores = { strength: 0, speed: 0, tech: 0, fire: 0, stealth: 0, cosmic: 0 };

  /* ==========================================================================
     1. BACKGROUND CANVAS (GALVAN NANITES & INTERSTELLAR GRID)
     ========================================================================== */
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let width, height;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 1;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = (Math.random() - 0.5) * 0.8;
      this.alpha = Math.random() * 0.6 + 0.2;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
        this.reset();
      }
    }
    draw() {
      const modeColor = activeMode === "recharge" ? "255, 51, 68" 
                      : activeMode === "destruct" ? "255, 183, 3"
                      : activeMode === "recalibrated" ? "0, 229, 255"
                      : "57, 255, 20";
      ctx.fillStyle = `rgba(${modeColor}, ${this.alpha})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < 45; i++) {
    particles.push(new Particle());
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    // Subtle Grid Lines
    ctx.strokeStyle = activeMode === "recharge" ? "rgba(255, 51, 68, 0.04)"
                    : activeMode === "destruct" ? "rgba(255, 183, 3, 0.04)"
                    : activeMode === "recalibrated" ? "rgba(0, 229, 255, 0.04)"
                    : "rgba(57, 255, 20, 0.04)";
    ctx.lineWidth = 1;
    const gridSize = 60;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Connect close nanites
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          const modeColor = activeMode === "recharge" ? "255, 51, 68" 
                          : activeMode === "destruct" ? "255, 183, 3"
                          : activeMode === "recalibrated" ? "0, 229, 255"
                          : "57, 255, 20";
          ctx.strokeStyle = `rgba(${modeColor}, ${0.15 * (1 - dist / 110)})`;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();

  /* ==========================================================================
     2. AUDIO & SCANLINES CONTROLS
     ========================================================================== */
  const soundBtn = document.getElementById("btn-toggle-sound");
  const soundIcon = document.getElementById("sound-icon");
  const soundBtnText = soundBtn.querySelector(".btn-text");

  soundBtn.addEventListener("click", () => {
    const isEnabled = audio.toggleSound();
    soundIcon.textContent = isEnabled ? "🔊" : "🔇";
    soundBtnText.textContent = isEnabled ? "SFX: ON" : "SFX: OFF";
    if (isEnabled) audio.playDialTick(100);
  });

  const scanlinesBtn = document.getElementById("btn-toggle-scanlines");
  const scanlinesLayer = document.getElementById("scanlines-layer");
  scanlinesBtn.addEventListener("click", () => {
    scanlinesLayer.classList.toggle("disabled");
    audio.playDialTick();
  });

  /* ==========================================================================
     3. OMNITRIX DIAL & CORE BEHAVIOR
     ========================================================================== */
  const dialBezel = document.getElementById("dial-bezel");
  const dialCore = document.getElementById("dial-core-btn");
  const dialPrevBtn = document.getElementById("dial-prev-btn");
  const dialNextBtn = document.getElementById("dial-next-btn");
  const dialAlienName = document.getElementById("dial-alien-name");
  
  const holoAvatarWrap = document.getElementById("hologram-avatar-wrap");
  const holoSpecies = document.getElementById("holo-species-name");
  const holoHomeworld = document.getElementById("holo-homeworld-name");
  const holoQuote = document.getElementById("holo-quote-text");
  const holoInspectTrigger = document.getElementById("holo-inspect-trigger");

  function updateDialDisplay() {
    const alien = aliens[currentAlienIndex];
    if (!alien) return;

    dialAlienName.textContent = alien.name.toUpperCase();
    dialBezel.style.transform = `rotate(${currentBezelAngle}deg)`;

    // Update Hologram Preview Box
    holoAvatarWrap.innerHTML = icons[alien.id] || "";
    holoSpecies.textContent = `SPECIES: ${alien.species}`;
    holoHomeworld.textContent = `HOME: ${alien.homeworld.split("(")[0].trim()}`;
    holoQuote.textContent = `"${alien.quote}"`;
  }

  function rotateDial(direction) {
    if (direction === "next") {
      currentAlienIndex = (currentAlienIndex + 1) % aliens.length;
      currentBezelAngle += 36;
    } else {
      currentAlienIndex = (currentAlienIndex - 1 + aliens.length) % aliens.length;
      currentBezelAngle -= 36;
    }
    audio.playDialTick(Math.random() * 150);
    updateDialDisplay();
  }

  dialPrevBtn.addEventListener("click", () => rotateDial("prev"));
  dialNextBtn.addEventListener("click", () => rotateDial("next"));

  // Click on Dial Core triggers transformation!
  dialCore.addEventListener("click", () => {
    triggerTransformation(aliens[currentAlienIndex]);
  });

  holoInspectTrigger.addEventListener("click", () => {
    openAlienModal(aliens[currentAlienIndex]);
  });

  // Random Transform
  const btnRandomTransform = document.getElementById("btn-random-transform");
  btnRandomTransform.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * aliens.length);
    currentAlienIndex = randomIndex;
    currentBezelAngle += 360 + Math.floor(Math.random() * 180);
    updateDialDisplay();
    triggerTransformation(aliens[randomIndex]);
  });

  /* ==========================================================================
     4. PROTOCOL / MODE SWITCHER (Active, Recharge, Destruct, Recalibrated)
     ========================================================================== */
  const modeButtons = document.querySelectorAll(".mode-btn");
  const coreStateDisplay = document.getElementById("core-state-display");

  function setOmnitrixMode(mode) {
    activeMode = mode;
    document.body.className = `mode-${mode}`;

    modeButtons.forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-mode") === mode);
    });

    if (destructInterval) {
      clearInterval(destructInterval);
      destructInterval = null;
    }

    if (mode === "active") {
      coreStateDisplay.textContent = "ACTIVE // ONLINE";
      coreStateDisplay.style.color = "var(--omni-green)";
      audio.playCorePopup();
    } else if (mode === "recharge") {
      coreStateDisplay.textContent = "TIMEOUT // RECHARGING";
      coreStateDisplay.style.color = "var(--omni-red)";
      audio.playRechargeBeep();
    } else if (mode === "destruct") {
      coreStateDisplay.textContent = "SELF-DESTRUCT ENGAGED";
      coreStateDisplay.style.color = "var(--omni-yellow)";
      audio.playDestructBeep();
      destructInterval = setInterval(() => {
        if (activeMode === "destruct") audio.playDestructBeep();
      }, 1000);
    } else if (mode === "recalibrated") {
      coreStateDisplay.textContent = "RECALIBRATED MATRIX";
      coreStateDisplay.style.color = "var(--omni-cyan)";
      audio.playCorePopup();
    }
  }

  modeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-mode");
      setOmnitrixMode(mode);
    });
  });

  const miniOmnitrixIcon = document.getElementById("mini-omnitrix-icon");
  miniOmnitrixIcon.addEventListener("click", () => {
    const modes = ["active", "recharge", "destruct", "recalibrated"];
    const nextModeIndex = (modes.indexOf(activeMode) + 1) % modes.length;
    setOmnitrixMode(modes[nextModeIndex]);
  });

  /* ==========================================================================
     5. TRANSFORMATION SHOCKWAVE SEQUENCE
     ========================================================================== */
  const transOverlay = document.getElementById("transformation-overlay");
  const transAlienName = document.getElementById("trans-alien-name");

  function triggerTransformation(alien) {
    if (!alien) return;
    
    // Play synthesis audio
    audio.playTransformationSlam();

    transAlienName.textContent = alien.name.toUpperCase() + "!";
    transOverlay.classList.add("active");

    setTimeout(() => {
      transOverlay.classList.remove("active");
    }, 1300);
  }

  /* ==========================================================================
     6. NAVIGATION TABS (Catalog, Arena, Quiz, Lore)
     ========================================================================== */
  const tabButtons = document.querySelectorAll(".hud-tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  function switchTab(tabId) {
    currentTab = tabId;
    tabButtons.forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabId);
    });
    tabContents.forEach(content => {
      content.classList.toggle("active", content.id === `tab-${tabId}`);
    });
    audio.playScanPing();

    if (tabId === "arena") {
      setupBattleArena();
    } else if (tabId === "quiz") {
      setupQuiz();
    }
  }

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.getAttribute("data-tab"));
    });
  });

  const btnOpenMatcher = document.getElementById("btn-open-matcher");
  btnOpenMatcher.addEventListener("click", () => switchTab("quiz"));

  /* ==========================================================================
     7. CATALOG RENDERING & FILTERING
     ========================================================================== */
  const aliensGrid = document.getElementById("aliens-grid");
  const emptyState = document.getElementById("empty-state");
  const searchInput = document.getElementById("alien-search-input");
  const searchClearBtn = document.getElementById("search-clear-btn");
  const sortSelect = document.getElementById("sort-select");
  const eraFilterButtons = document.querySelectorAll("#era-filter-buttons .filter-btn");
  const classFilterButtons = document.querySelectorAll("#class-filter-buttons .filter-btn");
  const btnResetFilters = document.getElementById("btn-reset-filters");

  function renderCatalog() {
    let filtered = aliens.filter(alien => {
      // Era filter
      if (activeEraFilter !== "all" && alien.era !== activeEraFilter) {
        return false;
      }
      // Class filter
      if (activeClassFilter !== "all" && alien.classType !== activeClassFilter) {
        return false;
      }
      // Search query
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchName = alien.name.toLowerCase().includes(q);
        const matchSpecies = alien.species.toLowerCase().includes(q);
        const matchHomeworld = alien.homeworld.toLowerCase().includes(q);
        const matchAbilities = alien.abilities.some(a => a.toLowerCase().includes(q));
        if (!matchName && !matchSpecies && !matchHomeworld && !matchAbilities) {
          return false;
        }
      }
      return true;
    });

    // Sorting
    if (activeSort === "strength-desc") {
      filtered.sort((a, b) => b.stats.strength - a.stats.strength);
    } else if (activeSort === "speed-desc") {
      filtered.sort((a, b) => b.stats.speed - a.stats.speed);
    } else if (activeSort === "intelligence-desc") {
      filtered.sort((a, b) => b.stats.intelligence - a.stats.intelligence);
    } else if (activeSort === "durability-desc") {
      filtered.sort((a, b) => b.stats.durability - a.stats.durability);
    } else if (activeSort === "energy-desc") {
      filtered.sort((a, b) => b.stats.energy - a.stats.energy);
    } else if (activeSort === "name-asc") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (filtered.length === 0) {
      aliensGrid.innerHTML = "";
      emptyState.style.display = "block";
      return;
    }

    emptyState.style.display = "none";
    aliensGrid.innerHTML = filtered.map(alien => {
      const iconSvg = icons[alien.id] || "";
      return `
        <div class="alien-card" 
             style="--card-accent: ${alien.accentColor}; --card-glow: ${alien.glowColor};"
             data-id="${alien.id}">
          
          <div class="card-top-bar">
            <span class="card-dna-code">${alien.dnaCode}</span>
            <span class="card-class-badge">${alien.classType}</span>
          </div>

          <div class="card-avatar-box">
            ${iconSvg}
          </div>

          <div class="card-info">
            <h3 class="card-name">${alien.name}</h3>
            <div class="card-species">${alien.species}</div>
            <div class="card-homeworld">${alien.homeworld.split("(")[0]}</div>
          </div>

          <div class="card-mini-stats">
            <div class="mini-stat-row">
              <span class="mini-stat-label">STR</span>
              <div class="mini-stat-bar-track">
                <div class="mini-stat-bar-fill" style="width: ${alien.stats.strength}%;"></div>
              </div>
              <span class="mini-stat-val">${alien.stats.strength}</span>
            </div>
            <div class="mini-stat-row">
              <span class="mini-stat-label">SPD</span>
              <div class="mini-stat-bar-track">
                <div class="mini-stat-bar-fill" style="width: ${alien.stats.speed}%;"></div>
              </div>
              <span class="mini-stat-val">${alien.stats.speed}</span>
            </div>
            <div class="mini-stat-row">
              <span class="mini-stat-label">NRG</span>
              <div class="mini-stat-bar-track">
                <div class="mini-stat-bar-fill" style="width: ${alien.stats.energy}%;"></div>
              </div>
              <span class="mini-stat-val">${alien.stats.energy}</span>
            </div>
          </div>

          <div class="card-actions">
            <button class="card-btn-inspect" data-action="inspect" data-id="${alien.id}">
              INSPECT DNA
            </button>
            <button class="card-btn-transform" data-action="transform" data-id="${alien.id}">
              TRANSFORM
            </button>
          </div>

        </div>
      `;
    }).join("");

    // Attach event listeners to card buttons
    document.querySelectorAll(".card-btn-inspect").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-id");
        const found = aliens.find(a => a.id === id);
        if (found) openAlienModal(found);
      });
    });

    document.querySelectorAll(".card-btn-transform").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-id");
        const found = aliens.find(a => a.id === id);
        if (found) triggerTransformation(found);
      });
    });

    document.querySelectorAll(".alien-card").forEach(card => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-id");
        const found = aliens.find(a => a.id === id);
        if (found) openAlienModal(found);
      });
    });
  }

  // Search input handler
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    searchClearBtn.style.display = searchQuery ? "block" : "none";
    renderCatalog();
  });

  searchClearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    searchClearBtn.style.display = "none";
    renderCatalog();
  });

  // Era filter buttons
  eraFilterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      eraFilterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeEraFilter = btn.getAttribute("data-era");
      audio.playDialTick();
      renderCatalog();
    });
  });

  // Class filter buttons
  classFilterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      classFilterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeClassFilter = btn.getAttribute("data-class");
      audio.playDialTick();
      renderCatalog();
    });
  });

  // Sort select handler
  sortSelect.addEventListener("change", (e) => {
    activeSort = e.target.value;
    renderCatalog();
  });

  // Reset Filters
  btnResetFilters.addEventListener("click", () => {
    activeEraFilter = "all";
    activeClassFilter = "all";
    activeSort = "default";
    searchQuery = "";
    searchInput.value = "";
    searchClearBtn.style.display = "none";
    sortSelect.value = "default";
    eraFilterButtons.forEach(b => b.classList.toggle("active", b.getAttribute("data-era") === "all"));
    classFilterButtons.forEach(b => b.classList.toggle("active", b.getAttribute("data-class") === "all"));
    renderCatalog();
  });

  /* ==========================================================================
     8. ALIEN MODAL (FULL DNA DOSSIER)
     ========================================================================== */
  const modal = document.getElementById("alien-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalAvatarBox = document.getElementById("modal-avatar-box");
  const modalDnaCode = document.getElementById("modal-dna-code");
  const modalEraBadge = document.getElementById("modal-era-badge");
  const modalAlienName = document.getElementById("modal-alien-name");
  const modalSpecies = document.getElementById("modal-species");
  const modalHomeworld = document.getElementById("modal-homeworld");
  const modalQuote = document.getElementById("modal-quote");
  const modalDescription = document.getElementById("modal-description");
  const modalHeight = document.getElementById("modal-height");
  const modalWeight = document.getElementById("modal-weight");
  const modalClass = document.getElementById("modal-class");
  const modalStatsBars = document.getElementById("modal-stats-bars");
  const modalAbilitiesList = document.getElementById("modal-abilities-list");
  const modalWeaknessesList = document.getElementById("modal-weaknesses-list");
  const modalSignatureMove = document.getElementById("modal-signature-move");
  const modalTransformActionBtn = document.getElementById("modal-transform-action-btn");
  let modalActiveAlien = null;

  function openAlienModal(alien) {
    modalActiveAlien = alien;
    audio.playScanPing();

    modalAvatarBox.innerHTML = icons[alien.id] || "";
    modalDnaCode.textContent = alien.dnaCode;
    modalEraBadge.textContent = alien.category.toUpperCase();
    modalAlienName.textContent = alien.name.toUpperCase();
    modalSpecies.textContent = alien.species;
    modalHomeworld.textContent = alien.homeworld;
    modalQuote.textContent = `"${alien.quote}"`;
    modalDescription.textContent = alien.description;
    modalHeight.textContent = alien.height;
    modalWeight.textContent = alien.weight;
    modalClass.textContent = alien.classType.toUpperCase();

    // Stats Bars
    const statLabels = [
      { key: "strength", label: "STRENGTH" },
      { key: "speed", label: "SPEED / AGILITY" },
      { key: "intelligence", label: "INTELLECT" },
      { key: "durability", label: "DURABILITY" },
      { key: "energy", label: "ENERGY OUTPUT" },
      { key: "combat", label: "COMBAT TACTICS" }
    ];

    modalStatsBars.innerHTML = statLabels.map(s => {
      const val = alien.stats[s.key] || 50;
      return `
        <div class="modal-stat-item">
          <div class="stat-meta">
            <span class="stat-label">${s.label}</span>
            <span class="stat-val font-bold">${val} / 100</span>
          </div>
          <div class="stat-bar-track">
            <div class="stat-bar-fill" style="width: ${val}%; background-color: ${alien.accentColor};"></div>
          </div>
        </div>
      `;
    }).join("");

    // Abilities & Weaknesses
    modalAbilitiesList.innerHTML = alien.abilities.map(a => `<li>${a}</li>`).join("");
    modalWeaknessesList.innerHTML = alien.weaknesses.map(w => `<li>${w}</li>`).join("");
    modalSignatureMove.textContent = alien.signatureMove;

    modal.style.display = "flex";
  }

  function closeAlienModal() {
    modal.style.display = "none";
    modalActiveAlien = null;
  }

  modalCloseBtn.addEventListener("click", closeAlienModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeAlienModal();
  });

  modalTransformActionBtn.addEventListener("click", () => {
    if (modalActiveAlien) {
      closeAlienModal();
      triggerTransformation(modalActiveAlien);
    }
  });

  /* ==========================================================================
     9. DNA BATTLE SIMULATOR
     ========================================================================== */
  const fighter1Select = document.getElementById("fighter-1-select");
  const fighter2Select = document.getElementById("fighter-2-select");
  const fighter1Avatar = document.getElementById("fighter-1-avatar");
  const fighter2Avatar = document.getElementById("fighter-2-avatar");
  const fighter1Name = document.getElementById("fighter-1-name");
  const fighter2Name = document.getElementById("fighter-2-name");
  const fighter1Species = document.getElementById("fighter-1-species");
  const fighter2Species = document.getElementById("fighter-2-species");
  const fighter1Stats = document.getElementById("fighter-1-stats");
  const fighter2Stats = document.getElementById("fighter-2-stats");

  const btnStartBattle = document.getElementById("btn-start-battle");
  const btnRandomMatchup = document.getElementById("btn-random-matchup");
  const battleTerminal = document.getElementById("battle-terminal");
  const battleWinnerBadge = document.getElementById("battle-winner-badge");
  const battleLogBody = document.getElementById("battle-log-body");

  function setupBattleArena() {
    // Populate dropdowns once
    if (fighter1Select.options.length === 0) {
      aliens.forEach(alien => {
        const opt1 = new Option(alien.name, alien.id);
        const opt2 = new Option(alien.name, alien.id);
        fighter1Select.add(opt1);
        fighter2Select.add(opt2);
      });
      // Defaults
      fighter1Select.value = "heatblast";
      fighter2Select.value = "diamondhead";
    }
    updateFighterCard(1, fighter1Select.value);
    updateFighterCard(2, fighter2Select.value);
  }

  function updateFighterCard(fighterNum, alienId) {
    const alien = aliens.find(a => a.id === alienId);
    if (!alien) return;

    if (fighterNum === 1) {
      fighter1Avatar.innerHTML = icons[alien.id] || "";
      fighter1Name.textContent = alien.name;
      fighter1Species.textContent = `SPECIES: ${alien.species}`;
      fighter1Stats.innerHTML = `
        <div class="mini-stat-row"><span>Strength</span><b>${alien.stats.strength}</b></div>
        <div class="mini-stat-row"><span>Speed</span><b>${alien.stats.speed}</b></div>
        <div class="mini-stat-row"><span>Energy</span><b>${alien.stats.energy}</b></div>
        <div class="mini-stat-row"><span>Durability</span><b>${alien.stats.durability}</b></div>
      `;
    } else {
      fighter2Avatar.innerHTML = icons[alien.id] || "";
      fighter2Name.textContent = alien.name;
      fighter2Species.textContent = `SPECIES: ${alien.species}`;
      fighter2Stats.innerHTML = `
        <div class="mini-stat-row"><span>Strength</span><b>${alien.stats.strength}</b></div>
        <div class="mini-stat-row"><span>Speed</span><b>${alien.stats.speed}</b></div>
        <div class="mini-stat-row"><span>Energy</span><b>${alien.stats.energy}</b></div>
        <div class="mini-stat-row"><span>Durability</span><b>${alien.stats.durability}</b></div>
      `;
    }
  }

  fighter1Select.addEventListener("change", (e) => {
    updateFighterCard(1, e.target.value);
    audio.playDialTick();
  });
  fighter2Select.addEventListener("change", (e) => {
    updateFighterCard(2, e.target.value);
    audio.playDialTick();
  });

  btnRandomMatchup.addEventListener("click", () => {
    const idx1 = Math.floor(Math.random() * aliens.length);
    let idx2 = Math.floor(Math.random() * aliens.length);
    if (idx1 === idx2) idx2 = (idx2 + 1) % aliens.length;

    fighter1Select.value = aliens[idx1].id;
    fighter2Select.value = aliens[idx2].id;
    updateFighterCard(1, aliens[idx1].id);
    updateFighterCard(2, aliens[idx2].id);
    audio.playDialTick();
  });

  btnStartBattle.addEventListener("click", () => {
    const alien1 = aliens.find(a => a.id === fighter1Select.value);
    const alien2 = aliens.find(a => a.id === fighter2Select.value);
    if (!alien1 || !alien2) return;

    audio.playTransformationSlam();
    battleTerminal.style.display = "block";
    battleWinnerBadge.textContent = "SIMULATING COMBAT...";
    battleLogBody.innerHTML = `<div class="log-round">Synchronizing Galvanic combat matrix between ${alien1.name} and ${alien2.name}...</div>`;

    setTimeout(() => {
      simulateBattle(alien1, alien2);
    }, 600);
  });

  function simulateBattle(a1, a2) {
    let score1 = (a1.stats.strength * 1.2) + (a1.stats.speed * 1.1) + (a1.stats.energy * 1.3) + a1.stats.durability;
    let score2 = (a2.stats.strength * 1.2) + (a2.stats.speed * 1.1) + (a2.stats.energy * 1.3) + a2.stats.durability;

    // Special elemental affinities / matchup logic
    let matchupNote = "";
    if (a1.id === "heatblast" && a2.id === "swampfire") {
      score1 += 25;
      matchupNote = "Elemental synergy: Extreme heat drives Swampfire into rapid chlorokinetic overdrive, but fire favors Heatblast!";
    } else if (a1.id === "diamondhead" && a2.stats.energy > 80) {
      score1 += 35;
      matchupNote = `Crystalline Prism: Diamondhead's silicate structure effortlessly refracts ${a2.name}'s high-energy attacks!`;
    } else if (a2.id === "diamondhead" && a1.stats.energy > 80) {
      score2 += 35;
      matchupNote = `Crystalline Prism: Diamondhead's silicate structure effortlessly refracts ${a1.name}'s high-energy attacks!`;
    } else if (a1.id === "echoecho" && (a2.id === "diamondhead" || a2.id === "chromastone")) {
      score1 += 40;
      matchupNote = `Harmonic Resonance: Echo Echo's ultrasonic screams resonate with brittle crystalline matter, causing micro-fractures!`;
    } else if (a1.id === "alienx" || a2.id === "alienx") {
      matchupNote = "Cosmic Paradox: Celestialsapien reality-bending transcends physical physics parameters!";
    }

    const winner = score1 >= score2 ? a1 : a2;
    const loser = score1 >= score2 ? a2 : a1;

    battleWinnerBadge.textContent = `VICTOR: ${winner.name.toUpperCase()}`;
    battleWinnerBadge.style.color = winner.accentColor;

    battleLogBody.innerHTML = `
      <div class="log-round">
        <span class="log-round-num">[ROUND 1: OPENING ENGAGEMENT]</span><br>
        ${a1.name} initiates with ${a1.signatureMove.split("-")[0].trim()}, while ${a2.name} counters leveraging ${a2.stats.speed > a1.stats.speed ? 'superior agility to flank' : 'heavy defensive plating to brace'}.
      </div>
      <div class="log-round">
        <span class="log-round-num">[ROUND 2: CLIMACTIC CLASH]</span><br>
        ${matchupNote ? `<em>${matchupNote}</em><br>` : ''}
        ${loser.name} unleashes high-output counter-measures, but ${winner.name} exploits ${winner.stats.combat > loser.stats.combat ? 'superior martial tactics' : 'overwhelming physical output'} to break defensive posture!
      </div>
      <div class="log-round">
        <span class="log-round-num">[ROUND 3: DECISIVE STRIKE]</span><br>
        ${winner.name} shouts: <em>"${winner.quote}"</em> and lands the final blow, disabling ${loser.name}'s bio-frequency!
      </div>
      <div class="log-winner">
        🏆 SIMULATION CONCLUDED: ${winner.name} (${winner.species}) DECLARED THE VICTOR!
      </div>
    `;
  }

  /* ==========================================================================
     10. BIOMETRIC DNA MATCHER QUIZ
     ========================================================================== */
  const quizCard = document.getElementById("quiz-card");
  const quizResultCard = document.getElementById("quiz-result-card");
  const quizProgressFill = document.getElementById("quiz-progress-fill");
  const quizStepIndicator = document.getElementById("quiz-step-indicator");
  const quizQuestionText = document.getElementById("quiz-question-text");
  const quizOptionsContainer = document.getElementById("quiz-options-container");

  const resultAlienAvatar = document.getElementById("result-alien-avatar");
  const resultAlienName = document.getElementById("result-alien-name");
  const resultAlienSpecies = document.getElementById("result-alien-species");
  const resultAlienDesc = document.getElementById("result-alien-desc");
  const btnQuizTransformNow = document.getElementById("btn-quiz-transform-now");
  const btnRetakeQuiz = document.getElementById("btn-retake-quiz");

  const QUIZ_QUESTIONS = [
    {
      q: "Vilgax's dreadnought fleet drops out of hyperspace over your city! What is your immediate reaction?",
      options: [
        { text: "Charge straight into the vanguard with quad-fists swinging!", type: "strength" },
        { text: "Blitz through their supply lines at Mach 4 before they can raise shields.", type: "speed" },
        { text: "Hack into their flagship mainframe and remotely overload their hyperdrive.", type: "tech" },
        { text: "Unleash a scorching fire barrage and magma crater underneath their landing craft.", type: "fire" }
      ]
    },
    {
      q: "You are trapped in an impenetrable underground titanium bunker with no exits. How do you escape?",
      options: [
        { text: "Shift into an intangible ghost and phase clean through the 10-foot reinforced steel.", type: "stealth" },
        { text: "Curl into an armored wrecking sphere and bounce off the walls until the door crumbles.", type: "strength" },
        { text: "Merge directly into the electronic door locking mechanism and command it open.", type: "tech" },
        { text: "Melt through the bunker foundation with continuous 2,000-degree plasma streams.", type: "fire" }
      ]
    },
    {
      q: "What is your philosophy in the heat of battle?",
      options: [
        { text: "'If brute force doesn't solve your problem, you aren't using enough of it!'", type: "strength" },
        { text: "'Float like a phantom, strike from absolute zero where they can never touch you.'", type: "stealth" },
        { text: "'Outthink the enemy: high intellect beats raw brawn every single time.'", type: "tech" },
        { text: "'Reality is a playground—rewrite the cosmic rules of space and time.'", type: "cosmic" }
      ]
    },
    {
      q: "Which celestial environment would you feel most naturally at home?",
      options: [
        { text: "The fiery molten lava lakes of planet Pyros.", type: "fire" },
        { text: "The lightning-speed supersonic storm plains of Kinet.", type: "speed" },
        { text: "The crystalline glittering spires of Petropia.", type: "strength" },
        { text: "The transcendent Forge of Creation beyond space and time.", type: "cosmic" }
      ]
    }
  ];

  let matchedAlien = null;

  function setupQuiz() {
    currentQuizStep = 0;
    quizScores = { strength: 0, speed: 0, tech: 0, fire: 0, stealth: 0, cosmic: 0 };
    quizCard.style.display = "block";
    quizResultCard.style.display = "none";
    loadQuizQuestion();
  }

  function loadQuizQuestion() {
    const q = QUIZ_QUESTIONS[currentQuizStep];
    const pct = ((currentQuizStep + 1) / QUIZ_QUESTIONS.length) * 100;
    quizProgressFill.style.width = `${pct}%`;
    quizStepIndicator.textContent = `SCENARIO ${currentQuizStep + 1} OF ${QUIZ_QUESTIONS.length}`;
    quizQuestionText.textContent = q.q;

    quizOptionsContainer.innerHTML = q.options.map((opt, i) => {
      const markers = ["A", "B", "C", "D"];
      return `
        <button class="quiz-opt-btn" data-type="${opt.type}">
          <span class="quiz-opt-marker">[${markers[i]}]</span>
          <span>${opt.text}</span>
        </button>
      `;
    }).join("");

    quizOptionsContainer.querySelectorAll(".quiz-opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-type");
        quizScores[type] = (quizScores[type] || 0) + 1;
        audio.playDialTick();

        if (currentQuizStep < QUIZ_QUESTIONS.length - 1) {
          currentQuizStep++;
          loadQuizQuestion();
        } else {
          evaluateQuizResult();
        }
      });
    });
  }

  function evaluateQuizResult() {
    // Find dominant style
    let maxType = "strength";
    let maxVal = -1;
    for (const [k, v] of Object.entries(quizScores)) {
      if (v > maxVal) {
        maxVal = v;
        maxType = k;
      }
    }

    // Match to an alien of that class
    const pool = aliens.filter(a => a.classType === maxType);
    matchedAlien = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : aliens[0];

    audio.playCorePopup();
    quizCard.style.display = "none";
    quizResultCard.style.display = "flex";

    resultAlienAvatar.innerHTML = icons[matchedAlien.id] || "";
    resultAlienName.textContent = matchedAlien.name.toUpperCase();
    resultAlienSpecies.textContent = `PRIMARY DNA SIGNATURE: ${matchedAlien.species} (${matchedAlien.homeworld})`;
    resultAlienDesc.textContent = `Your biological decision matrix is perfectly synchronized with ${matchedAlien.name}. ${matchedAlien.description}`;
  }

  btnQuizTransformNow.addEventListener("click", () => {
    if (matchedAlien) {
      triggerTransformation(matchedAlien);
    }
  });

  btnRetakeQuiz.addEventListener("click", setupQuiz);

  /* ==========================================================================
     11. KEYBOARD SHORTCUTS
     ========================================================================== */
  window.addEventListener("keydown", (e) => {
    if (modal.style.display === "flex") {
      if (e.key === "Escape") closeAlienModal();
      return;
    }
    if (e.key === "ArrowLeft") {
      rotateDial("prev");
    } else if (e.key === "ArrowRight") {
      rotateDial("next");
    } else if (e.key === " " && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "SELECT") {
      e.preventDefault();
      triggerTransformation(aliens[currentAlienIndex]);
    }
  });

  /* ==========================================================================
     12. INITIALIZATION
     ========================================================================== */
  updateDialDisplay();
  renderCatalog();
});
