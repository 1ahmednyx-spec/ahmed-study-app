/* Ahmed Study Platform — adaptive seven-day study planning */
(function (global) {
  'use strict';

  function init({state, save, escapeHtml, getPerformanceReport, getTrack, renderSchedule}) {
    const root = document.getElementById('smartStudyPlanRoot');
    if (!root) return {render:function(){}, generate:function(){}};

    const esc = typeof escapeHtml === 'function' ? escapeHtml : value => String(value);
    const DEFAULT_SETTINGS = {dailyHours:4, sessionMinutes:60, studyDays:6, startTime:'16:00'};
    const TRACK_SUBJECTS = {
      math: [
        {id:'arabic2027',name:'اللغة العربية'},
        {id:'english2027',name:'اللغة الإنجليزية 2027'},
        {id:'math2027',name:'الرياضيات'},
        {id:'chemistry2027',name:'الكيمياء'},
        {id:'physics2027',name:'الفيزياء'},
        {id:'biology2027',name:'الأحياء'}
      ],
      sci: [
        {id:'arabic2027',name:'اللغة العربية'},
        {id:'english2027',name:'اللغة الإنجليزية 2027'},
        {id:'biology2027',name:'الأحياء'},
        {id:'chemistry2027',name:'الكيمياء'},
        {id:'physics2027',name:'الفيزياء'}
      ],
      lit: [
        {id:'arabic2027',name:'اللغة العربية'},
        {id:'english2027',name:'اللغة الإنجليزية 2027'},
        {id:'history2027',name:'التاريخ'},
        {id:'geography2027',name:'الجغرافيا'},
        {id:'statistics2027',name:'الإحصاء'}
      ]
    };

    const pad = value => String(value).padStart(2,'0');
    const dateKey = date => date.getFullYear()+'-'+pad(date.getMonth()+1)+'-'+pad(date.getDate());
    const parseDate = value => {
      const parts = String(value || '').split('-').map(Number);
      if (parts.length !== 3 || parts.some(value => !Number.isFinite(value))) return new Date();
      return new Date(parts[0],parts[1]-1,parts[2],12);
    };
    const shiftDate = (value, days) => {
      const date = parseDate(value);
      date.setDate(date.getDate()+days);
      return dateKey(date);
    };
    const dateLabel = value => parseDate(value).toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
    const isObject = value => value && typeof value === 'object' && !Array.isArray(value);
    const clamp = (value,min,max) => Math.min(max,Math.max(min,value));

    function ensureState() {
      state.smartStudySettings = Object.assign({},DEFAULT_SETTINGS,isObject(state.smartStudySettings)?state.smartStudySettings:{});
      state.smartStudySettings.dailyHours = clamp(Number(state.smartStudySettings.dailyHours)||4,1,8);
      state.smartStudySettings.sessionMinutes = [45,60,75,90].includes(Number(state.smartStudySettings.sessionMinutes)) ? Number(state.smartStudySettings.sessionMinutes) : 60;
      state.smartStudySettings.studyDays = clamp(Number(state.smartStudySettings.studyDays)||6,5,7);
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(state.smartStudySettings.startTime)) state.smartStudySettings.startTime = DEFAULT_SETTINGS.startTime;
      state.smartStudyPlan = Object.assign({days:[],startDate:'',generatedAt:'',settingsSnapshot:null},isObject(state.smartStudyPlan)?state.smartStudyPlan:{});
      if (!Array.isArray(state.smartStudyPlan.days)) state.smartStudyPlan.days = [];
    }
    ensureState();

    const getTasks = () => {
      ensureState();
      return state.smartStudyPlan.days.reduce((all,day)=>all.concat(Array.isArray(day.tasks)?day.tasks:[]),[]);
    };
    const normalizeSubject = id => id === 'englishPath' ? 'english2027' : id;
    const findSubject = id => {
      const key = normalizeSubject(id);
      return Object.values(TRACK_SUBJECTS).flat().find(item=>item.id===key);
    };

    function currentSettings() {
      ensureState();
      const settings = state.smartStudySettings;
      return {
        dailyHours:settings.dailyHours,
        sessionMinutes:settings.sessionMinutes,
        studyDays:settings.studyDays,
        startTime:settings.startTime
      };
    }

    function readSettingsFromForm() {
      const hours = clamp(Number(root.querySelector('#smartPlanHours')?.value)||4,1,8);
      const session = Number(root.querySelector('#smartPlanSession')?.value)||60;
      const days = clamp(Number(root.querySelector('#smartPlanDays')?.value)||6,5,7);
      const start = root.querySelector('#smartPlanStartTime')?.value || DEFAULT_SETTINGS.startTime;
      state.smartStudySettings = {
        dailyHours:hours,
        sessionMinutes:[45,60,75,90].includes(session)?session:60,
        studyDays:days,
        startTime:/^([01]\d|2[0-3]):[0-5]\d$/.test(start)?start:DEFAULT_SETTINGS.startTime
      };
      return currentSettings();
    }

    function getReport() {
      try {
        const report = typeof getPerformanceReport === 'function' ? getPerformanceReport() : null;
        return isObject(report) ? report : {subjects:[],activeErrors:[],topics:[]};
      } catch (error) {
        return {subjects:[],activeErrors:[],topics:[]};
      }
    }

    function getPrioritizedSubjects() {
      const track = typeof getTrack === 'function' ? getTrack() : state.track;
      const base = TRACK_SUBJECTS[track] || TRACK_SUBJECTS.sci;
      const report = getReport();
      const rows = Array.isArray(report.subjects) ? report.subjects : [];
      const errors = Array.isArray(report.activeErrors) ? report.activeErrors : [];
      const topics = Array.isArray(report.topics) ? report.topics : [];
      return base.map(subject => {
        const row = rows.find(item=>normalizeSubject(item.id)===subject.id);
        const subjectErrors = errors.filter(item=>normalizeSubject(item.subjectId || item.subject)===subject.id);
        const average = row && row.average !== null && row.average !== undefined && Number.isFinite(Number(row.average)) ? Number(row.average) : null;
        const priority = (average === null ? (subjectErrors.length ? 38 : 0) : (100-average)*0.75)
          + Math.min(subjectErrors.length*8,32)
          + (row && row.weak ? 12 : 0);
        const topic = topics
          .filter(item=>normalizeSubject(item.subjectId || item.subject)===subject.id)
          .sort((a,b)=>(Number(b.count)||0)-(Number(a.count)||0))[0];
        return Object.assign({},subject,{average,activeErrors:subjectErrors.length,priority,topic:topic?String(topic.lesson || 'موضوع يحتاج مراجعة'):''});
      }).sort((a,b)=>b.priority-a.priority || a.name.localeCompare(b.name,'ar'));
    }

    function buildPlan(startDate, settings) {
      const subjects = getPrioritizedSubjects();
      const oldTasks = new Map(getTasks().map(task=>[task.id,task]));
      const totalMinutes = settings.dailyHours*60;
      const sessionsPerDay = clamp(Math.floor(totalMinutes/(settings.sessionMinutes+10)),1,5);
      const startMinutes = Number(settings.startTime.slice(0,2))*60 + Number(settings.startTime.slice(3,5));
      const days = [];
      for (let dayIndex=0;dayIndex<7;dayIndex++) {
        const date = shiftDate(startDate,dayIndex);
        const isStudyDay = dayIndex < settings.studyDays;
        const tasks = [];
        if (isStudyDay && subjects.length) {
          const usedToday = new Set();
          for (let sessionIndex=0;sessionIndex<sessionsPerDay;sessionIndex++) {
            const offset = (dayIndex*sessionsPerDay+sessionIndex)%subjects.length;
            let selected = null;
            for (let step=0;step<subjects.length;step++) {
              const candidate = subjects[(offset+step)%subjects.length];
              if (!usedToday.has(candidate.id)) { selected=candidate; break; }
            }
            if (!selected) selected = subjects[offset%subjects.length];
            usedToday.add(selected.id);
            const oldId = 'smart-'+date+'-'+selected.id+'-'+sessionIndex;
            const previous = oldTasks.get(oldId);
            const timeMinutes = startMinutes+sessionIndex*(settings.sessionMinutes+15);
            const topic = selected.topic;
            const title = topic ? 'مراجعة: '+topic : 'مذاكرة درس جديد وحل تدريبات';
            const detail = topic
              ? 'ابدأ بمراجعة الأسئلة التي أخطأت فيها، ثم أعد حل تدريب قصير.'
              : 'اختر درسًا من المادة، افهم فكرته، ثم طبّق عليه بأسئلة.';
            tasks.push({
              id:oldId,
              subjectId:selected.id,
              subject:selected.name,
              title,
              detail,
              topic,
              date,
              time:pad(Math.floor(timeMinutes/60)%24)+':'+pad(timeMinutes%60),
              duration:settings.sessionMinutes,
              completed:previous ? previous.completed===true : false,
              completedAt:previous ? previous.completedAt || null : null,
              priorityAverage:selected.average,
              activeErrors:selected.activeErrors
            });
          }
        }
        days.push({
          date,
          label:dateLabel(date),
          isRest:!isStudyDay,
          tasks
        });
      }
      return {
        startDate,
        generatedAt:new Date().toISOString(),
        settingsSnapshot:Object.assign({},settings),
        days
      };
    }

    function progress() {
      const tasks = getTasks();
      const done = tasks.filter(task=>task.completed===true).length;
      const plannedMinutes = tasks.reduce((sum,task)=>sum+(Number(task.duration)||0),0);
      const completedMinutes = tasks.filter(task=>task.completed===true).reduce((sum,task)=>sum+(Number(task.duration)||0),0);
      return {
        total:tasks.length,
        done,
        pending:tasks.length-done,
        percent:tasks.length?Math.round(done/tasks.length*100):0,
        plannedMinutes,
        completedMinutes
      };
    }

    function taskMarkup(task) {
      const subject = findSubject(task.subjectId);
      const tab = subject ? subject.id : '';
      return '<article class="smart-plan-task'+(task.completed?' is-done':'')+'">' +
        '<input type="checkbox" data-smart-plan-task="'+esc(task.id)+'" '+(task.completed?'checked':'')+' aria-label="'+(task.completed?'تم إنجاز المهمة':'تسجيل إنجاز المهمة')+'">' +
        '<div class="smart-plan-task-content"><b>'+esc(task.subject)+' — '+esc(task.title)+'</b>' +
        '<small>'+esc(task.time)+' · '+(Number(task.duration)||60)+' دقيقة'+(task.priorityAverage===null?'':' · متوسط المادة '+task.priorityAverage+'%')+'</small>' +
        '<p>'+esc(task.detail)+'</p>' +
        '<div class="smart-plan-task-actions">'+(tab?'<button type="button" class="s" data-go-tab="'+esc(tab)+'">افتح المادة</button>':'')+'</div></div></article>';
    }

    function render() {
      const settings = currentSettings();
      const report = getReport();
      const summary = progress();
      const days = Array.isArray(state.smartStudyPlan.days)?state.smartStudyPlan.days:[];
      const hasPlan = days.some(day=>Array.isArray(day.tasks)&&day.tasks.length);
      const startDateValue = /^\\d{4}-\\d{2}-\\d{2}$/.test(state.smartStudyPlan.startDate || '') ? state.smartStudyPlan.startDate : dateKey(new Date());
      const adaptMessage = report.activeErrors && report.activeErrors.length
        ? 'تم إعطاء أولوية أعلى للمواد والدروس التي ظهرت فيها أخطاء في اختباراتك.'
        : report.subjects && report.subjects.length
          ? 'تم ترتيب المواد بالاعتماد على متوسطات نتائجك المسجلة.'
          : 'هذه خطة متوازنة كبداية. بعد تسجيل اختبارات جديدة، أنشئها مرة أخرى لتتكيّف مع مستواك.';
      root.innerHTML =
        '<div class="smart-plan-hero"><span class="welcome-kicker">PLAN · FOCUS · IMPROVE</span><h2>خطة المذاكرة الذكية</h2><p>خطة أسبوعية قابلة للتعديل، ترتّب المواد بحسب نتائجك وتترك وقتًا للراحة بين الجلسات.</p></div>' +
        '<section class="performance-panel"><div class="performance-heading"><div><span class="eyebrow">PERSONAL STUDY ROUTINE</span><h3>إعدادات خطتك</h3></div><span class="performance-count">7 أيام</span></div>' +
        '<div class="smart-plan-settings">' +
        '<div><label for="smartPlanStartDate">بداية الخطة</label><input id="smartPlanStartDate" type="date" min="'+dateKey(new Date())+'" value="'+startDateValue+'"></div>' +
        '<div><label for="smartPlanHours">ساعات المذاكرة يوميًا (1–8)</label><input id="smartPlanHours" type="number" min="1" max="8" step="1" value="'+settings.dailyHours+'"></div>' +
        '<div><label for="smartPlanSession">مدة الجلسة</label><select id="smartPlanSession"><option value="45" '+(settings.sessionMinutes===45?'selected':'')+'>45 دقيقة</option><option value="60" '+(settings.sessionMinutes===60?'selected':'')+'>60 دقيقة</option><option value="75" '+(settings.sessionMinutes===75?'selected':'')+'>75 دقيقة</option><option value="90" '+(settings.sessionMinutes===90?'selected':'')+'>90 دقيقة</option></select></div>' +
        '<div><label for="smartPlanDays">أيام الدراسة أسبوعيًا</label><select id="smartPlanDays"><option value="5" '+(settings.studyDays===5?'selected':'')+'>5 أيام</option><option value="6" '+(settings.studyDays===6?'selected':'')+'>6 أيام</option><option value="7" '+(settings.studyDays===7?'selected':'')+'>7 أيام</option></select></div>' +
        '<div><label for="smartPlanStartTime">بداية أول جلسة</label><input id="smartPlanStartTime" type="time" value="'+esc(settings.startTime)+'"></div>' +
        '</div><div class="smart-plan-actions"><button type="button" class="p" id="smartPlanGenerate">أنشئ / حدّث خطة 7 أيام</button>'+(hasPlan?'<button type="button" class="s" id="smartPlanAddCalendar">أضف الجلسات إلى جدول المذاكرة</button>':'')+'</div>' +
        '<p class="smart-plan-note" id="smartPlanStatus" aria-live="polite">'+(hasPlan?'آخر إنشاء: '+esc(new Date(state.smartStudyPlan.generatedAt||Date.now()).toLocaleString('ar-EG'))+' — '+esc(adaptMessage):'اضبط وقتك وعدد أيام الدراسة، ثم أنشئ خطتك. يمكن تحديثها بعد كل اختبار.')+'</p>' +
        '</section>' +
        (hasPlan
          ? '<section class="performance-panel"><div class="performance-heading"><div><span class="eyebrow">WEEKLY REPORT</span><h3>تقرير الإنجاز الأسبوعي</h3></div><span class="performance-count">'+summary.percent+'% إنجاز</span></div>' +
            '<div class="smart-plan-summary"><article><small>جلسات مخططة</small><strong>'+summary.total+'</strong></article><article><small>جلسات منجزة</small><strong>'+summary.done+'</strong></article><article><small>جلسات متبقية</small><strong>'+summary.pending+'</strong></article><article><small>وقت منجز</small><strong>'+Math.round(summary.completedMinutes/60*10)/10+' س</strong></article></div>' +
            '<div class="smart-plan-progress" role="progressbar" aria-label="نسبة إنجاز الخطة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+summary.percent+'"><span style="width:'+summary.percent+'%"></span></div>' +
            '<p class="hint">إجمالي الوقت المخطط: '+Math.round(summary.plannedMinutes/60*10)/10+' ساعة. يتم تحديث التقرير عند تحديد إنجاز أي جلسة.</p>' +
            '</section><section class="performance-panel"><div class="performance-heading"><div><span class="eyebrow">YOUR NEXT 7 DAYS</span><h3>المهام اليومية</h3></div><span class="hint">ضع علامة بعد إتمام الجلسة</span></div>' +
            '<div class="smart-plan-day-list">'+days.map(day=>
              '<article class="smart-plan-day'+(day.isRest?' is-rest':'')+'"><div class="smart-plan-day-head"><div><b>'+esc(day.label)+'</b><small>'+esc(day.date)+'</small></div><span class="smart-plan-day-count">'+(day.isRest?'راحة':day.tasks.length+' جلسات')+'</span></div>' +
              (day.isRest?'<p class="smart-plan-rest-copy">يوم راحة أو مراجعة خفيفة اختيارية. حافظ على فواصل مناسبة بين أيام الدراسة.</p>':day.tasks.map(taskMarkup).join('')) +
              '</article>'
            ).join('')+'</div></section>'
          : '<div class="smart-plan-empty"><b>لم تُنشأ خطة بعد.</b><p>ستظهر هنا جلساتك اليومية ونسبة الإنجاز والتقرير الأسبوعي.</p></div>') +
        '<p class="hint">تُحفظ الخطة على هذا الجهاز داخل بيانات المنصة. إضافة الجلسات إلى جدول المذاكرة تتيح استخدام تنبيهات المتصفح الموجودة.</p>';
    }

    function generate() {
      const settings = readSettingsFromForm();
      const requestedStart = root.querySelector('#smartPlanStartDate')?.value;
      const startDate = /^\d{4}-\d{2}-\d{2}$/.test(requestedStart || '') ? requestedStart : dateKey(new Date());
      state.smartStudyPlan = buildPlan(startDate,settings);
      save();
      render();
      const status = root.querySelector('#smartPlanStatus');
      if (status) status.textContent = 'تم إنشاء الخطة. المواد التي تحتاج إلى تركيز أكبر تظهر في الجلسات الأولى، ويمكنك تحديثها بعد كل اختبار.';
    }

    function addToCalendar() {
      const tasks = getTasks();
      if (!tasks.length) return;
      let added = 0;
      tasks.forEach(task=>{
        const id = 'smart-plan-event-'+task.id;
        let event = state.ev.find(item=>item && item.smartPlanTaskId===task.id);
        const isNew = !event;
        if (!event) {
          event = {id,smartPlanTaskId:task.id,title:'خطة ذكية: '+task.subject+' — '+task.title,d:task.date,t:task.time,lead:10,fired:false,done:task.completed===true};
          state.ev.push(event);
        } else {
          Object.assign(event,{title:'خطة ذكية: '+task.subject+' — '+task.title,d:task.date,t:task.time,lead:10,done:task.completed===true});
        }
        if (isNew) added++;
      });
      save();
      if (typeof renderSchedule === 'function') renderSchedule();
      const status = root.querySelector('#smartPlanStatus');
      if (status) status.textContent = added ? 'تمت إضافة '+added+' جلسة جديدة إلى جدول المذاكرة، والتنبيهات تستخدم إعدادات المتصفح الحالية.' : 'الجلسات موجودة بالفعل في جدول المذاكرة؛ تم تحديث مواعيدها دون تكرار.';
    }

    root.addEventListener('click',event=>{
      const button = event.target.closest('button');
      if (!button) return;
      if (button.id==='smartPlanGenerate') generate();
      else if (button.id==='smartPlanAddCalendar') addToCalendar();
    });

    root.addEventListener('change',event=>{
      const checkbox = event.target;
      if (!checkbox || !checkbox.matches('[data-smart-plan-task]')) return;
      const task = getTasks().find(item=>item.id===checkbox.dataset.smartPlanTask);
      if (!task) return;
      task.completed = checkbox.checked;
      task.completedAt = checkbox.checked ? new Date().toISOString() : null;
      const linkedEvent = state.ev.find(item=>item && item.smartPlanTaskId===task.id);
      if (linkedEvent) linkedEvent.done = task.completed;
      save();
      render();
    });

    document.addEventListener('change',event=>{
      const checkbox = event.target instanceof Element ? event.target.closest('[data-done]') : null;
      if (!checkbox) return;
      const linkedEvent = state.ev.find(item=>item && item.id===checkbox.dataset.done && item.smartPlanTaskId);
      if (!linkedEvent) return;
      const task = getTasks().find(item=>item.id===linkedEvent.smartPlanTaskId);
      if (!task) return;
      task.completed = linkedEvent.done===true;
      task.completedAt = task.completed ? new Date().toISOString() : null;
      save();
      render();
    });

    render();
    return {render,generate,getPlan:()=>state.smartStudyPlan};
  }

  global.StudySmartStudyPlan = Object.freeze({init});
})(window);
