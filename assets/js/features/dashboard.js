/* Ahmed Study Platform — student dashboard overview */
(function (global) {
  'use strict';

  function init({state, escapeHtml: esc}) {
    const root = document.getElementById('smartDashboard');
    if (!root) return;
    const safe = typeof esc === 'function' ? esc : value => String(value);
    const pad = value => String(value).padStart(2, '0');
    const dateKey = date => date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
    const today = new Date();
    const todayKey = dateKey(today);
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const weekStart = new Date(todayStart);
    weekStart.setDate(weekStart.getDate() - 6);
    const dateLabel = value => {
      const date = new Date(value + 'T12:00:00');
      return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('ar-EG', {weekday:'short', day:'numeric', month:'short'});
    };
    const timeLabel = value => {
      const parts = String(value || '').split(':');
      if (parts.length !== 2) return value || '';
      const date = new Date();
      date.setHours(Number(parts[0]), Number(parts[1]), 0, 0);
      return date.toLocaleTimeString('ar-EG', {hour:'numeric', minute:'2-digit'});
    };

    function getSubjects() {
      const subjects = global.StudySubjectCourses?.getProgressStats(state) || [];
      const english = global.StudyEnglishPath?.getProgressStats(state);
      if (english) subjects.push(english);
      return subjects;
    }

    function snapshot() {
      const subjects = getSubjects();
      const completedLessons = subjects.reduce((sum, item) => sum + (Number(item.completed) || 0), 0);
      const totalLessons = subjects.reduce((sum, item) => sum + (Number(item.total) || 0), 0);
      const selfTestExams = Array.isArray(state.selfTestHistory) ? state.selfTestHistory : [];
      const centerExams = Array.isArray(state.examHistory) ? state.examHistory : [];
      const exams = [...selfTestExams, ...centerExams];
      const validExams = exams.filter(item => Number.isFinite(Number(item.percent)));
      const average = validExams.length
        ? Math.round(validExams.reduce((sum, item) => sum + Number(item.percent), 0) / validExams.length)
        : null;

      const practice = (Array.isArray(state.prac) ? state.prac : []).filter(item => {
        if (!item.d) return false;
        const date = new Date(item.d + 'T12:00:00');
        return !Number.isNaN(date.getTime()) && date >= weekStart && date <= todayStart;
      });
      const questions = practice.reduce((sum, item) => sum + (Number(item.n) || 0), 0);
      const correct = practice.reduce((sum, item) => sum + (Number(item.c) || 0), 0);
      const activeDays = new Set(practice.map(item => item.d)).size;
      const weekDays = Array.from({length:7}, (_, index) => {
        const date = new Date(weekStart);
        date.setDate(date.getDate() + index);
        const key = dateKey(date);
        const dayItems = practice.filter(item => item.d === key);
        return {
          key,
          label: date.toLocaleDateString('ar-EG', {weekday:'short'}),
          count: dayItems.reduce((sum, item) => sum + (Number(item.n) || 0), 0),
          isToday: key === todayKey
        };
      });

      const events = (Array.isArray(state.ev) ? state.ev : [])
        .filter(item => !item.done && item.d && item.t)
        .map(item => ({...item, at:new Date(item.d + 'T' + item.t)}))
        .filter(item => !Number.isNaN(item.at.getTime()) && item.at >= todayStart)
        .sort((a,b) => a.at-b.at);
      const todayEvents = events.filter(item => item.d === todayKey);
      const recent = validExams.slice().sort((a,b) => {
        const timeA = Number.parseInt(String(a.id || ''), 36);
        const timeB = Number.parseInt(String(b.id || ''), 36);
        if (Number.isFinite(timeA) && Number.isFinite(timeB)) return timeB - timeA;
        return 0;
      }).slice(0,3);
      return {subjects,completedLessons,totalLessons,validExams,average,practice,questions,correct,activeDays,weekDays,events,todayEvents,recent};
    }

    function render() {
      const data = snapshot();
      const overall = data.totalLessons ? Math.round(data.completedLessons / data.totalLessons * 100) : 0;
      const bestNext = data.subjects.filter(item => item.total > 0).sort((a,b) => a.percent-b.percent)[0];
      const nextEvent = data.events[0];
      const activityPercent = data.questions ? Math.round(data.correct / data.questions * 100) : 0;
      const maxDay = Math.max(1, ...data.weekDays.map(day => day.count));
      const upcoming = data.events.slice(0,4);

      root.innerHTML =
        '<div class="smart-heading"><div><span class="eyebrow">YOUR LEARNING OVERVIEW</span><h2>لوحة تقدمك</h2><p>تابع إنجازك الدراسي وخطوتك القادمة من مكان واحد.</p></div><span class="smart-updated">تُحدّث تلقائيًا عند فتح الرئيسية</span></div>' +
        '<div class="smart-metrics">' +
          '<article class="smart-metric"><span class="smart-metric-icon">✓</span><small>الدروس المكتملة</small><strong>'+data.completedLessons+' <em>/ '+data.totalLessons+'</em></strong><div class="smart-mini-track"><i style="width:'+overall+'%"></i></div><b>'+overall+'% من إجمالي الدروس</b></article>' +
          '<article class="smart-metric"><span class="smart-metric-icon">✎</span><small>الاختبارات المنجزة</small><strong>'+data.validExams.length+'</strong><b>'+(data.average===null?'لم تسجل نتيجة بعد':'متوسط الدرجات '+data.average+'%')+'</b></article>' +
          '<article class="smart-metric"><span class="smart-metric-icon">◎</span><small>أسئلة هذا الأسبوع</small><strong>'+data.questions+'</strong><b>'+data.activeDays+' أيام نشاط خلال آخر 7 أيام</b></article>' +
          '<article class="smart-metric"><span class="smart-metric-icon">★</span><small>دقة إجابات التدريب</small><strong>'+(data.questions?activityPercent+'%':'—')+'</strong><b>'+(data.questions?data.correct+' إجابة صحيحة من '+data.questions:'ابدأ تسجيل جلسات التدريب')+'</b></article>' +
        '</div>' +
        '<div class="smart-columns">' +
          '<section class="smart-card"><div class="smart-card-heading"><div><span class="eyebrow">SUBJECT TRACKER</span><h3>تقدم المواد</h3></div><span class="smart-muted">'+data.subjects.length+' مسارات</span></div>' +
            (data.subjects.length?data.subjects.map(item=>'<div class="smart-subject"><div class="smart-subject-line"><b>'+safe(item.name)+'</b><span>'+item.completed+'/'+item.total+' · '+item.percent+'%</span></div><div class="smart-progress"><i style="width:'+Math.max(0,Math.min(100,Number(item.percent)||0))+'%"></i></div></div>').join(''):'<p class="smart-muted">لا توجد بيانات تقدم متاحة بعد.</p>') +
          '</section>' +
          '<section class="smart-card"><div class="smart-card-heading"><div><span class="eyebrow">TODAY & NEXT</span><h3>خطة اليوم والقادم</h3></div><span class="smart-muted">'+data.todayEvents.length+' مواعيد اليوم</span></div>' +
            (nextEvent?'<div class="smart-next-item"><small>'+(nextEvent.d===todayKey?'موعدك القادم اليوم':'الموعد القادم · '+dateLabel(nextEvent.d))+'</small><b>'+safe(nextEvent.title)+'</b><span>'+dateLabel(nextEvent.d)+' · '+safe(timeLabel(nextEvent.t))+'</span><button class="s" type="button" data-go-tab="sched">فتح جدول المذاكرة</button></div>':'<div class="smart-next-item"><small>لا توجد مواعيد قادمة</small><b>خطط لجلسة مذاكرة جديدة</b><span>أضف موعدًا حتى يظهر هنا.</span><button class="s" type="button" data-go-tab="sched">إضافة موعد مذاكرة</button></div>') +
            (bestNext?'<div class="smart-focus"><small>مادة تستحق المتابعة</small><b>'+safe(bestNext.name)+'</b><span>نسبة الإنجاز الحالية '+bestNext.percent+'%</span><button class="s" type="button" data-go-tab="'+safe(bestNext.id)+'">متابعة المادة</button></div>':'') +
          '</section>' +
        '</div>' +
        '<div class="smart-columns smart-lower-columns">' +
          '<section class="smart-card"><div class="smart-card-heading"><div><span class="eyebrow">LAST 7 DAYS</span><h3>نشاطك خلال الأسبوع</h3></div><span class="smart-muted">'+data.questions+' سؤال</span></div>' +
            '<div class="smart-week-chart" role="img" aria-label="عدد الأسئلة التي تدربت عليها خلال آخر سبعة أيام">' +
              data.weekDays.map(day=>'<div class="smart-week-day"><b>'+day.count+'</b><div class="smart-week-bar"><i style="height:'+Math.round(day.count/maxDay*100)+'%"></i></div><small class="'+(day.isToday?'is-today':'')+'">'+day.label+'</small></div>').join('') +
            '</div><p class="smart-chart-note">الأرقام تمثل الأسئلة المسجلة في جلسات التدريب فقط.</p>' +
          '</section>' +
          '<section class="smart-card"><div class="smart-card-heading"><div><span class="eyebrow">UPCOMING TASKS</span><h3>المواعيد القادمة</h3></div><button class="s" type="button" data-go-tab="sched">إدارة الجدول</button></div>' +
            (upcoming.length?'<div class="smart-upcoming-list">'+upcoming.map(item=>'<div class="smart-upcoming-item"><span class="smart-upcoming-date">'+dateLabel(item.d)+'</span><div><b>'+safe(item.title)+'</b><small>'+safe(timeLabel(item.t))+'</small></div></div>').join('')+'</div>':'<p class="smart-muted">لا توجد مهام مجدولة حاليًا.</p>') +
          '</section>' +
        '</div>' +
        '<section class="smart-card smart-recent"><div class="smart-card-heading"><div><span class="eyebrow">RECENT RESULTS</span><h3>آخر نتائج الاختبارات</h3></div><button class="s" type="button" data-go-tab="examCenter">مركز الاختبارات</button></div>' +
          (data.recent.length?'<div class="smart-results">'+data.recent.map(item=>'<div class="smart-result"><div><b>'+safe(item.subject||'اختبار')+'</b><small>'+safe(item.date||'')+' · '+(Number(item.correct)||0)+'/'+(Number(item.total)||0)+' صحيحة</small></div><strong class="'+(Number(item.percent)>=70?'smart-score-good':'smart-score-low')+'">'+Number(item.percent)+'%</strong></div>').join('')+'</div>':'<p class="smart-muted">لم تسجل اختبارات بعد. ابدأ اختبارًا لتظهر نتائجك هنا.</p>') +
        '</section>' +
        '<div class="smart-quick-actions"><button type="button" data-go-tab="selfTest"><span>✅</span><b>اختبر نفسك</b><small>ابدأ امتحانًا تدريبيًا</small></button><button type="button" data-go-tab="reviewCenter"><span>🧠</span><b>المراجعة الذكية</b><small>راجع ما ذاكرته</small></button><button type="button" data-go-tab="sched"><span>🗓️</span><b>جدول المذاكرة</b><small>نظّم وقتك</small></button><button type="button" data-go-tab="examCenter"><span>📝</span><b>مركز الاختبارات</b><small>تابع نتائجك</small></button></div>' +
        '<p class="smart-footnote">تعرض اللوحة البيانات المحفوظة على هذا الجهاز فقط. لا نحسب ساعات مذاكرة غير مسجلة، ولا نعرض إحصاءات غير متوفرة.</p>';
    }

    render();
    return {render};
  }

  global.StudyDashboard = Object.freeze({init});
})(window);
