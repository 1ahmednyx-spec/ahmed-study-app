/* Interactive quiz engine for the six Ahmed Study Platform encyclopedias. */
(function () {
  'use strict';

  const SUBJECTS = [
    ['arabicIdeas2027', 'اللغة العربية'],
    ['englishIdeas2027', 'اللغة الإنجليزية'],
    ['mathIdeas2027', 'الرياضيات'],
    ['physicsIdeas2027', 'الفيزياء'],
    ['chemistryIdeas2027', 'الكيمياء'],
    ['biologyIdeas2027', 'الأحياء']
  ];
  const STORAGE_KEY = 'ahmedStudyEncyclopediaQuiz:v1';
  const LETTER_INDEX = { 'أ': 0, 'ا': 0, 'ب': 1, 'ج': 2, 'د': 3 };
  const LETTERS = ['أ', 'ب', 'ج', 'د'];

  function readHistory() {
    try {
      const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
      return value && typeof value === 'object' ? value : {};
    } catch (_) {
      return {};
    }
  }

  function saveAttempt(subjectId, percent, correct, total) {
    const history = readHistory();
    const previous = history[subjectId] || { attempts: 0, best: 0 };
    history[subjectId] = {
      attempts: Number(previous.attempts || 0) + 1,
      best: Math.max(Number(previous.best || 0), percent),
      last: percent,
      lastCorrect: correct,
      lastTotal: total,
      lastDate: new Date().toISOString()
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (_) {
      return history[subjectId];
    }
    return history[subjectId];
  }

  function makeElement(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function extractQuestions(bankBody) {
    const nodes = Array.from(bankBody.children).filter(function (node) {
      return node.matches('details.course-unit');
    });
    return nodes.map(function (node) {
      const summary = node.querySelector(':scope > summary');
      const optionsList = node.querySelector(':scope > .course-unit-body > ol');
      const feedback = node.querySelector('.course-feedback');
      if (!summary || !optionsList || !feedback) return null;

      const answerLabel = feedback.querySelector('b');
      const answerText = answerLabel ? answerLabel.textContent : '';
      const answerMatch = answerText.match(/الإجابة الصحيحة\s*:\s*([أبجد])/);
      const answerIndex = answerMatch ? LETTER_INDEX[answerMatch[1]] : undefined;
      const options = Array.from(optionsList.children).map(function (item) {
        return item.textContent.replace(/^[A-D]\.\s*/i, '').trim();
      });
      const explanationNode = feedback.querySelector('p');
      if (options.length !== 4 || !Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex > 3) return null;

      return {
        prompt: summary.textContent.replace(/^السؤال\s+\d+\s*:\s*/, '').trim(),
        options: options,
        answer: answerIndex,
        explanation: explanationNode ? explanationNode.textContent.trim() : 'راجع القاعدة المرتبطة بالسؤال.'
      };
    }).filter(Boolean);
  }

  function updateProgress(progressText, progressFill, answers, total, submitButton) {
    const answered = Object.keys(answers).length;
    progressText.textContent = 'أجبت عن ' + answered + ' من ' + total + ' أسئلة';
    progressFill.style.width = (total ? answered / total * 100 : 0) + '%';
    submitButton.disabled = answered !== total;
  }

  function renderQuiz(subjectId, subjectName, mount, bankBody, questions) {
    const root = makeElement('section', 'encyclopedia-quiz');
    root.setAttribute('aria-label', 'اختبار ' + subjectName);
    const heading = makeElement('div', 'encyclopedia-quiz-heading');
    heading.appendChild(makeElement('h3', '', 'اختبر فهمك — ' + subjectName));
    heading.appendChild(makeElement('p', '', 'اختر إجابة واحدة لكل سؤال. بعد تسليم الاختبار ستظهر درجتك وتصحيح كل إجابة.'));
    root.appendChild(heading);

    const historyNode = makeElement('p', 'encyclopedia-quiz-history');
    const old = readHistory()[subjectId];
    if (old && Number(old.attempts) > 0) {
      historyNode.textContent = 'محاولاتك على هذا الجهاز: ' + old.attempts +
        ' · أفضل نتيجة: ' + old.best + '% · آخر نتيجة: ' + old.last + '%';
    } else {
      historyNode.textContent = 'يمكنك إعادة الاختبار أكثر من مرة. تُحفظ أفضل نتيجة على هذا الجهاز فقط.';
    }
    root.appendChild(historyNode);

    const form = makeElement('form', 'encyclopedia-quiz-form');
    form.noValidate = true;
    const progress = makeElement('div', 'encyclopedia-quiz-progress');
    const progressText = makeElement('span', '', 'أجبت عن 0 من ' + questions.length + ' أسئلة');
    const progressTrack = makeElement('div', 'encyclopedia-quiz-progress-track');
    const progressFill = makeElement('span', '');
    progressTrack.appendChild(progressFill);
    progress.appendChild(progressText);
    progress.appendChild(progressTrack);
    form.appendChild(progress);

    const answerState = {};
    const questionCards = [];

    questions.forEach(function (question, index) {
      const card = makeElement('fieldset', 'encyclopedia-quiz-question');
      const legend = makeElement('legend', '', (index + 1) + '. ' + question.prompt);
      card.appendChild(legend);
      const optionNodes = [];

      question.options.forEach(function (option, optionIndex) {
        const optionLabel = makeElement('label', 'encyclopedia-quiz-option');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'question-' + index;
        input.value = String(optionIndex);
        input.autocomplete = 'off';
        const optionText = makeElement('span', '', LETTERS[optionIndex] + '. ' + option);
        optionLabel.appendChild(input);
        optionLabel.appendChild(optionText);
        card.appendChild(optionLabel);
        optionNodes.push({ input: input, label: optionLabel });
        input.addEventListener('change', function () {
          answerState[index] = optionIndex;
          updateProgress(progressText, progressFill, answerState, questions.length, submitButton);
        });
      });

      const feedback = makeElement('div', 'encyclopedia-quiz-feedback');
      feedback.hidden = true;
      card.appendChild(feedback);
      form.appendChild(card);
      questionCards.push({ card: card, options: optionNodes, feedback: feedback });
    });

    const submitBar = makeElement('div', 'encyclopedia-quiz-submit-bar');
    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.className = 'p';
    submitButton.disabled = true;
    submitButton.textContent = 'سلّم الاختبار واعرض التقرير';
    const retryButton = document.createElement('button');
    retryButton.type = 'button';
    retryButton.className = 'encyclopedia-quiz-retry';
    retryButton.textContent = 'إعادة الاختبار';
    retryButton.hidden = true;
    submitBar.appendChild(submitButton);
    submitBar.appendChild(retryButton);
    form.appendChild(submitBar);

    const notice = makeElement('p', 'encyclopedia-quiz-notice');
    notice.setAttribute('role', 'status');
    notice.setAttribute('aria-live', 'polite');
    form.appendChild(notice);
    const result = makeElement('div', 'encyclopedia-quiz-result');
    result.hidden = true;
    result.setAttribute('aria-live', 'polite');
    form.appendChild(result);

    function resetQuiz() {
      Object.keys(answerState).forEach(function (key) { delete answerState[key]; });
      questionCards.forEach(function (item) {
        item.options.forEach(function (option) {
          option.input.checked = false;
          option.input.disabled = false;
          option.label.classList.remove('is-correct', 'is-wrong');
        });
        item.feedback.hidden = true;
        item.feedback.textContent = '';
        item.card.classList.remove('is-correct', 'is-wrong');
      });
      result.hidden = true;
      result.textContent = '';
      notice.textContent = '';
      progressFill.style.width = '0%';
      progressText.textContent = 'أجبت عن 0 من ' + questions.length + ' أسئلة';
      submitButton.disabled = true;
      submitButton.hidden = false;
      retryButton.hidden = true;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (Object.keys(answerState).length !== questions.length) {
        notice.textContent = 'أكمل الإجابة عن كل الأسئلة أولًا.';
        const firstUnanswered = questionCards.find(function (_, index) {
          return !Object.prototype.hasOwnProperty.call(answerState, index);
        });
        if (firstUnanswered) firstUnanswered.card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      let correct = 0;
      const wrongNumbers = [];
      questions.forEach(function (question, index) {
        const selected = answerState[index];
        const isCorrect = selected === question.answer;
        if (isCorrect) correct++;
        else wrongNumbers.push(index + 1);

        const item = questionCards[index];
        item.card.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
        item.options.forEach(function (option, optionIndex) {
          option.input.disabled = true;
          if (optionIndex === question.answer) option.label.classList.add('is-correct');
          if (optionIndex === selected && !isCorrect) option.label.classList.add('is-wrong');
        });

        const verdict = makeElement('b', isCorrect ? 'is-correct-text' : 'is-wrong-text',
          isCorrect ? 'إجابة صحيحة' : 'إجابة غير صحيحة');
        const correctLine = makeElement('p', '', 'الإجابة الصحيحة: ' +
          LETTERS[question.answer] + '. ' + question.options[question.answer]);
        const why = makeElement('p', '', question.explanation);
        item.feedback.appendChild(verdict);
        item.feedback.appendChild(correctLine);
        item.feedback.appendChild(why);
        item.feedback.hidden = false;
      });

      const percent = Math.round(correct / questions.length * 100);
      const saved = saveAttempt(subjectId, percent, correct, questions.length);
      result.hidden = false;
      result.appendChild(makeElement('h3', '', percent >= 85 ? 'ممتاز! أداء قوي 👏' : percent >= 70 ? 'أحسنت، واصل التدريب' : 'راجع الأخطاء وحاول مرة أخرى'));
      result.appendChild(makeElement('p', 'encyclopedia-quiz-score', 'درجتك: ' + correct + ' من ' + questions.length + ' — ' + percent + '%'));
      result.appendChild(makeElement('p', '', 'أفضل نتيجة: ' + saved.best + '% · عدد المحاولات: ' + saved.attempts));
      if (wrongNumbers.length) {
        result.appendChild(makeElement('p', '', 'الأسئلة التي تحتاج مراجعة: ' + wrongNumbers.join('، ')));
      } else {
        result.appendChild(makeElement('p', '', 'أجبت عن جميع الأسئلة إجابة صحيحة. ممتاز!'));
      }
      notice.textContent = 'تم تصحيح الاختبار وإظهار التفسيرات أسفل الأسئلة.';
      historyNode.textContent = 'محاولاتك على هذا الجهاز: ' + saved.attempts +
        ' · أفضل نتيجة: ' + saved.best + '% · آخر نتيجة: ' + saved.last + '%';
      submitButton.hidden = true;
      retryButton.hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    retryButton.addEventListener('click', resetQuiz);
    mount.appendChild(root);
  }

  function startQuiz(subjectId, subjectName) {
    const section = document.getElementById(subjectId);
    const launcher = section && section.querySelector('[data-quiz-launcher="' + subjectId + '"]');
    const mount = launcher && launcher.querySelector('[data-quiz-mount="' + subjectId + '"]');
    const status = launcher && launcher.querySelector('[data-quiz-status="' + subjectId + '"]');
    const button = launcher && launcher.querySelector('[data-start-encyclopedia-quiz="' + subjectId + '"]');
    if (!section || !launcher || !mount || !button) return;

    if (mount.dataset.ready === 'true') {
      mount.hidden = !mount.hidden;
      button.textContent = mount.hidden ? 'ابدأ الاختبار الآن' : 'إخفاء الاختبار';
      if (!mount.hidden) mount.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const bank = Array.from(section.querySelectorAll('details.course-unit')).find(function (node) {
      const summary = node.querySelector(':scope > summary');
      return summary && summary.textContent.indexOf('بنك تدريبات تفاعلي') !== -1;
    });
    const bankBody = bank && bank.querySelector(':scope > .course-unit-body');
    if (!bank || !bankBody) {
      if (status) status.textContent = 'لم يتم العثور على أسئلة هذه المادة. حدّث الصفحة وحاول مرة أخرى.';
      return;
    }

    const questions = extractQuestions(bankBody);
    if (questions.length !== 10) {
      if (status) status.textContent = 'تعذر تجهيز الأسئلة (' + questions.length + ' من 10). يرجى تحديث الصفحة.';
      return;
    }

    renderQuiz(subjectId, subjectName, mount, bankBody, questions);
    mount.hidden = false;
    mount.dataset.ready = 'true';
    bank.hidden = true;
    button.textContent = 'إخفاء الاختبار';
    if (status) status.textContent = 'تم تجهيز الاختبار. اختر إجابتك عن كل سؤال ثم سلّم الإجابات.';
    mount.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.addEventListener('click', function (event) {
    const button = event.target instanceof Element
      ? event.target.closest('[data-start-encyclopedia-quiz]')
      : null;
    if (!button) return;
    event.preventDefault();
    const subjectId = button.getAttribute('data-start-encyclopedia-quiz');
    const subjectName = SUBJECTS.find(function (item) { return item[0] === subjectId; });
    if (subjectName) startQuiz(subjectId, subjectName[1]);
  });
})();