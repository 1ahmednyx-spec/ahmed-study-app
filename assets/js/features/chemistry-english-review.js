/* Independent Chemistry and English 2027 revision references.
 * Content is based only on the two user-provided reference PDFs.
 */
(function (global) {
  'use strict';
  const CHEM = [
    {title:'الباب الأول: العناصر الانتقالية',points:[
      'السلسلة الانتقالية الأولى تمتد من السكانديوم Sc (21) إلى الخارصين Zn (30).',
      'التوزيع العام: [Ar] 4s¹⁻² 3d¹⁻¹⁰، مع استثناء الكروم [Ar] 4s¹ 3d⁵ والنحاس [Ar] 4s¹ 3d¹⁰.',
      'عند تكوين الأيونات تُفقد إلكترونات 4s قبل 3d.',
      'العزم المغناطيسي التقريبي: μ = √(n(n + 2)) BM؛ حيث n عدد الإلكترونات المفردة.',
      'Fe³⁺: توزيعه [Ar] 3d⁵ وله خمسة إلكترونات مفردة، لذلك هو بارامغناطيسي.',
      'تنبيه المرجع: Zn وCu وHg تُذكر كعناصر غير انتقالية وفق امتلاء المستوى d في الحالات الشائعة.'
    ],quiz:{q:'ما توزيع Fe³⁺ وعدد إلكتروناته المفردة؟',o:['[Ar] 3d⁶ — 4','[Ar] 3d⁵ — 5','[Ar] 4s² 3d³ — 3','[Ar] 3d¹⁰ — 0'],a:1,why:'يفقد الحديد إلكتروني 4s وإلكترونًا من 3d؛ فيتبقى [Ar] 3d⁵.'}},
    {title:'الباب الثاني: التحليل الكيميائي',points:[
      'التحليل الوصفي يحدد نوع المكونات، والتحليل الكمي يحدد كميتها أو تركيزها.',
      'عدد المولات: n = m / Mt، والكتلة بالجرام والكتلة المولية g/mol.',
      'المولارية: M = n / V، ويجب أن يكون الحجم باللتر عند حساب المولات.',
      'قانون المعايرة: (Ma × Va) / na = (Mb × Vb) / nb؛ حدّد معاملات الحمض والقاعدة من المعادلة الموزونة.',
      'إذا كان حجما طرفي المعايرة بالمليلتر فيمكن استخدامهما معًا دون تحويل.'
    ],quiz:{q:'تعادل 20 mL من HCl تركيزه 0.1 M مع 25 mL من NaOH. ما تركيز NaOH؟',o:['0.04 M','0.08 M','0.10 M','0.125 M'],a:1,why:'التفاعل بنسبة 1:1؛ Mb = (0.1 × 20) / 25 = 0.08 M.'}},
    {title:'الباب الثالث: الاتزان الكيميائي',points:[
      'الاتزان الديناميكي يحدث عندما تتساوى سرعتا التفاعل الطردي والعكسي وتثبت التركيزات.',
      'Kc = حاصل ضرب تراكيز النواتج مرفوعة لمعاملاتها على حاصل ضرب تراكيز المتفاعلات مرفوعة لمعاملاتها؛ لا تُدرج المواد الصلبة والسوائل النقية.',
      'يتغير Kc بتغير درجة الحرارة فقط. زيادة الضغط تزيح الاتزان نحو جانب مولات الغاز الأقل.',
      'لحمض ضعيف: [H⁺] ≈ √(Ka × Ca). وعند 25°C: Kw = [H⁺][OH⁻] = 10⁻¹⁴.',
      'pH = −log[H⁺] و pOH = −log[OH⁻]، ومجموعهما 14 عند 25°C.',
      'في Ag₂SO₄ إذا كانت الذوبانية s: [Ag⁺] = 2s و[SO₄²⁻] = s، لذلك Ksp = 4s³.'
    ],quiz:{q:'محلول HCl تركيزه 0.01 M وتام التأين. قيمة pH؟',o:['1','2','7','12'],a:1,why:'[H⁺] = 10⁻² M، إذن pH = 2.'}},
    {title:'الباب الرابع: الكيمياء الكهربية',points:[
      'الخلية الجلفانية تحول الطاقة الكيميائية إلى كهربية تلقائيًا: الأنود سالب وتحدث عنده أكسدة، والكاثود موجب ويحدث عنده اختزال.',
      'في الخلية الإلكتروليتية: الأنود موجب والكاثود سالب؛ وتظل الأكسدة عند الأنود والاختزال عند الكاثود.',
      'القوة الدافعة: EMF = جهد أكسدة الأنود + جهد اختزال الكاثود؛ والتفاعل تلقائي إذا كانت EMF موجبة.',
      'كمية الكهرباء: Q = I × t، بوحدة الكولوم؛ الزمن بالثواني.',
      'ثابت فاراداي ≈ 96500 C لكل مكافئ جرامي. كتلة الترسيب: m = (Q × الكتلة المولية) / (96500 × التكافؤ).'
    ],quiz:{q:'في الخلية الجلفانية أين تحدث الأكسدة؟',o:['الكاثود الموجب','الأنود السالب','الكاثود السالب','في القنطرة الملحية'],a:1,why:'الأكسدة تحدث دائمًا عند الأنود، ويكون سالبًا في الخلية الجلفانية.'}},
    {title:'الباب الخامس: الكيمياء العضوية',points:[
      'الألكانات: CₙH₂ₙ₊₂؛ الألكينات: CₙH₂ₙ؛ الألكاينات: CₙH₂ₙ₋₂.',
      'الكحولات والإيثرات: CₙH₂ₙ₊₂O؛ مجموعة الكحول −OH ومجموعة الإيثر −O−.',
      'الأحماض الكربوكسيلية والإسترات الأحادية المشبعة: CₙH₂ₙO₂؛ المجموعتان −COOH و−COO−.',
      'قاعدة ماركوفنيكوف: في إضافة متفاعل غير متماثل إلى ألكين غير متماثل، يضاف H إلى ذرة الكربون الأكثر حملًا للهيدروجين.',
      'في التحويلات العضوية ابدأ من المتفاعل أو ارجع خطوة من الناتج، وميّز بين المتشابهات الجزيئية.',
      'الفينول تتصل فيه −OH مباشرة بحلقة البنزين، وله صفة حمضية أعلى من الكحولات ويتفاعل مع NaOH.'
    ],quiz:{q:'ما الصيغة العامة للألكاينات؟',o:['CₙH₂ₙ₊₂','CₙH₂ₙ','CₙH₂ₙ₋₂','CₙH₂ₙO₂'],a:2,why:'الألكاينات تحتوي رابطة ثلاثية وصيغتها العامة CₙH₂ₙ₋₂.'}}
  ];
  const ENG = [
    {title:'أولًا: الأزمنة الأساسية والروابط الزمنية',points:[
      'Present Simple: الحقائق والعادات والجداول الثابتة. Present Continuous: حدث يحدث الآن أو ترتيب مستقبلي.',
      'Past Simple: حدث انتهى في الماضي. Past Continuous: حدث كان مستمرًا وقطعه حدث آخر.',
      'Present Perfect: have/has + p.p. لربط الماضي بالحاضر دون تحديد وقت ماضٍ. Present Perfect Continuous: have/has been + V-ing للتركيز على الاستمرار.',
      'Past Perfect: had + p.p. للحدث الأسبق من حدث ماضٍ آخر.',
      'أفعال مثل know وbelieve وown وbelong وunderstand غالبًا لا تأتي في الأزمنة المستمرة بمعناها الثابت.'
    ],quiz:{q:'By the time we arrived, the train ____.',o:['left','had left','has left','leaves'],a:1,why:'مغادرة القطار حدثت قبل الوصول؛ لذلك نستخدم Past Perfect.'}},
    {title:'ثانيًا: المبني للمجهول والشرط والكلام المنقول',points:[
      'Passive Voice: نبدأ بالمفعول، ثم be في زمن الجملة الأصلية، ثم التصريف الثالث p.p.',
      'First Conditional: If + Present Simple, will/can/may + infinitive؛ احتمال حقيقي.',
      'Second Conditional: If + Past Simple, would/could/might + infinitive؛ افتراض غير حقيقي في الحاضر.',
      'Third Conditional: If + had + p.p., would/could/might have + p.p.؛ افتراض أو ندم على الماضي.',
      'Reported Speech: عند فعل قول ماضٍ مثل said/told نرجع الزمن خطوة عند الحاجة ونغير الضمائر وظروف الزمان والمكان.',
      'said لا يأخذ مفعولًا مباشرًا بالطريقة نفسها؛ أما told فيأتي بعده مفعول.'
    ],quiz:{q:'If she had studied harder, she ____ the exam.',o:['will pass','would pass','would have passed','passes'],a:2,why:'هذه الحالة الثالثة: If + had + p.p. ثم would have + p.p.'}},
    {title:'ثالثًا: القراءة والترجمة وكتابة المقال',points:[
      'Translation: اقرأ الجملة كاملة وافهم معناها قبل الترجمة؛ تجنب الترجمة الحرفية للتعبيرات الاصطلاحية.',
      'Essay Writing: ابدأ بـ Introduction تتضمن تمهيدًا وthesis statement، ثم Body paragraphs بأفكار وأمثلة داعمة، ثم Conclusion.',
      'Reading Comprehension: استخرج الكلمات المفتاحية، وحدد الفكرة العامة والتفاصيل والاستنتاج من السياق.',
      'لا تختر في سؤال القطعة إجابة غير مذكورة أو تتعارض مع مضمون الفقرة.'
    ],quiz:{q:'ما الترتيب الأنسب لبناء المقال؟',o:['Conclusion ثم Introduction ثم Body','Introduction ثم Body ثم Conclusion','Body فقط','أمثلة دون مقدمة أو خاتمة'],a:1,why:'المقال المنظم يتكون من مقدمة ثم فقرات داعمة ثم خاتمة.'}}
  ];
  function init({state,save}) {
    const S=state;
    S.referenceReviewDone=S.referenceReviewDone||{};
    const render=(id,data,key)=> {
      const root=document.getElementById(id); if(!root)return;
      const done=S.referenceReviewDone[key]||{};
      root.innerHTML=`<div class="course-hero"><h2>${key==='chem'?'مراجعة الكيمياء — منهج مصر 2027':'مراجعة اللغة الإنجليزية — منهج مصر 2027'}</h2><p>مراجعة مركزة مبنية على المرجع المرفق: أهم الأفكار والقوانين والأمثلة التدريبية.</p><p class="course-muted">علّم كل باب أو محور بعد مراجعته، ثم اختبر فهمك في الأسئلة القصيرة.</p></div><div class="panel"><div class="row"><b>تقدم المراجعة</b><b data-review-count>${Object.values(done).filter(Boolean).length} / ${data.length}</b></div><div class="course-meter"><span data-review-bar style="width:${Math.round(Object.values(done).filter(Boolean).length/data.length*100)}%"></span></div></div><div class="course-grid">${data.map((item,i)=>`<details class="course-unit" open><summary><b>${i+1}. ${item.title}</b></summary><div class="course-unit-body"><ul>${item.points.map(p=>`<li>${p}</li>`).join('')}</ul><label><input type="checkbox" data-review-done="${i}" ${done[i]?'checked':''} style="width:auto"> أتممت مراجعة هذا الجزء</label><div class="course-question"><b>اختبر نفسك: ${item.quiz.q}</b>${item.quiz.o.map((o,j)=>`<label><input type="radio" name="${key}-q${i}" value="${j}" style="width:auto"> ${o}</label>`).join('')}<button type="button" class="s" data-review-check="${i}">تحقق من الإجابة</button><p class="course-feedback" data-review-feedback="${i}" hidden></p></div></div></details>`).join('')}</div>`;
      root.addEventListener('change',e=>{if(e.target.matches('[data-review-done]')){done[e.target.dataset.reviewDone]=e.target.checked;S.referenceReviewDone[key]=done;save();root.querySelector('[data-review-count]').textContent=Object.values(done).filter(Boolean).length+' / '+data.length;root.querySelector('[data-review-bar]').style.width=Math.round(Object.values(done).filter(Boolean).length/data.length*100)+'%';}});
      root.addEventListener('click',e=>{const b=e.target.closest('[data-review-check]');if(!b)return;const i=+b.dataset.reviewCheck,q=data[i].quiz,selected=root.querySelector(`input[name="${key}-q${i}"]:checked`),f=root.querySelector(`[data-review-feedback="${i}"]`);f.hidden=false;f.textContent=!selected?'اختَر إجابة أولًا.':(+selected.value===q.a?'إجابة صحيحة. ':'الإجابة الصحيحة: '+q.o[q.a]+'. ')+q.why;});
    };
    const chemistry=document.getElementById('chemistry2027');
    if(chemistry&&!document.getElementById('chemistryReferenceReview')){const node=document.createElement('div');node.id='chemistryReferenceReview';chemistry.appendChild(node);}
    const english=document.getElementById('english2027');
    if(english&&!document.getElementById('englishReferenceReview')){const node=document.createElement('div');node.id='englishReferenceReview';english.appendChild(node);}
    render('chemistryReferenceReview',CHEM,'chem');
    render('englishReferenceReview',ENG,'eng');
  }
  global.StudyReferenceReviews={init};
})(window);
