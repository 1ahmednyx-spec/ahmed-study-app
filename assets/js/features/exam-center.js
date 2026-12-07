/* Ahmed Study Platform — resumable timed exam center */
(function (global) {
  'use strict';

  function init({state, save, escapeHtml: esc, recordAssessment}) {
    const root = document.getElementById('examCenterRoot');
    if (!root) return;
    state.examHistory = Array.isArray(state.examHistory) ? state.examHistory : [];
    let active = null;
    let timer = null;
    let pendingReviewed = [];

    const SUBJECTS = [
      {id:'all', name:'كل المواد'},
      {id:'arabic2027', name:'اللغة العربية'},
      {id:'chemistry2027', name:'الكيمياء'},
      {id:'physics2027', name:'الفيزياء'},
      {id:'math2027', name:'الرياضيات'},
      {id:'biology2027', name:'الأحياء'},
      {id:'englishPath', name:'الإنجليزية — المسار التعليمي'}
    ];
    const $ = selector => root.querySelector(selector);
    const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
    const shuffle = items => {
      const copy = items.slice();
      for (let i=copy.length-1;i>0;i--) {
        const j=Math.floor(Math.random()*(i+1));
        [copy[i],copy[j]]=[copy[j],copy[i]];
      }
      return copy;
    };
    function bankFor(id) {
      try {
        if (id === 'englishPath') return global.StudyEnglishPath?.getExamQuestions?.() || [];
        if (id === 'all') return SUBJECTS.filter(s=>s.id!=='all').flatMap(s=>bankFor(s.id));
        return global.StudySubjectCourses?.getExamQuestions?.(id) || [];
      } catch (error) {
        return [];
      }
    }
    function fmt(seconds) {
      const safe=Math.max(0,Math.floor(Number(seconds)||0));
      return String(Math.floor(safe/60)).padStart(2,'0')+':'+String(safe%60).padStart(2,'0');
    }
    function stopTimer() {
      if (timer) global.clearInterval(timer);
      timer=null;
    }
    function persistActive() {
      if (!active) return;
      state.activeExam = {
        id: active.id,
        subject: active.subject,
        subjectId: active.subjectId,
        questions: active.questions,
        answers: active.answers,
        flagged: active.flagged,
        duration: active.duration,
        startedAt: active.startedAt,
        endsAt: active.endsAt,
        retryOf: active.retryOf || null
      };
      save();
    }
    function clearActive() {
      active=null;
      state.activeExam=null;
      save();
    }
    function validSavedExam(candidate) {
      return isRecord(candidate) &&
        typeof candidate.subject === 'string' &&
        typeof candidate.subjectId === 'string' &&
        Array.isArray(candidate.questions) && candidate.questions.length > 0 &&
        candidate.questions.every(q=>isRecord(q) && typeof q.question==='string' &&
          Array.isArray(q.options) && Number.isInteger(q.answer) &&
          q.answer >= 0 && q.answer < q.options.length) &&
        Number.isFinite(Number(candidate.duration)) && Number(candidate.duration)>0 &&
        Number.isFinite(Number(candidate.startedAt)) &&
        Number.isFinite(Number(candidate.endsAt));
    }
    function renderHistory() {
      const list=$('#examHistory');
      if (!list) return;
      const items=state.examHistory.slice(0,8);
      list.innerHTML = items.length ? items.map(item=>
        '<div class="exam-history-item"><div><b>'+esc(item.subject)+'</b><small>'+esc(item.date)+' · '+item.correct+'/'+item.total+' إجابة صحيحة</small></div><strong class="'+(item.percent>=70?'exam-good':'exam-low')+'">'+(Number(item.percent)||0)+'%</strong></div>'
      ).join('') : '<div class="empty">لم تؤدِّ أي امتحان بعد. أول نتيجة ستظهر هنا.</div>';
    }
    function renderSetup() {
      stopTimer();
      active=null;
      root.innerHTML =
        '<div class="exam-hero"><span class="welcome-kicker">ASSESS · REVIEW · IMPROVE</span><h2>مركز الاختبارات</h2><p>اختبر فهمك من أسئلة الدروس، واعرف نتيجتك ونقاط تحتاج إلى مراجعة. يتم حفظ محاولتك تلقائيًا لتستكملها إذا أغلقت الصفحة أو حدّثتها.</p><p class="exam-format-note"><b>تنبيه أكاديمي:</b> هذا المركز تدريب من بنك أسئلة المنصة، ويعتمد حاليًا على الاختيار من متعدد؛ وليس محاكاة كاملة لورقة الثانوية العامة 2026/2027 التي تتوزع درجاتها بين 50% اختيار من متعدد و50% أسئلة مقالية.</p><div class="exam-hero-stats"><span>اختيار المادة</span><span>وقت محدد</span><span>تصحيح ومراجعة</span><span>حفظ تلقائي</span></div></div>'+
        '<div class="panel exam-setup"><h3>إعداد امتحان جديد</h3><label for="examSubject">المادة</label><select id="examSubject">'+SUBJECTS.map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join('')+'</select>'+
        '<div class="exam-setup-grid"><div><label for="examCount">عدد الأسئلة</label><select id="examCount"><option value="5">5 أسئلة</option><option value="10" selected>10 أسئلة</option><option value="15">15 سؤالًا</option><option value="20">20 سؤالًا</option></select></div><div><label for="examMinutes">الوقت</label><select id="examMinutes"><option value="10">10 دقائق</option><option value="20" selected>20 دقيقة</option><option value="30">30 دقيقة</option><option value="45">45 دقيقة</option></select></div></div>'+
        '<p class="hint" id="examBankInfo"></p><button class="p" type="button" id="examStart">ابدأ الامتحان</button></div>'+
        '<section class="exam-history"><div class="row"><h3>سجل محاولاتك</h3><span class="hint">آخر 8 امتحانات</span></div><div id="examHistory"></div></section>';
      $('#examSubject').addEventListener('change',updateBankInfo);
      $('#examStart').addEventListener('click',startExam);
      updateBankInfo();
      renderHistory();
    }
    function updateBankInfo() {
      const bank=bankFor($('#examSubject').value);
      $('#examBankInfo').textContent=bank.length ? 'متاح حاليًا '+bank.length+' سؤالًا في بنك هذه المادة. سيختار الامتحان أسئلة متنوعة عشوائيًا.' : 'لا توجد أسئلة متاحة لهذه المادة حتى الآن.';
      $('#examStart').disabled=bank.length===0;
    }
    function startExam() {
      const subjectId=$('#examSubject').value;
      const bank=bankFor(subjectId);
      const requested=Number($('#examCount').value);
      if (!bank.length) return;
      const questions=shuffle(bank).slice(0,Math.min(requested,bank.length));
      const subject=SUBJECTS.find(s=>s.id===subjectId)?.name || 'كل المواد';
      const duration=Number($('#examMinutes').value)*60;
      active={id:Date.now().toString(36),subject,subjectId,questions,answers:{},flagged:[],duration,startedAt:Date.now(),endsAt:Date.now()+duration*1000,finished:false};
      persistActive();
      renderExam();
      startTimer();
    }
    function startTimer() {
      stopTimer();
      if (!active) return;
      timer=global.setInterval(()=>{
        if (!active || active.finished) return;
        const left=Math.ceil((active.endsAt-Date.now())/1000);
        const clock=$('#examClock');
        if(clock) {
          clock.textContent=fmt(left);
          clock.classList.toggle('exam-time-low',left<=60);
        }
        if(left<=0) finishExam(true);
      },250);
    }
    function answeredCount() {
      return active ? Object.keys(active.answers).filter(key=>{
        const value=active.answers[key];
        return Number.isInteger(Number(key)) && Number.isInteger(value) &&
          value>=0 && value<active.questions[Number(key)]?.options?.length;
      }).length : 0;
    }
    function updateProgress() {
      if (!active) return;
      const answered=answeredCount();
      const total=active.questions.length;
      const unanswered=total-answered;
      const label=$('#examAnswered');
      if(label) label.textContent='أجبت عن '+answered+' من '+total+' · بدون إجابة: '+unanswered+' · للمراجعة: '+active.flagged.length;
      const bar=$('#examProgressBar');
      if(bar) bar.style.width=(answered/total*100)+'%';
      root.querySelectorAll('[data-exam-jump]').forEach(button=>{
        const index=Number(button.dataset.examJump);
        button.classList.toggle('is-answered',active.answers[index]!==undefined);
        button.classList.toggle('is-flagged',active.flagged.includes(index));
        button.setAttribute('aria-label','السؤال '+(index+1)+(active.answers[index]!==undefined?' تمت الإجابة':' بدون إجابة')+(active.flagged.includes(index)?' للمراجعة':''));
      });
      if(unanswered===0) {
        const warning=$('#examIncompleteWarning');
        if(warning) warning.hidden=true;
      }
    }
    function renderExam() {
      const a=active;
      root.innerHTML='<div class="exam-live-head"><div><span class="welcome-kicker">EXAM IN PROGRESS</span><h2>'+esc(a.subject)+'</h2><p class="hint">'+a.questions.length+' سؤالًا · اختر إجابة واحدة لكل سؤال</p></div><div class="exam-clock" id="examClock">'+fmt(Math.ceil((a.endsAt-Date.now())/1000))+'</div></div>'+
        '<div class="exam-progress-wrap"><div class="exam-progress-track"><span id="examProgressBar"></span></div><div class="exam-progress-meta"><span id="examAnswered">أجبت عن 0 من '+a.questions.length+'</span><span>يمكنك العودة لأي سؤال قبل التسليم</span></div></div>'+
        '<section class="exam-navigator" aria-label="التنقل بين الأسئلة"><b>خريطة الأسئلة</b><div class="exam-navigator-grid">'+a.questions.map((q,i)=>
          '<button type="button" data-exam-jump="'+i+'" class="exam-nav-cell">'+(i+1)+'</button>'
        ).join('')+'</div><div class="exam-nav-legend"><span><i class="exam-legend-answered"></i> تمت الإجابة</span><span><i class="exam-legend-flagged"></i> للمراجعة</span><span><i class="exam-legend-empty"></i> بدون إجابة</span></div></section>'+
        '<div class="exam-question-list">'+a.questions.map((q,i)=>
          '<article class="exam-question" id="exam-question-'+i+'" data-question="'+i+'"><div class="exam-question-top"><span>السؤال '+(i+1)+' من '+a.questions.length+'</span><small>'+esc(q.lesson||'')+'</small></div><h3 tabindex="-1">'+esc(q.question)+'</h3><div class="exam-options">'+q.options.map((option,j)=>
            '<label><input type="radio" name="exam-q-'+i+'" value="'+j+'" '+(a.answers[i]===j?'checked':'')+'><span>'+esc(option)+'</span></label>'
          ).join('')+'</div><button class="exam-flag-button '+(a.flagged.includes(i)?'is-flagged':'')+'" type="button" data-exam-flag="'+i+'" aria-pressed="'+String(a.flagged.includes(i))+'">'+(a.flagged.includes(i)?'★ إزالة علامة المراجعة':'☆ علّم للمراجعة لاحقًا')+'</button></article>'
        ).join('')+'</div>'+
        '<div class="exam-incomplete-warning" id="examIncompleteWarning" hidden><b>لسه فيه أسئلة من غير إجابة.</b><p>تقدر ترجع لها، أو تؤكد التسليم وتُحسب الأسئلة غير المجابة كإجابات غير صحيحة.</p><div><button class="p" type="button" id="examConfirmSubmit">تأكيد التسليم</button><button class="s" type="button" id="examContinueAnswers">ارجع للأسئلة الناقصة</button></div></div>'+
        '<div class="exam-submit-bar"><span class="hint" id="examAnsweredCompact">راجع إجاباتك قبل التسليم</span><button class="p" type="button" id="examSubmit">تسليم الامتحان</button></div>';
      root.querySelectorAll('.exam-options input').forEach(input=>input.addEventListener('change',()=>{
        const index=Number(input.closest('[data-question]').dataset.question);
        a.answers[index]=Number(input.value);
        persistActive();
        updateProgress();
      }));
      root.querySelectorAll('[data-exam-flag]').forEach(button=>button.addEventListener('click',()=>{
        const index=Number(button.dataset.examFlag);
        if(a.flagged.includes(index)) a.flagged=a.flagged.filter(item=>item!==index);
        else a.flagged.push(index);
        persistActive();
        button.classList.toggle('is-flagged',a.flagged.includes(index));
        button.setAttribute('aria-pressed',String(a.flagged.includes(index)));
        button.textContent=a.flagged.includes(index)?'★ إزالة علامة المراجعة':'☆ علّم للمراجعة لاحقًا';
        updateProgress();
      }));
      root.querySelectorAll('[data-exam-jump]').forEach(button=>button.addEventListener('click',()=>{
        const index=Number(button.dataset.examJump);
        const card=$('#exam-question-'+index);
        if(card) {
          card.scrollIntoView({behavior:'smooth',block:'center'});
          card.querySelector('h3')?.focus({preventScroll:true});
        }
      }));
      $('#examSubmit').addEventListener('click',()=>{
        if(active.questions.length>answeredCount()) {
          $('#examIncompleteWarning').hidden=false;
          $('#examAnsweredCompact').textContent='توجد أسئلة غير مجابة';
          $('#examIncompleteWarning').scrollIntoView({behavior:'smooth',block:'nearest'});
          return;
        }
        finishExam(false);
      });
      $('#examConfirmSubmit').addEventListener('click',()=>finishExam(false));
      $('#examContinueAnswers').addEventListener('click',()=>{
        const first=active.questions.findIndex((q,i)=>active.answers[i]===undefined);
        $('#examIncompleteWarning').hidden=true;
        const card=$('#exam-question-'+first);
        if(card) card.scrollIntoView({behavior:'smooth',block:'center'});
      });
      updateProgress();
    }
    function finishExam(byTime) {
      if(!active || active.finished)return;
      active.finished=true;
      stopTimer();
      const a=active;
      const reviewed=a.questions.map((q,i)=>{
        const selected=a.answers[i];
        return {...q,selected,correct:selected===q.answer};
      });
      const correct=reviewed.filter(q=>q.correct).length;
      const answered=reviewed.filter(q=>q.selected!==undefined).length;
      const unanswered=reviewed.length-answered;
      const percent=Math.round(correct/a.questions.length*100);
      const elapsed=Math.min(a.duration,Math.max(0,Math.round((Date.now()-a.startedAt)/1000)));
      const record={
        id:a.id || Date.now().toString(36),
        subject:a.subject,subjectId:a.subjectId,total:a.questions.length,correct,percent,
        answered,unanswered,flagged:a.flagged.length,duration:elapsed,
        date:new Date().toLocaleString('ar-EG'),byTime:!!byTime,retryOf:a.retryOf||null
      };
      state.examHistory.unshift(record);
      state.examHistory=state.examHistory.slice(0,50);
      state.activeExam=null;
      active=null;
      pendingReviewed=reviewed;
      if(typeof recordAssessment==='function') recordAssessment({
        source:'exam-center',subjectId:record.subjectId,subject:record.subject,
        questions:reviewed,assessmentId:record.id
      });
      save();
      root.innerHTML='<div class="exam-result-hero"><span class="welcome-kicker">YOUR RESULT</span><h2>'+(percent>=85?'ممتاز! أداء قوي 👏':percent>=70?'أحسنت، استمر في التقدم':'انتهى الامتحان — راجع أخطاءك')+'</h2><div class="exam-score">'+percent+'<small>%</small></div><p>أجبت إجابة صحيحة عن '+correct+' من '+a.questions.length+' سؤالًا.</p>'+(byTime?'<p class="exam-time-note">انتهى الوقت وتم تسليم إجاباتك تلقائيًا.</p>':'')+'<div class="exam-result-stats"><div><b>'+answered+'</b><span>تمت الإجابة</span></div><div><b>'+unanswered+'</b><span>بدون إجابة</span></div><div><b>'+fmt(elapsed)+'</b><span>الوقت المستغرق</span></div><div><b>'+record.flagged+'</b><span>علامات المراجعة</span></div></div></div>'+
        '<div class="exam-result-actions"><button class="p" type="button" id="examAgain">امتحان جديد</button>'+(reviewed.some(q=>!q.correct)?'<button class="s" type="button" id="examRetryWrong">أعد حل الأسئلة التي أخطأت فيها</button>':'')+'<button class="s" type="button" data-go-tab="performanceCenter">تحليل الأداء ونقاط الضعف</button></div>'+
        '<h3>مراجعة الإجابات</h3><div class="exam-review-list">'+reviewed.map((q,i)=>
          '<article class="exam-review '+(q.correct?'is-correct':'is-wrong')+'"><b>السؤال '+(i+1)+': '+esc(q.question)+'</b><p>إجابتك: '+(q.selected===undefined?'<span>لم تجب</span>':esc(q.options[q.selected]))+'</p><p>الإجابة الصحيحة: <strong>'+esc(q.options[q.answer])+'</strong></p><p class="hint">'+esc(q.explanation||'راجع الدرس المرتبط بالسؤال.')+'</p><small>'+esc(q.subject||a.subject)+' · '+esc(q.lesson||'')+'</small></article>'
        ).join('')+'</div><section class="exam-history"><h3>سجل محاولاتك</h3><div id="examHistory"></div></section>';
      renderHistory();
      $('#examAgain').addEventListener('click',renderSetup);
      const retry=$('#examRetryWrong');
      if(retry) retry.addEventListener('click',startWrongRetry);
    }
    function startWrongRetry() {
      const questions=pendingReviewed.filter(q=>!q.correct).map(q=>{
        const copy={...q};
        delete copy.selected;
        delete copy.correct;
        return copy;
      });
      if(!questions.length)return;
      const duration=Math.max(120,Math.min(20*60,Math.ceil((questions.length*90))));
      active={
        id:Date.now().toString(36),subject:'مراجعة أخطاء — '+(pendingReviewed[0]?.subject||'الامتحان السابق'),
        subjectId:pendingReviewed[0]?.subjectId||'all',questions,answers:{},flagged:[],
        duration,startedAt:Date.now(),endsAt:Date.now()+duration*1000,retryOf:Date.now().toString(36),finished:false
      };
      persistActive();
      renderExam();
      startTimer();
    }
    function render() {
      stopTimer();
      const saved=state.activeExam;
      if(validSavedExam(saved)) {
        active={
          ...saved,
          answers:isRecord(saved.answers)?saved.answers:{},
          flagged:Array.isArray(saved.flagged)?saved.flagged.filter(i=>Number.isInteger(i)&&i>=0&&i<saved.questions.length):[],
          startedAt:Number(saved.startedAt),endsAt:Number(saved.endsAt),duration:Number(saved.duration),finished:false
        };
        if(active.endsAt<=Date.now()) finishExam(true);
        else {
          renderExam();
          startTimer();
        }
        return;
      }
      active=null;
      if(saved!==null && saved!==undefined) {
        state.activeExam=null;
        save();
      }
      renderSetup();
    }
    render();
    return {render};
  }
  global.StudyExamCenter={init};
})(window);
