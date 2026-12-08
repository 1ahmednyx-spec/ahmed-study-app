/* Main navigation */
(function () {
  const subjectIds = ['arabic2027', 'english2027', 'math2027', 'chemistry2027', 'physics2027', 'biology2027'];
  const ids = ['home', 'studyFromZero', 'allSubjects2027', 'sched', 'notes', 'chat', 'prac', 'examCenter', 'selfTest', 'pastExamArchive', 'performanceCenter', 'reviewCenter', 'studyPlanner', 'tools', 'eng', 'library', 'englishPath', 'physicsMemo', 'teacherPlatforms', 'ahmedGabElakher', 'chemistryMemo', 'englishMemo', 'arabicMemo', 'mathMemo', 'biologyMemo', 'physicsIdeas2027', 'chemistryIdeas2027', 'englishIdeas2027', 'arabicIdeas2027', 'mathIdeas2027', 'biologyIdeas2027'];
  const $ = selector => document.querySelector(selector);

  const subjectDetailTabs = ['arabicMemo', 'englishMemo', 'mathMemo', 'physicsMemo', 'chemistryMemo', 'biologyMemo', 'arabicIdeas2027', 'englishIdeas2027', 'mathIdeas2027', 'physicsIdeas2027', 'chemistryIdeas2027', 'biologyIdeas2027'];

  function ensureSubjectBackButton(id) {
    if (!subjectDetailTabs.includes(id)) return;
    const section = document.getElementById(id);
    if (!section || section.querySelector('.ahmed-back-button')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ahmed-back-button';
    button.dataset.goTab = 'ahmedGabElakher';
    button.textContent = '← رجوع إلى أحمد جاب من الآخر';
    button.setAttribute('aria-label', 'العودة إلى بطاقات المواد والموسوعات');
    section.insertBefore(button, section.firstChild);
  }

  function activateTab(requestedId) {
    const subjectId = subjectIds.includes(requestedId) ? requestedId : null;
    const id = subjectId ? 'allSubjects2027' : requestedId;
    if (!ids.includes(id)) return;
    ensureSubjectBackButton(id);
    document.querySelectorAll('.tabs button').forEach(button => {
      button.setAttribute('aria-selected', String(button.dataset.tab === id));
    });
    ids.forEach(sectionId => {
      const section = $('#' + sectionId);
      if (section) section.hidden = sectionId !== id;
    });

    if (id === 'allSubjects2027') {
      if (typeof window.trackSubjectsRender === 'function') window.trackSubjectsRender();
      const hub = $('#allSubjectsHub');
      if (hub) hub.hidden = Boolean(subjectId);
      subjectIds.forEach(subjectSectionId => {
        const section = $('#' + subjectSectionId);
        if (section) section.hidden = subjectSectionId !== subjectId;
      });
    }

    if (id === 'home' && typeof window.dashboardRender === 'function') window.dashboardRender();
    if (id === 'teacherPlatforms' && typeof window.teacherPlatformsRender === 'function') window.teacherPlatformsRender();
    if (id === 'examCenter' && typeof window.examCenterRender === 'function') window.examCenterRender();
    if (id === 'selfTest' && typeof window.selfTestRender === 'function') window.selfTestRender();
    if (id === 'performanceCenter' && typeof window.performanceCenterRender === 'function') window.performanceCenterRender();
    if (id === 'sched' && typeof window.smartStudyPlanRender === 'function') window.smartStudyPlanRender();
    if (id === 'reviewCenter' && typeof window.smartReviewRender === 'function') window.smartReviewRender();
    if (id === 'studyPlanner' && typeof window.smartPlannerRender === 'function') window.smartPlannerRender();
    if (id === 'pastExamArchive' && typeof window.pastExamArchiveRender === 'function') window.pastExamArchiveRender();
    if (id === 'library' && typeof window.ministryLibraryRender === 'function') window.ministryLibraryRender();

    if (subjectId && ['arabic2027','chemistry2027','physics2027','math2027','biology2027'].includes(subjectId) && typeof window.subjectCourseRender === 'function') {
      window.subjectCourseRender(subjectId);
    }
    if (subjectId === 'english2027' && typeof window.ecRender === 'function') {
      window.ecRender();
    }
    if (id === 'englishPath' && typeof window.englishPathRender === 'function') window.englishPathRender();

    const main = $('.main-content');
    if (main && window.matchMedia('(max-width: 900px)').matches) {
      main.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  window.activateTab = activateTab;
  document.querySelectorAll('.tabs button').forEach(button => {
    button.onclick = () => activateTab(button.dataset.tab);
  });
  document.addEventListener('click', event => {
    const target = event.target instanceof Element
      ? event.target.closest('[data-go-tab]')
      : null;
    if (target) {
      event.preventDefault();
      activateTab(target.dataset.goTab);
    }
  });
})();
