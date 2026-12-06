/* Ahmed Study Platform — Study From Zero
 * First reviewed prototype: Physics / Electric current and Ohm's law.
 * Content is original learning support and remains marked for academic review.
 */
(function (global) {
  'use strict';

  const LESSON_ID = 'physics-current-ohm';
  const SECTION_KEYS = ['foundation', 'quantities', 'ohms-law', 'worked-examples', 'final-summary'];

  const practiceQuestions = [
    {
      q: 'مرت شحنة مقدارها 18 C خلال 6 s. ما شدة التيار؟',
      options: ['2 A', '3 A', '6 A', '108 A'],
      answer: 1,
      why: 'نستخدم I = Q ÷ t، إذن I = 18 ÷ 6 = 3 A.'
    },
    {
      q: 'مقاومة مقدارها 4 Ω يمر بها تيار 2 A. ما فرق الجهد؟',
      options: ['2 V', '4 V', '6 V', '8 V'],
      answer: 3,
      why: 'من قانون أوم V = I × R = 2 × 4 = 8 V.'
    },
    {
      q: 'أي تحويل صحيح؟',
      options: ['250 mC = 250 C', '250 mC = 2.5 C', '250 mC = 0.25 C', '250 mC = 0.025 C'],
      answer: 2,
      why: 'البادئة milli تعني جزءًا من ألف؛ لذلك 250 mC = 250 ÷ 1000 = 0.25 C.'
    }
  ];

  const examQuestions = [
    {
      q: 'عبرت شحنة 30 C مقطع موصل خلال 5 s. شدة التيار تساوي:',
      options: ['5 A', '6 A', '25 A', '150 A'],
      answer: 1,
      why: 'I = Q/t = 30/5 = 6 A.'
    },
    {
      q: 'مقاومة أومية 8 Ω وصل طرفاها بفرق جهد 24 V. شدة التيار:',
      options: ['2 A', '3 A', '8 A', '192 A'],
      answer: 1,
      why: 'I = V/R = 24/8 = 3 A.'
    },
    {
      q: 'مر تيار خلال شحنة 0.6 C في زمن 200 ms. شدة التيار:',
      options: ['0.3 A', '1.2 A', '3 A', '12 A'],
      answer: 2,
      why: 'نحوّل الزمن: 200 ms = 0.2 s. ثم I = 0.6/0.2 = 3 A.'
    },
    {
      q: 'يمر تيار شدته 2 A في مقاومة 5 Ω. فرق الجهد بين طرفيها:',
      options: ['2.5 V', '7 V', '10 V', '20 V'],
      answer: 2,
      why: 'V = IR = 2 × 5 = 10 V.'
    },
    {
      q: 'يُطبّق قانون أوم على موصل أومي عندما:',
      options: [
        'تتغير درجة حرارته باستمرار',
        'تظل درجة الحرارة والظروف الفيزيائية ثابتة',
        'لا يمر به تيار',
        'تتغير مادته أثناء القياس'
      ],
      answer: 1,
      why: 'العلاقة V = IR تكون خطية عندما تثبت درجة الحرارة والظروف الفيزيائية للموصل الأومي.'
    }
  ];

  let state = null;
  let saveState = function () {};
  let getAI = function () { return null; };
  let getErrorMessage = function () { return 'تعذر إنشاء الشرح حاليًا. حاول مرة أخرى.'; };

  const esc = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char];
    });
  };

  function getProgress() {
    if (!state.studyFromZeroProgress || typeof state.studyFromZeroProgress !== 'object' || Array.isArray(state.studyFromZeroProgress)) {
      state.studyFromZeroProgress = {};
    }
    if (!state.studyFromZeroProgress[LESSON_ID] || typeof state.studyFromZeroProgress[LESSON_ID] !== 'object') {
      state.studyFromZeroProgress[LESSON_ID] = { sections: {}, latestExam: null, examAttempts: [] };
    }
    const progress = state.studyFromZeroProgress[LESSON_ID];
    if (!progress.sections || typeof progress.sections !== 'object' || Array.isArray(progress.sections)) progress.sections = {};
    if (!Array.isArray(progress.examAttempts)) progress.examAttempts = [];
    return progress;
  }

  function renderQuestion(question, index, mode) {
    const name = mode + '-' + index;
    return '<div class="sfz-question" data-sfz-question="' + mode + '-' + index + '">' +
      '<p><b>' + (index + 1) + '. ' + esc(question.q) + '</b></p>' +
      '<div class="sfz-options">' + question.options.map(function (option, optionIndex) {
        return '<label><input type="radio" name="' + name + '" value="' + optionIndex + '"><span>' + esc(option) + '</span></label>';
      }).join('') + '</div>' +
      (mode === 'sfz-practice' ? '<button type="button" class="s" data-sfz-practice-check="' + index + '">تحقق من إجابتي</button><p class="sfz-feedback" data-sfz-practice-feedback="' + index + '" aria-live="polite"></p>' : '') +
      '</div>';
  }

  function renderExamReview(attempt) {
    if (!attempt || !Array.isArray(attempt.answers)) return '';
    return '<div class="sfz-exam-review"><h4>مراجعة إجاباتك</h4>' + examQuestions.map(function (question, index) {
      const answer = attempt.answers[index];
      const correct = answer === question.answer;
      const chosen = answer == null ? 'لم يتم اختيار إجابة' : question.options[answer];
      return '<div class="sfz-review-item ' + (correct ? 'is-correct' : 'is-wrong') + '">' +
        '<b>' + (index + 1) + '. ' + esc(question.q) + '</b>' +
        '<p>إجابتك: ' + esc(chosen) + '</p>' +
        '<p>الإجابة الصحيحة: ' + esc(question.options[question.answer]) + '</p>' +
        '<small>' + esc(question.why) + '</small></div>';
    }).join('') + '</div>';
  }

  function updateProgressUI(root) {
    const progress = getProgress();
    const completed = SECTION_KEYS.filter(function (key) { return !!progress.sections[key]; }).length;
    const percent = Math.round(completed / SECTION_KEYS.length * 100);
    const text = root.querySelector('[data-sfz-progress-text]');
    const bar = root.querySelector('[data-sfz-progress-bar]');
    if (text) text.textContent = completed + ' من ' + SECTION_KEYS.length + ' أجزاء مكتملة';
    if (bar) bar.style.width = percent + '%';
    const percentText = root.querySelector('[data-sfz-progress-percent]');
    if (percentText) percentText.textContent = percent + '%';
    const status = root.querySelector('[data-sfz-mastery-status]');
    if (status) {
      const latest = progress.latestExam;
      status.textContent = latest ? (latest.passed ? 'اجتزت اختبار الدرس — ' + latest.percent + '%' : 'تحتاج إلى مراجعة الأخطاء — ' + latest.percent + '%') : 'أكمل الشرح ثم اختبر نفسك';
      status.className = 'sfz-mastery-status' + (latest && latest.passed ? ' is-passed' : '');
    }
  }

  function render() {
    const root = document.getElementById('studyFromZeroRoot');
    if (!root) return;
    const progress = getProgress();
    const latest = progress.latestExam;
    root.innerHTML =
      '<section class="sfz-shell" dir="rtl">' +
        '<div class="sfz-hero">' +
          '<div><span class="sfz-eyebrow">STUDY FROM ZERO · PHYSICS 2027</span>' +
          '<h2>ذاكر المنهج من الصفر</h2>' +
          '<p>نموذج تجريبي لدرس التيار الكهربي وقانون أوم: شرح تأسيسي، أمثلة محلولة، ملخص نهائي، تدريب وامتحان.</p></div>' +
          '<div class="sfz-hero-mark" aria-hidden="true">01</div>' +
        '</div>' +
        '<div class="sfz-overview panel">' +
          '<div><b>المادة: الفيزياء</b><span> · الفصل الأول: التيار الكهربي وقانون أوم</span></div>' +
          '<div class="sfz-progress-head"><span data-sfz-progress-text></span><b data-sfz-progress-percent></b></div>' +
          '<div class="sfz-progress-track"><span data-sfz-progress-bar></span></div>' +
          '<p class="sfz-mastery-status" data-sfz-mastery-status></p>' +
          '<button type="button" class="p" data-sfz-start>ابدأ الدرس من الصفر <span aria-hidden="true">←</span></button>' +
        '</div>' +
        '<div id="sfz-lesson-content" class="sfz-lesson-content">' +
          '<div class="sfz-section-heading"><div><span class="sfz-eyebrow">LESSON 01</span><h3>التيار الكهربي وقانون أوم</h3></div><span class="sfz-review-label">شرح كامل + ملخص نهائي</span></div>' +

          '<details class="sfz-section" id="sfz-foundation" open>' +
            '<summary><span class="sfz-step">1</span><span><b>افهم الفكرة من الصفر</b><small>ما الكهرباء؟ وما المقصود بالتيار؟</small></span></summary>' +
            '<div class="sfz-section-body">' +
              '<p>تخيّل سلكًا معدنيًا موصلًا ببطارية ومكوّنًا مع باقي العناصر دائرة كهربائية مغلقة. داخل السلك توجد إلكترونات حرة الحركة. عندما يوجد فرق جهد بين طرفي الموصل، تتحرك الشحنات حركة منتظمة في اتجاه عام، وينشأ تيار كهربي.</p>' +
              '<div class="sfz-callout"><b>الفكرة الأساسية:</b> التيار الكهربي هو معدل مرور الشحنة الكهربية خلال مقطع من موصل مع الزمن، وليس كمية الشحنة نفسها.</div>' +
              '<h4>متى يمر التيار؟</h4><ul><li>وجود مصدر فرق جهد مثل البطارية.</li><li>وجود مسار موصل مكتمل ومغلق.</li><li>وجود شحنات حرة قابلة للحركة في الموصل.</li></ul>' +
              '<h4>اتجاه التيار والإلكترونات</h4><p>الاتجاه الاصطلاحي للتيار في الدائرة الخارجية يكون من القطب الموجب إلى القطب السالب. أما حركة الإلكترونات في السلك المعدني فتكون في الاتجاه العكسي. لا تخلط بين الاتجاهين في أسئلة الاتجاهات.</p>' +
              '<label class="sfz-complete"><input type="checkbox" data-sfz-section-complete="foundation" ' + (progress.sections.foundation ? 'checked' : '') + '> أنهيت فهم الفكرة الأساسية</label>' +
            '</div>' +
          '</details>' +

          '<details class="sfz-section" id="sfz-quantities">' +
            '<summary><span class="sfz-step">2</span><span><b>الكميات والرموز والوحدات</b><small>افهم كل كمية قبل حفظ القانون</small></span></summary>' +
            '<div class="sfz-section-body">' +
              '<div class="sfz-table-wrap"><table class="sfz-table"><thead><tr><th>الكمية</th><th>الرمز</th><th>الوحدة</th><th>المعنى</th></tr></thead><tbody>' +
                '<tr><td>الشحنة</td><td><code>Q</code></td><td>كولوم (C)</td><td>كمية الشحنات المارة</td></tr>' +
                '<tr><td>الزمن</td><td><code>t</code></td><td>ثانية (s)</td><td>مدة مرور الشحنة</td></tr>' +
                '<tr><td>شدة التيار</td><td><code>I</code></td><td>أمبير (A)</td><td>معدل مرور الشحنة</td></tr>' +
                '<tr><td>فرق الجهد</td><td><code>V</code></td><td>فولت (V)</td><td>الشغل المبذول لكل وحدة شحنة</td></tr>' +
                '<tr><td>المقاومة</td><td><code>R</code></td><td>أوم (Ω)</td><td>ممانعة الموصل لمرور التيار</td></tr>' +
              '</tbody></table></div>' +
              '<div class="sfz-formula-row"><span>شدة التيار</span><code>I = Q / t</code><span>فرق الجهد</span><code>V = W / Q</code></div>' +
              '<p>الأمبير الواحد يساوي مرور كولوم واحد في الثانية: <bdi dir="ltr">1 A = 1 C/s</bdi>. والفولت الواحد يساوي جولًا واحدًا لكل كولوم: <bdi dir="ltr">1 V = 1 J/C</bdi>.</p>' +
              '<div class="sfz-callout sfz-callout-warn"><b>انتبه للتحويلات:</b> 1 mC = 10⁻³ C، و1 ms = 10⁻³ s، و1 mA = 10⁻³ A. لا تعوّض قبل توحيد الوحدات.</div>' +
              '<label class="sfz-complete"><input type="checkbox" data-sfz-section-complete="quantities" ' + (progress.sections.quantities ? 'checked' : '') + '> أنهيت مراجعة الكميات والوحدات</label>' +
            '</div>' +
          '</details>' +

          '<details class="sfz-section" id="sfz-ohms-law">' +
            '<summary><span class="sfz-step">3</span><span><b>قانون أوم وفهم العلاقة</b><small>متى نستخدمه؟ وما شروطه؟</small></span></summary>' +
            '<div class="sfz-section-body">' +
              '<p>ينص قانون أوم على أن فرق الجهد بين طرفي موصل أومي يتناسب طرديًا مع شدة التيار المار فيه، عند ثبات درجة الحرارة والظروف الفيزيائية للموصل.</p>' +
              '<div class="sfz-main-formula"><span>قانون أوم</span><bdi dir="ltr">V = I × R</bdi></div>' +
              '<ul><li><b>V:</b> فرق الجهد بالفولت.</li><li><b>I:</b> شدة التيار بالأمبير.</li><li><b>R:</b> المقاومة بالأوم.</li></ul>' +
              '<h4>إعادة ترتيب القانون</h4><div class="sfz-formula-row"><code>I = V / R</code><code>R = V / I</code></div>' +
              '<h4>افهم الرسم البياني</h4><p>إذا وضعنا فرق الجهد V على المحور الرأسي وشدة التيار I على المحور الأفقي لموصل أومي، يكون الرسم خطًا مستقيمًا يمر بنقطة الأصل، وميل الخط يساوي المقاومة R.</p>' +
              '<div class="sfz-callout"><b>شرط مهم:</b> لا تطبّق العلاقة باعتبار المقاومة ثابتة على أي عنصر في كل الظروف؛ يجب مراعاة نوع العنصر وثبات درجة الحرارة والظروف الفيزيائية.</div>' +
              '<label class="sfz-complete"><input type="checkbox" data-sfz-section-complete="ohms-law" ' + (progress.sections['ohms-law'] ? 'checked' : '') + '> أنهيت فهم قانون أوم وشروطه</label>' +
            '</div>' +
          '</details>' +

          '<details class="sfz-section" id="sfz-worked-examples">' +
            '<summary><span class="sfz-step">4</span><span><b>أمثلة محلولة خطوة بخطوة</b><small>من السؤال المباشر إلى تحويل الوحدات</small></span></summary>' +
            '<div class="sfz-section-body">' +
              '<article class="sfz-example"><span class="sfz-example-level">مثال 1 · مباشر</span><h4>حساب شدة التيار</h4><p>مرت شحنة مقدارها 24 C خلال 6 s. احسب شدة التيار.</p><ol><li>المعطيات: Q = 24 C، t = 6 s.</li><li>المطلوب: I.</li><li>القانون: I = Q/t.</li><li>التعويض: I = 24/6 = 4 A.</li></ol><b class="sfz-answer">الإجابة: 4 A.</b></article>' +
              '<article class="sfz-example"><span class="sfz-example-level">مثال 2 · قانون أوم</span><h4>حساب فرق الجهد</h4><p>يمر تيار شدته 2 A في مقاومة 6 Ω. احسب فرق الجهد.</p><ol><li>المعطيات: I = 2 A، R = 6 Ω.</li><li>المطلوب: V.</li><li>القانون: V = I × R.</li><li>التعويض: V = 2 × 6 = 12 V.</li></ol><b class="sfz-answer">الإجابة: 12 V.</b></article>' +
              '<article class="sfz-example"><span class="sfz-example-level">مثال 3 · تحويل وحدات</span><h4>لا تنس تحويل الملي</h4><p>مرت شحنة 300 mC خلال 100 ms. احسب شدة التيار.</p><ol><li>الشحنة: 300 mC = 0.3 C.</li><li>الزمن: 100 ms = 0.1 s.</li><li>القانون: I = Q/t.</li><li>I = 0.3/0.1 = 3 A.</li></ol><b class="sfz-answer">الإجابة: 3 A.</b></article>' +
              '<div class="sfz-callout"><b>طريقة التفكير في أي مسألة:</b> اكتب المطلوب والمعطيات، وحّد الوحدات، اختر القانون من معنى الكميات، أعد ترتيب القانون رمزيًا، ثم عوّض وراجع الوحدة ومنطق الناتج.</div>' +
              '<label class="sfz-complete"><input type="checkbox" data-sfz-section-complete="worked-examples" ' + (progress.sections['worked-examples'] ? 'checked' : '') + '> أنهيت الأمثلة وفهمت خطوات الحل</label>' +
            '</div>' +
          '</details>' +

          '<details class="sfz-section" id="sfz-final-summary">' +
            '<summary><span class="sfz-step">5</span><span><b>الملخص النهائي للدرس</b><small>ورقة مراجعة سريعة قبل الاختبار</small></span></summary>' +
            '<div class="sfz-section-body">' +
              '<div class="sfz-summary-sheet"><h4>خلاصة التيار الكهربي وقانون أوم</h4><ul><li>التيار هو معدل مرور الشحنة خلال الزمن.</li><li><bdi dir="ltr">I = Q/t</bdi>، ووحدة I هي الأمبير.</li><li><bdi dir="ltr">V = W/Q</bdi>، ووحدة V هي الفولت.</li><li>قانون أوم للموصل الأومي عند ثبات درجة الحرارة: <bdi dir="ltr">V = IR</bdi>.</li><li><bdi dir="ltr">I = V/R</bdi> و<bdi dir="ltr">R = V/I</bdi>.</li><li>حوّل mC وms وmA إلى الوحدات الأساسية قبل التعويض.</li><li>اتجاه التيار الاصطلاحي عكس حركة الإلكترونات في السلك المعدني.</li></ul><div class="sfz-callout sfz-callout-warn"><b>أكثر أخطاء يجب تجنبها:</b> الخلط بين الشحنة والتيار، نسيان تحويل الوحدات، استخدام قانون أوم دون تحقق شروطه، وإهمال وحدة الإجابة.</div></div>' +
              '<button type="button" class="s sfz-print" data-sfz-print>طباعة الملخص</button>' +
              '<label class="sfz-complete"><input type="checkbox" data-sfz-section-complete="final-summary" ' + (progress.sections['final-summary'] ? 'checked' : '') + '> أنهيت الملخص النهائي</label>' +
            '</div>' +
          '</details>' +

          '<section class="sfz-practice-panel"><div class="sfz-section-heading"><div><span class="sfz-eyebrow">QUICK PRACTICE</span><h3>تدريب فوري على الفهم</h3></div></div>' +
            '<p class="sfz-muted">اختر إجابة كل سؤال واضغط «تحقق من إجابتي» لمعرفة التصحيح والسبب مباشرة.</p>' +
            practiceQuestions.map(function (question, index) { return renderQuestion(question, index, 'sfz-practice'); }).join('') +
          '</section>' +

          '<section class="sfz-exam-panel"><div class="sfz-section-heading"><div><span class="sfz-eyebrow">LESSON EXAM</span><h3>امتحان الدرس</h3></div><span class="sfz-exam-count">5 أسئلة</span></div>' +
            '<p class="sfz-muted">أجب عن جميع الأسئلة ثم سلّم الامتحان. لن تظهر الإجابات الصحيحة قبل التسليم. درجة 80% فأكثر تعني اجتياز هذا الاختبار التدريبي فقط.</p>' +
            examQuestions.map(function (question, index) { return renderQuestion(question, index, 'sfz-exam'); }).join('') +
            '<button type="button" class="p" data-sfz-submit-exam>تسليم الامتحان وعرض النتيجة</button>' +
            '<div class="sfz-exam-result" data-sfz-exam-result aria-live="polite">' +
              (latest ? '<div class="sfz-result-score"><b>آخر نتيجة: ' + latest.score + ' / ' + latest.total + ' (' + latest.percent + '%)</b><span>' + (latest.passed ? 'اجتزت الاختبار التدريبي' : 'راجع الإجابات وحاول مرة أخرى') + '</span></div>' + renderExamReview(latest) : '') +
            '</div>' +
          '</section>' +
          '<div data-sfz-curriculum></div>' +
          '<p class="sfz-disclaimer">الشرح التفصيلي التجريبي معروض في الدرس الأول، وخريطة الموضوعات الـ17 تربطك بباقي شروح الفيزياء الحالية واختبارات الفصول. المحتوى التعليمي يحتاج مراجعة واعتمادًا علميًا قبل اعتباره مرجعًا نهائيًا.</p>' +
        '</div>' +
      '</section>';

    updateProgressUI(root);
    renderCurriculum(root);
  }

  function init(options) {
    options = options || {};
    state = options.state;
    saveState = typeof options.save === 'function' ? options.save : function () {};
    getAI = typeof options.getAI === 'function' ? options.getAI : function () { return null; };
    getErrorMessage = typeof options.getErrorMessage === 'function' ? options.getErrorMessage : function () { return 'تعذر إنشاء الشرح حاليًا.'; };
    if (!state || typeof state !== 'object') throw new Error('Study From Zero requires the shared study state.');
    getProgress();
    render();
    renderSubjectMaps();

    const root = document.getElementById('studyFromZeroRoot');
    if (!root || root.dataset.sfzBound === 'true') return;
    root.dataset.sfzBound = 'true';


    document.addEventListener('change', function (event) {
      if (event.target.matches('[data-subject-done]') || event.target.matches('[data-ec-done]')) renderSubjectMaps();
    });

    document.addEventListener('click', function (event) {
      const aiPhysicsButton = event.target.closest('[data-sfz-ai-physics]');
      if (aiPhysicsButton) {
        const index = Number(aiPhysicsButton.dataset.sfzAiPhysics);
        const physicsLessons = getPhysicsLessons();
        const item = physicsLessons[index];
        if (!item) {
          const panel = aiPhysicsButton.parentElement.querySelector('[data-sfz-ai-panel]');
          if (panel) panel.textContent = 'تعذر العثور على بيانات الموضوع.';
          return;
        }
        const course = {title:'الفيزياء'};
        const unit = {name:item.chapter};
        const lesson = {
          title:item.title,
          explanation:[item.idea, item.symbols, 'القوانين الأساسية: ' + item.laws.join('؛ ')].join('\n'),
          takeaway:item.use,
          question:item.quiz.q,
          options:item.quiz.o,
          answer:item.quiz.a,
          feedback:item.quiz.why
        };
        generateAiForButton(aiPhysicsButton, buildSubjectPrompt(course, unit, lesson), 'physics-' + index);
        return;
      }

      const aiSubjectButton = event.target.closest('[data-sfz-ai-subject]');
      if (aiSubjectButton) {
        const subjectId = aiSubjectButton.dataset.sfzAiSubject;
        const unitIndex = Number(aiSubjectButton.dataset.sfzAiUnit);
        const lessonIndex = Number(aiSubjectButton.dataset.sfzAiLesson);
        const catalog = global.StudySubjectCourses && global.StudySubjectCourses.getCourseCatalog ? global.StudySubjectCourses.getCourseCatalog() : [];
        const course = catalog.find(function (item) { return item.id === subjectId; });
        const unit = course && course.units[unitIndex];
        const lesson = unit && unit.lessons[lessonIndex];
        if (!course || !unit || !lesson) {
          const panel = aiSubjectButton.parentElement.querySelector('[data-sfz-ai-panel]');
          if (panel) panel.textContent = 'تعذر العثور على بيانات الدرس. حدّث الصفحة وحاول مرة أخرى.';
          return;
        }
        const cacheKey = subjectId + '-' + unitIndex + '-' + lessonIndex;
        generateAiForButton(aiSubjectButton, buildSubjectPrompt(course, unit, lesson), cacheKey);
        return;
      }

      const aiEnglishButton = event.target.closest('[data-sfz-ai-english]');
      if (aiEnglishButton) {
        const unitNumber = Number(aiEnglishButton.dataset.sfzAiEnglish);
        const units = global.StudyEnglishCourse && global.StudyEnglishCourse.getUnitCatalog ? global.StudyEnglishCourse.getUnitCatalog() : [];
        const unit = units.find(function (item) { return item.n === unitNumber; });
        if (!unit) {
          const panel = aiEnglishButton.parentElement.querySelector('[data-sfz-ai-panel]');
          if (panel) panel.textContent = 'تعذر العثور على بيانات الوحدة.';
          return;
        }
        generateAiForButton(aiEnglishButton, buildEnglishPrompt(unit), 'english-unit-' + unit.n);
        return;
      }

      const aiCheck = event.target.closest('[data-sfz-ai-check]');
      if (aiCheck) {
        const cacheKey = aiCheck.dataset.sfzAiCheck;
        const index = Number(aiCheck.dataset.sfzAiIndex);
        const data = getAiCache()[cacheKey];
        const question = data && data.practice[index];
        const card = aiCheck.closest('[data-sfz-ai-question]');
        const selected = card && card.querySelector('input[type="radio"]:checked');
        const feedback = card && card.querySelector('.sfz-ai-feedback');
        if (!question || !selected) {
          if (feedback) feedback.textContent = 'اختر إجابة أولًا.';
          return;
        }
        const correct = Number(selected.value) === question.answerIndex;
        if (feedback) {
          feedback.textContent = (correct ? 'إجابة صحيحة. ' : 'الإجابة غير صحيحة. ') + question.explanation;
          feedback.className = 'sfz-ai-feedback ' + (correct ? 'is-correct' : 'is-wrong');
        }
        return;
      }

      const subjectButton = event.target.closest('[data-sfz-open-subject]');
      if (subjectButton) {
        const subjectId = subjectButton.dataset.sfzOpenSubject;
        const courseHost = document.querySelector('#' + subjectId + ' [data-subject-course]');
        const search = courseHost && courseHost.querySelector('[data-subject-search]');
        if (search && search.value) {
          search.value = '';
          if (typeof global.subjectCourseRender === 'function') global.subjectCourseRender(subjectId);
        }
        const units = Number(subjectButton.dataset.sfzUnitIndex);
        const lessonIndex = Number(subjectButton.dataset.sfzLessonIndex);
        const courseApi = global.StudySubjectCourses && global.StudySubjectCourses.getCourseCatalog ? global.StudySubjectCourses.getCourseCatalog() : [];
        const course = courseApi.find(function (item) { return item.id === subjectId; });
        const flatIndex = course ? course.units.slice(0, units).reduce(function (sum, item) { return sum + item.lessons.length; }, 0) + lessonIndex : -1;
        const details = courseHost && courseHost.querySelectorAll('[data-subject-units] details.subject-lesson')[flatIndex];
        if (details) {
          details.open = true;
          details.scrollIntoView({behavior:'smooth', block:'start'});
          const summary = details.querySelector(':scope > summary');
          if (summary) summary.focus({preventScroll:true});
        }
        return;
      }

      const englishButton = event.target.closest('[data-sfz-open-english-unit]');
      if (englishButton) {
        const search = document.getElementById('ecSearch');
        const term = document.getElementById('ecTerm');
        if (search) search.value = '';
        if (term) term.value = 'all';
        if (typeof global.ecRender === 'function') global.ecRender();
        const index = Number(englishButton.dataset.sfzOpenEnglishUnit) - 1;
        const details = document.querySelectorAll('#ecUnitList > details.course-unit')[index];
        if (details) {
          details.open = true;
          details.scrollIntoView({behavior:'smooth', block:'start'});
          const summary = details.querySelector(':scope > summary');
          if (summary) summary.focus({preventScroll:true});
        }
        return;
      }
    });

    root.addEventListener('change', function (event) {
      const input = event.target;
      if (!input.matches('[data-sfz-section-complete]')) return;
      const progress = getProgress();
      progress.sections[input.dataset.sfzSectionComplete] = input.checked;
      saveState();
      updateProgressUI(root);
    });

    root.addEventListener('click', function (event) {
      const start = event.target.closest('[data-sfz-start]');
      if (start) {
        const first = root.querySelector('#sfz-lesson-content');
        if (first) first.scrollIntoView({behavior:'smooth', block:'start'});
        const section = root.querySelector('#sfz-foundation');
        if (section) section.open = true;
        return;
      }

      const practiceButton = event.target.closest('[data-sfz-practice-check]');
      if (practiceButton) {
        const index = Number(practiceButton.dataset.sfzPracticeCheck);
        const question = practiceQuestions[index];
        const card = practiceButton.closest('.sfz-question');
        const selected = card && card.querySelector('input[type="radio"]:checked');
        const feedback = card && card.querySelector('[data-sfz-practice-feedback]');
        if (!selected) {
          if (feedback) feedback.textContent = 'اختر إجابة أولًا.';
          return;
        }
        const correct = Number(selected.value) === question.answer;
        if (feedback) {
          feedback.textContent = (correct ? 'إجابة صحيحة. ' : 'الإجابة غير صحيحة. ') + question.why;
          feedback.className = 'sfz-feedback ' + (correct ? 'is-correct' : 'is-wrong');
        }
        return;
      }

      const submit = event.target.closest('[data-sfz-submit-exam]');
      if (submit) {
        const answers = examQuestions.map(function (_, index) {
          const selected = root.querySelector('input[name="sfz-exam-' + index + '"]:checked');
          return selected ? Number(selected.value) : null;
        });
        if (answers.some(function (answer) { return answer === null; })) {
          const result = root.querySelector('[data-sfz-exam-result]');
          result.innerHTML = '<p class="sfz-feedback is-wrong">أجب عن الأسئلة الخمسة أولًا قبل التسليم.</p>';
          return;
        }
        const score = answers.reduce(function (sum, answer, index) {
          return sum + (answer === examQuestions[index].answer ? 1 : 0);
        }, 0);
        const attempt = {
          score: score,
          total: examQuestions.length,
          percent: Math.round(score / examQuestions.length * 100),
          passed: score / examQuestions.length >= 0.8,
          answers: answers,
          submittedAt: new Date().toISOString()
        };
        const progress = getProgress();
        progress.latestExam = attempt;
        progress.examAttempts.push(attempt);
        if (progress.examAttempts.length > 20) progress.examAttempts = progress.examAttempts.slice(-20);
        saveState();
        const result = root.querySelector('[data-sfz-exam-result]');
        result.innerHTML = '<div class="sfz-result-score"><b>النتيجة: ' + score + ' / ' + examQuestions.length + ' (' + attempt.percent + '%)</b><span>' +
          (attempt.passed ? 'أحسنت، اجتزت الاختبار التدريبي لهذا الدرس.' : 'راجع مواضع الخطأ ثم أعد التدريب.') + '</span></div>' + renderExamReview(attempt);
        updateProgressUI(root);
        result.scrollIntoView({behavior:'smooth', block:'nearest'});
        return;
      }


      const openReference = event.target.closest('[data-sfz-open-reference]');
      if (openReference) {
        const index = Number(openReference.dataset.sfzOpenReference);
        const referenceRoot = document.getElementById('physicsReferenceRoot');
        const details = referenceRoot && referenceRoot.querySelectorAll('details.physics-lesson')[index];
        if (details) {
          details.open = true;
          details.scrollIntoView({behavior:'smooth', block:'start'});
          const summary = details.querySelector('summary');
          if (summary) summary.focus({preventScroll:true});
        }
        return;
      }

      const openChapterTest = event.target.closest('[data-sfz-open-chapter-test]');
      if (openChapterTest) {
        const index = Number(openChapterTest.dataset.sfzOpenChapterTest);
        const referenceRoot = document.getElementById('physicsReferenceRoot');
        const button = referenceRoot && referenceRoot.querySelector('[data-physics-unit-start="' + index + '"]');
        if (button) {
          button.click();
          button.scrollIntoView({behavior:'smooth', block:'center'});
        }
        return;
      }

      const printButton = event.target.closest('[data-sfz-print]');
      if (printButton) {
        const sheet = root.querySelector('.sfz-summary-sheet');
        if (!sheet) return;
        const printWindow = global.open('', '_blank');
        if (!printWindow) {
          global.print();
          return;
        }
        printWindow.document.write('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>ملخص الفيزياء</title><style>body{font-family:Tahoma,Arial,sans-serif;line-height:1.9;padding:24px;max-width:850px;margin:auto}li{margin:8px 0}bdi{direction:ltr}</style><body>' + sheet.outerHTML + '</body></html>');
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
      }
    });
  }


  function renderSubjectMaps() {
    const api = global.StudySubjectCourses;
    const catalogs = api && typeof api.getCourseCatalog === 'function' ? api.getCourseCatalog() : [];
    catalogs.filter(function (course) { return course.id !== 'physics2027'; }).forEach(function (course) {
      const section = document.getElementById(course.id);
      const host = section && section.querySelector('[data-subject-course]');
      const hero = host && host.querySelector('.course-hero');
      if (!host || !hero) return;
      let map = host.querySelector('[data-sfz-course-map]');
      if (!map) {
        hero.insertAdjacentHTML('afterend', '<section class="sfz-course-map" data-sfz-course-map="' + esc(course.id) + '"></section>');
        map = host.querySelector('[data-sfz-course-map]');
      }
      const progress = state.subjectLessonDone && state.subjectLessonDone[course.id] || {};
      const total = course.units.reduce(function (sum, unit) { return sum + unit.lessons.length; }, 0);
      const completed = Object.values(progress).filter(Boolean).length;
      const percent = total ? Math.round(completed / total * 100) : 0;
      map.innerHTML =
        '<div class="sfz-course-map-head"><div><span class="sfz-eyebrow">STUDY FROM ZERO · 2027</span><h3>' + esc(course.title) + ' — خريطة المذاكرة</h3><p>اختر الوحدة ثم افتح الدرس. الشرح والخلاصة والتدريب موجودة داخل الدرس نفسه.</p></div><span class="sfz-course-icon">' + esc(course.icon || '📘') + '</span></div>' +
        '<div class="sfz-progress-head"><span>' + completed + ' من ' + total + ' درس مكتمل</span><b>' + percent + '%</b></div><div class="sfz-progress-track"><span style="width:' + percent + '%"></span></div>' +
        '<div class="sfz-course-map-units">' + course.units.map(function (unit) {
          return '<details class="sfz-course-unit"><summary><b>' + esc(unit.name) + '</b><span>' + unit.lessons.length + ' درس</span></summary><div class="sfz-course-unit-links">' +
            unit.lessons.map(function (lesson) {
              const isDone = !!progress[lesson.key];
              return '<button type="button" class="sfz-course-lesson-link" data-sfz-open-subject="' + esc(course.id) + '" data-sfz-subject-index="' + (unit.lessons.length ? unit.lessons[0].lessonIndex : 0) + '" data-sfz-unit-index="' + unit.unitIndex + '" data-sfz-lesson-index="' + lesson.lessonIndex + '"><span><b>' + esc(lesson.title) + '</b><small>' + (isDone ? '✓ تمت المذاكرة' : 'شرح مبسط · خلاصة · تدريب') + '</small></span><span aria-hidden="true">←</span></button>';
            }).join('') + '</div></details>';
        }).join('') + '</div>';
    });

    const englishApi = global.StudyEnglishCourse;
    const englishUnits = englishApi && typeof englishApi.getUnitCatalog === 'function' ? englishApi.getUnitCatalog() : [];
    const englishSection = document.getElementById('english2027');
    const englishHero = englishSection && englishSection.querySelector('.course-hero');
    if (englishSection && englishHero && englishUnits.length) {
      let englishMap = englishSection.querySelector('[data-sfz-english-map]');
      if (!englishMap) {
        englishHero.insertAdjacentHTML('afterend', '<section class="sfz-course-map sfz-english-map" data-sfz-english-map></section>');
        englishMap = englishSection.querySelector('[data-sfz-english-map]');
      }
      const done = state.courseDone || {};
      const completed = englishUnits.filter(function (unit) { return !!done[unit.n]; }).length;
      englishMap.innerHTML =
        '<div class="sfz-course-map-head"><div><span class="sfz-eyebrow">STUDY FROM ZERO · ENGLISH 2027</span><h3>خريطة وحدات اللغة الإنجليزية</h3><p>12 وحدة مرتبة على الترمين، مع محور القواعد ومحاور الدروس لكل وحدة.</p></div><span class="sfz-course-icon">🇬🇧</span></div>' +
        '<div class="sfz-progress-head"><span>' + completed + ' من ' + englishUnits.length + ' وحدة مكتملة</span><b>' + Math.round(completed / englishUnits.length * 100) + '%</b></div><div class="sfz-progress-track"><span style="width:' + Math.round(completed / englishUnits.length * 100) + '%"></span></div>' +
        '<div class="sfz-english-unit-grid">' + englishUnits.map(function (unit) {
          return '<article class="sfz-english-unit"><div><span>Unit ' + unit.n + ' · Term ' + unit.t + '</span>' + (done[unit.n] ? '<b>✓ مكتملة</b>' : '') + '</div><h4>' + esc(unit.name) + '</h4><p>' + esc(unit.ar) + '</p><p><b>Grammar:</b> ' + esc(unit.grammar) + '</p><small>' + unit.lessons.length + ' محاور دراسية</small><button type="button" class="s" data-sfz-open-english-unit="' + unit.n + '">افتح الوحدة</button><section class="sfz-ai-expand"><button type="button" class="s" data-sfz-ai-english="' + unit.n + '">اشرح القاعدة من الصفر مع أحمد AI</button><div class="sfz-ai-panel" data-sfz-ai-panel="english-unit-' + unit.n + '" aria-live="polite"></div></section></article>';
        }).join('') + '</div><p class="sfz-map-note">هذه خريطة للمراجعة والتنقل، وعناوين المحاور ليست بديلًا عن نصوص وأنشطة كتاب الوزارة.</p>';
    }
  }

  function getAiCache() {
    if (!state.studyFromZeroAiCache || typeof state.studyFromZeroAiCache !== 'object' || Array.isArray(state.studyFromZeroAiCache)) {
      state.studyFromZeroAiCache = {};
    }
    return state.studyFromZeroAiCache;
  }

  function asTextList(value, maxItems) {
    if (!Array.isArray(value)) return [];
    return value.slice(0, maxItems || 8).map(function (item) {
      return typeof item === 'string' ? item.trim() : '';
    }).filter(Boolean);
  }

  function normalizeAiLesson(value) {
    if (!value || typeof value !== 'object') throw new Error('invalid_ai_content');
    const steps = asTextList(value.teachingSteps, 8);
    const summary = asTextList(value.summary, 8);
    const mistakes = asTextList(value.commonMistakes, 8);
    const goals = asTextList(value.learningGoals, 6);
    const example = value.workedExample && typeof value.workedExample === 'object' ? value.workedExample : {};
    const exampleSteps = asTextList(example.steps, 8);
    const practice = Array.isArray(value.practice) ? value.practice.slice(0, 4).map(function (item) {
      return {
        question: typeof item.question === 'string' ? item.question : '',
        options: asTextList(item.options, 4),
        answerIndex: Number(item.answerIndex),
        explanation: typeof item.explanation === 'string' ? item.explanation : ''
      };
    }).filter(function (item) {
      return item.question && item.options.length === 4 &&
        Number.isInteger(item.answerIndex) && item.answerIndex >= 0 && item.answerIndex < 4;
    }) : [];
    if (!steps.length || !summary.length || !exampleSteps.length || !practice.length ||
        typeof value.introduction !== 'string' || typeof example.question !== 'string' ||
        typeof example.answer !== 'string') throw new Error('incomplete_ai_content');
    return {
      introduction: value.introduction,
      learningGoals: goals,
      teachingSteps: steps,
      workedExample: {question:example.question, steps:exampleSteps, answer:example.answer},
      summary: summary,
      commonMistakes: mistakes,
      practice: practice
    };
  }

  function renderAiLesson(data, cacheKey) {
    const practiceHtml = data.practice.map(function (item, index) {
      return '<article class="sfz-ai-practice" data-sfz-ai-question="' + esc(cacheKey) + '-' + index + '">' +
        '<b>' + (index + 1) + '. ' + esc(item.question) + '</b>' +
        '<div class="sfz-ai-options">' + item.options.map(function (option, optionIndex) {
          return '<label><input type="radio" name="sfz-ai-' + esc(cacheKey) + '-' + index + '" value="' + optionIndex + '"><span>' + esc(option) + '</span></label>';
        }).join('') + '</div>' +
        '<button type="button" class="s" data-sfz-ai-check="' + esc(cacheKey) + '" data-sfz-ai-index="' + index + '">تحقق من الإجابة</button>' +
        '<p class="sfz-ai-feedback" aria-live="polite"></p></article>';
    }).join('');
    return '<section class="sfz-ai-generated">' +
      '<div class="sfz-ai-generated-head"><b>شرح مساعد موسّع من الصفر</b><span>محتوى مولّد يحتاج مراجعة مع المصدر الدراسي</span></div>' +
      '<h4>مقدمة الفكرة</h4><p>' + esc(data.introduction) + '</p>' +
      (data.learningGoals.length ? '<h4>ماذا ستتعلم؟</h4><ul>' + data.learningGoals.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
      '<h4>الشرح خطوة بخطوة</h4><ol>' + data.teachingSteps.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>' +
      '<div class="sfz-ai-example"><span>مثال توضيحي</span><b>' + esc(data.workedExample.question) + '</b><ol>' + data.workedExample.steps.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol><p><b>الخلاصة:</b> ' + esc(data.workedExample.answer) + '</p></div>' +
      '<h4>الملخص النهائي</h4><ul>' + data.summary.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
      (data.commonMistakes.length ? '<h4>أخطاء انتبه لها</h4><ul>' + data.commonMistakes.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
      '<h4>تدرّب بنفسك</h4>' + practiceHtml +
      '<p class="sfz-ai-disclaimer">هذا شرح مساعد تم إنشاؤه آليًا من بيانات الدرس الموجودة في المنصة، وليس نصًا رسميًا أو مُراجعًا من وزارة التعليم. راجع النقاط والقوانين والأمثلة مع كتابك المعتمد، وأبلغ الإدارة عن أي خطأ.</p>' +
      '</section>';
  }

  function buildSubjectPrompt(course, unit, lesson) {
    const correct = lesson.options[lesson.answer] || '';
    return [
      'أنت معلم خبير يشرح لطالب الصف الثالث الثانوي في مصر. أعد شرحًا تعليميًا أصليًا باللغة العربية البسيطة المناسبة لطالب يبدأ من الصفر.',
      'المطلوب شرح موسع ومنظم للدرس المحدد فقط. لا تخترع حقائق أو قوانين أو تفاصيل منهجية غير موجودة في بيانات الدرس. إذا احتجت توضيحًا عامًا فصرّح أنه مثال توضيحي. لا تنقل نصوص كتب أو مذكرات حرفيًا.',
      'خصّص طريقة التدريس لطبيعة المادة: الرياضيات والكيمياء حسابات وخطوات تحقق؛ الأحياء مفاهيم وعلاقات ومقارنات؛ العربية تحليل لغوي/أدبي بحسب عنوان الدرس؛ لا تستخدم أمثلة حسابية في المواد غير الحسابية.',
      'أعد JSON فقط دون Markdown وفق المفاتيح: introduction (string), learningGoals (array of 2-4 strings), teachingSteps (array of 4-7 strings), workedExample (object: question string, steps array of 3-6 strings, answer string), summary (array of 3-6 strings), commonMistakes (array of 2-4 strings), practice (array of 3 objects: question string, options array من 4 اختيارات, answerIndex من 0 إلى 3, explanation string).',
      'تحقق من صحة المثال وإجابة كل سؤال تدريبي قبل إخراج JSON. لا تستخدم سؤال المصدر نفسه كما هو ضمن الأسئلة الجديدة. إذا كانت البيانات غير كافية لشرح تفصيلي آمن، اذكر حدود المعلومات بوضوح ولا تستكمل بتخمين.',
      'المادة: ' + course.title,
      'الوحدة: ' + unit.name,
      'عنوان الدرس: ' + lesson.title,
      'الشرح المتاح: ' + lesson.explanation,
      'الخلاصة المتاحة: ' + lesson.takeaway,
      'سؤال التحقق الحالي: ' + lesson.question,
      'الإجابة الصحيحة الحالية: ' + correct,
      'تفسير الإجابة الحالية: ' + lesson.feedback,
      'شعبة الطالب: ' + (state.track === 'math' ? 'علمي رياضة' : state.track === 'sci' ? 'علمي علوم' : 'أدبي')
    ].join('\n\n');
  }

  function buildEnglishPrompt(unit) {
    return [
      'أنت مدرس لغة إنجليزية للصف الثالث الثانوي في مصر. اشرح محور القواعد في الوحدة من الصفر بالعربية البسيطة مع أمثلة إنجليزية أصلية قصيرة.',
      'اعتمد فقط على موضوع القاعدة المرفق ووصفها. لا تدّع تغطية نصوص القراءة أو مفردات الكتاب غير المتاحة. لا تنسخ كتابًا أو مذكرة.',
      'أعد JSON فقط بهذه المفاتيح: introduction (string بالعربية), learningGoals (array من 2-3), teachingSteps (array من 4-6), workedExample (object: question, steps array, answer), summary (array من 3-5), commonMistakes (array من 2-4), practice (array من 3 أسئلة بأربعة اختيارات وanswerIndex وexplanation).',
      'الوحدة: ' + unit.name + ' — ' + unit.ar,
      'القاعدة: ' + unit.grammar,
      'محاور الوحدة: ' + unit.lessons.join('، '),
      'يجب أن تكون الجمل الإنجليزية أمثلة أصلية صحيحة، ويجب مراجعة النحو قبل إرسال النتيجة.'
    ].join('\n\n');
  }

  function renderCachedPanel(panel, cacheKey) {
    const cached = getAiCache()[cacheKey];
    if (!cached) return false;
    panel.innerHTML = renderAiLesson(cached, cacheKey);
    return true;
  }

  async function generateAiForButton(button, prompt, cacheKey) {
    const host = button.parentElement;
    const panel = host && host.querySelector('[data-sfz-ai-panel]');
    if (!panel) return;
    if (renderCachedPanel(panel, cacheKey)) {
      panel.scrollIntoView({behavior:'smooth', block:'nearest'});
      return;
    }
    const provider = typeof getAI === 'function' ? getAI() : null;
    if (!provider || typeof provider.json !== 'function') {
      panel.textContent = 'ميزة الشرح الذكي غير متاحة حاليًا. حدّث الصفحة وحاول مرة أخرى.';
      return;
    }
    const originalLabel = button.textContent;
    button.disabled = true;
    button.textContent = 'جارٍ إعداد الشرح والأمثلة والتدريبات…';
    panel.textContent = 'يتم إعداد شرح موسّع ومراجعة الأسئلة التدريبية…';
    try {
      const generated = normalizeAiLesson(await provider.json(prompt));
      const cache = getAiCache();
      cache[cacheKey] = generated;
      const keys = Object.keys(cache);
      while (keys.length > 12) delete cache[keys.shift()];
      saveState();
      panel.innerHTML = renderAiLesson(generated, cacheKey);
      panel.scrollIntoView({behavior:'smooth', block:'nearest'});
    } catch (error) {
      const message = typeof getErrorMessage === 'function' ? getErrorMessage(error) : 'تعذر إعداد الشرح حاليًا.';
      panel.textContent = message + ' يمكنك متابعة الشرح الأساسي والعودة للمحاولة لاحقًا.';
    } finally {
      button.disabled = false;
      button.textContent = originalLabel;
    }
  }

  function getPhysicsLessons() {
    const api = global.StudyPhysicsReference;
    return api && typeof api.getLessons === 'function' ? api.getLessons() : [];
  }

  function renderCurriculum(root) {
    const lessons = getPhysicsLessons();
    const groups = global.StudyPhysicsReference && typeof global.StudyPhysicsReference.getChapterTests === 'function'
      ? global.StudyPhysicsReference.getChapterTests() : [];
    const done = state.physicsLessonDone && typeof state.physicsLessonDone === 'object' ? state.physicsLessonDone : {};
    const completed = lessons.filter(function (lesson) { return !!done[lesson.index]; }).length;
    const curriculum = root.querySelector('[data-sfz-curriculum]');
    if (!curriculum) return;
    curriculum.innerHTML =
      '<div class="sfz-section-heading"><div><span class="sfz-eyebrow">PHYSICS CURRICULUM</span><h3>خريطة منهج الفيزياء بالكامل</h3></div><span class="sfz-review-label">' + lessons.length + ' موضوعًا · ' + groups.length + ' فصول</span></div>' +
      '<div class="sfz-overview sfz-curriculum-overview"><div class="sfz-progress-head"><b>تقدمك في المرجع الكامل</b><span>' + completed + ' من ' + lessons.length + ' درس · ' + (lessons.length ? Math.round(completed / lessons.length * 100) : 0) + '%</span></div><div class="sfz-progress-track"><span style="width:' + (lessons.length ? Math.round(completed / lessons.length * 100) : 0) + '%"></span></div><p class="sfz-muted">كل موضوع يفتح الشرح والقوانين والأمثلة والتدريب المرتبط به داخل مرجع الفيزياء الحالي.</p></div>' +
      '<div class="sfz-curriculum-grid">' + lessons.map(function (lesson) {
        const isDone = !!done[lesson.index];
        return '<article class="sfz-curriculum-lesson">' +
          '<div class="sfz-curriculum-meta"><span>' + esc(lesson.unit) + '</span><span class="' + (isDone ? 'is-done' : '') + '">' + (isDone ? '✓ تمت المذاكرة' : 'لم يكتمل بعد') + '</span></div>' +
          '<h4>' + esc(lesson.title) + '</h4><p>' + esc(lesson.chapter) + '</p>' +
          '<button type="button" class="s" data-sfz-open-reference="' + lesson.index + '">افتح شرح الدرس</button>' +
        '</article>';
      }).join('') + '</div>' +
      '<div class="sfz-chapter-tests"><div class="sfz-section-heading"><div><span class="sfz-eyebrow">CHAPTER ASSESSMENT</span><h3>اختبارات الفصول</h3></div></div><p class="sfz-muted">اختبار كل فصل يجمع أسئلة الموضوعات الموجودة فيه من بنك الفيزياء الحالي، ثم يعرض الدرجة وتفسير الإجابات.</p>' +
      '<div class="sfz-chapter-test-grid">' + groups.map(function (group) {
        return '<button type="button" class="sfz-chapter-test" data-sfz-open-chapter-test="' + group.firstIndex + '"><b>' + esc(group.chapter) + '</b><span>' + group.questions.length + ' سؤالًا</span></button>';
      }).join('') + '</div></div>';
  }

  window.StudyFromZero = Object.freeze({ init: init, renderCurriculum: renderCurriculum });

})(window);
