import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const pageErrors = [];
const databaseLessonMock = Array.from({length: 10}, (_, index) => ({
  id: 'test-lesson-' + (index + 1),
  subject_id: '28d438a0-f9c9-4b42-a078-af8df6f323be',
  title: 'عنوان قاعدة البيانات ' + (index + 1),
  content: '<p class="eu1-example" onclick="window.__dbInjected=true">محتوى مخزن <strong>' + (index + 1) + '</strong></p><script>window.__dbInjected=true</script>',
  sort_order: index + 1
}));
await page.route('https://sparkling-disk-d582ahmed-study-ai.1ahmednyx.workers.dev/api/db/subjects/28d438a0-f9c9-4b42-a078-af8df6f323be/lessons', route => route.fulfill({
  status: 200,
  contentType: 'application/json',
  body: JSON.stringify({data: databaseLessonMock})
}));

async function reenterAfterReload() {
  await page.locator('#welcomeScreen').waitFor({ state: 'visible' });
  await page.locator('#enterPlatform').click();
  await page.locator('#welcomeScreen').waitFor({ state: 'hidden' });
}

async function openSubject(subjectId) {
  await page.locator('[data-tab="allSubjects2027"]').click();
  const subjectButton = page.locator('#allSubjectsHub [data-go-tab="' + subjectId + '"]');
  await subjectButton.click();
}

async function countWorkedExamples(guide) {
  return guide.locator('.sfz-static-part').evaluateAll(parts =>
    parts.reduce((count, part) => {
      const articleExamples = part.querySelectorAll('.sfz-static-example').length;
      const inlineHeadings = Array.from(part.querySelectorAll('h4')).filter(heading =>
        /^مثال\s*[12]/.test(heading.textContent.trim()) && !heading.closest('.sfz-static-example')
      ).length;
      return count + articleExamples + inlineHeadings;
    }, 0)
  );
}

page.on('pageerror', error => pageErrors.push(error.message));

try {
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  const pwaInstallResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/pwa-install.js');
  const manifestResponse = await page.request.get('http://127.0.0.1:4173/manifest.webmanifest');
  assert.equal(pwaInstallResponse.status(), 200, 'PWA install prompt module must be served');
  assert.equal(manifestResponse.status(), 200, 'Web app manifest must be served');
  const pwaInstallSource = await pwaInstallResponse.text();
  const pwaManifest = await manifestResponse.json();
  assert.match(pwaInstallSource, /beforeinstallprompt/, 'PWA install module must handle the Android install event');
  assert.equal(pwaManifest.name, 'Ahmed Study Platform — منصة أحمد التعليمية', 'PWA must use the platform name');
  assert.equal(pwaManifest.start_url, './', 'PWA must launch from the project base path');
  assert.equal(pwaManifest.display, 'standalone', 'PWA must request standalone app display');
  assert.ok(pwaManifest.icons.some(icon => icon.sizes === '192x192'), 'PWA manifest must include its 192px icon');
  assert.ok(pwaManifest.icons.some(icon => icon.sizes === '512x512'), 'PWA manifest must include its 512px icon');

  const cssResponse = await page.request.get('http://127.0.0.1:4173/assets/css/app.css');
  const jsResponse = await page.request.get('http://127.0.0.1:4173/assets/js/app.js');
  const storageResponse = await page.request.get('http://127.0.0.1:4173/assets/js/core/storage.js');
  const navigationResponse = await page.request.get('http://127.0.0.1:4173/assets/js/core/navigation.js');
  const scheduleResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/schedule.js');
  const notesResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/notes.js');
  const wordsResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/words.js');
  const practiceResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/practice.js');
  const mistakesResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/mistakes.js');
  const toolsResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/tools.js');
  const englishCourseResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/english-course.js');
  const englishLearningPathResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/english-learning-path.js');
  const subjectCoursesResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/subject-courses.js');
  const physicsReferenceResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/physics-reference.js');
  const studyFromZeroResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/study-from-zero.js');
  const studyFromZeroMathResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/study-from-zero-math.js');
  const lessonVideosResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/lesson-videos.js');
  const performanceAnalyticsResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/performance-analytics.js');
  const smartStudyPlanResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/smart-study-plan.js');
  const examCenterResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/exam-center.js');
  const advancedQuestionBankResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/advanced-question-bank.js');
  const pastExamArchiveResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/past-exam-archive.js');
  const dashboardResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/dashboard.js');
  const smartRevisionResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/smart-revision.js');
  const ministryLibraryResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/ministry-library.js');
  const englishCoachResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/english-coach.js');
  const preferencesResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/preferences.js');
  const chemistryReferenceReviewResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/chemistry-english-review.js');
  const mathMemoResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/math-memo.js');
  const biologyMemoResponse = await page.request.get('http://127.0.0.1:4173/assets/js/features/biology-memo.js');
  const serviceWorkerResponse = await page.request.get('http://127.0.0.1:4173/sw.js');
  assert.equal(serviceWorkerResponse.status(), 200, 'Service worker must be served');
  const serviceWorkerSource = await serviceWorkerResponse.text();
  assert.ok(serviceWorkerSource.includes("'./assets/js/features/pwa-install.js'"), 'Service worker must precache the PWA install module');
  const currentCacheName = serviceWorkerSource.match(/const CACHE_NAME = '([^']+)'/)?.[1];
  assert.ok(currentCacheName, 'Service worker must declare its current cache name');
  assert.match(serviceWorkerSource, /ahmed-study-platform-v\d+/, 'Service worker cache must be versioned');
  const loginPageResponse = await page.request.get('http://127.0.0.1:4173/login.html');
  const authCssResponse = await page.request.get('http://127.0.0.1:4173/assets/css/auth.css');
  const authJsResponse = await page.request.get('http://127.0.0.1:4173/assets/js/auth.js');
  assert.equal(loginPageResponse.status(), 200, 'Student login page must be served');
  assert.equal(authCssResponse.status(), 200, 'Student login stylesheet must be served');
  assert.equal(authJsResponse.status(), 200, 'Student auth client module must be served');
  const loginPageSource = await loginPageResponse.text();
  const authJsSource = await authJsResponse.text();
  assert.match(loginPageSource, /id="signInForm"/, 'Student login form must be present');
  assert.doesNotMatch(loginPageSource, /id="signUpForm"/, 'Student signup form must be removed');
  assert.doesNotMatch(loginPageSource, /id="verifyEmailForm"/, 'Email verification form must be removed');
  assert.match(loginPageSource, /id="resetPasswordForm"/, 'Password reset form must be present');
  assert.ok(authJsSource.includes("createAuthClient(AUTH_URL, { adapter: BetterAuthVanillaAdapter() })"), 'Student auth must use the managed Neon Auth client');
  assert.ok(authJsSource.includes("auth.signIn.email"), 'Student sign-in must call the managed auth API');
  assert.ok(!authJsSource.includes("auth.signUp.email"), 'Student auth client must not expose account registration');
  assert.ok(!authJsSource.includes("verifyEmail({ email, otp })"), 'Student auth client must not expose signup email verification');
  assert.ok(authJsSource.includes("auth.forgetPassword.emailOtp"), 'Student password recovery must request its OTP through the documented Neon Auth API');
  assert.ok(serviceWorkerSource.includes("'./login.html'"), 'Service worker must precache the student login page');
  assert.ok(serviceWorkerSource.includes("'./assets/css/auth.css'"), 'Service worker must precache the student auth stylesheet');
  assert.ok(serviceWorkerSource.includes("'./assets/js/auth.js'"), 'Service worker must precache the student auth module');
  assert.ok(serviceWorkerSource.includes("'./assets/js/features/performance-analytics.js'"), 'Service worker must precache performance analytics');
  assert.ok(serviceWorkerSource.includes("'./assets/js/features/smart-study-plan.js'"), 'Service worker must precache the adaptive study planner');
  assert.ok(serviceWorkerSource.includes("'./assets/js/features/advanced-question-bank.js'"), 'Service worker must precache the expanded question bank');
  assert.ok(serviceWorkerSource.includes("'./assets/js/features/study-from-zero-math.js'"), 'Service worker must precache mathematics Study From Zero tools');
  for (const modulePath of ['./assets/js/features/performance-analytics.js', './assets/js/features/smart-study-plan.js', './assets/js/features/advanced-question-bank.js', './assets/js/features/preferences.js', './assets/js/features/english-course.js', './assets/js/features/english-unit1.js', './assets/js/features/english-learning-path.js', './assets/js/features/subject-courses.js', './assets/js/features/physics-reference.js', './assets/js/features/lesson-videos.js', './assets/js/features/exam-center.js', './assets/js/features/past-exam-archive.js', './assets/js/features/dashboard.js', './assets/js/features/smart-revision.js', './assets/js/features/ministry-library.js', './assets/js/features/english-coach.js']) {
    assert.ok(serviceWorkerSource.includes(modulePath), `Service worker must precache ${modulePath}`);
  }

  assert.equal(cssResponse.status(), 200, 'External stylesheet must be served');
  assert.equal(jsResponse.status(), 200, 'External application script must be served');
  assert.equal(storageResponse.status(), 200, 'Storage module must be served');
  assert.equal(navigationResponse.status(), 200, 'Navigation module must be served');
  assert.equal(scheduleResponse.status(), 200, 'Schedule module must be served');
  assert.equal(notesResponse.status(), 200, 'Notes module must be served');
  assert.equal(wordsResponse.status(), 200, 'Words module must be served');
  assert.equal(practiceResponse.status(), 200, 'Practice module must be served');
  assert.equal(mistakesResponse.status(), 200, 'Mistakes module must be served');
  assert.equal(toolsResponse.status(), 200, 'Tools module must be served');
  const toolsSource = await toolsResponse.text();
  assert.match(toolsSource, /const ai=\(\)=>getAI\(\)/, 'Study tools must resolve the AI client when an action runs');
  assert.doesNotMatch(toolsSource, /const S=state,\s*AI=getAI\(\)/, 'Study tools must not capture an unavailable AI client during startup');
  assert.equal(englishCourseResponse.status(), 200, 'English course module must be served');
  assert.equal(englishLearningPathResponse.status(), 200, 'Separate English learning path module must be served');
  assert.equal(subjectCoursesResponse.status(), 200, '2027 subject courses module must be served');
  const subjectCoursesSource = await subjectCoursesResponse.text();
  assert.match(subjectCoursesSource, /\['4-2', '5-0'\]/,
    'Biology progress migration must preserve the former third molecular-biology lesson');
  assert.match(subjectCoursesSource, /\['4-3', '5-1'\]/,
    'Biology progress migration must preserve the former fourth molecular-biology lesson');
  assert.match(subjectCoursesSource, /\['4-4', '6-0'\]/,
    'Biology progress migration must preserve the former fifth molecular-biology lesson');

  // Every offline subject lesson must expose accurate guide counts, four-option questions, answers, and explanations.
  const offlineGuideCatalogAudit = await page.evaluate(() => {
    const expectedCounts = { arabic2027: 51, chemistry2027: 50, biology2027: 31, math2027: 43 };
    const catalog = window.StudySubjectCourses.getCourseCatalog();
    return Object.entries(expectedCounts).map(([subjectId, expectedCount]) => {
      const course = catalog.find(item => item.id === subjectId);
      const lessons = course ? course.units.flatMap(unit => unit.lessons) : [];
      return {
        subjectId,
        expectedCount,
        actualCount: lessons.length,
        missingGuides: lessons.filter(lesson =>
          !lesson.offlineGuideId || lesson.offlinePartsCount < 3 ||
          lesson.offlineExamplesCount !== 2 || lesson.offlineQuestionsCount < 3
        ).map(lesson => lesson.title),
        invalidQuestions: lessons.filter(lesson =>
          !lesson.question || !Array.isArray(lesson.options) || lesson.options.length !== 4 ||
          !Number.isInteger(lesson.answer) || lesson.answer < 0 || lesson.answer > 3 || !lesson.feedback
        ).map(lesson => lesson.title)
      };
    });
  });
  assert.deepEqual(
    offlineGuideCatalogAudit.filter(item =>
      item.actualCount !== item.expectedCount || item.missingGuides.length || item.invalidQuestions.length
    ),
    [],
    'All Arabic, Chemistry, Biology, and Mathematics lessons must report accurate offline guides and valid explained four-option questions'
  );

  const mathCourseCatalog = await page.evaluate(() =>
    window.StudySubjectCourses.getCourseCatalog().find(course => course.id === 'math2027')
  );
  assert.ok(mathCourseCatalog, '2027 mathematics course must be available in the course catalog');
  const mathCourseLessons = mathCourseCatalog.units.flatMap(unit => unit.lessons);
  assert.equal(mathCourseLessons.length, 43, 'Mathematics course must include the two newly completed curriculum coverage lessons');
  for (const lesson of mathCourseLessons) {
    assert.equal(lesson.options.length, 4, 'Every mathematics lesson must have four answer options: ' + lesson.title);
    assert.ok(Number.isInteger(lesson.answer) && lesson.answer >= 0 && lesson.answer < 4,
      'Every mathematics lesson must use a valid answer index: ' + lesson.title);
    assert.ok(lesson.feedback, 'Every mathematics lesson must explain its answer: ' + lesson.title);
  }
  const vectorProductLesson = mathCourseLessons.find(lesson => lesson.title === 'المتجهات والضرب القياسي والاتجاهي');
  assert.ok(vectorProductLesson, 'The vectors and products lesson must exist');
  assert.match(vectorProductLesson.explanation, /الضرب الثلاثي القياسي/);
  assert.match(vectorProductLesson.explanation, /a·\(b×c\)/);
  assert.match(vectorProductLesson.question, /الضرب الثلاثي القياسي/);
  assert.equal(vectorProductLesson.options[vectorProductLesson.answer], '1',
    'The scalar triple product of the standard unit basis vectors must equal 1');
  assert.match(subjectCoursesSource, /\[a,b,c\] = a·\(b×c\) = det\(a,b,c\)/,
    'The offline vectors guide must teach the scalar triple product and determinant form');
  assert.match(subjectCoursesSource, /القيمة المطلقة للمقدار تساوي حجم متوازي السطوح/,
    'The offline vectors guide must connect the absolute scalar triple product to volume');
  const binomialCoverageLesson = mathCourseLessons.find(lesson => lesson.title === 'الحد الأوسط والحد الخالي من س وأكبر حد');
  assert.ok(binomialCoverageLesson, 'Binomial middle term, free term, and greatest term coverage must exist');
  assert.equal(binomialCoverageLesson.options[binomialCoverageLesson.answer], '160س³');
  assert.equal(binomialCoverageLesson.offlineGuideId, 'math-binomial-middle-free-greatest');
  assert.equal(binomialCoverageLesson.offlinePartsCount, 3);
  assert.equal(binomialCoverageLesson.offlineExamplesCount, 2);
  assert.equal(binomialCoverageLesson.offlineQuestionsCount, 3);
  assert.match(subjectCoursesSource, /الحد الخالي من س/);
  assert.match(subjectCoursesSource, /نسبة الحد التالي إلى السابق/);

  const spatialGeometryLesson = mathCourseLessons.find(lesson => lesson.title === 'زوايا وأوضاع المستقيمات والمستويات والمسافات');
  assert.ok(spatialGeometryLesson, 'Spatial line and plane angles, positions, and distances coverage must exist');
  assert.equal(spatialGeometryLesson.options[spatialGeometryLesson.answer], '90°');
  assert.equal(spatialGeometryLesson.offlineGuideId, 'math-line-plane-angles-distances');
  assert.equal(spatialGeometryLesson.offlinePartsCount, 3);
  assert.equal(spatialGeometryLesson.offlineExamplesCount, 2);
  assert.equal(spatialGeometryLesson.offlineQuestionsCount, 3);
  assert.match(subjectCoursesSource, /sinθ=/);
  assert.match(subjectCoursesSource, /المسافة من P\(/);
  const mathGuideIds = mathCourseLessons.map(lesson => lesson.offlineGuideId);
  assert.equal(new Set(mathGuideIds).size, mathGuideIds.length,
    'Every mathematics lesson must have a unique offline guide ID so progress cannot leak between lessons');
  const areaApplicationsLesson = mathCourseLessons.find(lesson => lesson.title === 'تطبيقات التكامل المحدد');
  assert.equal(areaApplicationsLesson.offlineGuideId, 'math-definite-integral-area-applications',
    'Area-between-curves guide must have its own independent progress identity');
  const definiteIntegralLesson = mathCourseLessons.find(lesson => lesson.title === 'التكامل المحدد وتطبيقاته');
  assert.ok(definiteIntegralLesson, 'Definite-integral fundamentals lesson must exist');
  assert.notEqual(areaApplicationsLesson.offlineGuideId, definiteIntegralLesson.offlineGuideId,
    'Definite-integral fundamentals and area applications must not share saved progress');
  const parametricDerivativeLesson = mathCourseLessons.find(lesson => lesson.title === 'الاشتقاق الضمني والبارامتري');
  assert.ok(parametricDerivativeLesson, 'The implicit and parametric differentiation lesson must exist');
  assert.match(parametricDerivativeLesson.question, /t لا يساوي صفرًا/,
    'The parametric derivative question must exclude t=0 where dx/dt is zero');
  assert.match(parametricDerivativeLesson.explanation, /dx\/dt ≠ 0/,
    'The parametric derivative explanation must state the nonzero denominator condition');
  const parametricMathMemoSource = await mathMemoResponse.text();
  assert.match(parametricMathMemoSource, /بشرط أن دس\/دن ≠ ٠ عند النقطة/,
    'The mathematics memo must state the nonzero dx/dt condition for parametric differentiation');


  assert.match(subjectCoursesSource, /لكي يظهر التصاوغ الهندسي حول رابطة C=C/,
    'Geometric-isomerism question must test the full structural condition');
  assert.match(subjectCoursesSource, /عند زيادة الضغط بتقليل حجم الوعاء مع ثبات درجة الحرارة/,
    'Le Chatelier pressure explanation must scope pressure shifts to volume changes at constant temperature');
  assert.match(subjectCoursesSource, /راوٍ مشارك يستخدم ضمير المتكلم/,
    'Arabic novel lesson must teach narrator perspective with a worked example');
  assert.match(subjectCoursesSource, /إرشاد مسرحي/,
    'Arabic theatre lesson must distinguish stage directions from dialogue');
  assert.match(subjectCoursesSource, /لم تهملوا واجبَكم/,
    'Arabic verb-inflection lesson must include a worked five-verbs jussive example');
  assert.match(subjectCoursesSource, /إن تجتهدْ تنجحْ/,
    'Arabic particles lesson must include a worked conditional example');
  assert.match(subjectCoursesSource, /في مساجدِ المدينةِ/,
    'Arabic diptote lesson must demonstrate kasra when the noun is annexed');
  assert.equal(physicsReferenceResponse.status(), 200, '2027 physics reference module must be served');
  const physicsReferenceSource = await physicsReferenceResponse.text();
  assert.match(physicsReferenceSource, /window\.StudyPhysicsReference = Object\.freeze\(\{ init, getLessons, getChapterTests \}\)/, 'Physics reference must expose its platform initializer and structured lesson data');
  assert.doesNotMatch(physicsReferenceSource, /studentbooks\.moe|كتاب الوزارة|وزارة التعليم/, 'Physics reference must not depend on Ministry textbook content');
  assert.match(physicsReferenceSource, /شرط الانبعاث الحراري: تكتسب بعض الإلكترونات من التسخين طاقة تكفي لتجاوز دالة الشغل/, 'Thermionic-emission lesson must describe the threshold qualitatively');
  assert.doesNotMatch(physicsReferenceSource, /Kmax = Eacquired|φ = h f₀ \(لدالة الشغل في الوصف الكهروضوئي\)/, 'Thermionic emission must not present the photoelectric threshold relation as a kinetic-energy formula');
  assert.match(physicsReferenceSource, /βDC = IC \/ IB/, 'Physics must distinguish the DC transistor current-gain ratio');
  assert.match(physicsReferenceSource, /βac = ΔIC \/ ΔIB/, 'Physics must state the small-signal transistor current gain separately');
  assert.match(physicsReferenceSource, /α = IC \/ IE/, 'Physics must retain the common-base current-transfer ratio');

  assert.equal(lessonVideosResponse.status(), 200, 'Lesson video module must be served');
  assert.equal(performanceAnalyticsResponse.status(), 200, 'Performance analytics module must be served');
  assert.equal(smartStudyPlanResponse.status(), 200, 'Adaptive study planner module must be served');
  assert.equal(examCenterResponse.status(), 200, 'Exam center module must be served');
  assert.equal(advancedQuestionBankResponse.status(), 200, 'Expanded six-subject question bank must be served');
  assert.equal(pastExamArchiveResponse.status(), 200, 'Past exam archive module must be served');
  const pastExamArchiveSource = await pastExamArchiveResponse.text();
  assert.match(pastExamArchiveSource, /مراجع الكتب الخارجية/, 'Past exam archive must include the external-book references section');
  assert.match(pastExamArchiveSource, /arabic-emtehan-2026/, 'Archive must include the Arabic previous-exam book reference');
  assert.match(pastExamArchiveSource, /biology-emtehan-2026/, 'Archive must include the Biology previous-exam book reference');
  assert.match(pastExamArchiveSource, /french-bravo-2026/, 'Archive must include the French second-language book reference');
  assert.match(pastExamArchiveSource, /نماذج تدريبية — ليست امتحانات سابقة مؤكدة/, 'Practice models must not be mislabeled as previous official exams');
  assert.match(pastExamArchiveSource, /النماذج 1–11 تبدأ من صفحة 102/, 'Chemistry previous-year model page range must be visible');
  assert.match(pastExamArchiveSource, /2021–2024/, 'Biology previous-year coverage must be visible');
  assert.match(pastExamArchiveSource, /الصفحات 129–209/, 'French booklet index page range must be visible');
  assert.match(pastExamArchiveSource, /تفاصيل الفهرس/, 'External-book records must expose index details');
  assert.match(pastExamArchiveSource, /2023-science-french-second-answer/, 'Archive must include official 2023 second-language French answer key');
  assert.match(pastExamArchiveSource, /2023-science-biology-fr-answer/, 'Archive must include official 2023 Biology French answer key');
  assert.match(pastExamArchiveSource, /2023-math-algebra-answer/, 'Archive must include official 2023 mathematics answer key');
  assert.match(pastExamArchiveSource, /2023-arts-history-answer/, 'Archive must include official 2023 literary-division history answer key');
  assert.match(pastExamArchiveSource, /2023-arts-history-paper-portal/, 'Archive must include official 2023 literary-division History question-paper portal');
  assert.match(pastExamArchiveSource, /2023-arts-geography-paper-portal/, 'Archive must include official 2023 literary-division Geography question-paper portal');
  assert.match(pastExamArchiveSource, /2021-june-trial-portal/, 'Archive must include the official 2021 trial-exam portal as a portal, not a final paper');
  assert.match(pastExamArchiveSource, /2019-biology-first-answer/, 'Archive must include the verified 2019 Biology Ministry answer key as an answer, not a question paper');
  assert.match(pastExamArchiveSource, /2021-math-arabic-trial-paper/, 'Archive must include the verified 2021 trial resource 2021-math-arabic-trial-paper');
  assert.match(pastExamArchiveSource, /2021-biology-arabic-trial-paper/, 'Archive must include the verified 2021 trial resource 2021-biology-arabic-trial-paper');
  assert.match(pastExamArchiveSource, /2021-physics-arabic-trial-paper/, 'Archive must include the verified 2021 trial resource 2021-physics-arabic-trial-paper');
  assert.match(pastExamArchiveSource, /2021-chemistry-arabic-trial-paper/, 'Archive must include the verified 2021 trial resource 2021-chemistry-arabic-trial-paper');
  assert.match(pastExamArchiveSource, /2021-history-trial-paper/, 'Archive must include the verified 2021 trial resource 2021-history-trial-paper');
  assert.match(pastExamArchiveSource, /2021-geography-trial-paper/, 'Archive must include the verified 2021 trial resource 2021-geography-trial-paper');
  assert.match(pastExamArchiveSource, /2021-math-arabic-trial-answer/, 'Archive must include the verified 2021 trial resource 2021-math-arabic-trial-answer');
  assert.match(pastExamArchiveSource, /2021-geography-trial-answer/, 'Archive must include the verified 2021 trial resource 2021-geography-trial-answer');
  assert.match(pastExamArchiveSource, /2023-arts-geography-answer/, 'Archive must include official 2023 literary-division Geography answer key');
  assert.match(pastExamArchiveSource, /const ARTS_2023_KEYS/, 'Archive must include interactive 2023 History and Geography answer keys');
  assert.match(pastExamArchiveSource, /function renderArts2023InteractiveExam/, 'History and Geography must expose interactive grading');
  assert.match(pastExamArchiveSource, /pastExamArtsQuiz/, 'History and Geography interactive answer sheet must render');
  assert.match(pastExamArchiveSource, /32 سؤالًا بدرجة واحدة و12 سؤالًا بدرجتين/, 'Arts quiz must disclose official weighted question distribution');


  for (const examId of [
    '2020-chemistry-hearing-paper',
    '2020-physics-blind-paper',
    '2020-biology-mobility-paper',
    '2020-pure-math-mobility-paper'
  ]) {
    assert.match(pastExamArchiveSource, new RegExp('"id": "' + examId + '"'), 'Archive must include the verified 2020 Ministry paper ' + examId);
  }
  assert.match(pastExamArchiveSource, /ورقة امتحان وزارة رسمية — نسخة دمج/, 'Inclusive exam papers must be clearly labeled as special-accommodation versions');

  assert.match(pastExamArchiveSource, /2023-official-question-paper-portal/, 'Archive must link to the official Ministry question-paper portal');
  assert.match(pastExamArchiveSource, /2024-official-question-and-answer-portal/, 'Archive must link to the official 2024 questions and answer resource');
  assert.match(pastExamArchiveSource, /2026-official-models-portal/, 'Archive must link to the official 2026 model-exam portal');
  const examCatalogStart = pastExamArchiveSource.indexOf('const EXAMS = [');
  const examCatalogEnd = pastExamArchiveSource.indexOf('];', examCatalogStart);
  const examCatalogSource = pastExamArchiveSource.slice(examCatalogStart, examCatalogEnd);
  const examRecordCount = (examCatalogSource.match(/"id":/g) || []).length;
  const classifiedRecordCount = (examCatalogSource.match(/"fileKind":/g) || []).length;
  assert.equal(classifiedRecordCount, examRecordCount, 'Every archive resource must declare whether it is a paper, answer key, model, or portal');
  for (const portalId of [
    '2023-ministry-exam-portal',
    '2023-official-question-paper-portal',
    '2023-arts-history-paper-portal',
    '2023-arts-geography-paper-portal',
    '2024-madrasetna-plus',
    '2024-official-question-and-answer-portal',
    '2025-ministry-models',
    '2026-official-models-portal'
  ]) {
    const portalRecord = examCatalogSource.slice(examCatalogSource.indexOf('"id": "' + portalId + '"'));
    assert.match(portalRecord, /"fileKind": "portal"/, 'Portal links must not be presented as direct exam-paper files: ' + portalId);
  }

  assert.match(pastExamArchiveSource, /ARABIC_2023_MODEL_A_KEY/, 'Archive must include the 2023 Arabic model A answer key');
  for (const model of ['A', 'B', 'C', 'D']) {
    assert.match(pastExamArchiveSource, new RegExp('ARABIC_2023_MODEL_' + model + '_KEY'), 'Archive must include the 2023 Arabic model ' + model + ' answer key');
  }
  assert.match(pastExamArchiveSource, /pastExamArabicModel/, 'Arabic interactive exam must allow selecting all four official models');
  assert.match(pastExamArchiveSource, /pastExamArabicQuiz/, 'Archive must render an interactive answer sheet');
  for (const model of ['A', 'B', 'C', 'D']) {
    assert.match(pastExamArchiveSource, new RegExp('CHEMISTRY_2023_MODEL_' + model + '_KEY'), 'Archive must include the 2023 Chemistry model ' + model + ' answer key');
  }
  assert.match(pastExamArchiveSource, /pastExamChemistryModel/, 'Chemistry quiz must allow selecting all four official models');
  assert.match(pastExamArchiveSource, /44 سؤالًا موضوعيًا/, 'Chemistry quiz must grade 44 objective questions');
  assert.match(pastExamArchiveSource, /CHEMISTRY_2023_WEIGHTS/, 'Chemistry quiz must apply the Ministry mark distribution');
  assert.match(pastExamArchiveSource, /scinece-exammodels\.pdf#page=53/, 'Chemistry quiz must link to the official Ministry answer-key PDF');
  assert.match(pastExamArchiveSource, /mediafire\.com\/file\//, 'Chemistry quiz must provide the external question-paper archive link');
  assert.match(pastExamArchiveSource, /PHYSICS_2023_MODEL_[ABCD]_KEY/, 'Archive must include official Arabic Physics 2023 answer keys');
  for (const model of ['A', 'B', 'C', 'D']) {
    assert.match(pastExamArchiveSource, new RegExp('PHYSICS_2023_MODEL_' + model + '_KEY'), 'Archive must include the 2023 Physics model ' + model + ' answer key');
  }
  assert.match(pastExamArchiveSource, /pastExamPhysicsModel/, 'Physics quiz must allow selecting all four official models');
  for (const model of ['A', 'B', 'C', 'D']) {
    assert.match(pastExamArchiveSource, new RegExp('BIOLOGY_2023_MODEL_' + model + '_KEY'), 'Archive must include the 2023 Biology model ' + model + ' answer key');
  }
  assert.match(pastExamArchiveSource, /pastExamBiologyModel/, 'Biology quiz must allow selecting all four official models');
  assert.ok(pastExamArchiveSource.includes('scinece-exammodels.pdf#page=98'), 'Biology quiz must link to the official Ministry answer-key page');
  assert.ok(pastExamArchiveSource.includes('ta3lemkonline.com/2023/08/2023_33.html'), 'Biology quiz must link to a separate exam-paper archive page');
  for (const branch of ['statics', 'dynamics', 'calculus', 'algebra']) {
    assert.match(pastExamArchiveSource, new RegExp(branch + ': \\{'), 'Math archive must include the ' + branch + ' branch');
    for (const model of ['أ', 'ب', 'ج', 'د']) {
      const branchStart = pastExamArchiveSource.indexOf(branch + ': {', pastExamArchiveSource.indexOf('const MATH_2023_KEYS'));
      const branchSource = pastExamArchiveSource.slice(branchStart, branchStart + 1800);
      const keyStart = branchSource.indexOf(model + ': [');
      const keyEnd = branchSource.indexOf(']', keyStart);
      const keyLine = keyStart >= 0 && keyEnd >= 0 ? branchSource.slice(keyStart, keyEnd + 1) : '';
      assert.ok(keyLine, 'Math archive must include ' + branch + ' model ' + model);
      assert.equal((keyLine.match(/'[^']+'/g) || []).length, 18, branch + ' model ' + model + ' must contain 18 objective answers');
    }
  }
  assert.ok(pastExamArchiveSource.includes('${MATH_2023_ANSWER_URL}#page=82'), 'Math archive must link to the official Statics paper');
  assert.ok(pastExamArchiveSource.includes('${MATH_2023_ANSWER_URL}#page=97'), 'Math archive must link to the official Dynamics paper');
  assert.ok(pastExamArchiveSource.includes('${MATH_2023_ANSWER_URL}#page=112'), 'Math archive must link to the official Calculus paper');
  assert.ok(pastExamArchiveSource.includes('${MATH_2023_ANSWER_URL}#page=127'), 'Math archive must link to the official Algebra and Geometry paper');
  for (const subject of ['first', 'second']) {
    const subjectStart = pastExamArchiveSource.indexOf(subject + ': {', pastExamArchiveSource.indexOf('const ENGLISH_2023_KEYS'));
    assert.ok(subjectStart >= 0, 'English archive must include ' + subject + ' language');
    const subjectSource = pastExamArchiveSource.slice(subjectStart, subjectStart + 3000);
    for (const model of ['A', 'B', 'C', 'D']) {
      const modelStart = subjectSource.indexOf(model + ': [');
      const modelEnd = subjectSource.indexOf(']', modelStart);
      assert.ok(modelStart >= 0 && modelEnd > modelStart, 'English archive must include ' + subject + ' model ' + model);
      const keySource = subjectSource.slice(modelStart, modelEnd + 1);
      const expectedCount = subject === 'first' ? 34 : 29;
      assert.equal((keySource.match(/'[^']+'/g) || []).length, expectedCount, subject + ' model ' + model + ' must have ' + expectedCount + ' objective answers');
    }
  }
  assert.ok(pastExamArchiveSource.includes('bablsheet.blob.core.windows.net/examq2023/09.pdf'), 'Second English paper must have a question-paper PDF link');
  assert.ok(pastExamArchiveSource.includes('English-exam-3secondary.html'), 'First English paper must have an external archive reference');
  assert.ok(pastExamArchiveSource.includes('scinece-exammodels.pdf#page=8'), 'First English answer key must link to the Ministry PDF');
  assert.ok(pastExamArchiveSource.includes('scinece-exammodels.pdf#page=28'), 'Second English answer key must link to the Ministry PDF');
  assert.match(pastExamArchiveSource, /44 سؤالًا موضوعيًا/, 'Physics quiz must grade 44 objective questions');
  assert.match(pastExamArchiveSource, /PHYSICS_2023_WEIGHTS/, 'Physics quiz must apply the Ministry mark distribution');
  assert.match(pastExamArchiveSource, /scinece-exammodels\.pdf#page=68/, 'Physics quiz must link to the official Ministry answer-key PDF');
  assert.match(pastExamArchiveSource, /ta3lemkonline\.com\/2023\/08\/2023_32\.html/, 'Physics quiz must link to a separate exam-paper download page');
  assert.match(pastExamArchiveSource, /51 سؤالًا موضوعيًا/, 'Arabic answer sheet must clearly limit automatic grading to 51 objective questions');
  assert.match(pastExamArchiveSource, /arts-answermodels\.pdf#page=4/, 'Arabic quiz must link to the Ministry answer-key PDF');
  assert.match(pastExamArchiveSource, /drive\.google\.com\/file\/d\//, 'Arabic quiz must provide a separate question-paper link');
  assert.equal(dashboardResponse.status(), 200, 'Smart dashboard module must be served');
  assert.equal(smartRevisionResponse.status(), 200, 'Smart revision module must be served');
  assert.equal(ministryLibraryResponse.status(), 200, 'Ministry library module must be served');
  assert.equal(englishCoachResponse.status(), 200, 'English coach module must be served');
  assert.equal(preferencesResponse.status(), 200, 'Preferences module must be served');
  assert.equal(mathMemoResponse.status(), 200, 'Mathematics memo must be served');
  assert.equal(chemistryReferenceReviewResponse.status(), 200, 'Chemistry reference review must be served');
  const chemistryReferenceReviewSource = await chemistryReferenceReviewResponse.text();
  assert.match(chemistryReferenceReviewSource, /Cu²⁺ توزيعه \[Ar\] 3d⁹/,
    'Chemistry review must classify copper as transition because Cu2+ has an incomplete d subshell');
  assert.doesNotMatch(chemistryReferenceReviewSource, /Zn وCu وHg تُذكر كعناصر غير انتقالية/,
    'Chemistry review must not misclassify copper alongside zinc and mercury');
  assert.equal(biologyMemoResponse.status(), 200, 'Biology memo must be served');
  const biologyMemoSource = await biologyMemoResponse.text();
  assert.match(biologyMemoSource, /الأوكينيت المتحرك ثم الكيس البيضي/,
    'Biology memo must place meiosis after oocyst formation in the Plasmodium life cycle');
  assert.match(biologyMemoSource, /ضربة القوة التي تنفذها رؤوس الميوسين/,
    'Biology memo must explain the myosin power stroke rather than saying ATP directly pulls actin');
  assert.match(biologyMemoSource, /بعض الإنزيمات تنتج أطرافًا لاصقة وأخرى تنتج أطرافًا مستوية/,
    'Biology memo must distinguish sticky and blunt restriction-enzyme ends');
  assert.doesNotMatch(biologyMemoSource, /الأحماض الأمينية غير البروتينية\s*\([^)]*السيفالوسبورين/,
    'Biology memo must not classify cephalosporins as non-protein amino acids');
  const mathMemoSource = await mathMemoResponse.text();
  assert.ok(mathMemoSource.includes('د²ص/دس²') && mathMemoSource.includes('مقعرًا لأعلى') && mathMemoSource.includes('مقعرًا لأسفل'), 'Mathematics memo must present the correct second-derivative concavity rules');
  assert.ok(mathMemoSource.includes('(أ + ب ω) ÷ (أ ω² + ب) = ω،'), 'Cube-root identity must simplify to omega, not omega squared');
  assert.ok(mathMemoSource.includes('لا يساوي المقام صفرًا') || mathMemoSource.includes('ألا يساوي المقام صفرًا'), 'Complex quotient identity must state its nonzero-denominator condition');
  assert.match(mathMemoSource, /النسبة بين حدين متتاليين/,
    'Math memo must explain the ratio of consecutive binomial terms');
  assert.match(mathMemoSource, /التكامل بالتعويض/,
    'Math memo must include substitution integration');
  assert.match(mathMemoSource, /التكامل بالتجزئة/,
    'Math memo must include integration by parts');
  assert.match(mathMemoSource, /حدود النظام وسرعة الكتلة الداخلة أو الخارجة/,
    'Math memo must explain the mass-flow caveat for variable-mass systems');
  assert.doesNotMatch(mathMemoSource, /التباديل والتوافيق|المحددات والمصفوفات/,
    'Math memo must not present unrelated combinatorics or matrices as current textbook chapters');

  assert.ok(mathMemoSource.includes('عندما يكون م معرّفًا وغير صفر، يكون ميل العمودي = −١/م'),
    'Normal-line slope must be restricted to finite non-zero tangent slopes');
  assert.ok(mathMemoSource.includes('حيث ن ≠ −١'),
    'Power-rule integration must state the exponent exclusion');
  assert.ok(mathMemoSource.includes('نصف قطر خارجي ر ونصف قطر داخلي نق') &&
    mathMemoSource.includes('(ر² − نق²)'),
    'Washer volumes must use outer and inner radii rather than an unconditional absolute difference');
  assert.ok(mathMemoSource.includes('لا تستخدم الفرق المطلق بين مربعي الدالتين تلقائيًا'),
    'Washer guidance must warn about regions crossing the axis');
  assert.ok(mathMemoSource.includes('الدفع = ∫ ق(t) دن') &&
    mathMemoSource.includes('إذا كانت القوة ثابتة خلال الفترة'),
    'Impulse must use force integration and reserve F times delta-t for constant force');
  assert.ok(mathMemoSource.includes('النظام المعزول') &&
    mathMemoSource.includes('الدفع الخارجي المحصل مهمل'),
    'Momentum conservation must state its isolated-system or negligible-external-impulse condition');
  assert.ok(mathMemoSource.includes('القدرة اللحظية = د(الشغل)/دن = ق · ع') &&
    mathMemoSource.includes('جتا θ'),
    'Instantaneous power must use the force-velocity dot product');
  assert.ok(mathMemoSource.includes('متطلب قبلي') &&
    mathMemoSource.includes('العزوم والاتزان المستوي') &&
    mathMemoSource.includes('الاتزان الفراغي ثلاثي الأبعاد'),
    'The memo must distinguish prerequisite friction, planar statics, and 3D equilibrium enrichment');

  const scriptOrder = await page.locator('script[src]').evaluateAll(nodes => nodes.map(node => node.getAttribute('src')));
  assert.ok(scriptOrder.indexOf('./assets/js/core/storage.js') < scriptOrder.indexOf('./assets/js/core/navigation.js'), 'Storage must load before navigation');
  assert.ok(scriptOrder.indexOf('./assets/js/core/navigation.js') < scriptOrder.indexOf('./assets/js/features/schedule.js'), 'Navigation must load before feature modules');
  assert.ok(scriptOrder.indexOf('./assets/js/features/schedule.js') < scriptOrder.indexOf('./assets/js/features/notes.js'), 'Schedule must load before notes feature');
  assert.ok(scriptOrder.indexOf('./assets/js/features/notes.js') < scriptOrder.indexOf('./assets/js/features/words.js'), 'Notes must load before words feature');
  assert.ok(scriptOrder.indexOf('./assets/js/features/words.js') < scriptOrder.indexOf('./assets/js/features/practice.js'), 'Words must load before practice feature');
  assert.ok(scriptOrder.indexOf('./assets/js/features/practice.js') < scriptOrder.indexOf('./assets/js/features/mistakes.js'), 'Practice must load before mistakes feature');
  assert.ok(scriptOrder.indexOf('./assets/js/features/mistakes.js') < scriptOrder.indexOf('./assets/js/features/tools.js'), 'Mistakes must load before tools feature');
  assert.ok(scriptOrder.indexOf('./assets/js/features/tools.js') < scriptOrder.indexOf('./assets/js/features/english-course.js'), 'Tools must load before English course feature');
  assert.ok(scriptOrder.indexOf('./assets/js/features/english-course.js') < scriptOrder.indexOf('./assets/js/features/english-learning-path.js'), 'English summary course must load before separate learning path');
  assert.ok(scriptOrder.indexOf('./assets/js/features/english-learning-path.js') < scriptOrder.indexOf('./assets/js/features/subject-courses.js'), 'English learning path must load before subject courses');
  assert.ok(scriptOrder.indexOf('./assets/js/features/subject-courses.js') < scriptOrder.indexOf('./assets/js/features/physics-reference.js'), 'Subject course module must load before Physics reference');
  assert.ok(scriptOrder.indexOf('./assets/js/features/physics-reference.js') < scriptOrder.indexOf('./assets/js/features/chemistry-english-review.js'), 'Reference review module must load after Physics reference');
  assert.ok(scriptOrder.indexOf('./assets/js/features/chemistry-english-review.js') < scriptOrder.indexOf('./assets/js/features/performance-analytics.js'), 'Performance analytics must load after reference utilities');
  assert.ok(scriptOrder.indexOf('./assets/js/features/performance-analytics.js') < scriptOrder.indexOf('./assets/js/features/exam-center.js'), 'Performance analytics must load before exam center');
  assert.ok(scriptOrder.indexOf('./assets/js/features/english-learning-path.js') < scriptOrder.indexOf('./assets/js/features/dashboard.js'), 'English progress source must load before dashboard');
  assert.ok(scriptOrder.indexOf('./assets/js/features/dashboard.js') < scriptOrder.indexOf('./assets/js/features/smart-revision.js'), 'Dashboard must load before smart revision');
  assert.ok(scriptOrder.indexOf('./assets/js/features/smart-revision.js') < scriptOrder.indexOf('./assets/js/app.js'), 'Smart revision module must load before app initialization');
  assert.ok(scriptOrder.indexOf('./assets/js/features/exam-center.js') < scriptOrder.indexOf('./assets/js/features/ministry-library.js'), 'Exam center must load before Ministry library feature');
  assert.ok(scriptOrder.indexOf('./assets/js/features/ministry-library.js') < scriptOrder.indexOf('./assets/js/features/english-coach.js'), 'Ministry library must load before English coach feature');
  assert.ok(scriptOrder.indexOf('./assets/js/features/english-coach.js') < scriptOrder.indexOf('./assets/js/features/preferences.js'), 'English coach must load before preferences feature');
  assert.ok(scriptOrder.indexOf('./assets/js/features/preferences.js') < scriptOrder.indexOf('./assets/js/app.js'), 'Preferences must load before app bootstrap');
  const appSource = await jsResponse.text();
  assert.ok(appSource.indexOf('StudyPreferences.init') < appSource.indexOf('StudyTools.init'), 'Preferences must initialize before tools receive its refresh callback');
  assert.equal(await page.evaluate(() => typeof window.StudyNotes?.init), 'function', 'Notes module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyWords?.init), 'function', 'Words module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyPractice?.init), 'function', 'Practice module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyMistakes?.init), 'function', 'Mistakes module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyTools?.init), 'function', 'Tools module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyEnglishCourse?.init), 'function', 'English course module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyEnglishPath?.init), 'function', 'Separate English learning path must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudySubjectCourses?.init), 'function', 'Subject courses module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyPhysicsReference?.init), 'function', 'Physics reference module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyReferenceReviews?.init), 'function', 'Chemistry, English, and Arabic review module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyPerformanceAnalytics?.init), 'function', 'Performance analytics module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyExamCenter?.init), 'function', 'Exam center module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyPastExamArchive?.init), 'function', 'Past exam archive module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyMinistryLibrary?.init), 'function', 'Ministry library module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.ecRender), 'function', 'English course renderer must be available to tab navigation');
  assert.equal(await page.evaluate(() => typeof window.StudyEnglishCoach?.init), 'function', 'English coach module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudyAITutor), 'undefined', 'The removed AI tutor must not initialize in the student interface');
  assert.equal(await page.evaluate(() => typeof window.StudyPreferences?.init), 'function', 'Preferences module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.StudySchedule?.init), 'function', 'Schedule module must expose its initializer');
  assert.equal(await page.evaluate(() => typeof window.activateTab), 'function', 'Navigation module must expose tab activation');
  assert.match(await page.title(), /Ahmed Study Platform/);
  await page.locator('#welcomeScreen').waitFor({ state: 'visible' });
  const desktopWelcome = page.locator('#welcomeScreen img.welcome-desktop');
  const mobileWelcome = page.locator('#welcomeScreen img.welcome-mobile');
  assert.equal(await desktopWelcome.getAttribute('src'), './assets/images/welcome-screen.svg', 'Desktop welcome artwork must be present');
  assert.equal(await mobileWelcome.getAttribute('src'), './assets/images/welcome-screen-mobile.svg', 'Mobile welcome artwork must be present');
  assert.equal(await desktopWelcome.isVisible(), true, 'Desktop welcome artwork must be visible at desktop width');
  assert.equal(await mobileWelcome.isVisible(), false, 'Mobile welcome artwork must be hidden at desktop width');
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await desktopWelcome.isVisible(), false, 'Desktop welcome artwork must be hidden on mobile');
  assert.equal(await mobileWelcome.isVisible(), true, 'Portrait welcome artwork must be visible on mobile');
  await page.setViewportSize({ width: 1365, height: 900 });
  await page.locator('#enterPlatform').click();
  await page.locator('#welcomeScreen').waitFor({ state: 'hidden' });
  await page.locator('#home').waitFor({ state: 'visible' });
  const installPromptResult = await page.evaluate(() => {
    const button = document.getElementById('pwaInstallButton');
    const event = new Event('beforeinstallprompt', { cancelable: true });
    event.prompt = async () => {
      window.__pwaInstallPromptCalls = (window.__pwaInstallPromptCalls || 0) + 1;
    };
    event.userChoice = Promise.resolve({ outcome: 'accepted' });
    window.dispatchEvent(event);
    return { exists: Boolean(button), visible: Boolean(button && !button.hidden), prevented: event.defaultPrevented };
  });
  assert.equal(installPromptResult.exists, true, 'Platform header must include an install action');
  assert.equal(installPromptResult.visible, true, 'Install action must appear when the browser offers installation');
  assert.equal(installPromptResult.prevented, true, 'Install prompt must be deferred until the user taps the action');
  await page.locator('#pwaInstallButton').click();
  await page.waitForFunction(() => document.getElementById('pwaInstallButton').hidden);
  assert.equal(await page.evaluate(() => window.__pwaInstallPromptCalls), 1, 'Install action must invoke the browser prompt exactly once');
  assert.equal(await page.locator('.tabs [role="tab"]').count(), 20, 'All 20 primary tabs, excluding the removed AI teacher, must remain available');
  await page.locator('[data-tab="mfhamtshTeacher"]').click();
  await page.locator('#mfhamtshTeacher h2').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#mfhamtshTeacher .mfhamtsh-subject-card').count(), 5, 'On-demand teacher must show the five core subjects for the math track');
  await page.locator('#mfhamtshTeacher [data-go-tab="physics2027"]').first().click();
  await page.locator('#physics2027').waitFor({ state: 'visible' });
  await page.locator('#studyFromZeroRoot').waitFor({ state: 'visible' });
  await page.locator('[data-tab="home"]').click();
  const academicQuestionAudit = await page.evaluate(() => {
    const subjects = [
      ['arabic2027', () => window.StudySubjectCourses.getExamQuestions('arabic2027')],
      ['english2027', () => window.StudyEnglishCourse.getExamQuestions()],
      ['chemistry2027', () => window.StudySubjectCourses.getExamQuestions('chemistry2027')],
      ['physics2027', () => window.StudySubjectCourses.getExamQuestions('physics2027')],
      ['biology2027', () => window.StudySubjectCourses.getExamQuestions('biology2027')],
      ['math2027', () => window.StudySubjectCourses.getExamQuestions('math2027')]
    ];
    return subjects.map(([id, getCourse]) => {
      const course = getCourse() || [];
      const advanced = window.StudyAdvancedQuestionBank.getExamQuestions(id) || [];
      const all = course.concat(advanced);
      const malformed = all.filter(question =>
        typeof question.question !== 'string' || !question.question.trim() ||
        !Array.isArray(question.options) || question.options.length !== 4 ||
        !Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length ||
        typeof question.explanation !== 'string' || !question.explanation.trim()
      );
      return {id, courseCount:course.length, advancedCount:advanced.length, total:all.length, malformed:malformed.length};
    });
  });
  assert.equal(academicQuestionAudit.length, 6, 'Academic question audit must include all six core subjects');
  const curriculumCoverageAudit = await page.evaluate(() => {
    const catalog = window.StudySubjectCourses.getCourseCatalog();
    const arabic = catalog.find(course => course.id === 'arabic2027');
    const biology = catalog.find(course => course.id === 'biology2027');
    const math = catalog.find(course => course.id === 'math2027');
    const applied = math.units.find(unit => unit.name === 'استكمال موضوعات الرياضيات التطبيقية من فهرس الكتاب');
    return {
      biologyUnits: biology.units.map(unit => unit.name),
      biologyLessons: biology.units.flatMap(unit => unit.lessons.map(lesson => lesson.title)),
      mathLessons: math.units.flatMap(unit => unit.lessons.map(lesson => lesson.title)),
      appliedTopics: applied ? applied.lessons.map(lesson => lesson.title) : [],
      arabicLessons: arabic.units.flatMap(unit => unit.lessons.map(lesson => lesson.title))
    };
  });
  assert.equal(curriculumCoverageAudit.mathLessons.length, 43,
    'Mathematics course must expose all 43 lessons after the two new Pure Math coverage lessons are added');
  for (const title of ['النسبة بين حدين متتاليين في مفكوك ذات الحدين','الجذور التكعيبية للواحد',
    'معادلة المستوى في الفراغ','تزايد وتناقص الدوال','القيم العظمى والصغرى','دراسة المنحنيات',
    'تطبيقات القيم القصوى','تكامل الدوال الأسية واللوغاريتمية','طرق التكامل','التكامل المحدد',
    'تطبيقات التكامل المحدد','تفاضل وتكامل الدوال المتجهة','اتزان مجموعة من القوى المستوية']) {
    assert.ok(curriculumCoverageAudit.mathLessons.includes(title),
      'Mathematics course must expose the independent textbook topic: ' + title);
  }
  assert.equal(curriculumCoverageAudit.biologyLessons.length, 31,
    'Biology course must expose all 31 individual lessons and supplementary chapter topics');
  assert.equal(curriculumCoverageAudit.arabicLessons.length, 51,
    'Arabic course must expose the existing curriculum lessons plus 22 separate Days chapters');
  for (const title of ['الرواية','المسرحية','المقال','في إعراب الفعل','الأدوات','الممنوع من الصرف']) {
    assert.ok(curriculumCoverageAudit.arabicLessons.includes(title),
      'Arabic course must include: ' + title);
  }
  const officialDaysChapters = [
    'خيالات الطفولة','ذاكرة صبي','أسرتي','مرارة الفشل','الشيخ الصغير',
    'سعادة لا تدوم','الاستعداد للأزهر','العلم بين مكانتين','سهام القدر',
    'بشرى صادقة','بين أب وابنته','من البيت إلى الأزهر','حب الصبي للأزهر',
    'وحدة الصبي في غرفته','الحاج علي وشباب الأزهر','الإمام محمد عبده والأزهر',
    'انتساب الصبي للأزهر','قسوة الوحدة','فرحة الصبي','تغير حياة الصبي',
    'تمرد الصبي','إقبال الصبي على الأدب'
  ];
  for (const title of officialDaysChapters) {
    assert.ok(curriculumCoverageAudit.arabicLessons.includes(title),
      'Arabic Days course must expose the official individual chapter: ' + title);
  }
  assert.equal(curriculumCoverageAudit.biologyUnits.length, 7,
    'Biology course must expose the seven textbook chapters as separate units');
  for (const chapter of ['الفصل الخامس: الحمض النووي DNA',
    'الفصل السادس: الأحماض النووية وتخليق البروتين',
    'الفصل السابع: الأحياء وعلوم الأرض']) {
    assert.ok(curriculumCoverageAudit.biologyUnits.includes(chapter),
      'Biology course must include the separate official chapter: ' + chapter);
  }
  for (const topic of ['محصلة القوى المتوازية المستوية', 'الازدواج المحصل',
    'حركة الأجسام متغيرة الكتلة أو العجلة', 'حركة الأجسام المتصلة', 'الشغل', 'الطاقة', 'القدرة']) {
    assert.ok(curriculumCoverageAudit.appliedTopics.includes(topic),
      'Applied mathematics must cover the official topic: ' + topic);
  }
  assert.equal(curriculumCoverageAudit.appliedTopics.length, 7,
    'Applied mathematics syllabus supplement must retain seven separately assessable lessons');
  const biologyChapterLessonCounts = await page.evaluate(() => {
    const course = window.StudySubjectCourses.getCourseCatalog().find(item => item.id === 'biology2027');
    return course.units.map(unit => ({name:unit.name, lessons:unit.lessons.map(lesson => lesson.title)}));
  });
  assert.equal(biologyChapterLessonCounts[2].lessons.length, 5,
    'Biology reproduction chapter must cover the five textbook lesson groups');
  assert.equal(biologyChapterLessonCounts[3].lessons.length, 3,
    'Biology immunity chapter must expose plant immunity, human immunity, and the immune mechanism');
  for (const title of ['جهود العلماء لمعرفة المادة الوراثية للكائن الحي','DNA في أوليات وحقيقيات النواة',
    'تركيب المحتوى الجيني','الطفرات']) {
    assert.ok(biologyChapterLessonCounts[4].lessons.includes(title),
      'Biology DNA chapter must include: ' + title);
  }
  for (const title of ['التكنولوجيا الجزيئية','الهندسة الوراثية']) {
    assert.ok(biologyChapterLessonCounts[5].lessons.includes(title),
      'Biology protein-synthesis chapter must include: ' + title);
  }
  for (const title of ['مكونات كوكب الأرض','العوامل الجيولوجية المشكلة لصور القشرة الأرضية',
    'الزمن الجيولوجي','أنواع الصخور: الصخور النارية',
    'أنواع الصخور: الصخور الرسوبية والصخور المتحولة','دورة الصخور']) {
    assert.ok(biologyChapterLessonCounts[6].lessons.includes(title),
      'Biology Earth-sciences chapter must include: ' + title);
  }
  assert.ok(curriculumCoverageAudit.biologyLessons.includes('الحمض النووي DNA والمعلومات الوراثية'),
    'Biology DNA chapter must retain its lesson');

  for (const subject of academicQuestionAudit) {
    assert.ok(subject.courseCount >= 15, subject.id + ' must retain its lesson-level question bank');
    assert.equal(subject.advancedCount, 15, subject.id + ' must provide fifteen curriculum-tagged additional questions');
    assert.equal(subject.total >= 30, true, subject.id + ' must provide a sufficiently broad combined practice pool');
    assert.equal(subject.malformed, 0, subject.id + ' must have four options, a valid answer key, and a non-empty explanation for every question');
  }


  await page.locator('[data-tab="allSubjects2027"]').click();
  const allSubjectsHub = page.locator('#allSubjectsHub');
  assert.equal(await allSubjectsHub.isVisible(), true, 'All Subjects 2027 must open as one main section');
  assert.equal(await allSubjectsHub.locator('#trackCoreSubjects .all-subjects-card:visible').count(), 5, 'The Science track must show its five core subjects first');
  assert.equal(await allSubjectsHub.locator('#trackAdditionalSubjects .all-subjects-card:visible').count(), 1, 'The Science track must keep Mathematics available as an additional subject');
  assert.equal(await page.locator('#allSubjects2027 > #allSubjectsContent > section[id]').count(), 6, 'All six original subject pages must be grouped inside the combined section');
  await page.locator('#trk').selectOption('math');
  const mathTrackSubjects = await page.locator('#trackCoreSubjects .all-subjects-card:visible').evaluateAll(cards => cards.map(card => card.dataset.trackSubject).sort());
  assert.deepEqual(mathTrackSubjects, ['arabic','chemistry','english','math','physics'].sort(), 'Mathematics track must show the correct five core subjects');
  assert.equal(await page.locator('#trackAdditionalSubjects [data-track-subject="biology"]:visible').count(), 1, 'Biology must remain available as an additional subject for Mathematics track');
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')).track), 'math', 'The selected track must persist in existing local study storage');
  await page.locator('#trk').selectOption('lit');
  const literarySubjects = await page.locator('#trackCoreSubjects .all-subjects-card:visible').evaluateAll(cards => cards.map(card => card.dataset.trackSubject).sort());
  assert.deepEqual(literarySubjects, ['arabic','english','geography','history','statistics'].sort(), 'Literary track must show its five correct core subject cards');
  for (const subject of ['history','geography','statistics']) {
    const card = page.locator('#trackCoreSubjects [data-track-subject="' + subject + '"]');
    assert.equal(await card.locator('.track-coming-soon').count(), 1, subject + ' must be clearly marked as not yet available');
    assert.equal(await card.locator('[data-go-tab]').count(), 0, subject + ' must not expose a non-working navigation button');
  }
  assert.equal(await page.locator('#trackAdditionalSubjects .all-subjects-card:visible').count(), 4, 'Existing science and mathematics materials must remain available as extras for Literary track');
  await page.locator('#trk').selectOption('sci');
  assert.equal(await page.locator('#trackCoreSubjects .all-subjects-card:visible').count(), 5, 'Switching back to Science must restore its core subject list');
  assert.equal(await page.locator('#allSubjects2027 > #allSubjectsContent > section[id]').count(), 6, 'All six original subject pages must be grouped inside the combined section');
  await allSubjectsHub.locator('[data-go-tab="chemistry2027"]').click();
  assert.equal(await page.locator('#allSubjects2027').isVisible(), true, 'The combined section must remain visible while a subject is open');
  assert.equal(await allSubjectsHub.isVisible(), false, 'The subject chooser must hide while an individual subject is open');
  assert.equal(await page.locator('#chemistry2027').isVisible(), true, 'A selected subject must be shown inside the combined section');
  await page.locator('#chemistry2027 .all-subjects-back').click();
  assert.equal(await allSubjectsHub.isVisible(), true, 'The subject back action must return to the six-subject chooser');
  assert.equal(await page.locator('#chemistry2027').isVisible(), false, 'The subject page must hide when returning to the chooser');
  assert.equal(await page.evaluate(() => typeof window.StudySmartRevision?.init), 'function', 'Smart revision module must expose its initializer');
  assert.equal(await page.locator('#reviewCenter #smartReviewRoot').count(), 1, 'Smart revision must have its own content section');
  assert.equal(await page.locator('#smartDashboard .smart-metric').count(), 4, 'Homepage dashboard must show four live learning metrics');
  assert.equal(await page.locator('#smartDashboard .smart-subject').count(), 6, 'Homepage dashboard must show five school subjects and the English learning path');
  assert.equal(await page.locator('#smartDashboard .smart-week-day').count(), 7, 'Dashboard must show a seven-day activity summary');
  assert.equal(await page.locator('#smartDashboard .smart-quick-actions button').count(), 4, 'Dashboard must provide four working study shortcuts');
  assert.equal(await page.locator('#smartDashboard .smart-upcoming-list').count(), 0, 'Dashboard must show an empty-state message when there are no upcoming tasks');
  assert.equal(await page.evaluate(() => typeof window.StudyDashboard?.init), 'function', 'Dashboard module must expose its initializer');
  const progressStats = await page.evaluate(() => ({biology:window.StudySubjectCourses.getProgressStats({subjectLessonDone:{biology2027:{'0-0':true}}}).find(item=>item.id==='biology2027'),english:window.StudyEnglishPath.getProgressStats({englishPathDone:{0:true}})}));
  assert.equal(progressStats.biology.completed, 1, 'Subject dashboard stats must count completed lessons from saved state');
  assert.equal(progressStats.english.completed, 1, 'English dashboard stats must count completed lessons from saved state');
  assert.equal(await page.locator('.tabs [role="tab"][data-tab="allSubjects2027"]').count(), 1, 'The six subjects must share one primary navigation tab');
  for (const subject of ['arabic2027', 'english2027', 'chemistry2027', 'physics2027', 'math2027', 'biology2027']) {
    const subjectPage = page.locator('#allSubjects2027 #' + subject);
    assert.equal(await subjectPage.count(), 1, subject + ' must keep one original content section inside the combined section');
    assert.equal(await subjectPage.locator('.all-subjects-back').count(), 1, subject + ' must provide a return action to the subject chooser');
  }

  // Past exam archive renders verified Ministry resources and filters them accurately.
  await page.locator('[data-tab="pastExamArchive"]').click();
  assert.equal(await page.locator('#pastExamArchiveRoot #pastExamSystem option').count(), 4);
  assert.equal(await page.locator('#pastExamArchiveRoot #pastExamYear option').count(), 9);
  assert.equal(await page.locator('#pastExamArchiveRoot #pastExamFileKind option').count(), 5, 'Archive must provide separate filters for papers, answer keys, models, and portals');
  assert.ok((await page.locator('#pastExamArchiveRoot p.past-exam-note').innerText()).includes('2021 و2022'), 'Archive must disclose years whose official exam papers are not yet verified');
  assert.equal(await page.locator('#pastExamResults .past-exam-card').count(), 59, 'Archive must render fifty-nine catalogued resources');
  await page.locator('#pastExamYear').selectOption('2019');
  assert.ok((await page.locator('#pastExamResults').innerText()).includes('نموذج اختبار الفيزياء — فئة الدمج'), '2019 Physics mobility model must be listed and clearly identified as a special-category resource');
  await page.locator('#pastExamYear').selectOption('2020');
  assert.equal(await page.locator('#pastExamResults .past-exam-card').count(), 7, 'Year filter must isolate the seven in-scope 2020 resources');
  await page.locator('#pastExamYear').selectOption('2023');
  assert.equal(await page.locator('#pastExamResults .past-exam-card').count(), 30, 'Year filter must isolate the thirty in-scope 2023 resources');
  await page.locator('#pastExamYear').selectOption('all');
  await page.locator('#pastExamFileKind').selectOption('paper');
  assert.equal(await page.locator('#pastExamResults .past-exam-card').count(), 8, 'Direct exam papers must be separated from answers, models, and portals');
  await page.locator('#pastExamFileKind').selectOption('answer');
  assert.equal(await page.locator('#pastExamResults .past-exam-card').count(), 31, 'Official answer keys must be independently filterable');
  await page.locator('#pastExamFileKind').selectOption('model');
  assert.equal(await page.locator('#pastExamResults .past-exam-card').count(), 11, 'Official practice and indicative models must be independently filterable');
  await page.locator('#pastExamFileKind').selectOption('portal');
  assert.equal(await page.locator('#pastExamResults .past-exam-card').count(), 9, 'Portal links must be independently filterable');
  await page.locator('#pastExamFileKind').selectOption('all');
  const archiveSubjects = await page.locator('#pastExamSubject option').allTextContents();
  assert.ok(!archiveSubjects.some(subject => /علم النفس|الفلسفة|الاقتصاد|الإحصاء|التربية الوطنية/.test(subject)), 'Subject filter must be limited to the requested core subjects');
  for (const subject of ['التاريخ', 'الجغرافيا']) {
    await page.locator('#pastExamSubject').selectOption(subject);
    assert.ok(await page.locator('#pastExamResults .past-exam-card').count() >= 1, 'Literary core subject must have a verified resource: ' + subject);
  }
  await page.locator('#pastExamSubject').selectOption('all');
  for (const subject of ['اللغة العربية', 'اللغة الأجنبية الأولى', 'اللغة الأجنبية الثانية', 'الكيمياء', 'الفيزياء', 'الأحياء', 'الرياضيات']) {
    await page.locator('#pastExamYear').selectOption('2023');
    await page.locator('#pastExamSubject').selectOption(subject);
    assert.ok(await page.locator('#pastExamResults .past-exam-card').count() >= 1, '2023 core subject must have a catalogued Ministry resource: ' + subject);
  }
  await page.locator('#pastExamSubject').selectOption('all');
  await page.locator('#pastExamYear').selectOption('all');
  assert.equal(await page.locator('#pastExamArchiveRoot a[href="https://moe.gov.eg/"]').count(), 1);

  // Chemistry 2023 interactive answer sheet: all four Ministry keys and weighted objective grading.
  await page.locator('#pastExamChemistryStart').click();
  assert.equal(await page.locator('#pastExamChemistryQuiz [data-chem-answer]').count(), 44, 'Chemistry answer sheet must render 44 objective questions');
  assert.equal(await page.locator('#pastExamChemistryQuiz .past-exam-answer-cell').filter({ hasText: 'سؤال 33' }).count(), 1, 'Chemistry questions 33–44 must be marked as two-point questions');
  await page.locator('#pastExamChemistryQuiz [data-chem-answer="0"]').selectOption('أ');
  await page.locator('#pastExamChemistrySubmit').click();
  assert.ok((await page.locator('#pastExamChemistryQuiz .past-exam-quiz-result').innerText()).includes('من 56'), 'Chemistry result must use the official 56-point objective subtotal');
  assert.ok((await page.locator('#pastExamChemistryQuiz .past-exam-quiz-result').innerText()).includes('60 درجة'), 'Chemistry result must disclose that two essay questions are excluded from the automated score');


  // Every navigation tab must activate its matching content section.
  for (const tab of await page.locator('.tabs [role="tab"]').all()) {
    const target = await tab.getAttribute('data-tab');
    await tab.click();
    await page.locator('#' + target).waitFor({ state: 'visible' });
    assert.equal(await page.locator('.tabs [aria-selected="true"]').getAttribute('data-tab'), target);
  }

  // Every added 2027 subject page must contain real lesson explanations and practice.
  for (const subject of ['arabic2027', 'chemistry2027', 'physics2027', 'math2027', 'biology2027']) {
    await openSubject(subject);
    assert.ok(await page.locator('#' + subject + ' .subject-lesson').count() >= 5, subject + ' must render its lesson list');
    assert.ok(await page.locator('#' + subject + ' [data-subject-progress]').textContent().then(value => value.includes('0%')), subject + ' must show initial progress');
    const progressDashboard = page.locator('#' + subject + ' [data-study-progress-dashboard]');
    assert.equal(await progressDashboard.count(), 1, subject + ' must show one study progress dashboard');
    assert.equal(await progressDashboard.locator('[data-subject-next]').count(), 1, subject + ' must recommend the next incomplete lesson');
    await progressDashboard.locator('[data-subject-next]').click();
    assert.equal(await page.locator('#' + subject + ' [data-subject-units] details.subject-lesson[open]').count(), 1, subject + ' next lesson action must open its lesson');
    await page.locator('#' + subject + ' [data-subject-units] details.subject-lesson[open]').first().locator(':scope > summary').click();
  }
  // Independent Physics 2027 reference: lesson count, search, feedback, progress persistence, and chapter grading.
  await openSubject('physics2027');
  await page.locator('#physicsReferenceRoot .course-hero h2').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#physicsReferenceRoot details.physics-lesson').count(), 27, 'Physics reference must render all 27 lessons');
  assert.equal(await page.locator('#physicsReferenceRoot [data-sfz-ai-physics]').count(), 27, 'All 27 Physics topics must offer expanded AI explanations');
  assert.equal(await page.locator('#physicsReferenceRoot .physics-summary-details').count(), 27, 'Every Physics lesson must provide a quick final summary');
  assert.equal(await page.evaluate(() => window.StudyPhysicsReference.getChapterTests().length), 8, 'Physics reference data must expose all eight chapter assessments');
  const physicsChapterTitles = await page.evaluate(() => window.StudyPhysicsReference.getChapterTests().map(chapter => chapter.chapter));
  const requiredPhysicsTopics = ['التيار الكهربي','التأثير المغناطيسي','الحث الكهرومغناطيسي','دوائر التيار المتردد',
    'ازدواجية الموجة والجسيم','الأطياف الذرية','الليزر','الإلكترونيات الحديثة'];
  assert.deepEqual(requiredPhysicsTopics.map((topic,index) => physicsChapterTitles[index]?.includes(topic)),
    requiredPhysicsTopics.map(() => true), 'Physics chapter sequence must match the 2026/2027 Ministry textbook outline');
  const physicsUnits = await page.evaluate(() => [...new Set(window.StudyPhysicsReference.getLessons().map(lesson => lesson.unit).filter(unit => unit.startsWith('الوحدة')))]);
  assert.deepEqual(physicsUnits, ['الوحدة الأولى: الكهربية التيارية والكهرومغناطيسية','الوحدة الثانية: مقدمة في الفيزياء الحديثة'],
    'Physics reference must contain the two Ministry textbook units');
  const physicsTopicAudit = await page.evaluate(() => window.StudyPhysicsReference.getLessons().map(lesson => lesson.title));
  for (const title of ['المحرك الكهربي','الأميتر الحراري','الدائرة المهتزة LC','دائرة الرنين',
    'إشعاع الجسم الأسود وفرض بلانك','الانبعاث الحراري للإلكترونات','ظاهرة كومتون',
    'المجهر الإلكتروني','الأشعة السينية','الإلكترونيات الرقمية والبوابات المنطقية']) {
    assert.ok(physicsTopicAudit.includes(title), 'Physics reference must expose the standalone topic: ' + title);
  }
  assert.equal(physicsTopicAudit.length, 27, 'Physics reference must expose all 27 lessons');


  await page.locator('#physicsSearch').fill('فاراداي');
  assert.equal(await page.locator('#physicsReferenceRoot details.physics-lesson').count(), 1, 'Physics reference search must filter lessons by topic');
  const physicsReferenceAudit = await page.evaluate(() => {
    const lessons = window.StudyPhysicsReference.getLessons();
    const chapters = window.StudyPhysicsReference.getChapterTests();
    const incompleteLessons = lessons.filter(lesson =>
      !lesson.title || !lesson.chapter || !lesson.example ||
      !Array.isArray(lesson.laws) || lesson.laws.length === 0 ||
      !Array.isArray(lesson.steps) || lesson.steps.length < 2 ||
      !lesson.quiz || !lesson.quiz.q || !lesson.quiz.why ||
      !Array.isArray(lesson.quiz.o) || lesson.quiz.o.length !== 4 ||
      new Set(lesson.quiz.o).size !== 4 ||
      !Number.isInteger(lesson.quiz.a) || lesson.quiz.a < 0 || lesson.quiz.a > 3
    ).map(lesson => lesson.title);
    const chapterQuestions = chapters.flatMap(chapter => chapter.questions);
    const invalidChapterQuestions = chapterQuestions.filter(question =>
      !question.question || !question.explanation ||
      !Array.isArray(question.options) || question.options.length !== 4 ||
      new Set(question.options).size !== 4 ||
      !Number.isInteger(question.answer) || question.answer < 0 || question.answer > 3
    ).map(question => question.title);
    return {
      lessonCount: lessons.length,
      chapterCount: chapters.length,
      questionCount: chapterQuestions.length,
      incompleteLessons,
      invalidChapterQuestions
    };
  });
  assert.equal(physicsReferenceAudit.lessonCount, 27, 'Physics reference must expose all 27 lesson records');
  assert.equal(physicsReferenceAudit.chapterCount, 8, 'Physics reference must expose eight chapter tests');
  assert.equal(physicsReferenceAudit.questionCount, 27, 'Physics chapter tests must reuse all 27 lesson questions');
  assert.deepEqual(physicsReferenceAudit.incompleteLessons, [], 'Every Physics reference lesson must include its example, laws, steps, and a valid four-option quiz');
  assert.deepEqual(physicsReferenceAudit.invalidChapterQuestions, [], 'Every Physics chapter-test question must have four unique options, a valid answer key, and an explanation');

  await page.locator('#physicsSearch').fill('');
  const firstPhysicsLesson = page.locator('#physicsReferenceRoot details.physics-lesson').first();
  await firstPhysicsLesson.locator(':scope > summary').click();
  const firstPhysicsCorrectAnswer = await page.evaluate(() => window.StudyPhysicsReference.getLessons()[0].quiz.a);
  await firstPhysicsLesson.locator('input[name="physics-q-0"][value="' + firstPhysicsCorrectAnswer + '"]').check();
  await firstPhysicsLesson.locator('[data-physics-check="0"]').click();
  assert.match(await firstPhysicsLesson.locator('[data-physics-feedback="0"]').innerText(), /إجابة صحيحة/, 'Physics lesson quiz must provide correct-answer feedback');
  await firstPhysicsLesson.locator('[data-physics-done="0"]').check();
  const physicsState = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1') || '{}'));
  assert.equal(physicsState.physicsLessonDone['0'], true, 'Physics lesson completion must persist in shared study state');
  await page.locator('#physicsReferenceRoot [data-physics-unit-start="0"]').click();
  const physicsChapterTest = page.locator('#physics-unit-test-0');
  await physicsChapterTest.waitFor({ state: 'visible' });
  assert.equal(await physicsChapterTest.locator('.physics-unit-question').count(), 5, 'First Physics chapter test must contain its five lesson questions');
  const physicsChapterAnswers = await page.evaluate(() => window.StudyPhysicsReference.getChapterTests()[0].questions.map(question => question.answer));
  assert.equal(physicsChapterAnswers.length, 5, 'First Physics chapter test must expose five answer keys');
  for (let question = 0; question < physicsChapterAnswers.length; question++) {
    await physicsChapterTest.locator('input[name="physics-unit-0-' + question + '"][value="' + physicsChapterAnswers[question] + '"]').check();
  }
  await physicsChapterTest.locator('[data-physics-unit-submit="0"]').click();
  assert.match(await physicsChapterTest.locator('[data-physics-unit-result]').innerText(), /النتيجة: 5 \/ 5/, 'Physics chapter test must calculate the full score');
  
  await openSubject('biology2027');
  const firstSubjectLesson = page.locator('#biology2027 .subject-lesson').first();
  await firstSubjectLesson.locator(':scope > summary').click();
  await firstSubjectLesson.locator('input[name="biology2027-0-0"]').first().check();
  await firstSubjectLesson.locator('[data-subject-check]').click();
  await firstSubjectLesson.locator('[data-subject-feedback]').waitFor({ state: 'visible' });
  await page.locator('#biology2027 .subject-lesson').first().locator('[data-subject-done]').check();
  assert.ok((await page.locator('#biology2027 [data-subject-progress]').textContent()).includes('1 من'));
  assert.equal(await page.locator('#biology2027 [data-subject-next]').getAttribute('data-subject-next'), '0-1', 'Completing the first Biology lesson must recommend the next incomplete lesson');
  await page.locator('#biology2027 [data-subject-next]').click();
  assert.equal(await page.locator('#biology2027 [data-subject-lesson="0-1"]').getAttribute('open'), '', 'Next lesson action must open the next Biology lesson');

  // Separate English learning path must provide lessons, examples, quizzes, and saved progress without replacing the 2027 summary course.
  await page.locator('[data-tab="englishPath"]').click();
  assert.ok(await page.locator('#englishPath .english-path-lesson').count() >= 15, 'English learning path must render a substantial set of lessons');
  const firstPathLesson = page.locator('#englishPath .english-path-lesson').first();
  await firstPathLesson.locator(':scope > summary').click();
  assert.ok(await firstPathLesson.getByText('أمثلة مع الترجمة').count() === 1, 'English lessons must include explained examples');
  await firstPathLesson.locator('input[type="radio"]').nth(1).check();
  await firstPathLesson.locator('[data-path-check]').click();
  assert.ok((await firstPathLesson.locator('[data-path-feedback]').textContent()).includes('إجابة صحيحة'), 'English lesson quiz must provide feedback');
  await firstPathLesson.locator('[data-path-done]').check();
  assert.ok((await page.locator('#englishPathProgress').textContent()).includes('1 من'), 'English learning progress must update');

  // Exam center: timed assessment, unanswered confirmation, review flags, and resume after reload.
  await page.locator('[data-tab="examCenter"]').click();
  await page.locator('#examSubject').selectOption('biology2027');
  assert.ok((await page.locator('#examBankInfo').textContent()).includes('سؤالًا'), 'Exam center must report the available lesson question bank');
  await page.locator('#examCount').selectOption('5');
  await page.locator('#examMinutes').selectOption('10');
  await page.locator('#examStart').click();
  assert.equal(await page.locator('#examCenterRoot .exam-question').count(), 5, 'Exam center must start with the requested number of questions');
  await page.locator('#examCenterRoot .exam-options input').first().check();
  assert.ok((await page.locator('#examAnswered').textContent()).includes('1 من 5'), 'Exam center must count answered questions');
  await page.locator('#examSubmit').click();
  assert.equal(await page.locator('#examIncompleteWarning').isVisible(), true, 'Exam center must warn before submitting unanswered questions');
  assert.equal(await page.locator('#examCenterRoot .exam-result-hero').count(), 0, 'Exam result must wait for incomplete-submission confirmation');
  await page.locator('#examConfirmSubmit').click();
  await page.locator('#examCenterRoot .exam-result-hero').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#examCenterRoot .exam-review').count(), 5, 'Exam center must review every submitted answer');
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')).examHistory.length), 1, 'Exam result must persist in local study data');
  const examAnalyticsState = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')));
  assert.ok(examAnalyticsState.questionErrors.some(item => item.subjectId === 'biology2027' && item.needsReview), 'Incorrect or unanswered exam-center questions must be retained as reviewable errors');
  assert.equal(await page.locator('#examCenterRoot #examHistory .exam-history-item').count(), 1, 'Exam center must display the saved attempt in history');
  assert.equal(await page.locator('#examCenterRoot .exam-result-stats').count(), 1, 'Exam results must summarize answered, unanswered, duration, and review flags');

  // An unfinished attempt must retain its selected answers and review flags across a full reload.
  await page.locator('#examAgain').click();
  await page.locator('#examSubject').selectOption('biology2027');
  await page.locator('#examCount').selectOption('5');
  await page.locator('#examMinutes').selectOption('10');
  await page.locator('#examStart').click();
  await page.locator('#examCenterRoot .exam-options input').nth(0).check();
  await page.locator('#examCenterRoot .exam-options input').nth(4).check();
  await page.locator('#examCenterRoot [data-exam-flag="0"]').click();
  assert.ok((await page.locator('#examCenterRoot [data-exam-flag="0"]').textContent()).includes('إزالة علامة'), 'Exam center must allow marking a question for later review');
  assert.equal(await page.locator('#examCenterRoot [data-exam-jump].is-flagged').count(), 1, 'Question map must reflect review flags');
  const beforeExamReload = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')).activeExam);
  assert.equal(Object.keys(beforeExamReload.answers).length, 2, 'Selected answers must be saved as the student works');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await reenterAfterReload();
  await page.locator('[data-tab="examCenter"]').click();
  await page.locator('#examCenterRoot .exam-question').first().waitFor({ state: 'visible' });
  assert.equal(await page.locator('#examCenterRoot .exam-question').count(), 5, 'An unfinished exam must resume after reloading the platform');
  assert.ok((await page.locator('#examCenterRoot #examAnswered').textContent()).includes('2 من 5'), 'Saved answers must be restored after reload');
  assert.equal(await page.locator('#examCenterRoot [data-exam-jump].is-flagged').count(), 1, 'Saved review flags must be restored after reload');
  assert.equal(await page.locator('#examCenterRoot .exam-options input:checked').count(), 2, 'Selected choices must remain checked after reload');
  await page.locator('#examSubmit').click();
  assert.equal(await page.locator('#examIncompleteWarning').isVisible(), true, 'Resumed exams must keep incomplete-answer protection');
  await page.locator('#examConfirmSubmit').click();
  await page.locator('#examCenterRoot .exam-result-hero').waitFor({ state: 'visible' });
  const completedExamState = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')));
  assert.equal(completedExamState.examHistory.length, 2, 'Both completed exam attempts must be recorded');
  assert.equal(completedExamState.activeExam, null, 'The active exam snapshot must clear after submission');
  assert.equal(completedExamState.examHistory[0].flagged, 1, 'The submitted attempt must record review flags');
  // Self-test: six subjects, twenty numbered test variants each, untimed submission, results, and saved history.
  await page.locator('[data-tab="selfTest"]').click();
  assert.ok((await page.locator('#selfTestRoot .exam-format-note').textContent()).includes('ليست محاكاة كاملة'), 'Self-test must disclose that its MCQ drills are not a full official-format simulation');
  assert.equal(await page.locator('#selfTestRoot .self-test-subject-card').count(), 6, 'Self-test must list all six subjects');
  await page.locator('#selfTestRoot #customBankSubject').selectOption('math2027');
  await page.locator('#selfTestRoot #customBankDifficulty').selectOption('متقدم');
  assert.match(await page.locator('#selfTestRoot #customBankAvailability').innerText(), /متاح/);
  await page.locator('#selfTestRoot #customBankCount').selectOption('5');
  await page.locator('#selfTestRoot #customBankStart').click();
  assert.equal(await page.locator('#selfTestRoot [data-custom-question]').count(), 5, 'Custom practice must generate the requested number of filtered questions');
  const customQuestionMeta = await page.locator('#selfTestRoot [data-custom-question] .self-test-meta small').allInnerTexts();
  assert.ok(customQuestionMeta.every(value => value.includes('متقدم')), 'Custom practice must respect the selected difficulty filter');
  const customAnswers = await page.evaluate(() => {
    const bank = window.StudySelfTest.getQuestionBank('math2027');
    return [...document.querySelectorAll('#selfTestRoot [data-custom-question]')].map(card => {
      const prompt = card.querySelector('h3')?.textContent?.trim() || '';
      const question = bank.find(item => String(item.question || '').trim() === prompt);
      return Number.isInteger(question?.answer) ? question.answer : 0;
    });
  });
  for (let i = 0; i < customAnswers.length; i++) {
    await page.locator('#selfTestRoot [data-custom-question]').nth(i).locator('input[value="' + customAnswers[i] + '"]').check();
  }
  await page.locator('#customBankSubmit').click();
  await page.locator('#customBankReturn').waitFor({ state: 'visible' });
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')).customQuestionBankHistory.length), 1, 'Custom question-bank attempts must be saved locally');
  await page.locator('#customBankReturn').click();


  const bankAudit = await page.evaluate(() => {
    const ids = ['arabic2027','chemistry2027','physics2027','biology2027','math2027'];
    const banks = ids.map(id => ({id, questions:window.StudySubjectCourses.getExamQuestions(id)}));
    banks.push({id:'english2027', questions:window.StudyEnglishCourse.getExamQuestions()});
    return banks.map(bank => ({
      id: bank.id,
      count: bank.questions.length,
      uniqueQuestionCount: new Set(bank.questions.map(q => String(q.question || '').trim().replace(/\\s+/g, ' ').toLocaleLowerCase())).size,
      invalid: bank.questions.filter(q => !q.question || !String(q.question).trim() || !Array.isArray(q.options) || q.options.length !== 4 || !q.options.every(option => typeof option === 'string' && option.trim()) || new Set(q.options.map(option => option.trim())).size !== 4 || !Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length || !q.options[q.answer] || !q.explanation || !String(q.explanation).trim()).length
    }));
  });
  for (const bank of bankAudit) {
    assert.ok(bank.count >= 10, bank.id + ' must contain at least ten source questions');
    assert.equal(bank.invalid, 0, bank.id + ' must have complete questions and valid answer indexes');
    assert.equal(bank.uniqueQuestionCount, bank.count, bank.id + ' source question bank must not contain duplicate question prompts');
    if (bank.id === 'english2027') assert.equal(bank.count, 40, 'The English course bank must expose its 40 reviewed curriculum questions');
  }
  const expandedBankAudit = await page.evaluate(() => {
    const ids = ['arabic2027','english2027','chemistry2027','physics2027','biology2027','math2027'];
    return ids.map(id => {
      const questions = window.StudyAdvancedQuestionBank.getExamQuestions(id);
      return {
        id,
        count: questions.length,
        invalid: questions.filter(q => !q.question || !q.question.trim() || !Array.isArray(q.options) ||
          q.options.length !== 4 || new Set(q.options).size !== 4 ||
          !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3 ||
          !q.explanation || !q.explanation.trim() ||
          !['أساسي','متوسط','متقدم'].includes(q.difficulty)).length,
        unique: new Set(questions.map(q => q.question.trim())).size
      };
    });
  });
  for (const bank of expandedBankAudit) {
    assert.equal(bank.count, 15, bank.id + ' must add fifteen new curriculum-topic questions');
    assert.equal(bank.invalid, 0, bank.id + ' expanded questions must have valid options, answer indexes, explanations, and difficulty labels');
    assert.equal(bank.unique, bank.count, bank.id + ' expanded questions must not repeat prompts');
  }
  const selfTestSubjectIds = ['arabic2027','english2027','chemistry2027','physics2027','biology2027','math2027'];
  for (const subjectId of selfTestSubjectIds) {
    await page.locator('#selfTestRoot [data-self-test-subject="' + subjectId + '"]').click();
    const examCards = page.locator('#selfTestRoot .self-test-exam-card');
    assert.equal(await examCards.count(), 20, subjectId + ' must provide twenty numbered exams');
    const examNumbers = await examCards.evaluateAll(cards => cards.map(card => Number(card.dataset.selfTestExam)).sort((a,b) => a-b));
    assert.deepEqual(examNumbers, Array.from({length:20}, (_,index) => index + 1), subjectId + ' must expose each exam number from 1 to 20 exactly once');

    const questionSetSignatures = new Set();
    let firstExamSignature = null;
    for (let examNumber = 1; examNumber <= 20; examNumber++) {
      const examCard = page.locator('#selfTestRoot [data-self-test-exam="' + examNumber + '"]');
      assert.equal(await examCard.count(), 1, subjectId + ' exam ' + examNumber + ' must have one unique launch button');
      await examCard.click();
      const questions = page.locator('#selfTestRoot .self-test-question');
      assert.equal(await questions.count(), 10, subjectId + ' exam ' + examNumber + ' must contain exactly ten questions');

      const questionAudit = await questions.evaluateAll(cards => cards.map(card => ({
        question: card.querySelector('h3')?.textContent?.trim() || '',
        options: Array.from(card.querySelectorAll('.self-test-options label span')).map(option => option.textContent.trim()),
        radioCount: card.querySelectorAll('.self-test-options input[type="radio"]').length,
        difficulty: card.dataset.difficulty,
        questionType: card.querySelector('.self-test-meta small')?.textContent || ''
      })));
      const questionTexts = questionAudit.map(item => item.question);
      assert.ok(questionTexts.every(Boolean), subjectId + ' exam ' + examNumber + ' must not contain blank questions');
      assert.equal(new Set(questionTexts).size, 10, subjectId + ' exam ' + examNumber + ' must not repeat a question inside the same exam');
      for (let questionIndex = 0; questionIndex < questionAudit.length; questionIndex++) {
        const item = questionAudit[questionIndex];
        assert.equal(item.radioCount, 4, subjectId + ' exam ' + examNumber + ' question ' + (questionIndex + 1) + ' must provide four choices');
        assert.equal(item.options.length, 4, subjectId + ' exam ' + examNumber + ' question ' + (questionIndex + 1) + ' must display four choice labels');
        assert.ok(item.options.every(Boolean), subjectId + ' exam ' + examNumber + ' question ' + (questionIndex + 1) + ' must not contain blank choices');
        assert.equal(new Set(item.options).size, 4, subjectId + ' exam ' + examNumber + ' question ' + (questionIndex + 1) + ' must not repeat a choice');
        assert.ok(['أساسي','متوسط','متقدم'].includes(item.difficulty), subjectId + ' questions must declare a difficulty level');
        assert.ok(item.questionType.includes(item.difficulty), subjectId + ' question metadata must show its difficulty');
      }
      assert.deepEqual(new Set(questionAudit.map(item => item.difficulty)), new Set(['أساسي','متوسط','متقدم']), subjectId + ' exams must mix all three difficulty levels');

      const signature = questionTexts.slice().sort().join('\\n');
      questionSetSignatures.add(signature);
      if (examNumber === 1) firstExamSignature = signature;
      await page.locator('#selfTestExit').click();
    }

    assert.equal(questionSetSignatures.size, 20, subjectId + ' must provide twenty different question sets, without duplicate exams');
    await page.locator('#selfTestRoot [data-self-test-exam="1"]').click();
    const repeatedExamSignature = await page.locator('#selfTestRoot .self-test-question h3').evaluateAll(nodes =>
      nodes.map(node => node.textContent.trim()).sort().join('\\n')
    );
    assert.equal(repeatedExamSignature, firstExamSignature, subjectId + ' must reproduce the same questions when the same exam is reopened');
    await page.locator('#selfTestExit').click();
    await page.locator('#selfTestBack').click();
  }
  await page.locator('#selfTestRoot [data-self-test-subject="english2027"]').click();
  const englishSelfTestBankCounts = await page.evaluate(() => ({
    course: window.StudyEnglishCourse.getExamQuestions().length,
    advanced: window.StudyAdvancedQuestionBank.getExamQuestions('english2027').length
  }));
  assert.deepEqual(englishSelfTestBankCounts, {course:40, advanced:15},
    'English self-test must combine the 40 course questions with all 15 expanded-bank questions');
  assert.ok((await page.locator('#selfTestRoot').innerText()).includes('بنك هذه المادة يحتوي على 55 سؤالًا'),
    'English 2027 must display its combined 55-question practice bank');
  await page.locator('#selfTestRoot [data-self-test-exam="1"]').click();
  assert.equal(await page.locator('#selfTestRoot .self-test-question').count(), 10, 'English 2027 self-tests must contain ten questions');
  await page.locator('#selfTestExit').click();
  await page.locator('#selfTestBack').click();
  await page.locator('#selfTestRoot [data-self-test-subject="math2027"]').click();
  await page.locator('#selfTestRoot [data-self-test-exam="1"]').click();
  const selfQuestions = page.locator('#selfTestRoot .self-test-question');
  const selfQuestionCount = await selfQuestions.count();
  assert.ok(selfQuestionCount > 0 && selfQuestionCount <= 10, 'Each self-test must contain up to ten questions');
  assert.equal(await page.locator('#selfTestRoot #selfTestSubmit').isDisabled(), true, 'Self-test submission must wait until all answers are selected');
  const selfTestWrongChoices = await page.evaluate(() => {
    const bank = window.StudySelfTest.getQuestionBank('math2027');
    return [...document.querySelectorAll('#selfTestRoot .self-test-question')].map(card => {
      const prompt = card.querySelector('h3')?.textContent?.trim() || '';
      const source = bank.find(item => String(item.question || '').trim() === prompt);
      return Number.isInteger(source?.answer) ? (source.answer + 1) % source.options.length : 0;
    });
  });
  for (let i=0; i<selfQuestionCount; i++) {
    await selfQuestions.nth(i).locator('input[value="' + selfTestWrongChoices[i] + '"]').check();
  }

  assert.equal(await page.locator('#selfTestRoot #selfTestSubmit').isDisabled(), false, 'Self-test must enable submission after every question is answered');
  assert.equal(await page.locator('#selfTestRoot .self-test-result').count(), 0, 'Self-test result must remain hidden before submission');
  await page.locator('#selfTestRoot #selfTestSubmit').click();
  await page.locator('#selfTestRoot .self-test-result').waitFor({state:'visible'});
  assert.equal(await page.locator('#selfTestRoot .self-test-review-card').count(), selfQuestionCount, 'Self-test must show corrections for every submitted question');
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')).selfTestHistory.length), 1, 'Self-test attempt must be saved locally');
  const selfTestAnalyticsState = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')));
  assert.ok(selfTestAnalyticsState.questionErrors.some(item => item.subjectId === 'math2027' && item.lastSource === 'self-test' && item.needsReview), 'Self-test mistakes must be saved with their subject for analytics');
  assert.ok(selfTestAnalyticsState.questionErrors.some(item => item.subjectId === 'biology2027'), 'Exam-center mistakes must remain available alongside self-test mistakes');
  await page.locator('[data-tab="performanceCenter"]').click();
  await page.locator('#performanceCenterRoot .performance-metrics').waitFor({state:'visible'});
  assert.equal(await page.locator('#performanceCenterRoot .performance-plan-day').count(), 7, 'Performance analytics must provide a seven-day review plan');
  assert.ok(await page.locator('#performanceCenterRoot .performance-subject-card').count() >= 2, 'Performance analytics must compare subjects from both assessment types');
  assert.ok(await page.locator('#performanceCenterRoot .performance-topic-card').count() >= 1, 'Performance analytics must identify recorded weak topics');
  await page.locator('#performanceRemedialSubject').selectOption('math2027');
  await page.locator('[data-performance-start]').click();
  const remedialQuestions = page.locator('#performanceCenterRoot .performance-remedial-question');
  assert.ok(await remedialQuestions.count() > 0, 'Targeted practice must be generated from recorded math mistakes');
  const remedialCorrectChoices = await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('study-v1') || '{}');
    return [...document.querySelectorAll('#performanceCenterRoot .performance-remedial-question')].map(card => {
      const prompt = card.querySelector('h3')?.textContent?.trim() || '';
      const source = (saved.questionErrors || []).find(item => item.question === prompt && item.subjectId === 'math2027');
      return Number.isInteger(source?.answer) ? source.answer : 0;
    });
  });
  for (let index = 0; index < await remedialQuestions.count(); index++) {
    await remedialQuestions.nth(index).locator('input[value="' + remedialCorrectChoices[index] + '"]').check();
  }
  await page.locator('[data-remedial-submit]').click();
  await page.locator('#performanceCenterRoot .performance-result-hero').waitFor({state:'visible'});
  assert.match(await page.locator('#performanceCenterRoot .performance-result-hero').innerText(), /100%/, 'A fully correct remedial quiz must show full marks');
  const remedialState = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')));
  assert.equal(remedialState.remedialHistory.length, 1, 'Remedial attempts must be retained in local study data');
  assert.ok(remedialState.questionErrors.filter(item => item.subjectId === 'math2027').every(item => item.needsReview === false), 'Correct remedial answers must resolve the corresponding active errors');
  assert.equal(await page.locator('[data-remedial-retry]').isDisabled(), false, 'Other subjects must keep their unresolved errors available for later practice');
  await page.locator('[data-tab="home"]').click();
  await page.locator('#smartDashboard .smart-metric').nth(1).locator('strong').waitFor({state:'visible'});
  assert.equal((await page.locator('#smartDashboard .smart-metric').nth(1).locator('strong').innerText()).trim(), '3', 'Dashboard exam count must include both exam-center attempts and the self-test attempt');


  // Ministry library must show the 2026/2027 track subjects and shared pass/fail subjects.
  await page.locator('[data-tab="library"]').click();
  await page.locator('#ministrySubjectGrid [data-ministry-subject="الأحياء"]').waitFor({ state: 'visible' });
  await page.locator('#ministrySubjectGrid [data-ministry-subject="اللغة الأجنبية الأولى"]').waitFor({ state: 'visible' });
  await page.locator('#ministrySubjectGrid [data-ministry-subject="اللغة الأجنبية الثانية"]').waitFor({ state: 'visible' });
  await page.locator('#ministrySubjectGrid [data-ministry-subject="التربية الدينية"]').waitFor({ state: 'visible' });
  await page.locator('#ministrySubjectGrid [data-ministry-subject="التربية الوطنية"]').waitFor({ state: 'visible' });
  await page.locator('#ministrySubjectGrid [data-ministry-subject="التربية الوطنية"]').click();
  assert.equal(await page.getByRole('link', { name: 'عرض الكتاب PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/National_Education_Sec3_tr1.pdf');
  assert.equal(await page.getByRole('link', { name: 'تحميل PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/National_Education_Sec3_tr1.pdf');
  await page.locator('#ministrySubjectGrid [data-ministry-subject="التربية الدينية"]').click();
  assert.equal(await page.getByRole('link', { name: 'عرض التربية الدينية الإسلامية PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Islamic_religion_Sec3.pdf');
  assert.equal(await page.getByRole('link', { name: 'تحميل التربية الدينية الإسلامية PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Islamic_religion_Sec3.pdf');
  assert.equal(await page.getByRole('link', { name: 'عرض التربية الدينية المسيحية PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Christian_religion_Sec3.pdf');
  assert.equal(await page.getByRole('link', { name: 'تحميل التربية الدينية المسيحية PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Christian_religion_Sec3.pdf');
  assert.equal(await page.locator('#ministrySubjectGrid [data-ministry-subject="الجيولوجيا"]').count(), 0);
  await page.locator('#ministrySubjectGrid [data-ministry-subject="الفيزياء"]').click();
  await page.locator('#ministrySubjectDetail h2').getByText('الفيزياء').waitFor({ state: 'visible' });
  assert.equal(await page.getByRole('link', { name: 'عرض الكتاب PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Physics_Arabic_Sec3.pdf');
  assert.equal(await page.getByRole('link', { name: 'تحميل PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Physics_Arabic_Sec3.pdf');
  await page.locator('#ministrySubjectGrid [data-ministry-subject="اللغة العربية"]').click();
  assert.equal(await page.getByRole('link', { name: 'عرض القصة PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Arabic_language_Story_Sec3.pdf');
  assert.equal(await page.getByRole('link', { name: 'عرض القواعد PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Arabic_language_NAHO_Sec3.pdf');
  await page.locator('#ministrySubjectGrid [data-ministry-subject="اللغة الأجنبية الثانية"]').click();
  assert.equal(await page.getByRole('link', { name: 'عرض الكتاب PDF' }).getAttribute('href'), 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Premiere_langue_francaise_SB_Sec3.pdf');
  await page.locator('#trk').selectOption('math');
  await page.locator('#ministrySubjectGrid [data-ministry-subject="الرياضيات"]').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#ministrySubjectGrid [data-ministry-subject="الأحياء"]').count(), 0);
  assert.equal(await page.locator('#ministrySubjectGrid [data-ministry-subject="الجيولوجيا"]').count(), 0);
  await page.locator('#trk').selectOption('sci');

  // Dashboard quick links must return to the home screen.
  await page.locator('[data-go-tab="home"]').first().click();
  await page.locator('#home').waitFor({ state: 'visible' });

  // Schedule entries should be created and rendered.
  await page.locator('[data-tab="sched"]').click();
  await page.locator('#evT').fill('اختبار واجهة المنصة');
  await page.locator('#evD').fill('2027-01-15');
  await page.locator('#evH').fill('18:30');
  await page.locator('#evForm button[type="submit"]').click();
  await page.locator('#upList').getByText('اختبار واجهة المنصة').waitFor({ state: 'visible' });

  // Schedule completion, undo, deletion, and persistence should all work.
  await page.evaluate(() => { const checkbox = document.querySelector('#upList [data-done]'); checkbox.checked = true; checkbox.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.locator('#doneList').getByText('اختبار واجهة المنصة').waitFor({ state: 'visible' });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await reenterAfterReload();
  await page.locator('[data-tab="sched"]').click();
  await page.locator('#doneList').getByText('اختبار واجهة المنصة').waitFor({ state: 'visible' });
  await page.evaluate(() => { const checkbox = document.querySelector('#doneList [data-done]'); checkbox.checked = false; checkbox.dispatchEvent(new Event('change', { bubbles: true })); });
  await page.locator('#upList').getByText('اختبار واجهة المنصة').waitFor({ state: 'visible' });
  await page.locator('#upList [data-del]').click();
  await page.locator('#upList').getByText('ضيف أول موعد مذاكرة من الأعلى').waitFor({ state: 'visible' });

  // Adaptive weekly planning should respond to saved performance and persist progress locally.
  await page.locator('#smartStudyPlanRoot').waitFor({ state: 'visible' });
  await page.locator('#smartPlanHours').fill('4');
  await page.locator('#smartPlanSession').selectOption('60');
  await page.locator('#smartPlanDays').selectOption('5');
  const localToday = await page.evaluate(() => {
    const date = new Date();
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
  });
  await page.locator('#smartPlanStartDate').fill(localToday);
  await page.locator('#smartPlanStartTime').fill('16:00');
  await page.locator('#smartPlanGenerate').click();
  await page.locator('.smart-plan-day-list').waitFor({ state: 'visible' });
  const generatedSmartPlan = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')).smartStudyPlan);
  assert.equal(generatedSmartPlan.days.length, 7, 'Smart planner must generate a seven-day view');
  assert.equal(generatedSmartPlan.days.filter(day => !day.isRest).length, 5, 'Smart planner must respect the selected five study days');
  assert.equal(generatedSmartPlan.days.filter(day => day.isRest).length, 2, 'Smart planner must preserve two rest days');
  const generatedTasks = generatedSmartPlan.days.flatMap(day => day.tasks);
  assert.ok(generatedTasks.length >= 5, 'Smart planner must create daily study tasks');
  assert.ok(generatedTasks.every(task => task.duration === 60 && task.date && task.time), 'Each planned session must store its duration, date, and time');
  for (const day of generatedSmartPlan.days.filter(item => item.tasks.length)) {
    assert.equal(new Set(day.tasks.map(task => task.subjectId)).size, day.tasks.length, 'A day should avoid repeating a subject before covering other subjects');
  }
  await page.locator('[data-smart-plan-task]').first().check();
  const completedTaskState = await page.evaluate(() => {
    const value = JSON.parse(localStorage.getItem('study-v1'));
    return value.smartStudyPlan.days.flatMap(day => day.tasks).find(task => task.completed);
  });
  assert.ok(completedTaskState, 'Checking a plan task must persist completion');
  assert.ok((await page.locator('.smart-plan-summary').innerText()).includes('1'), 'Weekly report must refresh after marking a session complete');
  await page.locator('#smartPlanAddCalendar').click();
  const linkedCalendarEvents = await page.evaluate(() => {
    const value = JSON.parse(localStorage.getItem('study-v1'));
    return value.ev.filter(item => item.smartPlanTaskId).length;
  });
  assert.equal(linkedCalendarEvents, generatedTasks.length, 'Planner must sync generated tasks into the existing schedule without duplicates');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await reenterAfterReload();
  await page.locator('[data-tab="sched"]').click();
  await page.locator('.smart-plan-day-list').waitFor({ state: 'visible' });
  assert.ok(await page.locator('[data-smart-plan-task]:checked').count() >= 1, 'Plan completion must survive a page reload');
  assert.equal(await page.locator('#smartPlanAddCalendar').count(), 1, 'Calendar sync action must remain available after reload');

  // Notes should be saved locally without requiring an AI provider.
  await page.locator('[data-tab="notes"]').click();
  await page.locator('#nT').fill('ملاحظة اختبارية');
  await page.locator('#nB').fill('هذه فقرة اختبارية تحتوي على معلومات كافية لحفظها في ملخص محلي داخل المنصة.');
  await page.locator('#noteForm button[type="submit"]').click();
  await page.locator('#noteList').getByText('ملاحظة اختبارية').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#noteList .panel').count(), 1, 'A saved note must render as one note card');
  await page.locator('#noteList [data-ndel]').click();
  await page.locator('#noteList').getByText('ملخصاتك هتظهر هنا').waitFor({ state: 'visible' });
  await page.locator('#nT').fill('ملاحظة اختبارية ثانية');
  await page.locator('#nB').fill('هذه فقرة ثانية لاختبار أن حفظ الملاحظات يعمل بعد حذف الملاحظة الأولى.');
  await page.locator('#noteForm button[type="submit"]').click();
  await page.locator('#noteList').getByText('ملاحظة اختبارية ثانية').waitFor({ state: 'visible' });

  // Physics 2023 interactive answer sheet: official Arabic keys, compound-answer options, and weighted grading.
  await page.locator('[data-tab="pastExamArchive"]').click();
  await page.locator('#pastExamPhysicsStart').click();
  assert.equal(await page.locator('#pastExamPhysicsQuiz [data-physics-answer]').count(), 44, 'Physics answer sheet must render 44 objective questions');
  assert.equal(await page.locator('#pastExamPhysicsQuiz .past-exam-answer-cell').filter({ hasText: 'سؤال 33' }).count(), 1, 'Physics questions 33–44 must be marked as two-point questions');
  await page.locator('#pastExamPhysicsQuiz [data-physics-answer="0"]').selectOption('د');
  await page.locator('#pastExamPhysicsQuiz [data-physics-answer="22"]').selectOption('جميع الإجابات صحيحة');
  await page.locator('#pastExamPhysicsQuiz [data-physics-answer="23"]').selectOption('ج');
  await page.locator('#pastExamPhysicsSubmit').click();
  assert.ok((await page.locator('#pastExamPhysicsQuiz .past-exam-quiz-result').innerText()).includes('إجابات صحيحة: 3'), 'Physics grading must accept either letter in a combined Ministry answer');
  assert.match(await page.locator('#pastExamPhysicsQuiz .past-exam-key-review .past-exam-key-grid span').nth(23).evaluate(node => node.textContent), /س24:.*ب.*ج/, 'Physics review must show both alternatives for the combined Ministry answer');
  assert.equal(await page.locator('#pastExamPhysicsQuiz .past-exam-key-review .is-correct').count(), 3, 'Accepted alternative answers must also be marked correct in the answer review');
  assert.ok((await page.locator('#pastExamPhysicsQuiz .past-exam-quiz-result').innerText()).includes('من 56'), 'Physics result must use the official 56-point objective subtotal');
  assert.ok((await page.locator('#pastExamPhysicsQuiz .past-exam-quiz-result').innerText()).includes('60 درجة'), 'Physics result must disclose that two essay questions are excluded from the automated score');
  // Biology 2023 interactive answer sheet: official Arabic keys and weighted grading.
  await page.locator('#pastExamBiologyStart').click();
  assert.equal(await page.locator('#pastExamBiologyQuiz [data-biology-answer]').count(), 44, 'Biology answer sheet must render 44 objective questions');
  assert.equal(await page.locator('#pastExamBiologyQuiz .past-exam-answer-cell').filter({ hasText: 'سؤال 33' }).count(), 1, 'Biology questions 33–44 must be marked as two-point questions');
  await page.locator('#pastExamBiologyQuiz [data-biology-answer="0"]').selectOption('أ');
  await page.locator('#pastExamBiologyQuiz [data-biology-answer="32"]').selectOption('ج');
  await page.locator('#pastExamBiologySubmit').click();
  assert.ok((await page.locator('#pastExamBiologyQuiz .past-exam-quiz-result').innerText()).includes('درجتك: 3 من 56'), 'Biology quiz must apply the official one-point and two-point weights');
  assert.ok((await page.locator('#pastExamBiologyQuiz .past-exam-quiz-result').innerText()).includes('60 درجة'), 'Biology result must disclose the official 60-point total and excluded essay questions');
  assert.equal(await page.locator('#pastExamBiologyQuiz .past-exam-key-review .is-correct').count(), 2, 'Biology answer review must mark correct answers');
  // 2023 Mathematics: all four Arabic branches, four models, and weighted objective grading.
  await page.locator('#pastExamMathStart').click();
  assert.equal(await page.locator('#pastExamMathQuiz [data-math-answer]').count(), 18, 'Math answer sheet must render 18 objective questions');
  assert.equal(await page.locator('#pastExamMathQuiz .past-exam-answer-cell').filter({ hasText: 'سؤال 11' }).count(), 1, 'Math questions 11–18 must be marked as two-point questions');
  await page.locator('#pastExamMathQuiz [data-math-answer="0"]').selectOption('ب');
  await page.locator('#pastExamMathQuiz [data-math-answer="10"]').selectOption('أ');
  await page.locator('#pastExamMathSubmit').click();
  assert.ok((await page.locator('#pastExamMathQuiz .past-exam-quiz-result').innerText()).includes('درجتك: 3 من 26'), 'Math quiz must apply the official one-point and two-point weights');
  assert.ok((await page.locator('#pastExamMathQuiz .past-exam-quiz-result').innerText()).includes('السؤالين المقاليين (19 و20)'), 'Math result must disclose excluded essay questions');
  assert.equal(await page.locator('#pastExamMathQuiz .past-exam-key-review .is-correct').count(), 2, 'Math answer review must mark correct answers');
  await page.locator('#pastExamMathRetry').click();
  await page.locator('#pastExamMathBranch').selectOption('dynamics');
  await page.locator('#pastExamMathModel').selectOption('د');
  await page.locator('#pastExamMathStart').click();
  assert.equal(await page.locator('#pastExamMathQuiz [data-math-answer]').count(), 18, 'Math selector must switch branches and models');
  await page.locator('[data-tab="notes"]').click();
  // A saved note should survive a full page reload.
  await page.reload({ waitUntil: 'domcontentloaded' });
  await reenterAfterReload();
  await page.locator('[data-tab="notes"]').click();
  await page.locator('#noteList').getByText('ملاحظة اختبارية ثانية').waitFor({ state: 'visible' });

  // Vocabulary words should support manual entry, flashcard reveal, spaced review, deletion, and AI-chat import.
  await page.locator('[data-tab="eng"]').click();
  await page.locator('#wE').fill('resilient');
  await page.locator('#wA').fill('مرن وقادر على التعافي');
  await page.locator('#wForm button[type="submit"]').click();
  await page.locator('#wList').getByText('resilient').waitFor({ state: 'visible' });
  await page.locator('#card').click();
  await page.locator('#card').getByText('مرن وقادر على التعافي').waitFor({ state: 'visible' });
  await page.locator('#know').click();
  assert.equal(await page.locator('#rev').evaluate(element => element.hidden), true, 'Review buttons should be marked hidden after advancing');
  await page.locator('#wList [data-wdel]').click();
  await page.locator('#wList').getByText('ضيف كلمات جديدة من فوق').waitFor({ state: 'visible' });
  await page.evaluate(() => {
    const button = document.createElement('button');
    button.dataset.addw = 'break down = يتعطل أو ينهار';
    document.body.appendChild(button);
    button.click();
    button.remove();
  });
  await page.locator('#wList').getByText('break down').waitFor({ state: 'visible' });
  await page.locator('#wList').getByText('يتعطل أو ينهار').waitFor({ state: 'visible' });

  // English 2027 course tools should render, save vocabulary locally, and start a quiz.
  const permanentSubjectChecks = [
    {tab:'chemistry2027', count:18, keys:[
      'chemistry-d-block-transition','chemistry-first-row-electron-config','chemistry-transition-properties','chemistry-transition-uses',
      'chemistry-qualitative-analysis','chemistry-quantitative-analysis','chemistry-titration-calculations','chemistry-mole-calculations','chemistry-reaction-rate',
      'chemistry-dynamic-equilibrium','chemistry-equilibrium-constant-lechatelier','chemistry-redox','chemistry-galvanic-cells',
      'chemistry-electrolysis','chemistry-organic-intro','chemistry-organic-naming-isomerism','chemistry-organic-reactions','chemistry-functional-groups'
    ]},
    {tab:'biology2027', count:16, positions:[0,1,2,3,4,5,6,7,11,12,13,14,15,20,21,24], keys:[
      'biology-support-plant-animal','biology-movement-organisms','biology-hormonal-coordination','biology-pituitary-gland',
      'biology-thyroid-parathyroid','biology-adrenal-pancreas-gonads','biology-asexual-sexual-reproduction','biology-human-reproduction',
      'biology-nonspecific-immunity','biology-specific-immunity','biology-active-passive-immunity','biology-dna-genetic-information',
      'biology-dna-replication','biology-rna-types','biology-transcription-translation','biology-life-earth-sciences'
    ]},
    {tab:'arabic2027', count:24, positions:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,19,20,21,22,23,24,28,29], keys:[
      'arabic-reading-change','arabic-reading-biruni','arabic-reading-jerusalem','arabic-reading-knowledge-islam','arabic-reading-human-values',
      'arabic-literature-revival','arabic-literature-nostalgia','arabic-literature-apollo','arabic-literature-almasa',
      'arabic-literature-diwan','arabic-literature-elegy','arabic-literature-apollo-patriot','arabic-literature-diaspora',
      'arabic-literature-realism','arabic-literature-solidarity','arabic-literature-short-story','arabic-rhetorical-experience',
      'arabic-rhetorical-unity','arabic-grammar-spelling','arabic-grammar-morphology','arabic-grammar-abrogatives',
      'arabic-grammar-noun-parsing','arabic-days-autobiography','arabic-days-chapter-01'
    ]}
  ];
  for (const subject of permanentSubjectChecks) {
    await openSubject(subject.tab);
    for (let lessonIndex = 0; lessonIndex < subject.count; lessonIndex++) {
      const subjectLessons = page.locator('#' + subject.tab + ' [data-subject-units] details.subject-lesson');
      const actualLessonIndex = subject.positions ? subject.positions[lessonIndex] : lessonIndex;
      const lessonCard = subjectLessons.nth(actualLessonIndex);
      if (!(await lessonCard.evaluate(el => el.open))) {
        await lessonCard.locator(':scope > summary').click();
      }
      const staticLesson = lessonCard.locator('[data-static-lesson="' + subject.keys[lessonIndex] + '"]');
      assert.equal(await staticLesson.count(), 1, subject.tab + ' lesson ' + (lessonIndex + 1) + ' must include permanent offline content');
      const teachingSectionCount = await staticLesson.locator('.sfz-static-part').count();
      assert.ok(teachingSectionCount >= 3, subject.tab + ' lesson ' + (lessonIndex + 1) + ' must have at least three teaching sections');
      const workedExampleCount = await countWorkedExamples(staticLesson);
      assert.equal(workedExampleCount, 2, subject.tab + ' lesson ' + (lessonIndex + 1) + ' must have two worked examples');
      const practiceQuestionCount = await staticLesson.locator('.sfz-static-question').count();
      assert.ok(practiceQuestionCount >= 3, subject.tab + ' lesson ' + (lessonIndex + 1) + ' must have at least three explained practice questions');
      assert.equal(await staticLesson.locator('.sfz-static-final-summary').count(), 1, subject.tab + ' lesson ' + (lessonIndex + 1) + ' must show a final recap');
      assert.equal(await staticLesson.locator('.sfz-static-final-summary li').count(), teachingSectionCount, subject.tab + ' lesson ' + (lessonIndex + 1) + ' final recap must summarize every teaching section');
    }
  }
  const biologyOfflineCatalogAudit = await page.evaluate(() => {
    const course = window.StudySubjectCourses.getCourseCatalog().find(item => item.id === 'biology2027');
    const lessons = course ? course.units.flatMap(unit => unit.lessons) : [];
    return {
      count: lessons.length,
      incomplete: lessons.filter(lesson =>
        !lesson.offlineGuideId || lesson.offlinePartsCount < 3 ||
        lesson.offlineExamplesCount !== 2 || lesson.offlineQuestionsCount < 3
      ).map(lesson => lesson.title),
      geologyQuestion: {
        question: course.units[6].lessons[0].question,
        correctOption: course.units[6].lessons[0].options[course.units[6].lessons[0].answer]
      }
    };
  });
  assert.equal(biologyOfflineCatalogAudit.count, 31, 'Biology Study From Zero must expose all 31 lesson guides');
  assert.deepEqual(biologyOfflineCatalogAudit.incomplete, [], 'Every Biology guide must include at least three teaching sections, two worked examples, and at least three explained questions');
  assert.deepEqual(biologyOfflineCatalogAudit.geologyQuestion, {
    question: 'أي الموضوعات الآتية يدخل مباشرة ضمن دراسة علم المعادن؟',
    correctOption: 'الأنظمة البلورية والخواص الفيزيائية'
  }, 'Biology chapter 7 introductory answer key must match the geology/mineralogy lesson');

  await openSubject('biology2027');
  const geologyCard = page.locator('#biology2027 [data-subject-units] details.subject-lesson').nth(24);
  if (!(await geologyCard.evaluate(el => el.open))) await geologyCard.locator(':scope > summary').click();
  const geologyGuide = geologyCard.locator('[data-static-lesson="biology-life-earth-sciences"]');
  assert.equal(await geologyGuide.count(), 1, 'Biology and Earth Sciences lesson must render its dedicated geology guide');
  assert.equal(await geologyGuide.locator('.sfz-static-part').count(), 5, 'Geology foundation guide must cover introduction, Earth structure, minerals, and mineral properties');
  assert.equal(await geologyGuide.locator('.sfz-static-example').count(), 2, 'Geology foundation guide must keep two worked examples');
  assert.equal(await geologyGuide.locator('.sfz-static-question').count(), 8, 'Geology foundation guide must expose eight explained questions');
  const geologyGuideText = await geologyGuide.evaluate(el => el.textContent);
  for (const term of ['فروع الجيولوجيا','الأنظمة البلورية','المخدش','مقياس موس','الانفصام']) {
    assert.ok(geologyGuideText.includes(term), 'Geology guide must explicitly cover ' + term);
  }
  assert.ok(geologyGuideText.includes('تنبيه مطابقة المنهج'), 'Geology guide must clearly label supplementary content awaiting the official second-term book');

  const structuresCard = page.locator('#biology2027 [data-subject-units] details.subject-lesson').nth(26);
  if (!(await structuresCard.evaluate(el => el.open))) await structuresCard.locator(':scope > summary').click();
  const structuresGuide = structuresCard.locator('[data-static-lesson="bio-geological-processes"]');
  assert.equal(await structuresGuide.count(), 1, 'Geological structures lesson must render its dedicated guide');
  assert.equal(await structuresGuide.locator('.sfz-static-part').count(), 3, 'Geological structures guide must have three teaching sections');
  assert.equal(await structuresGuide.locator('.sfz-static-question').count(), 8, 'Geological structures guide must expose eight explained questions');
  const structuresGuideText = await structuresGuide.evaluate(el => el.textContent);
  for (const term of ['التراكيب الأولية','التراكيب الثانوية','الفواصل','عدم التوافق','هورست','جرابن']) {
    assert.ok(structuresGuideText.includes(term), 'Geological structures guide must explicitly cover ' + term);
  }
  assert.ok(structuresGuideText.includes('تنبيه مطابقة المنهج'), 'Geological structures guide must clearly label supplementary content awaiting the official second-term book');

  await openSubject('arabic2027');
  const arabicAddedGuides = [
    {index:16,id:'arabic-novel'},
    {index:17,id:'arabic-drama'},
    {index:18,id:'arabic-article'},
    {index:25,id:'arabic-verb-parsing'},
    {index:26,id:'arabic-particles'},
    {index:27,id:'arabic-diptotes'},
    ...Array.from({length:22}, (_,index) => ({
      index:29 + index,
      id:'arabic-days-chapter-' + String(index + 1).padStart(2,'0')
    }))
  ];
  for (const item of arabicAddedGuides) {
    const card = page.locator('#arabic2027 [data-subject-units] details.subject-lesson').nth(item.index);
    if (!(await card.evaluate(el => el.open))) await card.locator(':scope > summary').click();
    const guide = card.locator('[data-static-lesson="' + item.id + '"]');
    assert.equal(await guide.count(), 1, 'New Arabic lesson ' + item.id + ' must render its offline guide');
    assert.equal(await guide.locator('.sfz-static-part').count(), 3, 'New Arabic lesson ' + item.id + ' must include three teaching sections');
    assert.equal(await countWorkedExamples(guide), 2, 'New Arabic lesson ' + item.id + ' must include two worked examples');
    assert.equal(await guide.locator('.sfz-static-question').count(), 3, 'New Arabic lesson ' + item.id + ' must include three explained practice questions');
  }
  // Academic regression checks for facts corrected against the Ministry story text.
  const readDaysGuideText = async chapterNumber => {
    const id = 'arabic-days-chapter-' + String(chapterNumber).padStart(2, '0');
    const guide = page.locator('#arabic2027 [data-static-lesson="' + id + '"]');
    assert.equal(await guide.count(), 1, 'Days guide ' + chapterNumber + ' must be present for academic regression checks');
    return await guide.evaluate(el => el.textContent || '');
  };
  const days10 = await readDaysGuideText(10);
  assert.ok(days10.includes('أخيه الراحل') && days10.includes('مدرسة الطب'),
    'Chapter 10 must identify the absent older brother and the shared medical-school dream as the reason for sadness');
  assert.ok(!days10.includes('كان حزينًا لفراق أمه'),
    'Chapter 10 must not claim that the boy was sad because he was leaving his mother');
  const days15 = await readDaysGuideText(15);
  for (const term of ['عمى الحاج علي', 'تكلف التقوى', 'مشهد الطعام']) {
    assert.ok(days15.includes(term), 'Chapter 15 must explain the Ministry text detail: ' + term);
  }
  const days16 = await readDaysGuideText(16);
  assert.ok(days16.includes('البسيط') && days16.includes('يتخلف عن الدروس'),
    "Chapter 16 must accurately describe the student's repeated prosody mistake and withdrawal from lessons");
  assert.ok(!days16.includes('الوشاية والقطيعة'),
    'Chapter 16 must not attribute the students’ distancing to unsupported whistleblowing');
  const days17 = await readDaysGuideText(17);
  assert.ok(days17.includes('الثالثة عشرة') && days17.includes('السوار'),
    'Chapter 17 must include the boy’s actual age and the bracelet detail');
  const days18 = await readDaysGuideText(18);
  assert.ok(days18.includes('الحلوى') && days18.includes('ابن خالته'),
    'Chapter 18 must explain the quiet resolution through sweets and the cousin’s arrival');
  assert.ok(!days18.includes('موقف الخلاف بينهما'),
    'Chapter 18 must not turn the unspoken loneliness episode into an explicit quarrel and apology');
  const days21 = await readDaysGuideText(21);
  assert.ok(days21.includes('دلائل الخيرات') && days21.includes('محمد عبده'),
    'Chapter 21 must identify the dispute with the father and the village’s reference to Muhammad Abdu');
  const days22 = await readDaysGuideText(22);
  for (const term of ['الشنقيطي', 'المرصفي', 'الحماسة']) {
    assert.ok(days22.includes(term), 'Chapter 22 must include the named literary teachers/texts: ' + term);
  }

  await openSubject('chemistry2027');
  const chemistryFirstCard = page.locator('#chemistry2027 [data-subject-units] details.subject-lesson').first();
  if (!(await chemistryFirstCard.evaluate(el => el.open))) {
    await chemistryFirstCard.locator(':scope > summary').click();
  }
  const chemistryFirstStatic = page.locator('#chemistry2027 [data-static-lesson="chemistry-d-block-transition"]');
  await chemistryFirstStatic.locator('input[name="static-deep-chemistry-d-block-transition-0"][value="0"]').check();
  await chemistryFirstStatic.locator('[data-static-deep-check="chemistry-d-block-transition"][data-static-deep-index="0"]').click();
  assert.match(await chemistryFirstStatic.locator('.sfz-static-feedback').first().textContent(), /إجابة صحيحة/, 'Chemistry static quiz must give immediate explanatory feedback');
  const chemistryProgress = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1') || '{}').studyFromZeroProgress['chemistry-d-block-transition']);
  assert.equal(chemistryProgress.practice[0], true, 'Chemistry static lesson progress must persist locally');

  await openSubject('english2027');
  await page.locator('#ecProgressText').getByText('0 من 12 وحدة').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#ecStudyDashboard [data-ec-next-unit]').count(), 1, 'English must recommend the next incomplete unit');
  await page.locator('#ecStudyDashboard [data-ec-next-unit]').click();
  assert.equal(await page.locator('#ecUnitList [data-ec-unit="1"]').getAttribute('open'), '', 'English next-unit action must open Unit 1');
  await page.locator('#ecUnit1Grammar [data-eu1-db-status][data-status="connected"]').waitFor({state:'visible'});
  assert.equal(await page.locator('#ecUnit1Grammar .eu1-topic-list .eu1-topic').count(), 10, 'Unit 1 topics must load from the published database');
  await page.locator('#eu1-topic-db-1 summary').getByText('عنوان قاعدة البيانات 1').waitFor({state:'visible'});
  const sanitizedDbContent = await page.locator('#eu1-topic-db-1 .course-unit-body').evaluate(el => ({
    hasInlineHandler: Boolean(el.querySelector('[onclick]')),
    hasScript: Boolean(el.querySelector('script')),
    text: el.textContent
  }));
  assert.equal(sanitizedDbContent.hasInlineHandler, false, 'Database HTML must not retain inline event handlers');
  assert.equal(sanitizedDbContent.hasScript, false, 'Database HTML must not retain script tags');
  assert.ok(sanitizedDbContent.text.includes('محتوى مخزن'), 'Database lesson content must render');
  assert.equal(await page.evaluate(() => window.__dbInjected), undefined, 'Database lesson HTML must not execute scripts');
  const internalEnglishLibrary = page.locator('#english2027 [data-ec-open-ministry-book]');
  assert.ok(await internalEnglishLibrary.count() >= 1, 'English course must open the Ministry book from the internal library');
  await internalEnglishLibrary.first().click();
  await page.locator('#ministrySubjectDetail h2').getByText('اللغة الأجنبية الأولى').waitFor({ state: 'visible' });
  await page.locator('#ministrySubjectDetail').getByText('كتاب اللغة الإنجليزية — الفصل الدراسي الأول').waitFor({ state: 'visible' });
  await openSubject('english2027');
  await openSubject('physics2027');
  assert.equal(await page.locator('#physics2027 [data-open-ministry-subject]').count(), 0, 'Independent Physics reference must not display a Ministry textbook link');
  const studyFromZero = page.locator('#studyFromZeroRoot');
  assert.equal(await page.locator('#physicsReferenceRoot details.physics-lesson').count(), 27, 'Independent Physics reference must remain available in the Physics tab');
  assert.equal(await page.locator('#physicsReferenceRoot .physics-summary-details').count(), 27, 'All Physics topics must retain their final summaries');
  assert.equal(await page.evaluate(() => window.StudyPhysicsReference.getLessons().filter(lesson => lesson.foundation && lesson.foundation.length > 80 && lesson.conceptSteps.length >= 3 && lesson.solveSteps.length >= 3 && lesson.traps.length >= 2).length), 27, 'All 27 Physics topics must include complete offline teaching guidance');
  assert.equal(await page.locator('#physicsReferenceRoot .physics-foundation-guide').count(), 27, 'Each Physics reference lesson must render its foundation guide');
  assert.equal(await studyFromZero.locator('.sfz-curriculum-mode').count(), 27, 'Study From Zero must label every Physics topic as a complete offline lesson');
  const physicsFoundationLesson = page.locator('#physicsReferenceRoot details.physics-lesson').first();
  await physicsFoundationLesson.locator(':scope > summary').click();
  assert.equal(await physicsFoundationLesson.locator('.physics-foundation-guide .physics-foundation-intro').count(), 1, 'The first Physics lesson must show its from-zero explanation');
  assert.equal(await physicsFoundationLesson.locator('.physics-foundation-guide h4').count(), 3, 'Each Physics foundation guide must explain concepts, solving method, and common mistakes');
  assert.ok(await physicsFoundationLesson.locator('.physics-foundation-guide ol').first().locator('li').count() >= 3, 'Physics teaching content must be presented as guided steps');

  assert.equal(await studyFromZero.locator('.sfz-curriculum-lesson').count(), 27, 'Study From Zero must index all 27 Physics topics');
  assert.equal(await studyFromZero.locator('.sfz-chapter-test').count(), 8, 'Study From Zero must surface the eight existing chapter tests');
  assert.equal(await page.evaluate(() => window.StudySubjectCourses.getCourseCatalog().length), 5, 'Study From Zero must expose catalogs for the five existing subject-course modules');
  assert.equal(await page.evaluate(() => window.StudyEnglishCourse.getUnitCatalog().length), 12, 'Study From Zero must expose all twelve English 2027 units');
  for (const subject of ['arabic2027', 'chemistry2027', 'biology2027', 'math2027']) {
    const subjectMap = page.locator('#' + subject + ' [data-sfz-course-map]');
    assert.equal(await subjectMap.count(), 1, subject + ' must show its Study From Zero map');
    assert.ok(await subjectMap.locator('[data-sfz-open-subject]').count() > 0, subject + ' map must have working lesson links');
  }
  await page.locator('[data-tab="studyFromZero"]').click();
  const studyFromZeroHub = page.locator('#studyFromZero');
  assert.equal(await studyFromZeroHub.isVisible(), true, 'Study From Zero must be a visible top-level section');
  assert.equal(await studyFromZeroHub.locator('.sfz-hub-card').count(), 9, 'Study From Zero hub must retain all six existing subjects and three literary-track placeholders');
  await page.locator('#trk').selectOption('math');
  const sfzMathCore = await page.locator('#sfzTrackCoreSubjects .sfz-hub-card:visible').evaluateAll(cards => cards.map(card => card.dataset.sfzTrackSubject).sort());
  assert.deepEqual(sfzMathCore, ['arabic','chemistry','english','math','physics'].sort(), 'Study From Zero must show the five Mathematics-track core subjects');
  assert.equal(await page.locator('#sfzTrackAdditionalSubjects [data-sfz-track-subject="biology"]:visible').count(), 1, 'Study From Zero must keep Biology visible as an additional subject for Mathematics track');
  await page.locator('#trk').selectOption('sci');
  const sfzScienceCore = await page.locator('#sfzTrackCoreSubjects .sfz-hub-card:visible').evaluateAll(cards => cards.map(card => card.dataset.sfzTrackSubject).sort());
  assert.deepEqual(sfzScienceCore, ['arabic','biology','chemistry','english','physics'].sort(), 'Study From Zero must restore Biology as a core subject for Science track');
  assert.equal(await page.locator('#sfzTrackAdditionalSubjects [data-sfz-track-subject="math"]:visible').count(), 1, 'Study From Zero must retain Mathematics as an additional subject for Science track');
  await page.locator('#trk').selectOption('lit');
  const sfzLiteraryCore = await page.locator('#sfzTrackCoreSubjects .sfz-hub-card:visible').evaluateAll(cards => cards.map(card => card.dataset.sfzTrackSubject).sort());
  assert.deepEqual(sfzLiteraryCore, ['arabic','english','geography','history','statistics'].sort(), 'Study From Zero must expose the five Literary-track core subjects');
  for (const subject of ['history','geography','statistics']) {
    const card = page.locator('#sfzTrackCoreSubjects [data-sfz-track-subject="' + subject + '"]');
    assert.equal(await card.locator('.track-coming-soon').count(), 1, subject + ' must be marked as awaiting content in Study From Zero');
    assert.equal(await card.locator('[data-go-tab]').count(), 0, subject + ' must not provide a non-working Study From Zero button');
  }
  assert.equal(await page.locator('#sfzTrackAdditionalSubjects .sfz-hub-card:visible').count(), 4, 'Science and Math subjects must remain available as extras for Literary track');
  await page.locator('#trk').selectOption('math');
  const chemistryHubButton = studyFromZeroHub.locator('[data-go-tab="chemistry2027"]');
  assert.equal(await chemistryHubButton.count(), 1, 'The hub must provide direct access to Chemistry');
  await chemistryHubButton.click();
  assert.equal(await page.locator('#chemistry2027').isVisible(), true, 'Selecting Chemistry from the hub must open the Chemistry page');
  const chemistryStudyMap = page.locator('#chemistry2027 [data-sfz-course-map]');
  assert.equal(await chemistryStudyMap.count(), 1, 'Chemistry must display its Study From Zero map');
  assert.equal(await chemistryStudyMap.locator('[data-sfz-open-subject]').count(), 50, 'The Chemistry Study From Zero map must link all 50 curriculum lessons');
  const chemistryOfflineCatalogCount = await page.evaluate(() => {
    const course = window.StudySubjectCourses.getCourseCatalog().find(item => item.id === 'chemistry2027');
    return course ? course.units.flatMap(unit => unit.lessons).filter(lesson =>
      lesson.offlineGuideId && lesson.offlinePartsCount >= 3 &&
      lesson.offlineExamplesCount === 2 && lesson.offlineQuestionsCount >= 3
    ).length : 0;
  });
  assert.equal(chemistryOfflineCatalogCount, 50, 'Study From Zero must reuse all 50 expanded Chemistry lessons');
  assert.ok(await chemistryStudyMap.getByText('3 أجزاء شرح · 2 أمثلة محلولة · 3 أسئلة مفسرة').count() >= 1, 'Chemistry lesson links must show the existing detailed content counts');
  const chemistrySupplementAudit = await page.evaluate(() => {
    const course = window.StudySubjectCourses.getCourseCatalog().find(item => item.id === 'chemistry2027');
    const lessons = course ? course.units.flatMap(unit => unit.lessons) : [];
    const titles = lessons.map(lesson => lesson.title);
    const required = [
      'حاصل الإذابة Ksp',
      'تأين الماء وpH وpOH',
      'قانون فاراداي الأول وحساب كتلة المادة المترسبة',
      'تآكل المعادن وصدأ الحديد',
      'تطبيقات التحليل الكهربي: الطلاء وتنقية النحاس',
      'الفينولات والتمييز بينها وبين الكحولات',
      'الإسترات: التكوين والتسمية',
      'كيمياء الحديد: الخامات والاستخلاص والتفاعلات',
      'الألكانات: التركيب والتسمية والتصاوغ',
      'الميثان: التركيب والخواص والتفاعلات',
      'الألكينات: التركيب والتسمية وتفاعلات الإضافة',
      'الألكاينات والإيثاين',
      'الهيدروكربونات الحلقية المشبعة',
      'البنزين والهيدروكربونات الأروماتية',
      'مشتقات البنزين وتسميتها'
    ];
    return {
      count: lessons.length,
      titles,
      missing: required.filter(title => !titles.includes(title)),
      incomplete: lessons.filter(lesson => !lesson.offlineGuideId ||
        lesson.offlinePartsCount < 3 || lesson.offlineExamplesCount !== 2 ||
        lesson.offlineQuestionsCount < 3).map(lesson => lesson.title)
    };
  });
  assert.equal(chemistrySupplementAudit.count, 50, 'Chemistry must expose the 18 original plus 32 supplementary lessons');
  assert.deepEqual(chemistrySupplementAudit.missing, [], 'Chemistry must expose all targeted official curriculum topics');
  assert.deepEqual(chemistrySupplementAudit.incomplete, [], 'Every Chemistry lesson must have three guide parts, two worked examples, and three explained questions');
  assert.ok(subjectCoursesSource.includes('قطب بلاتين مغطى بطبقة من البلاتين الأسود'),
    'Standard hydrogen electrode lesson must include the official platinum electrode and conditions');
  assert.ok(subjectCoursesSource.includes('0.34 − (−0.76) = 1.10 V'),
    'Cell EMF example must use the Ministry Daniell cell values');
  assert.doesNotMatch(subjectCoursesSource, /خلايا الوقود/,
    'Fuel cells must not be presented as required Ministry Chemistry content');
  assert.ok(subjectCoursesSource.includes('أثناء التفريغ تتحرك أيونات Li⁺ من المصعد إلى المهبط'),
    'Lithium-ion battery lesson must state the discharge direction from the Ministry book');

  assert.ok(subjectCoursesSource.includes('يجعل الحديد كاثودًا (مهبطًا)، فتحدث عنده عملية الاختزال بدلًا من الأكسدة.'),
    'Cathodic protection explanation must keep the protected iron as the cathode, not the anode');
  assert.doesNotMatch(subjectCoursesSource, /يجعل الحديد هو موضع الأكسدة/,
    'Cathodic protection must not claim that the protected iron is oxidized');
  assert.ok(subjectCoursesSource.includes('في وجود الأشعة فوق البنفسجية، في التفاعل CH₄ + Cl₂'),
    'Methane halogenation example must state its UV condition');
  assert.ok(subjectCoursesSource.includes('كبريتات الزئبق HgSO₄ عند 60°C'),
    'Ethyne hydration must include the curriculum catalyst and temperature conditions');
  assert.ok(subjectCoursesSource.includes('الفرن العالي') && subjectCoursesSource.includes('فرن Midrex'),
    'Iron extraction lesson must distinguish blast furnace and Midrex methods');
  assert.ok(subjectCoursesSource.includes('محول الأكسجين، والفرن المفتوح، والفرن الكهربائي'),
    'Iron lesson must list the steelmaking furnace types covered by the book');

  const ionicEquilibriumUnit = chemistryStudyMap.locator('details.sfz-course-unit').filter({hasText:'استكمال الباب الثالث: الاتزان الأيوني'});
  await ionicEquilibriumUnit.locator(':scope > summary').click();
  const kspLink = ionicEquilibriumUnit.locator('[data-sfz-open-subject]').filter({hasText:'حاصل الإذابة Ksp'});
  assert.equal(await kspLink.count(), 1, 'The Study From Zero map must link the Ksp lesson');
  await kspLink.click();
  const kspLesson = page.locator('#chemistry2027 [data-subject-units] details.subject-lesson').filter({hasText:'حاصل الإذابة Ksp'});
  assert.equal(await kspLesson.evaluate(element => element.open), true, 'Opening the Ksp map link must open its matching Chemistry lesson');
  assert.equal(await kspLesson.locator('[data-static-lesson="chemistry2027-5-3"] .sfz-static-part').count(), 3, 'The Ksp lesson must render all three deep-guide parts');
  assert.equal(await kspLesson.locator('[data-static-lesson="chemistry2027-5-3"] .sfz-static-example').count(), 2, 'The Ksp lesson must render two worked examples');
  assert.equal(await kspLesson.locator('[data-static-lesson="chemistry2027-5-3"] .sfz-static-question').count(), 3, 'The Ksp lesson must render three explained practice questions');
  const organicUnit = chemistryStudyMap.locator('details.sfz-course-unit').filter({hasText:'استكمال الباب الخامس: مشتقات الهيدروكربونات'});
  await organicUnit.locator(':scope > summary').click();
  const benzeneLink = organicUnit.locator('[data-sfz-open-subject]').filter({hasText:'البنزين والهيدروكربونات الأروماتية'});
  assert.equal(await benzeneLink.count(), 1, 'Chemistry map must include the benzene lesson');
  await benzeneLink.click();
  const benzeneLesson = page.locator('#chemistry2027 [data-subject-units] details.subject-lesson').filter({hasText:'البنزين والهيدروكربونات الأروماتية'});
  assert.equal(await benzeneLesson.evaluate(element => element.open), true, 'Opening benzene from the map must open its matching lesson');
  const benzeneGuide = benzeneLesson.locator('[data-static-lesson="chemistry2027-7-16"]');
  assert.equal(await benzeneGuide.locator('.sfz-static-part').count(), 3, 'Benzene guide must render three explanation parts');
  assert.equal(await benzeneGuide.locator('.sfz-static-example').count(), 2, 'Benzene guide must render two worked examples');
  assert.equal(await benzeneGuide.locator('.sfz-static-question').count(), 3, 'Benzene guide must render three explained questions');
  await chemistryStudyMap.locator('details.sfz-course-unit').first().locator(':scope > summary').click();
  await chemistryStudyMap.locator('[data-sfz-open-subject]').first().click();
  const linkedChemistryLesson = page.locator('#chemistry2027 [data-subject-units] details.subject-lesson').first();
  assert.equal(await linkedChemistryLesson.evaluate(element => element.open), true, 'A Chemistry Study From Zero link must open the matching existing lesson');
  assert.equal(await linkedChemistryLesson.locator('[data-static-lesson="chemistry-d-block-transition"] .sfz-static-part').count(), 3, 'The linked Chemistry lesson must reuse its three existing teaching sections');
  assert.equal(await linkedChemistryLesson.locator('[data-static-lesson="chemistry-d-block-transition"] .sfz-static-example').count(), 2, 'The linked Chemistry lesson must reuse its two existing worked examples');
  assert.equal(await linkedChemistryLesson.locator('[data-static-lesson="chemistry-d-block-transition"] .sfz-static-question').count(), 3, 'The linked Chemistry lesson must reuse its three existing practice questions');
  const firstArabicLink = page.locator('#arabic2027 [data-sfz-open-subject]').first();
  await openSubject('arabic2027');
  await page.locator('#arabic2027 [data-sfz-course-map] details.sfz-course-unit').first().locator(':scope > summary').click();
  await firstArabicLink.click();
  assert.equal(await page.locator('#arabic2027 [data-subject-units] details.subject-lesson').first().evaluate(el => el.open), true, 'Arabic map must open the corresponding existing lesson');
  await openSubject('english2027');
  const englishMap = page.locator('#english2027 [data-sfz-english-map]');
  assert.equal(await englishMap.locator('.sfz-english-unit').count(), 12, 'English map must render all twelve units');
  assert.equal(await englishMap.locator('.sfz-english-offline-guide').count(), 12, 'All English units must include offline grammar explanations');
  assert.equal(await englishMap.locator('.sfz-english-guide-summary').count(), 12, 'All 12 English units must include a final grammar recap');
  const firstOfflineGuide = englishMap.locator('.sfz-english-offline-guide').first();
  await firstOfflineGuide.locator(':scope > summary').click();
  assert.equal(await firstOfflineGuide.locator('.sfz-english-guide-question').count(), 3, 'Each offline English guide must include three practice questions');
  assert.match(await firstOfflineGuide.locator('.sfz-english-guide-summary').textContent(), /الملخص النهائي للقاعدة/, 'English lesson must display its final grammar recap');
  const firstUnitGuideText = await firstOfflineGuide.innerText();
  assert.ok(firstUnitGuideText.includes('Present Perfect Simple, Continuous & Passive'),
    'English Unit 1 offline guide must identify the passive form within the present perfect');
  assert.ok(firstUnitGuideText.includes('Several new clinics have been opened this year.'),
    'English Unit 1 offline guide must demonstrate the present perfect passive form');
  await firstOfflineGuide.locator('input[type="radio"][value="0"]').first().check();
  await firstOfflineGuide.locator('[data-sfz-en-check]').first().click();
  assert.match(await firstOfflineGuide.locator('.sfz-english-guide-feedback').first().textContent(), /إجابة صحيحة/, 'Offline English practice must explain correct answers');

  const unitTwoOfflineGuide = englishMap.locator('.sfz-english-unit').nth(1).locator('.sfz-english-offline-guide');
  await unitTwoOfflineGuide.locator(':scope > summary').click();
  const unitTwoGuideText = await unitTwoOfflineGuide.innerText();
  assert.ok(unitTwoGuideText.includes('Reported Statements, Commands & Requests'),
    'English Unit 2 offline guide must cover reported statements, commands, and requests');
  assert.ok(unitTwoGuideText.includes('asked + object + to + infinitive'),
    'English Unit 2 offline guide must explain the reported-request pattern');

  const unitFourOfflineGuide = englishMap.locator('.sfz-english-unit').nth(3).locator('.sfz-english-offline-guide');
  await unitFourOfflineGuide.locator(':scope > summary').click();
  const unitFourGuideText = await unitFourOfflineGuide.innerText();
  assert.ok(unitFourGuideText.includes('Participles: an interesting story / an interested student'),
    'English Unit 4 offline guide must explain participles used as adjectives');
  assert.ok(unitFourGuideText.includes('The story was so ___') &&
    unitFourGuideText.includes('interested') && unitFourGuideText.includes('interesting'),
    'English Unit 4 practice must distinguish -ing and -ed participial adjectives through its stem and choices');

  const unitFiveOfflineGuide = englishMap.locator('.sfz-english-unit').nth(4).locator('.sfz-english-offline-guide');
  await unitFiveOfflineGuide.locator(':scope > summary').click();
  const unitFiveGuideText = await unitFiveOfflineGuide.innerText();
  assert.ok(unitFiveGuideText.includes('have/get + object + past participle (V3)'),
    'English Unit 5 offline guide must focus on have/get causative forms');
  for (const tenseExample of ['I have my car serviced every year.','She got her hair cut yesterday.','He is getting his laptop repaired now.','We will have the hall painted next week.','They have had the windows cleaned.']) {
    assert.ok(unitFiveGuideText.includes(tenseExample),
      'English Unit 5 offline guide must demonstrate causative have/get across tenses: ' + tenseExample);
  }
  assert.ok(!unitFiveGuideText.includes('make / let / allow'),
    'English Unit 5 offline guide must not label other causative patterns as its official grammar focus');

  const mockAiLesson = {
    introduction: 'هذه مقدمة توضيحية للدرس.',
    learningGoals: ['فهم الفكرة', 'تطبيق القاعدة'],
    teachingSteps: ['الخطوة الأولى', 'الخطوة الثانية', 'الخطوة الثالثة', 'الخطوة الرابعة'],
    workedExample: {question:'مثال تجريبي',steps:['نحدد المطلوب','نختار القاعدة','نطبقها'],answer:'هذه نتيجة المثال'},
    summary: ['ملخص أول','ملخص ثان','ملخص ثالث'],
    commonMistakes: ['خطأ شائع يجب تجنبه','خطأ آخر'],
    practice: [
      {question:'سؤال تجريبي 1',options:['أ','ب','ج','د'],answerIndex:1,explanation:'التفسير الأول'},
      {question:'سؤال تجريبي 2',options:['أ','ب','ج','د'],answerIndex:2,explanation:'التفسير الثاني'},
      {question:'سؤال تجريبي 3',options:['أ','ب','ج','د'],answerIndex:0,explanation:'التفسير الثالث'}
    ]
  };
  await page.route('**/api/chat', async route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({text: JSON.stringify(mockAiLesson)})
  }));
  await openSubject('arabic2027');
  const arabicAiButton = page.locator('#arabic2027 [data-sfz-ai-subject]').first();
  await arabicAiButton.click();
  const arabicAiPanel = page.locator('#arabic2027 [data-sfz-ai-panel]').first();
  await arabicAiPanel.locator('.sfz-ai-generated').waitFor({state:'visible'});
  assert.equal(await arabicAiPanel.locator('.sfz-ai-practice').count(), 3, 'AI lesson expansion must render three interactive practice questions');
  await arabicAiPanel.locator('input[type="radio"][value="1"]').first().check();
  await arabicAiPanel.locator('[data-sfz-ai-check]').first().click();
  assert.match(await arabicAiPanel.locator('.sfz-ai-feedback').first().textContent(), /إجابة صحيحة/, 'AI practice questions must provide immediate answer feedback');
  const aiSaved = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('study-v1') || '{}').studyFromZeroAiCache || {}));
  assert.ok(aiSaved.includes('arabic2027-0-0'), 'Expanded AI lesson content must be saved in local progress');
  await page.unroute('**/api/chat');

  await openSubject('math2027');
  const mathStudyMap = page.locator('#math2027 [data-sfz-course-map]');
  await mathStudyMap.waitFor({state:'visible'});
  assert.equal(await mathStudyMap.locator('.sfz-math-study-tools').count(), 1,
    'Mathematics Study From Zero must show its dedicated filters and branch progress');
  assert.equal(await mathStudyMap.locator('[data-sfz-math-count="pure"]').textContent(), '0 / 27 · 0%',
    'Pure Mathematics progress must be tracked across 27 topics');
  assert.equal(await mathStudyMap.locator('[data-sfz-math-count="applied"]').textContent(), '0 / 16 · 0%',
    'Applied Mathematics progress must be tracked across 16 topics');
  await mathStudyMap.locator('[data-sfz-math-filter="pure"]').click();
  assert.equal(await mathStudyMap.locator('.sfz-course-unit:not(.sfz-math-filter-hidden)').count(), 3,
    'Pure filter must show only its three units');
  assert.equal(await mathStudyMap.locator('[data-sfz-math-filter="pure"]').getAttribute('aria-pressed'), 'true',
    'Pure filter must expose its active state to assistive technology');
  await mathStudyMap.locator('[data-sfz-math-filter="applied"]').click();
  assert.equal(await mathStudyMap.locator('.sfz-course-unit:not(.sfz-math-filter-hidden)').count(), 3,
    'Applied filter must show only its three units');
  await mathStudyMap.locator('[data-sfz-math-filter="all"]').click();
  assert.equal(await mathStudyMap.locator('.sfz-course-unit:not(.sfz-math-filter-hidden)').count(), 6,
    'All filter must restore every mathematics unit');
  await page.locator('#math2027 [data-subject-units] input[data-subject-done]').first().check();
  await page.waitForFunction(() =>
    document.querySelector('#math2027 [data-sfz-math-count="pure"]')?.textContent === '1 / 27 · 4%'
  );
  assert.equal(await mathStudyMap.locator('[data-sfz-math-count="pure"]').textContent(), '1 / 27 · 4%',
    'Pure Mathematics progress must refresh after a lesson is marked complete');

  const mathFirstLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').first();
  await mathFirstLesson.locator(':scope > summary').click();
  const staticMathLesson = mathFirstLesson.locator('[data-static-lesson="math-binomial-positive"]');
  assert.equal(await staticMathLesson.count(), 1, 'The first Math topic must include permanent offline lesson content');
  assert.equal(await staticMathLesson.locator('.sfz-static-part').count(), 3, 'The binomial lesson must have three structured teaching sections');
  assert.equal(await staticMathLesson.locator('.sfz-static-example').count(), 2, 'The binomial lesson must include two worked examples');
  assert.equal(await staticMathLesson.locator('.sfz-static-question').count(), 3, 'The binomial lesson must include three explained practice questions');
  assert.equal(await staticMathLesson.locator('.sfz-static-final-summary li').count(), 3, 'The binomial lesson must include a three-point final recap');
  const mathSecondLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(1);
  await mathSecondLesson.locator(':scope > summary').click();
  const selectedTermLesson = mathSecondLesson.locator('[data-static-lesson="math-binomial-selected-term"]');
  assert.equal(await selectedTermLesson.count(), 1, 'The second Math topic must include permanent selected-term lesson content');
  assert.equal(await selectedTermLesson.locator('.sfz-static-part').count(), 3, 'The selected-term lesson must contain three structured teaching sections');
  assert.equal(await selectedTermLesson.locator('.sfz-static-example').count(), 2, 'The selected-term lesson must include two worked examples');
  assert.equal(await selectedTermLesson.locator('.sfz-static-question').count(), 3, 'The selected-term lesson must include three explained practice questions');
  const complexNumberLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(2);
  await complexNumberLesson.locator(':scope > summary').click();
  const complexStaticLesson = complexNumberLesson.locator('[data-static-lesson="math-complex-trigonometric-form"]');
  assert.equal(await complexStaticLesson.count(), 1, 'The third Math topic must include permanent complex-number lesson content');
  assert.equal(await complexStaticLesson.locator('.sfz-static-part').count(), 3, 'The complex-number lesson must contain three structured sections');
  assert.equal(await complexStaticLesson.locator('.sfz-static-example').count(), 2, 'The complex-number lesson must include two worked examples');
  assert.equal(await complexStaticLesson.locator('.sfz-static-question').count(), 3, 'The complex-number lesson must include three explained practice questions');

  const mathLessonTotal = await page.locator('#math2027 [data-subject-units] details.subject-lesson').count();
  assert.equal(mathLessonTotal, 43, 'The Math catalog must contain all 43 lessons after the new Pure Math coverage lessons are added');
  for (let lessonIndex = 0; lessonIndex < mathLessonTotal; lessonIndex++) {
    const lessonRecap = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(lessonIndex).locator('[data-static-lesson] .sfz-static-final-summary');
    assert.equal(await lessonRecap.count(), 1, 'Math lesson ' + (lessonIndex + 1) + ' must show one final recap');
    assert.equal(await lessonRecap.locator('li').count(), 3, 'Math lesson ' + (lessonIndex + 1) + ' recap must contain three points');
  }
  for (let lessonIndex = 3; lessonIndex < mathLessonTotal; lessonIndex++) {
    const lessonCard = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(lessonIndex);
    const deepLesson = lessonCard.locator('[data-static-lesson]');
    assert.equal(await deepLesson.count(), 1, 'Math lesson ' + (lessonIndex + 1) + ' must have permanent offline content');
    assert.equal(await deepLesson.locator('.sfz-static-part').count(), 3, 'Math lesson ' + (lessonIndex + 1) + ' must have three structured sections');
    assert.ok(await deepLesson.locator('.sfz-static-example').count() >= 2, 'Math lesson ' + (lessonIndex + 1) + ' must have at least two worked examples');
    assert.ok(await deepLesson.locator('.sfz-static-question').count() >= 3, 'Math lesson ' + (lessonIndex + 1) + ' must have at least three explained practice questions');
    assert.equal(await deepLesson.locator('.sfz-static-final-summary li').count(), 3, 'Math lesson ' + (lessonIndex + 1) + ' must have a final recap');
  }

  const deMoivreLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(3);
  await deMoivreLesson.locator(':scope > summary').click();
  const deMoivreStatic = deMoivreLesson.locator('[data-static-lesson="math-de-moivre-roots"]');
  assert.equal(await deMoivreStatic.count(), 1, 'De Moivre topic must have permanent detailed content');
  assert.equal(await deMoivreStatic.locator('.sfz-static-example').count(), 2, 'De Moivre lesson must have two worked examples');
  assert.equal(await deMoivreStatic.locator('.sfz-static-question').count(), 3, 'De Moivre lesson must have three practice questions');
  const cubeRootsLessonCard = page.locator('#math2027 [data-subject-units] details.subject-lesson')
    .filter({has: page.locator('[data-static-lesson="math-cube-roots-unity"]')});
  assert.equal(await cubeRootsLessonCard.count(), 1, 'The official cube-roots-of-unity topic must have its dedicated lesson card');
  if (!(await cubeRootsLessonCard.evaluate(el => el.open))) {
    await cubeRootsLessonCard.locator(':scope > summary').click();
  }
  const cubeRootsGuide = cubeRootsLessonCard.locator('[data-static-lesson="math-cube-roots-unity"]');
  assert.equal(await cubeRootsGuide.count(), 1, 'The cube-roots-of-unity guide must render inside its lesson card');
  assert.equal(await cubeRootsGuide.locator('.sfz-static-part').count(), 3, 'Cube-roots-of-unity guide must have three structured teaching parts');
  assert.equal(await cubeRootsGuide.locator('.sfz-static-example').count(), 2, 'Cube-roots-of-unity guide must have two worked examples');
  assert.equal(await cubeRootsGuide.locator('.sfz-static-question').count(), 3, 'Cube-roots-of-unity guide must have three explained questions');
  const cubeRootsText = (await cubeRootsGuide.textContent()).replace(/\\s+/g, ' ');
  for (const term of ['z³ − 1', 'ω = −1/2 + (√3/2)i', 'ω² = −1/2 − (√3/2)i', '1 + ω + ω² = 0', 'ω³ = 1']) {
    assert.ok(cubeRootsText.includes(term), 'Cube-roots-of-unity guide must explain ' + term);
  }


  const coordinatesLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(4);
  await coordinatesLesson.locator(':scope > summary').click();
  const coordinatesStatic = coordinatesLesson.locator('[data-static-lesson="math-three-dimensional-coordinate"]');
  assert.equal(await coordinatesStatic.count(), 1, 'Three-dimensional coordinates topic must have permanent detailed content');
  assert.equal(await coordinatesStatic.locator('.sfz-static-example').count(), 2, 'Three-dimensional coordinates lesson must have two worked examples');

  const vectorsLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(5);
  await vectorsLesson.locator(':scope > summary').click();
  const vectorsStatic = vectorsLesson.locator('[data-static-lesson="math-vectors-products"]');
  assert.equal(await vectorsStatic.count(), 1, 'Vectors topic must have permanent detailed content');
  assert.equal(await vectorsStatic.locator('.sfz-static-example').count(), 2, 'Vectors lesson must have two worked examples');
  await vectorsStatic.locator('input[name="static-deep-math-vectors-products-2"][value="2"]').check();
  await vectorsStatic.locator('[data-static-deep-check="math-vectors-products"][data-static-deep-index="2"]').click();
  assert.match(await vectorsStatic.locator('.sfz-static-feedback').nth(2).textContent(), /إجابة صحيحة/, 'Scalar product practice answer must be correct');

  const vectorFunctionsLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson')
    .filter({has: page.locator('[data-static-lesson="math-vector-functions"]')});
  assert.equal(await vectorFunctionsLesson.count(), 1, 'Applied Mathematics must expose its official vector-functions lesson');
  if (!(await vectorFunctionsLesson.evaluate(el => el.open))) {
    await vectorFunctionsLesson.locator(':scope > summary').click();
  }
  const vectorFunctionsGuide = vectorFunctionsLesson.locator('[data-static-lesson="math-vector-functions"]');
  assert.equal(await vectorFunctionsGuide.locator('.sfz-static-part').count(), 3, 'Vector-functions guide must have three teaching sections');
  assert.equal(await vectorFunctionsGuide.locator('.sfz-static-example').count(), 2, 'Vector-functions guide must have two worked examples');
  const vectorIntegrationExample = await vectorFunctionsGuide.locator('.sfz-static-example').nth(1).textContent();
  assert.ok(vectorIntegrationExample.includes('إيجاد متجهة الموضع بالتكامل'), 'Vector-functions guide must demonstrate integration, not differentiation only');
  assert.ok(vectorIntegrationExample.includes('(t²+1)i+(3t−2)j'), 'Vector integration example must apply the initial position to determine integration constants');
  await vectorFunctionsGuide.locator('input[name="static-deep-math-vector-functions-2"][value="0"]').check();
  await vectorFunctionsGuide.locator('[data-static-deep-check="math-vector-functions"][data-static-deep-index="2"]').click();
  assert.match(await vectorFunctionsGuide.locator('.sfz-static-feedback').nth(2).textContent(), /إجابة صحيحة/, 'Vector integration practice must accept the correctly integrated position vector');

  const linesLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(6);
  await linesLesson.locator(':scope > summary').click();
  const linesStatic = linesLesson.locator('[data-static-lesson="math-lines-planes-space"]');
  assert.equal(await linesStatic.count(), 1, 'Lines and planes topic must have permanent detailed content');
  assert.equal(await linesStatic.locator('.sfz-static-example').count(), 2, 'Lines and planes lesson must have two worked examples');
  const implicitLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(9);
  await implicitLesson.locator(':scope > summary').click();
  const implicitStatic = implicitLesson.locator('[data-static-lesson="math-implicit-parametric-derivatives"]');
  assert.equal(await implicitStatic.count(), 1, 'Implicit and parametric differentiation lesson must be present');
  assert.equal(await implicitStatic.locator('.sfz-static-example').count(), 2);

  const higherLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(10);
  await higherLesson.locator(':scope > summary').click();
  const higherStatic = higherLesson.locator('[data-static-lesson="math-higher-derivatives"]');
  assert.equal(await higherStatic.count(), 1, 'Higher derivatives lesson must be present');
  assert.equal(await higherStatic.locator('.sfz-static-example').count(), 2);

  const exponentialLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(11);
  await exponentialLesson.locator(':scope > summary').click();
  const exponentialStatic = exponentialLesson.locator('[data-static-lesson="math-exponential-logarithmic-derivatives"]');
  assert.equal(await exponentialStatic.count(), 1, 'Exponential and logarithmic derivatives lesson must be present');

  const relatedRatesLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(12);
  await relatedRatesLesson.locator(':scope > summary').click();
  const relatedRatesStatic = relatedRatesLesson.locator('[data-static-lesson="math-related-rates"]');
  assert.equal(await relatedRatesStatic.count(), 1, 'Related rates lesson must be present');

  const extremaLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(13);
  await extremaLesson.locator(':scope > summary').click();
  const extremaStatic = extremaLesson.locator('[data-static-lesson="math-increasing-decreasing-extrema"]');
  assert.equal(await extremaStatic.count(), 1, 'Increasing, decreasing and extrema lesson must be present');

  const curveLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(14);
  await curveLesson.locator(':scope > summary').click();
  const curveStatic = curveLesson.locator('[data-static-lesson="math-curve-sketching-optimization"]');
  assert.equal(await curveStatic.count(), 1, 'Curve sketching and optimization lesson must be present');

  const integralLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(15);
  await integralLesson.locator(':scope > summary').click();
  const integralStatic = integralLesson.locator('[data-static-lesson="math-definite-integral-applications"]');
  assert.equal(await integralStatic.count(), 1, 'Definite integral lesson must be present');
  assert.equal(await integralStatic.locator('.sfz-static-example').count(), 2);
  const momentsLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(16);
  await momentsLesson.locator(':scope > summary').click();
  const momentsStatic = momentsLesson.locator('[data-static-lesson="math-moments"]');
  assert.equal(await momentsStatic.count(), 1, 'Moments lesson must have permanent detailed content');
  assert.equal(await momentsStatic.locator('.sfz-static-example').count(), 2);

  const equilibriumLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(17);
  await equilibriumLesson.locator(':scope > summary').click();
  const equilibriumStatic = equilibriumLesson.locator('[data-static-lesson="math-coplanar-forces-equilibrium"]');
  assert.equal(await equilibriumStatic.count(), 1, 'Coplanar forces and equilibrium lesson must be present');

  const couplesLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(18);
  await couplesLesson.locator(':scope > summary').click();
  const couplesStatic = couplesLesson.locator('[data-static-lesson="math-couples"]');
  assert.equal(await couplesStatic.count(), 1, 'Couples lesson must be present');

  const motionLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(19);
  await motionLesson.locator(':scope > summary').click();
  const motionStatic = motionLesson.locator('[data-static-lesson="math-straight-line-motion"]');
  assert.equal(await motionStatic.count(), 1, 'Straight-line motion lesson must be present');

  const newtonLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(20);
  await newtonLesson.locator(':scope > summary').click();
  const newtonStatic = newtonLesson.locator('[data-static-lesson="math-newton-connected-particles"]');
  assert.equal(await newtonStatic.count(), 1, 'Newton laws and connected particles lesson must be present');

  const impulseLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(21);
  await impulseLesson.locator(':scope > summary').click();
  const impulseStatic = impulseLesson.locator('[data-static-lesson="math-impulse-momentum"]');
  assert.equal(await impulseStatic.count(), 1, 'Impulse and momentum lesson must be present');

  const workLesson = page.locator('#math2027 [data-subject-units] details.subject-lesson').nth(22);
  await workLesson.locator(':scope > summary').click();
  const workStatic = workLesson.locator('[data-static-lesson="math-work-energy-power"]');
  assert.equal(await workStatic.count(), 1, 'Work energy and power lesson must be present');





  assert.match(await staticMathLesson.locator('[data-static-progress-text]').textContent(), /0 من 6/, 'Static lesson progress must initialize');
  await staticMathLesson.locator('[data-static-deep-complete="math-binomial-positive"]').first().check();
  await staticMathLesson.locator('input[name="static-deep-math-binomial-positive-0"][value="0"]').check();
  await staticMathLesson.locator('[data-static-deep-check="math-binomial-positive"][data-static-deep-index="0"]').click();
  assert.match(await staticMathLesson.locator('.sfz-static-feedback').first().textContent(), /إجابة صحيحة/, 'Static lesson practice must explain correct answers');
  assert.match(await staticMathLesson.locator('[data-static-progress-text]').textContent(), /2 من 6/, 'Static lesson progress must update as the student completes work');
  const mathProgress = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1') || '{}').studyFromZeroProgress['math-binomial-positive']);
  assert.equal(mathProgress.sections.foundation, true, 'Static lesson section completion must be saved locally');
  assert.equal(mathProgress.practice[0], true, 'Correct static practice answers must be saved locally');

  await openSubject('english2027');
  await englishMap.locator('[data-sfz-open-english-unit="1"]').click();
  assert.equal(await page.locator('#ecUnitList > details.course-unit').first().evaluate(el => el.open), true, 'English map must open the matching existing unit');
  await page.route('**/api/chat', async route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({text: JSON.stringify(mockAiLesson)})
  }));
  await englishMap.locator('[data-sfz-ai-english="1"]').click();
  await englishMap.locator('[data-sfz-ai-panel="english-unit-1"] .sfz-ai-generated').waitFor({state:'visible'});
  await page.unroute('**/api/chat');
  await openSubject('physics2027');
  const firstPhysicsAiLesson = page.locator('#physicsReferenceRoot details.physics-lesson').first();
  await firstPhysicsAiLesson.locator(':scope > summary').click();
  await firstPhysicsAiLesson.evaluate(element => { element.open = true; });
  assert.equal(await firstPhysicsAiLesson.evaluate(element => element.open), true, 'Physics AI explanation must be tested inside an expanded lesson');
  await page.route('**/api/chat', async route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({text: JSON.stringify(mockAiLesson)})
  }));
  await page.locator('#physicsReferenceRoot [data-sfz-ai-physics="0"]').click();
  await page.locator('#physicsReferenceRoot [data-sfz-ai-panel="physics-0"] .sfz-ai-generated').waitFor({state:'visible'});
  await page.unroute('**/api/chat');

  await studyFromZero.locator('[data-sfz-open-reference="1"]').click();
  assert.equal(await page.locator('#physicsReferenceRoot details.physics-lesson').nth(1).evaluate(el => el.open), true, 'Curriculum links must open the matching detailed Physics lesson');
  await studyFromZero.locator('[data-sfz-open-chapter-test]').first().click();
  assert.equal(await page.locator('#physicsReferenceRoot .physics-unit-test').first().isVisible(), true, 'Chapter-test shortcuts must open the matching existing chapter exam');

  assert.equal(studyFromZeroResponse.status(), 200, 'Study From Zero module must be served');
  assert.equal(studyFromZeroMathResponse.status(), 200, 'Mathematics Study From Zero module must be served');
  const studyFromZeroMathSource = await studyFromZeroMathResponse.text();
  assert.match(studyFromZeroMathSource, /data-sfz-math-filter/, 'Mathematics Study From Zero module must provide branch filters');
  assert.ok((await studyFromZeroResponse.text()).includes('window.StudyFromZero'), 'Study From Zero module must expose its initializer');
  assert.ok(serviceWorkerSource.includes("'./assets/js/features/study-from-zero.js'"), 'Study From Zero module must be precached for offline shell use');
  assert.equal(await studyFromZero.locator('.sfz-section').count(), 5, 'The pilot lesson must contain five structured learning sections');
  assert.equal(await studyFromZero.locator('[data-sfz-practice-check]').count(), 3, 'The pilot lesson must include immediate-feedback practice');
  assert.equal(await studyFromZero.locator('input[name^="sfz-exam-"]').count(), 20, 'The lesson exam must contain five four-option questions');
  await studyFromZero.locator('[data-sfz-start]').click();
  await studyFromZero.locator('[data-sfz-section-complete="foundation"]').check();
  await studyFromZero.locator('input[name="sfz-practice-0"][value="1"]').check();
  await studyFromZero.locator('[data-sfz-practice-check="0"]').click();
  assert.match(await studyFromZero.locator('[data-sfz-practice-feedback="0"]').textContent(), /إجابة صحيحة/, 'Practice must show immediate feedback and explanation');
  for (let examIndex = 0; examIndex < 5; examIndex++) {
    await studyFromZero.locator('input[name="sfz-exam-' + examIndex + '"]').first().check();
  }
  await studyFromZero.locator('[data-sfz-submit-exam]').click();
  assert.match(await studyFromZero.locator('[data-sfz-exam-result]').textContent(), /النتيجة:/, 'Submitting the exam must display a score and review');

  const subjectLibraryChecks = [
    {tab:'biology2027', name:'الأحياء', title:'كتاب الأحياء باللغة العربية — الفصل الدراسي الأول'},
    {tab:'chemistry2027', name:'الكيمياء', title:'كتاب الكيمياء باللغة العربية — الفصل الدراسي الأول'},
    {tab:'arabic2027', name:'اللغة العربية', title:'كتاب اللغة العربية — الفصل الدراسي الأول'},
    {tab:'math2027', name:'الرياضيات', title:'كتاب الرياضيات البحتة — الفصل الدراسي الأول'}
  ];
  for (const item of subjectLibraryChecks) {
    await openSubject(item.tab);
    const openBook = page.locator('#' + item.tab + ' [data-open-ministry-subject]');
    assert.ok(await openBook.count() === 1, item.name + ' course must link to the internal Ministry library');
    await openBook.click();
    await page.locator('#ministrySubjectDetail h2').getByText(item.name).waitFor({state:'visible'});
    await page.locator('#ministrySubjectDetail').getByText(item.title).waitFor({state:'visible'});
    if (item.tab === 'arabic2027') {
      await openSubject('arabic2027');
      const arabicReview = page.locator('#arabicReferenceReview');
      await arabicReview.locator('.course-hero h2').getByText('مراجعة اللغة العربية — منهج مصر 2027').waitFor({state:'visible'});
      assert.equal(await arabicReview.locator('details.course-unit').count(), 5, 'Arabic reference review must contain its five sections');
      await arabicReview.locator('[data-review-done="0"]').check();
      assert.equal(await arabicReview.locator('[data-review-count]').textContent(), '1 / 5', 'Arabic review progress must update after checking a section');
      await arabicReview.locator('input[name="arabic-q0"][value="0"]').check();
      await arabicReview.locator('[data-review-check="0"]').click();
      await arabicReview.locator('[data-review-feedback="0"]').getByText('إجابة صحيحة').waitFor({state:'visible'});
    }
    if (item.tab === 'biology2027') {
      await openSubject('biology2027');
      const biologyReview = page.locator('#biologyReferenceReview');
      await biologyReview.locator('.course-hero h2').getByText('مراجعة الأحياء — منهج مصر 2027').waitFor({state:'visible'});
      assert.equal(await biologyReview.locator('details.course-unit').count(), 5, 'Biology reference review must contain its five sections');
      await biologyReview.locator('[data-review-done="0"]').check();
      assert.equal(await biologyReview.locator('[data-review-count]').textContent(), '1 / 5', 'Biology review progress must update after checking a section');
      await biologyReview.locator('input[name="biology-q0"][value="0"]').check();
      await biologyReview.locator('[data-review-check="0"]').click();
      await biologyReview.locator('[data-review-feedback="0"]').getByText('إجابة صحيحة').waitFor({state:'visible'});
    }
    if (item.tab === 'chemistry2027') {
      await openSubject('chemistry2027');
      const chemistryReview = page.locator('#chemistryReferenceReview');
      assert.equal(await chemistryReview.locator('details.course-unit').count(), 5, 'Chemistry reference review must contain all five chapters');
      await chemistryReview.locator('[data-review-done="0"]').check();
      assert.equal(await chemistryReview.locator('[data-review-count]').textContent(), '1 / 5', 'Chemistry review progress must update after checking a chapter');
      await chemistryReview.locator('input[name="chem-q0"][value="1"]').check();
      await chemistryReview.locator('[data-review-check="0"]').click();
      await chemistryReview.locator('[data-review-feedback="0"]').getByText('إجابة صحيحة').waitFor({state:'visible'});
    }
    if (item.tab === 'math2027') {
      await page.locator('#ministrySubjectDetail').getByText('كتاب الرياضيات التطبيقية باللغة العربية — الفصل الدراسي الأول').waitFor({state:'visible'});
      assert.equal(await page.locator('#trk').inputValue(), 'math', 'Mathematics course must switch the library to the Math track');
    }
    if (item.tab === 'math2027') {
      await openSubject('math2027');
      const mathReview = page.locator('#mathReferenceReview');
      await mathReview.locator('.course-hero h2').getByText('مراجعة الرياضيات — منهج مصر 2027').waitFor({state:'visible'});
      assert.equal(await mathReview.locator('details.course-unit').count(), 3, 'Mathematics reference review must contain its three sections');
      await mathReview.locator('[data-review-done="0"]').check();
      assert.equal(await mathReview.locator('[data-review-count]').textContent(), '1 / 3', 'Mathematics review progress must update after checking a section');
      await mathReview.locator('input[name="math-q0"][value="2"]').check();
      await mathReview.locator('[data-review-check="0"]').click();
      await mathReview.locator('[data-review-feedback="0"]').getByText('إجابة صحيحة').waitFor({state:'visible'});
    }
  }
  await openSubject('english2027');
  const englishReview = page.locator('#englishReferenceReview');
  assert.equal(await englishReview.locator('details.course-unit').count(), 3, 'English reference review must contain its three review areas');
  await englishReview.locator('input[name="eng-q0"][value="1"]').check();
  await englishReview.locator('[data-review-check="0"]').click();
  await englishReview.locator('[data-review-feedback="0"]').getByText('إجابة صحيحة').waitFor({state:'visible'});
  const ministryEnglishUnits = await page.evaluate(() => window.StudyEnglishCourse.getUnitCatalog());
  assert.equal(ministryEnglishUnits.length, 12, 'English study planner must retain all 12 unit slots');
  const expectedEnglishTermOneLessons = [
    ['My Day in the Hospital','Emergency Call','Tired Hands, Caring Hearts','Beyond the White Coat','My Blog Post'],
    ['Machines in Egypt: Past and Present','Technical Support Call','The Role of Machines','Our Machine-Driven World','For or Against?'],
    ['Climate Justice and Global Activism','An Interview with a Meteorologist','Climate Change and Coastal Cities','Global Climate','How to Help Our Environment'],
    ['A Colorful Underwater City','The Ocean’s Gentle Giants','The Underwater World','Into the Depth of the Ocean','Ocean Legends and Storytelling'],
    ['Discover Your Future!','Skills for the Future','The Rapid Change in Technology','The Power of Human Connection','Life in the Year 2050: My AI Assistant'],
    ['An Embarrassing Moment','The Power of Socializing','A Beautiful Day with Friends','Why Hanging Out Matters','Tell the World What You Saw!']
  ];
  assert.deepEqual(
    ministryEnglishUnits.filter(unit => unit.t === 1).map(unit => unit.lessons),
    expectedEnglishTermOneLessons,
    'The six verified first-term English units must use the actual lesson titles rather than generic placeholders'
  );
  const expectedEnglishGrammar = [
    'Present Perfect Simple / Present Perfect Continuous / Present Perfect Passive',
    'Reported Speech: Statements, Commands and Requests',
    'Modals of Deduction (Present and Past) / should have for Regret and Blame',
    'Adjectives (including participles as adjectives) / Compound Adjectives',
    'Causative Verbs: have / get in various tenses',
    'Reported Questions (Yes/No and Wh- Questions)'
  ];
  assert.deepEqual(
    ministryEnglishUnits.filter(unit => unit.t === 1).map(unit => unit.grammar),
    expectedEnglishGrammar,
    'First-term English grammar labels must reflect the verified teaching scope'
  );
  const englishQuestions = await page.evaluate(() => window.StudyEnglishCourse.getExamQuestions());
  assert.equal(englishQuestions.length, 40, 'English course question bank must expose all 40 reviewed questions');
  assert.deepEqual(
    englishQuestions.filter(question =>
      !Array.isArray(question.options) || question.options.length !== 4 ||
      new Set(question.options).size !== 4 || !Number.isInteger(question.answer) ||
      question.answer < 0 || question.answer > 3 ||
      typeof question.explanation !== 'string' || question.explanation.trim().length < 10
    ).map(question => question.id),
    [],
    'Every English course question must have four unique choices, a valid answer index, and an explanation'
  );
  assert.ok(englishQuestions.some(question => question.question.includes('science project') && question.options.includes('checked')),
    'English bank must assess have + object + past participle');
  assert.ok(englishQuestions.some(question => question.question.includes('school hall') && question.options.includes('decorated')),
    'English bank must assess have + object + past participle in a progressive construction');
  assert.ok(englishQuestions.some(question => question.question.includes('new system') && question.options.includes('installed')),
    'English bank must assess get + object + past participle');
  assert.ok(englishQuestions.some(question => question.options.includes('surprised')),
    'English bank must assess -ed and -ing adjectives');
  assert.ok(englishQuestions.some(question => question.options.includes('must have')),
    'English bank must assess past-time modal deduction');
  assert.deepEqual(ministryEnglishUnits.filter(unit => unit.t === 1).map(unit => unit.name), [
    'Inside the World of Care', 'The Power of Machines', 'Protect Nature, Protect Future',
    'Marine Life', 'From Muscles to Mindset', "Let's Hang Out!"
  ], 'Only the first six English units are checked against the 2026/2027 first-term textbook');
  assert.equal(ministryEnglishUnits.filter(unit => unit.t === 2).length, 6, 'Six second-term English placeholders must remain available');
  const firstTermEnglishUnit = page.locator('#ecUnitList [data-ec-unit="1"]');
  await firstTermEnglishUnit.locator(':scope > summary').click();
  assert.ok((await firstTermEnglishUnit.locator('.course-unit-body').innerText()).includes('كتاب الوزارة للترم الأول 2026/2027'),
    'English first-term unit must identify its checked source scope');
  const secondTermEnglishUnit = page.locator('#ecUnitList [data-ec-unit="7"]');
  await secondTermEnglishUnit.locator(':scope > summary').click();
  assert.ok((await secondTermEnglishUnit.innerText()).includes('مسودة استرشادية غير مؤكدة'),
    'English second-term units must be labelled unverified until the official 2026/2027 textbook is checked');
  assert.ok((await secondTermEnglishUnit.locator('.course-unit-body').innerText()).includes('لم تتوفر في هذه المراجعة نسخة كتاب الوزارة الرسمية للترم الثاني 2026/2027'),
    'English second-term detail must clearly disclose the source limitation');
  const englishReaderTitles = await page.locator('#ecReaderList details.course-unit summary b').allTextContents();
  assert.equal(englishReaderTitles.length, 12, 'The reader planner must retain all 12 study chapter slots');
  const secondTermReader = page.locator('#ecReaderList details.course-unit').nth(6);
  assert.ok((await secondTermReader.innerText()).includes('مسودة غير مؤكدة'),
    'Second-term reader chapters must be labelled unverified pending the current official reader');
  assert.ok(await page.locator('#english2027').getByText('فهرس مساعد غير رسمي').count() === 1, 'Supplementary curriculum index must be labeled unofficial');
  await page.locator('#ecWord').fill('caregiver');
  await page.locator('#ecMeaning').fill('مقدم رعاية');
  await page.locator('#ecWordForm button[type="submit"]').click();
  await page.locator('#ecWordList').getByText('caregiver').waitFor({ state: 'visible' });
  await page.locator('#ecFlashShow').click();
  await page.locator('#ecFlash').getByText('مقدم رعاية').waitFor({ state: 'visible' });
  await page.locator('#ecQuizStart').click();
  assert.equal(await page.locator('#ecQuizBox .course-question').count(), 5, 'English course quiz should generate five questions');

  // English conversation helper should show the expected AI fallback when the Worker reports a missing secret.
  await page.route('**/api/chat', route => route.fulfill({
    status: 503,
    contentType: 'application/json',
    body: JSON.stringify({ error: { code: 'missing_server_secret' } })
  }));
  await page.locator('[data-tab="chat"]').click();
  await page.locator('#cIn').fill('Hello, how are you?');
  await page.locator('#cSend').click();
  await page.locator('#cSt').getByText('لم تتم إضافة مفتاح Gemini إلى أسرار Cloudflare بعد.').waitFor({ state: 'visible' });

  // Practice tracking should validate answers, persist a valid session, and update the weekly goal.
  await page.locator('[data-tab="prac"]').click();
  await page.locator('#pN').fill('5');
  await page.locator('#pC').fill('6');
  await page.locator('#pForm button[type="submit"]').click();
  assert.equal(await page.locator('#stats').getByText('5 سؤال').count(), 0, 'Invalid practice results must not be saved');
  await page.locator('#pN').fill('5');
  await page.locator('#pC').fill('4');
  await page.locator('#pForm button[type="submit"]').click();
  await page.locator('#stats').getByText('5 سؤال، دقة 80%').waitFor({ state: 'visible' });
  await page.locator('#goal').fill('30');
  await page.locator('#goal').dispatchEvent('change');
  await page.locator('#goalSt').getByText('من 30 سؤال').waitFor({ state: 'visible' });
  await page.locator('#qT').fill('درس تجريبي');
  await page.locator('#qBtn').click();
  await page.locator('#qSt').getByText('لم تتم إضافة مفتاح Gemini إلى أسرار Cloudflare بعد.').waitFor({ state: 'visible' });
  await page.locator('#plBtn').click();
  await page.locator('#plSt').getByText('لم تتم إضافة مفتاح Gemini إلى أسرار Cloudflare بعد.').waitFor({ state: 'visible' });

  // A newly recorded mistake must remain visible even when its spaced-review date is in the future.
  await page.locator('[data-tab="tools"]').click();
  await page.locator('#mQ').fill('سؤال يحتاج مراجعة لاحقًا');
  await page.locator('#mForm button[type="submit"]').click();
  await page.locator('#mList').getByText('سؤال يحتاج مراجعة لاحقًا').waitFor({ state: 'visible' });
  await page.locator('#mList [data-mno]').click();
  await page.locator('#mList').getByText('موعد المراجعة:').waitFor({ state: 'visible' });
  await page.locator('#mList [data-mok]').click();
  await page.locator('#mList [data-mok]').click();
  await page.locator('#mSt').getByText('1 اتراجعت بنجاح').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#mList').getByText('سؤال يحتاج مراجعة لاحقًا').count(), 0);
  await page.locator('#mQ').fill('خطأ ثانٍ لاختبار استعادة النسخة الاحتياطية');
  await page.locator('#mForm button[type="submit"]').click();
  await page.locator('#mList').getByText('خطأ ثانٍ لاختبار استعادة النسخة الاحتياطية').waitFor({ state: 'visible' });

  // AI-dependent tools should display the Worker's missing-secret error clearly.
  await page.locator('#aT').fill('A short lesson about photosynthesis.');
  await page.locator('#aQ').fill('Explain photosynthesis.');
  await page.locator('#aGo').click();
  await page.locator('#aSt').getByText('لم تتم إضافة مفتاح Gemini إلى أسرار Cloudflare بعد.').waitFor({ state: 'visible' });

  // Invalid backup files must be rejected without replacing the current study data.
  await page.locator('#bkIn').setInputFiles({
    name: 'invalid-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ notes: 'not-an-array', injectedField: true }))
  });
  await page.locator('#bkSt').getByText('مش نسخة صالحة').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#mList').getByText('خطأ ثانٍ لاختبار استعادة النسخة الاحتياطية').count(), 1);
  const stateBeforeMalformedBackup = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')));
  await page.locator('#bkIn').setInputFiles({
    name: 'malformed-progress-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ notes: [], studyFromZeroProgress: [], selfTestHistory: 'not-an-array' }))
  });
  await page.locator('#bkSt').getByText('مش نسخة صالحة').waitFor({ state: 'visible' });
  const stateAfterMalformedBackup = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')));
  assert.deepEqual(stateAfterMalformedBackup, stateBeforeMalformedBackup, 'Malformed recent progress fields must be rejected without changing saved data');
  await page.locator('#bkIn').setInputFiles({
    name: 'unsupported-backup-format.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ format: 'unknown-backup-format', version: 2, data: { notes: [] } }))
  });
  await page.locator('#bkSt').getByText('مش نسخة صالحة').waitFor({ state: 'visible' });
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1'))), stateBeforeMalformedBackup, 'Unknown backup formats must not be treated as legacy study data');

  // Versioned backup export must include all current data groups and metadata.
  const [backupDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#bkGo').click()
  ]);
  assert.equal(backupDownload.suggestedFilename(), 'ahmed-study-backup.json');
  const backupStream = await backupDownload.createReadStream();
  const backupChunks = [];
  for await (const chunk of backupStream) backupChunks.push(chunk);
  const exportedBackup = JSON.parse(Buffer.concat(backupChunks).toString('utf8'));
  assert.equal(exportedBackup.format, 'ahmed-study-platform-backup');
  assert.equal(exportedBackup.version, 2);
  assert.ok(Array.isArray(exportedBackup.data.ev));
  assert.ok(exportedBackup.data.mist.some(item => item.q === 'خطأ ثانٍ لاختبار استعادة النسخة الاحتياطية'));
  assert.ok('subjectLessonDone' in exportedBackup.data && 'examHistory' in exportedBackup.data && 'smartReview' in exportedBackup.data);
  for (const key of ['physicsLessonDone','studyFromZeroProgress','studyFromZeroAiCache','selfTestHistory','questionErrors','remedialHistory']) {
    assert.ok(key in exportedBackup.data, 'Full backup must include the ' + key + ' data group');
  }
  assert.ok(Array.isArray(exportedBackup.data.selfTestHistory) && Array.isArray(exportedBackup.data.questionErrors) && Array.isArray(exportedBackup.data.remedialHistory));
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1-weekly-backups') || '[]').length), 1, 'A weekly local snapshot must be created on app startup');

  // A valid backup must restore schedule, notes, study track, and appearance immediately.
  const validBackup = {
    ev: [{ id: 'restored-event', title: 'موعد مستعاد من النسخة', d: '2027-01-16', t: '10:00', lead: 10, fired: false, done: false }],
    notes: [{ id: 'restored-note', title: 'ملاحظة مستعادة', sub: 'فيزياء', sum: 'ملخص تم استعادته بنجاح.' }],
    words: [], track: 'math', prac: [], goal: 40, mist: [], focus: {},
    courseDone: {}, courseWords: [], courseWriting: [], courseExamChecks: {},
    physicsLessonDone: { 'physics-topic-1': true },
    studyFromZeroProgress: { 'chemistry-topic-1': { completed: true } },
    studyFromZeroAiCache: { 'chemistry-topic-1': { explanation: 'cached explanation' } },
    selfTestHistory: [{ id: 'restored-self-test', subject: 'الكيمياء', score: 8 }],
    questionErrors: [{ id: 'restored-question-error', subject: 'الفيزياء' }],
    remedialHistory: [{ id: 'restored-remedial', subject: 'الرياضيات' }],
    activeExam: null,
    theme: 'dark', app: 'Backup Restored', me: 'Restored Student', color: '#4F46E5'
  };
  const beforeRestoreSnapshot = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')));
  await page.locator('#bkIn').setInputFiles({
    name: 'valid-backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(validBackup))
  });
  await page.locator('#bkSt').getByText('جاهزة للمعاينة').waitFor({ state: 'visible' });
  await page.locator('#bkRestore').click();
  await page.locator('#bkSt').getByText('اترجعت بياناتك بنجاح').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#bkUndo').isVisible(), true, 'Undo must be available after a successful restore');
  await page.locator('[data-tab="sched"]').click();
  await page.locator('#upList').getByText('موعد مستعاد من النسخة').waitFor({ state: 'visible' });
  await page.locator('[data-tab="notes"]').click();
  await page.locator('#noteList').getByText('ملاحظة مستعادة').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#trk').inputValue(), 'math');
  assert.equal(await page.locator('#brandName').textContent(), 'Backup Restored');
  assert.equal(await page.locator('#hi').textContent(), 'أهلًا يا Restored Student');
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue('--brand')), '#4F46E5');
  const restoredDataGroups = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')));
  assert.equal(restoredDataGroups.physicsLessonDone['physics-topic-1'], true);
  assert.equal(restoredDataGroups.studyFromZeroProgress['chemistry-topic-1'].completed, true);
  assert.equal(restoredDataGroups.studyFromZeroAiCache['chemistry-topic-1'].explanation, 'cached explanation');
  assert.equal(restoredDataGroups.selfTestHistory[0].id, 'restored-self-test');
  assert.equal(restoredDataGroups.questionErrors[0].id, 'restored-question-error');
  assert.equal(restoredDataGroups.remedialHistory[0].id, 'restored-remedial');
  assert.ok(await page.locator('#bkPreview .backup-warning').textContent().then(value => value.includes('سيستبدل')));
  await page.locator('[data-tab="tools"]').click();
  await page.locator('#bkUndo').click();
  await page.locator('#bkSt').getByText('تم التراجع عن آخر استعادة').waitFor({ state: 'visible' });
  const stateAfterUndo = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')));
  assert.equal(stateAfterUndo.track, beforeRestoreSnapshot.track, 'Undo must restore the previous student track');
  assert.deepEqual(stateAfterUndo.mist, beforeRestoreSnapshot.mist, 'Undo must restore the previous mistake log');
  assert.equal(await page.locator('#bkUndo').isVisible(), false, 'Undo action must disappear after it has been used');
  await page.locator('#bkIn').setInputFiles({
    name: 'valid-backup-again.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(validBackup))
  });
  await page.locator('#bkSt').getByText('جاهزة للمعاينة').waitFor({ state: 'visible' });
  await page.locator('#bkRestore').click();
  await page.locator('#bkSt').getByText('اترجعت بياناتك بنجاح').waitFor({ state: 'visible' });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await reenterAfterReload();
  await page.locator('[data-tab="tools"]').click();
  assert.equal(await page.locator('#brandName').textContent(), 'Backup Restored');
  await page.locator('[data-tab="sched"]').click();
  await page.locator('#upList').getByText('موعد مستعاد من النسخة').waitFor({ state: 'visible' });
  await page.locator('[data-tab="pastExamArchive"]').click();

  // 2023 Literary History and Geography: four models each, 44 objective questions, weighted to 56 marks.
  assert.equal(await page.locator('#pastExamArtsModel option').count(), 4, 'History and Geography quiz must offer all four official models');
  await page.locator('#pastExamArtsStart').click();
  assert.equal(await page.locator('#pastExamArtsQuiz [data-arts-answer]').count(), 44, 'History answer sheet must render 44 objective questions');
  await page.locator('#pastExamArtsQuiz [data-arts-answer="0"]').selectOption('أ');
  await page.locator('#pastExamArtsQuiz [data-arts-answer="32"]').selectOption('ج');
  await page.locator('#pastExamArtsSubmit').click();
  assert.ok((await page.locator('#pastExamArtsQuiz .past-exam-quiz-result').innerText()).includes('درجتك: 3 من 56'), 'History model A must apply one-point and two-point scoring');
  assert.ok((await page.locator('#pastExamArtsQuiz .past-exam-quiz-result').innerText()).includes('السؤالين المقاليين (45 و46)'), 'Arts result must explicitly exclude essay questions 45 and 46');
  assert.equal(await page.locator('#pastExamArtsQuiz .past-exam-key-review .is-correct').count(), 2, 'History answer review must mark correct objective answers');
  await page.locator('#pastExamArtsRetry').click();
  await page.locator('#pastExamArtsSubject').selectOption('geography');
  await page.locator('#pastExamArtsModel').selectOption('د');
  await page.locator('#pastExamArtsStart').click();
  assert.equal(await page.locator('#pastExamArtsQuiz [data-arts-answer]').count(), 44, 'Geography answer sheet must render 44 objective questions');
  await page.locator('#pastExamArtsQuiz [data-arts-answer="0"]').selectOption('أ');
  await page.locator('#pastExamArtsQuiz [data-arts-answer="32"]').selectOption('أ');
  await page.locator('#pastExamArtsSubmit').click();
  assert.ok((await page.locator('#pastExamArtsQuiz .past-exam-quiz-result').innerText()).includes('درجتك: 3 من 56'), 'Geography model D must apply weighted objective scoring');
  assert.ok((await page.locator('#pastExamArtsQuiz .past-exam-key-review summary').innerText()).includes('الجغرافيا، النموذج د'), 'Geography answer review must identify the selected subject and model');
  await page.locator('#pastExamArtsRetry').click();

  // 2023 English first and second foreign languages, all four models.
  await page.locator('#pastExamEnglishStart').click();
  assert.equal(await page.locator('#pastExamEnglishQuiz .past-exam-answer-cell').count(), 34, 'First English language must display 34 objective-key rows');
  assert.equal(await page.locator('#pastExamEnglishQuiz [data-english-answer]').count(), 33, 'First English multi-answer item must be excluded from automatic grading');
  await page.locator('#pastExamEnglishQuiz [data-english-answer="0"]').selectOption('B');
  await page.locator('#pastExamEnglishQuiz [data-english-answer="26"]').selectOption('A');
  await page.locator('#pastExamEnglishSubmit').click();
  assert.ok((await page.locator('#pastExamEnglishQuiz .past-exam-quiz-result').innerText()).includes('درجتك: 3 من 40'), 'First English language must use weighted objective scoring and exclude the multi-answer item');
  assert.ok((await page.locator('#pastExamEnglishQuiz .past-exam-quiz-result').innerText()).includes('الأسئلة المقالية من 35 إلى 37'), 'First English result must identify its essay range');
  assert.equal(await page.locator('#pastExamEnglishQuiz .past-exam-key-review .is-correct').count(), 2, 'First English review must mark correct answers');
  await page.locator('#pastExamEnglishRetry').click();
  await page.locator('#pastExamEnglishSubject').selectOption('second');
  await page.locator('#pastExamEnglishModel').selectOption('D');
  await page.locator('#pastExamEnglishStart').click();
  assert.equal(await page.locator('#pastExamEnglishQuiz [data-english-answer]').count(), 29, 'Second English language must render 29 objective questions');
  await page.locator('#pastExamEnglishQuiz [data-english-answer="0"]').selectOption('C');
  await page.locator('#pastExamEnglishQuiz [data-english-answer="24"]').selectOption('C');
  await page.locator('#pastExamEnglishSubmit').click();
  assert.ok((await page.locator('#pastExamEnglishQuiz .past-exam-quiz-result').innerText()).includes('درجتك: 3 من 34'), 'Second English language must apply 24 one-point and five two-point objective scoring');
  assert.ok((await page.locator('#pastExamEnglishQuiz .past-exam-quiz-result').innerText()).includes('الأسئلة المقالية من 30 إلى 31'), 'Second English result must identify its essay range');
  await page.locator('[data-tab="notes"]').click();
  await page.locator('#noteList').getByText('ملاحظة مستعادة').waitFor({ state: 'visible' });

  // Undo must restore the pre-import state, then re-apply the fixture for later checks.
  await page.locator('[data-tab="tools"]').click();
  await page.locator('#bkUndo').click();
  await page.locator('#bkSt').getByText('تم التراجع عن آخر استعادة').waitFor({ state: 'visible' });
  await page.locator('#bkIn').setInputFiles({
    name: 'valid-backup-again.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(validBackup))
  });
  await page.locator('#bkRestore').click();
  await page.locator('#bkSt').getByText('اترجعت بياناتك بنجاح').waitFor({ state: 'visible' });

  // Focus timer can start and cancel without corrupting the timer display.
  await page.locator('[data-tab="tools"]').click();
  await page.locator('#pmGo').click();
  await page.locator('#pmT').waitFor({ state: 'visible' });
  await page.locator('#pmX').click();
  assert.equal(await page.locator('#pmT').textContent(), '25:00');
  await page.locator('#themeToggle').click();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');

  // Theme selection must persist across reloads.
  await page.locator('#themeToggle').click();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await reenterAfterReload();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  await page.locator('#themeToggle').click();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');

  // Appearance preferences must update the live UI and persist locally.
  await page.locator('[data-tab="tools"]').click();
  await page.locator('#cuA').fill('My Study Space');
  await page.locator('#cuM').fill('Student');
  await page.locator('#cuCols [data-col="#4F46E5"]').click();
  assert.equal(await page.locator('#brandName').textContent(), 'My Study Space');
  assert.equal(await page.locator('#hi').textContent(), 'أهلًا يا Student');
  assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue('--brand')), '#4F46E5');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await reenterAfterReload();
  assert.equal(await page.locator('#brandName').textContent(), 'My Study Space');
  assert.equal(await page.locator('#hi').textContent(), 'أهلًا يا Student');

  // Malformed legacy storage must fall back safely instead of crashing app startup.
  await page.evaluate(() => localStorage.setItem('study-v1', '{ malformed json'));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await reenterAfterReload();
  await page.locator('#home').waitFor({ state: 'visible' });

  // Existing local data key and arbitrary saved fields must survive startup.
  await page.evaluate(() => localStorage.setItem('study-v1', JSON.stringify({
    ev: [], notes: [], words: [], track: 'sci', prac: [], goal: 100, mist: [], focus: {}, smokeTestMarker: 'preserved'
  })));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await reenterAfterReload();
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')).smokeTestMarker), 'preserved');

  // Smart revision collects vocabulary, active mistakes, and completed lessons, then schedules ratings.
  const revisionSeed = await page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem('study-v1') || '{}');
    Object.assign(state, {
      ev: [], notes: [],
      words: [{id:'word-revision-smoke',e:'resilient',a:'مرن',box:0}],
      track: 'sci', prac: [], goal: 100,
      mist: [{id:'mistake-revision-smoke',s:'الأحياء',q:'ما وظيفة الميتوكوندريا؟',r:'معلومة ناسيها',box:0,due:new Date().toLocaleDateString('en-CA')}],
      subjectLessonDone: {biology2027:{'0-0':true}},
      englishPathDone: {0:true},
      smartReview: {}
    });
    localStorage.setItem('study-v1', JSON.stringify(state));
    return true;
  });
  assert.equal(revisionSeed, true);
  await page.reload({waitUntil:'domcontentloaded'});
  await reenterAfterReload();
  await page.locator('[data-tab="reviewCenter"]').click();
  await page.locator('#smartReviewRoot .revision-stats').waitFor({state:'visible'});
  assert.equal(await page.locator('#smartReviewRoot .revision-preview-item').count(), 4, 'Revision queue must include a word, a mistake, a subject lesson, and an English lesson');
  await page.locator('#smartReviewRoot [data-review-start]').click();
  await page.locator('#smartReviewRoot [data-review-reveal]').click();
  await page.locator('#smartReviewRoot [data-review-rate="good"]').click();
  const savedReview = await page.evaluate(() => JSON.parse(localStorage.getItem('study-v1')).smartReview);
  assert.equal(Object.keys(savedReview).length, 1, 'A revision rating must be saved in study-v1');
  assert.equal(Object.values(savedReview)[0].lastRating, 'good', 'The selected review rating must persist');
  assert.ok(Object.values(savedReview)[0].due > new Date().toLocaleDateString('en-CA'), 'A successful recall must schedule the next review in the future');
  await page.locator('#smartReviewRoot [data-review-exit]').click();
  await page.locator('[data-tab="home"]').click();
  await page.locator('#home').waitFor({state:'visible'});

  // Teacher platforms directory: shared default links, filtering, editing, persistence, deletion, and mobile layout.
  await page.locator('[data-tab="teacherPlatforms"]').click();
  const defaultTeacherLinks = [
    ['بسطتهالك – محمد صلاح','https://bassthalk.com/'],
    ['مستر رضا الفاروق','https://mrredaelfarouk.com/'],
    ['خالد صقر','https://www.khaled-sakr.com/'],
    ['منصة محمد عبد الجواد – MAG Academy','https://magacademy.co/'],
    ['منصة عبد المعبود','https://abdelmaaboud.com/'],
    ['منصة كيرليس – Doctor in Physics','https://doctorinphysics.com/'],
    ['إنجلشاوي – Mr Englishawy','https://www.mrenglishawy.com/ar/dashboard'],
    ['مس مي مجدي – More English','https://more-english.net/'],
    ['أحمد الجوهري','https://ahmed-elgohary.com/']
  ];
  assert.equal(await page.locator('#teacherPlatformsList .teacher-platform-card').count(), 9, 'All nine curated teacher platforms must be seeded by default');
  for (const [name, href] of defaultTeacherLinks) {
    await page.locator('#teacherPlatformsList').getByRole('heading', {name, exact:true}).waitFor({state:'visible'});
    assert.equal(await page.locator('#teacherPlatformsList a[href="' + href + '"]').count(), 1, 'Default teacher link must be present: ' + name);
  }
  assert.equal(await page.locator('#teacherPlatformsList .teacher-platform-card--arabic').count(), 2, 'Arabic platforms must use the Arabic color theme');
  assert.equal(await page.locator('#teacherPlatformsList .teacher-platform-card--chemistry').count(), 2, 'Chemistry platforms must use the chemistry color theme');
  assert.equal(await page.locator('#teacherPlatformsList .teacher-platform-card--physics').count(), 2, 'Physics platforms must use the physics color theme');
  assert.equal(await page.locator('#teacherPlatformsList .teacher-platform-card--english').count(), 2, 'English platforms must use the English color theme');
  assert.equal(await page.locator('#teacherPlatformsList .teacher-platform-card--biology').count(), 1, 'Biology platform must use the biology color theme');
  await page.locator('#teacherPlatformFilter').selectOption('الفيزياء');
  assert.equal(await page.locator('#teacherPlatformsList .teacher-platform-card').count(), 2, 'Physics filter must show both physics platforms');
  await page.locator('#teacherPlatformFilter').selectOption('كل المواد');
  await page.setViewportSize({width:390,height:844});
  const teacherMobile = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    cards: [...document.querySelectorAll('#teacherPlatformsList .teacher-platform-card')].map(el => {
      const r=el.getBoundingClientRect(); return {left:Math.round(r.left),right:Math.round(r.right)};
    })
  }));
  assert.ok(teacherMobile.document <= teacherMobile.viewport + 1, 'Teacher platforms must not overflow on mobile: ' + JSON.stringify(teacherMobile));
  assert.ok(teacherMobile.cards.every(card => card.left >= -1 && card.right <= teacherMobile.viewport + 1), 'Every teacher platform card must fit the mobile viewport');
  await page.setViewportSize({width:1365,height:900});
  await page.locator('#teacherPlatformName').fill('منصة اختبار المدرس');
  await page.locator('#teacherPlatformSubject').selectOption('الفيزياء');
  await page.locator('#teacherPlatformUrl').fill('https://example.com/physics');
  await page.locator('#teacherPlatformDescription').fill('رابط تجريبي للاختبار');
  await page.locator('#teacherPlatformSave').click();
  await page.locator('#teacherPlatformsList').getByText('منصة اختبار المدرس').waitFor({state:'visible'});
  assert.equal(await page.locator('#teacherPlatformsList a[href="https://example.com/physics"]').count(), 1);
  await page.locator('#teacherPlatformSearch').fill('غير موجود');
  assert.ok((await page.locator('#teacherPlatformsList').innerText()).includes('لا توجد منصات مطابقة'));
  await page.locator('#teacherPlatformSearch').fill('');
  await page.locator('#teacherPlatformsList .teacher-platform-card').filter({has: page.getByRole('heading', {name:'منصة اختبار المدرس', exact:true})}).locator('[data-platform-edit]').click();
  await page.locator('#teacherPlatformName').fill('منصة المدرس بعد التعديل');
  await page.locator('#teacherPlatformSave').click();
  await page.locator('#teacherPlatformsList').getByText('منصة المدرس بعد التعديل').waitFor({state:'visible'});
  await page.reload({waitUntil:'domcontentloaded'});
  await reenterAfterReload();
  await page.locator('[data-tab="teacherPlatforms"]').click();
  await page.locator('#teacherPlatformsList').getByText('منصة المدرس بعد التعديل').waitFor({state:'visible'});
  page.once('dialog', dialog => dialog.accept());
  await page.locator('#teacherPlatformsList .teacher-platform-card').filter({has: page.getByRole('heading', {name:'منصة المدرس بعد التعديل', exact:true})}).locator('[data-platform-delete]').click();
  assert.equal(await page.locator('#teacherPlatformsList .teacher-platform-card').count(), 9, 'Deleting a personal test link must preserve the nine default teacher platforms');

  // Return to the home tab before checking the overall mobile layout.
  await page.locator('[data-tab="home"]').click();
  await page.locator('#home').waitFor({ state: 'visible' });

  // Mobile layout must fit the viewport without page-level horizontal overflow.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#home').waitFor({ state: 'visible' });
  const mobile = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    nav: getComputedStyle(document.querySelector('.tabs')).overflowX,
    offenders: [...document.querySelectorAll('body *')].filter(el => {
      if (el.closest('[hidden]')) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > document.documentElement.clientWidth + 2 || r.left < -2);
    }).slice(0, 12).map(el => ({tag:el.tagName,id:el.id,className:typeof el.className==='string'?el.className:'',left:Math.round(el.getBoundingClientRect().left),right:Math.round(el.getBoundingClientRect().right),width:Math.round(el.getBoundingClientRect().width)}))
  }));
  assert.ok(mobile.document <= mobile.viewport + 1, `Mobile page overflow: ${JSON.stringify(mobile)}`);
  assert.ok(['auto', 'scroll'].includes(mobile.nav), `Mobile navigation should scroll horizontally: ${mobile.nav}`);

  // A narrow 320px viewport must also remain usable.
  await page.setViewportSize({ width: 320, height: 740 });
  const narrow = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  assert.ok(narrow.document <= narrow.viewport + 1, `Narrow mobile page overflow: ${JSON.stringify(narrow)}`);

  // Exercise the service worker in an isolated browser context with seeded cache entries.
  console.log('CHECKPOINT: starting isolated service-worker tests');
  const swContext = await browser.newContext({ serviceWorkers: 'allow' });
  const swPage = await swContext.newPage();
  try {
    await swPage.addInitScript(() => {
      if (!('serviceWorker' in navigator)) return;
      const seedCaches = Promise.all([
        caches.open('ahmed-study-platform-v31'),
        caches.open('unrelated-cache-preserve')
      ]);
      const nativeRegister = navigator.serviceWorker.register.bind(navigator.serviceWorker);
      Object.defineProperty(navigator.serviceWorker, 'register', {
        configurable: true,
        value: async (...args) => {
          await seedCaches;
          return nativeRegister(...args);
        }
      });
    });
    await swPage.goto('http://localhost:4173/', { waitUntil: 'load' });
    console.log('CHECKPOINT: isolated page loaded; waiting for service-worker activation');
    const lifecycle = await swPage.evaluate(async cacheName => {
      const withTimeout = (promise, label, milliseconds = 15000) => {
        let timer;
        return Promise.race([
          promise,
          new Promise((_, reject) => {
            timer = setTimeout(() => reject(new Error(`Timed out after ${milliseconds}ms: ${label}`)), milliseconds);
          })
        ]).finally(() => clearTimeout(timer));
      };
      const registration = await withTimeout(navigator.serviceWorker.ready, 'navigator.serviceWorker.ready');
      const activeWorker = registration.active;
      if (!activeWorker) throw new Error('Service worker registration has no active worker');
      if (activeWorker.state !== 'activated') {
        await withTimeout(new Promise((resolve, reject) => {
          const onStateChange = () => {
            if (activeWorker.state === 'activated') {
              activeWorker.removeEventListener('statechange', onStateChange);
              resolve();
            } else if (activeWorker.state === 'redundant') {
              activeWorker.removeEventListener('statechange', onStateChange);
              reject(new Error('Service worker became redundant before activation'));
            }
          };
          activeWorker.addEventListener('statechange', onStateChange);
          onStateChange();
        }), 'service worker activation');
      }
      const cacheKeys = await caches.keys();
      return {
        activeState: registration.active?.state,
        currentCachePresent: cacheKeys.includes(cacheName),
        oldAppCachePresent: cacheKeys.includes('ahmed-study-platform-v31'),
        unrelatedCachePresent: cacheKeys.includes('unrelated-cache-preserve')
      };
    }, currentCacheName);
    assert.equal(lifecycle.activeState, 'activated', 'Service worker must activate');
    assert.equal(lifecycle.currentCachePresent, true, 'Current app-shell cache must be created');
    assert.equal(lifecycle.oldAppCachePresent, false, 'Activation must delete the previous app cache v31');
    assert.equal(lifecycle.unrelatedCachePresent, true, 'Activation must preserve unrelated caches');
    console.log('CHECKPOINT: service worker activated and cache lifecycle assertions passed');

    await swPage.reload({ waitUntil: 'load' });
    await swPage.evaluate(async () => {
      if (navigator.serviceWorker.controller) return;
      await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Timed out after 15000ms waiting for service-worker controllerchange')), 15000);
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          clearTimeout(timer);
          resolve();
        }, { once: true });
      });
    });
    console.log('CHECKPOINT: page is controlled by the service worker');

    const apiCacheCheck = await swPage.evaluate(async cacheName => {
      const response = await fetch('/api/sw-cache-probe');
      const cache = await caches.open(cacheName);
      const cachedResponse = await cache.match(new Request(new URL('/api/sw-cache-probe', location.origin)));
      return { status: response.status, cached: Boolean(cachedResponse) };
    }, currentCacheName);
    assert.equal(apiCacheCheck.status, 404, 'Unconfigured API probe should reach the local server');
    assert.equal(apiCacheCheck.cached, false, 'API responses must never enter the app-shell cache');
    console.log('CHECKPOINT: API cache exclusion assertions passed');

    await swContext.setOffline(true);
    const offlineChecks = await swPage.evaluate(async () => {
      let staticAsset;
      try {
        const response = await fetch('/assets/css/app.css');
        staticAsset = { ok: response.ok, status: response.status };
      } catch (error) {
        staticAsset = { ok: false, error: error.message };
      }
      let apiRequest;
      try {
        const response = await fetch('/api/sw-cache-probe');
        apiRequest = { resolved: true, status: response.status };
      } catch {
        apiRequest = { resolved: false };
      }
      return { staticAsset, apiRequest };
    });
    assert.equal(offlineChecks.staticAsset.ok, true, 'A precached static asset must remain available offline');
    assert.equal(offlineChecks.apiRequest.resolved, false, 'API requests must not be served from the app-shell cache offline');
    console.log('CHECKPOINT: offline static-asset and API assertions passed');
    await swContext.setOffline(false);
  } finally {
    await swContext.close();
  }

  assert.deepEqual(pageErrors, [], `Uncaught browser errors: ${pageErrors.join('; ')}`);
  console.log('PASS: homepage, navigation, smart revision queue and scheduling, schedule creation, local notes, theme persistence, local data preservation, mistake review, AI fallback, backup validation, teacher directory and mobile overflow at 390px and 320px, service-worker cache cleanup, API cache exclusion, offline static assets, and browser console.');
} finally {
  await browser.close();
}
