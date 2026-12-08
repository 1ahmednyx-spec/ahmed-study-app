/* Ahmed Study Platform — six-subject self-test library (20 exams per subject) */
(function (global) {
  'use strict';

  function getQuestionBank(subjectId) {
    const original = subjectId === 'english2027'
      ? (global.StudyEnglishCourse?.getExamQuestions?.() || [])
      : (global.StudySubjectCourses?.getExamQuestions?.(subjectId) || []);
    const expanded = global.StudyAdvancedQuestionBank?.getExamQuestions?.(subjectId) || [];
    return original.concat(expanded).map(question => ({
      ...question,
      difficulty: question.difficulty || 'أساسي',
      questionType: question.questionType || 'سؤال الدرس'
    }));
  }

  function init({state, save, escapeHtml, recordAssessment}) {
    const root = document.getElementById('selfTestRoot');
    if (!root) return;
    const esc = typeof escapeHtml === 'function'
      ? escapeHtml
      : value => String(value).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
    const EXAMS_PER_SUBJECT = 20;
    const QUESTIONS_PER_EXAM = 10;
    const SUBJECTS = [
      {id:'arabic2027', name:'اللغة العربية', icon:'📖'},
      {id:'english2027', name:'اللغة الإنجليزية 2027', icon:'🇬🇧'},
      {id:'chemistry2027', name:'الكيمياء', icon:'🧪'},
      {id:'physics2027', name:'الفيزياء', icon:'⚛️'},
      {id:'biology2027', name:'الأحياء', icon:'🧬'},
      {id:'math2027', name:'الرياضيات', icon:'📐'}
    ];
    state.selfTestHistory = Array.isArray(state.selfTestHistory) ? state.selfTestHistory : [];
    let selectedSubject = null;
    let active = null;

    function bankFor(subjectId) {
      return getQuestionBank(subjectId);
    }

    function seededRandom(seed) {
      let value = seed >>> 0;
      return function () {
        value = (value * 1664525 + 1013904223) >>> 0;
        return value / 4294967296;
      };
    }

    function shuffle(items, random) {
      const result = items.slice();
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    }

    function testQuestions(subjectId, examNumber) {
      const bank = bankFor(subjectId);
      if (!bank.length) return [];
      const subjectNumber = SUBJECTS.findIndex(item => item.id === subjectId) + 1;
      const random = seededRandom(subjectNumber * 100003 + examNumber * 7919);
      const targets = [['أساسي', 3], ['متوسط', 4], ['متقدم', 3]];
      const selected = [];
      targets.forEach(([level, count]) => {
        const group = shuffle(bank.filter(question => question.difficulty === level), random);
        selected.push(...group.slice(0, count));
      });
      if (selected.length < QUESTIONS_PER_EXAM) {
        const remaining = shuffle(bank.filter(question => !selected.includes(question)), random);
        selected.push(...remaining.slice(0, QUESTIONS_PER_EXAM - selected.length));
      }
      return shuffle(selected, random).slice(0, Math.min(QUESTIONS_PER_EXAM, bank.length));
    }

    function attemptsFor(subjectId, examNumber) {
      return state.selfTestHistory.filter(item =>
        item.subjectId === subjectId && item.examNumber === examNumber
      );
    }

    function bestScore(attempts) {
      return attempts.length ? Math.max(...attempts.map(item => Number(item.percent) || 0)) : null;
    }

    function renderSubjects() {
      active = null;
      selectedSubject = null;
      const attempted = state.selfTestHistory.length;
      root.innerHTML =
        '<div class="self-test-hero"><span class="welcome-kicker">PRACTICE · CHECK · IMPROVE</span>' +
          '<h2>اختبر نفسك</h2><p>اختر المادة ثم واحدًا من 20 اختبارًا تدريبيًا. يحتوي كل اختبار على 10 أسئلة اختيار من متعدد موزعة بين المستوى الأساسي والمتوسط والمتقدم، وتظهر النتيجة والتصحيح بعد التسليم.</p><p class="exam-format-note">هذه تدريبات موضوعية للمراجعة، وليست محاكاة كاملة للمواصفة الوزارية التي تتضمن أسئلة مقالية أيضًا.</p>' +
          '<div class="self-test-points"><span>6 مواد</span><span>120 اختبارًا</span><span>تصحيح بعد التسليم</span></div></div>' +
        '<section class="panel custom-bank-panel" id="customQuestionBankPanel">' +
          '<div class="custom-bank-heading"><div><span class="welcome-kicker">CUSTOM PRACTICE</span><h3>تدريب مخصص من بنك الأسئلة</h3><p>اختر المادة والوحدة والدرس ومستوى الصعوبة ونوع السؤال، ثم أنشئ تدريبًا مناسبًا لك.</p></div><strong>تدريب حسب احتياجك</strong></div>' +
          '<div class="custom-bank-fields">' +
            '<label>المادة<select id="customBankSubject">' + SUBJECTS.map(subject => '<option value="' + subject.id + '">' + esc(subject.name) + '</option>').join('') + '</select></label>' +
            '<label>الوحدة<select id="customBankUnit"><option value="">كل الوحدات</option></select></label>' +
            '<label>الدرس<select id="customBankLesson"><option value="">كل الدروس</option></select></label>' +
            '<label>الصعوبة<select id="customBankDifficulty"><option value="">كل المستويات</option><option>أساسي</option><option>متوسط</option><option>متقدم</option></select></label>' +
            '<label>نوع السؤال<select id="customBankType"><option value="">كل الأنواع</option></select></label>' +
            '<label>عدد الأسئلة<select id="customBankCount"><option value="5">5 أسئلة</option><option value="10" selected>10 أسئلة</option><option value="15">15 سؤالًا</option></select></label>' +
          '</div><div class="custom-bank-footer"><span id="customBankAvailability" class="hint" aria-live="polite"></span><button type="button" class="p" id="customBankStart">ابدأ التدريب المخصص</button></div>' +
        '</section>' +\n        '<div class="self-test-summary"><b>إجمالي المحاولات المسجلة</b><strong>' + attempted + '</strong></div>' +
        '<div class="self-test-subject-grid">' + SUBJECTS.map(subject => {
          const bank = bankFor(subject.id);
          const attempts = state.selfTestHistory.filter(item => item.subjectId === subject.id);
          const completed = new Set(attempts.map(item => item.examNumber)).size;
          return '<button type="button" class="self-test-subject-card" data-self-test-subject="' + subject.id + '">' +
            '<span class="self-test-subject-icon">' + subject.icon + '</span>' +
            '<b>' + esc(subject.name) + '</b>' +
            '<span>20 اختبارًا</span>' +
            '<small>' + completed + ' من 20 اختبارات تمت تجربتها · ' + bank.length + ' سؤالًا في البنك</small>' +
          '</button>';
        }).join('') + '</div>' +
        '<section class="panel self-test-history"><div class="row"><h3>آخر النتائج</h3><span class="hint">آخر 10 محاولات</span></div>' +
          '<div id="selfTestRecent">' + historyMarkup() + '</div></section>';
      setupCustomPractice();
      root.querySelectorAll('[data-self-test-subject]').forEach(button => {
        button.addEventListener('click', () => {
          selectedSubject = SUBJECTS.find(item => item.id === button.dataset.selfTestSubject);
          renderExamList();
        });
      });
    }

    function setupCustomPractice() {
      const subjectSelect = root.querySelector('#customBankSubject');
      const unitSelect = root.querySelector('#customBankUnit');
      const lessonSelect = root.querySelector('#customBankLesson');
      const difficultySelect = root.querySelector('#customBankDifficulty');
      const typeSelect = root.querySelector('#customBankType');
      const countSelect = root.querySelector('#customBankCount');
      const availability = root.querySelector('#customBankAvailability');
      const trackSubject = state.track === 'lit' ? 'arabic2027' : state.track === 'sci' ? 'biology2027' : 'math2027';
      subjectSelect.value = trackSubject;

      function matchingQuestions() {
        return bankFor(subjectSelect.value).filter(question =>
          (!unitSelect.value || question.unit === unitSelect.value) &&
          (!lessonSelect.value || question.lesson === lessonSelect.value) &&
          (!difficultySelect.value || question.difficulty === difficultySelect.value) &&
          (!typeSelect.value || question.questionType === typeSelect.value)
        );
      }
      function updateOptions() {
        const bank = bankFor(subjectSelect.value);
        const oldUnit = unitSelect.value;
        const units = [...new Set(bank.map(question => question.unit).filter(Boolean))].sort((a,b) => a.localeCompare(b,'ar'));
        unitSelect.innerHTML = '<option value="">كل الوحدات</option>' + units.map(value => '<option value="' + esc(value) + '">' + esc(value) + '</option>').join('');
        if (units.includes(oldUnit)) unitSelect.value = oldUnit;
        const oldLesson = lessonSelect.value;
        const lessons = [...new Set(bank.filter(question => !unitSelect.value || question.unit === unitSelect.value).map(question => question.lesson).filter(Boolean))].sort((a,b) => a.localeCompare(b,'ar'));
        lessonSelect.innerHTML = '<option value="">كل الدروس</option>' + lessons.map(value => '<option value="' + esc(value) + '">' + esc(value) + '</option>').join('');
        if (lessons.includes(oldLesson)) lessonSelect.value = oldLesson;
        const oldType = typeSelect.value;
        const types = [...new Set(bank.map(question => question.questionType).filter(Boolean))].sort((a,b) => a.localeCompare(b,'ar'));
        typeSelect.innerHTML = '<option value="">كل الأنواع</option>' + types.map(value => '<option value="' + esc(value) + '">' + esc(value) + '</option>').join('');
        if (types.includes(oldType)) typeSelect.value = oldType;
        const count = matchingQuestions().length;
        availability.textContent = 'متاح ' + count + ' سؤالًا وفق اختياراتك.';
        root.querySelector('#customBankStart').disabled = count === 0;
      }
      subjectSelect.addEventListener('change', () => {
        unitSelect.value = '';
        lessonSelect.value = '';
        difficultySelect.value = '';
        typeSelect.value = '';
        updateOptions();
      });
      unitSelect.addEventListener('change', () => { lessonSelect.value = ''; updateOptions(); });
      [lessonSelect, difficultySelect, typeSelect].forEach(select => select.addEventListener('change', updateOptions));
      root.querySelector('#customBankStart').addEventListener('click', () => {
        const available = matchingQuestions();
        if (!available.length) { availability.textContent = 'لا توجد أسئلة مطابقة. غيّر بعض الفلاتر.'; return; }
        const count = Math.min(Number(countSelect.value) || 10, available.length);
        const questions = shuffle(available, Math.random).slice(0, count);
        renderCustomQuestions(subjectSelect.value, questions);
      });
      updateOptions();
    }

    function renderCustomQuestions(subjectId, questions) {
      const subject = SUBJECTS.find(item => item.id === subjectId);
      const answers = {};
      root.innerHTML =
        '<div class="self-test-live-head"><button type="button" class="s" id="customBankBack">← بنك الأسئلة</button><div><span class="welcome-kicker">CUSTOM PRACTICE</span><h2>تدريب مخصص — ' + esc(subject ? subject.name : subjectId) + '</h2><p class="hint">' + questions.length + ' أسئلة مختارة حسب الفلاتر. التصحيح بعد التسليم.</p></div></div>' +
        '<div class="self-test-question-list">' + questions.map((question,index) =>
          '<article class="panel self-test-question" data-custom-question="' + index + '">' +
            '<div class="self-test-meta"><span>السؤال ' + (index + 1) + ' من ' + questions.length + '</span><small>' + esc(question.unit || '') + ' · ' + esc(question.lesson || '') + ' · ' + esc(question.difficulty || 'أساسي') + ' · ' + esc(question.questionType || 'سؤال الدرس') + '</small></div>' +
            '<h3>' + esc(question.question) + '</h3><div class="self-test-options">' + question.options.map((option,optionIndex) =>
              '<label><input type="radio" name="customBankAnswer-' + index + '" value="' + optionIndex + '"><span>' + esc(option) + '</span></label>'
            ).join('') + '</div></article>'
        ).join('') + '</div><div class="self-test-submit-bar"><span id="customBankAnswered">أجبت عن 0 من ' + questions.length + '</span><button type="button" class="p" id="customBankSubmit" disabled>سلّم التدريب واعرض التصحيح</button></div>';
      root.querySelector('#customBankBack').addEventListener('click', renderSubjects);
      root.querySelectorAll('[data-custom-question] input[type="radio"]').forEach(input => input.addEventListener('change', () => {
        const index = Number(input.closest('[data-custom-question]').dataset.customQuestion);
        answers[index] = Number(input.value);
        root.querySelector('#customBankAnswered').textContent = 'أجبت عن ' + Object.keys(answers).length + ' من ' + questions.length;
        root.querySelector('#customBankSubmit').disabled = Object.keys(answers).length !== questions.length;
      }));
      root.querySelector('#customBankSubmit').addEventListener('click', () => finishCustomPractice(subjectId, questions, answers));
    }

    function finishCustomPractice(subjectId, questions, answers) {
      let correct = 0;
      const review = questions.map((question,index) => {
        const selected = answers[index];
        const isCorrect = selected === Number(question.answer);
        if (isCorrect) correct++;
        return {...question, selected, isCorrect};
      });
      const percent = Math.round(correct / questions.length * 100);
      const record = {
        id: Date.now().toString(36),
        subjectId,
        subject: SUBJECTS.find(item => item.id === subjectId)?.name || subjectId,
        total: questions.length,
        correct,
        percent,
        date: new Date().toLocaleString('ar-EG')
      };
      state.customQuestionBankHistory = Array.isArray(state.customQuestionBankHistory) ? state.customQuestionBankHistory : [];
      state.customQuestionBankHistory.unshift(record);
      state.customQuestionBankHistory = state.customQuestionBankHistory.slice(0, 100);
      if (typeof recordAssessment === 'function') {
        recordAssessment({source:'question-bank-custom', subjectId, subject:record.subject, questions:review, assessmentId:record.id});
      }
      save();
      root.innerHTML =
        '<div class="self-test-result"><span class="welcome-kicker">نتيجة التدريب المخصص</span><h2>' + (percent >= 85 ? 'ممتاز! استمر' : percent >= 70 ? 'أحسنت، واصل التدريب' : 'راجع التصحيح وحاول مرة أخرى') + '</h2><div class="self-test-score">' + percent + '<small>%</small></div><p>إجابات صحيحة: <b>' + correct + ' من ' + questions.length + '</b></p><p>تم حفظ الأخطاء في تحليل الأداء عند توفرها.</p><button type="button" class="p" id="customBankReturn">العودة إلى بنك الأسئلة</button></div>' +
        '<section class="self-test-review"><h3>التصحيح والتفسير</h3>' + review.map((question,index) =>
          '<article class="self-test-review-card ' + (question.isCorrect ? 'is-correct' : 'is-wrong') + '"><b>السؤال ' + (index + 1) + ': ' + esc(question.question) + '</b><p>إجابتك: ' + esc(question.options[question.selected]) + '</p><p>الإجابة الصحيحة: <strong>' + esc(question.options[question.answer]) + '</strong></p><p class="hint">' + esc(question.explanation || 'راجع شرح الدرس المرتبط بالسؤال.') + '</p><small>' + esc(question.lesson || '') + '</small></article>'
        ).join('') + '</section>';
      root.querySelector('#customBankReturn').addEventListener('click', renderSubjects);
    }

    function historyMarkup() {
      const items = state.selfTestHistory.slice(0, 10);
      if (!items.length) return '<p class="hint">لم تسجل محاولات بعد. اختر مادة وابدأ أول اختبار.</p>';
      return '<div class="self-test-history-list">' + items.map(item =>
        '<div class="self-test-history-item"><div><b>' + esc(item.subject) + ' — الاختبار ' + item.examNumber + '</b><small>' +
        esc(item.date) + ' · ' + item.correct + ' من ' + item.total + ' صحيحة</small></div><strong>' +
        item.percent + '%</strong></div>'
      ).join('') + '</div>';
    }

    function renderExamList() {
      if (!selectedSubject) return renderSubjects();
      const bank = bankFor(selectedSubject.id);
      const completed = new Set(state.selfTestHistory
        .filter(item => item.subjectId === selectedSubject.id)
        .map(item => item.examNumber)).size;
      root.innerHTML =
        '<div class="self-test-list-head"><button class="s" type="button" id="selfTestBack">← المواد</button>' +
          '<div><span class="welcome-kicker">اختبارات المادة</span><h2>' + selectedSubject.icon + ' ' + esc(selectedSubject.name) + '</h2>' +
          '<p class="hint">اختر رقم الاختبار. المحاولات السابقة محفوظة ويمكنك إعادة أي اختبار.</p></div>' +
          '<b>' + completed + ' / 20</b></div>' +
        '<div class="self-test-exam-grid">' + Array.from({length:EXAMS_PER_SUBJECT}, (_,i) => {
          const number = i + 1;
          const attempts = attemptsFor(selectedSubject.id, number);
          const best = bestScore(attempts);
          return '<button type="button" class="self-test-exam-card" data-self-test-exam="' + number + '"' + (bank.length ? '' : ' disabled') + '>' +
            '<span>اختبار ' + number + '</span>' +
            '<b>' + (best === null ? 'لم يُجرّب' : 'أفضل نتيجة ' + best + '%') + '</b>' +
            '<small>' + (attempts.length ? attempts.length + ' محاولة' : 'ابدأ الاختبار') + '</small>' +
          '</button>';
        }).join('') + '</div>' +
        '<p class="hint">بنك هذه المادة يحتوي على ' + bank.length + ' سؤالًا؛ وعدد الأسئلة في الاختبار الواحد ' +
          Math.min(QUESTIONS_PER_EXAM, bank.length) + '.</p>';
      root.querySelector('#selfTestBack').addEventListener('click', renderSubjects);
      root.querySelectorAll('[data-self-test-exam]').forEach(button => {
        button.addEventListener('click', () => startTest(Number(button.dataset.selfTestExam)));
      });
    }

    function startTest(examNumber) {
      const questions = testQuestions(selectedSubject.id, examNumber);
      if (!questions.length) return;
      active = {
        subject: selectedSubject.name,
        subjectId: selectedSubject.id,
        examNumber,
        questions,
        answers: {}
      };
      renderQuestions();
    }

    function renderQuestions() {
      const a = active;
      root.innerHTML =
        '<div class="self-test-live-head"><button type="button" class="s" id="selfTestExit">قائمة الاختبارات</button>' +
          '<div><span class="welcome-kicker">اختبر نفسك</span><h2>' + esc(a.subject) + ' — الاختبار ' + a.examNumber + '</h2>' +
          '<p class="hint">' + a.questions.length + ' أسئلة · لا يوجد مؤقت · النتيجة بعد التسليم</p></div></div>' +
        '<div class="self-test-question-list">' + a.questions.map((q,i) =>
          '<article class="panel self-test-question" data-self-test-question="' + i + '" data-difficulty="' + esc(q.difficulty || 'أساسي') + '">' +
            '<div class="self-test-meta"><span>السؤال ' + (i+1) + ' من ' + a.questions.length + '</span>' +
              '<small>' + esc(q.subject || a.subject) + ' · ' + esc(q.lesson || '') + ' · ' + esc(q.difficulty || 'أساسي') + ' · ' + esc(q.questionType || 'سؤال الدرس') + '</small></div>' +
            '<h3>' + esc(q.question) + '</h3>' +
            '<div class="self-test-options">' + q.options.map((option,j) =>
              '<label><input type="radio" name="selfTestAnswer-' + i + '" value="' + j + '"><span>' + esc(option) + '</span></label>'
            ).join('') + '</div></article>'
        ).join('') + '</div>' +
        '<div class="self-test-submit-bar"><span id="selfTestAnswered">أجبت عن 0 من ' + a.questions.length + '</span>' +
          '<button type="button" class="p" id="selfTestSubmit" disabled>سلّم الاختبار واعرض النتيجة</button></div>';
      root.querySelector('#selfTestExit').addEventListener('click', renderExamList);
      root.querySelectorAll('.self-test-question input[type="radio"]').forEach(input => {
        input.addEventListener('change', () => {
          const index = Number(input.closest('[data-self-test-question]').dataset.selfTestQuestion);
          a.answers[index] = Number(input.value);
          root.querySelector('#selfTestAnswered').textContent =
            'أجبت عن ' + Object.keys(a.answers).length + ' من ' + a.questions.length;
          root.querySelector('#selfTestSubmit').disabled = Object.keys(a.answers).length !== a.questions.length;
        });
      });
      root.querySelector('#selfTestSubmit').addEventListener('click', finishTest);
    }

    function finishTest() {
      const a = active;
      if (!a || Object.keys(a.answers).length !== a.questions.length) return;
      let correct = 0;
      const review = a.questions.map((q,i) => {
        const selected = a.answers[i];
        const isCorrect = selected === Number(q.answer);
        if (isCorrect) correct++;
        return {...q, selected, isCorrect};
      });
      const percent = Math.round(correct / a.questions.length * 100);
      const record = {
        id: Date.now().toString(36),
        subject: a.subject,
        subjectId: a.subjectId,
        examNumber: a.examNumber,
        total: a.questions.length,
        correct,
        percent,
        date: new Date().toLocaleString('ar-EG')
      };
      state.selfTestHistory.unshift(record);
      state.selfTestHistory = state.selfTestHistory.slice(0, 200);
      if (typeof recordAssessment === 'function') {
        recordAssessment({source:'self-test', subjectId:a.subjectId, subject:a.subject, questions:review, assessmentId:record.id});
      }
      save();
      const levelSummary = ['أساسي', 'متوسط', 'متقدم'].map(level => {
        const items = review.filter(question => question.difficulty === level);
        const right = items.filter(question => question.isCorrect).length;
        return '<span><b>' + level + '</b> ' + right + ' / ' + items.length + '</span>';
      }).join('');
      root.innerHTML =
        '<div class="self-test-result"><span class="welcome-kicker">نتيجة الاختبار</span>' +
          '<h2>' + (percent >= 85 ? 'ممتاز! استمر 👏' : percent >= 70 ? 'أحسنت، واصل التدريب' : 'انتهى الاختبار — راجع أخطاءك') + '</h2>' +
          '<div class="self-test-score">' + percent + '<small>%</small></div>' +
          '<p>إجابات صحيحة: <b>' + correct + ' من ' + a.questions.length + '</b></p>' +
          '<p>' + esc(a.subject) + ' — الاختبار ' + a.examNumber + '</p>' +
          '<div class="self-test-level-results">' + levelSummary + '</div>' +
          '<div class="self-test-result-actions"><button type="button" class="p" id="selfTestAgain">إعادة الاختبار</button>' +
          '<button type="button" class="s" id="selfTestToList">قائمة اختبارات المادة</button>' +
          '<button type="button" class="s" data-go-tab="performanceCenter">تحليل الأداء ونقاط الضعف</button></div></div>' +
        '<section class="self-test-review"><h3>تصحيح الإجابات</h3>' +
          review.map((q,i) =>
            '<article class="self-test-review-card ' + (q.isCorrect ? 'is-correct' : 'is-wrong') + '">' +
              '<b>السؤال ' + (i+1) + ': ' + esc(q.question) + '</b>' +
              '<p>إجابتك: ' + esc(q.options[q.selected]) + '</p>' +
              '<p>الإجابة الصحيحة: <strong>' + esc(q.options[q.answer]) + '</strong></p>' +
              (q.explanation ? '<p class="hint">' + esc(q.explanation) + '</p>' : '') +
              '<small>' + esc(q.subject || a.subject) + ' · ' + esc(q.lesson || '') + '</small>' +
            '</article>'
          ).join('') + '</section>';
      root.querySelector('#selfTestAgain').addEventListener('click', () => startTest(a.examNumber));
      root.querySelector('#selfTestToList').addEventListener('click', renderExamList);
    }

    function render() {
      renderSubjects();
    }

    renderSubjects();
    return {render:renderSubjects};
  }

  global.StudySelfTest = Object.freeze({init, getQuestionBank});
})(window);
