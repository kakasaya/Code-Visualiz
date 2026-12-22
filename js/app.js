/**
 * app.js
 * Pengendali utama UI Media Interaktif Algoritma JavaScript (AlgoViz JS).
 */

(function () {
  'use strict';

  const TOPICS = window.AlgoScenarios;
  const Flowchart = window.AlgoFlowchart;

  const state = {
    topicId: 'percabangan',
    scenarioId: 'grade',
    inputs: {},
    compiled: null,
    stepIndex: 0,
    inspectedLine: null,
    isPlaying: false,
    timerId: null,
    speedMs: 1100
  };

  // DOM References
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  const navItems = document.querySelectorAll('.nav-link');
  const topicTabs = document.querySelectorAll('.topic-tab');
  const scenarioPills = document.getElementById('scenarioPills');
  const inputControlsForm = document.getElementById('inputControlsForm');

  const btnReset = document.getElementById('btnReset');
  const btnPrev = document.getElementById('btnPrev');
  const btnPlay = document.getElementById('btnPlay');
  const btnNext = document.getElementById('btnNext');
  const iconPlay = document.getElementById('iconPlay');
  const iconPause = document.getElementById('iconPause');
  const playBtnText = document.getElementById('playBtnText');
  const speedSelect = document.getElementById('speedSelect');

  const stepCounterLabel = document.getElementById('stepCounterLabel');
  const phaseBadge = document.getElementById('phaseBadge');
  const progressTrack = document.getElementById('progressTrack');
  const progressFill = document.getElementById('progressFill');

  const codeFileLabel = document.getElementById('codeFileLabel');
  const codeContainer = document.getElementById('codeContainer');
  const activeLineBadge = document.getElementById('activeLineBadge');
  const explainStaticText = document.getElementById('explainStaticText');
  const explainDynamicText = document.getElementById('explainDynamicText');

  const flowchartViewport = document.getElementById('flowchartViewport');
  const flowStatusPill = document.getElementById('flowStatusPill');
  const memoryStripTitle = document.getElementById('memoryStripTitle');
  const arrayActionNote = document.getElementById('arrayActionNote');
  const arrayBoxesWrap = document.getElementById('arrayBoxesWrap');
  const varsTableBody = document.getElementById('varsTableBody');
  const consoleOutput = document.getElementById('consoleOutput');
  const btnQuickHelp = document.getElementById('btnQuickHelp');
  const quickHelpDrawer = document.getElementById('quickHelpDrawer');
  const mobileViewTabs = document.getElementById('mobileViewTabs');
  const workbenchGrid = document.getElementById('workbenchGrid');
  const flowLiveExplain = document.getElementById('flowLiveExplain');

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /**
   * Pewarnaan sintaks JavaScript sederhana dan aman berbasis token.
   */
  function highlightJS(line) {
    const tokenRegex =
      /(\/\/.*$)|("(?:[^"\\]|\\.)*")|(\b(?:let|const|var|if|else|for|while|function|return)\b)|(\b(?:true|false|null|undefined)\b)|(\b(?:console|log|push|pop|length)\b)|(\b\d+(?:\.\d+)?\b)|(>=|<=|===|!==|&&|\|\||\+\+|--|[=><+\-*/])/g;

    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(line.slice(lastIndex, match.index));
      }
      const token = match[0];
      let cls = '';
      if (match[1]) cls = 'tok-cm';
      else if (match[2]) cls = 'tok-str';
      else if (match[3]) cls = 'tok-kw';
      else if (match[4]) cls = 'tok-bool';
      else if (match[5]) cls = 'tok-fn';
      else if (match[6]) cls = 'tok-num';
      else if (match[7]) cls = 'tok-op';

      result += cls
        ? `<span class="${cls}">${escapeHtml(token)}</span>`
        : escapeHtml(token);
      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < line.length) {
      result += escapeHtml(line.slice(lastIndex));
    }
    return result || '&nbsp;';
  }

  function stopPlayback() {
    state.isPlaying = false;
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    btnPlay.classList.remove('playing');
    iconPlay.style.display = 'inline';
    iconPause.style.display = 'none';
    playBtnText.textContent = 'Putar Alur';
  }

  function startPlayback() {
    if (!state.compiled) return;
    if (state.stepIndex >= state.compiled.steps.length - 1) {
      state.stepIndex = 0;
      renderStep();
    }
    state.isPlaying = true;
    state.inspectedLine = null;
    btnPlay.classList.add('playing');
    iconPlay.style.display = 'none';
    iconPause.style.display = 'inline';
    playBtnText.textContent = 'Jeda';

    if (state.timerId) clearInterval(state.timerId);
    state.timerId = setInterval(() => {
      if (state.stepIndex < state.compiled.steps.length - 1) {
        state.stepIndex++;
        renderStep();
      } else {
        stopPlayback();
      }
    }, state.speedMs);
  }

  function togglePlayback() {
    if (state.isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  }

  function selectTopic(topicId) {
    if (!TOPICS[topicId]) return;
    stopPlayback();
    state.topicId = topicId;
    const scenarioKeys = Object.keys(TOPICS[topicId].scenarios);
    state.scenarioId = scenarioKeys[0];

    topicTabs.forEach((tab) => {
      const isActive = tab.dataset.topic === topicId;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    loadScenario(state.scenarioId);
  }

  function loadScenario(scenarioId) {
    stopPlayback();
    const topic = TOPICS[state.topicId];
    const scenario = topic.scenarios[scenarioId];
    if (!scenario) return;

    state.scenarioId = scenarioId;
    state.inputs = Object.assign({}, scenario.defaultInputs);
    state.inspectedLine = null;

    codeFileLabel.textContent = topic.fileName;
    memoryStripTitle.textContent = topic.memoryTitle;

    renderScenarioPills();
    renderInputControls();
    compileAndReset();
  }

  function renderScenarioPills() {
    const topic = TOPICS[state.topicId];
    scenarioPills.innerHTML = '';

    Object.keys(topic.scenarios).forEach((key) => {
      const sc = topic.scenarios[key];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scenario-pill' + (key === state.scenarioId ? ' active' : '');
      btn.textContent = sc.name;
      btn.addEventListener('click', () => loadScenario(key));
      scenarioPills.appendChild(btn);
    });
  }

  function renderInputControls() {
    const scenario = TOPICS[state.topicId].scenarios[state.scenarioId];
    inputControlsForm.innerHTML = '';

    scenario.controls.forEach((ctrl) => {
      const group = document.createElement('div');
      group.className = 'input-group';

      const label = document.createElement('label');
      const inputId = `ctrl_${ctrl.key}`;
      label.setAttribute('for', inputId);
      label.textContent = ctrl.label + ':';
      group.appendChild(label);

      const input = document.createElement('input');
      input.id = inputId;
      input.name = ctrl.key;
      input.type = ctrl.type;

      if (ctrl.type === 'checkbox') {
        input.checked = Boolean(state.inputs[ctrl.key]);
      } else {
        input.value = state.inputs[ctrl.key];
        if (ctrl.min !== undefined) input.min = ctrl.min;
        if (ctrl.max !== undefined) input.max = ctrl.max;
        if (ctrl.step !== undefined) input.step = ctrl.step;
        if (ctrl.placeholder) input.placeholder = ctrl.placeholder;
      }

      group.appendChild(input);

      if (ctrl.randomize) {
        const rndBtn = document.createElement('button');
        rndBtn.type = 'button';
        rndBtn.className = 'btn-secondary-sm';
        rndBtn.textContent = 'Acak';
        rndBtn.title = 'Buat angka acak untuk array';
        rndBtn.addEventListener('click', () => {
          const len = 5;
          const nums = Array.from({ length: len }, () => Math.floor(Math.random() * 85) + 5);
          input.value = nums.join(', ');
          state.inputs[ctrl.key] = input.value;
          compileAndReset();
        });
        group.appendChild(rndBtn);
      }

      inputControlsForm.appendChild(group);
    });

    const applyBtn = document.createElement('button');
    applyBtn.type = 'submit';
    applyBtn.className = 'btn-apply';
    applyBtn.textContent = 'Terapkan';
    inputControlsForm.appendChild(applyBtn);
  }

  function compileAndReset() {
    stopPlayback();
    const scenario = TOPICS[state.topicId].scenarios[state.scenarioId];
    state.compiled = scenario.build(state.inputs);
    state.stepIndex = 0;
    state.inspectedLine = null;
    renderStep();
  }

  function renderCode(step) {
    const { code } = state.compiled;
    codeContainer.innerHTML = '';

    code.forEach((lineText, idx) => {
      const lineNo = idx + 1;
      const isActive = step && step.line === lineNo;
      const isInspected = state.inspectedLine === lineNo && !isActive;

      const row = document.createElement('div');
      let cls = 'code-line';
      if (isActive) {
        cls += ' active-line';
        if (step.conditionResult === true) cls += ' cond-true';
        if (step.conditionResult === false) cls += ' cond-false';
      } else if (isInspected) {
        cls += ' inspected';
      }
      row.className = cls;

      const numSpan = document.createElement('span');
      numSpan.className = 'line-num';
      numSpan.textContent = lineNo;

      const ptrSpan = document.createElement('span');
      ptrSpan.className = 'line-pointer';
      ptrSpan.textContent = '▶';

      const codeSpan = document.createElement('span');
      codeSpan.className = 'line-code';
      codeSpan.innerHTML = highlightJS(lineText);

      row.appendChild(numSpan);
      row.appendChild(ptrSpan);
      row.appendChild(codeSpan);

      if (isActive && step.conditionResult !== null) {
        const tag = document.createElement('span');
        tag.className =
          'line-tag ' + (step.conditionResult ? 'line-tag-true' : 'line-tag-false');
        tag.textContent = step.conditionResult ? '✓ true' : '✕ false';
        row.appendChild(tag);
      }

      row.addEventListener('click', () => {
        state.inspectedLine = lineNo;
        renderCode(step);
        renderExplanation(step);
      });

      codeContainer.appendChild(row);
      if (isActive) {
        const top = row.offsetTop;
        const containerH = codeContainer.clientHeight;
        if (top < codeContainer.scrollTop || top + row.offsetHeight > codeContainer.scrollTop + containerH) {
          codeContainer.scrollTop = Math.max(0, top - containerH / 2 + row.offsetHeight / 2);
        }
      }
    });
  }

  function renderExplanation(step) {
    const displayLine = state.inspectedLine || step.line;
    const staticMsg =
      state.compiled.staticExplain[displayLine] ||
      'Baris penutup atau struktur blok program.';

    if (state.inspectedLine && state.inspectedLine !== step.line) {
      activeLineBadge.textContent = `Inspeksi Baris ${displayLine} (Aktif: Baris ${step.line})`;
    } else {
      activeLineBadge.textContent = `Baris ${step.line}`;
    }

    explainStaticText.innerHTML = staticMsg;
    explainDynamicText.innerHTML = step.explanation;
    if (flowLiveExplain) {
      flowLiveExplain.innerHTML = `<strong>Baris ${step.line}:</strong> ${step.explanation}`;
    }
  }

  function renderMemoryStrip(step) {
    const arrState = step.arrayState;
    arrayBoxesWrap.innerHTML = '';

    if (!arrState) {
      arrayActionNote.textContent = '-';
      return;
    }

    arrayActionNote.textContent = arrState.note || '';
    const track = document.createElement('div');
    track.className = 'array-track';

    arrState.items.forEach((item, idx) => {
      const cell = document.createElement('div');
      let cls = 'array-cell';
      let pointerText = '';

      if (arrState.mode === 'array') {
        if (idx === arrState.activeIndex && idx === arrState.maxIndex) {
          cls += ' is-active is-max';
          pointerText = 'i / maks';
        } else if (idx === arrState.activeIndex) {
          cls += ' is-active';
          pointerText = 'i = ' + idx;
        } else if (idx === arrState.maxIndex) {
          cls += ' is-max';
          pointerText = 'maks';
        } else if (idx === arrState.foundIndex) {
          cls += ' is-found';
          pointerText = 'baru';
        }
      } else if (arrState.mode === 'branches') {
        if (idx === arrState.foundIndex) {
          cls += ' is-found';
          pointerText = '✓ dipilih';
        } else if (idx === arrState.activeIndex) {
          cls += ' is-active';
          pointerText = 'cek';
        }
      } else if (arrState.mode === 'loop') {
        if (idx === arrState.activeIndex) {
          cls += ' is-active';
          pointerText = 'aktif';
        } else if (idx < arrState.doneCount) {
          cls += ' is-done';
        }
      }

      cell.className = cls;

      const ptr = document.createElement('div');
      ptr.className = 'array-pointer';
      ptr.textContent = pointerText;

      const box = document.createElement('div');
      box.className = 'array-box';
      box.textContent = item.label;

      const idxLabel = document.createElement('div');
      idxLabel.className = 'array-index';
      if (arrState.mode === 'array') {
        idxLabel.textContent = `[${idx}]`;
      } else {
        idxLabel.textContent = item.sub || '';
      }

      cell.appendChild(ptr);
      cell.appendChild(box);
      cell.appendChild(idxLabel);
      track.appendChild(cell);
    });

    arrayBoxesWrap.appendChild(track);
  }

  function renderVariables(step) {
    varsTableBody.innerHTML = '';
    const keys = Object.keys(step.vars || {});
    if (keys.length === 0) {
      const tr = document.createElement('tr');
      tr.innerHTML = '<td colspan="3" style="color:#64748b;">Belum ada variabel</td>';
      varsTableBody.appendChild(tr);
      return;
    }

    keys.forEach((key) => {
      const info = step.vars[key];
      const tr = document.createElement('tr');
      tr.className = 'var-row' + (info.changed ? ' var-changed' : '');

      const tdName = document.createElement('td');
      tdName.textContent = key;

      const tdType = document.createElement('td');
      tdType.innerHTML = `<span class="var-type-pill">${escapeHtml(info.type)}</span>`;

      const tdVal = document.createElement('td');
      tdVal.textContent = String(info.value);

      tr.appendChild(tdName);
      tr.appendChild(tdType);
      tr.appendChild(tdVal);
      varsTableBody.appendChild(tr);
    });
  }

  function renderConsole(step) {
    consoleOutput.innerHTML = '';
    if (!step.console || step.console.length === 0) {
      consoleOutput.innerHTML =
        '<div class="console-empty">Belum ada output console...</div>';
      return;
    }

    step.console.forEach((line) => {
      const row = document.createElement('div');
      row.className = 'console-line';
      row.innerHTML = `<span class="console-prompt">&gt;</span><span>${escapeHtml(line)}</span>`;
      consoleOutput.appendChild(row);
    });
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }

  function renderStep() {
    if (!state.compiled) return;
    const steps = state.compiled.steps;
    const total = steps.length;
    const step = steps[state.stepIndex];

    // Update playback controls & progress
    stepCounterLabel.textContent = `Langkah ${state.stepIndex + 1} / ${total}`;
    phaseBadge.textContent = step.phase;
    flowStatusPill.textContent = step.phase;
    const pct = total > 1 ? ((state.stepIndex + 1) / total) * 100 : 100;
    progressFill.style.width = `${pct}%`;

    btnPrev.disabled = state.stepIndex <= 0;
    btnNext.disabled = state.stepIndex >= total - 1;

    // Collect visited nodes up to current step
    const visited = new Set();
    for (let i = 0; i <= state.stepIndex; i++) {
      if (steps[i].nodeId) visited.add(steps[i].nodeId);
    }

    renderCode(step);
    renderExplanation(step);
    Flowchart.render(flowchartViewport, state.compiled.flowchart, step, visited);
    renderMemoryStrip(step);
    renderVariables(step);
    renderConsole(step);
  }

  // ==================== EVENT LISTENERS ====================
  topicTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      selectTopic(tab.dataset.topic);
    });
  });

  document.querySelectorAll('[data-jump-topic]').forEach((el) => {
    el.addEventListener('click', () => {
      const targetTopic = el.getAttribute('data-jump-topic');
      if (targetTopic) selectTopic(targetTopic);
    });
  });

  inputControlsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const scenario = TOPICS[state.topicId].scenarios[state.scenarioId];
    scenario.controls.forEach((ctrl) => {
      const inputEl = document.getElementById(`ctrl_${ctrl.key}`);
      if (!inputEl) return;
      state.inputs[ctrl.key] =
        ctrl.type === 'checkbox' ? inputEl.checked : inputEl.value;
    });
    compileAndReset();
  });

  btnPlay.addEventListener('click', togglePlayback);

  btnNext.addEventListener('click', () => {
    stopPlayback();
    state.inspectedLine = null;
    if (state.stepIndex < state.compiled.steps.length - 1) {
      state.stepIndex++;
      renderStep();
    }
  });

  btnPrev.addEventListener('click', () => {
    stopPlayback();
    state.inspectedLine = null;
    if (state.stepIndex > 0) {
      state.stepIndex--;
      renderStep();
    }
  });

  btnReset.addEventListener('click', () => {
    stopPlayback();
    state.inspectedLine = null;
    state.stepIndex = 0;
    renderStep();
  });

  speedSelect.addEventListener('change', () => {
    state.speedMs = Number(speedSelect.value) || 1100;
    if (state.isPlaying) {
      startPlayback();
    }
  });

  progressTrack.addEventListener('click', (e) => {
    if (!state.compiled) return;
    stopPlayback();
    state.inspectedLine = null;
    const rect = progressTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const idx = Math.round(ratio * (state.compiled.steps.length - 1));
    state.stepIndex = idx;
    renderStep();
  });

  // Keyboard shortcuts (ignore when typing inside input/select)
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.code === 'Space') {
      e.preventDefault();
      togglePlayback();
    } else if (e.code === 'ArrowRight') {
      if (!btnNext.disabled) btnNext.click();
    } else if (e.code === 'ArrowLeft') {
      if (!btnPrev.disabled) btnPrev.click();
    } else if (e.key === 'r' || e.key === 'R') {
      btnReset.click();
    }
  });

  // Mobile navigation toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  navItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Highlight active section in navbar on scroll (only if multi-section page)
  const sections = ['hero', 'petunjuk', 'media-interaktif']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav() {
    if (sections.length <= 1) return;
    const scrollPos = window.scrollY + 90;
    let currentId = sections[0].id;
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });
    navItems.forEach((link) => {
      if (!link.dataset.section) return;
      link.classList.toggle('active', link.dataset.section === currentId);
    });
  }

  if (sections.length > 1) {
    window.addEventListener('scroll', updateActiveNav, { passive: true });
  }

  if (btnQuickHelp && quickHelpDrawer) {
    btnQuickHelp.addEventListener('click', () => {
      const willOpen = quickHelpDrawer.hasAttribute('hidden');
      if (willOpen) {
        quickHelpDrawer.removeAttribute('hidden');
      } else {
        quickHelpDrawer.setAttribute('hidden', '');
      }
      btnQuickHelp.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      btnQuickHelp.classList.toggle('active', willOpen);
    });
  }

  if (mobileViewTabs && workbenchGrid) {
    mobileViewTabs.querySelectorAll('.mv-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const view = tab.dataset.view || 'all';
        workbenchGrid.setAttribute('data-mobile-view', view);
        mobileViewTabs.querySelectorAll('.mv-tab').forEach((b) => {
          b.classList.toggle('active', b === tab);
        });
      });
    });
  }

  // Initial Boot (read ?topic= query param if present)
  const params = new URLSearchParams(window.location.search);
  const requestedTopic = params.get('topic');
  const initialTopic = TOPICS[requestedTopic] ? requestedTopic : 'percabangan';
  selectTopic(initialTopic);
  updateActiveNav();
})();
