/* Ahmed Study Platform — Universal AI Tutor */
(function (global) {
  'use strict';
  function init({ getAI, getTrack, getErrorMessage }) {
    const root = document.getElementById('aiTutorRoot');
    if (!root) return;
    const subjects = [
      { id: 'arabic2027', name: 'اللغة العربية' },
      { id: 'english2027', name: 'اللغة الإنجليزية' },
      { id: 'math2027', name: 'الرياضيات' },
      { id: 'physics2027', name: 'الفيزياء' },
      { id: 'chemistry2027', name: 'الكيمياء' },
      { id: 'biology2027', name: 'الأحياء' },
      { id: 'general', name: 'سؤال عام أو مهارة دراسية' }
    ];
    const modes = [
      { id: 'explain', label: 'اشرح لي درسًا' },
      { id: 'solve', label: 'حل مسألة خطوة بخطوة' },
      { id: 'quiz', label: 'اختبر فهمي' },
      { id: 'review', label: 'راجع معي قبل الامتحان' },
      { id: 'simplify', label: 'بسّط لي فكرة صعبة' }
    ];
    let turns = [], busy = false;
    const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    const subject = () => subjects.find(x => x.id === root.querySelector('#aiTutorSubject').value) || subjects[0];
    const mode = () => modes.find(x => x.id === root.querySelector('#aiTutorMode').value) || modes[0];
    root.innerHTML = `
      <div class="ai-tutor-shell" dir="rtl">
        <header class="ai-tutor-hero"><div><span class="ai-tutor-eyebrow">AHMED AI · PERSONAL TEACHER</span><h2>المدرّس الذكي</h2><p>اسأل، افهم، وجرّب بنفسك. مدرس مساعد يشرح لك خطوة بخطوة في مواد الثانوية العامة.</p></div><span class="ai-tutor-mark" aria-hidden="true">AI</span></header>
        <div class="ai-tutor-settings panel">
          <div class="ai-tutor-fields">
            <label>المادة<select id="aiTutorSubject"></select></label>
            <label>طريقة المساعدة<select id="aiTutorMode"></select></label>
            <label>مستواك<select id="aiTutorLevel"><option value="مبتدئ">مبتدئ — اشرح من الصفر</option><option value="متوسط" selected>متوسط — أعرف الأساسيات</option><option value="متقدم">متقدم — أريد التعمق</option></select></label>
          </div>
          <label for="aiTutorContext">اسم الدرس أو الجزء الذي تذاكره (اختياري)</label><input id="aiTutorContext" type="text" maxlength="160" placeholder="مثال: قانون أوم — توصيل المقاومات">
          <div class="ai-tutor-prompts"><button type="button" data-ai-tutor-prompt="اشرح لي الفكرة الأساسية من الصفر، ثم أعطني مثالًا بسيطًا.">ابدأ الشرح من الصفر</button><button type="button" data-ai-tutor-prompt="حل هذه المسألة خطوة بخطوة، ووضح القانون والوحدات وسبب كل خطوة.">علّمني حل المسائل</button><button type="button" data-ai-tutor-prompt="اختبر فهمي بسؤال واحد في كل مرة، ولا تعرض الإجابة قبل أن أجيب.">اختبر فهمي</button></div>
        </div>
        <div class="ai-tutor-chat panel">
          <div class="ai-tutor-chat-head"><div><b>جلسة المذاكرة</b><small id="aiTutorStatus" role="status" aria-live="polite">اختر المادة وابدأ سؤالك</small></div><button type="button" class="s" id="aiTutorClear">مسح المحادثة</button></div>
          <div id="aiTutorLog" class="ai-tutor-log" role="log" aria-live="polite"><div class="ai-tutor-empty"><span>✦</span><b>أهلًا بك في حصتك الذكية</b><p>اكتب سؤالك أو اختر أحد الاقتراحات. سأشرح بالعربية المبسطة وأوضح المصطلحات والقوانين.</p></div></div>
          <form id="aiTutorForm" class="ai-tutor-compose"><textarea id="aiTutorInput" rows="3" maxlength="4000" required placeholder="اكتب سؤالك هنا… مثال: لماذا نستخدم قانون أوم؟"></textarea><div class="ai-tutor-compose-foot"><small>المحادثة مؤقتة ولا تُحفظ في سجل حساب أو قاعدة بيانات.</small><button type="submit" class="p" id="aiTutorSend">اسأل المدرّس الذكي</button></div></form>
        </div>
        <p class="ai-tutor-disclaimer">المساعد أداة تعليمية. راجع القوانين والتفاصيل مع كتاب الوزارة، واذكر اسم الدرس إذا أردت إجابة أكثر تحديدًا.</p>
      </div>`;
    const subjectSelect = root.querySelector('#aiTutorSubject'), modeSelect = root.querySelector('#aiTutorMode');
    subjectSelect.innerHTML = subjects.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join('');
    modeSelect.innerHTML = modes.map(x => `<option value="${x.id}">${esc(x.label)}</option>`).join('');
    const track = typeof getTrack === 'function' ? getTrack() : 'math';
    subjectSelect.value = track === 'lit' ? 'arabic2027' : track === 'sci' ? 'biology2027' : 'math2027';
    const log = root.querySelector('#aiTutorLog'), status = root.querySelector('#aiTutorStatus');
    const form = root.querySelector('#aiTutorForm'), input = root.querySelector('#aiTutorInput'), send = root.querySelector('#aiTutorSend');
    function render() {
      if (!turns.length) { log.innerHTML = '<div class="ai-tutor-empty"><span>✦</span><b>أهلًا بك في حصتك الذكية</b><p>اكتب سؤالك أو اختر أحد الاقتراحات. سأشرح بالعربية المبسطة وأوضح المصطلحات والقوانين.</p></div>'; return; }
      log.innerHTML = turns.map(t => `<article class="ai-tutor-message ${t.role === 'assistant' ? 'is-assistant' : 'is-student'}"><small>${t.role === 'assistant' ? 'المدرّس الذكي' : 'أنت'}</small><div>${esc(t.content).replace(/\n/g, '<br>')}</div></article>`).join('');
      log.scrollTop = log.scrollHeight;
    }
    function instruction() {
      const context = root.querySelector('#aiTutorContext').value.trim();
      return [
        'أنت المدرس الذكي في منصة أحمد التعليمية لطلاب الصف الثالث الثانوي المصري 2026/2027.',
        'المادة: ' + subject().name + '. طريقة المساعدة: ' + mode().label + '. مستوى الطالب: ' + root.querySelector('#aiTutorLevel').value + '.',
        context ? 'الدرس أو السياق: ' + context + '.' : '',
        'اشرح بالعربية المصرية المبسطة مع إبقاء المصطلحات والرموز العلمية كما هي.',
        'في المسائل: اكتب المعطيات والمطلوب، اختر القانون وسبب اختياره، أعد ترتيبه، عوّض خطوة بخطوة، وحافظ على الوحدات ثم تحقق من الناتج.',
        'في الشرح: ابدأ بالفكرة البسيطة، ثم التعريف، ثم مثال واضح، ثم اذكر خطأ شائعًا.',
        'في وضع الاختبار: اطرح سؤالًا واحدًا فقط وانتظر إجابة الطالب، ولا تكشف الحل قبل محاولته.',
        'لا تخترع مواصفات امتحان أو معلومة منهجية. إذا لم تتأكد فصرّح بذلك ووجّه الطالب إلى كتاب الوزارة.',
        'لا تعطِ الإجابة النهائية فقط؛ هدفك أن يفهم الطالب طريقة التفكير ويستطيع الحل بنفسه.'
      ].filter(Boolean).join('\n');
    }
    async function ask(message) {
      if (busy) return;
      const text = String(message || '').trim(); if (!text) return;
      const ai = typeof getAI === 'function' ? getAI() : null;
      if (typeof ai !== 'function') { status.textContent = 'خدمة المدرّس الذكي غير مفعّلة حاليًا.'; return; }
      turns.push({ role: 'user', content: text }); render(); input.value = '';
      busy = true; send.disabled = true; status.textContent = 'المدرّس يجهّز الشرح…';
      try {
        const transcript = [{ role: 'user', content: 'تعليمات المدرّس وسياق الحصة:\n' + instruction() }, ...turns];
        const result = await ai(transcript), answer = typeof result?.text === 'string' ? result.text.trim() : '';
        if (!answer) throw { code: 'empty_response' };
        turns.push({ role: 'assistant', content: answer });
        status.textContent = 'تم الرد — اسأل عن أي خطوة غير واضحة.';
      } catch (error) {
        turns.pop(); input.value = text;
        status.textContent = typeof getErrorMessage === 'function' ? getErrorMessage(error) : 'تعذر الاتصال بالمدرّس الذكي. حاول مرة أخرى.';
      } finally { busy = false; send.disabled = false; render(); input.focus(); }
    }
    form.addEventListener('submit', event => { event.preventDefault(); ask(input.value); });
    root.querySelectorAll('[data-ai-tutor-prompt]').forEach(button => button.addEventListener('click', () => { input.value = button.getAttribute('data-ai-tutor-prompt') || ''; input.focus(); }));
    root.querySelector('#aiTutorClear').addEventListener('click', () => { turns = []; status.textContent = 'بدأت محادثة جديدة.'; render(); });
  }
  global.StudyAITutor = Object.freeze({ init });
})(window);
