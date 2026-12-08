/* Ahmed Study Platform — on-demand mathematics lesson
 * Original introductory lesson; confirm exact sequence against the current Ministry textbook before treating it as a syllabus-complete unit.
 */
(function () {
  'use strict';
  const root = document.getElementById('mfhamtshMathRoot');
  if (!root) return;

  const questions = [
    { q: 'إذا كانت د(س) = س²، فإن د′(س) تساوي:', options: ['س', '٢س', 'س²', '٢'], answer: 1, why: 'باستخدام قاعدة القوة: مشتقة سⁿ = ن سⁿ⁻¹، إذن مشتقة س² = ٢س.' },
    { q: 'مشتقة الدالة الثابتة د(س) = ٧ تساوي:', options: ['٧', 'س', 'صفر', '١'], answer: 2, why: 'معدل تغير المقدار الثابت يساوي صفرًا؛ لذلك مشتقة أي ثابت تساوي صفرًا.' },
    { q: 'إذا كانت د(س) = ٣س³ − ٢س + ٥، فإن د′(س) تساوي:', options: ['٩س² − ٢', '٣س² − ٢', '٩س³ − ٢', '٩س² + ٥'], answer: 0, why: 'نشتق كل حد منفصلًا: ٣س³ تصبح ٩س²، و−٢س تصبح −٢، والثابت ٥ مشتقته صفر.' },
    { q: 'ميل المماس للمنحنى ص = س² عند س = ٢ يساوي:', options: ['٢', '٤', '٦', '٨'], answer: 1, why: 'المشتقة ص′ = ٢س، وعند س = ٢ يكون الميل ٢×٢ = ٤.' }
  ];

  root.innerHTML = `
    <section class="mfmath-lesson" dir="rtl" aria-labelledby="mfmath-title">
      <div class="mfmath-head">
        <div><span class="course-tag">MATH · FOUNDATION LESSON 01</span>
          <h3 id="mfmath-title">المشتقة ومعدل التغير — من الصفر</h3>
          <p>درس تأسيسي أصلي يشرح الفكرة وقاعدة القوة وتطبيقًا على ميل المماس، بعيدًا عن الحفظ المجرد.</p>
        </div>
        <span class="mfmath-mark" aria-hidden="true">∂</span>
      </div>
      <div class="mfmath-notice"><b>تنبيه منهجي:</b> هذا درس تأسيسي للمراجعة والفهم، وليس ادعاءً بأنه يغطي ترتيب كتاب الوزارة بالكامل. تُراجع مطابقة ترتيب الموضوعات مع نسخة المنهج المعتمدة قبل اعتماد المسار النهائي.</div>
      <details class="mfmath-part" open>
        <summary><b>1. يعني إيه معدل تغير؟</b><small>افهم المعنى قبل القانون</small></summary>
        <div class="mfmath-body">
          <p>تخيّل إن قيمة ص بتتغير لما س تتغير. معدل التغير بيقيس مقدار تغير ص مقارنةً بمقدار تغير س.</p>
          <div class="mfmath-formula">معدل التغير المتوسط = التغير في ص ÷ التغير في س</div>
          <p>لو زادت س بمقدار ٢، وزادت ص بمقدار ٦، فمعدل التغير المتوسط = ٦ ÷ ٢ = ٣. يعني في هذه الفترة، كل زيادة وحدة واحدة في س يقابلها متوسط زيادة ٣ وحدات في ص.</p>
          <p>أما المشتقة فبتصف معدل التغير اللحظي عند نقطة محددة، وبتساوي ميل المماس للمنحنى عند النقطة.</p>
        </div>
      </details>
      <details class="mfmath-part">
        <summary><b>2. قاعدة القوة في الاشتقاق</b><small>أهم بداية للحساب</small></summary>
        <div class="mfmath-body">
          <p>لو الدالة على الصورة س مرفوعة لأس ثابت، ننزل الأس ونضربه في المعامل، ثم نقلل الأس بمقدار واحد:</p>
          <div class="mfmath-formula">إذا د(س) = سⁿ، فإن د′(س) = ن سⁿ⁻¹</div>
          <ul>
            <li>مشتقة س⁴ = ٤س³.</li>
            <li>مشتقة ٥س² = ١٠س.</li>
            <li>مشتقة ٧س = ٧.</li>
            <li>مشتقة أي ثابت = صفر.</li>
          </ul>
          <div class="mfmath-tip"><b>خد بالك:</b> مشتقة ٥س² هي ١٠س، مش ١٠س²؛ لازم تقلل الأس واحد.</div>
        </div>
      </details>
      <details class="mfmath-part">
        <summary><b>3. مثال محلول خطوة بخطوة</b><small>طبّق القاعدة على أكثر من حد</small></summary>
        <div class="mfmath-body">
          <p><b>السؤال:</b> أوجد مشتقة الدالة د(س) = ٤س³ − ٣س² + ٦س − ٩.</p>
          <ol>
            <li>نشتق الحد الأول: مشتقة ٤س³ = ١٢س².</li>
            <li>نشتق الحد الثاني: مشتقة −٣س² = −٦س.</li>
            <li>نشتق الحد الثالث: مشتقة ٦س = ٦.</li>
            <li>مشتقة الثابت −٩ تساوي صفرًا.</li>
          </ol>
          <div class="mfmath-formula">إذن د′(س) = ١٢س² − ٦س + ٦</div>
          <p>راجع كل حد بمفرده، ثم اجمع النتائج مع الحفاظ على الإشارات.</p>
        </div>
      </details>
      <details class="mfmath-part">
        <summary><b>4. استخدام المشتقة لإيجاد ميل المماس</b><small>اربط القانون بالرسم</small></summary>
        <div class="mfmath-body">
          <p>لإيجاد ميل المماس عند قيمة محددة من س: اشتق الدالة أولًا، ثم عوّض بقيمة س المطلوبة في المشتقة.</p>
          <p><b>مثال:</b> ص = س²، أوجد ميل المماس عندما س = ٣.</p>
          <ol><li>المشتقة: ص′ = ٢س.</li><li>نعوّض س = ٣: ص′ = ٢ × ٣.</li><li>ميل المماس = ٦.</li></ol>
          <div class="mfmath-tip">المشتقة دالة بتدينا الميل عند أي نقطة، أما الميل العددي فنحصل عليه بعد التعويض بقيمة س.</div>
        </div>
      </details>
      <div class="mfmath-quiz">
        <div class="mfmath-quiz-head"><div><span class="course-tag">CHECK YOUR UNDERSTANDING</span><h4>اختبر فهمك</h4></div><span>٤ أسئلة</span></div>
        ${questions.map((item, index) => `
          <article class="mfmath-question" data-mfmath-question="${index}">
            <b>${index + 1}. ${item.q}</b>
            <div class="mfmath-options">${item.options.map((option, optionIndex) => `
              <label><input type="radio" name="mfmath-${index}" value="${optionIndex}"><span>${option}</span></label>
            `).join('')}</div>
            <button type="button" class="s" data-mfmath-check="${index}">تحقق من الإجابة</button>
            <p class="mfmath-feedback" aria-live="polite"></p>
          </article>
        `).join('')}
        <div class="mfmath-result" aria-live="polite">جاوب على الأسئلة ثم تحقق من كل إجابة.</div>
      </div>
      <p class="mfmath-footer">المحتوى من إعداد المنصة للمساعدة على الفهم، ويحتاج إلى مراجعته مقابل الكتاب المدرسي المعتمد وأي تحديث رسمي.</p>
    </section>`;

  root.addEventListener('click', function (event) {
    const button = event.target.closest('[data-mfmath-check]');
    if (!button) return;
    const index = Number(button.dataset.mfmathCheck);
    const question = questions[index];
    const card = root.querySelector('[data-mfmath-question="' + index + '"]');
    if (!question || !card) return;
    const selected = card.querySelector('input[type="radio"]:checked');
    const feedback = card.querySelector('.mfmath-feedback');
    if (!selected) {
      feedback.textContent = 'اختار إجابة الأول، وبعدها اضغط تحقق.';
      feedback.className = 'mfmath-feedback is-pending';
      return;
    }
    const correct = Number(selected.value) === question.answer;
    feedback.textContent = (correct ? 'إجابة صحيحة. ' : 'لسه محتاج مراجعة. الإجابة الصحيحة: ' + question.options[question.answer] + '. ') + question.why;
    feedback.className = 'mfmath-feedback ' + (correct ? 'is-correct' : 'is-wrong');
    button.disabled = true;
    const result = root.querySelector('.mfmath-result');
    const checked = root.querySelectorAll('[data-mfmath-check][disabled]').length;
    const score = Array.from(root.querySelectorAll('[data-mfmath-question]')).filter(function (item) {
      const chosen = item.querySelector('input[type="radio"]:checked');
      const check = item.querySelector('[data-mfmath-check]');
      return check && check.disabled && chosen && Number(chosen.value) === questions[Number(item.dataset.mfmathQuestion)].answer;
    }).length;
    result.textContent = checked === questions.length
      ? 'نتيجتك: ' + score + ' من ' + questions.length + ' — ' + (score >= 3 ? 'ممتاز، راجع الملخص وثبّت الفكرة.' : 'ارجع للأجزاء السابقة ثم أعد مراجعة الحلول.')
      : 'تحققت من ' + checked + ' من ' + questions.length + ' أسئلة.';
  });
})();