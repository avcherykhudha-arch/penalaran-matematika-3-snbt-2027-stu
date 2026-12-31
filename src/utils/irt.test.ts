import test from 'node:test';
import assert from 'node:assert/strict';
import { STIMULUS_GROUPS, ALL_QUESTIONS } from '../data/questions';
import {
  irtProbability3PL,
  estimateTheta3PL,
  thetaToScore,
  evaluateTryOut,
} from './irt';
import type { QuizAnswers } from '../types/quiz';

test('3PL probability respects guessing floor c and approaches 1', () => {
  const params = { a: 1.4, b: 0.5, c: 0.2 };
  assert.ok(irtProbability3PL(-5, params) >= 0.2);
  assert.ok(irtProbability3PL(-5, params) < 0.21);
  assert.ok(irtProbability3PL(5, params) > 0.99);
  // At theta = b, P(theta) = (1 + c) / 2 = 0.6
  assert.ok(Math.abs(irtProbability3PL(0.5, params) - 0.6) < 1e-6);
});

test('extreme response patterns fall back to EAP and stay within [200, 800]', () => {
  const allWrong: QuizAnswers = {};
  const allRight: QuizAnswers = {};
  for (const q of ALL_QUESTIONS) {
    allRight[q.number] = q.correctKey;
    allWrong[q.number] = q.correctKey === 'A' ? 'B' : 'A';
  }

  const resNone = evaluateTryOut(STIMULUS_GROUPS, {});
  assert.equal(resNone.score, 200);
  assert.equal(resNone.methodUsed, 'EAP');
  assert.equal(resNone.unansweredCount, 20);

  const resWrong = evaluateTryOut(STIMULUS_GROUPS, allWrong);
  assert.equal(resWrong.methodUsed, 'EAP');
  assert.ok(resWrong.score >= 200 && resWrong.score < 400, `Expected < 400, got ${resWrong.score}`);

  const resRight = evaluateTryOut(STIMULUS_GROUPS, allRight);
  assert.equal(resRight.methodUsed, 'EAP');
  assert.ok(resRight.score > 700 && resRight.score <= 800, `Expected > 700, got ${resRight.score}`);
  assert.ok(resRight.score > resWrong.score + 300);
});

test('non-extreme pattern uses MLE and differentiates item parameters (not linear raw score)', () => {
  // Compare two response patterns with identical raw count = 10
  const sortedByB = [...ALL_QUESTIONS].sort((x, y) => x.irt.b - y.irt.b);
  const easiest10 = sortedByB.slice(0, 10);
  const hardest10 = sortedByB.slice(10, 20);

  const ansEasy: QuizAnswers = {};
  const ansHard: QuizAnswers = {};

  for (const q of ALL_QUESTIONS) {
    const wrongKey = q.correctKey === 'A' ? 'B' : 'A';
    ansEasy[q.number] = easiest10.some((e) => e.number === q.number) ? q.correctKey : wrongKey;
    ansHard[q.number] = hardest10.some((h) => h.number === q.number) ? q.correctKey : wrongKey;
  }

  const resEasy = evaluateTryOut(STIMULUS_GROUPS, ansEasy);
  const resHard = evaluateTryOut(STIMULUS_GROUPS, ansHard);

  assert.equal(resEasy.correctCount, 10);
  assert.equal(resHard.correctCount, 10);
  assert.equal(resEasy.methodUsed, 'MLE');
  // Under 3PL with guessing c=0.2, identical raw score patterns yield genuinely distinct IRT scores
  assert.notEqual(resEasy.score, resHard.score);
  assert.ok(Math.abs(resEasy.theta - resHard.theta) > 0.1);
});

test('thetaToScore clamps strictly to [200, 800]', () => {
  assert.equal(thetaToScore(-10), 200);
  assert.equal(thetaToScore(0), 500);
  assert.equal(thetaToScore(10), 800);
  assert.equal(thetaToScore(1.5), 650);
});

test('estimateTheta3PL returns finite values for single correct response', () => {
  const responses = ALL_QUESTIONS.map((q, i) => ({
    params: q.irt,
    correct: i === 0,
  }));
  const est = estimateTheta3PL(responses);
  assert.ok(Number.isFinite(est.theta));
  assert.ok(Number.isFinite(est.standardError));
});
