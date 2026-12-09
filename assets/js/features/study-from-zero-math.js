/* Ahmed Study Platform — Mathematics Study From Zero filters and progress. */
(function (global) {
  'use strict';

  const SUBJECT_ID = 'math2027';

  function classifyUnit(name) {
    return /التطبيقية|الاستاتيكا|الديناميكا/.test(String(name || '')) ? 'applied' : 'pure';
  }

  function getCourse() {
    const api = global.StudySubjectCourses;
    if (!api || typeof api.getCourseCatalog !== 'function') return null;
    return api.getCourseCatalog().find(function (course) { return course.id === SUBJECT_ID; }) || null;
  }

  function init(options) {
    options = options || {};
    const state = options.state;
    if (!state || typeof state !== 'object') throw new Error('StudyFromZeroMath requires shared study state.');

    const section = document.getElementById(SUBJECT_ID);
    const map = section && section.querySelector('[data-sfz-course-map]');
    const course = getCourse();
    if (!map || !course) return false;
    if (map.dataset.sfzMathToolsReady === 'true') return true;

    const unitNodes = Array.from(map.querySelectorAll('.sfz-course-map-units > details.sfz-course-unit'));
    if (unitNodes.length !== course.units.length) return false;

    const unitKinds = course.units.map(function (unit, index) {
      const kind = classifyUnit(unit.name);
      unitNodes[index].dataset.sfzMathKind = kind;
      unitNodes[index].dataset.sfzMathUnit = String(index);
      return kind;
    });

    const pureTotal = course.units.reduce(function (sum, unit, index) {
      return sum + (unitKinds[index] === 'pure' ? unit.lessons.length : 0);
    }, 0);
    const appliedTotal = course.units.reduce(function (sum, unit, index) {
      return sum + (unitKinds[index] === 'applied' ? unit.lessons.length : 0);
    }, 0);
    const total = pureTotal + appliedTotal;

    const toolsHtml =
      '<section class="sfz-math-study-tools" aria-label="تنظيم مذاكرة الرياضيات">' +
        '<div class="sfz-math-tools-head"><div><span class="sfz-eyebrow">MATH STUDY PATH · 2027</span><h4>رتّب مذاكرتك في الرياضيات</h4>' +
        '<p>افصل بين الرياضيات البحتة والتطبيقية، وتابع إنجازك في كل فرع. الشروح الثابتة والأمثلة والتدريبات متاحة دون توليد آلي.</p></div>' +
        '<span class="sfz-math-tools-total"><b>' + total + '</b><small>درسًا</small></span></div>' +
        '<div class="sfz-math-study-stats">' +
          '<article class="sfz-math-stat"><div><b>الرياضيات البحتة</b><span data-sfz-math-count="pure">0 / ' + pureTotal + '</span></div>' +
            '<div class="sfz-math-progress-track"><span data-sfz-math-bar="pure"></span></div></article>' +
          '<article class="sfz-math-stat"><div><b>الرياضيات التطبيقية</b><span data-sfz-math-count="applied">0 / ' + appliedTotal + '</span></div>' +
            '<div class="sfz-math-progress-track"><span data-sfz-math-bar="applied"></span></div></article>' +
        '</div>' +
        '<div class="sfz-math-filter-row"><b>اعرض الوحدات:</b><div class="sfz-math-filter" role="group" aria-label="تصفية فروع الرياضيات">' +
          '<button type="button" data-sfz-math-filter="all" aria-pressed="true">الكل (' + total + ')</button>' +
          '<button type="button" data-sfz-math-filter="pure" aria-pressed="false">البحتة (' + pureTotal + ')</button>' +
          '<button type="button" data-sfz-math-filter="applied" aria-pressed="false">التطبيقية (' + appliedTotal + ')</button>' +
        '</div></div>' +
        '<p class="sfz-math-filter-status" data-sfz-math-filter-status aria-live="polite">تُعرض الآن وحدات البحتة والتطبيقية معًا.</p>' +
      '</section>';

    const heading = map.querySelector('.sfz-course-map-head');
    if (heading) heading.insertAdjacentHTML('afterend', toolsHtml);
    else map.insertAdjacentHTML('afterbegin', toolsHtml);

    function refreshProgress() {
      const done = state.subjectLessonDone && state.subjectLessonDone[SUBJECT_ID] || {};
      ['pure', 'applied'].forEach(function (kind) {
        let completed = 0;
        let count = 0;
        course.units.forEach(function (unit, index) {
          if (unitKinds[index] !== kind) return;
          unit.lessons.forEach(function (lesson) {
            count += 1;
            if (done[lesson.key]) completed += 1;
          });
        });
        const countNode = map.querySelector('[data-sfz-math-count="' + kind + '"]');
        const bar = map.querySelector('[data-sfz-math-bar="' + kind + '"]');
        const percent = count ? Math.round(completed / count * 100) : 0;
        if (countNode) countNode.textContent = completed + ' / ' + count + ' · ' + percent + '%';
        if (bar) bar.style.width = percent + '%';
      });
    }

    function applyFilter(filter) {
      const safeFilter = ['all', 'pure', 'applied'].includes(filter) ? filter : 'all';
      unitNodes.forEach(function (node, index) {
        node.classList.toggle('sfz-math-filter-hidden', safeFilter !== 'all' && unitKinds[index] !== safeFilter);
      });
      map.querySelectorAll('[data-sfz-math-filter]').forEach(function (button) {
        const active = button.dataset.sfzMathFilter === safeFilter;
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
        button.classList.toggle('is-active', active);
      });
      const status = map.querySelector('[data-sfz-math-filter-status]');
      if (status) {
        status.textContent = safeFilter === 'pure'
          ? 'تُعرض وحدات الرياضيات البحتة فقط.'
          : safeFilter === 'applied'
            ? 'تُعرض وحدات الرياضيات التطبيقية فقط.'
            : 'تُعرض الآن وحدات البحتة والتطبيقية معًا.';
      }
    }

    map.addEventListener('click', function (event) {
      const button = event.target.closest('[data-sfz-math-filter]');
      if (!button || !map.contains(button)) return;
      applyFilter(button.dataset.sfzMathFilter);
    });

    document.addEventListener('study:subject-progress-updated', function (event) {
      if (!event.detail || event.detail.subjectId === SUBJECT_ID) refreshProgress();
    });

    document.addEventListener('change', function (event) {
      if (event.target.matches('[data-subject-done]')) {
        // Fallback for any lesson-completion control managed outside the course module.
        Promise.resolve().then(refreshProgress);
      }
    });

    map.dataset.sfzMathToolsReady = 'true';
    refreshProgress();
    applyFilter('all');
    return true;
  }

  global.StudyFromZeroMath = Object.freeze({ init: init });
})(window);
