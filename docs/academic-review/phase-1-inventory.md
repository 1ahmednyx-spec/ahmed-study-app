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
