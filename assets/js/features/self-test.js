/* Ahmed Study Platform — untimed self-test practice */
(function (global) {
  'use strict';

  function init({state, save, escapeHtml}) {
    const root = document.getElementById('selfTestRoot');
    if (!root) return;
    const esc = typeof escapeHtml === 'function'
      ? escapeHtml
      : value => String(value).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
    const SUBJECTS = [
      {id:'all', name:'كل المواد'},
      {id:'arabic2027', name:'اللغة العربية'},
      {id:'chemistry2027', name:'الكيمياء'},
      {id:'physics2027', name:'الفيزياء'},
      {id:'math2027', name:'الرياضيات'},
      {id:'biology2027', name:'الأحياء'},
      {id:'englishPath', name:'الإنجليزية — المسار التعليمي'}
    ];
    state.selfTestHistory = Array.isArray(state.selfTestHistory) ? state.selfTestHistory : [];
    let active = null;

    const shuffle = items => {
      const copy = items.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    function bankFor(subjectId) {
      if (subjectId === 'englishPath') return global.StudyEnglishPath?.getExamQuestions?.() || [];
      if (subjectId === 'all') {
        return SUBJECTS.filter(item => item.id !== 'all').flatMap(item => bankFor(item.id));
      }
      return global.StudySubjectCourses?.getExamQuestions?.(subjectId) || [];
    }

    function historyMarkup() {
      const items = state.selfTestHistory.slice(0, 5);
      if (!items.length) return '<p class="hint">لم تسجل محاولات بعد. ابدأ أول تدريب لك لتظهر نتيجتك هنا.</p>';
      return '<div class="self-test-history-list">' + items.map(item =>
        '<div class="self-test-history-item"><div><b>' + esc(item.subject) + '</b><small>' +
        esc(item.date) + ' · ' + item.correct + ' من ' + item.total + ' صحيحة</small></div><strong>' +
        item.percent + '%</strong></div>'
      ).join('') + '</div>';
    }

    function renderSetup() {
      active = null;
      const choices = SUBJECTS.map(item =>
        '<option value="' + item.id + '">' + esc(item.name) + '</option>'
      ).join('');
      root.innerHTML =
        '<div class="self-test-hero"><span class="welcome-kicker">PRACTICE AT YOUR PACE</span>' +
          '<h2>اختبر نفسك</h2><p>تدريب من أسئلة الدروس الموجودة بالمنصة، بدون مؤقت. أجب عن كل سؤال، شاهد التصحيح، وتابع نتيجتك.</p>' +
          '<div class="self-test-points"><span>بدون ضغط وقت</span><span>تصحيح فوري</span><span>حفظ المحاولات</span></div></div>' +
        '<div class="panel self-test-setup"><h3>ابدأ تدريبًا جديدًا</h3>' +
          '<div class="self-test-setup-grid"><div><label for="selfTestSubject">اختر المادة</label><select id="selfTestSubject">' + choices + '</select></div>' +
          '<div><label for="selfTestCount">عدد الأسئلة</label><select id="selfTestCount">' +
            '<option value="5">5 أسئلة</option><option value="10" selected>10 أسئلة</option>' +
            '<option value="15">15 سؤالًا</option><option value="20">20 سؤالًا</option></select></div></div>' +
          '<p id="selfTestBankInfo" class="hint" aria-live="polite"></p>' +
          '<button type="button" class="p" id="selfTestStart">ابدأ التدريب</button></div>' +
        '<section class="panel self-test-history"><div class="row"><h3>آخر محاولاتك</h3><span class="hint">آخر 5 محاولات</span></div>' +
          '<div id="selfTestHistory">' + historyMarkup() + '</div></section>';

      const subject = root.querySelector('#selfTestSubject');
      const count = root.querySelector('#selfTestCount');
      const info = root.querySelector('#selfTestBankInfo');
      const start = root.querySelector('#selfTestStart');

      function updateBankInfo() {
        const bank = bankFor(subject.value);
        info.textContent = bank.length
          ? 'متاح ' + bank.length + ' سؤالًا في بنك هذه المادة. سيختار التدريب أسئلة متنوعة عشوائيًا.'
          : 'لا توجد أسئلة متاحة لهذه المادة حاليًا.';
        start.disabled = bank.length === 0;
      }
      subject.addEventListener('change', updateBankInfo);
      count.addEventListener('change', updateBankInfo);
      start.addEventListener('click', startTest);
      updateBankInfo();
    }

    function startTest() {
      const subjectId = root.querySelector('#selfTestSubject').value;
      const bank = bankFor(subjectId);
      const requested = Number(root.querySelector('#selfTestCount').value);
      if (!bank.length) return;
      const questions = shuffle(bank).slice(0, Math.min(requested, bank.length));
      const subject = SUBJECTS.find(item => item.id === subjectId)?.name || 'كل المواد';
      active = {
        subjectId,
        subject,
        questions,
        index: 0,
        answers: [],
        correct: 0,
        checked: false
      };
      renderQuestion();
    }

    function renderQuestion() {
      const a = active;
      const q = a.questions[a.index];
      root.innerHTML =
        '<div class="self-test-live-head"><div><span class="welcome-kicker">SELF TEST</span><h2>' + esc(a.subject) +
          '</h2><p class="hint">السؤال ' + (a.index + 1) + ' من ' + a.questions.length + '</p></div>' +
          '<strong class="self-test-progress">' + Math.round(a.index / a.questions.length * 100) + '%</strong></div>' +
        '<div class="self-test-track"><span style="width:' + Math.round((a.index + 1) / a.questions.length * 100) + '%"></span></div>' +
        '<article class="panel self-test-question" data-self-test-question>' +
          '<div class="self-test-meta"><span>' + esc(q.unit || q.subject || a.subject) + '</span><span>' + esc(q.lesson || '') + '</span></div>' +
          '<h3>' + esc(q.question) + '</h3>' +
          '<div class="self-test-options">' + q.options.map((option, i) =>
            '<label><input type="radio" name="selfTestAnswer" value="' + i + '"><span>' + esc(option) + '</span></label>'
          ).join('') + '</div>' +
          '<button type="button" class="p" id="selfTestCheck" data-self-test-check disabled>تحقق من إجابتي</button>' +
          '<div class="self-test-feedback" data-self-test-feedback hidden aria-live="polite"></div>' +
          '<div class="self-test-next-wrap"><button type="button" class="p" id="selfTestNext" data-self-test-next hidden>' +
            (a.index === a.questions.length - 1 ? 'إنهاء التدريب وعرض النتيجة' : 'السؤال التالي') + '</button></div>' +
        '</article>' +
        '<p class="hint self-test-no-timer">لا يوجد مؤقت؛ خذ وقتك في التفكير قبل اختيار الإجابة.</p>';

      const radios = [...root.querySelectorAll('input[name="selfTestAnswer"]')];
      const check = root.querySelector('#selfTestCheck');
      const next = root.querySelector('#selfTestNext');
      const feedback = root.querySelector('[data-self-test-feedback]');
      radios.forEach(radio => radio.addEventListener('change', () => { check.disabled = false; }));
      check.addEventListener('click', () => {
        const selected = radios.find(radio => radio.checked);
        if (!selected || a.checked) return;
        const selectedIndex = Number(selected.value);
        const isCorrect = selectedIndex === Number(q.answer);
        if (isCorrect) a.correct++;
        a.answers[a.index] = {selected:selectedIndex, correct:isCorrect};
        a.checked = true;
        radios.forEach(radio => { radio.disabled = true; });
        check.disabled = true;
        check.hidden = true;
        feedback.hidden = false;
        feedback.classList.toggle('is-correct', isCorrect);
        feedback.classList.toggle('is-wrong', !isCorrect);
        feedback.innerHTML =
          '<b>' + (isCorrect ? 'إجابة صحيحة!' : 'الإجابة غير صحيحة') + '</b>' +
          (!isCorrect ? '<p>الإجابة الصحيحة: <strong>' + esc(q.options[q.answer]) + '</strong></p>' : '') +
          (q.explanation ? '<p>' + esc(q.explanation) + '</p>' : '');
        next.hidden = false;
      });
      next.addEventListener('click', () => {
        if (!a.checked) return;
        if (a.index === a.questions.length - 1) finishTest();
        else {
          a.index++;
          a.checked = false;
          renderQuestion();
        }
      });
    }

    function finishTest() {
      const a = active;
      const percent = Math.round(a.correct / a.questions.length * 100);
      const record = {
        id: Date.now().toString(36),
        subject: a.subject,
        subjectId: a.subjectId,
        total: a.questions.length,
        correct: a.correct,
        percent,
        date: new Date().toLocaleString('ar-EG')
      };
      state.selfTestHistory.unshift(record);
      state.selfTestHistory = state.selfTestHistory.slice(0, 30);
      save();

      root.innerHTML =
        '<div class="self-test-result"><span class="welcome-kicker">YOUR RESULT</span><h2>' +
          (percent >= 85 ? 'ممتاز! استمر 👏' : percent >= 70 ? 'أحسنت، واصل التدريب' : 'انتهى التدريب — راجع الإجابات') +
          '</h2><div class="self-test-score">' + percent + '<small>%</small></div>' +
          '<p>إجابات صحيحة: <b>' + a.correct + ' من ' + a.questions.length + '</b></p>' +
          '<button type="button" class="p" id="selfTestAgain">ابدأ تدريبًا جديدًا</button></div>' +
        '<section class="self-test-review"><h3>مراجعة إجاباتك</h3>' +
          a.questions.map((q, i) => {
            const answer = a.answers[i];
            return '<article class="self-test-review-card ' + (answer.correct ? 'is-correct' : 'is-wrong') + '">' +
              '<b>السؤال ' + (i + 1) + ': ' + esc(q.question) + '</b>' +
              '<p>إجابتك: ' + esc(q.options[answer.selected]) + '</p>' +
              '<p>الإجابة الصحيحة: <strong>' + esc(q.options[q.answer]) + '</strong></p>' +
              (q.explanation ? '<p class="hint">' + esc(q.explanation) + '</p>' : '') +
              '<small>' + esc(q.subject || a.subject) + ' · ' + esc(q.lesson || '') + '</small>' +
            '</article>';
          }).join('') +
        '</section>';
      root.querySelector('#selfTestAgain').addEventListener('click', renderSetup);
    }

    function render() {
      renderSetup();
    }

    renderSetup();
    return {render};
  }

  global.StudySelfTest = Object.freeze({init});
})(window);
