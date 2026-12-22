/**
 * eval.js
 * Modul Evaluasi Pemahaman interaktif untuk materi Percabangan, Perulangan, dan Array.
 */

(function () {
  'use strict';

  const QUESTIONS = [
    // ==================== PERCABANGAN ====================
    {
      id: 'p1',
      topic: 'percabangan',
      topicLabel: 'Percabangan',
      question: 'Perhatikan potongan kode berikut. Jika variabel nilai = 76, predikat grade apa yang dihasilkan?',
      code: [
        'let nilai = 76;',
        'let grade = "";',
        'if (nilai >= 85) { grade = "A"; }',
        'else if (nilai >= 70) { grade = "B"; }',
        'else if (nilai >= 55) { grade = "C"; }',
        'else { grade = "D"; }'
      ].join('\n'),
      options: ['"A"', '"B"', '"C"', '"D"'],
      correctIndex: 1,
      explain: 'Kondisi pertama (76 >= 85) bernilai false, lalu sistem memeriksa else if (76 >= 70) yang bernilai true. Maka grade diisi "B" dan cabang di bawahnya dilewati.'
    },
    {
      id: 'p2',
      topic: 'percabangan',
      topicLabel: 'Percabangan',
      question: 'Pada aturan diskon menggunakan operator && (AND), berapakah nilai diskon yang didapat jika totalBelanja = 120000 dan isMember = false?',
      code: [
        'let totalBelanja = 120000;',
        'let isMember = false;',
        'let diskon = 0;',
        'if (totalBelanja >= 100000 && isMember) {',
        '  diskon = 0.2;',
        '} else if (totalBelanja >= 100000) {',
        '  diskon = 0.1;',
        '} else { diskon = 0; }'
      ].join('\n'),
      options: ['0.2 (20%)', '0.1 (10%)', '0 (0%)', 'Error karena isMember false'],
      correctIndex: 1,
      explain: 'Operator && mewajibkan kedua syarat bernilai true. Karena isMember bernilai false, kondisi pertama gagal dan masuk ke else if (totalBelanja >= 100000) yang menghasilkan diskon 0.1 (10%).'
    },
    {
      id: 'p3',
      topic: 'percabangan',
      topicLabel: 'Percabangan',
      question: 'Kapan blok perintah di dalam cabang else pada struktur if / else if / else dijalankan oleh komputer?',
      code: null,
      options: [
        'Selalu dijalankan di setiap akhir program',
        'Hanya jika kondisi pertama (if) bernilai true',
        'Jika seluruh kondisi if dan else if di atasnya bernilai false',
        'Jika program mengalami perulangan'
      ],
      correctIndex: 2,
      explain: 'Blok else adalah jalur cadangan terakhir yang hanya dieksekusi apabila semua syarat if dan else if sebelumnya bernilai false.'
    },

    // ==================== PERULANGAN ====================
    {
      id: 'l1',
      topic: 'perulangan',
      topicLabel: 'Perulangan',
      question: 'Berapakah nilai akhir variabel total setelah perulangan for di bawah ini selesai dijalankan?',
      code: [
        'let total = 0;',
        'for (let i = 1; i <= 3; i++) {',
        '  total = total + i;',
        '}',
        'console.log(total);'
      ].join('\n'),
      options: ['3', '5', '6', '10'],
      correctIndex: 2,
      explain: 'Loop berjalan 3 kali: saat i=1 total=0+1=1, saat i=2 total=1+2=3, saat i=3 total=3+3=6. Saat i=4 kondisi 4<=3 bernilai false sehingga hasil akhirnya 6.'
    },
    {
      id: 'l2',
      topic: 'perulangan',
      topicLabel: 'Perulangan',
      question: 'Pada perulangan for (let i = 1; i <= 4; i++), berapakah nilai i tepat saat kondisi i <= 4 bernilai false dan loop berhenti?',
      code: null,
      options: ['3', '4', '5', '0'],
      correctIndex: 2,
      explain: 'Setelah iterasi i = 4 selesai, perintah i++ menaikkan i menjadi 5. Kemudian pengecekan 5 <= 4 bernilai false sehingga loop berhenti.'
    },
    {
      id: 'l3',
      topic: 'perulangan',
      topicLabel: 'Perulangan',
      question: 'Mengapa baris hitung--; sangat penting di dalam blok perulangan while (hitung > 0)?',
      code: [
        'let hitung = 4;',
        'while (hitung > 0) {',
        '  console.log(hitung);',
        '  hitung--;',
        '}'
      ].join('\n'),
      options: [
        'Agar angka langsung berubah menjadi 10',
        'Agar nilai hitung berkurang hingga mencapai 0 dan loop dapat berhenti',
        'Agar console.log hanya berjalan satu kali',
        'Agar variabel berubah menjadi tipe array'
      ],
      correctIndex: 1,
      explain: 'Tanpa decrement (hitung--), nilai hitung akan selalu 4 (> 0) selamanya dan menyebabkan perulangan tak terbatas (infinite loop).'
    },

    // ==================== ARRAY ====================
    {
      id: 'a1',
      topic: 'array',
      topicLabel: 'Array',
      question: 'Diketahui array angka di bawah ini. Nilai apakah yang diambil oleh ekspresi angka[2]?',
      code: 'let angka = [14, 42, 9, 58, 27];\nconsole.log(angka[2]);',
      options: ['14', '42', '9', '58'],
      correctIndex: 2,
      explain: 'Indeks array selalu dimulai dari 0: angka[0] = 14, angka[1] = 42, dan angka[2] = 9.'
    },
    {
      id: 'a2',
      topic: 'array',
      topicLabel: 'Array',
      question: 'Perhatikan operasi push() dan pop() berikut. Apa nilai variabel dihapus dan isi akhir array daftar?',
      code: [
        'let daftar = [10, 20];',
        'daftar.push(35);',
        'let dihapus = daftar.pop();'
      ].join('\n'),
      options: [
        'dihapus = 35, daftar = [10, 20]',
        'dihapus = 10, daftar = [20, 35]',
        'dihapus = 20, daftar = [10, 35]',
        'dihapus = 35, daftar = [10, 20, 35]'
      ],
      correctIndex: 0,
      explain: 'push(35) menambah 35 ke akhir array menjadi [10, 20, 35], lalu pop() menghapus elemen terakhir (35) sehingga daftar kembali [10, 20] dan dihapus bernilai 35.'
    },
    {
      id: 'a3',
      topic: 'array',
      topicLabel: 'Array',
      question: 'Jika sebuah array memiliki 5 elemen (daftar.length === 5), berapakah nomor indeks elemen paling terakhirnya?',
      code: null,
      options: ['5', '4', '6', '1'],
      correctIndex: 1,
      explain: 'Karena penomoran indeks dimulai dari 0 (0, 1, 2, 3, 4), indeks elemen terakhir selalu sama dengan length - 1 yaitu 4.'
    }
  ];

  const evalState = {
    mode: 'all',
    participantName: '',
    activeList: [],
    currentIndex: 0,
    selectedOption: null,
    checked: false,
    score: 0,
    topicStats: {}
  };

  // DOM Elements
  const startView = document.getElementById('evalStartView');
  const quizView = document.getElementById('evalQuizView');
  const resultView = document.getElementById('evalResultView');
  if (!startView || !quizView || !resultView) return;

  const nameInput = document.getElementById('evalParticipantName');
  const modeButtons = document.querySelectorAll('.eval-mode-btn');
  const btnStartEval = document.getElementById('btnStartEval');

  const qCounter = document.getElementById('evalQCounter');
  const qTopicPill = document.getElementById('evalQTopicPill');
  const liveScore = document.getElementById('evalLiveScore');
  const progressFill = document.getElementById('evalProgressFill');
  const questionText = document.getElementById('evalQuestionText');
  const codeBlock = document.getElementById('evalCodeBlock');
  const codeContent = document.getElementById('evalCodeContent');
  const optionsGrid = document.getElementById('evalOptionsGrid');
  const feedbackBox = document.getElementById('evalFeedbackBox');
  const feedbackTitle = document.getElementById('evalFeedbackTitle');
  const feedbackExplain = document.getElementById('evalFeedbackExplain');

  const btnCancelEval = document.getElementById('btnCancelEval');
  const btnCheckAnswer = document.getElementById('btnCheckAnswer');
  const btnNextQuestion = document.getElementById('btnNextQuestion');

  const resultRingCircle = document.getElementById('resultRingCircle');
  const resultPercentText = document.getElementById('resultPercentText');
  const resultFractionText = document.getElementById('resultFractionText');
  const resultPredicatePill = document.getElementById('resultPredicatePill');
  const resultHeadingTitle = document.getElementById('resultHeadingTitle');
  const resultSummaryDesc = document.getElementById('resultSummaryDesc');
  const resultBreakdownGrid = document.getElementById('resultBreakdownGrid');
  const btnRetryEval = document.getElementById('btnRetryEval');

  const LETTERS = ['A', 'B', 'C', 'D'];

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      evalState.mode = btn.dataset.evalMode || 'all';
    });
  });

  function startQuiz() {
    evalState.participantName = (nameInput.value || '').trim();
    evalState.activeList =
      evalState.mode === 'all'
        ? [...QUESTIONS]
        : QUESTIONS.filter((q) => q.topic === evalState.mode);
    evalState.currentIndex = 0;
    evalState.selectedOption = null;
    evalState.checked = false;
    evalState.score = 0;
    evalState.topicStats = {};

    evalState.activeList.forEach((q) => {
      if (!evalState.topicStats[q.topic]) {
        evalState.topicStats[q.topic] = { label: q.topicLabel, total: 0, correct: 0 };
      }
      evalState.topicStats[q.topic].total++;
    });

    startView.style.display = 'none';
    resultView.style.display = 'none';
    quizView.style.display = 'block';
    renderQuestion();
  }

  function renderQuestion() {
    const total = evalState.activeList.length;
    const q = evalState.activeList[evalState.currentIndex];
    evalState.selectedOption = null;
    evalState.checked = false;

    qCounter.textContent = `Soal ${evalState.currentIndex + 1} dari ${total}`;
    qTopicPill.textContent = q.topicLabel;
    liveScore.textContent = evalState.score;
    progressFill.style.width = `${((evalState.currentIndex + 1) / total) * 100}%`;

    questionText.textContent = q.question;
    if (q.code) {
      codeBlock.style.display = 'block';
      codeContent.textContent = q.code;
    } else {
      codeBlock.style.display = 'none';
    }

    feedbackBox.style.display = 'none';
    feedbackBox.className = 'eval-feedback-box';
    btnCheckAnswer.style.display = 'inline-flex';
    btnCheckAnswer.disabled = true;
    btnNextQuestion.style.display = 'none';

    optionsGrid.innerHTML = '';
    q.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'eval-option-btn';
      btn.innerHTML = `<span class="opt-letter">${LETTERS[idx]}</span><span class="opt-text"></span>`;
      btn.querySelector('.opt-text').textContent = optText;

      btn.addEventListener('click', () => {
        if (evalState.checked) return;
        evalState.selectedOption = idx;
        optionsGrid.querySelectorAll('.eval-option-btn').forEach((b, i) => {
          b.classList.toggle('selected', i === idx);
        });
        btnCheckAnswer.disabled = false;
      });

      optionsGrid.appendChild(btn);
    });
  }

  function checkAnswer() {
    if (evalState.selectedOption === null || evalState.checked) return;
    evalState.checked = true;

    const q = evalState.activeList[evalState.currentIndex];
    const isCorrect = evalState.selectedOption === q.correctIndex;

    if (isCorrect) {
      evalState.score++;
      evalState.topicStats[q.topic].correct++;
    }
    liveScore.textContent = evalState.score;

    optionsGrid.querySelectorAll('.eval-option-btn').forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add('correct');
      } else if (idx === evalState.selectedOption && !isCorrect) {
        btn.classList.add('wrong');
      }
    });

    feedbackBox.style.display = 'block';
    feedbackBox.className =
      'eval-feedback-box ' + (isCorrect ? 'feedback-correct' : 'feedback-wrong');
    feedbackTitle.textContent = isCorrect
      ? '✓ Jawaban Anda Benar!'
      : `✕ Kurang Tepat — Jawaban benar: ${LETTERS[q.correctIndex]}`;
    feedbackExplain.textContent = q.explain;

    btnCheckAnswer.style.display = 'none';
    btnNextQuestion.style.display = 'inline-flex';
    btnNextQuestion.textContent =
      evalState.currentIndex >= evalState.activeList.length - 1
        ? 'Lihat Hasil Evaluasi →'
        : 'Soal Berikutnya →';
  }

  function showResults() {
    quizView.style.display = 'none';
    resultView.style.display = 'block';

    const total = evalState.activeList.length;
    const correct = evalState.score;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    // Animate SVG Score Ring (radius 66 -> circumference ~ 414.69)
    const circumference = 2 * Math.PI * 66;
    resultRingCircle.style.strokeDasharray = `${circumference}`;
    resultRingCircle.style.strokeDashoffset = `${circumference}`;
    requestAnimationFrame(() => {
      const offset = circumference - (pct / 100) * circumference;
      resultRingCircle.style.strokeDashoffset = `${offset}`;
    });

    resultPercentText.textContent = `${pct}%`;
    resultFractionText.textContent = `${correct} / ${total} Benar`;

    const nama = evalState.participantName ? `, ${evalState.participantName}` : '';
    let predicate = 'Perlu Mengulang Materi';
    let pillClass = 'pred-warn';
    let desc = `Tetap semangat${nama}! Anda menjawab ${correct} dari ${total} soal dengan benar. Silakan buka kembali halaman Code Visualizer untuk menelusuri alur kode secara perlahan.`;

    if (pct >= 80) {
      predicate = 'Sangat Menguasai';
      pillClass = 'pred-great';
      desc = `Luar biasa${nama}! Anda memahami logika algoritma JavaScript dengan sangat baik (${correct} dari ${total} soal benar).`;
    } else if (pct >= 60) {
      predicate = 'Cukup Paham';
      pillClass = 'pred-good';
      desc = `Bagus${nama}! Pemahaman dasar Anda sudah terbentuk (${correct} dari ${total} soal benar). Coba ulangi bagian yang masih keliru di Code Visualizer.`;
    }

    resultPredicatePill.textContent = predicate;
    resultPredicatePill.className = 'result-predicate-pill ' + pillClass;
    resultHeadingTitle.textContent = evalState.participantName
      ? `Hasil Evaluasi — ${evalState.participantName}`
      : 'Hasil Evaluasi Pemahaman';
    resultSummaryDesc.textContent = desc;

    resultBreakdownGrid.innerHTML = '';
    Object.keys(evalState.topicStats).forEach((topicKey) => {
      const st = evalState.topicStats[topicKey];
      const tPct = Math.round((st.correct / st.total) * 100);
      const card = document.createElement('div');
      card.className = 'breakdown-card';
      card.innerHTML = `
        <div class="bd-top">
          <strong>${st.label}</strong>
          <span>${st.correct}/${st.total} (${tPct}%)</span>
        </div>
        <div class="bd-bar"><div class="bd-fill" style="width:${tPct}%"></div></div>
        <a href="visualizer.html?topic=${topicKey}" class="bd-link">Pelajari di Code Visualizer →</a>
      `;
      resultBreakdownGrid.appendChild(card);
    });
  }

  btnStartEval.addEventListener('click', startQuiz);
  btnCheckAnswer.addEventListener('click', checkAnswer);
  btnNextQuestion.addEventListener('click', () => {
    if (evalState.currentIndex < evalState.activeList.length - 1) {
      evalState.currentIndex++;
      renderQuestion();
    } else {
      showResults();
    }
  });

  btnCancelEval.addEventListener('click', () => {
    quizView.style.display = 'none';
    resultView.style.display = 'none';
    startView.style.display = 'grid';
  });

  btnRetryEval.addEventListener('click', () => {
    resultView.style.display = 'none';
    startView.style.display = 'grid';
  });
})();
