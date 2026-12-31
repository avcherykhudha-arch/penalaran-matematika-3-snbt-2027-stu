import type { IRTParams, IRTResult, QuizAnswers, QuizQuestion, StimulusGroup, TopicStat } from '../types/quiz';

const D = 1.702; // Normal-ogive scaling factor

/**
 * 3PL IRT probability of a correct response given latent ability theta.
 */
export function irtProbability3PL(theta: number, params: IRTParams): number {
  const exponent = -D * params.a * (theta - params.b);
  // Prevent floating point overflow
  if (exponent > 35) return params.c;
  if (exponent < -35) return 1;
  return params.c + (1 - params.c) / (1 + Math.exp(exponent));
}

/**
 * First derivative of P_i(theta) with respect to theta.
 */
export function irtProbabilityDerivative(theta: number, params: IRTParams): number {
  const p = irtProbability3PL(theta, params);
  const ratio = (p - params.c) / (1 - params.c);
  return D * params.a * (1 - p) * ratio;
}

/**
 * Item Fisher Information I_i(theta) for 3PL model.
 */
export function irtItemInformation(theta: number, params: IRTParams): number {
  const p = irtProbability3PL(theta, params);
  const pStar = (p - params.c) / (1 - params.c);
  if (p <= 0 || p >= 1) return 0;
  return Math.pow(D * params.a, 2) * (Math.pow(pStar, 2) * (1 - p)) / p;
}

/**
 * Test Information Function I(theta) = sum_i I_i(theta).
 */
export function testInformation(theta: number, items: IRTParams[]): number {
  return items.reduce((acc, item) => acc + irtItemInformation(theta, item), 0);
}

/**
 * Normal log density N(0, 1.25^2) (up to constant) for EAP prior.
 * Slightly wider than unit normal to reduce excessive shrinkage on 20-item extreme patterns.
 */
function normalLogPrior(theta: number): number {
  const sigma = 1.25;
  return -0.5 * Math.pow(theta / sigma, 2);
}

/**
 * Bayesian Expected A Posteriori (EAP) estimation using Gauss-like uniform grid quadrature.
 * Stable fallback for extreme response patterns (all correct, all wrong, all unanswered).
 */
export function estimateThetaEAP(
  responses: Array<{ params: IRTParams; correct: boolean }>
): { theta: number; standardError: number } {
  const gridMin = -4.0;
  const gridMax = 4.0;
  const steps = 161; // step = 0.05
  const stepSize = (gridMax - gridMin) / (steps - 1);

  const logWeights: number[] = [];
  const thetas: number[] = [];
  let maxLogW = -Infinity;

  for (let i = 0; i < steps; i++) {
    const theta = gridMin + i * stepSize;
    thetas.push(theta);

    let logLik = normalLogPrior(theta);
    for (const r of responses) {
      const p = Math.min(Math.max(irtProbability3PL(theta, r.params), 1e-9), 1 - 1e-9);
      logLik += r.correct ? Math.log(p) : Math.log(1 - p);
    }

    logWeights.push(logLik);
    if (logLik > maxLogW) maxLogW = logLik;
  }

  let sumW = 0;
  let sumThetaW = 0;
  for (let i = 0; i < steps; i++) {
    const w = Math.exp(logWeights[i] - maxLogW);
    sumW += w;
    sumThetaW += thetas[i] * w;
  }

  const meanTheta = sumW > 0 ? sumThetaW / sumW : 0;

  let sumVarW = 0;
  for (let i = 0; i < steps; i++) {
    const w = Math.exp(logWeights[i] - maxLogW);
    const diff = thetas[i] - meanTheta;
    sumVarW += diff * diff * w;
  }

  const variance = sumW > 0 ? sumVarW / sumW : 1;
  return {
    theta: clamp(meanTheta, -3.5, 3.5),
    standardError: Math.sqrt(Math.max(variance, 0.04)),
  };
}

/**
 * Maximum Likelihood Estimation (MLE) using damped Newton-Raphson for 3PL model.
 * Falls back to EAP when response pattern is extreme or Newton-Raphson does not converge cleanly.
 */
export function estimateTheta3PL(
  responses: Array<{ params: IRTParams; correct: boolean }>
): { theta: number; standardError: number; methodUsed: 'MLE' | 'EAP' } {
  if (responses.length === 0) {
    return { theta: -3.0, standardError: 1.0, methodUsed: 'EAP' };
  }

  const correctCount = responses.filter((r) => r.correct).length;
  const isExtreme = correctCount === 0 || correctCount === responses.length;

  if (isExtreme) {
    const eap = estimateThetaEAP(responses);
    return { ...eap, methodUsed: 'EAP' };
  }

  let theta = 0.0;
  const maxIter = 40;
  const tol = 1e-4;
  let converged = false;

  for (let iter = 0; iter < maxIter; iter++) {
    let firstDeriv = 0;
    let secondDeriv = 0;

    for (const r of responses) {
      const p = Math.min(Math.max(irtProbability3PL(theta, r.params), 1e-7), 1 - 1e-7);
      const q = 1 - p;
      const pStar = (p - r.params.c) / (1 - r.params.c);
      const Da = D * r.params.a;

      // dL/dtheta for item i: Da * (u - p) * pStar / p
      const u = r.correct ? 1 : 0;
      firstDeriv += (Da * (u - p) * pStar) / p;

      // Expected Fisher second derivative (-E[d^2L/dtheta^2]) is always positive and stable
      const fisherI = (Da * Da * pStar * pStar * q) / p;
      secondDeriv -= fisherI;
    }

    if (Math.abs(secondDeriv) < 1e-6) {
      break;
    }

    // Fisher scoring step
    const rawDelta = -firstDeriv / secondDeriv;
    const dampedDelta = clamp(rawDelta, -0.75, 0.75);
    const nextTheta = clamp(theta + dampedDelta, -3.5, 3.5);

    if (Math.abs(nextTheta - theta) < tol) {
      theta = nextTheta;
      converged = true;
      break;
    }
    theta = nextTheta;
  }

  if (!converged || !Number.isFinite(theta) || Math.abs(theta) >= 3.45) {
    const eap = estimateThetaEAP(responses);
    return { ...eap, methodUsed: 'EAP' };
  }

  const info = testInformation(theta, responses.map((r) => r.params));
  const standardError = info > 0.05 ? 1 / Math.sqrt(info) : 1.0;
  return { theta, standardError: clamp(standardError, 0.15, 1.5), methodUsed: 'MLE' };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Convert latent ability theta into simulated SNBT-like score scale 200-800.
 * Scale: mean 500, SD 100, clamped strictly within [200, 800].
 */
export function thetaToScore(theta: number): number {
  const scaled = 500 + 100 * theta;
  return Math.round(clamp(scaled, 200, 800));
}

export function getPerformanceCategory(score: number): {
  category: string;
  summary: string;
} {
  if (score >= 700) {
    return {
      category: 'Sangat Unggul (Level PTN Top Nasional)',
      summary:
        'Penalaran kuantitatif, pemodelan masalah kompleks, dan ketelitian terhadap jebakan HOTS Anda sudah sangat tajam. Pertahankan konsistensi dan kecepatan eksekusi!',
    };
  }
  if (score >= 620) {
    return {
      category: 'Unggul (Sangat Kompetitif)',
      summary:
        'Anda telah menguasai sebagian besar konsep inti Penalaran Matematika HOTS dan mampu menganalisis stimulus lintas representasi dengan baik.',
    };
  }
  if (score >= 540) {
    return {
      category: 'Baik (Fondasi Kuat)',
      summary:
        'Kemampuan bernalar Anda sudah berada di atas titik tengah simulasi. Sedikit peningkatan akurasi pada soal berisiko tinggi akan mendongkrak skor secara signifikan.',
    };
  }
  if (score >= 450) {
    return {
      category: 'Cukup (Perlu Penguatan Analisis)',
      summary:
        'Konsep dasar sudah mulai terbentuk, tetapi beberapa jebakan pada syarat soal, konversi satuan, atau interpretasi grafik masih perlu dilatih lebih rutin.',
    };
  }
  return {
    category: 'Perlu Latihan Intensif',
    summary:
      'Gunakan fitur pembahasan dan trik cepat di setiap slide untuk memahami pola soal secara bertahap. Fokus dulu pada ketepatan membaca stimulus sebelum mengejar kecepatan.',
  };
}

/**
 * Full 3PL IRT evaluation across all 20 questions grouped by stimulus.
 */
export function evaluateTryOut(groups: StimulusGroup[], answers: QuizAnswers): IRTResult {
  const allQuestions: Array<{ question: QuizQuestion; groupCode: string }> = [];
  for (const group of groups) {
    for (const q of group.questions) {
      allQuestions.push({ question: q, groupCode: group.code });
    }
  }

  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const responses: Array<{ params: IRTParams; correct: boolean }> = [];
  const questionOutcomes: IRTResult['questionOutcomes'] = [];

  for (const { question, groupCode } of allQuestions) {
    const selected = answers[question.number] ?? null;
    const isUnanswered = selected === null;
    const isCorrect = selected === question.correctKey;

    if (isUnanswered) {
      unansweredCount++;
      // In standardized CBT/IRT simulation, unanswered items count as incorrect (0)
      responses.push({ params: question.irt, correct: false });
    } else if (isCorrect) {
      correctCount++;
      responses.push({ params: question.irt, correct: true });
    } else {
      wrongCount++;
      responses.push({ params: question.irt, correct: false });
    }

    questionOutcomes.push({
      number: question.number,
      topic: question.topic,
      groupCode,
      selected,
      correctKey: question.correctKey,
      isCorrect,
      isUnanswered,
      difficultyB: question.irt.b,
      discriminationA: question.irt.a,
    });
  }

  const estimation = estimateTheta3PL(responses);
  const totalCount = allQuestions.length;

  // Special explicit boundary guard: 0 answered items gives minimum simulated score 200
  const score =
    correctCount === 0 && wrongCount === 0 ? 200 : thetaToScore(estimation.theta);

  const accuracyPercent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const { category, summary } = getPerformanceCategory(score);

  const topicStats: TopicStat[] = groups.map((group) => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const q of group.questions) {
      const sel = answers[q.number];
      if (!sel) unanswered++;
      else if (sel === q.correctKey) correct++;
      else wrong++;
    }
    const total = group.questions.length;
    return {
      topic: group.topic,
      groupCode: group.code,
      correct,
      wrong,
      unanswered,
      total,
      accuracy: total > 0 ? Math.round((correct / total) * 100) : 0,
    };
  });

  // Sort weakest topics first for actionable recommendations
  const sortedWeak = [...topicStats].sort((a, b) => a.accuracy - b.accuracy);
  const recommendations: string[] = [];

  for (const stat of sortedWeak) {
    if (stat.accuracy < 100) {
      if (stat.groupCode === 'TEKS 1') {
        recommendations.push(
          `${stat.groupCode} (${stat.topic}): Latih lagi analisis kasus (casework) pada permutasi/kombinasi bersyarat agar tidak lupa irisan himpunan dan syarat peluang bersyarat.`
        );
      } else if (stat.groupCode === 'TEKS 2') {
        recommendations.push(
          `${stat.groupCode} (${stat.topic}): Perkuat ketelitian indeks baris-kolom pada deret geometri serta beda antara suku ke-n dan jumlah n suku pertama.`
        );
      } else if (stat.groupCode === 'TEKS 3') {
        recommendations.push(
          `${stat.groupCode} (${stat.topic}): Biasakan membuat sketsa segitiga sebangun dari sumber cahaya ke lantai; ingat bahwa rasio luas adalah kuadrat rasio panjang.`
        );
      } else if (stat.groupCode === 'TEKS 4') {
        recommendations.push(
          `${stat.groupCode} (${stat.topic}): Bedakan dengan tegas selisih harian vs stok kumulatif, serta periksa kata batas seperti "melebihi" (>) vs "minimal" (>=).`
        );
      } else if (stat.groupCode === 'TEKS 5') {
        recommendations.push(
          `${stat.groupCode} (${stat.topic}): Gunakan prinsip fencepost (n petak menghasilkan n - 1 parit di antaranya) dan jangan lupa memisahkan biaya tetap sebelum membagi biaya per unit.`
        );
      }
    }
  }

  if (unansweredCount > 0) {
    recommendations.push(
      `Manajemen Waktu: Masih ada ${unansweredCount} soal belum dijawab. Pada sistem CBT tanpa minus, usahakan seluruh soal terisi berbasis eliminasi logis sebelum waktu habis.`
    );
  }

  if (recommendations.length === 0) {
    recommendations.push(
      'Skor sempurna pada paket ini! Tantang diri Anda dengan timer lebih ketat (di bawah 35 menit) agar siap menghadapi tekanan UTBK-SNBT 2027 sesungguhnya.'
    );
  }

  return {
    theta: Number(estimation.theta.toFixed(3)),
    standardError: Number(estimation.standardError.toFixed(3)),
    methodUsed: estimation.methodUsed,
    score,
    correctCount,
    wrongCount,
    unansweredCount,
    totalCount,
    accuracyPercent,
    performanceCategory: category,
    performanceSummary: summary,
    topicStats,
    recommendations,
    questionOutcomes,
  };
}
