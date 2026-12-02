/* Ahmed Study Platform — assessment analytics, weak-topic detection and remedial practice */
(function (global) {
  'use strict';

  function init({state, save, escapeHtml}) {
    const root = document.getElementById('performanceCenterRoot');
    if (!root) return {render:function(){}, recordAssessment:function(){}, recordRemedialOutcome:function(){}};
    const esc = typeof escapeHtml === 'function' ? escapeHtml : value => String(value);
    state.questionErrors = Array.isArray(state.questionErrors) ? state.questionErrors : [];
    state.remedialHistory = Array.isArray(state.remedialHistory) ? state.remedialHistory : [];

    let session = null;
    let lastResult = null;

    const nowIso = () => new Date().toISOString();
    const subjectKey = item => String(item.subjectId || item.subject || 'other');
    const normalizeQuestion = value => String(value || '')
      .normalize('NFKC')
      .toLocaleLowerCase()
      .replace(/[ًٌٍَُِّْـ]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim()
      .replace(/\s+/g, ' ');
    const questionKey = item => subjectKey(item) + '::' + normalizeQuestion(item.question);
    const asDate = value => {
      const date = new Date(value || '');
      return Number.isNaN(date.getTime()) ? null : date;
    };
    const dateLabel = value => {
      const date = asDate(value);
      return date ? date.toLocaleDateString('ar-EG', {day:'numeric', month:'short'}) : 'غير محدد';
    };

    function recordAssessment({source, subjectId, subject, questions, assessmentId}) {
      const timestamp = nowIso();
      (Array.isArray(questions) ? questions : []).forEach(question => {
        if (!question || !String(question.question || '').trim() || !Array.isArray(question.options)) return;
        const itemSubject = question.subject || subject || 'مادة أخرى';
        const itemSubjectId = question.subjectId || (subjectId === 'all' ? '' : subjectId) || '';
        const item = {
          subjectId: itemSubjectId,
          subject: itemSubject,
          question: String(question.question),
          lesson: String(question.lesson || 'موضوع غير محدد'),
          options: question.options.map(option => String(option)),
          answer: Number(question.answer),
          explanation: String(question.explanation || ''),
          selectedIndex: Number.isInteger(question.selected) ? question.selected : null
        };
        if (!Number.isInteger(item.answer) || item.answer < 0 || item.answer >= item.options.length) return;
        const key = questionKey(item);
        const correct = question.isCorrect === true || question.correct === true;
        let saved = state.questionErrors.find(entry => entry && entry.key === key);
        if (!saved && correct) return;
        if (!saved) {
          saved = {
            key,
            subjectId:item.subjectId,
            subject:item.subject,
            question:item.question,
            lesson:item.lesson,
            options:item.options,
            answer:item.answer,
            explanation:item.explanation,
            wrongCount:0,
            correctCount:0,
            attemptCount:0,
            needsReview:true,
            firstWrongAt:timestamp
          };
          state.questionErrors.push(saved);
        }
        saved.subjectId = item.subjectId;
        saved.subject = item.subject;
        saved.lesson = item.lesson;
        saved.options = item.options;
        saved.answer = item.answer;
        saved.explanation = item.explanation;
        saved.selectedIndex = item.selectedIndex;
        saved.attemptCount = (Number(saved.attemptCount) || 0) + 1;
        saved.lastSeenAt = timestamp;
        saved.lastSource = String(source || 'assessment');
        saved.lastAssessmentId = String(assessmentId || '');
        if (correct) {
          saved.correctCount = (Number(saved.correctCount) || 0) + 1;
          saved.lastOutcome = 'correct';
          saved.needsReview = false;
          saved.lastCorrectAt = timestamp;
        } else {
          saved.wrongCount = (Number(saved.wrongCount) || 0) + 1;
          saved.lastOutcome = 'wrong';
          saved.needsReview = true;
          saved.lastWrongAt = timestamp;
        }
      });
      state.questionErrors.sort((a,b) => String(b.lastSeenAt || '').localeCompare(String(a.lastSeenAt || '')));
      state.questionErrors = state.questionErrors.slice(0, 300);
    }

    function recordRemedialOutcome(item, isCorrect, selectedIndex) {
      if (!item || !item.key) return;
      const saved = state.questionErrors.find(entry => entry && entry.key === item.key);
      if (!saved) return;
      const timestamp = nowIso();
      saved.attemptCount = (Number(saved.attemptCount) || 0) + 1;
      saved.lastSeenAt = timestamp;
      saved.lastSource = 'remedial';
      saved.selectedIndex = Number.isInteger(selectedIndex) ? selectedIndex : null;
      if (isCorrect) {
        saved.correctCount = (Number(saved.correctCount) || 0) + 1;
        saved.lastOutcome = 'correct';
        saved.needsReview = false;
        saved.lastCorrectAt = timestamp;
      } else {
        saved.wrongCount = (Number(saved.wrongCount) || 0) + 1;
        saved.lastOutcome = 'wrong';
        saved.needsReview = true;
        saved.lastWrongAt = timestamp;
      }
    }

    function getAssessments() {
      const selfTests = Array.isArray(state.selfTestHistory) ? state.selfTestHistory : [];
      const exams = Array.isArray(state.examHistory) ? state.examHistory : [];
      return selfTests.concat(exams).filter(item =>
        item && Number.isFinite(Number(item.percent)) &&
        Number.isFinite(Number(item.total)) && Number(item.total) > 0
      );
    }

    function getSubjectRows(assessments, activeErrors) {
      const rows = new Map();
      assessments.forEach(item => {
        const id = String(item.subjectId || item.subject || 'other');
        if (id === 'all' || item.subject === 'كل المواد') return;
        const row = rows.get(id) || {
          id,
          name:String(item.subject || id),
          scores:[],
          attempts:0,
          latestAt:0
        };
        row.scores.push(Number(item.percent));
        row.attempts++;
        const at = asDate(item.date)?.getTime() || Number.parseInt(String(item.id || ''), 36) || 0;
        row.latestAt = Math.max(row.latestAt, at);
        rows.set(id, row);
      });
      activeErrors.forEach(item => {
        const id = subjectKey(item);
        const row = rows.get(id) || {id, name:String(item.subject || id), scores:[], attempts:0, latestAt:0};
        rows.set(id, row);
      });
      return [...rows.values()].map(row => {
        const average = row.scores.length
          ? Math.round(row.scores.reduce((sum, score) => sum + score, 0) / row.scores.length)
          : null;
        const errors = activeErrors.filter(item => subjectKey(item) === row.id);
        return {
          ...row,
          average,
          activeErrors:errors.length,
          repeatedErrors:errors.reduce((sum,item)=>sum + Math.max(1, Number(item.wrongCount) || 1),0),
          weak:average !== null && average < 70 || errors.length >= 3
        };
      }).sort((a,b) => {
        const aScore = a.average === null ? 101 : a.average;
        const bScore = b.average === null ? 101 : b.average;
        return aScore-bScore || b.activeErrors-a.activeErrors || a.name.localeCompare(b.name,'ar');
      });
    }

    function getTopicRows(activeErrors) {
      const groups = new Map();
      activeErrors.forEach(item => {
        const key = subjectKey(item) + '::' + String(item.lesson || 'موضوع غير محدد');
        const group = groups.get(key) || {
          key,
          subjectId:item.subjectId || '',
          subject:item.subject || 'مادة أخرى',
          lesson:item.lesson || 'موضوع غير محدد',
          count:0,
          questionCount:0,
          questions:[]
        };
        group.count += Math.max(1, Number(item.wrongCount) || 1);
        group.questionCount++;
        group.questions.push(item);
        groups.set(key, group);
      });
      return [...groups.values()].sort((a,b)=>b.count-a.count || b.questionCount-a.questionCount);
    }

    function getReport() {
      const assessments = getAssessments();
      const activeErrors = state.questionErrors.filter(item =>
        item && item.question && item.needsReview !== false && item.lastOutcome !== 'correct'
      );
      const average = assessments.length
        ? Math.round(assessments.reduce((sum,item)=>sum + Number(item.percent),0) / assessments.length)
        : null;
      const subjects = getSubjectRows(assessments, activeErrors);
      const topics = getTopicRows(activeErrors);
      const weakSubjects = subjects.filter(item=>item.weak);
      const prioritized = subjects.slice().sort((a,b)=>{
        const aScore=a.average===null?75:a.average;
        const bScore=b.average===null?75:b.average;
        return aScore-bScore || b.activeErrors-a.activeErrors;
      });
      const plan = Array.from({length:7},(_,index)=>{
        const date = new Date();
        date.setDate(date.getDate()+index);
        const target = prioritized[index % Math.max(1,prioritized.length)];
        if (!target) return {
          date:date.toISOString().slice(0,10),
          day:date.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'short'}),
          subject:'',
          title:'ابدأ أول اختبار لتكوين خطة مخصصة',
          detail:'بعد تسجيل نتيجة، ستظهر هنا خطة مبنية على أدائك الفعلي.'
        };
        const subjectTopics = topics.filter(topic => (topic.subjectId || topic.subject) === target.id);
        const topic = subjectTopics[index % Math.max(1,subjectTopics.length)];
        return {
          date:date.toISOString().slice(0,10),
          day:date.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'short'}),
          subject:target.name,
          title:topic ? 'مراجعة درس: ' + topic.lesson : 'مراجعة وتدريب في ' + target.name,
          detail:topic
            ? 'ابدأ بالأسئلة التي أخطأت فيها، ثم أعد حل اختبار قصير على الدرس.'
            : 'راجع آخر نتيجة للمادة، وحدد الأسئلة التي تحتاج إلى تثبيت.'
        };
      });
      return {
        assessments,
        average,
        subjects,
        weakSubjects,
        activeErrors,
        topics,
        plan,
        remedialAttempts:state.remedialHistory.length
      };
    }

    function renderQuestionList(items) {
      return items.map((item,index)=>
        '<article class="performance-question-card"><div class="performance-question-meta"><span>'+esc(item.subject)+'</span><small>'+esc(item.lesson)+'</small></div><b>'+esc(item.question)+'</b><p class="hint">تكرر الخطأ '+(Number(item.wrongCount)||1)+' مرة · آخر محاولة: '+esc(dateLabel(item.lastWrongAt || item.lastSeenAt))+'</p></article>'
      ).join('');
    }

    function renderAnalysis() {
      const report = getReport();
      const weakCount = report.weakSubjects.length;
      const errorCount = report.activeErrors.length;
      const remediationOptions = [];
      const seen = new Set();
      report.activeErrors.forEach(item=>{
        const key=subjectKey(item);
        if(seen.has(key)) return;
        seen.add(key);
        remediationOptions.push({id:key,name:item.subject || key});
      });
      root.innerHTML =
        '<div class="performance-hero"><span class="welcome-kicker">KNOW YOUR LEVEL · IMPROVE EACH DAY</span><h2>تحليل الأداء ونقاط الضعف</h2><p>تقرير يتجدد تلقائيًا من نتائج اختباراتك، ويحفظ الأسئلة التي تحتاج إلى إعادة تدريب.</p></div>' +
        '<div class="performance-metrics">' +
          '<article><small>الاختبارات المسجلة</small><strong>'+report.assessments.length+'</strong></article>' +
          '<article><small>متوسط النتائج</small><strong>'+(report.average===null?'—':report.average+'%')+'</strong></article>' +
          '<article><small>مواد تحتاج تركيزًا</small><strong>'+weakCount+'</strong></article>' +
          '<article><small>أسئلة تحتاج مراجعة</small><strong>'+errorCount+'</strong></article>' +
        '</div>' +
        '<section class="performance-panel"><div class="performance-heading"><div><span class="eyebrow">SUBJECT ANALYSIS</span><h3>مستواك حسب المادة</h3></div></div>' +
          (report.subjects.length
            ? '<div class="performance-subject-grid">'+report.subjects.map(item=>{
                const width=item.average===null?0:item.average;
                const label=item.average===null?'لا توجد درجة مسجلة':item.average+'% متوسط';
                const status=item.weak?'تحتاج مراجعة':item.average===null?'بيانات الأخطاء فقط':'مستوى جيد';
                return '<article class="performance-subject-card"><div class="performance-subject-line"><b>'+esc(item.name)+'</b><strong>'+label+'</strong></div><div class="performance-track"><i style="width:'+width+'%"></i></div><small>'+item.attempts+' اختبارات · '+item.activeErrors+' أسئلة نشطة · '+status+'</small></article>';
              }).join('')+'</div>'
            : '<p class="performance-empty">لم تُسجّل نتائج اختبارات بعد. ابدأ من «اختبر نفسك» أو «مركز الاختبارات» حتى يظهر تحليلك.</p>') +
        '</section>' +
        '<section class="performance-panel"><div class="performance-heading"><div><span class="eyebrow">WEAK TOPICS</span><h3>الموضوعات التي تحتاج مراجعة</h3></div><span class="performance-count">'+errorCount+' سؤالًا</span></div>' +
          (report.topics.length
            ? '<div class="performance-topic-list">'+report.topics.slice(0,8).map(topic=>{
                const id=topic.subjectId || topic.subject;
                return '<article class="performance-topic-card"><div><b>'+esc(topic.lesson)+'</b><small>'+esc(topic.subject)+' · '+topic.questionCount+' أسئلة مختلفة · '+topic.count+' مرات خطأ</small></div><button type="button" class="s" data-performance-review="'+esc(id)+'">تدريب المادة</button></article>';
              }).join('')+'</div>'
            : '<p class="performance-empty">لا توجد أخطاء محفوظة حتى الآن. بعد تسليم اختبار، ستظهر هنا الموضوعات التي تحتاج إلى مراجعة.</p>') +
        '</section>' +
        '<section class="performance-panel"><div class="performance-heading"><div><span class="eyebrow">YOUR NEXT 7 DAYS</span><h3>خطة مراجعة لمدة 7 أيام</h3></div><span class="hint">مبنية على نتائجك وأخطائك</span></div>' +
          '<div class="performance-plan">'+report.plan.map((item,index)=>'<article class="performance-plan-day"><span>اليوم '+(index+1)+'</span><small>'+esc(item.day)+'</small><b>'+esc(item.title)+'</b><p>'+esc(item.detail)+'</p>'+(item.subject?'<small class="performance-plan-subject">'+esc(item.subject)+'</small>':'')+'</article>').join('')+'</div>' +
          '<p class="hint">هذه توصيات مرنة للمراجعة، وليست مواعيد أُضيفت تلقائيًا إلى جدولك.</p>' +
        '</section>' +
        '<section class="performance-panel performance-remedial"><div><span class="eyebrow">TARGETED PRACTICE</span><h3>اختبارات علاجية من أخطائك</h3><p>اختر مادة، وسنكوّن اختبارًا من الأسئلة التي أخطأت فيها سابقًا. عند إتقان السؤال يخرج من قائمة الأخطاء النشطة.</p></div>' +
          '<label for="performanceRemedialSubject">المادة</label><select id="performanceRemedialSubject"><option value="all">كل المواد</option>'+remediationOptions.map(item=>'<option value="'+esc(item.id)+'">'+esc(item.name)+'</option>').join('')+'</select>' +
          '<button type="button" class="p" data-performance-start '+(errorCount?'':'disabled')+'>ابدأ اختبارًا علاجيًا</button><p id="performanceRemedialStatus" class="hint" aria-live="polite"></p>' +
        '</section>' +
        (report.assessments.length===0 && report.activeErrors.length===0
          ? '<p class="performance-footnote">ابدأ أول اختبار لتكوين تقريرك. النتائج القديمة قد تظهر في السجل العام، لكن تفاصيل الأسئلة الخاطئة تبدأ في الحفظ من الاختبارات التي تُسلّم بعد هذا التحديث.</p>'
          : '<p class="performance-footnote">تُحفظ تفاصيل الأداء محليًا على هذا الجهاز ضمن بيانات المنصة، ويمكنك الاحتفاظ بها عبر النسخة الاحتياطية من أدوات المذاكرة.</p>');
    }

    function renderSession() {
      const a=session;
      root.innerHTML =
        '<div class="performance-session-head"><button type="button" class="s" data-remedial-exit>← العودة للتحليل</button><div><span class="welcome-kicker">TARGETED PRACTICE</span><h2>اختبار علاجي</h2><p class="hint">'+a.questions.length+' أسئلة من سجل أخطائك</p></div></div>' +
        '<div class="performance-question-list">'+a.questions.map((item,index)=>
          '<article class="performance-remedial-question" data-remedial-question="'+index+'"><div class="performance-question-meta"><span>'+esc(item.subject)+'</span><small>'+esc(item.lesson)+'</small></div><h3>'+esc(item.question)+'</h3><div class="performance-options">'+item.options.map((option,optionIndex)=>
            '<label><input type="radio" name="remedial-'+index+'" value="'+optionIndex+'"><span>'+esc(option)+'</span></label>'
          ).join('')+'</div></article>'
        ).join('')+'</div>' +
        '<div class="performance-submit"><span id="performanceRemedialAnswered" class="hint">أجبت عن 0 من '+a.questions.length+'</span><button type="button" class="p" data-remedial-submit disabled>سلّم الاختبار العلاجي</button></div>';
      root.querySelectorAll('.performance-options input').forEach(input=>{
        input.addEventListener('change',()=>{
          const card=input.closest('[data-remedial-question]');
          a.answers[Number(card.dataset.remedialQuestion)]=Number(input.value);
          root.querySelector('#performanceRemedialAnswered').textContent='أجبت عن '+Object.keys(a.answers).length+' من '+a.questions.length;
          root.querySelector('[data-remedial-submit]').disabled=Object.keys(a.answers).length!==a.questions.length;
        });
      });
    }

    function renderResult() {
      const result=lastResult;
      if(!result) return renderAnalysis();
      root.innerHTML =
        '<div class="performance-result-hero"><span class="welcome-kicker">REMEDIAL RESULT</span><h2>'+(result.percent>=85?'ممتاز! بدأت تتقن نقاط ضعفك':result.percent>=70?'تقدم جيد، واصل المراجعة':'ما زال هناك ما يحتاج إلى تدريب')+'</h2><div class="performance-result-score">'+result.percent+'<small>%</small></div><p>'+result.correct+' إجابة صحيحة من '+result.total+'</p><p>تم تحديث حالة الأخطاء بناءً على إجاباتك.</p><div class="performance-result-actions"><button type="button" class="p" data-performance-back>العودة إلى تحليل الأداء</button><button type="button" class="s" data-remedial-retry '+(state.questionErrors.some(item=>item && item.needsReview!==false && item.lastOutcome!=='correct')?'':'disabled')+'>تدريب الأخطاء المتبقية</button></div></div>' +
        '<section class="performance-question-list">'+result.questions.map((item,index)=>
          '<article class="performance-review-card '+(item.isCorrect?'is-correct':'is-wrong')+'"><b>السؤال '+(index+1)+': '+esc(item.question)+'</b><p>إجابتك: '+esc(item.options[item.selectedIndex])+'</p><p>الإجابة الصحيحة: <strong>'+esc(item.options[item.answer])+'</strong></p>'+(item.explanation?'<p class="hint">'+esc(item.explanation)+'</p>':'')+'<small>'+esc(item.subject)+' · '+esc(item.lesson)+'</small></article>'
        ).join('')+'</section>';
    }

    function startRemedial(selectedSubject) {
      const errors=state.questionErrors.filter(item=>
        item && item.needsReview !== false && item.lastOutcome !== 'correct' &&
        (!selectedSubject || selectedSubject==='all' || subjectKey(item)===selectedSubject)
      ).sort((a,b)=>
        (Number(b.wrongCount)||0)-(Number(a.wrongCount)||0) ||
        String(b.lastWrongAt||'').localeCompare(String(a.lastWrongAt||''))
      ).slice(0,10);
      if(!errors.length){
        const status=root.querySelector('#performanceRemedialStatus');
        if(status) status.textContent='لا توجد أسئلة نشطة لهذه المادة. حل اختبارًا جديدًا أولًا أو اختر كل المواد.';
        return;
      }
      session={questions:errors.map(item=>({...item})),answers:{}};
      lastResult=null;
      renderSession();
    }

    function finishRemedial() {
      if(!session || Object.keys(session.answers).length!==session.questions.length)return;
      const current=session;
      let correct=0;
      const reviewed=current.questions.map((item,index)=>{
        const selectedIndex=current.answers[index];
        const isCorrect=selectedIndex===Number(item.answer);
        if(isCorrect)correct++;
        recordRemedialOutcome(item,isCorrect,selectedIndex);
        return {...item,selectedIndex,isCorrect};
      });
      const result={
        id:Date.now().toString(36),
        subject:reviewed.every(item=>subjectKey(item)===subjectKey(reviewed[0]))?reviewed[0].subject:'كل المواد',
        total:reviewed.length,
        correct,
        percent:Math.round(correct/reviewed.length*100),
        date:nowIso()
      };
      state.remedialHistory.unshift(result);
      state.remedialHistory=state.remedialHistory.slice(0,100);
      save();
      session=null;
      lastResult={...result,questions:reviewed};
      renderResult();
    }

    root.addEventListener('click',event=>{
      const button=event.target.closest('button');
      if(!button)return;
      if(button.matches('[data-performance-start]')){
        const select=root.querySelector('#performanceRemedialSubject');
        startRemedial(select?select.value:'all');
      } else if(button.matches('[data-performance-review]')){
        const select=root.querySelector('#performanceRemedialSubject');
        if(select)select.value=button.dataset.performanceReview;
        startRemedial(button.dataset.performanceReview);
      } else if(button.matches('[data-remedial-submit]')) finishRemedial();
      else if(button.matches('[data-remedial-exit], [data-performance-back]')){
        session=null;
        lastResult=null;
        renderAnalysis();
      } else if(button.matches('[data-remedial-retry]')){
        lastResult=null;
        const remaining=state.questionErrors.some(item=>item && item.needsReview!==false && item.lastOutcome!=='correct');
        if(remaining) startRemedial('all');
      }
    });

    root.addEventListener('change',event=>{
      const select=event.target;
      if(select && select.id==='performanceRemedialSubject'){
        const status=root.querySelector('#performanceRemedialStatus');
        if(status)status.textContent='';
      }
    });

    function render() {
      if(session) renderSession();
      else if(lastResult) renderResult();
      else renderAnalysis();
    }

    render();
    return {
      render,
      recordAssessment,
      recordRemedialOutcome,
      getReport
    };
  }

  global.StudyPerformanceAnalytics = Object.freeze({init});
})(window);
