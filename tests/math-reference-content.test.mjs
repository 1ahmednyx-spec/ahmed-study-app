import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import test from 'node:test';

const projectRoot = new URL('../', import.meta.url);
const courseFile = new URL('assets/js/features/subject-courses.js', projectRoot);
const source = readFileSync(courseFile, 'utf8');

function readStaticGuides(text) {
  const marker = 'const STATIC_DEEP_LESSONS = JSON.parse(';
  const start = text.indexOf(marker);
  assert.notEqual(start, -1, 'Static lesson guide registry should exist.');

  const literalStart = start + marker.length;
  const literalEnd = text.indexOf(');', literalStart);
  assert.notEqual(literalEnd, -1, 'Static lesson guide JSON should be closed.');

  const encodedLiteral = text.slice(literalStart, literalEnd).trim();
  const decodedJson = JSON.parse(encodedLiteral);
  return JSON.parse(decodedJson);
}

function loadCourseCatalog(text) {
  const sandbox = { window: {} };
  vm.runInNewContext(text, sandbox, { filename: 'subject-courses.js' });
  const api = sandbox.window.StudySubjectCourses;
  assert.ok(api && typeof api.getCourseCatalog === 'function', 'Subject course catalog API should be available.');
  return api.getCourseCatalog();
}

const guides = readStaticGuides(source);
const catalog = loadCourseCatalog(source);
const mathCourse = catalog.find(course => course.id === 'math2027');

test('every mathematics lesson is connected to a complete offline guide', () => {
  assert.ok(mathCourse, 'Mathematics 2027 course should exist.');
  let lessonCount = 0;
  const seenGuideIds = new Set();

  for (const unit of mathCourse.units) {
    for (const lesson of unit.lessons) {
      lessonCount += 1;
      const key = 'math2027-' + unit.unitIndex + '-' + lesson.lessonIndex;
      const guide = guides[key];

      assert.ok(guide, 'Missing static guide for ' + lesson.title + ' (' + key + ').');
      assert.equal(lesson.offlineGuideId, guide.id, 'Course catalog should point to the matching guide.');
      assert.ok(guide.id && !seenGuideIds.has(guide.id), 'Guide IDs must be present and unique: ' + guide.id);
      seenGuideIds.add(guide.id);
      assert.ok(Array.isArray(guide.parts) && guide.parts.length >= 3, guide.title + ' needs at least three lesson sections.');
      assert.ok(Array.isArray(guide.questions) && guide.questions.length >= 3, guide.title + ' needs at least three practice questions.');

      for (const part of guide.parts) {
        assert.ok(part.key && part.title && part.summary, guide.title + ' has an incomplete section heading.');
        assert.ok(typeof part.content === 'string' && part.content.replace(/<[^>]*>/g, '').trim().length >= 80,
          guide.title + ' has a section without meaningful teaching content: ' + part.title);
      }

      for (const [index, question] of guide.questions.entries()) {
        assert.ok(question.q, guide.title + ' question ' + (index + 1) + ' needs question text.');
        assert.equal(question.options?.length, 4, guide.title + ' question ' + (index + 1) + ' must have four choices.');
        assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4,
          guide.title + ' question ' + (index + 1) + ' has an invalid answer index.');
        assert.ok(typeof question.why === 'string' && question.why.trim().length >= 12,
          guide.title + ' question ' + (index + 1) + ' needs an explanation.');
      }
    }
  }

  const mathGuideCount = Object.keys(guides).filter(key => key.startsWith('math2027-')).length;
  assert.equal(mathGuideCount, lessonCount, 'Every mathematics guide should map to one catalog lesson, with no orphan guides.');
  assert.ok(lessonCount >= 40, 'The full mathematics reference should retain its broad topic coverage.');
});

test('selected mathematics answer keys retain verified calculation results', () => {
  const checks = [
    ['math2027-1-3', 2, '12π'],
    ['math2027-0-5', 3, '1'],
    ['math2027-2-5', 1, '9 N·s'],
    ['math2027-4-2', 1, '2س−ص+3ع−8=0']
  ];

  for (const [key, questionIndex, expected] of checks) {
    const guide = guides[key];
    assert.ok(guide, 'Expected reference lesson ' + key + ' to exist.');
    const question = guide.questions[questionIndex];
    assert.ok(question, 'Expected question ' + questionIndex + ' in ' + key + ' to exist.');
    assert.equal(question.options[question.answer], expected, 'Unexpected answer key in ' + guide.title + ': ' + question.q);
  }
});

test('the Newton and connected-bodies example states all physical conditions', () => {
  const guide = guides['math2027-2-4'];
  assert.ok(guide);
  const question = guide.questions[2];
  assert.match(question.q, /سطح أفقي أملس/);
  assert.match(question.q, /خيط أفقي/);
  assert.match(question.why, /T=ma/);
});
