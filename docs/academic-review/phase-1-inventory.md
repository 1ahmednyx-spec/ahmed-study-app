# Academic content audit — Phase 1

Date: 2026-12-07  
Repository: `1ahmednyx-spec/ahmed-study-app`  
Branch: `audit/academic-content-six-subjects`

## Purpose

This phase begins the detailed academic review of lesson questions, answer keys, and explanations across the six 2026/2027 Thanaweya Amma subjects. This is not a curriculum-index-only check. The current pass combines a structural audit of the stored question records with a first mathematical content correction. It does **not** certify the entire course as academically approved.

## Content inventory inspected

| Content source | Subject | Records inspected |
|---|---|---:|
| `assets/js/features/subject-courses.js` | Arabic | 30 lesson questions |
| same | Chemistry | 17 lesson questions |
| same | Physics | 16 lesson questions |
| same | Biology | 31 lesson questions |
| same | Mathematics | 41 lesson questions |
| `assets/js/features/advanced-question-bank.js` | Six subjects | 15 questions per subject = 90 |
| `assets/js/features/physics-reference.js` | Physics | 27 lesson quizzes across 8 chapters |
| `assets/js/features/english-course.js` | English | 12 in-course grammar questions and a 12-unit catalog |

Total inspected question/quiz records across these sources: **264**. This is a record count, not a count of unique concepts; some topics may overlap between the course lessons and the question bank.

## Automated/structural checks completed

- All 90 advanced-bank records have four answer choices, a valid answer index, and a non-empty explanation.
- No exact duplicate answer choices were found within those 90 advanced-bank questions.
- All 135 lesson-question records in the five subject-course datasets have four non-empty choices, a valid answer index, and non-empty question/explanation fields.
- No exact duplicate choices were found within those 135 lesson questions.
- All 27 Physics Reference quizzes have four choices, valid answer indices, and non-empty explanations.
- The English in-course quiz contains 12 questions. Its unit catalog contains 12 units.

These checks prove that the records are structurally usable. They do **not** prove that every key or explanation is scientifically correct.

## Concrete academic correction made in this phase

File: `assets/js/features/math-memo.js`

1. Added the missing condition (n \ne -1) to the power-rule substitution pattern for integration.
2. Replaced the overly broad solids-of-revolution shortcut `π ∫ |y₁² − y₂²| dx` with the washer-method form `π ∫ (R² − r²) dx`, explicitly requiring correctly identified outer/inner radii and warning that regions crossing the axis must be analyzed and split as needed.

Reason: the absolute difference of squared function values is not a universally valid volume formula when a region crosses the axis of rotation or the radii exchange roles.

## Issues that remain open

1. **Curriculum traceability:** course data generally names a textbook/index as its source but does not attach lesson-level page, unit, or approved-source references. Topic alignment cannot be fully certified from those labels alone.
2. **Arabic:** reading/literature questions that depend on the exact prescribed text need a text-specific source check; generic comprehension advice is not enough to validate a text-dependent answer.
3. **English:** the 12-unit catalog and grammar sequence need to be checked against the actual approved 2026/2027 course content. Some grammar explanations should distinguish a common backshift pattern from an absolute rule.
4. **Mathematics:** after the two corrections above, continue with sign/domain conditions, exceptional cases, and complete worked-solution checks in pure and applied mathematics.
5. **Physics:** the 27 reference quizzes span eight chapters; each numerical answer, unit, sign convention, and explanation still needs an independent calculation/physics review.
6. **Chemistry:** verify electron configurations, oxidation states, equilibrium expressions, electrochemistry, organic reactions, and any stated exceptions question by question.
7. **Biology:** verify terminology, sequence of biological processes, hormonal/immunological exceptions, and the exact scope expected by the 2026/2027 course.
8. **Overlap and ambiguity:** run a semantic duplicate check and inspect whether any distractor could also be defensible under a different interpretation.

## Acceptance rule for the full review

A question is approved only when its curriculum placement is traceable, the stem is unambiguous, exactly one option is defensibly correct, the answer key matches, and the explanation is independently checked. A structurally valid question remains **pending academic review** until those conditions are met.

## Next pass

Proceed subject by subject, beginning with the highest-risk calculation-heavy material: Mathematics and Physics. Then Chemistry, Biology, English, and Arabic. Record every change with the original question identifier and a reason; do not silently replace a question merely to make the checklist pass.


## المرحلة الثانية — التدقيق العلمي التفصيلي (الرياضيات والفيزياء)

تاريخ التنفيذ: 2026-12-07

### الرياضيات
- تمت مراجعة 15 سؤالًا في بنك الأسئلة الموسع و41 سؤالًا في تدريبات دروس الرياضيات، بإجمالي 56 سجل سؤال، من حيث خطوات الحل والنتيجة ومفتاح الإجابة.
- النتائج الحسابية التي جرى التحقق منها صحيحة: مفكوك ذات الحدين، التوافيق، مقياس العدد المركب، ديموافر، المسافة في الفراغ، الضرب القياسي والاتجاهي، الاشتقاق البارامتري، المشتقات العليا، اللوغاريتمات، الدوال الأسية، التزايد، التكامل المحدد، العزوم، وقانون نيوتن الثاني.
- تمت مراجعة مذكرة الرياضيات المعدلة في الفرع، بما فيها شروط قاعدة التكامل وأحجام الدوران، ولم يظهر خطأ حسابي جديد ضمن البنود المفحوصة.
- لا تعني هذه النتيجة اعتماد مطابقة المنهج الرسمي أو استنفاد كل صور المسائل؛ فهي تخص السجلات المذكورة فقط.

### الفيزياء
- تمت مراجعة 15 سؤالًا من بنك الفيزياء الموسع و16 سؤالًا من تدريبات دروس الفيزياء و18 اختبارًا قصيرًا في مرجع الفيزياء، بإجمالي 49 سجل سؤال/اختبار، والتحقق من صحة الإجابات والتفسيرات الحسابية والمفاهيمية الظاهرة.
- تم تدقيق أمثلة التيار والمقاومة والتوالي والتوازي والمقاومة الداخلية وقانون العقدة والقوة المغناطيسية وأجهزة القياس وقانون فاراداي والحث الذاتي والمحول والتيار المتردد والفوتونات والتأثير الكهروضوئي والأطياف والليزر وأشباه الموصلات.
- تحسينات تحريرية علمية أضيفت إلى مرجع الفيزياء: تحديد شروط صيغة القوة الدافعة الحركية والزاوية المستخدمة فيها، والتمييز بين زاوية الفيض وزاوية الحركة، والتصريح بأن علاقات القيمة الفعالة المذكورة تخص الإشارات الجيبية.
- لم يُعثر في العينة المفحوصة على مفتاح إجابة خاطئ، لكن يلزم استكمال مطابقة توزيع الموضوعات وحدود المنهج 2026/2027 مع مرجع رسمي موثوق قبل وصف المادتين بأنهما معتمدتان بالكامل.

### حدود هذه المرحلة
- ما زالت الكيمياء والأحياء واللغة الإنجليزية واللغة العربية بحاجة إلى التدقيق العلمي التفصيلي نفسه.
- لا يُعد فحص بنية السؤال أو صحة الحساب وحدهما دليلًا على صحة كل ادعاء أو على مطابقة المنهج الرسمي.


### الكيمياء — التدقيق العلمي التفصيلي الأولي

تاريخ التنفيذ: 2026-12-07

- تمت مراجعة 15 سؤالًا من بنك الأسئلة الموسع و17 سؤالًا من اختبارات دروس الكيمياء، أي 32 سجل سؤال.
- شملت المراجعة التوزيع الإلكتروني للكروم والنحاس، تعريف وخواص العناصر الانتقالية، التحليل الكيفي والكمي والمعايرة، سرعة التفاعل والاتزان والعامل الحفاز، الأكسدة والاختزال والخلايا الجلفانية والتحليل الكهربي، والهيدروكربونات والتصاوغ وتفاعلات الألكينات والمجموعات الوظيفية.
- مفاتيح الإجابات والتفسيرات التي فُحصت متوافقة مع المفاهيم الكيميائية الأساسية؛ لم يظهر خطأ علمي مباشر في هذه العينة.
- لا تزال مراجعة المسائل الحسابية التفصيلية والمعادلات الموزونة وشروط التفاعلات وتغطية جميع أجزاء المنهج الرسمي 2026/2027 مطلوبة قبل الاعتماد النهائي.


### الأحياء — التدقيق العلمي التفصيلي الأولي

تاريخ التنفيذ: 2026-12-07

- تمت مراجعة 15 سؤالًا من بنك الأسئلة الموسع و31 سؤالًا من اختبارات الدروس، بإجمالي 46 سجل سؤال.
- شملت العينة الدعامة والحركة وانزلاق الأكتين والميوسين، الغدد الصماء ومستقبلات الهرمونات والتغذية الراجعة والأنسولين، الإباضة والإخصاب ومراحل النمو المبكر، المناعة الفطرية والنشطة والسلبية وخلايا الذاكرة، DNA وRNA وتضاعف DNA والنسخ والترجمة، وانتقال الطاقة في السلاسل الغذائية.
- مفاتيح الإجابات والتفسيرات التي فُحصت صحيحة في نطاق المفاهيم الأساسية الواردة؛ لم يظهر تعارض مباشر في هذه العينة.
- ما زال مطلوبًا تدقيق أسئلة الوراثة والحسابات/الرسوم إن وجدت، ومطابقة جميع الموضوعات والتفاصيل مع المنهج الرسمي 2026/2027 قبل الاعتماد النهائي.


### اللغة الإنجليزية — التدقيق العلمي التفصيلي الأولي

تاريخ التنفيذ: 2026-12-07

- تمت مراجعة 15 سؤالًا من بنك الأسئلة الموسع و36 سؤالًا في أسئلة دورة الإنجليزية، بإجمالي 51 سجل سؤال.
- شملت المراجعة الأزمنة، الكلام المنقول، الأوامر والأسئلة المنقولة، المبني للمعلوم والمجهول، gerund/infinitive، relative clauses، المقارنة والتفضيل، causative، modal deduction، tag questions، وقواعد past perfect.
- تم العثور على سؤال استنتاج بصياغة غير محكمة: «الأضواء مطفأة ولا أحد يجيب» لا تكفي وحدها للجزم بأن الأشخاص ليسوا في المنزل. عُدّل المثال ليقدم قرائن أوضح (السيارة غير موجودة والجيران شاهدوهم يغادرون)، مع الإبقاء على الإجابة الصحيحة «can't».
- بقية المفاتيح والتفسيرات التي فُحصت متوافقة مع قواعد اللغة الإنجليزية الأساسية.
- فهرس الوحدات نفسه يوضح أن عناوين المحاور إرشادية وليست قائمة رسمية؛ لذا تظل مطابقة كلمات ونصوص وامتحانات منهج 2026/2027 مطلوبة على مرجع موثوق.


### اللغة العربية — التدقيق العلمي التفصيلي الأولي

تاريخ التنفيذ: 2026-12-07

- تمت مراجعة 15 سؤالًا من بنك الأسئلة الموسع و30 سؤالًا من تدريبات دروس العربية، بإجمالي 45 سجل سؤال.
- شملت المراجعة النحو (النواسخ، علامات الإعراب، الفعل المضارع، الهمزة، الأوزان الصرفية)، البلاغة (التشبيه والاستعارة والكناية والصورة وأثرها)، الأدب (الإحياء والديوان وأبولو والمهجر والاتجاه الواقعي)، القراءة والحجاج، والقصة والسيرة الذاتية.
- مفاتيح الإجابات والتفسيرات التي فُحصت متسقة مع القواعد والمفاهيم الأساسية؛ لم يظهر خطأ مباشر في العينة.
- يلزم استكمال التحقق من النصوص الأدبية المقررة وأسماء الفصول والموضوعات الفعلية في منهج 2026/2027؛ الأسئلة الحالية عامة في عدد من المواضع ولا تكفي وحدها لإثبات تغطية المنهج.


## المرحلة الثالثة — مطابقة هيكل المحتوى مع مراجع 2026/2027

تاريخ التنفيذ: 2026-12-07

### نتائج المطابقة التي أمكن إثباتها

1. **الرياضيات التطبيقية:** تمت مطابقة أسماء الوحدات والموضوعات في ملف المنصة مع فهرس كتاب الرياضيات التطبيقية الرسمي 2026/2027. الفهرس الرسمي يذكر الاستاتيكا (العزوم، القوى المستوية، الاتزان، الازدواجات) والديناميكا (الحركة في خط مستقيم، تطبيقات قوانين نيوتن، الأجسام متغيرة الكتلة أو العجلة، الأجسام المتصلة، الدفع، الشغل، الطاقة، القدرة). هذه الموضوعات موجودة في محتوى المنصة، لكن بعضها موزع على وحدات إضافية متداخلة، لذلك يلزم توحيد ترتيبها وإزالة التكرار قبل اعتبار الخريطة النهائية معتمدة.
2. **الكيمياء:** هيكل المنصة يتكون من خمسة أبواب: العناصر الانتقالية، التحليل الكيميائي، الاتزان الكيميائي، الكيمياء الكهربية، والكيمياء العضوية. هذا الهيكل متوافق مع هيكل الكتاب ذي الأبواب الخمسة الذي ظهر في مرجع الكتاب للعام 2026/2027. المطابقة هنا على مستوى الأبواب فقط، وليست اعتمادًا لكل درس أو جزئية.
3. **الأحياء:** فهرس الكتاب المتاح القابل للفحص يعرض سبعة فصول هي نفسها عناوين الفصول السبعة الموجودة في المنصة. لكن النسخة التي أمكن استخراج محتوياتها تحمل سنة 2025/2026، لذلك لا يجوز استخدامها وحدها لإثبات مطابقة طبعة 2026/2027.

### نقاط لم يمكن اعتمادها بعد

- **الفيزياء:** ملف المنصة يعرض وحدتين و16 عنوان درس، لكن لم تتوفر في جلسة الفحص نسخة مفهرسة قابلة لاستخراج فهرس كتاب الفيزياء العربي 2026/2027. وجود رابط الكتاب الرسمي في قائمة كتب العام لا يثبت وحده تطابق عناوين الدروس.
- **الرياضيات البحتة:** أمكن فحص كتاب الرياضيات التطبيقية 2026/2027، لكن لم يتوفر فهرس قابل للاستخراج لكتاب الرياضيات البحتة العربي من النسخة الحالية. لذلك تبقى مطابقة موضوعات الجبر والهندسة الفراغية والتفاضل والتكامل مؤقتة.
- **اللغة الإنجليزية:** الملف الموجود في المنصة يحتوي على 12 وحدة، ست للوحدة الأولى وست للوحدة الثانية، مع عناوين للوحدات الأولى تطابق فهرس نسخة إنجليزية أقدم أمكن فحصها. لكن النسخة المفهرسة التي أمكن قراءتها تحمل سنة 2025/2026، أما رابط كتاب 2026/2027 في قائمة الكتب فلم تتوفر محتوياته النصية في جلسة الفحص. لذلك لا نعتمد الوحدات 7–12 أو قواعدها على أنها مطابقة رسميًا قبل فحص كتاب العام الحالي.
- **اللغة العربية:** أسماء موضوعات المنصة موزعة على القراءة والأدب والبلاغة والنحو والقصة، لكن لم تتوفر نسخة مفهرسة من فهرس كتاب اللغة العربية 2026/2027 تسمح بإثبات أن كل نص أو موضوع مقرر في العام الحالي. ويجب كذلك مطابقة القصة «الأيام» مع نسخة 2026/2027 المخصصة لها، وعدم الاكتفاء باسم العمل وحده.

### ملاحظة تنظيمية على الرياضيات
- توجد موضوعات متشابهة موزعة بين وحدات الرياضيات التطبيقية الأساسية ووحدات «استكمال موضوعات...»؛ ومن أمثلتها القوى المستوية والاتزان، والازدواج المحصل، وحركة الأجسام المتصلة، والشغل والطاقة والقدرة.
- لا نحذف أي درس الآن قبل تحديد ما إذا كان تكرارًا في العرض أم تدريبًا مستقلًا مقصودًا. المطلوب في الخطوة القادمة بناء خريطة ربط (موضوع رسمي ← درس المنصة ← سؤال/اختبار) ثم معالجة التكرار مع الحفاظ على التدريبات.

### القرار الأكاديمي لهذه المرحلة
- تم إثبات تطابق هيكل الرياضيات التطبيقية على مستوى الفهرس.
- تم إثبات تطابق هيكل أبواب الكيمياء على مستوى الفهرس.
- بقية المواد، وكذلك التفاصيل الداخلية لكل مادة، تظل «قيد المطابقة» ولا تحمل ختم اعتماد نهائي.
- لا يُنسخ نص الكتاب المدرسي إلى المنصة؛ يستخدم المرجع الرسمي للتحقق من العناوين والنطاق العلمي، وتبقى الشروحات والأسئلة بصياغة أصلية.


### تصحيح إحصاء السجلات بعد إعادة العد الآلي

أُعيد العد من ملفات الفرع مباشرة باستخدام عدّ أسطر سجلات الدروس، ومفاتيح أسئلة البنك، وحقول الأسئلة في ملفات الدورة والمرجع؛ لأن بعض السجلات تستخدم علامات اقتباس مزدوجة وأخرى مفردة.

| المادة | بنك الأسئلة الموسع | أسئلة/تدريبات الدروس والدورة | اختبارات مرجع الفيزياء | الإجمالي |
|---|---:|---:|---:|---:|
| العربية | 15 | 30 | — | 45 |
| الإنجليزية | 15 | 36 | — | 51 |
| الرياضيات | 15 | 41 | — | 56 |
| الكيمياء | 15 | 17 | — | 32 |
| الفيزياء | 15 | 16 | 18 | 49 |
| الأحياء | 15 | 31 | — | 46 |
| **الإجمالي** | **90** | **171** | **18** | **279** |

هذا الجدول يعدّ سجلات الأسئلة والاختبارات الموجودة في الملفات، وليس عدد الأسئلة الفريدة؛ وقد تتكرر بعض المفاهيم بين بنك الأسئلة وتدريبات الدروس. لذلك لا يجوز جمعه على أنه 279 سؤالًا فريدًا.


### إجراء تصحيحي داخل واجهة الإنجليزية

- لأن قائمة الكتب الرسمية التي أمكن فحصها تعرض كتب الترم الأول فقط، ولا تعرض بعد كتاب الترم الثاني للعام 2026/2027، أُضيف تنبيه ظاهر على وحدات الإنجليزية 7–12 في المنصة بأنها **مسودة استرشادية غير مؤكدة** وليست محتوى رسميًا مثبتًا.
- لم تُحذف الوحدات؛ أُبقيت كي لا نفقد العمل الموجود، مع منع عرضها على أنها مطابقة للمنهج قبل التحقق من كتاب الترم الثاني.
