# Beyond 100

A topic-first curriculum, diagnostic and mastery app for tracking progression from early foundations through Year 7.

## Live site

https://nirav2000.github.io/beyond100/

Version Lab:

https://nirav2000.github.io/beyond100/versions.html

## What is implemented

- **Read the Maths**: shared numbers → operation → answer routine, worked meanings, first-draft questions and parent review across Maths Thinking Lab.
- **[Counting Choices · Maths Thinking Lab](https://nirav2000.github.io/beyond100/counting-lab/)**: discover permutations, combinations, factorials and their word origins; fix positions, compare labels, predict and verify, practise transfer and review local evidence.
- **[Measurement Discovery Lab](https://nirav2000.github.io/beyond100/measurement-lab/)**: visual memory aids, 2D/3D and units, no-arithmetic contexts, interactive rectangles/cuboids/nets/layers, first-answer assessment, parent explanation review, 1/3/7/14/30-day recall and authenticated learner evidence. [Parent progress](https://nirav2000.github.io/beyond100/measurement-lab/?stage=parent).

- **[Question Mastery Lab](https://nirav2000.github.io/beyond100/question-mastery/)**: cold baseline, question-reading coach, mixed guided practice, error diagnosis, independent assessments, 1/3/7/14/30-day retrieval and parent evidence.

- **[Grammar Workshop](https://nirav2000.github.io/beyond100/?tense=1&grammar=explore)**: explore person, time, aspect and optional modality with coloured verb blocks and dynamic timelines; analyse sentences or construct them step by step. Practice records and review dates are kept on this device, with answer evidence forwarded to Beyond100's existing ledger.

- **[Time, Tense & Timeline](https://nirav2000.github.io/beyond100/?tense=1)**: six English lessons with a personal timeline, reusable tense/aspect charts, sentence construction, matching and day 1/3/7 retrieval. Answer evidence uses the existing Beyond100 ledger; detailed history, explanations and review schedule are saved on the device. Birth dates are not persisted.

- Mobile-friendly syllabus navigation for **Maths, English and Science**.
- A full **Place Value & Number Structure** showcase, organised vertically from Y1 to Y7.
- Quick cold-diagnostic questions at every stage.
- Deep mastery dimensions rather than a simple checklist.
- Common misconceptions designed to expose fragile understanding.
- A tagged question bank with hidden answers.
- Diagnostic error codes: Knowledge, Concept, Question interpretation, Procedure, Fluency, Reasoning and Attention.
- A **Topic Factory** that creates the standard JSON scaffold and a ready-to-use generation prompt for every unfinished topic.
- Contextual **notes and annotations** backed by the existing `kk-syllabus` Firebase/Firestore project.
- A **Version Lab** for browsing releases, comparing working historical snapshots and recording Keep / Revert / Rework / Unsure decisions per change area.
- Automatic GitHub Pages deployment on pushes to `main`, with JavaScript and release-identity validation before publishing.

## Version Lab and reversible development

Beyond 100 is intentionally experimental. A release may improve one part of the app while making another part worse, so the version system is designed for **selective rollback rather than whole-app rollback**.

Open **Versions** from the main app or visit `versions.html` directly.

The Version Lab provides:

- named human-readable releases;
- runnable historical previews reconstructed from the exact Git commit for that release;
- side-by-side version comparison;
- source links back to GitHub;
- independent decisions for each change area: **Keep / Revert / Rework / Unsure**;
- a note field for precise preferences;
- a generated **development brief** that can be pasted into ChatGPT; and
- JSON export of version decisions.

Git remains the complete technical history. Named releases are the smaller set of checkpoints that are useful to compare visually and behaviourally. Release branches such as `releases/v0.1.0`, `releases/v0.2.0` and `releases/v0.3.0` preserve explicit recovery points as development continues.

See `DEVELOPMENT_WORKFLOW.md` for the release, comparison and selective-rollback process.

## Notes and annotations

Beyond 100 includes a contextual review system designed for syllabus refinement.

### Add a note to an element

Tap **Annotate**, then tap a highlighted item such as:

- a Year-stage card;
- a mastery dimension;
- a misconception;
- a question;
- a section heading; or
- another main syllabus block.

The note stores a stable semantic anchor such as:

```text
stage:Y5
mastery:represent
question:pv14
misconception:3
```

This is deliberately not based on screen coordinates, so the reference remains useful when the page reflows or is viewed on another device.

### Add a note to exact text

Select text in the page and choose **+ Note on selection**. The note stores both the containing syllabus anchor and the selected quotation.

### Review queue

Notes can be marked **Include in ChatGPT review queue**. The Notes panel can then:

- filter open / review / archived notes;
- jump back to the referenced element;
- edit or archive a note;
- copy a structured review pack; and
- export notes as JSON.

### Firebase storage

The app reuses the same Firebase project already used by the other learning apps, but keeps Beyond 100 in its own learner namespace:

```text
project: kk-syllabus
path: families/{ownerUid}/learners/sai-beyond100/progress/
```

Each cloud note is stored as a separate document with `app: "beyond100"` and `kind: "note"`. Local storage is written first so a note is not lost when offline; Firestore is merged by note ID and `updatedAt` when sync is available.

The existing Firestore rules already restrict this path to the configured owner Firebase account. No password or service-account key is stored in the repository. The Firebase client configuration is public project-identification data; access control remains in Firebase Authentication and Firestore security rules.

If a Firebase session for the same project already exists on the same browser origin, Beyond 100 attempts to reuse it. Otherwise open **Notes → Firebase sync** and sign in once.

## Design principle

The app is **topic-first, not year-first**.

For example, selecting *Place Value & Number Structure* shows the full road:

`Y1 foundations → Y2 tens/ones → Y3 hundreds → Y4 thousands → Y5 one million → Y6 ten million → early KS3 generalisation`

This makes it possible to identify the highest level at which a learner is genuinely secure, while also seeing what comes next.

## Mastery standard

A topic is not considered mastered because a learner completed a worksheet immediately after teaching. The prototype checks multiple dimensions, including representation, reverse reasoning, explanation, comparison, manipulation, application, traps, transfer and delayed retention.

## Curriculum note

Primary progression is based on the England National Curriculum. Key Stage 3 statutory content spans Years 7–9 rather than prescribing each item to a particular year, so the app labels Y7 material as a practical early-KS3 progression rather than an official year-specific entitlement.

Official sources:

- Mathematics: https://www.gov.uk/government/publications/national-curriculum-in-england-mathematics-programmes-of-study
- English: https://www.gov.uk/government/publications/national-curriculum-in-england-english-programmes-of-study
- Science: https://www.gov.uk/government/publications/national-curriculum-in-england-science-programmes-of-study

## Expanding the syllabus

Detailed topics live in `data.js` under:

```js
window.BEYOND100_DATA.detailedTopics
```

Use the Topic Factory in the web app to select a subject/topic and copy:

1. the standard generation prompt; and
2. the JSON scaffold matching the Place Value structure.

See `TOPIC_AUTHORING.md` for the quality standard and repeatable expansion process.

## Mathematical Discovery Map

[Open the branch map](https://nirav2000.github.io/beyond100/discovery-map/) · [Skills and resource gaps](https://nirav2000.github.io/beyond100/discovery-map/?view=skills) · [Search Tang lesson references](https://nirav2000.github.io/beyond100/discovery-map/?view=tang).

The map links all existing canonical maths skills and original Thinking Lab techniques, the Measurement/Counting/Question Mastery labs, and 810 K–5 Tang lesson titles/IDs from the repository's Curriculum.html. The 70 Pre-K lessons remain accessible through the private Tang app, not individually indexed here. Specific links are starting points; title matches are candidates; unmapped is a mapping gap, not necessarily missing content. The local evidence view reads existing learner records without asserting mastery or syncing Tang progress. Private Tang files are not copied or made public. See discovery-map/README.md.

## Shared lab UI and mathematical diagrams (v0.20.0)

Standalone labs share `lab-ui.css` and a consistent breadcrumb, lab chooser, stage navigation and app release label. Thinking Lab link tiles use a responsive grid rather than inline buttons. Use semantic colours in dark working areas, readable labels and actual touch/keyboard interactions. Counting supports card selection, placement, locking and drag/drop, order merging, probability highlighting, repeated letters, shortest routes and Pascal coefficients. Measurement retains prediction/reveal and assessment separation. UI regression tests cover phone/tablet/desktop layout and interactions; existing learning records and authentication remain unchanged.

## Counting Choices label-invariant regression (v0.20.1)

The browser regression fixes the third card in the tens slot and verifies all six distinct arrangements across digits, letters, different digits, colours and back to digits. It checks each card appears exactly once, the same card remains fixed in the same position, the factor product is unchanged, and the complete identity-based arrangement set is preserved. The mathematical engine and discovery map data are unchanged.
