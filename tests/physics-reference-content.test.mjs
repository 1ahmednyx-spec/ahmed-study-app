import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';

const referencePath = new URL('../assets/js/features/physics-reference.js', import.meta.url);
const source = readFileSync(referencePath, 'utf8');
const sandbox = {
  window: {},
  document: { addEventListener() {} }
};

runInNewContext(source, sandbox, { filename: 'physics-reference.js' });

const api = sandbox.window.StudyPhysicsReference;
assert.ok(api, 'Physics reference must expose its public API');

const lessons = structuredClone(api.getLessons());
const chapters = structuredClone(api.getChapterTests());

const expectedChapters = [
  'التيار الكهربي',
  'التأثير المغناطيسي',
  'الحث الكهرومغناطيسي',
  'دوائر التيار المتردد',
  'ازدواجية الموجة والجسيم',
  'الأطياف الذرية',
  'الليزر',
  'الإلكترونيات الحديثة'
];

const requiredSupplementalTopics = [
  'المحرك الكهربي',
  'الأميتر الحراري',
  'الدائرة المهتزة LC',
  'دائرة الرنين',
  'إشعاع الجسم الأسود وفرض بلانك',
  'الانبعاث الحراري للإلكترونات',
  'ظاهرة كومتون',
  'المجهر الإلكتروني',
  'الأشعة السينية',
  'الإلكترونيات الرقمية والبوابات المنطقية'
];

test('Physics reference exposes 27 unique lessons across eight chapters', () => {
  assert.equal(lessons.length, 27, 'The reference must expose all 27 Physics topics');
  assert.equal(new Set(lessons.map(lesson => lesson.title)).size, 27, 'Lesson titles must be unique');
  assert.equal(chapters.length, 8, 'The reference must expose eight chapter assessments');
  assert.deepEqual(
    expectedChapters.map(topic => chapters.some(chapter => chapter.chapter.includes(topic))),
    expectedChapters.map(() => true),
    'All eight expected Physics chapters must be represented'
  );

  for (const title of requiredSupplementalTopics) {
    assert.ok(lessons.some(lesson => lesson.title === title), 'Missing supplemental topic: ' + title);
  }
});

test('Every Physics lesson contains a complete offline teaching guide and quiz', () => {
  const incomplete = lessons.filter(lesson =>
    !lesson.unit ||
    !lesson.chapter ||
    !lesson.title ||
    !lesson.idea ||
    typeof lesson.foundation !== 'string' ||
    lesson.foundation.length < 80 ||
    !Array.isArray(lesson.conceptSteps) ||
    lesson.conceptSteps.length < 3 ||
    !Array.isArray(lesson.solveSteps) ||
    lesson.solveSteps.length < 3 ||
    !Array.isArray(lesson.traps) ||
    lesson.traps.length < 2 ||
    !Array.isArray(lesson.laws) ||
    lesson.laws.length < 1 ||
    !lesson.symbols ||
    !lesson.use ||
    !lesson.example ||
    !Array.isArray(lesson.steps) ||
    lesson.steps.length < 2 ||
    !Array.isArray(lesson.ideas) ||
    lesson.ideas.length < 2 ||
    !lesson.quiz ||
    !lesson.quiz.q ||
    !lesson.quiz.why ||
    !Array.isArray(lesson.quiz.o) ||
    lesson.quiz.o.length !== 4 ||
    new Set(lesson.quiz.o).size !== 4 ||
    !Number.isInteger(lesson.quiz.a) ||
    lesson.quiz.a < 0 ||
    lesson.quiz.a > 3
  );

  assert.deepEqual(incomplete.map(lesson => lesson.title), [],
    'Every topic must include foundation, concept steps, solving guidance, common mistakes, laws, a worked example and a valid four-option quiz');
});

test('Eight chapter assessments cover all 27 lesson questions', () => {
  const questions = chapters.flatMap(chapter => chapter.questions);
  assert.equal(questions.length, 27, 'Chapter tests must include one question for each lesson');
  assert.equal(new Set(questions.map(question => question.title)).size, 27,
    'A lesson question must not be duplicated or omitted across chapter tests');

  const invalid = questions.filter(question =>
    !question.question ||
    !question.explanation ||
    !Array.isArray(question.options) ||
    question.options.length !== 4 ||
    new Set(question.options).size !== 4 ||
    !Number.isInteger(question.answer) ||
    question.answer < 0 ||
    question.answer > 3
  );
  assert.deepEqual(invalid.map(question => question.title), [],
    'Every chapter-test question must have four unique options, a valid answer and an explanation');
});

test('Physics diagrams and precision-sensitive formulas remain present', () => {
  assert.equal((source.match(/<svg viewBox=/g) || []).length, 8,
    'The eight Physics chapters must retain their original SVG diagrams');

  for (const formula of [
    'βDC = IC / IB',
    'βac = ΔIC / ΔIB',
    'α = IC / IE',
    'Δλ = h / (mₑ c) × (1 − cosθ)',
    'λmax T = b',
    'Z = R عند الرنين في دائرة RLC المتسلسلة',
    'eV = h c / λmin'
  ]) {
    assert.ok(source.includes(formula), 'Missing or changed Physics relation: ' + formula);
  }

  assert.match(source,
    /شرط الانبعاث الحراري: تكتسب بعض الإلكترونات من التسخين طاقة تكفي لتجاوز دالة الشغل/,
    'Thermionic emission must be described as heating electrons past the work-function threshold');
  assert.doesNotMatch(source, /Kmax = Eacquired|φ = h f₀ \(لدالة الشغل في الوصف الكهروضوئي\)/,
    'Thermionic emission must not reuse a photoelectric formula as its own kinetic-energy equation');
});
