import test from 'node:test';
import assert from 'node:assert/strict';
import { STIMULUS_GROUPS, ALL_QUESTIONS, TEKS_4_CHART_DATA } from '../data/questions';

function comb(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  let res = 1;
  for (let i = 1; i <= r; i++) {
    res = (res * (n - i + 1)) / i;
  }
  return Math.round(res);
}

function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

test('structure matches source PDF: 5 stimulus groups, 20 questions ordered 1..20', () => {
  assert.equal(STIMULUS_GROUPS.length, 5);
  assert.equal(ALL_QUESTIONS.length, 20);

  STIMULUS_GROUPS.forEach((g) => {
    assert.equal(g.questions.length, 4);
  });

  ALL_QUESTIONS.forEach((q, idx) => {
    assert.equal(q.number, idx + 1);
    assert.equal(q.options.length, 5);
    assert.ok(q.explanation.formalSteps.length >= 2);
    assert.ok(q.explanation.fastTrick.length > 10);
    assert.ok(q.explanation.gacorTips.length > 10);
    assert.equal(q.explanation.correctKey, q.correctKey);
    assert.ok(q.options.some((o) => o.key === q.correctKey));
  });

  // Balanced keys: 4 each of A, B, C, D, E
  const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (const q of ALL_QUESTIONS) counts[q.correctKey]++;
  assert.deepEqual(counts, { A: 4, B: 4, C: 4, D: 4, E: 4 });

  // Unique motivational messages per slide
  const headers = new Set(STIMULUS_GROUPS.map((g) => g.headerMotivation));
  const footers = new Set(STIMULUS_GROUPS.map((g) => g.footerMotivation));
  assert.equal(headers.size, 5);
  assert.equal(footers.size, 5);

  // Stimulus types match PDF (TEKS 3 diagram, TEKS 4 dual line chart)
  assert.equal(STIMULUS_GROUPS[2].visualType, 'geometry_shadow');
  assert.equal(STIMULUS_GROUPS[3].visualType, 'dual_line_chart');

  // Complex table questions preserved at Q6 and Q14
  assert.equal(ALL_QUESTIONS[5].format, 'complex_table_choice');
  assert.equal(ALL_QUESTIONS[13].format, 'complex_table_choice');
});

test('TEKS 1 (Q1-Q4) combinatorics & probability math verified', () => {
  // Q1: 12 putra (3 oli, 9 non), 8 putri (2 oli, 6 non); Sekretaris putri, Ketua oli
  const q1 = 2 * 4 * 18 * 17 + 6 * 5 * 18 * 17;
  assert.equal(q1, 11628);
  assert.equal(q1, 8 * 5 * 18 * 17 - 2 * 18 * 17);
  assert.equal(ALL_QUESTIONS[0].options.find((o) => o.key === ALL_QUESTIONS[0].correctKey)?.label, '11.628');

  // Q2: 4 chosen, >=3 putri AND >=1 oli
  const totalQ2 = comb(20, 4);
  assert.equal(totalQ2, 4845);
  const favQ2 = (comb(8, 4) - comb(6, 4)) + (comb(8, 3) * comb(12, 1) - comb(6, 3) * comb(9, 1));
  assert.equal(favQ2, 547);
  assert.equal(gcd(favQ2, totalQ2), 1);
  assert.equal(ALL_QUESTIONS[1].options.find((o) => o.key === ALL_QUESTIONS[1].correctKey)?.label, '547/4.845');

  // Q3: P(2 putri, 1 putra | not all same gender)
  const sampleQ3 = comb(20, 3) - comb(12, 3) - comb(8, 3);
  const favQ3 = comb(8, 2) * comb(12, 1);
  const g3 = gcd(favQ3, sampleQ3);
  assert.equal(`${favQ3 / g3}/${sampleQ3 / g3}`, '7/18');
  assert.equal(ALL_QUESTIONS[2].options.find((o) => o.key === ALL_QUESTIONS[2].correctKey)?.label, '7/18');

  // Q4: Notulis putri non-oli (6), Mod & Op different gender
  const totalQ4 = 20 * 19 * 18;
  const favQ4 = 6 * (12 * 7 + 7 * 12);
  const g4 = gcd(favQ4, totalQ4);
  assert.equal(`${favQ4 / g4}/${totalQ4 / g4}`, '14/95');
  assert.equal(ALL_QUESTIONS[3].options.find((o) => o.key === ALL_QUESTIONS[3].correctKey)?.label, '14/95');
});

test('TEKS 2 (Q5-Q8) 6x6 exponential matrix math verified', () => {
  const cell = (r: number, k: number) => 3 * Math.pow(2, 6 * (r - 1) + k - 1);
  assert.equal(cell(1, 1), 3);
  assert.equal(cell(1, 6), 96);
  assert.equal(cell(2, 1), 192);

  // Q5: P_r = cell(r,1) + cell(r,3) = 15 * 2^(6r-6)
  for (let r = 1; r <= 6; r++) {
    assert.equal(cell(r, 1) + cell(r, 3), 15 * Math.pow(2, 6 * r - 6));
  }

  // Q6 statements
  assert.equal(cell(2, 4), 1536); // true
  assert.equal(cell(1, 1) + cell(1, 2) + cell(1, 3) + cell(1, 4) + cell(1, 5), 93); // != 96 => false
  assert.equal(cell(6, 6) / cell(2, 1), Math.pow(2, 29)); // true
  assert.deepEqual(
    ALL_QUESTIONS[5].statements?.map((s) => s.correct),
    [true, false, true]
  );

  // Q7: (a_{4,2} + a_{4,1}) / a_{2,5} = 768
  assert.equal((cell(4, 2) + cell(4, 1)) / cell(2, 5), 768);
  assert.equal(ALL_QUESTIONS[6].options.find((o) => o.key === ALL_QUESTIONS[6].correctKey)?.label, '768');

  // Q8: sum_{k=1..6} a_{1,k} / (3 * 2^(2k-2)) = 63/32
  let sumQ8 = 0;
  for (let k = 1; k <= 6; k++) {
    sumQ8 += cell(1, k) / (3 * Math.pow(2, 2 * k - 2));
  }
  assert.equal(sumQ8, 63 / 32);
  assert.equal(ALL_QUESTIONS[7].options.find((o) => o.key === ALL_QUESTIONS[7].correctKey)?.label, '63/32');
});

test('TEKS 3 (Q9-Q12) shadow projection geometry math verified', () => {
  const H = 4.8;
  const k = 2.0 / 1.2; // 5/3

  // Q9: table height h
  const h = H * (1 - 1 / k);
  assert.ok(Math.abs(h - 1.92) < 1e-9);

  // Q10: area difference
  const areaDiff = 0.72 * k * k - 0.72;
  assert.ok(Math.abs(areaDiff - 1.28) < 1e-9);

  // Q11: drone at 1.8 m, shadow 6.4 m in 8s -> distance in 12s
  const vShadow = 6.4 / 8;
  const kd = H / (H - 1.8);
  const vDrone = vShadow / kd;
  assert.ok(Math.abs(vDrone * 12 - 6.0) < 1e-9);

  // Q12: statue 1.6 m on pedestal 0.8 m at d=2.4 m
  const xBase = (2.4 * H) / (H - 0.8);
  const xTop = (2.4 * H) / (H - (0.8 + 1.6));
  assert.ok(Math.abs(xTop - xBase - 1.92) < 1e-9);
});

test('TEKS 4 (Q13-Q16) cumulative stock, profit & population std dev verified', () => {
  let stock = 0;
  const stocks: number[] = [];
  const deltas: number[] = [];
  for (const d of TEKS_4_CHART_DATA) {
    const delta = d.pasokan - d.terjual;
    deltas.push(delta);
    stock += delta;
    stocks.push(stock);
  }
  assert.deepEqual(stocks, [3, 8, 5, 4, 6, 9, 7]);
  assert.deepEqual(deltas, [3, 5, -3, -1, 2, 3, -2]);

  // Q13 peak day is Sabtu (index 5, value 9)
  const maxStock = Math.max(...stocks);
  assert.equal(TEKS_4_CHART_DATA[stocks.indexOf(maxStock)].day, 'Sabtu');

  // Q14 mean = 6, max drop is Rabu (-3), Kamis (4) < Rabu (5) and Jumat (6)
  const mean = stocks.reduce((a, b) => a + b, 0) / stocks.length;
  assert.equal(mean, 6);
  assert.ok(stocks[3] < stocks[2] && stocks[3] < stocks[4]);
  assert.equal(TEKS_4_CHART_DATA[deltas.indexOf(Math.min(...deltas))].day, 'Rabu');
  assert.deepEqual(
    ALL_QUESTIONS[13].statements?.map((s) => s.correct),
    [true, false, true]
  );

  // Q15 profit = (73 - 0.4*80) * 1.2 = 49.2 juta
  const totalP = TEKS_4_CHART_DATA.reduce((a, b) => a + b.pasokan, 0);
  const totalT = TEKS_4_CHART_DATA.reduce((a, b) => a + b.terjual, 0);
  assert.equal(totalP, 80);
  assert.equal(totalT, 73);
  assert.ok(Math.abs((totalT - 0.4 * totalP) * 1.2 - 49.2) < 1e-9);

  // Q16 population std dev sigma = 2, threshold = 6 + 0.5*2 = 7, strict > 7 => Selasa & Sabtu
  const variance = stocks.reduce((acc, s) => acc + Math.pow(s - mean, 2), 0) / stocks.length;
  const sigma = Math.sqrt(variance);
  assert.equal(sigma, 2);
  const safeDays = TEKS_4_CHART_DATA.filter((_, i) => stocks[i] > mean + 0.5 * sigma).map((d) => d.day);
  assert.deepEqual(safeDays, ['Selasa', 'Sabtu']);
});

test('TEKS 5 (Q17-Q20) hydroponic area, perimeter, ditches & budget verified', () => {
  // Q17: 25 m^2 = 0.0025 hm^2
  assert.equal(25 / 10000, 0.0025);

  // Q18: 48 plots, front 15 m -> 3 x 16 -> 15 x 80 -> perimeter 190 m
  const frontCount = 15 / 5;
  const sideCount = 48 / frontCount;
  assert.equal(2 * (15 + sideCount * 5), 190);

  // Q19: 3 x 16 with 0.6 m internal ditches
  const totalW = 3 * 5 + 2 * 0.6;
  const totalL = 16 * 5 + 15 * 0.6;
  assert.ok(Math.abs(totalW - 16.2) < 1e-9);
  assert.ok(Math.abs(totalL - 89) < 1e-9);

  // Q20: (31.65M - 2.75M) / 850k = 34 plots -> 850 m^2
  const plots = (31650000 - 2750000) / 850000;
  assert.equal(plots, 34);
  assert.equal(plots * 25, 850);
});
