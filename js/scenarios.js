/**
 * scenarios.js
 * Mesin pembangkit skenario, kode JavaScript, penjelasan per baris,
 * definisi diagram alur (flowchart), dan jejak langkah eksekusi (step trace).
 */

(function (global) {
  'use strict';

  function cloneVars(vars, changedKeys) {
    const out = {};
    const changedSet = new Set(changedKeys || []);
    Object.keys(vars).forEach((key) => {
      out[key] = {
        value: vars[key].value,
        type: vars[key].type,
        changed: changedSet.has(key)
      };
    });
    return out;
  }

  function formatVal(val) {
    if (Array.isArray(val)) return '[' + val.join(', ') + ']';
    if (typeof val === 'string') return '"' + val + '"';
    return String(val);
  }

  const TOPICS = {
    percabangan: {
      id: 'percabangan',
      label: 'Percabangan',
      fileName: 'percabangan.js',
      memoryTitle: 'Visualisasi Kondisi & Jalur Cabang',
      scenarios: {
        grade: {
          id: 'grade',
          name: 'Grade Nilai (if / else if / else)',
          defaultInputs: { nilai: 82 },
          controls: [
            { key: 'nilai', label: 'Nilai Ujian (0-100)', type: 'number', min: 0, max: 100, step: 1 }
          ],
          build(inputs) {
            let nilai = Number(inputs.nilai);
            if (Number.isNaN(nilai)) nilai = 82;
            nilai = Math.max(0, Math.min(100, Math.round(nilai)));

            const code = [
              `let nilai = ${nilai};`,
              `let grade = "";`,
              `if (nilai >= 85) {`,
              `  grade = "A (Sangat Baik)";`,
              `} else if (nilai >= 70) {`,
              `  grade = "B (Baik)";`,
              `} else if (nilai >= 55) {`,
              `  grade = "C (Cukup)";`,
              `} else {`,
              `  grade = "D (Perlu Bimbingan)";`,
              `}`,
              `console.log("Nilai:", nilai, "-> Grade:", grade);`
            ];

            const staticExplain = {
              1: 'Mendeklarasikan variabel <code>nilai</code> menggunakan kata kunci <code>let</code> dan mengisinya dengan angka input.',
              2: 'Menyiapkan variabel <code>grade</code> bertipe string kosong <code>""</code> untuk menampung hasil keputusan.',
              3: 'Memeriksa kondisi pertama: apakah <code>nilai</code> lebih besar atau sama dengan <code>85</code>.',
              4: 'Blok kode ini hanya dijalankan apabila kondisi pertama (<code>nilai >= 85</code>) bernilai <code>true</code>.',
              5: 'Cabang alternatif kedua (<code>else if</code>): diperiksa jika kondisi pertama bernilai <code>false</code>.',
              6: 'Menetapkan <code>grade</code> menjadi <code>"B (Baik)"</code> jika <code>nilai >= 70</code> terpenuhi.',
              7: 'Cabang alternatif ketiga: diperiksa apabila dua kondisi sebelumnya bernilai <code>false</code>.',
              8: 'Menetapkan <code>grade</code> menjadi <code>"C (Cukup)"</code> jika <code>nilai >= 55</code> terpenuhi.',
              9: 'Blok <code>else</code> merupakan jalur cadangan terakhir ketika seluruh kondisi di atas bernilai <code>false</code>.',
              10: 'Menetapkan <code>grade</code> menjadi <code>"D (Perlu Bimbingan)"</code>.',
              11: 'Penutup blok struktur percabangan <code>if / else</code>.',
              12: 'Menampilkan hasil akhir nilai dan predikat grade ke layar console.'
            };

            const flowchart = {
              viewBox: '0 0 560 390',
              nodes: [
                { id: 'start', type: 'pill', x: 140, y: 30, w: 110, h: 34, label: 'Mulai' },
                { id: 'init', type: 'rect', x: 140, y: 92, w: 164, h: 38, label: `nilai = ${nilai}, grade = ""` },
                { id: 'c1', type: 'diamond', x: 140, y: 170, w: 146, h: 58, label: 'nilai >= 85 ?' },
                { id: 'b1', type: 'rect', x: 380, y: 170, w: 136, h: 38, label: 'grade = "A"' },
                { id: 'c2', type: 'diamond', x: 140, y: 252, w: 146, h: 58, label: 'nilai >= 70 ?' },
                { id: 'b2', type: 'rect', x: 380, y: 252, w: 136, h: 38, label: 'grade = "B"' },
                { id: 'c3', type: 'diamond', x: 140, y: 334, w: 146, h: 58, label: 'nilai >= 55 ?' },
                { id: 'b3', type: 'rect', x: 380, y: 334, w: 136, h: 38, label: 'grade = "C"' },
                { id: 'b4', type: 'rect', x: 140, y: 416, w: 136, h: 38, label: 'grade = "D"' },
                { id: 'out', type: 'rect', x: 380, y: 416, w: 146, h: 38, label: 'console.log(grade)' },
                { id: 'end', type: 'pill', x: 380, y: 478, w: 110, h: 34, label: 'Selesai' }
              ],
              edges: [
                { id: 'e_start_init', from: 'start', to: 'init', d: 'M 140 47 L 140 73' },
                { id: 'e_init_c1', from: 'init', to: 'c1', d: 'M 140 111 L 140 141' },
                { id: 'e_c1_b1', from: 'c1', to: 'b1', d: 'M 213 170 L 312 170', label: 'True', lx: 258, ly: 160, kind: 'true' },
                { id: 'e_c1_c2', from: 'c1', to: 'c2', d: 'M 140 199 L 140 223', label: 'False', lx: 164, ly: 213, kind: 'false' },
                { id: 'e_c2_b2', from: 'c2', to: 'b2', d: 'M 213 252 L 312 252', label: 'True', lx: 258, ly: 242, kind: 'true' },
                { id: 'e_c2_c3', from: 'c2', to: 'c3', d: 'M 140 281 L 140 305', label: 'False', lx: 164, ly: 295, kind: 'false' },
                { id: 'e_c3_b3', from: 'c3', to: 'b3', d: 'M 213 334 L 312 334', label: 'True', lx: 258, ly: 324, kind: 'true' },
                { id: 'e_c3_b4', from: 'c3', to: 'b4', d: 'M 140 363 L 140 397', label: 'False', lx: 164, ly: 382, kind: 'false' },
                { id: 'e_b1_out', from: 'b1', to: 'out', d: 'M 448 170 L 516 170 L 516 416 L 453 416' },
                { id: 'e_b2_out', from: 'b2', to: 'out', d: 'M 448 252 L 492 252 L 492 416 L 453 416' },
                { id: 'e_b3_out', from: 'b3', to: 'out', d: 'M 380 353 L 380 397' },
                { id: 'e_b4_out', from: 'b4', to: 'out', d: 'M 208 416 L 307 416' },
                { id: 'e_out_end', from: 'out', to: 'end', d: 'M 380 435 L 380 461' }
              ]
            };
            flowchart.viewBox = '0 0 560 510';

            const steps = [];
            const vars = {};
            const logs = [];

            const makeBranchStrip = (activeIdx, chosenIdx) => ({
              mode: 'branches',
              items: [
                { label: 'nilai >= 85', sub: 'Grade A' },
                { label: 'nilai >= 70', sub: 'Grade B' },
                { label: 'nilai >= 55', sub: 'Grade C' },
                { label: 'else', sub: 'Grade D' }
              ],
              activeIndex: activeIdx,
              foundIndex: chosenIdx,
              note: `Nilai input saat ini = ${nilai}`
            });

            steps.push({
              line: 1,
              nodeId: 'start',
              edgeId: null,
              phase: 'Mulai',
              explanation: `Program dimulai dari baris 1. Variabel <code>nilai</code> diinisialisasi dengan nilai <code>${nilai}</code>.`,
              vars: cloneVars({ nilai: { value: nilai, type: 'number' } }, ['nilai']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeBranchStrip(-1, -1)
            });

            vars.nilai = { value: nilai, type: 'number' };
            vars.grade = { value: '""', type: 'string' };

            steps.push({
              line: 2,
              nodeId: 'init',
              edgeId: 'e_start_init',
              phase: 'Inisialisasi',
              explanation: `Variabel <code>grade</code> dibuat dengan nilai awal string kosong <code>""</code> sebelum evaluasi kondisi dimulai.`,
              vars: cloneVars(vars, ['grade']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeBranchStrip(-1, -1)
            });

            const c1 = nilai >= 85;
            steps.push({
              line: 3,
              nodeId: 'c1',
              edgeId: 'e_init_c1',
              phase: 'Evaluasi Kondisi',
              explanation: `Mengecek <code>nilai >= 85</code> → <code>${nilai} >= 85</code> bernilai <code>${c1}</code>. ${c1 ? 'Masuk ke blok if!' : 'Lanjut memeriksa else if berikutnya.'}`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: c1,
              arrayState: makeBranchStrip(0, -1)
            });

            let outEdge = 'e_b1_out';
            if (c1) {
              vars.grade = { value: '"A (Sangat Baik)"', type: 'string' };
              steps.push({
                line: 4,
                nodeId: 'b1',
                edgeId: 'e_c1_b1',
                phase: 'Eksekusi Cabang',
                explanation: `Karena kondisi pertama <code>true</code>, variabel <code>grade</code> diisi <code>"A (Sangat Baik)"</code> dan cabang lain dilewati.`,
                vars: cloneVars(vars, ['grade']),
                console: [...logs],
                conditionResult: null,
                arrayState: makeBranchStrip(0, 0)
              });
              outEdge = 'e_b1_out';
            } else {
              const c2 = nilai >= 70;
              steps.push({
                line: 5,
                nodeId: 'c2',
                edgeId: 'e_c1_c2',
                phase: 'Evaluasi Kondisi',
                explanation: `Kondisi <code>nilai >= 85</code> salah, jadi memeriksa <code>nilai >= 70</code> → <code>${nilai} >= 70</code> bernilai <code>${c2}</code>.`,
                vars: cloneVars(vars, []),
                console: [...logs],
                conditionResult: c2,
                arrayState: makeBranchStrip(1, -1)
              });

              if (c2) {
                vars.grade = { value: '"B (Baik)"', type: 'string' };
                steps.push({
                  line: 6,
                  nodeId: 'b2',
                  edgeId: 'e_c2_b2',
                  phase: 'Eksekusi Cabang',
                  explanation: `Kondisi <code>nilai >= 70</code> bernilai <code>true</code>! Variabel <code>grade</code> diubah menjadi <code>"B (Baik)"</code>.`,
                  vars: cloneVars(vars, ['grade']),
                  console: [...logs],
                  conditionResult: null,
                  arrayState: makeBranchStrip(1, 1)
                });
                outEdge = 'e_b2_out';
              } else {
                const c3 = nilai >= 55;
                steps.push({
                  line: 7,
                  nodeId: 'c3',
                  edgeId: 'e_c2_c3',
                  phase: 'Evaluasi Kondisi',
                  explanation: `Kondisi sebelumnya salah, memeriksa <code>nilai >= 55</code> → <code>${nilai} >= 55</code> bernilai <code>${c3}</code>.`,
                  vars: cloneVars(vars, []),
                  console: [...logs],
                  conditionResult: c3,
                  arrayState: makeBranchStrip(2, -1)
                });

                if (c3) {
                  vars.grade = { value: '"C (Cukup)"', type: 'string' };
                  steps.push({
                    line: 8,
                    nodeId: 'b3',
                    edgeId: 'e_c3_b3',
                    phase: 'Eksekusi Cabang',
                    explanation: `Kondisi <code>nilai >= 55</code> bernilai <code>true</code>! Variabel <code>grade</code> diisi <code>"C (Cukup)"</code>.`,
                    vars: cloneVars(vars, ['grade']),
                    console: [...logs],
                    conditionResult: null,
                    arrayState: makeBranchStrip(2, 2)
                  });
                  outEdge = 'e_b3_out';
                } else {
                  vars.grade = { value: '"D (Perlu Bimbingan)"', type: 'string' };
                  steps.push({
                    line: 10,
                    nodeId: 'b4',
                    edgeId: 'e_c3_b4',
                    phase: 'Cabang Else',
                    explanation: `Semua kondisi sebelumnya <code>false</code>, maka alur masuk ke blok <code>else</code> dan menetapkan <code>grade = "D (Perlu Bimbingan)"</code>.`,
                    vars: cloneVars(vars, ['grade']),
                    console: [...logs],
                    conditionResult: null,
                    arrayState: makeBranchStrip(3, 3)
                  });
                  outEdge = 'e_b4_out';
                }
              }
            }

            const finalGradePlain = vars.grade.value.replace(/"/g, '');
            logs.push(`Nilai: ${nilai} -> Grade: ${finalGradePlain}`);
            steps.push({
              line: 12,
              nodeId: 'out',
              edgeId: outEdge,
              phase: 'Output',
              explanation: `Menjalankan <code>console.log</code> untuk mencetak hasil akhir: <code>Nilai: ${nilai} -> Grade: ${finalGradePlain}</code>.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: makeBranchStrip(-1, c1 ? 0 : nilai >= 70 ? 1 : nilai >= 55 ? 2 : 3)
            });

            steps.push({
              line: 12,
              nodeId: 'end',
              edgeId: 'e_out_end',
              phase: 'Selesai',
              explanation: `Eksekusi algoritma percabangan selesai sepenuhnya.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: makeBranchStrip(-1, c1 ? 0 : nilai >= 70 ? 1 : nilai >= 55 ? 2 : 3)
            });

            return { code, staticExplain, flowchart, steps };
          }
        },

        diskon: {
          id: 'diskon',
          name: 'Diskon & Member (Operator Logika &&)',
          defaultInputs: { totalBelanja: 150000, isMember: true },
          controls: [
            { key: 'totalBelanja', label: 'Total Belanja (Rp)', type: 'number', min: 20000, max: 500000, step: 10000 },
            { key: 'isMember', label: 'Status Member', type: 'checkbox' }
          ],
          build(inputs) {
            let total = Number(inputs.totalBelanja);
            if (Number.isNaN(total)) total = 150000;
            total = Math.max(0, Math.round(total));
            const isMember = Boolean(inputs.isMember);

            const code = [
              `let totalBelanja = ${total};`,
              `let isMember = ${isMember};`,
              `let diskon = 0;`,
              `if (totalBelanja >= 100000 && isMember) {`,
              `  diskon = 0.2;`,
              `} else if (totalBelanja >= 100000) {`,
              `  diskon = 0.1;`,
              `} else {`,
              `  diskon = 0;`,
              `}`,
              `let bayar = totalBelanja - (totalBelanja * diskon);`,
              `console.log("Total Bayar: Rp" + bayar);`
            ];

            const staticExplain = {
              1: 'Menyimpan nominal total belanja pelanggan pada variabel <code>totalBelanja</code>.',
              2: 'Menyimpan status keanggotaan pelanggan bertipe boolean (<code>true</code> atau <code>false</code>).',
              3: 'Menginisialisasi besaran <code>diskon</code> awal dengan angka <code>0</code>.',
              4: 'Operator <code>&&</code> (AND) mewajibkan kedua syarat terpenuhi: belanja minimal 100.000 DAN memiliki status member.',
              5: 'Memberikan diskon 20% (<code>0.2</code>) karena kedua kondisi pada baris 4 bernilai <code>true</code>.',
              6: 'Cabang alternatif jika pelanggan tidak memenuhi syarat gabungan, tetapi belanja minimal 100.000.',
              7: 'Memberikan diskon reguler 10% (<code>0.1</code>).',
              8: 'Blok <code>else</code> dieksekusi jika total belanja di bawah 100.000.',
              9: 'Diskon tetap <code>0</code> (tidak mendapat potongan).',
              10: 'Penutup blok percabangan diskon.',
              11: 'Menghitung total akhir yang harus dibayar setelah dikurangi potongan diskon.',
              12: 'Menampilkan nominal pembayaran akhir ke console.'
            };

            const flowchart = {
              viewBox: '0 0 560 440',
              nodes: [
                { id: 'start', type: 'pill', x: 145, y: 28, w: 110, h: 34, label: 'Mulai' },
                { id: 'init', type: 'rect', x: 145, y: 88, w: 190, h: 38, label: `belanja=${total}, member=${isMember}` },
                { id: 'c1', type: 'diamond', x: 145, y: 168, w: 184, h: 62, label: 'belanja>=100rb && member?' },
                { id: 'b1', type: 'rect', x: 390, y: 168, w: 132, h: 38, label: 'diskon = 0.2 (20%)' },
                { id: 'c2', type: 'diamond', x: 145, y: 256, w: 170, h: 58, label: 'belanja >= 100rb ?' },
                { id: 'b2', type: 'rect', x: 390, y: 256, w: 132, h: 38, label: 'diskon = 0.1 (10%)' },
                { id: 'b3', type: 'rect', x: 145, y: 336, w: 132, h: 38, label: 'diskon = 0 (0%)' },
                { id: 'calc', type: 'rect', x: 390, y: 336, w: 152, h: 38, label: 'Hitung bayar & log' },
                { id: 'end', type: 'pill', x: 390, y: 404, w: 110, h: 34, label: 'Selesai' }
              ],
              edges: [
                { id: 'e_start_init', from: 'start', to: 'init', d: 'M 145 45 L 145 69' },
                { id: 'e_init_c1', from: 'init', to: 'c1', d: 'M 145 107 L 145 137' },
                { id: 'e_c1_b1', from: 'c1', to: 'b1', d: 'M 237 168 L 324 168', label: 'True', lx: 276, ly: 158, kind: 'true' },
                { id: 'e_c1_c2', from: 'c1', to: 'c2', d: 'M 145 199 L 145 227', label: 'False', lx: 170, ly: 215, kind: 'false' },
                { id: 'e_c2_b2', from: 'c2', to: 'b2', d: 'M 230 256 L 324 256', label: 'True', lx: 276, ly: 246, kind: 'true' },
                { id: 'e_c2_b3', from: 'c2', to: 'b3', d: 'M 145 285 L 145 317', label: 'False', lx: 170, ly: 303, kind: 'false' },
                { id: 'e_b1_calc', from: 'b1', to: 'calc', d: 'M 456 168 L 504 168 L 504 336 L 466 336' },
                { id: 'e_b2_calc', from: 'b2', to: 'calc', d: 'M 390 275 L 390 317' },
                { id: 'e_b3_calc', from: 'b3', to: 'calc', d: 'M 211 336 L 314 336' },
                { id: 'e_calc_end', from: 'calc', to: 'end', d: 'M 390 355 L 390 387' }
              ]
            };

            const steps = [];
            const vars = {
              totalBelanja: { value: total, type: 'number' }
            };
            const logs = [];

            const makeStrip = (activeIdx, foundIdx) => ({
              mode: 'branches',
              items: [
                { label: 'Belanja >= 100rb && Member', sub: 'Diskon 20%' },
                { label: 'Belanja >= 100rb', sub: 'Diskon 10%' },
                { label: 'else', sub: 'Diskon 0%' }
              ],
              activeIndex: activeIdx,
              foundIndex: foundIdx,
              note: `totalBelanja = Rp${total.toLocaleString('id-ID')}, isMember = ${isMember}`
            });

            steps.push({
              line: 1,
              nodeId: 'start',
              edgeId: null,
              phase: 'Mulai',
              explanation: `Menetapkan <code>totalBelanja = ${total}</code>.`,
              vars: cloneVars(vars, ['totalBelanja']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeStrip(-1, -1)
            });

            vars.isMember = { value: isMember, type: 'boolean' };
            steps.push({
              line: 2,
              nodeId: 'init',
              edgeId: 'e_start_init',
              phase: 'Inisialisasi',
              explanation: `Menetapkan status keanggotaan <code>isMember = ${isMember}</code>.`,
              vars: cloneVars(vars, ['isMember']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeStrip(-1, -1)
            });

            vars.diskon = { value: 0, type: 'number' };
            steps.push({
              line: 3,
              nodeId: 'init',
              edgeId: null,
              phase: 'Inisialisasi',
              explanation: `Menyiapkan variabel <code>diskon = 0</code> sebagai nilai awal.`,
              vars: cloneVars(vars, ['diskon']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeStrip(-1, -1)
            });

            const c1 = total >= 100000 && isMember;
            steps.push({
              line: 4,
              nodeId: 'c1',
              edgeId: 'e_init_c1',
              phase: 'Evaluasi AND (&&)',
              explanation: `Mengecek <code>(${total} >= 100000) && ${isMember}</code> → <code>${total >= 100000} && ${isMember}</code> = <code>${c1}</code>.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: c1,
              arrayState: makeStrip(0, -1)
            });

            let diskonVal = 0;
            let calcEdge = 'e_b1_calc';
            let chosen = 0;

            if (c1) {
              diskonVal = 0.2;
              vars.diskon = { value: diskonVal, type: 'number' };
              steps.push({
                line: 5,
                nodeId: 'b1',
                edgeId: 'e_c1_b1',
                phase: 'Eksekusi Cabang',
                explanation: `Kedua syarat terpenuhi, sehingga <code>diskon</code> ditetapkan menjadi <code>0.2</code> (20%).`,
                vars: cloneVars(vars, ['diskon']),
                console: [...logs],
                conditionResult: null,
                arrayState: makeStrip(0, 0)
              });
              calcEdge = 'e_b1_calc';
              chosen = 0;
            } else {
              const c2 = total >= 100000;
              steps.push({
                line: 6,
                nodeId: 'c2',
                edgeId: 'e_c1_c2',
                phase: 'Evaluasi Kondisi',
                explanation: `Syarat pertama gagal, mengecek <code>totalBelanja >= 100000</code> → <code>${total} >= 100000</code> bernilai <code>${c2}</code>.`,
                vars: cloneVars(vars, []),
                console: [...logs],
                conditionResult: c2,
                arrayState: makeStrip(1, -1)
              });

              if (c2) {
                diskonVal = 0.1;
                vars.diskon = { value: diskonVal, type: 'number' };
                steps.push({
                  line: 7,
                  nodeId: 'b2',
                  edgeId: 'e_c2_b2',
                  phase: 'Eksekusi Cabang',
                  explanation: `Belanja memenuhi batas minimum, sehingga mendapat diskon <code>0.1</code> (10%).`,
                  vars: cloneVars(vars, ['diskon']),
                  console: [...logs],
                  conditionResult: null,
                  arrayState: makeStrip(1, 1)
                });
                calcEdge = 'e_b2_calc';
                chosen = 1;
              } else {
                diskonVal = 0;
                vars.diskon = { value: 0, type: 'number' };
                steps.push({
                  line: 9,
                  nodeId: 'b3',
                  edgeId: 'e_c2_b3',
                  phase: 'Cabang Else',
                  explanation: `Total belanja kurang dari 100.000, masuk ke blok <code>else</code> dengan <code>diskon = 0</code>.`,
                  vars: cloneVars(vars, ['diskon']),
                  console: [...logs],
                  conditionResult: null,
                  arrayState: makeStrip(2, 2)
                });
                calcEdge = 'e_b3_calc';
                chosen = 2;
              }
            }

            const bayar = total - total * diskonVal;
            vars.bayar = { value: bayar, type: 'number' };
            steps.push({
              line: 11,
              nodeId: 'calc',
              edgeId: calcEdge,
              phase: 'Perhitungan',
              explanation: `Menghitung <code>bayar = ${total} - (${total} * ${diskonVal})</code> menghasilkan <code>${bayar}</code>.`,
              vars: cloneVars(vars, ['bayar']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeStrip(-1, chosen)
            });

            logs.push(`Total Bayar: Rp${bayar}`);
            steps.push({
              line: 12,
              nodeId: 'calc',
              edgeId: null,
              phase: 'Output',
              explanation: `Mencetak hasil akhir <code>Total Bayar: Rp${bayar}</code> ke console.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: makeStrip(-1, chosen)
            });

            steps.push({
              line: 12,
              nodeId: 'end',
              edgeId: 'e_calc_end',
              phase: 'Selesai',
              explanation: `Alur percabangan diskon selesai dijalankan.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: makeStrip(-1, chosen)
            });

            return { code, staticExplain, flowchart, steps };
          }
        }
      }
    },

    perulangan: {
      id: 'perulangan',
      label: 'Perulangan',
      fileName: 'perulangan.js',
      memoryTitle: 'Visualisasi Iterasi & Akumulator Loop',
      scenarios: {
        for_sum: {
          id: 'for_sum',
          name: 'For Loop (Penjumlahan 1..N)',
          defaultInputs: { batas: 4 },
          controls: [
            { key: 'batas', label: 'Batas Akhir N (1-7)', type: 'number', min: 1, max: 7, step: 1 }
          ],
          build(inputs) {
            let batas = Number(inputs.batas);
            if (Number.isNaN(batas)) batas = 4;
            batas = Math.max(1, Math.min(7, Math.round(batas)));

            const code = [
              `let batas = ${batas};`,
              `let total = 0;`,
              `for (let i = 1; i <= batas; i++) {`,
              `  total = total + i;`,
              `  console.log("i =", i, "| total =", total);`,
              `}`,
              `console.log("Total akhir:", total);`
            ];

            const staticExplain = {
              1: 'Menentukan nilai batas akhir perulangan dalam variabel <code>batas</code>.',
              2: 'Menyiapkan variabel akumulator <code>total</code> dengan nilai awal <code>0</code>.',
              3: 'Header <code>for</code> memiliki 3 bagian: inisialisasi (<code>let i = 1</code>), kondisi (<code>i <= batas</code>), dan pembaruan (<code>i++</code>).',
              4: 'Badan perulangan: menambahkan nilai penghitung <code>i</code> ke dalam <code>total</code>.',
              5: 'Menampilkan progres nilai <code>i</code> dan <code>total</code> di setiap iterasi.',
              6: 'Penutup blok <code>for</code>: setelah baris ini, kontrol kembali ke bagian <code>i++</code> lalu cek kondisi.',
              7: 'Dieksekusi tepat satu kali setelah kondisi perulangan bernilai <code>false</code> (loop berhenti).'
            };

            const flowchart = {
              viewBox: '0 0 540 430',
              nodes: [
                { id: 'start', type: 'pill', x: 185, y: 28, w: 110, h: 34, label: 'Mulai' },
                { id: 'init', type: 'rect', x: 185, y: 88, w: 174, h: 38, label: `batas=${batas}, total=0, i=1` },
                { id: 'cond', type: 'diamond', x: 185, y: 168, w: 144, h: 58, label: `i <= ${batas} ?` },
                { id: 'body', type: 'rect', x: 185, y: 258, w: 170, h: 40, label: 'total += i & log' },
                { id: 'inc', type: 'rect', x: 405, y: 214, w: 120, h: 38, label: 'i++ (naik 1)' },
                { id: 'out', type: 'rect', x: 185, y: 338, w: 164, h: 38, label: 'log("Total akhir")' },
                { id: 'end', type: 'pill', x: 185, y: 400, w: 110, h: 34, label: 'Selesai' }
              ],
              edges: [
                { id: 'e_start_init', from: 'start', to: 'init', d: 'M 185 45 L 185 69' },
                { id: 'e_init_cond', from: 'init', to: 'cond', d: 'M 185 107 L 185 139' },
                { id: 'e_cond_body', from: 'cond', to: 'body', d: 'M 185 197 L 185 238', label: 'True', lx: 210, ly: 218, kind: 'true' },
                { id: 'e_body_inc', from: 'body', to: 'inc', d: 'M 270 258 L 405 258 L 405 233', label: 'Ulang', lx: 342, ly: 272 },
                { id: 'e_inc_cond', from: 'inc', to: 'cond', d: 'M 405 195 L 405 168 L 257 168' },
                { id: 'e_cond_out', from: 'cond', to: 'out', d: 'M 113 168 L 52 168 L 52 338 L 103 338', label: 'False', lx: 78, ly: 156, kind: 'false' },
                { id: 'e_out_end', from: 'out', to: 'end', d: 'M 185 357 L 185 383' }
              ]
            };

            const steps = [];
            const vars = { batas: { value: batas, type: 'number' } };
            const logs = [];
            const iterHistory = [];

            const makeIterStrip = (activeIdx, doneCount) => {
              const items = [];
              for (let k = 1; k <= batas; k++) {
                const found = iterHistory[k - 1];
                items.push({
                  label: `i = ${k}`,
                  sub: found !== undefined ? `total: ${found}` : 'menunggu'
                });
              }
              return {
                mode: 'loop',
                items,
                activeIndex: activeIdx,
                doneCount,
                note: `Target iterasi: 1 sampai ${batas}`
              };
            };

            steps.push({
              line: 1,
              nodeId: 'start',
              edgeId: null,
              phase: 'Mulai',
              explanation: `Menentukan batas perulangan <code>batas = ${batas}</code>.`,
              vars: cloneVars(vars, ['batas']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeIterStrip(-1, 0)
            });

            vars.total = { value: 0, type: 'number' };
            steps.push({
              line: 2,
              nodeId: 'init',
              edgeId: 'e_start_init',
              phase: 'Inisialisasi',
              explanation: `Variabel <code>total</code> diinisialisasi ke <code>0</code> sebelum loop dimulai.`,
              vars: cloneVars(vars, ['total']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeIterStrip(-1, 0)
            });

            let total = 0;
            for (let i = 1; i <= batas; i++) {
              if (i === 1) {
                vars.i = { value: 1, type: 'number' };
                steps.push({
                  line: 3,
                  nodeId: 'cond',
                  edgeId: 'e_init_cond',
                  phase: 'Inisialisasi & Cek',
                  explanation: `Inisialisasi <code>i = 1</code>, lalu cek kondisi <code>${i} <= ${batas}</code> → bernilai <code>true</code>. Masuk ke badan loop.`,
                  vars: cloneVars(vars, ['i']),
                  console: [...logs],
                  conditionResult: true,
                  arrayState: makeIterStrip(i - 1, i - 1)
                });
              } else {
                vars.i = { value: i, type: 'number' };
                steps.push({
                  line: 3,
                  nodeId: 'inc',
                  edgeId: 'e_body_inc',
                  phase: 'Increment (i++)',
                  explanation: `Kembali ke header loop: menjalankan <code>i++</code> sehingga <code>i</code> naik menjadi <code>${i}</code>.`,
                  vars: cloneVars(vars, ['i']),
                  console: [...logs],
                  conditionResult: null,
                  arrayState: makeIterStrip(i - 1, i - 1)
                });

                steps.push({
                  line: 3,
                  nodeId: 'cond',
                  edgeId: 'e_inc_cond',
                  phase: 'Cek Kondisi Loop',
                  explanation: `Mengecek kondisi <code>i <= batas</code> → <code>${i} <= ${batas}</code> bernilai <code>true</code>. Lanjut iterasi ke-${i}.`,
                  vars: cloneVars(vars, []),
                  console: [...logs],
                  conditionResult: true,
                  arrayState: makeIterStrip(i - 1, i - 1)
                });
              }

              const prevTotal = total;
              total += i;
              vars.total = { value: total, type: 'number' };
              iterHistory[i - 1] = total;

              steps.push({
                line: 4,
                nodeId: 'body',
                edgeId: 'e_cond_body',
                phase: `Iterasi ke-${i}`,
                explanation: `Menghitung <code>total = ${prevTotal} + ${i}</code> → nilai <code>total</code> berubah menjadi <code>${total}</code>.`,
                vars: cloneVars(vars, ['total']),
                console: [...logs],
                conditionResult: null,
                arrayState: makeIterStrip(i - 1, i)
              });

              logs.push(`i = ${i} | total = ${total}`);
              steps.push({
                line: 5,
                nodeId: 'body',
                edgeId: null,
                phase: 'Output Iterasi',
                explanation: `Mencetak progres iterasi ke console: <code>i = ${i} | total = ${total}</code>.`,
                vars: cloneVars(vars, []),
                console: [...logs],
                conditionResult: null,
                arrayState: makeIterStrip(i - 1, i)
              });
            }

            // Final increment that fails condition
            const finalI = batas + 1;
            vars.i = { value: finalI, type: 'number' };
            steps.push({
              line: 3,
              nodeId: 'inc',
              edgeId: 'e_body_inc',
              phase: 'Increment (i++)',
              explanation: `Menjalankan <code>i++</code> sehingga <code>i</code> menjadi <code>${finalI}</code>.`,
              vars: cloneVars(vars, ['i']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeIterStrip(-1, batas)
            });

            steps.push({
              line: 3,
              nodeId: 'cond',
              edgeId: 'e_inc_cond',
              phase: 'Kondisi Berhenti',
              explanation: `Mengecek <code>${finalI} <= ${batas}</code> → bernilai <code>false</code>! Perulangan berhenti dan keluar dari blok <code>for</code>.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: false,
              arrayState: makeIterStrip(-1, batas)
            });

            logs.push(`Total akhir: ${total}`);
            steps.push({
              line: 7,
              nodeId: 'out',
              edgeId: 'e_cond_out',
              phase: 'Output Akhir',
              explanation: `Keluar dari loop, mencetak hasil akhir: <code>Total akhir: ${total}</code>.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: makeIterStrip(-1, batas)
            });

            steps.push({
              line: 7,
              nodeId: 'end',
              edgeId: 'e_out_end',
              phase: 'Selesai',
              explanation: `Eksekusi perulangan <code>for</code> selesai sepenuhnya.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: makeIterStrip(-1, batas)
            });

            return { code, staticExplain, flowchart, steps };
          }
        },

        while_countdown: {
          id: 'while_countdown',
          name: 'While Loop (Hitung Mundur)',
          defaultInputs: { hitung: 4 },
          controls: [
            { key: 'hitung', label: 'Angka Awal (2-6)', type: 'number', min: 2, max: 6, step: 1 }
          ],
          build(inputs) {
            let startNum = Number(inputs.hitung);
            if (Number.isNaN(startNum)) startNum = 4;
            startNum = Math.max(2, Math.min(6, Math.round(startNum)));

            const code = [
              `let hitung = ${startNum};`,
              `while (hitung > 0) {`,
              `  console.log("Hitung mundur:", hitung);`,
              `  hitung--;`,
              `}`,
              `console.log("Mulai eksekusi!");`
            ];

            const staticExplain = {
              1: 'Menetapkan nilai awal penghitung mundur pada variabel <code>hitung</code>.',
              2: 'Perulangan <code>while</code> akan terus mengulang selama kondisi <code>hitung > 0</code> bernilai <code>true</code>.',
              3: 'Mencetak nilai <code>hitung</code> saat ini ke console.',
              4: 'Operator decrement <code>hitung--</code> mengurangi nilai variabel sebesar 1 agar loop suatu saat berhenti.',
              5: 'Akhir blok <code>while</code>: alur kembali ke baris 2 untuk memeriksa kondisi lagi.',
              6: 'Dieksekusi setelah <code>hitung</code> mencapai <code>0</code> sehingga kondisi loop menjadi <code>false</code>.'
            };

            const flowchart = {
              viewBox: '0 0 540 410',
              nodes: [
                { id: 'start', type: 'pill', x: 185, y: 28, w: 110, h: 34, label: 'Mulai' },
                { id: 'init', type: 'rect', x: 185, y: 88, w: 154, h: 38, label: `hitung = ${startNum}` },
                { id: 'cond', type: 'diamond', x: 185, y: 168, w: 146, h: 58, label: 'hitung > 0 ?' },
                { id: 'body', type: 'rect', x: 185, y: 256, w: 168, h: 38, label: 'log(hitung)' },
                { id: 'dec', type: 'rect', x: 405, y: 212, w: 124, h: 38, label: 'hitung-- (kurang 1)' },
                { id: 'out', type: 'rect', x: 185, y: 332, w: 168, h: 38, label: 'log("Mulai eksekusi!")' },
                { id: 'end', type: 'pill', x: 185, y: 392, w: 110, h: 34, label: 'Selesai' }
              ],
              edges: [
                { id: 'e_start_init', from: 'start', to: 'init', d: 'M 185 45 L 185 69' },
                { id: 'e_init_cond', from: 'init', to: 'cond', d: 'M 185 107 L 185 139' },
                { id: 'e_cond_body', from: 'cond', to: 'body', d: 'M 185 197 L 185 237', label: 'True', lx: 210, ly: 218, kind: 'true' },
                { id: 'e_body_dec', from: 'body', to: 'dec', d: 'M 269 256 L 405 256 L 405 231', label: 'Update', lx: 342, ly: 270 },
                { id: 'e_dec_cond', from: 'dec', to: 'cond', d: 'M 405 193 L 405 168 L 258 168' },
                { id: 'e_cond_out', from: 'cond', to: 'out', d: 'M 112 168 L 54 168 L 54 332 L 101 332', label: 'False', lx: 78, ly: 156, kind: 'false' },
                { id: 'e_out_end', from: 'out', to: 'end', d: 'M 185 351 L 185 375' }
              ]
            };

            const steps = [];
            const vars = { hitung: { value: startNum, type: 'number' } };
            const logs = [];

            const makeStrip = (currentVal) => {
              const items = [];
              for (let k = startNum; k >= 0; k--) {
                items.push({
                  label: k === 0 ? '0 (Stop)' : `${k}`,
                  sub: k > currentVal ? 'selesai' : k === currentVal ? 'aktif' : 'menunggu'
                });
              }
              const activeIdx = startNum - currentVal;
              return {
                mode: 'loop',
                items,
                activeIndex: activeIdx,
                doneCount: startNum - currentVal,
                note: `Nilai hitung mundur dari ${startNum} ke 0`
              };
            };

            steps.push({
              line: 1,
              nodeId: 'init',
              edgeId: 'e_start_init',
              phase: 'Inisialisasi',
              explanation: `Menginisialisasi variabel <code>hitung = ${startNum}</code>.`,
              vars: cloneVars(vars, ['hitung']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeStrip(startNum)
            });

            let h = startNum;
            while (h > 0) {
              steps.push({
                line: 2,
                nodeId: 'cond',
                edgeId: h === startNum ? 'e_init_cond' : 'e_dec_cond',
                phase: 'Cek Kondisi While',
                explanation: `Mengecek kondisi <code>hitung > 0</code> → <code>${h} > 0</code> bernilai <code>true</code>. Masuk ke blok <code>while</code>.`,
                vars: cloneVars(vars, []),
                console: [...logs],
                conditionResult: true,
                arrayState: makeStrip(h)
              });

              logs.push(`Hitung mundur: ${h}`);
              steps.push({
                line: 3,
                nodeId: 'body',
                edgeId: 'e_cond_body',
                phase: 'Eksekusi Blok',
                explanation: `Mencetak <code>Hitung mundur: ${h}</code> ke console.`,
                vars: cloneVars(vars, []),
                console: [...logs],
                conditionResult: null,
                arrayState: makeStrip(h)
              });

              h--;
              vars.hitung = { value: h, type: 'number' };
              steps.push({
                line: 4,
                nodeId: 'dec',
                edgeId: 'e_body_dec',
                phase: 'Decrement',
                explanation: `Menjalankan <code>hitung--</code> sehingga nilai <code>hitung</code> berkurang menjadi <code>${h}</code>.`,
                vars: cloneVars(vars, ['hitung']),
                console: [...logs],
                conditionResult: null,
                arrayState: makeStrip(h)
              });
            }

            steps.push({
              line: 2,
              nodeId: 'cond',
              edgeId: 'e_dec_cond',
              phase: 'Kondisi Berhenti',
              explanation: `Mengecek <code>0 > 0</code> → bernilai <code>false</code>. Perulangan <code>while</code> berhenti!`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: false,
              arrayState: makeStrip(0)
            });

            logs.push('Mulai eksekusi!');
            steps.push({
              line: 6,
              nodeId: 'out',
              edgeId: 'e_cond_out',
              phase: 'Output Akhir',
              explanation: `Melanjutkan ke baris setelah blok <code>while</code> dan mencetak <code>Mulai eksekusi!</code>.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: makeStrip(0)
            });

            steps.push({
              line: 6,
              nodeId: 'end',
              edgeId: 'e_out_end',
              phase: 'Selesai',
              explanation: `Program perulangan <code>while</code> selesai.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: makeStrip(0)
            });

            return { code, staticExplain, flowchart, steps };
          }
        }
      }
    },

    array: {
      id: 'array',
      label: 'Array',
      fileName: 'array.js',
      memoryTitle: 'Visualisasi Memori Array (Indeks & Elemen)',
      scenarios: {
        array_max: {
          id: 'array_max',
          name: 'Cari Nilai Maksimum (Traversal Array)',
          defaultInputs: { dataArray: '14, 42, 9, 58, 27' },
          controls: [
            { key: 'dataArray', label: 'Elemen Array (pisahkan koma)', type: 'text', placeholder: '14, 42, 9, 58, 27', randomize: true }
          ],
          build(inputs) {
            let parsed = String(inputs.dataArray || '')
              .split(',')
              .map((s) => Number(s.trim()))
              .filter((n) => !Number.isNaN(n))
              .slice(0, 7);
            if (parsed.length < 2) parsed = [14, 42, 9, 58, 27];

            const code = [
              `let angka = [${parsed.join(', ')}];`,
              `let maks = angka[0];`,
              `for (let i = 1; i < angka.length; i++) {`,
              `  if (angka[i] > maks) {`,
              `    maks = angka[i];`,
              `  }`,
              `}`,
              `console.log("Nilai maksimum:", maks);`
            ];

            const staticExplain = {
              1: 'Membuat array <code>angka</code> berisi sekumpulan nilai yang diakses lewat indeks mulai dari <code>0</code>.',
              2: 'Mengasumsikan elemen pertama (<code>angka[0]</code>) sebagai nilai maksimum sementara.',
              3: 'Melakukan iterasi dari indeks <code>1</code> hingga <code>angka.length - 1</code> untuk memeriksa seluruh sisa elemen.',
              4: 'Membandingkan elemen pada indeks <code>i</code> (<code>angka[i]</code>) dengan nilai <code>maks</code> saat ini.',
              5: 'Jika <code>angka[i]</code> lebih besar, perbarui <code>maks</code> dengan nilai baru tersebut.',
              6: 'Penutup blok <code>if</code> di dalam perulangan.',
              7: 'Penutup blok <code>for</code>: lanjut ke elemen berikutnya dengan <code>i++</code>.',
              8: 'Menampilkan nilai terbesar yang berhasil ditemukan dari seluruh elemen array.'
            };

            const flowchart = {
              viewBox: '0 0 560 450',
              nodes: [
                { id: 'start', type: 'pill', x: 185, y: 26, w: 110, h: 32, label: 'Mulai' },
                { id: 'init', type: 'rect', x: 185, y: 84, w: 186, h: 38, label: `maks = angka[0] (${parsed[0]})` },
                { id: 'cond', type: 'diamond', x: 185, y: 162, w: 158, h: 56, label: `i < ${parsed.length} ?` },
                { id: 'cmp', type: 'diamond', x: 185, y: 252, w: 164, h: 58, label: 'angka[i] > maks ?' },
                { id: 'upd', type: 'rect', x: 410, y: 252, w: 136, h: 38, label: 'maks = angka[i]' },
                { id: 'inc', type: 'rect', x: 410, y: 162, w: 120, h: 36, label: 'i++ (geser indeks)' },
                { id: 'out', type: 'rect', x: 185, y: 344, w: 168, h: 38, label: 'log("Maks:", maks)' },
                { id: 'end', type: 'pill', x: 185, y: 406, w: 110, h: 32, label: 'Selesai' }
              ],
              edges: [
                { id: 'e_start_init', from: 'start', to: 'init', d: 'M 185 42 L 185 65' },
                { id: 'e_init_cond', from: 'init', to: 'cond', d: 'M 185 103 L 185 134' },
                { id: 'e_cond_cmp', from: 'cond', to: 'cmp', d: 'M 185 190 L 185 223', label: 'True', lx: 210, ly: 208, kind: 'true' },
                { id: 'e_cmp_upd', from: 'cmp', to: 'upd', d: 'M 267 252 L 342 252', label: 'True', lx: 302, ly: 242, kind: 'true' },
                { id: 'e_upd_inc', from: 'upd', to: 'inc', d: 'M 410 233 L 410 180' },
                { id: 'e_cmp_inc', from: 'cmp', to: 'inc', d: 'M 244 275 L 244 306 L 516 306 L 516 162 L 470 162', label: 'False', lx: 332, ly: 298, kind: 'false' },
                { id: 'e_inc_cond', from: 'inc', to: 'cond', d: 'M 350 162 L 264 162' },
                { id: 'e_cond_out', from: 'cond', to: 'out', d: 'M 106 162 L 48 162 L 48 344 L 101 344', label: 'False', lx: 74, ly: 150, kind: 'false' },
                { id: 'e_out_end', from: 'out', to: 'end', d: 'M 185 363 L 185 390' }
              ]
            };

            const steps = [];
            const vars = {
              angka: { value: formatVal(parsed), type: `Array(${parsed.length})` }
            };
            const logs = [];

            const makeArrState = (activeIdx, maxIdx, note) => ({
              mode: 'array',
              items: parsed.map((v) => ({ label: String(v) })),
              activeIndex: activeIdx,
              maxIndex: maxIdx,
              note
            });

            steps.push({
              line: 1,
              nodeId: 'start',
              edgeId: null,
              phase: 'Buat Array',
              explanation: `Membuat array <code>angka</code> dengan ${parsed.length} elemen: <code>[${parsed.join(', ')}]</code> (indeks <code>0</code> sampai <code>${parsed.length - 1}</code>).`,
              vars: cloneVars(vars, ['angka']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeArrState(-1, -1, `Panjang array (angka.length) = ${parsed.length}`)
            });

            let maks = parsed[0];
            let maxIndex = 0;
            let lastUpdated = false;
            vars.maks = { value: maks, type: 'number' };

            steps.push({
              line: 2,
              nodeId: 'init',
              edgeId: 'e_start_init',
              phase: 'Inisialisasi Maks',
              explanation: `Mengambil elemen pertama <code>angka[0]</code> yaitu <code>${maks}</code> sebagai nilai <code>maks</code> awal.`,
              vars: cloneVars(vars, ['maks']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeArrState(0, maxIndex, `maks sementara = ${maks} (di indeks 0)`)
            });

            for (let i = 1; i < parsed.length; i++) {
              if (i === 1) {
                vars.i = { value: 1, type: 'number' };
                steps.push({
                  line: 3,
                  nodeId: 'cond',
                  edgeId: 'e_init_cond',
                  phase: 'Mulai Loop',
                  explanation: `Inisialisasi <code>i = 1</code>, cek kondisi <code>1 < ${parsed.length}</code> → bernilai <code>true</code>.`,
                  vars: cloneVars(vars, ['i']),
                  console: [...logs],
                  conditionResult: true,
                  arrayState: makeArrState(i, maxIndex, `Pointer i menunjuk ke indeks ${i}`)
                });
              } else {
                vars.i = { value: i, type: 'number' };
                steps.push({
                  line: 3,
                  nodeId: 'inc',
                  edgeId: lastUpdated ? 'e_upd_inc' : 'e_cmp_inc',
                  phase: 'Geser Indeks (i++)',
                  explanation: `Menjalankan <code>i++</code> sehingga indeks bergeser ke <code>${i}</code>.`,
                  vars: cloneVars(vars, ['i']),
                  console: [...logs],
                  conditionResult: null,
                  arrayState: makeArrState(i, maxIndex, `Pointer i bergeser ke indeks ${i}`)
                });

                steps.push({
                  line: 3,
                  nodeId: 'cond',
                  edgeId: 'e_inc_cond',
                  phase: 'Cek Batas Array',
                  explanation: `Mengecek <code>${i} < ${parsed.length}</code> → bernilai <code>true</code>. Memeriksa elemen <code>angka[${i}]</code>.`,
                  vars: cloneVars(vars, []),
                  console: [...logs],
                  conditionResult: true,
                  arrayState: makeArrState(i, maxIndex, `Memeriksa angka[${i}] = ${parsed[i]}`)
                });
              }

              const isBigger = parsed[i] > maks;
              lastUpdated = isBigger;
              steps.push({
                line: 4,
                nodeId: 'cmp',
                edgeId: 'e_cond_cmp',
                phase: 'Bandingkan Elemen',
                explanation: `Membandingkan <code>angka[${i}] > maks</code> → <code>${parsed[i]} > ${maks}</code> bernilai <code>${isBigger}</code>.`,
                vars: cloneVars(vars, []),
                console: [...logs],
                conditionResult: isBigger,
                arrayState: makeArrState(i, maxIndex, `Bandingkan angka[${i}] (${parsed[i]}) dengan maks (${maks})`)
              });

              if (isBigger) {
                maks = parsed[i];
                maxIndex = i;
                vars.maks = { value: maks, type: 'number' };
                steps.push({
                  line: 5,
                  nodeId: 'upd',
                  edgeId: 'e_cmp_upd',
                  phase: 'Perbarui Maks',
                  explanation: `Karena <code>${parsed[i]}</code> lebih besar, <code>maks</code> diperbarui menjadi <code>${maks}</code>!`,
                  vars: cloneVars(vars, ['maks']),
                  console: [...logs],
                  conditionResult: null,
                  arrayState: makeArrState(i, maxIndex, `Maks baru ditemukan: ${maks} pada indeks ${i}`)
                });
              }
            }

            vars.i = { value: parsed.length, type: 'number' };
            steps.push({
              line: 3,
              nodeId: 'inc',
              edgeId: lastUpdated ? 'e_upd_inc' : 'e_cmp_inc',
              phase: 'Geser Indeks (i++)',
              explanation: `Menjalankan <code>i++</code> sehingga <code>i</code> menjadi <code>${parsed.length}</code>.`,
              vars: cloneVars(vars, ['i']),
              console: [...logs],
              conditionResult: null,
              arrayState: makeArrState(-1, maxIndex, `Semua elemen telah diperiksa`)
            });

            steps.push({
              line: 3,
              nodeId: 'cond',
              edgeId: 'e_inc_cond',
              phase: 'Loop Selesai',
              explanation: `Mengecek <code>${parsed.length} < ${parsed.length}</code> → bernilai <code>false</code>. Traversal array selesai!`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: false,
              arrayState: makeArrState(-1, maxIndex, `Nilai maksimum berada di indeks ${maxIndex}`)
            });

            logs.push(`Nilai maksimum: ${maks}`);
            steps.push({
              line: 8,
              nodeId: 'out',
              edgeId: 'e_cond_out',
              phase: 'Output Akhir',
              explanation: `Mencetak hasil pencarian nilai maksimum ke console: <code>Nilai maksimum: ${maks}</code>.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: makeArrState(-1, maxIndex, `Hasil akhir: maks = ${maks}`)
            });

            steps.push({
              line: 8,
              nodeId: 'end',
              edgeId: 'e_out_end',
              phase: 'Selesai',
              explanation: `Algoritma pencarian nilai maksimum pada array selesai.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: makeArrState(-1, maxIndex, `Selesai — Maksimum = ${maks}`)
            });

            return { code, staticExplain, flowchart, steps };
          }
        },

        array_ops: {
          id: 'array_ops',
          name: 'Manipulasi Array (push, pop & Iterasi)',
          defaultInputs: { dataArray: '10, 20, 30', nilaiBaru: 40 },
          controls: [
            { key: 'dataArray', label: 'Array Awal', type: 'text', placeholder: '10, 20, 30' },
            { key: 'nilaiBaru', label: 'Nilai push()', type: 'number', min: 0, max: 999, step: 1 }
          ],
          build(inputs) {
            let parsed = String(inputs.dataArray || '')
              .split(',')
              .map((s) => Number(s.trim()))
              .filter((n) => !Number.isNaN(n))
              .slice(0, 5);
            if (parsed.length < 1) parsed = [10, 20, 30];

            let nilaiBaru = Number(inputs.nilaiBaru);
            if (Number.isNaN(nilaiBaru)) nilaiBaru = 40;

            const code = [
              `let daftar = [${parsed.join(', ')}];`,
              `daftar.push(${nilaiBaru});`,
              `let dihapus = daftar.pop();`,
              `for (let i = 0; i < daftar.length; i++) {`,
              `  console.log("Indeks", i, "=", daftar[i]);`,
              `}`,
              `console.log("Elemen dihapus:", dihapus);`
            ];

            const staticExplain = {
              1: 'Menginisialisasi array <code>daftar</code> dengan sekumpulan elemen awal.',
              2: 'Metode <code>.push()</code> menambahkan satu elemen baru ke bagian paling akhir (ujung kanan) array.',
              3: 'Metode <code>.pop()</code> menghapus elemen terakhir array dan mengembalikan nilai yang dihapus tersebut.',
              4: 'Perulangan <code>for</code> dari indeks <code>0</code> sampai elemen terakhir untuk membaca isi array.',
              5: 'Mengakses elemen array pada posisi indeks <code>i</code> menggunakan sintaks <code>daftar[i]</code>.',
              6: 'Penutup blok perulangan <code>for</code>.',
              7: 'Menampilkan nilai elemen yang sebelumnya diambil oleh metode <code>pop()</code>.'
            };

            const flowchart = {
              viewBox: '0 0 540 430',
              nodes: [
                { id: 'start', type: 'pill', x: 185, y: 26, w: 110, h: 32, label: 'Mulai' },
                { id: 'init', type: 'rect', x: 185, y: 82, w: 168, h: 36, label: 'Buat array daftar' },
                { id: 'push', type: 'rect', x: 185, y: 138, w: 168, h: 36, label: `daftar.push(${nilaiBaru})` },
                { id: 'pop', type: 'rect', x: 185, y: 194, w: 168, h: 36, label: 'dihapus = daftar.pop()' },
                { id: 'cond', type: 'diamond', x: 185, y: 268, w: 158, h: 56, label: 'i < daftar.length ?' },
                { id: 'body', type: 'rect', x: 185, y: 348, w: 168, h: 36, label: 'log(i, daftar[i])' },
                { id: 'inc', type: 'rect', x: 408, y: 306, w: 116, h: 36, label: 'i++ (naik 1)' },
                { id: 'out', type: 'rect', x: 398, y: 396, w: 150, h: 36, label: 'log(dihapus) & Selesai' }
              ],
              edges: [
                { id: 'e_start_init', from: 'start', to: 'init', d: 'M 185 42 L 185 64' },
                { id: 'e_init_push', from: 'init', to: 'push', d: 'M 185 100 L 185 120' },
                { id: 'e_push_pop', from: 'push', to: 'pop', d: 'M 185 156 L 185 176' },
                { id: 'e_pop_cond', from: 'pop', to: 'cond', d: 'M 185 212 L 185 240' },
                { id: 'e_cond_body', from: 'cond', to: 'body', d: 'M 185 296 L 185 330', label: 'True', lx: 210, ly: 314, kind: 'true' },
                { id: 'e_body_inc', from: 'body', to: 'inc', d: 'M 269 348 L 408 348 L 408 324' },
                { id: 'e_inc_cond', from: 'inc', to: 'cond', d: 'M 408 288 L 408 268 L 264 268' },
                { id: 'e_cond_out', from: 'cond', to: 'out', d: 'M 106 268 L 50 268 L 50 396 L 323 396', label: 'False', lx: 78, ly: 256, kind: 'false' }
              ]
            };

            const steps = [];
            let currentArr = [...parsed];
            const vars = {
              daftar: { value: formatVal(currentArr), type: `Array(${currentArr.length})` }
            };
            const logs = [];

            const snapArr = (arr, activeIdx, foundIdx, note) => ({
              mode: 'array',
              items: arr.map((v) => ({ label: String(v) })),
              activeIndex: activeIdx,
              foundIndex: foundIdx,
              note
            });

            steps.push({
              line: 1,
              nodeId: 'init',
              edgeId: 'e_start_init',
              phase: 'Buat Array',
              explanation: `Array <code>daftar</code> dibuat dengan isi awal <code>[${currentArr.join(', ')}]</code>.`,
              vars: cloneVars(vars, ['daftar']),
              console: [...logs],
              conditionResult: null,
              arrayState: snapArr(currentArr, -1, -1, `Panjang awal = ${currentArr.length}`)
            });

            currentArr = [...currentArr, nilaiBaru];
            vars.daftar = { value: formatVal(currentArr), type: `Array(${currentArr.length})` };
            steps.push({
              line: 2,
              nodeId: 'push',
              edgeId: 'e_init_push',
              phase: 'Operasi push()',
              explanation: `<code>daftar.push(${nilaiBaru})</code> menambahkan elemen <code>${nilaiBaru}</code> di indeks terakhir (indeks <code>${currentArr.length - 1}</code>).`,
              vars: cloneVars(vars, ['daftar']),
              console: [...logs],
              conditionResult: null,
              arrayState: snapArr(currentArr, -1, currentArr.length - 1, `Elemen ${nilaiBaru} ditambahkan ke akhir array!`)
            });

            const removed = currentArr.pop();
            vars.daftar = { value: formatVal(currentArr), type: `Array(${currentArr.length})` };
            vars.dihapus = { value: removed, type: 'number' };
            steps.push({
              line: 3,
              nodeId: 'pop',
              edgeId: 'e_push_pop',
              phase: 'Operasi pop()',
              explanation: `<code>daftar.pop()</code> mengeluarkan elemen terakhir (<code>${removed}</code>) dan menyimpannya ke variabel <code>dihapus</code>.`,
              vars: cloneVars(vars, ['daftar', 'dihapus']),
              console: [...logs],
              conditionResult: null,
              arrayState: snapArr(currentArr, -1, -1, `Elemen terakhir (${removed}) dihapus oleh pop()`)
            });

            for (let i = 0; i < currentArr.length; i++) {
              if (i === 0) {
                vars.i = { value: 0, type: 'number' };
                steps.push({
                  line: 4,
                  nodeId: 'cond',
                  edgeId: 'e_pop_cond',
                  phase: 'Mulai Iterasi',
                  explanation: `Inisialisasi <code>i = 0</code>, cek <code>0 < ${currentArr.length}</code> → bernilai <code>true</code>.`,
                  vars: cloneVars(vars, ['i']),
                  console: [...logs],
                  conditionResult: true,
                  arrayState: snapArr(currentArr, 0, -1, `Pointer i dimulai dari indeks 0`)
                });
              } else {
                vars.i = { value: i, type: 'number' };
                steps.push({
                  line: 4,
                  nodeId: 'inc',
                  edgeId: 'e_body_inc',
                  phase: 'Increment (i++)',
                  explanation: `Menjalankan <code>i++</code> sehingga indeks naik ke <code>${i}</code>.`,
                  vars: cloneVars(vars, ['i']),
                  console: [...logs],
                  conditionResult: null,
                  arrayState: snapArr(currentArr, i, -1, `Pointer i bergeser ke indeks ${i}`)
                });
                steps.push({
                  line: 4,
                  nodeId: 'cond',
                  edgeId: 'e_inc_cond',
                  phase: 'Cek Kondisi Loop',
                  explanation: `Cek <code>${i} < ${currentArr.length}</code> → bernilai <code>true</code>.`,
                  vars: cloneVars(vars, []),
                  console: [...logs],
                  conditionResult: true,
                  arrayState: snapArr(currentArr, i, -1, `Mengakses daftar[${i}] = ${currentArr[i]}`)
                });
              }

              logs.push(`Indeks ${i} = ${currentArr[i]}`);
              steps.push({
                line: 5,
                nodeId: 'body',
                edgeId: 'e_cond_body',
                phase: 'Baca Elemen',
                explanation: `Membaca elemen pada indeks <code>${i}</code> (<code>daftar[${i}]</code> = <code>${currentArr[i]}</code>) dan mencetaknya ke console.`,
                vars: cloneVars(vars, []),
                console: [...logs],
                conditionResult: null,
                arrayState: snapArr(currentArr, i, -1, `Cetak Indeks ${i} = ${currentArr[i]}`)
              });
            }

            vars.i = { value: currentArr.length, type: 'number' };
            steps.push({
              line: 4,
              nodeId: 'inc',
              edgeId: 'e_body_inc',
              phase: 'Increment (i++)',
              explanation: `Menjalankan <code>i++</code> sehingga <code>i</code> menjadi <code>${currentArr.length}</code>.`,
              vars: cloneVars(vars, ['i']),
              console: [...logs],
              conditionResult: null,
              arrayState: snapArr(currentArr, -1, -1, `Iterasi indeks selesai`)
            });

            steps.push({
              line: 4,
              nodeId: 'cond',
              edgeId: 'e_inc_cond',
              phase: 'Loop Selesai',
              explanation: `Cek <code>${currentArr.length} < ${currentArr.length}</code> → bernilai <code>false</code>. Keluar dari loop.`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: false,
              arrayState: snapArr(currentArr, -1, -1, `Keluar dari loop`)
            });

            logs.push(`Elemen dihapus: ${removed}`);
            steps.push({
              line: 7,
              nodeId: 'out',
              edgeId: 'e_cond_out',
              phase: 'Output & Selesai',
              explanation: `Menampilkan nilai yang sebelumnya dihapus (<code>${removed}</code>). Simulasi selesai!`,
              vars: cloneVars(vars, []),
              console: [...logs],
              conditionResult: null,
              arrayState: snapArr(currentArr, -1, -1, `Selesai! Elemen dihapus = ${removed}`)
            });

            return { code, staticExplain, flowchart, steps };
          }
        }
      }
    }
  };

  global.AlgoScenarios = TOPICS;
})(window);
