(function(global){
  let englishExamBank=[];
  let englishUnitCatalog=[];
  function init({state,save,escapeHtml:esc,showAlert}) {
    const $=s=>document.querySelector(s);
    const S=state;
    const EC_UNITS=[
     {n:1,t:1,name:'Inside the World of Care',ar:'عالم الرعاية',grammar:'Present Perfect Simple / Present Perfect Continuous / Present Perfect Passive',lessons:['My Day in the Hospital','Emergency Call','Tired Hands, Caring Hearts','Beyond the White Coat','My Blog Post']},
     {n:2,t:1,name:'The Power of Machines',ar:'قوة الآلات',grammar:'Reported Speech: Statements, Commands and Requests',lessons:['Machines in Egypt: Past and Present','Technical Support Call','The Role of Machines','Our Machine-Driven World','For or Against?']},
     {n:3,t:1,name:'Protect Nature, Protect Future',ar:'احمِ الطبيعة تحمِ المستقبل',grammar:'Modals of Deduction (Present and Past) / should have for Regret and Blame',lessons:['Climate Justice and Global Activism','An Interview with a Meteorologist','Climate Change and Coastal Cities','Global Climate','How to Help Our Environment']},
     {n:4,t:1,name:'Marine Life',ar:'الحياة البحرية',grammar:'Adjectives (including participles as adjectives) / Compound Adjectives',lessons:['A Colorful Underwater City','The Ocean’s Gentle Giants','The Underwater World','Into the Depth of the Ocean','Ocean Legends and Storytelling']},
     {n:5,t:1,name:'From Muscles to Mindset',ar:'من العضلات إلى العقلية',grammar:'Causative Verbs: have / get in various tenses',lessons:['Discover Your Future!','Skills for the Future','The Rapid Change in Technology','The Power of Human Connection','Life in the Year 2050: My AI Assistant']},
     {n:6,t:1,name:"Let's Hang Out!",ar:'هيا نقضي وقتًا ممتعًا',grammar:'Reported Questions (Yes/No and Wh- Questions)',lessons:['An Embarrassing Moment','The Power of Socializing','A Beautiful Day with Friends','Why Hanging Out Matters','Tell the World What You Saw!']},
     {n:7,t:2,name:'At the Airport',ar:'في المطار',grammar:'Past Perfect / Past Perfect Continuous',lessons:['Vocabulary and reading','Past Perfect','Past Perfect Continuous','Writing practice']},
     {n:8,t:2,name:'A Journey Through Time',ar:'رحلة عبر الزمن',grammar:'Active / Passive Voice',lessons:['Vocabulary and reading','Active voice','Passive voice','Writing practice']},
     {n:9,t:2,name:"The Universe's Mysteries",ar:'أسرار الكون',grammar:'Verb Patterns',lessons:['Vocabulary and reading','Verb + infinitive','Verb + gerund','Verb patterns in context']},
     {n:10,t:2,name:"Peoples' Hospitality and Kindness",ar:'كرم الضيافة واللطف',grammar:'Relative Clauses',lessons:['Vocabulary and reading','Defining relative clauses','Non-defining relative clauses','Writing practice']},
     {n:11,t:2,name:'Literature',ar:'الأدب',grammar:'Comparative / Superlative Adjectives',lessons:['Vocabulary and reading','Comparatives','Superlatives','Writing practice']},
     {n:12,t:2,name:'University Life',ar:'الحياة الجامعية',grammar:'Tag Questions',lessons:['Vocabulary and reading','Positive and negative tags','Special cases','Writing practice']}
    ];
    englishUnitCatalog = EC_UNITS.map(unit => ({
      n: unit.n, t: unit.t, name: unit.name, ar: unit.ar,
      grammar: unit.grammar, lessons: unit.lessons.slice()
    }));
    const EC_GRAMMAR=[
     ['Present Perfect Simple','have / has + past participle','نتيجة حالية أو خبرة أو فعل له صلة بالحاضر.','She has finished her work.'],
     ['Present Perfect Continuous','have / has + been + V-ing','التركيز على مدة الفعل أو استمراره حتى الآن.','They have been studying for two hours.'],
     ['Present Perfect Passive','have / has + been + past participle','نستخدمه عندما نهتم بالمفعول أو النتيجة، مع الحفاظ على زمن المضارع التام.','The patient has been moved to a recovery room.'],
     ['Reported Statements','said (that) + reported clause','نقل الكلام مع مراعاة تغيّر الضمائر والزمن عند الحاجة.','“I am tired.” → He said that he was tired.'],
     ['Reported Commands & Requests','told / asked + object + (not) to-infinitive','نستخدم المصدر مع to بعد told/asked + المفعول، ونضيف not للنهي؛ أما الطلب المهذب فيُنقل غالبًا بـ asked + object + to-infinitive.','“Please help me.” → She asked me to help her.'],
     ['Modals: Deduction, Regret & Blame','must / may / might / can’t + base; modal + have + P.P.; should / shouldn’t have + P.P.','نستخدم modal + المصدر للاستنتاج عن الحاضر، وmodal + have + التصريف الثالث للاستنتاج عن الماضي. وتُستخدم should/shouldn’t have + P.P. للتعبير عن اللوم أو الندم.','The road is wet; it must have rained. / You should have called.'],
     ['Adjectives: Participles & Compound Adjectives','participles as adjectives (-ed / -ing); compound adjective + noun','تُستخدم بعض صيغ التصريفات صفات؛ فـ-ing تصف غالبًا الشيء المسبب للشعور، و-ed تصف غالبًا شعور الشخص المتأثر. والصفة المركبة تعمل كوحدة وصفية واحدة وقد تُكتب بشرطة قبل الاسم.','The story was fascinating; I was fascinated. / a well-known writer'],
     ['Causative: have / get','have / get + object + past participle (V3)','نستخدم have أو get مع المفعول والتصريف الثالث عندما نرتب أن ينفذ شخص آخر العمل لنا. وتظهر الصيغة في أزمنة مختلفة مع تغيير have/get حسب الزمن.','I had my phone repaired. / She is getting her hair cut. / We will have the room painted.'],
     ['Reported Questions','asked + if / whether / question word + subject + verb','نستخدم ترتيب الجملة الخبرية ولا نستخدم ترتيب السؤال المباشر.','“Where do you live?” → He asked where I lived.'],
     ['Past Perfect Simple','had + past participle','حدث اكتمل قبل حدث آخر في الماضي.','The train had left before we arrived.'],
     ['Past Perfect Continuous','had + been + V-ing','مدة فعل استمر قبل نقطة أو حدث في الماضي.','She had been waiting for an hour.'],
     ['Active / Passive Voice','object + be + past participle','نستخدم المبني للمجهول عندما نهتم بالفعل أو المفعول به.','The bridge was built in 1990.'],
     ['Verb Patterns','verb + to-infinitive / gerund','بعض الأفعال يتبعها مصدر وبعضها يتبعها ing، ويجب حفظ النمط.','decide to go / enjoy reading'],
     ['Relative Clauses','who / which / that / whose / where','لإضافة معلومات عن اسم، وقد تكون محددة أو غير محددة.','The woman who called is my teacher.'],
     ['Comparatives & Superlatives','-er / more … than; the -est / most …','للمقارنة بين اثنين أو أكثر مع مراعاة الصفات الشاذة.','This is the most useful book.'],
     ['Tag Questions','auxiliary + pronoun?','ذيل السؤال يعكس الإثبات أو النفي في الجملة الأساسية.','You are ready, aren’t you?']
    ];
    const EC_READER=['The Arrival at Marseilles','A Treacherous Plot','Betrayal and Arrest',"The Prison of Château d'If",'A Ray of Hope','The Secret of the Treasure','Escape to Freedom','The Island of Monte Cristo','A New Identity','Justice and Revenge','The Fall of the Guilty','A New Dawn'];
    const EC_QUIZ=[
     {q:'She ____ in this hospital since 2020.',o:['has worked','works','is working','worked'],a:0,e:'since مع فترة بدأت في الماضي وما زالت مرتبطة بالحاضر؛ Present Perfect.'},
     {q:'He said, “I am busy.” → He said that he ____ busy.',o:['is','was','has been','will be'],a:1,e:'في reported speech قد يرجع المضارع إلى الماضي: am → was.'},
     {q:'“Open your books.” The teacher told us ____ our books.',o:['open','opening','to open','opened'],a:2,e:'الأمر المنقول: told + object + to + infinitive.'},
     {q:'You ____ be exhausted. You have worked all day.',o:['needn’t','can’t','shouldn’t','must'],a:3,e:'must للتأكد أو الاستنتاج القوي.'},
     {q:'I had my laptop ____ yesterday.',o:['repaired','repair','repairing','to repair'],a:0,e:'صيغة causative: have + object + past participle.'},
     {q:'She asked me where I ____.',o:['live','lived','did live','do live'],a:1,e:'في reported questions نستخدم ترتيب الجملة الخبرية.'},
     {q:'By the time we arrived, the film ____.',o:['starts','has started','had started','was starting'],a:2,e:'الحدث الأسبق في الماضي: Past Perfect.'},
     {q:'The emails ____ every morning.',o:['send','are sending','sent','are sent'],a:3,e:'المضارع البسيط المبني للمجهول: am/is/are + past participle.'},
     {q:'I enjoy ____ English stories.',o:['reading','to read','read','reads'],a:0,e:'enjoy يأتي بعده gerund (V-ing).'},
     {q:'The student ____ won the prize is my friend.',o:['which','who','where','whose'],a:1,e:'who للعاقل في relative clauses.'},
     {q:'This is ____ interesting book I have read.',o:['more','most','the most','the more'],a:2,e:'صيغة التفضيل: the most + adjective.'},
     {q:'They have finished the task, ____?',o:['have they','don’t they','didn’t they','haven’t they'],a:3,e:'الجملة مثبتة، فيأتي tag منفي وبنفس الفعل المساعد.'}
    ];

    EC_QUIZ.push(
      {"q":"They said, “We are ready.” They said that they ____ ready.","o":["were","are","have been","will be"],"a":0,"e":"في الكلام المنقول يرجع المضارع البسيط غالبًا إلى الماضي البسيط: are → were."},
      {"q":"“Don’t touch the switch,” he said to me. He warned me ____ the switch.","o":["not touch","not to touch","to not touching","not touched"],"a":1,"e":"النهي في reported commands: warned/told + object + not to + infinitive."},
      {"q":"Their car is gone and the neighbors saw them leave. They ____ be at home.","o":["must","needn’t","can’t","ought"],"a":2,"e":"can’t للتعبير عن استنتاج قوي بالنفي تدعمه قرائن واضحة: السيارة غير موجودة والجيران رأوهم يغادرون."},
      {"q":"You ____ have told me earlier; now it is too late.","o":["may","must","can","should"],"a":3,"e":"should have + past participle للتعبير عن اللوم أو الندم على شيء لم يحدث."},
      {"q":"Which is a compound adjective?","o":["well-known","very beautiful","more carefully","the most"],"a":0,"e":"well-known صفة مركبة مكونة من كلمتين مرتبطتين بشرطة."},
      {"q":"This is a ____ road, so drive carefully.","o":["highly-quality","high-quality","quality-high","highly quality"],"a":1,"e":"high-quality صفة مركبة صحيحة تصف الاسم road."},
      {"q":"I got my phone ____ last week.","o":["fix","to fix","fixed","fixing"],"a":2,"e":"صيغة get something done هي get + object + past participle."},
      {"q":"The manager got the new system ____ by a specialist last week.","o":["install","installed","installing","to install"],"a":1,"e":"صيغة get something done: got + object + past participle؛ لذلك نستخدم installed."},
      {"q":"“Where have you put my keys?” She asked me where I ____ her keys.","o":["had put","have put","putting","will put"],"a":0,"e":"في السؤال المنقول نستخدم ترتيب الجملة الخبرية، وقد يتحول present perfect إلى past perfect."},
      {"q":"He asked, “Do you speak French?” He asked me ____ French.","o":["do I speak","if I spoke","that I speak","whether do I speak"],"a":1,"e":"أسئلة yes/no المنقولة تبدأ بـ if أو whether ثم ترتيب الجملة الخبرية."},
      {"q":"After she ____ dinner, she watched a film.","o":["has cooked","cooks","had cooked","will cook"],"a":2,"e":"الحدث الأسبق من حدث ماضٍ آخر يأتي غالبًا في past perfect."},
      {"q":"By 8 p.m. yesterday, they ____ for three hours.","o":["will study","have studied","are studying","had been studying"],"a":3,"e":"Past Perfect Continuous يوضح مدة نشاط استمر قبل نقطة محددة في الماضي."},
      {"q":"The bridge ____ in 1998.","o":["was built","built","has building","is build"],"a":0,"e":"الماضي البسيط المبني للمجهول: was/were + past participle."},
      {"q":"The results ____ tomorrow.","o":["will announce","will be announced","announced","are announcing"],"a":1,"e":"المستقبل المبني للمجهول: will be + past participle."},
      {"q":"She decided ____ abroad.","o":["studying","study","to study","studied"],"a":2,"e":"decide يأتي بعده to-infinitive."},
      {"q":"I avoid ____ late for school.","o":["to arrive","arrive","arrived","arriving"],"a":3,"e":"avoid يأتي بعده gerund (V-ing)."},
      {"q":"The woman ____ lives next door is a doctor.","o":["who","which","where","whose"],"a":0,"e":"who ضمير وصل يستخدم للعاقل ويكون فاعلًا في الجملة الموصولة."},
      {"q":"This is the school ____ my mother works.","o":["who","where","which","whose"],"a":1,"e":"where تستخدم للإشارة إلى المكان في relative clauses."},
      {"q":"This exercise is ____ than the last one.","o":["easy","easiest","easier","the easiest"],"a":2,"e":"نستخدم comparative للمقارنة بين شيئين: easier than."},
      {"q":"It was ____ film of the year.","o":["more exciting","most exciting","the exciting","the most exciting"],"a":3,"e":"صيغة التفضيل مع الصفة الطويلة: the most + adjective."},
      {"q":"We are having the school hall ____ for the graduation ceremony.","o":["decorate","decorated","decorating","to decorate"],"a":1,"e":"نستخدم have + object + past participle؛ والمعنى أن جهة أخرى ستتولى تزيين القاعة."},
      {"q":"Let’s go for a walk, ____?","o":["will we","shall we","do we","aren’t we"],"a":1,"e":"السؤال المذيل المعتاد مع Let’s هو shall we."},
      {"q":"He rarely visits us, ____?","o":["is he","doesn’t he","does he","did he"],"a":2,"e":"rarely تحمل معنى النفي، لذلك يأتي السؤال المذيل مثبتًا: does he."},
      {"q":"I am late, ____?","o":["am I","am not I","do I","aren’t I"],"a":3,"e":"الصيغة الشائعة للسؤال المذيل مع I am هي aren’t I."},
      {"q":"The roads are wet this morning after last night’s storm; it ____ rained heavily.","o":["must have","must","should","can"],"a":0,"e":"نستخدم must have + past participle للاستنتاج القوي عن سبب أو حدث وقع في الماضي."},
      {"q":"I was ____ by the ending of the novel.","o":["surprising","surprised","surprise","surprises"],"a":1,"e":"صفة -ed تصف شعور الشخص؛ أما -ing فتصف الشيء الذي يسبب الشعور."},
      {"q":"The students had their science project ____ before the exhibition.","o":["check","checked","checking","to check"],"a":1,"e":"صيغة have something done: had + object + past participle؛ لذلك نستخدم checked."},
      {"q":"“Could you repeat the answer, please?” She asked me ____ the answer.","o":["repeat","repeating","to repeat","repeated"],"a":2,"e":"الطلب المنقول: asked + object + to-infinitive."}
    );
    englishExamBank=EC_QUIZ.slice();
    let ecFlashIndex=0,ecFlashOpen=false,ecQuizSet=[],ecQuizAnswers={};
    function ecRender(){
     const term=$('#ecTerm').value,query=($('#ecSearch').value||'').trim().toLowerCase();
     const units=EC_UNITS.filter(u=>(term==='all'||String(u.t)===term)&&(!query||`${u.name} ${u.ar} ${u.grammar} ${u.lessons.join(' ')}`.toLowerCase().includes(query)));
     $('#ecUnitList').innerHTML=units.map(u=>`<details class="course-unit" data-ec-unit="${u.n}"><summary><input class="course-done" type="checkbox" data-ec-done="${u.n}" ${S.courseDone[u.n]?'checked':''} aria-label="تمت مذاكرة الوحدة ${u.n}"><span><b>Unit ${u.n}: ${esc(u.name)}</b><br><span class="course-muted">${esc(u.ar)} · ${u.t===1?'الترم الأول 2026/2027':'الترم الثاني · مسودة استرشادية غير مؤكدة'}</span></span></summary><div class="course-unit-body"><p><b>Grammar:</b> ${esc(u.grammar)}</p><div>${u.lessons.map(x=>`<span class="course-tag">${esc(x)}</span>`).join('')}</div><p class="course-muted">${u.t===1?'عناوين الوحدات الست الأولى مطابقة لفهرس كتاب الوزارة للترم الأول 2026/2027. أما المحاور الفرعية فهي تقسيم تعليمي مساعد داخل المنصة وليست أسماء دروس حرفية من الكتاب.':'مسودة استرشادية غير مؤكدة: لم تتوفر في هذه المراجعة نسخة كتاب الوزارة الرسمية للترم الثاني 2026/2027 لمطابقة هذه الوحدة وقواعدها؛ لا تعتمدها باعتبارها توزيعًا وزاريًا نهائيًا قبل مراجعة كتاب الوزارة.'}</p><button type="button" class="s" data-ec-open-ministry-book>افتح كتاب الوزارة من مكتبة المنصة</button></div></details>`).join('')||'<div class="empty">لا توجد نتائج مطابقة للبحث.</div>';
     const done=EC_UNITS.filter(u=>S.courseDone[u.n]).length,pct=Math.round(done/12*100),nextUnit=EC_UNITS.find(u=>!S.courseDone[u.n]);$('#ecProgressText').textContent=`${done} من 12 وحدة`;$('#ecProgressPct').textContent=pct+'%';$('#ecProgressBar').style.width=pct+'%';
      $('#ecStudyDashboard').innerHTML='<div class="study-progress-dashboard-counts"><div><b>'+done+'</b><span>وحدات مكتملة</span></div><div><b>'+(EC_UNITS.length-done)+'</b><span>وحدات متبقية</span></div></div>'+(nextUnit?'<div class="study-progress-next"><div><small>الخطوة التالية</small><b>Unit '+nextUnit.n+': '+esc(nextUnit.name)+'</b><span>'+esc(nextUnit.ar)+' · الترم '+(nextUnit.t===1?'الأول':'الثاني')+'</span></div><button class="s" type="button" data-ec-next-unit="'+nextUnit.n+'">ابدأ الوحدة التالية</button></div>':'<div class="study-progress-next is-complete"><div><small>الخطوة التالية</small><b>أحسنت! أنهيت الوحدات الاثنتي عشرة.</b><span>انتقل للمراجعة وحل الاختبارات.</span></div></div>');
     $('#ecGrammarList').innerHTML=EC_GRAMMAR.filter(g=>!query||g.join(' ').toLowerCase().includes(query)).map(g=>`<div class="course-box"><h3>${esc(g[0])}</h3><div class="course-tag" dir="ltr">${esc(g[1])}</div><p>${esc(g[2])}</p><p dir="ltr" class="course-muted"><b>Example:</b> ${esc(g[3])}</p></div>`).join('');
     $('#ecReaderList').innerHTML=EC_READER.map((ch,i)=>`<details class="course-unit"><summary><input class="course-done" type="checkbox" data-ec-reader="${i+1}" ${S.courseDone['r'+(i+1)]?'checked':''} aria-label="تمت مذاكرة الفصل ${i+1}"><span><b>Chapter ${i+1}: ${esc(ch)}</b><br><span class="course-muted">${i<6?'Part 1 — Term 1':'Part 2 — Term 2 · مسودة غير مؤكدة'}</span></span></summary><div class="course-unit-body">${i<6?'فصول الجزء الأول للمراجعة؛ طابق ترتيبها مع نسخة الكتاب التي تدرس منها.':'تنبيه: فصول الجزء الثاني هنا مسودة استرشادية، ولم تتوفر نسخة الوزارة للترم الثاني 2026/2027 للتحقق من ترتيب الفصول وعناوينها.'}<label for="ecReaderNote${i+1}">ملاحظاتك عن الفصل</label><textarea id="ecReaderNote${i+1}" data-reader-note="${i+1}" placeholder="الشخصيات، الأحداث، الكلمات الجديدة، وأسئلة الفصل…">${esc(S.courseWriting.find(x=>x.kind==='reader'&&x.id===i+1)?.answer||'')}</textarea><button class="s" type="button" data-save-reader="${i+1}">احفظ الملاحظات</button></div></details>`).join('');
     $('#ecWordUnit').innerHTML=EC_UNITS.map(u=>`<option value="${u.n}">Unit ${u.n} — ${esc(u.name)}</option>`).join('');
     ecRenderWords();ecRenderWriting();ecRenderChecklist();
    }
    function ecRenderWords(){const words=S.courseWords||[];$('#ecWordList').innerHTML=words.length?words.map((w,i)=>`<div class="course-word-row"><div><div class="course-en">${esc(w.word)}</div><div>${esc(w.meaning)}</div><div class="course-muted">Unit ${w.unit||'—'}</div></div><button class="x" type="button" data-ec-word-del="${i}" aria-label="حذف">×</button></div>`).join(''):'لا توجد كلمات بعد. أضف الكلمات من كتابك لتراجعها ببطاقات.';$('#ecFlashCount').textContent=words.length?`${words.length} كلمة محفوظة`:'ابدأ بإضافة كلماتك';if(words.length){ecFlashIndex%=words.length;ecFlashOpen=false;ecShowFlash()}else $('#ecFlash').textContent='أضف كلمات من الكتاب لتبدأ المراجعة'}
    function ecShowFlash(){const w=S.courseWords[ecFlashIndex];if(!w)return;$('#ecFlash').innerHTML=`<div class="w">${esc(w.word)}</div>${ecFlashOpen?`<div class="a">${esc(w.meaning)}</div>`:'<div class="hint">حاول تفتكر المعنى ثم اضغط أظهر المعنى</div>'}`}
    function ecRenderWriting(){const saved=(S.courseWriting||[]).filter(x=>x.kind==='practice');$('#ecWritingSaved').innerHTML=saved.length?'<h3>إجابات محفوظة</h3>'+saved.slice(-5).reverse().map(x=>`<div class="course-box"><b>${esc(x.type)}</b><p>${esc(x.prompt)}</p><div class="sum">${esc(x.answer)}</div></div>`).join(''):''}
    function ecRenderChecklist(){const items=['راجعت كلمات كل وحدة وتدربت على استخدامها في جمل','راجعت قواعد الوحدات الاثنتي عشرة وحللت عليها','تدربت على قطع Reading واستخراج الفكرة والتفاصيل','كتبت موضوعات Writing وراجعت القواعد والإملاء','تدربت على الترجمة في الاتجاهين','راجعت فصول The Count of Monte Cristo','حللت تدريبات متنوعة وراجعت أخطائي'];$('#ecExamChecklist').innerHTML=items.map((x,i)=>`<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" data-ec-check="${i}" ${S.courseExamChecks[i]?'checked':''} style="width:auto">${x}</label>`).join('')}
    $('#ecSearch').oninput=ecRender;$('#ecTerm').onchange=ecRender;
    document.querySelectorAll('[data-course-jump]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-course-jump]').forEach(x=>x.classList.toggle('active',x===b));$('#'+b.dataset.courseJump).scrollIntoView({behavior:'smooth',block:'start'})});
    document.addEventListener('click',e=>{const nextButton=e.target.closest('[data-ec-next-unit]');if(!nextButton)return;const nextUnit=EC_UNITS.find(u=>String(u.n)===nextButton.dataset.ecNextUnit);if(!nextUnit)return;$('#ecSearch').value='';$('#ecTerm').value='all';ecRender();const target=$('#ecUnitList [data-ec-unit="'+nextUnit.n+'"]');if(target){target.open=true;target.scrollIntoView({behavior:'smooth',block:'center'})}});
    document.addEventListener('change',e=>{if(e.target.dataset.ecDone){S.courseDone[e.target.dataset.ecDone]=e.target.checked;save();ecRender()}if(e.target.dataset.ecReader){S.courseDone['r'+e.target.dataset.ecReader]=e.target.checked;save()}if(e.target.dataset.ecCheck!==undefined){S.courseExamChecks[e.target.dataset.ecCheck]=e.target.checked;save()}});
    document.addEventListener('click',e=>{if(e.target.closest('[data-ec-open-ministry-book]')){if(global.StudyMinistryLibrary&&typeof global.StudyMinistryLibrary.openSubject==='function'){global.StudyMinistryLibrary.openSubject('اللغة الأجنبية الأولى')}else{showAlert('تعذر فتح مكتبة الوزارة حاليًا. حدّث الصفحة وحاول مرة أخرى.')}return}if(e.target.dataset.ecWordDel!==undefined){S.courseWords.splice(+e.target.dataset.ecWordDel,1);save();ecRenderWords()}if(e.target.dataset.saveReader){const id=+e.target.dataset.saveReader,answer=$(`[data-reader-note="${id}"]`).value;const old=S.courseWriting.find(x=>x.kind==='reader'&&x.id===id);if(old)old.answer=answer;else S.courseWriting.push({kind:'reader',id,answer});save();showAlert('تم حفظ ملاحظات الفصل')} });
    $('#ecWordForm').onsubmit=e=>{e.preventDefault();S.courseWords.push({word:$('#ecWord').value.trim(),meaning:$('#ecMeaning').value.trim(),unit:+$('#ecWordUnit').value,known:false});save();e.target.reset();ecRenderWords();showAlert('اتضافت الكلمة لقاموسك')};
    $('#ecFlashShow').onclick=()=>{ecFlashOpen=true;ecShowFlash()};$('#ecFlash').onclick=()=>{ecFlashOpen=!ecFlashOpen;ecShowFlash()};$('#ecFlashNext').onclick=()=>{if(!S.courseWords.length)return;ecFlashIndex=(ecFlashIndex+1)%S.courseWords.length;ecFlashOpen=false;ecShowFlash()};$('#ecFlashKnown').onclick=()=>{if(!S.courseWords.length)return;S.courseWords.splice(ecFlashIndex,1);save();ecRenderWords()};
    $('#ecWritingSave').onclick=()=>{const prompt=$('#ecWritingPrompt').value.trim(),answer=$('#ecWritingAnswer').value.trim();if(!prompt||!answer){$('#ecWritingStatus').textContent='اكتب السؤال وإجابتك أولًا';return}S.courseWriting.push({kind:'practice',type:$('#ecWritingType').value,prompt,answer,date:new Date().toISOString()});save();$('#ecWritingStatus').textContent='تم الحفظ على هذا الجهاز';$('#ecWritingAnswer').value='';ecRenderWriting()};
    $('#ecQuizStart').onclick=()=>{ecQuizSet=[...EC_QUIZ].sort(()=>Math.random()-.5).slice(0,5);ecQuizAnswers={};$('#ecQuizBox').innerHTML=ecQuizSet.map((q,i)=>`<div class="course-question"><b>${i+1}. ${esc(q.q)}</b>${q.o.map((o,j)=>`<label><input type="radio" name="ecq${i}" value="${j}"> <span dir="ltr">${esc(o)}</span></label>`).join('')}<div class="course-feedback" id="ecqf${i}" hidden></div></div>`).join('')+'<button class="p" id="ecQuizSubmit" type="button">صحّح الاختبار</button><div id="ecQuizResult"></div>';$('#ecQuizSubmit').onclick=()=>{let score=0;ecQuizSet.forEach((q,i)=>{const v=document.querySelector(`input[name="ecq${i}"]:checked`),ok=v&&+v.value===q.a;if(ok)score++;const f=$('#ecqf'+i);f.hidden=false;f.textContent=(ok?'صحيح. ':'الإجابة الصحيحة: '+q.o[q.a]+'. ')+q.e});$('#ecQuizResult').innerHTML=`<div class="course-feedback"><b>نتيجتك: ${score} من ${ecQuizSet.length}</b></div>`}};
    
    global.ecRender=ecRender;
    ecRender();
  }
  function getExamQuestions(){
    return englishExamBank.map((q,index)=>({id:'english2027-'+index,subjectId:'english2027',subject:'الإنجليزية 2027',unit:'منهج اللغة الإنجليزية 2026/2027',lesson:'تدريب القواعد',question:q.q,options:q.o.slice(),answer:Number(q.a),explanation:q.e}));
  }
  function getUnitCatalog() {
    return englishUnitCatalog.map(unit => ({
      n: unit.n, t: unit.t, name: unit.name, ar: unit.ar,
      grammar: unit.grammar, lessons: unit.lessons.slice()
    }));
  }
  global.StudyEnglishCourse={init,getExamQuestions,getUnitCatalog};
})(window);
