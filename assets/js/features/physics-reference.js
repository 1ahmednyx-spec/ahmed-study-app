/* Ahmed Study Platform — Physics 2027 detailed reference
 * Original learning support based on the user-provided Physics Reference (Egypt 2027) PDF; no Ministry textbook is used.
 */
(function () {
  'use strict';
  const lessons = [
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الأول: التيار الكهربي وقانون أوم وقانونا كيرشوف',title:'التيار الكهربي وقانون أوم',idea:'التيار ببساطة هو كمية الشحنة اللي بتعدّي من مقطع السلك في كل ثانية. وقانون أوم بيربط بين فرق الجهد والتيار والمقاومة بشرط ثبات درجة الحرارة والظروف الفيزيائية.',laws:['I = Q / t = N e / t','Q = I × t','V = W / Q','V = I × R','R = V / I'],symbols:'I شدة التيار (A)، Q الشحنة (C)، t الزمن (s)، N عدد الإلكترونات، e مقدار شحنة الإلكترون (C)، V فرق الجهد (V)، W الشغل (J)، R المقاومة (Ω).',use:'لو السؤال فيه شحنة وزمن وبيطلب التيار استخدم I=Q/t. ولو فيه قيمتين من V وI وR استخدم قانون أوم لإيجاد الثالثة.',example:'مرت شحنة 12 C خلال 3 s في موصل مقاومته 4 Ω. احسب شدة التيار وفرق الجهد.',steps:['I = Q/t = 12/3 = 4 A.','V = IR = 4×4 = 16 V.','إذن شدة التيار 4 A وفرق الجهد 16 V.'],ideas:['حوّل الدقائق إلى ثواني قبل التعويض.','حوّل mC إلى C: كل 1 mC = 10⁻³ C.','لو رسم العلاقة V مع I خط مستقيم يمر بالأصل، ميله يساوي R.'],quiz:{q:'مرت شحنة 20 C خلال 5 s. شدة التيار تساوي؟',o:['2 A','4 A','5 A','100 A'],a:1,why:'I=Q/t=20/5=4 A.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الأول: التيار الكهربي وقانون أوم وقانونا كيرشوف',title:'المقاومة النوعية والتوصيلية',idea:'مقاومة السلك بتعتمد على طوله وسمكه ونوع المادة. السلك الأطول مقاومته أكبر، والسلك الأسمك مقاومته أقل.',laws:['R = ρ L / A','A = π r²','σ = 1 / ρ'],symbols:'ρ المقاومة النوعية (Ω·m)، L الطول بالمتر، A مساحة المقطع (m²)، r نصف القطر بالمتر، σ التوصيلية (S/m).',use:'استخدم R=ρL/A لما السؤال يغير طول السلك أو مساحة مقطعه أو نوع المادة. لو معطى نصف القطر احسب المساحة الأول.',example:'سلك مقاومته 8 Ω. زاد طوله للضعف مع ثبات المادة ومساحة المقطع. أوجد مقاومته الجديدة.',steps:['عند ثبات ρ وA: المقاومة تتناسب طرديًا مع الطول.','الطول اتضاعف، إذن المقاومة تتضاعف.','R الجديدة = 2×8 = 16 Ω.'],ideas:['لو نصف القطر اتضاعف، المساحة تزيد 4 مرات؛ المقاومة تقل للربع.','لو الطول زاد 3 مرات والمساحة قلت للنصف، المقاومة تزيد 6 مرات.','راجع وحدات الطول والمساحة قبل التعويض.'],quiz:{q:'إذا تضاعف نصف قطر السلك مع ثبات طوله ومادته، فمقاومته تصبح؟',o:['ضعفها','نصفها','ربعها','أربعة أمثالها'],a:2,why:'A تتناسب مع r²؛ مضاعفة نصف القطر تجعل المساحة أربعة أمثالها، والمقاومة تقل للربع.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الأول: التيار الكهربي وقانون أوم وقانونا كيرشوف',title:'توصيل المقاومات على التوالي والتوازي',idea:'في التوالي المقاومات ورا بعض في مسار واحد، فالتيار واحد والجهد بيتوزع. في التوازي كل مقاومة في فرع، فالجهد واحد والتيار بيتوزع.',laws:['توالي: Req = R₁ + R₂ + …','توازي: 1/Req = 1/R₁ + 1/R₂ + …','لمقاومتين توازي: Req = (R₁R₂)/(R₁+R₂)'],symbols:'Req المقاومة المكافئة، وكل المقاومات بوحدة الأوم (Ω).',use:'بص على شكل الدائرة: لو نفس التيار لازم يعدّي في كل مقاومة فهي توالي. لو الأطراف متصلة بنفس النقطتين فهي توازي.',example:'مقاومتان 6 Ω و3 Ω موصلتان على التوازي. احسب المقاومة المكافئة.',steps:['Req = (R₁R₂)/(R₁+R₂).','Req = (6×3)/(6+3) = 18/9.','Req = 2 Ω.'],ideas:['في التوالي: Req أكبر من أكبر مقاومة منفردة.','في التوازي: Req أصغر من أصغر مقاومة في الفروع.','بعد إيجاد Req ارجع لقانون أوم لإيجاد التيار الكلي.'],quiz:{q:'مقاومتان 4 Ω و8 Ω على التوالي. المقاومة المكافئة؟',o:['2.67 Ω','4 Ω','8 Ω','12 Ω'],a:3,why:'في التوالي نجمع المقاومات: 4+8=12 Ω.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الأول: التيار الكهربي وقانون أوم وقانونا كيرشوف',title:'القوة الدافعة والمقاومة الداخلية',idea:'البطارية مش مثالية؛ جواها مقاومة داخلية. لما تسحب تيار، جزء من جهد البطارية بيضيع داخلها، فيبقى الجهد على أطرافها أقل أثناء التفريغ.',laws:['I = E / (R + r)','V = E − I r','E = V + I r'],symbols:'E القوة الدافعة الكهربية (V)، r المقاومة الداخلية (Ω)، R المقاومة الخارجية (Ω)، I التيار (A)، V الجهد الطرفي (V).',use:'لو السؤال ذكر مقاومة داخلية للبطارية، ضيفها للمقاومة الخارجية عند حساب التيار الكلي.',example:'بطارية قوتها الدافعة 12 V ومقاومتها الداخلية 1 Ω موصلة بمقاومة خارجية 5 Ω. احسب التيار والجهد الطرفي.',steps:['المقاومة الكلية = 5+1 = 6 Ω.','I = E/(R+r) = 12/6 = 2 A.','V = E−Ir = 12−2×1 = 10 V.'],ideas:['أثناء التفريغ V أقل من E.','عند عدم مرور تيار تقريبًا، الجهد الطرفي يساوي القوة الدافعة تقريبًا.','فرّق بين r الداخلية وR الخارجية.'],quiz:{q:'بطارية E=10 V وr=2 Ω موصلة بمقاومة 3 Ω. التيار؟',o:['1 A','2 A','3 A','5 A'],a:1,why:'I=10/(3+2)=2 A.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الأول: التيار الكهربي وقانون أوم وقانونا كيرشوف',title:'قانونا كيرشوف',idea:'قانون العقدة بيقول إن الشحنة اللي داخلة نقطة لازم تساوي الشحنة اللي خارجة منها. قانون الحلقة بيقول إن الطاقة محفوظة وإجمالي تغيرات الجهد في مسار مقفول يساوي صفر.',laws:['عند العقدة: ΣI الداخلة = ΣI الخارجة','في الحلقة: ΣΔV = 0'],symbols:'I التيار بالأمبير، ΔV التغير في الجهد بالفولت.',use:'استخدم قانون كيرشوف لما الدائرة فيها أكتر من حلقة أو فروع ومش ممكن تتبسط بسهولة بتوالي وتوازي فقط.',example:'يدخل عقدة تياران 2 A و3 A، ويخرج تيار I. أوجد I.',steps:['اكتب قانون العقدة: الداخل = الخارج.','I = 2+3.','إذن I = 5 A.'],ideas:['ارسم اتجاهات التيارات بشكل افتراضي وثبّتها.','لو قيمة تيار طلعت سالبة، يبقى اتجاهه الحقيقي عكس الاتجاه المفترض.','في الحلقة اختار اتجاه دوران واحد والتزم بإشارات ارتفاع وهبوط الجهد.'],quiz:{q:'يدخل عقدة تيار 7 A ويخرج منها تياران 2 A وI. قيمة I؟',o:['2 A','5 A','7 A','9 A'],a:1,why:'7=2+I، إذن I=5 A.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الثاني: التأثير المغناطيسي للتيار الكهربي وأجهزة القياس الكهربي',title:'التأثير المغناطيسي للتيار',idea:'لما تيار يعدّي في سلك، بيتكوّن حواليه مجال مغناطيسي. شكل المجال بيتغير حسب شكل السلك: مستقيم أو ملف دائري أو ملف حلزوني.',laws:['سلك مستقيم طويل: B = μ₀ I / (2πr)','مركز ملف دائري: B = μ₀ N I / (2R)','ملف حلزوني طويل: B = μ₀ N I / ℓ','سلكان متوازيان: F/L = μ₀ I₁ I₂ / (2πd)'],symbols:'B كثافة الفيض (T)، μ₀ نفاذية الفراغ، I التيار (A)، r البعد عن السلك (m)، N عدد اللفات، R نصف قطر الملف (m)، n عدد اللفات لكل متر.',use:'حدد شكل الموصل ومكان النقطة أولًا، وبعدها اختار العلاقة المناسبة. استخدم قاعدة قبضة اليد اليمنى لتحديد الاتجاه.',example:'إذا تضاعف التيار في سلك مستقيم طويل وثبت بعد النقطة عن السلك، ماذا يحدث للمجال؟',steps:['من العلاقة B=μ₀I/(2πr).','عند ثبات r وباقي الثوابت، B تتناسب طرديًا مع I.','لذلك المجال يتضاعف.'],ideas:['زيادة البعد عن السلك تقلل المجال.','في الملف الدائري، زيادة عدد اللفات تزود المجال.','لا تخلط بين نصف قطر الملف r وبعد النقطة عن السلك.'],quiz:{q:'خطوط المجال حول سلك مستقيم طويل تكون:',o:['دوائر متحدة المركز','خطوط موازية للسلك','خطوط شعاعية','لا توجد خطوط'],a:0,why:'المجال حول السلك المستقيم يكون في دوائر متحدة المركز.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الثاني: التأثير المغناطيسي للتيار الكهربي وأجهزة القياس الكهربي',title:'القوة المغناطيسية وعزم الازدواج',idea:'السلك اللي بيمر فيه تيار داخل مجال مغناطيسي ممكن يتعرض لقوة. مقدار القوة بيتوقف على شدة المجال والتيار وطول السلك والزاوية.',laws:['F = B I L sinθ','τ = N B I A sinθ (θ بين العمودي على الملف والمجال)','τ = N B I A cosα (α بين مستوى الملف والمجال)'],symbols:'F القوة بالنيوتن (N)، B المجال بالتسلا (T)، I التيار (A)، L طول السلك (m)، θ الزاوية، τ العزم (N·m)، N عدد اللفات، A مساحة الملف (m²).',use:'استخدم F=BILsinθ للسلك، واستخدم علاقة العزم للملف. راجع هل الزاوية بين السلك والمجال أم بين العمود على الملف والمجال حسب تعريف المسألة.',example:'سلك طوله 0.5 m يمر به تيار 2 A عموديًا على مجال 0.4 T. احسب القوة.',steps:['الزاوية 90°، إذن sin90°=1.','F=0.4×2×0.5×1.','F=0.4 N.'],ideas:['القوة أكبر ما يمكن عند 90°.','القوة تساوي صفرًا عندما يكون السلك موازيًا للمجال.','حدد اتجاه القوة بقاعدة اليد المناسبة كما يدرسها المنهج.'],quiz:{q:'تكون القوة المغناطيسية على سلك صفرًا عندما تكون الزاوية مع المجال:',o:['90°','60°','30°','0°'],a:3,why:'sin0°=0، لذلك القوة تساوي صفرًا.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الثاني: التأثير المغناطيسي للتيار الكهربي وأجهزة القياس الكهربي',title:'أجهزة القياس الكهربي',idea:'الجلفانومتر جهاز حساس لقياس تيارات صغيرة. نقدر نحوله لأميتر لقياس تيارات أكبر، أو لفولتميتر لقياس فرق الجهد.',laws:['مجزئ التيار للأميتر: S = Ig G / (I − Ig)','مقاومة الفولتميتر المضافة: R = V/Ig − G'],symbols:'G مقاومة الجلفانومتر (Ω)، Ig تيار الانحراف الكامل (A)، S مقاومة المجزئ (Ω)، I مدى الأميتر (A)، R المقاومة المضافة للفولتميتر، V مدى الفولتميتر (V).',use:'لو المطلوب أميتر نضيف مقاومة صغيرة على التوازي. لو المطلوب فولتميتر نضيف مقاومة كبيرة على التوالي.',example:'جلفانومتر مقاومته 20 Ω وتيار انحرافه الكامل 0.01 A. حوّله لفولتميتر مداه 5 V.',steps:['المقاومة الكلية المطلوبة = V/Ig = 5/0.01 = 500 Ω.','المقاومة المضافة = 500−20.','إذن R = 480 Ω.'],ideas:['الأميتر يوصل على التوالي ومقاومته صغيرة.','الفولتميتر يوصل على التوازي ومقاومته كبيرة.','الأوميتر يقيس المقاومة، ويُضبط قبل القياس حسب نوع الجهاز.','لا تخلط بين مقاومة الجلفانومتر والمقاومة المضافة.'],quiz:{q:'لتحويل الجلفانومتر إلى أميتر نضيف مقاومة:',o:['كبيرة على التوالي','صغيرة على التوازي','كبيرة على التوازي','صغيرة على التوالي'],a:1,why:'مجزئ التيار مقاومة صغيرة توصل على التوازي.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الثالث: الحث الكهرومغناطيسي',title:'الحث الكهرومغناطيسي وقانون فاراداي',idea:'لو الفيض المغناطيسي اللي بيعدّي خلال ملف اتغير، بيتولد جواه قوة دافعة مستحثة. كل ما التغير يحصل أسرع، القوة الدافعة المستحثة تكبر.',laws:['Φ = B A sinα (α بين مستوى الملف والمجال)','ε = −N ΔΦ / Δt','ε = −B L v sinθ','ΔQ = N |ΔΦ| / Rtotal'],symbols:'Φ الفيض المغناطيسي بالويبر (Wb)، B المجال (T)، A المساحة (m²)، θ الزاوية بين المجال والعمود على السطح، ε القوة الدافعة (V)، N عدد اللفات.',use:'استخدم قانون الفيض لو مطلوب الفيض، وفاراداي لو مطلوب القوة الدافعة الناتجة عن تغير الفيض مع الزمن.',example:'تغير الفيض خلال ملف لفة واحدة من 0.2 Wb إلى 0.8 Wb خلال 0.3 s. احسب مقدار القوة الدافعة.',steps:['ΔΦ=0.8−0.2=0.6 Wb.','|ε|=N×|ΔΦ|/Δt=0.6/0.3.','|ε|=2 V.'],ideas:['لو عدد اللفات زاد، مقدار القوة الدافعة يزيد بنفس النسبة.','الإشارة السالبة بتحدد الاتجاه وفق قاعدة لنز؛ في حساب المقدار نستخدم القيمة المطلقة.','ممكن يتغير الفيض بتغير B أو A أو الزاوية أو أكثر من عامل.'],quiz:{q:'قوة دافعة مستحثة أكبر تنتج عندما يكون معدل تغير الفيض:',o:['أقل','أكبر','صفرًا','ثابتًا عند الصفر'],a:1,why:'قانون فاراداي يربط مقدار القوة الدافعة بمعدل تغير الفيض.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الثالث: الحث الكهرومغناطيسي',title:'الحث الذاتي والمتبادل',idea:'الحث الذاتي: تغير تيار الملف نفسه يغير الفيض خلاله فيتولد جهد يعارض التغير. الحث المتبادل: تغير تيار ملف يؤثر في ملف قريب ويولد فيه قوة دافعة.',laws:['ε = −L ΔI / Δt','ε₂ = −M ΔI₁ / Δt'],symbols:'L معامل الحث الذاتي بالهنري (H)، M معامل الحث المتبادل (H)، ΔI تغير التيار (A)، Δt الزمن (s).',use:'لو التغير في تيار نفس الملف استخدم L. لو التيار في ملف بيأثر على ملف تاني استخدم M.',example:'ملف معامل حثه الذاتي 0.5 H تغير التيار فيه 4 A خلال 0.2 s. احسب مقدار القوة الدافعة.',steps:['معدل تغير التيار = 4/0.2 = 20 A/s.','|ε|=L×|ΔI/Δt|.','|ε|=0.5×20=10 V.'],ideas:['الحث يعارض التغير في التيار سواء كان بيزيد أو بيقل.','وحدة معامل الحث هنري.','فرّق بين الحث الذاتي والمتبادل من عدد الملفات المذكورة.'],quiz:{q:'الحث الذاتي ينتج عن تغير تيار:',o:['الملف نفسه','ملف بعيد فقط','البطارية دون ملف','المجال الأرضي فقط'],a:0,why:'الحث الذاتي ناتج عن تغير التيار في الملف نفسه.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الثالث: الحث الكهرومغناطيسي',title:'المولد والمحول الكهربي',idea:'المولد بيحوّل طاقة ميكانيكية لكهربائية عن طريق الحث. المحول بيغير قيمة الجهد المتردد باستخدام ملف ابتدائي وملف ثانوي على قلب حديدي.',laws:['المولد: Emax = N B A 2πf','القيمة الفعالة: Eeff = Emax / √2','المحول المثالي: Vs/Vp = Ns/Np = Ip/Is','القدرة المثالية: Vp Ip = Vs Is','الكفاءة: η = (Vs Is / Vp Ip) × 100%'],symbols:'Vp وVs جهدا الابتدائي والثانوي (V)، Np وNs عدد اللفات، Ip وIs التياران (A)، Emax القيمة العظمى للقوة الدافعة (V)، Eeff قيمتها الفعالة (V)، B المجال (T)، A مساحة الملف (m²)، f التردد (Hz)، η الكفاءة (%).',use:'لو السؤال عن نسبة الجهد استخدم نسبة اللفات. لو المحول مثالي وقدرة أو تيار مطلوب، استخدم تساوي القدرة الداخلة والخارجة.',example:'محول مثالي عدد لفات ابتدائيه 200 ولفات ثانويه 1000، وجهد الابتدائي 12 V. احسب جهد الثانوي.',steps:['Vs/Vp=Ns/Np.','Vs/12=1000/200=5.','Vs=60 V، إذن المحول رافع للجهد.'],ideas:['المحول الرافع: Ns أكبر من Np.','المحول الخافض: Ns أقل من Np.','المحول التقليدي يحتاج تيارًا متغيرًا؛ لا يعمل على تيار مستمر ثابت بعد لحظة التوصيل.'],quiz:{q:'المحول الرافع للجهد يكون عدد لفات الثانوي:',o:['أقل من الابتدائي','أكبر من الابتدائي','صفرًا','مساويًا لنصفه دائمًا'],a:1,why:'في المحول المثالي الجهد يتناسب طرديًا مع عدد اللفات.'}},
    {unit:'الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية',chapter:'الفصل الرابع: دوائر التيار المتردد',title:'دوائر التيار المتردد',idea:'التيار المتردد بيغير اتجاهه ومقداره بشكل دوري. المقاومة والملف والمكثف بيأثروا على فرق الطور بين التيار والجهد.',laws:['i = Iₘ sin(ωt)','Ieff = Iₘ / √2','Veff = Vₘ / √2','ω = 2πf','T = 1/f','XL = 2πfL','XC = 1 / (2πfC)','Z = √(R² + (XL − XC)²)','f₀ = 1 / (2π√(LC)) عند الرنين'],symbols:'Im وVm القيم العظمى، Ieff وVeff القيم الفعالة، ω التردد الزاوي (rad/s)، f التردد (Hz)، T الزمن الدوري (s)، R المقاومة (Ω)، L الحث (H)، C السعة (F)، XL وXC المفاعلتان (Ω)، Z المعاوقة (Ω)، f0 تردد الرنين (Hz).',use:'لو معطى القيمة العظمى وعايز الفعالة استخدم القسمة على √2. لو معطى التردد وعايز الزمن الدوري استخدم T=1/f.',example:'تيار متردد قيمته العظمى 10 A. احسب القيمة الفعالة.',steps:['Ieff=Im/√2.','Ieff=10/1.414.','Ieff≈7.07 A.'],ideas:['في المقاومة البحتة الجهد والتيار في نفس الطور.','في الملف البحت التيار يتأخر عن الجهد.','في المكثف البحت التيار يتقدم على الجهد.'],quiz:{q:'إذا كانت القيمة العظمى للتيار 14 A، فقيمته الفعالة تقريبًا:',o:['7 A','9.9 A','14 A','19.8 A'],a:1,why:'14/√2≈9.9 A.'}},
    {unit:'الوحدة الثانية: مقدمة في الفيزياء الحديثة',chapter:'الفصل الخامس: ازدواجية الموجة والجسيم',title:'ازدواجية الموجة والجسيم',idea:'الضوء ليه خواص موجية زي التداخل والحيود، وفي نفس الوقت بيتبادل الطاقة على هيئة فوتونات. وكمان الجسيمات المتحركة ليها طول موجي حسب علاقة دي برولي.',laws:['E = h f = h c / λ','c = λ f','p للفوتون = E / c = h / λ','λ دي برولي = h / p = h / (m v)'],symbols:'E طاقة الفوتون (J)، h ثابت بلانك، f التردد (Hz)، c سرعة الضوء (m/s)، λ الطول الموجي (m)، p كمية حركة الجسيم (kg·m/s).',use:'استخدم E=hf للطاقة من التردد، وE=hc/λ لو الطول الموجي معطى، وعلاقة دي برولي للجسيم المتحرك.',example:'فوتون تردده 5×10¹⁴ Hz، وثابت بلانك 6.63×10⁻³⁴ J·s. احسب طاقته.',steps:['E=hf.','E=6.63×10⁻³⁴ × 5×10¹⁴.','E=3.315×10⁻¹⁹ J.'],ideas:['زيادة التردد تزود طاقة الفوتون.','زيادة الطول الموجي تقلل طاقة الفوتون.','حوّل nm إلى m بالضرب في 10⁻⁹.'],quiz:{q:'إذا زاد تردد الضوء، طاقة الفوتون:',o:['تقل','تزيد','لا تتغير','تصبح صفرًا'],a:1,why:'E=hf، إذن الطاقة تتناسب طرديًا مع التردد.'}},
    {unit:'الوحدة الثانية: مقدمة في الفيزياء الحديثة',chapter:'الفصل الخامس: ازدواجية الموجة والجسيم',title:'التأثير الكهروضوئي',idea:'لما ضوء مناسب يقع على سطح فلز، ممكن يحرر إلكترونات منه. لازم تردد الضوء يكون مساويًا أو أكبر من تردد العتبة. زيادة التردد تزود أقصى طاقة حركة للإلكترونات.',laws:['hf = φ + Kmax','Kmax = e Vs','φ = h f₀'],symbols:'φ دالة الشغل (J أو eV)، f₀ تردد العتبة (Hz)، Kmax أقصى طاقة حركة، Vs جهد الإيقاف (V)، e شحنة الإلكترون.',use:'لو السؤال عن انبعاث إلكترونات أو جهد إيقاف أو دالة شغل، استخدم معادلة أينشتاين للتأثير الكهروضوئي.',example:'طاقة الفوتون 5 eV ودالة الشغل 2 eV. احسب أقصى طاقة حركة.',steps:['Kmax = طاقة الفوتون − دالة الشغل.','Kmax=5−2.','Kmax=3 eV.'],ideas:['لو f أقل من f₀ لا يحدث انبعاث مهما زادت شدة الضوء.','الشدة تؤثر في عدد الإلكترونات المنبعثة عند تحقق شرط التردد.','التردد يؤثر في طاقة حركة الإلكترونات.'],quiz:{q:'إذا كان تردد الضوء أقل من تردد العتبة، يحدث انبعاث كهروضوئي؟',o:['نعم بزيادة الشدة','لا','بعد وقت طويل','في كل الفلزات'],a:1,why:'لا بد أن تكون طاقة الفوتون كافية لتجاوز دالة الشغل.'}},
    {unit:'الوحدة الثانية: مقدمة في الفيزياء الحديثة',chapter:'الفصل السادس: الأطياف الذرية',title:'الأطياف الذرية ونموذج بور',idea:'الإلكترون في الذرة ليه مستويات طاقة محددة. لما ينتقل لمستوى أقل الذرة تطلع فوتون، ولما ينتقل لمستوى أعلى تمتص فوتون.',laws:['ΔE = h f = h c / λ','Eₙ = −13.6/n² eV للهيدروجين','1/λ = R(1/n₁² − 1/n₂²) حيث n₂>n₁','h fmax = h c / λmin = e V (الأشعة السينية)'],symbols:'ΔE فرق الطاقة (J)، h ثابت بلانك (J·s)، f التردد (Hz)، λ وλmin الطول الموجي (m)، n عدد الكم الرئيسي، R ثابت ريدبرج (m⁻¹)، e شحنة الإلكترون (C)، V جهد التعجيل (V).',use:'لو السؤال عن انتقال إلكترون أو طاقة مستوى أو خط طيف للهيدروجين، اختار العلاقة حسب المطلوب.',example:'احسب طاقة المستوى الأول في ذرة الهيدروجين حسب نموذج بور.',steps:['Eₙ=−13.6/n² eV.','للمستوى الأول n=1.','E₁=−13.6 eV.'],ideas:['الانتقال لأسفل = انبعاث، ولأعلى = امتصاص.','سلسلة ليمان تنتهي عند n=1، وبالمر عند n=2، وباشن عند n=3.','في الأشعة السينية: λmin تقل بزيادة فرق الجهد V وفق hc/λmin=eV.','الأشعة السينية المميزة ترتبط بمادة الهدف، أما حد الطيف المستمر فيرتبط بجهد التعجيل.'],quiz:{q:'سلسلة بالمر في طيف الهيدروجين تنتهي عند المستوى:',o:['n=1','n=2','n=3','n=4'],a:1,why:'انتقالات بالمر تنتهي عند المستوى الثاني.'}},
    {unit:'الوحدة الثانية: مقدمة في الفيزياء الحديثة',chapter:'الفصل السابع: الليزر',title:'الليزر',idea:'الليزر بيعتمد على الانبعاث المستحث. فوتون مناسب يحفز ذرة مثارة إنها تطلع فوتون تاني مطابق له، وده يساعد على تضخيم الضوء.',laws:['ΔE = h f','λ = c / f'],symbols:'ΔE فرق مستويي الطاقة، h ثابت بلانك، f التردد، λ الطول الموجي، c سرعة الضوء.',use:'لو السؤال عن مبدأ عمل الليزر أو خصائصه أو مكونات الجهاز، ركّز على الانبعاث المستحث والانقلاب السكاني والتجويف البصري.',example:'اذكر ثلاث خصائص لضوء الليزر.',steps:['أحادي اللون تقريبًا: نطاق ترددي ضيق.','مترابط: فرق الطور منتظم.','شديد الاتجاهية: حزمة ضيقة قليلة التباعد.'],ideas:['يتكون الجهاز من وسط فعال ومصدر ضخ وتجويف بصري.','الانقلاب السكاني يساعد على حدوث تضخيم صافٍ.','مرآة تسمح بخروج جزء من الضوء وأخرى تعكسه داخل التجويف.'],quiz:{q:'الفوتون الناتج من الانبعاث المستحث يكون:',o:['مختلفًا في التردد','مطابقًا للفوتون المحفز','دون طاقة','عشوائي الاتجاه دائمًا'],a:1,why:'الانبعاث المستحث ينتج فوتونًا مطابقًا للفوتون المحفز.'}},
    {unit:'الوحدة الثانية: مقدمة في الفيزياء الحديثة',chapter:'الفصل الثامن: الإلكترونيات الحديثة',title:'الإلكترونيات الحديثة وأشباه الموصلات',idea:'أشباه الموصلات مواد توصيلها بين الموصلات والعوازل. بالتطعيم بنكوّن نوعي n وp، ونستخدم الوصلة الثنائية والترانزستور والبوابات المنطقية للتحكم في الإشارات.',laws:['النوع n: الإلكترونات حوامل أغلبية','النوع p: الفجوات حوامل أغلبية','الانحياز الأمامي: p مع الموجب وn مع السالب','تيار الترانزستور: IE = IB + IC','معامل التكبير: β = ΔIC / ΔIB','معامل انتقال التيار: α = IC / IE'],symbols:'الإلكترونات والفجوات حاملات الشحنة، p وn منطقتا شبه الموصل، IB تيار القاعدة وIC تيار المجمع وIE تيار الباعث (A أو mA)، α وβ معاملان بلا وحدة.',use:'لو السؤال عن التطعيم حدد نوع الشائبة: خماسية التكافؤ تعطي n، وثلاثية التكافؤ تعطي p. ولو عن الدايود حدد توصيل البطارية.',example:'شبه موصل مطعّم بذرات خماسية التكافؤ. حدد نوعه والحاملات الأغلبية.',steps:['الشائبة الخماسية تساهم بإلكترون حر إضافي.','الإلكترونات تصبح حوامل الأغلبية.','إذن شبه الموصل من النوع n.'],ideas:['النوع p: الفجوات هي الأغلبية، والنوع n: الإلكترونات هي الأغلبية.','الانحياز الأمامي: p مع الموجب وn مع السالب؛ والعكسي بالعكس.','الدايود يستخدم في تقويم التيار.','في الترانزستور: IE = IB + IC، وβ = ΔIC/ΔIB، وα = IC/IE.','AND يخرج 1 عند اجتماع 1 على كل المداخل؛ OR يخرج 1 عند وجود مدخل 1؛ NOT يعكس الإشارة.','NAND وNOR هما نفي ناتج AND وOR، ويمكن تكوين دوائر منطقية منهما.'],quiz:{q:'في شبه الموصل من النوع p، حاملات الشحنة الأغلبية هي:',o:['الإلكترونات','الفجوات','البروتونات','النيوترونات'],a:1,why:'الفجوات هي الحوامل الأغلبية في النوع p.'}}
  ];
  const chapterDiagrams = {
    'الفصل الأول: التيار الكهربي وقانون أوم وقانونا كيرشوف': '<svg viewBox="0 0 420 120" role="img" aria-label="دائرة كهربائية بسيطة"><path d="M35 60 H145 M185 60 H385 V25 H35 V60" fill="none" stroke="currentColor" stroke-width="3"/><path d="M145 45 V75 M160 35 V85 M185 60 H205" stroke="currentColor" stroke-width="3"/><rect x="265" y="42" width="55" height="36" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M225 53 l12 7 -12 7" fill="none" stroke="#1683df" stroke-width="3"/><text x="155" y="105" font-size="12" text-anchor="middle" fill="currentColor">Battery</text><text x="292" y="65" font-size="12" text-anchor="middle" fill="currentColor">R</text><text x="225" y="37" font-size="12" fill="#1683df">I</text></svg>',
    'الفصل الثاني: التأثير المغناطيسي للتيار الكهربي وأجهزة القياس الكهربي': '<svg viewBox="0 0 420 140" role="img" aria-label="مجال مغناطيسي حول سلك مستقيم"><circle cx="210" cy="70" r="18" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="210" cy="70" r="38" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="210" cy="70" r="60" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="210" cy="70" r="7" fill="#1683df"/><path d="M210 5 V30 M203 20 L210 30 L217 20" stroke="#1683df" stroke-width="3" fill="none"/><text x="232" y="75" font-size="12" fill="currentColor">I</text><text x="290" y="30" font-size="12" fill="currentColor">B</text></svg>',
    'الفصل الثالث: الحث الكهرومغناطيسي': '<svg viewBox="0 0 420 130" role="img" aria-label="ملف يتغير خلاله الفيض المغناطيسي"><rect x="145" y="28" width="130" height="74" rx="28" fill="none" stroke="currentColor" stroke-width="3"/><path d="M155 35 q-18 30 0 60 M175 30 q-18 35 0 70 M195 28 q-18 37 0 74 M215 28 q-18 37 0 74 M235 30 q-18 35 0 70 M255 35 q-18 30 0 60" fill="none" stroke="#1683df" stroke-width="3"/><path d="M35 65 H125 M295 65 H385" stroke="#1683df" stroke-width="2" stroke-dasharray="7 5"/><path d="M115 57 l10 8 -10 8 M375 57 l10 8 -10 8" stroke="#1683df" fill="none" stroke-width="2"/><text x="210" y="120" font-size="12" text-anchor="middle" fill="currentColor">Coil + changing flux</text></svg>',
    'الفصل الرابع: دوائر التيار المتردد': '<svg viewBox="0 0 420 130" role="img" aria-label="موجة تيار متردد"><path d="M25 65 H395 M40 15 V112" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M40 65 C65 5 95 5 120 65 S175 125 200 65 S255 5 280 65 S335 125 360 65 S385 25 395 45" stroke="#1683df" stroke-width="3" fill="none"/><text x="400" y="83" font-size="11" fill="currentColor">t</text><text x="48" y="17" font-size="11" fill="currentColor">i</text></svg>',
    'الفصل الخامس: ازدواجية الموجة والجسيم': '<svg viewBox="0 0 420 130" role="img" aria-label="تمثيل موجي للفوتون وجسيمي"><path d="M25 65 C45 15 65 15 85 65 S125 115 145 65 S185 15 205 65" fill="none" stroke="#1683df" stroke-width="3"/><path d="M250 65 H390" stroke="currentColor" stroke-width="2"/><circle cx="280" cy="65" r="7" fill="#1683df"/><circle cx="330" cy="65" r="7" fill="#1683df"/><circle cx="380" cy="65" r="7" fill="#1683df"/><text x="110" y="120" text-anchor="middle" font-size="12" fill="currentColor">Wave model</text><text x="320" y="120" text-anchor="middle" font-size="12" fill="currentColor">Photon packets</text></svg>',
    'الفصل السادس: الأطياف الذرية': '<svg viewBox="0 0 420 130" role="img" aria-label="مستويات طاقة وانتقال إلكترون"><path d="M75 105 H345 M115 75 H345 M155 45 H345 M195 15 H345" stroke="currentColor" stroke-width="3"/><path d="M225 18 V72 M218 62 L225 74 L232 62" stroke="#1683df" stroke-width="3" fill="none"/><text x="355" y="108" font-size="11" fill="currentColor">n=1</text><text x="355" y="78" font-size="11" fill="currentColor">n=2</text><text x="355" y="48" font-size="11" fill="currentColor">n=3</text><text x="355" y="18" font-size="11" fill="currentColor">n=4</text></svg>',
    'الفصل السابع: الليزر': '<svg viewBox="0 0 420 130" role="img" aria-label="مخطط مبسط لتجويف الليزر"><path d="M45 25 V105 M375 25 V105" stroke="currentColor" stroke-width="6"/><rect x="145" y="42" width="130" height="46" rx="8" fill="none" stroke="#1683df" stroke-width="3"/><path d="M50 65 H370" stroke="#1683df" stroke-width="3"/><path d="M350 57 L370 65 L350 73" fill="none" stroke="#1683df" stroke-width="3"/><text x="210" y="70" text-anchor="middle" font-size="12" fill="currentColor">Active medium</text><text x="45" y="18" font-size="11" fill="currentColor">Mirror</text><text x="375" y="18" text-anchor="end" font-size="11" fill="currentColor">Output</text></svg>',
    'الفصل الثامن: الإلكترونيات الحديثة': '<svg viewBox="0 0 420 130" role="img" aria-label="وصلة شبه موصل من النوع p والنوع n"><rect x="70" y="30" width="140" height="65" rx="8" fill="#1683df" fill-opacity=".15" stroke="#1683df" stroke-width="2"/><rect x="210" y="30" width="140" height="65" rx="8" fill="#16a078" fill-opacity=".15" stroke="#16a078" stroke-width="2"/><path d="M210 20 V105" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/><text x="140" y="68" font-size="20" text-anchor="middle" fill="currentColor">p</text><text x="280" y="68" font-size="20" text-anchor="middle" fill="currentColor">n</text><text x="210" y="120" font-size="11" text-anchor="middle" fill="currentColor">P-N junction</text></svg>'
  };
  let state = null;
  let saveState = () => false;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const loadDone = () => state && state.physicsLessonDone && typeof state.physicsLessonDone === 'object' ? state.physicsLessonDone : {};
  const saveDone = done => { if (!state) return; state.physicsLessonDone = done; saveState(); };
  function render() {
    const root = document.getElementById('physicsReferenceRoot');
    if (!root) return;
    const done = loadDone();
    const query = (root.querySelector('#physicsSearch')?.value || '').trim().toLowerCase();
    const visible = lessons.map((lesson,index)=>({...lesson,index})).filter(x => !query || (x.title+' '+x.unit+' '+x.chapter+' '+x.idea+' '+x.laws.join(' ')).toLowerCase().includes(query));
    const completed = lessons.filter((_,i)=>done[i]).length;
    const percent = Math.round(completed / lessons.length * 100);
    root.innerHTML = `
      <div class="course-hero">
        <span class="welcome-kicker">PHYSICS • GRADE 12 • 2026/2027</span>
        <h2>مرجع الفيزياء — شرح وقوانين وأفكار حل</h2>
        <p>شرح بالمصري البسيط، قوانين ووحدات، إمتى تستخدم القانون، أمثلة محلولة، وأفكار مسائل وتدريب سريع.</p>
        <p class="course-muted">محتوى تعليمي مستقل أُعدّ اعتمادًا على مرجع الفيزياء المرفق، مع شرح وأمثلة وتدريبات أصلية.</p>
      </div>
      <div class="panel">
        <div class="row"><div><b>تقدمك في المرجع</b><div class="hint">${completed} من ${lessons.length} درس مكتمل</div></div><strong>${percent}%</strong></div>
        <div class="course-meter"><span style="width:${percent}%"></span></div>
        <label for="physicsSearch">ابحث عن درس أو قانون</label><input id="physicsSearch" type="search" placeholder="مثال: قانون أوم، فاراداي، المقاومة… " value="${esc(query)}">
      </div>
      <div class="panel"><b>خريطة المرجع</b><p class="hint">المرجع منظم في وحدتين و8 فصول، ويغطي 17 موضوعًا تعليميًا وفق المرجع المرفق.</p></div>
      ${visible.length ? visible.map(lesson => `
        <details class="course-unit physics-lesson" ${query ? 'open' : ''}>
          <summary><span class="course-tag">${esc(lesson.chapter)}</span><b>${esc(lesson.title)}</b><span class="hint">${done[lesson.index]?'✓ تمت المذاكرة':'افتح الشرح'}</span></summary>
          <div class="course-unit-body">
            <h3>الفكرة ببساطة</h3><p>${esc(lesson.idea)}</p><div class="physics-diagram">${chapterDiagrams[lesson.chapter] || ''}</div>
            <h3>القوانين</h3><ul class="physics-laws">${lesson.laws.map(law=>'<li><code>'+esc(law)+'</code></li>').join('')}</ul>
            <div class="course-feedback"><b>معاني الرموز والوحدات:</b><p>${esc(lesson.symbols)}</p></div>
            <h3>إمتى أستخدم القانون؟</h3><p>${esc(lesson.use)}</p>
            <h3>مثال محلول خطوة بخطوة</h3><p><b>السؤال:</b> ${esc(lesson.example)}</p><ol>${lesson.steps.map(step=>'<li>'+esc(step)+'</li>').join('')}</ol>
            <h3>أفكار مهمة في المسائل</h3><ul>${lesson.ideas.map(idea=>'<li>'+esc(idea)+'</li>').join('')}</ul>
            <section class="sfz-ai-expand"><button type="button" class="s" data-sfz-ai-physics="${lesson.index}">اشرح الموضوع بالكامل من الصفر مع أحمد AI</button><div class="sfz-ai-panel" data-sfz-ai-panel="physics-${lesson.index}" aria-live="polite"></div></section>
            <details class="physics-summary-details"><summary>الملخص النهائي للدرس — مراجعة سريعة</summary><div class="course-unit-body physics-summary-body">
              <p><b>الفكرة الأساسية:</b> ${esc(lesson.idea)}</p>
              <p><b>مفتاح اختيار القانون:</b> ${esc(lesson.use)}</p>
              <p><b>العلاقات التي يجب مراجعتها:</b></p><ul class="physics-laws">${lesson.laws.map(law=>'<li><code>'+esc(law)+'</code></li>').join('')}</ul>
              <div class="course-feedback"><b>قاعدة الحل:</b> حدّد المطلوب والمعطيات أولًا، ووحّد الوحدات، ثم اختر العلاقة من معنى الكميات، وأعد ترتيبها قبل التعويض، واكتب وحدة الناتج.</div>
              <p><b>تذكير قبل الامتحان:</b> ${esc(lesson.ideas[lesson.ideas.length-1] || lesson.use)}</p>
            </div></details>
            <div class="course-question"><b>اختبر فهمك</b><p>${esc(lesson.quiz.q)}</p>
              <div class="physics-options">${lesson.quiz.o.map((option,i)=>'<label><input type="radio" name="physics-q-'+lesson.index+'" value="'+i+'"><span>'+esc(option)+'</span></label>').join('')}</div>
              <button class="p" type="button" data-physics-check="${lesson.index}">صحّح إجابتي</button><p class="hint" data-physics-feedback="${lesson.index}" aria-live="polite"></p>
            </div>
            <label class="physics-complete"><input type="checkbox" data-physics-done="${lesson.index}" ${done[lesson.index]?'checked':''}> علّم الدرس كمكتمل</label>
          </div>
        </details>${lessons.findIndex(item=>item.chapter===lesson.chapter)===lesson.index ? '<div class="physics-unit-test-wrap"><button class="s" type="button" data-physics-unit-start="'+lesson.index+'">اختبار الفصل ('+lessons.filter(item=>item.chapter===lesson.chapter).length+' أسئلة)</button><div id="physics-unit-test-'+lesson.index+'" class="physics-unit-test" hidden></div></div>' : ''}`).join('') : '<div class="panel empty">مفيش نتائج مطابقة للبحث.</div>'}
      <p class="hint">تنبيه علمي: هذا مرجع تعليمي مستقل مبني على الملف المرجعي المرفق؛ راجع مدرس المادة عند وجود تحديثات أو اختلافات علمية.</p>`;
  }
  document.addEventListener('input', event => { if (event.target.id === 'physicsSearch') { const pos = event.target.selectionStart; render(); const input = document.getElementById('physicsSearch'); input?.focus(); input?.setSelectionRange(pos,pos); } });
  document.addEventListener('change', event => {
    if (!event.target.matches('[data-physics-done]')) return;
    const done = loadDone(); done[event.target.dataset.physicsDone] = event.target.checked; saveDone(done); render();
  });
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-physics-check]');
    if (!button) return;
    const index = Number(button.dataset.physicsCheck), lesson = lessons[index];
    const selected = document.querySelector('input[name="physics-q-'+index+'"]:checked');
    const feedback = button.parentElement.querySelector('[data-physics-feedback]');
    if (!selected) { feedback.textContent = 'اختار إجابة الأول.'; return; }
    const correct = Number(selected.value) === lesson.quiz.a;
    feedback.textContent = (correct ? 'إجابة صحيحة. ' : 'الإجابة مش صحيحة. ') + lesson.quiz.why;
    feedback.style.color = correct ? 'var(--ok)' : 'var(--danger)';
  });
  document.addEventListener('click', event => {
    const start = event.target.closest('[data-physics-unit-start]');
    if (start) {
      const firstIndex = Number(start.dataset.physicsUnitStart);
      const chapter = lessons[firstIndex].chapter;
      const group = lessons.map((lesson,index)=>({lesson,index})).filter(item=>item.lesson.chapter===chapter);
      const panel = document.getElementById('physics-unit-test-'+firstIndex);
      if (!panel) return;
      panel.hidden = false;
      panel.innerHTML = '<div class="course-question"><b>اختبار '+esc(chapter)+'</b>' + group.map((item,i)=>'<div class="physics-unit-question"><p><b>'+(i+1)+'. '+esc(item.lesson.quiz.q)+'</b></p><div class="physics-options">'+item.lesson.quiz.o.map((option,j)=>'<label><input type="radio" name="physics-unit-'+firstIndex+'-'+item.index+'" value="'+j+'"><span>'+esc(option)+'</span></label>').join('')+'</div></div>').join('') + '<button class="p" type="button" data-physics-unit-submit="'+firstIndex+'">سلّم الاختبار واعرف نتيجتك</button><div class="hint" data-physics-unit-result aria-live="polite"></div></div>';
      return;
    }
    const submit = event.target.closest('[data-physics-unit-submit]');
    if (!submit) return;
    const firstIndex = Number(submit.dataset.physicsUnitSubmit);
    const chapter = lessons[firstIndex].chapter;
    const group = lessons.map((lesson,index)=>({lesson,index})).filter(item=>item.lesson.chapter===chapter);
    const panel = document.getElementById('physics-unit-test-'+firstIndex);
    let score = 0, answered = 0;
    const review = group.map((item,i)=>{
      const selected = panel.querySelector('input[name="physics-unit-'+firstIndex+'-'+item.index+'"]:checked');
      if (selected) answered++;
      const correct = !!selected && Number(selected.value)===item.lesson.quiz.a;
      if (correct) score++;
      return '<p>'+(i+1)+'. '+(correct?'✓ إجابة صحيحة':'✗ الإجابة الصحيحة: '+esc(item.lesson.quiz.o[item.lesson.quiz.a]))+'<br><span class="hint">'+esc(item.lesson.quiz.why)+'</span></p>';
    }).join('');
    const result = panel.querySelector('[data-physics-unit-result]');
    result.innerHTML = '<b>النتيجة: '+score+' / '+group.length+'</b> — أجبت عن '+answered+' من '+group.length+' أسئلة'+review;
  });
  function init(options) {
    options = options || {};
    state = options.state;
    saveState = typeof options.save === 'function' ? options.save : () => false;
    if (!state || typeof state !== 'object') throw new Error('Physics reference requires the shared study state.');
    if (!state.physicsLessonDone || typeof state.physicsLessonDone !== 'object' || Array.isArray(state.physicsLessonDone)) state.physicsLessonDone = {};
    // Migrate progress saved by the earlier standalone version into the platform backup state.
    try {
      const legacy = JSON.parse(localStorage.getItem('physics2027DetailedDone') || 'null');
      if (legacy && typeof legacy === 'object' && !Array.isArray(legacy) && !Object.keys(state.physicsLessonDone).length) {
        state.physicsLessonDone = legacy;
        if (saveState()) localStorage.removeItem('physics2027DetailedDone');
      }
    } catch (_) {}
    render();
  }
  function getLessons() {
    return lessons.map((lesson, index) => ({
      index,
      unit: lesson.unit,
      chapter: lesson.chapter,
      title: lesson.title,
      idea: lesson.idea,
      laws: lesson.laws.slice(),
      symbols: lesson.symbols,
      use: lesson.use,
      example: lesson.example,
      steps: lesson.steps.slice(),
      ideas: lesson.ideas.slice(),
      quiz: {
        q: lesson.quiz.q,
        o: lesson.quiz.o.slice(),
        a: lesson.quiz.a,
        why: lesson.quiz.why
      }
    }));
  }
  function getChapterTests() {
    const groups = [];
    lessons.forEach((lesson, index) => {
      let group = groups.find(item => item.chapter === lesson.chapter);
      if (!group) {
        group = { chapter: lesson.chapter, firstIndex: index, questions: [] };
        groups.push(group);
      }
      group.questions.push({
        index,
        title: lesson.title,
        question: lesson.quiz.q,
        options: lesson.quiz.o.slice(),
        answer: lesson.quiz.a,
        explanation: lesson.quiz.why
      });
    });
    return groups;
  }
  window.StudyPhysicsReference = Object.freeze({ init, getLessons, getChapterTests });
})();
