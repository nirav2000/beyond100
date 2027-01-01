window.BEYOND100_RELEASES = {
  currentVersion: '0.22.7',
  repository: 'nirav2000/beyond100',
  releases: [
    { version: '0.22.7', date: '2027-01-01', title: 'Arithmetic · best approach and compact phone fit', ref: 'main', status: 'current', summary: 'Adds question-specific recommended routes alongside the learner’s chosen strategy, with the reasoning for each recommendation and tighter short-phone practice spacing.', areas: [{id:'arithmetic-best-approach',title:'Best approach comparison',kind:'curriculum',summary:'Number-specific recommendations for all 19 skills.'},{id:'arithmetic-short-phone',title:'Short phone practice',kind:'ui',summary:'Compact layouts retain 44px touch controls.'}] },
    { version: '0.22.6', date: '2027-01-01', title: 'Arithmetic · best approach', ref: '2fedda199858b4e19e604e509b0a58f3c16ddfd4', status: 'archive', summary: 'After each answer, compare the selected strategy with a question-specific recommended route and see why it reduces mental effort. Recommendations cover all 19 skills.', areas: [{id:'arithmetic-best-approach',title:'Best approach comparison',kind:'curriculum',summary:'Number-specific strategy ranking, worked routes and reasons, including friendly multiples, place-value shortcuts and fraction cancellation.'}] },
    { version: '0.22.5', date: '2027-01-01', title: 'Arithmetic · built-in maths keypad', ref: '4ca0b1a87e3dd863e2c64e4a570643045e2a4905', status: 'archive', summary: 'Touch devices use an in-app keypad by default, with strategy selection and answer entry sharing the same area and no native keyboard interruption. Desktop typing and an optional system keyboard are preserved.', areas: [{id:'arithmetic-keypad',title:'Maths keypad',kind:'ui',summary:'Context-aware digits, decimal, fraction, mixed-number and percentage keys, with one-screen layout and persistent entry preference.'}] },
    { version: '0.22.4', date: '2027-01-01', title: 'Arithmetic · smallest landscape phones', ref: '9f77552497803562ce324e7a9d50a372f82f23fe', status: 'archive', summary: 'Tightens the smallest landscape breakpoint for lengthy fraction strategy labels while retaining 44px tap targets.', areas: [{id:'arithmetic-small-landscape',title:'Small landscape viewport',kind:'ui',summary:'Improves vertical fit for all skills on compact phones.'}] },
    { version: '0.22.3', date: '2027-01-01', title: 'Arithmetic · compact landscape layout', ref: '90e38a59134080d094d874e0e013e4767f3ffb14', status: 'archive', summary: 'Completes one-screen practice for short landscape phone viewports with a four-column strategy layout and compact spacing.', areas: [{id:'arithmetic-landscape',title:'Short landscape screens',kind:'ui',summary:'Preserves strategy tap targets and the answer and check controls in landscape.'}] },
    { version: '0.22.2', date: '2027-01-01', title: 'Arithmetic · one-screen practice', ref: '3dab743896522545a8c517ebe895fe2ccbb79082', status: 'archive', summary: 'Fits core practice controls in one viewport across phone and desktop sizes, using a two-column strategy grid, compact navigation and optional explanation and sync dialogs.', areas: [{id:'arithmetic-one-screen',title:'One-screen arithmetic practice',kind:'ui',summary:'Touch-sized controls, mobile keyboard entry layout and viewport coverage for all 19 skills.'}] },
    { version: '0.22.1', date: '2027-01-01', title: 'Arithmetic display and sync status polish', ref: '93e6206d8e97da9c0ceb6a1d93ad38331d8efd14', status: 'archive', summary: 'Improves dark lab header contrast, cache-busts the release label, makes the skill overview compact, pauses timing for sign-in and refreshes question counts after syncing.', areas: [{id:'arithmetic-polish',title:'Dark header and progress readability',kind:'ui',summary:'Consistent contrast, accurate release identification and compact all-skills overview.'}] },
    { version: '0.22.0', date: '2027-01-01', title: 'Arithmetic · strategy-first practice and synced progress', ref: '8f84722f41285ca9ca885cdedf9c090c6476b7e9', status: 'archive', summary: 'Restores the dark interactive strategy panel, continuous practice with rolling five-attempt progression, question-specific visual explanations, and authenticated cross-device arithmetic evidence.', areas: [{id:'arithmetic-strategy-first',title:'Choose a strategy before submitting',kind:'curriculum',summary:'Dynamic strategies and explanations, with memorised answers and supported attempts identified.'},{id:'arithmetic-sync',title:'Cross-device arithmetic progress',kind:'data',summary:'Append-only attempt IDs and bounded Firestore chunks under the shared Sai learner profile, local-first saving, accuracy and timing by strategy.'}] },
    { version: '0.21.0', date: '2027-01-01', title: 'Arithmetic strategies', ref: '7d917e62fd525cd97b691385048d44861a181c9a', status: 'archive', summary: 'Adaptive arithmetic with method reflection, recall and progress by skill.', areas: [{id:'arithmetic',title:'Arithmetic',kind:'curriculum',summary:'Whole numbers, fractions, decimals and percentage conversions.'}] },
    { version: '0.20.0', date: '2026-12-14', title: 'One navigation · visual mathematics', ref: 'bfa5cc92007af6a7b4d40ad73e0fc46847fe19ab', status: 'archive', summary: 'Consistent responsive breadcrumbs, lab navigation and release identity, with interactive colour-coded counting diagrams, clearer mathematical explanations and connected learning maps.', areas: [{id:'shared-navigation',title:'Consistent lab menus and breadcrumbs',kind:'ui',summary:'Responsive grid, consistent navigation, touch targets and direct parent links without overlapping inline buttons.'},{id:'visual-maths',title:'Interactive mathematical diagrams',kind:'curriculum',summary:'Touch-select and drag cards, fixed slots, role trees, merged pairs, probability, grid routes, repeated letters and Pascal triangle; readable measurement visuals.'},{id:'navigation-regression',title:'Cross-device UI checks',kind:'workflow',summary:'Regression checks for breadcrumb layout, card selection, visual models and responsive navigation.'}] },
    { version: '0.19.0', date: '2026-12-14', title: 'Mathematical Discovery Map', ref: 'c1ca4a6767c423ce6c6890481f95dd1eee749e0f', status: 'archive', summary: 'Branch-level mathematics exploration linked to the existing canonical syllabus, Maths Thinking Lab and 810 Tang Math lesson references, with a resource-gap audit.', areas: [{id:'discovery-branches',title:'Map of mathematical branches',kind:'curriculum',summary:'Purpose, introductory investigation, vocabulary, learning horizon and related branches.'},{id:'discovery-mapping',title:'Link existing lessons and canonical skills',kind:'data',summary:'All canonical skills, existing lab links and searchable Tang title/ID references with direct lesson/dependency/practice/assessment routes.'},{id:'discovery-audit',title:'Resource gaps versus learner evidence',kind:'assessment',summary:'Specific links, title candidates and unmapped skills; read-only local evidence and exportable gap audit.'}] },
    { version: '0.18.1', date: '2026-12-14', title: 'Read the Maths · Counting test precision', ref: '4df453c28f31fa6972867e2f8ca45c740cfb36e6', status: 'archive', summary: 'Retains the full meaning-first lesson and scopes the browser assertion to the captain model rather than the separate handshake model.', areas: [{id:'meaning-counting-regression',title:'Unambiguous browser check',kind:'workflow',summary:'Checks the captain example even when the handshake explanation is also present in the DOM.'}] },
    { version: '0.18.0', date: '2026-12-14', title: 'Read the Maths · Numbers, Operation, Answer', ref: '7fbc8a2647da44b89cf40bd6bfbce06cec7ef450', status: 'archive', summary: 'A meaning-first thinking habit across all twenty original techniques, counting, measurement and the factor explorer.', areas: [{id:'meaning-models',title:'Interpret each number, operation and answer',kind:'curriculum',summary:'Context-specific models, explicit choice branches, units, and factor meanings.'},{id:'meaning-evidence',title:'First thinking and parent assessment',kind:'assessment',summary:'Separate meaning drafts, model comparison, transfer prompts, printable practice and three parent ratings.'}] },
    { version: '0.17.0', date: '2026-12-14', title: 'Counting Choices · Maths Thinking Lab', ref: 'daeb57b3625f1e7bd93b12c5d63aa7efa117b284', status: 'archive', summary: 'Discover counting choices, permutations, combinations and factorials through predictions and fixed-position experiments.', areas: [{id:'counting-explore',title:'Choices rather than values',kind:'curriculum',summary:'Switch digits, letters and colours; fix any position, predict, build and verify arrangements.'},{id:'counting-vocabulary',title:'Origins and mathematical connections',kind:'curriculum',summary:'Word origins, order versus selection, handshakes, probability, algebra and advanced factorial uses.'},{id:'counting-checks',title:'Independent checks and parent review',kind:'assessment',summary:'First answers, support and role-scoped local explanation history.'}] },
    { version: '0.16.0', date: '2026-12-09', title: 'Measurement Discovery Lab', ref: '8c07219cb802a383064a75dbbe219e9ac8061411', status: 'archive', summary: 'Understand measurement vocabulary through visual models, predictions, independent questions and delayed recall.', areas: [{id:'measurement-memory',title:'Fence, tile, frame, wrap, fill',kind:'curriculum',summary:'Illustrated meanings, 2D vs real paper, units and no-arithmetic contexts.'},{id:'measurement-exploration',title:'Rectangle and cuboid discovery',kind:'ux',summary:'Predict and change dimensions, reveal measures, compare fixed area or perimeter, unfold nets and inspect layers.'},{id:'measurement-checks',title:'Recognition to novel application',kind:'assessment',summary:'Generated first-answer questions, explanation scaffolds, parent review and separate units marking.'},{id:'measurement-retention',title:'Independent spaced recall',kind:'data',summary:'Day 1/3/7/14/30 review, role-scoped history, authenticated Firestore sync and shared evidence bridge.'}] },
    { version: '0.15.0', date: '2026-12-07', title: 'Question Mastery Lab', ref: 'c60043fe5ac8b285bbb92675baa69c56c726e41b', status: 'archive', summary: 'Train question processing, distinguish first attempts from supported retries, and measure delayed independent application.', areas: [{id:'question-processing', title:'Action, target, condition, format',kind:'curriculum',summary:'Mixed generated questions and explicit question interpretation.'},{id:'question-diagnosis',title:'Cold baseline and guided error diagnosis',kind:'assessment',summary:'First answer, reread, knowledge probe, parent classification and independent assessment.'},{id:'question-retention',title:'Adaptive spaced reviews and evidence',kind:'data',summary:'Day 1/3/7/14/30 checks, local evidence and optional authenticated Firebase sync.'}] },
    {
      version: '0.14.0',
      date: '2026-11-25',
      title: 'Grammar Workshop · Explore, analyse and construct',
      ref: '42a08b373264a6e61cdde8b84a5f4884ed7535e2',
      status: 'archive',
      summary: 'Adds a person-aware grammar explorer inspired by the French grammar diagrams, sentence deconstruction, progressive sentence construction and delayed recall.',
      areas: [
        { id: 'grammar-explorer', title: 'Interactive grammar explorer', kind: 'ux', summary: 'Choose person, action, time, aspect and optional modality. Coloured verb blocks, diagrams and light/dark themes update together.' },
        { id: 'grammar-analyser', title: 'Analyse a sentence one feature at a time', kind: 'curriculum', summary: 'Identify time, aspect, person and verb roles, with advanced modality and went playing examples.' },
        { id: 'grammar-construction', title: 'Construct and transform sentences', kind: 'assessment', summary: 'Write the complete sentence, then change one feature at a time, followed by changed-verb transfer.' },
        { id: 'grammar-retrieval', title: 'Grammar evidence and spaced reviews', kind: 'data', summary: 'Records first answers and hints by grammatical feature; schedules day 1, 3 and 7 recall without immediate corrections.' }
      ]
    },
    {
      version: '0.13.1',
      date: '2026-11-25',
      title: 'Understand first · interactive tense comparisons',
      ref: 'fed084b1ed6edb44c1ee3f373049fe521882dc2b',
      status: 'archive',
      summary: 'Adds concise side-by-side comparisons of the same action, a movable viewpoint timeline and a verb form guide; introduces everyday meanings before grammar names.',
      areas: [
        { id: 'tense-compact-compare', title: 'Dynamic simple, continuous and perfect chart', kind: 'ux', summary: 'Switch the time and the verb while keeping the subject and context fixed.' },
        { id: 'tense-viewpoint', title: 'Interactive understanding of the difference', kind: 'curriculum', summary: 'Move a reference point before, during and after an event to see why was writing and had written express different meanings.' },
        { id: 'tense-plain-language', title: 'Meaning first, terminology later', kind: 'curriculum', summary: 'Uses short everyday explanations; technical grammar names can be revealed when useful.' },
        { id: 'tense-verb-forms', title: 'Verb forms and helping words', kind: 'curriculum', summary: 'Compares write, wrote, writing and written with an optional passive-voice explanation.' }
      ]
    },
    {
      version: '0.13.0',
      date: '2026-11-25',
      title: 'Time, Tense & Timeline · English learning lab',
      ref: 'd39801155a13d40c5218ba97590f80a22f6bd364',
      status: 'archive',
      summary: 'Introduces a personal timeline, reusable visual tense and aspect comparisons, fixed-subject verb practice, and delayed recall with learning evidence.',
      areas: [
        { id: 'tense-visuals', title: 'Personal timeline and colour-coded aspect diagrams', kind: 'ux', summary: 'Personal dates remain transient; past is grey, present green, future blue, continuous orange and perfect purple.' },
        { id: 'tense-curriculum', title: 'Six progressive English lessons', kind: 'curriculum', summary: 'Isolates the verb change with the same subject and object, includes the past state misconception, and teaches all twelve classroom forms.' },
        { id: 'tense-practice', title: 'Timeline sorting, sentence building and matching', kind: 'assessment', summary: 'Captures first answers, hints and explanations, and measures novel verb transfer separately.' },
        { id: 'tense-evidence', title: 'Day 1, 3 and 7 recall and parent evidence', kind: 'data', summary: 'Records English answer evidence in the existing learning ledger, with local review schedules and history; delayed checks defer feedback until completion.' }
      ]
    },
    {
      version: '0.12.7',
      date: '2026-11-17',
      title: 'Learning Evidence · Verified browser deployment',
      ref: 'd6a62d0d0aa959d3b3f423793e4ecb4cdbcb9990',
      status: 'archive',
      summary: 'Pins the Pages and Thinking Lab browser-test runners to a supported Ubuntu release so the shared evidence integration can pass full deployment smoke checks.',
      areas: [
        { id: 'supported-browser-runner', title: 'Restore Playwright browser validation', kind: 'workflow', summary: 'Runs Chromium smoke tests on Ubuntu 24.04 rather than Ubuntu 26.04, which is not supported by the pinned browser package.' }
      ]
    },
    {
      version: '0.12.6',
      date: '2026-11-17',
      title: 'Shared Learning Evidence · Independent mastery checks',
      ref: '1ddcdb9a7d70422d74428e5e6feed03c652c0fee',
      status: 'archive',
      summary: 'Adds the common four-measure learning record to Beyond100 while preserving existing diagnostic and Firebase evidence. Parent checks measure accuracy, independence, seven-day retention and transfer.',
      areas: [
        { id: 'shared-learning-evidence-v1', title: 'Cross-app learning evidence', kind: 'data', summary: 'Records accuracy, support level, delayed retention and novel transfer separately without regrading existing assessments.' },
        { id: 'evidence-followups', title: 'Day 1, day 7 and day 28 review checks', kind: 'assessment', summary: 'Schedules delayed checks from recorded teaching dates without counting reminders as successful recall.' },
        { id: 'evidence-parent-panel', title: 'Parent assessment panel', kind: 'ux', summary: 'Provides concise scores, due reviews, manual result entry, scoped local saving and JSON export in the Evidence Plan.' }
      ]
    },
    {
      version: '0.12.5',
      date: '2026-11-12',
      title: 'Maths Thinking Lab · Interaction regression reliability',
      ref: 'f8ec438e801ef1950b375f72d40c480dfc6e3f67',
      status: 'archive',
      summary: 'Retains the fully deployed and discoverable Thinking Lab and hardens the existing SVG drag regression check against a transient pointer-capture miss.',
      areas: [
        { id: 'lab-drag-smoke', title: 'Retry interrupted pointer gesture once', kind: 'workflow', summary: 'The interactive visual test repeats a drag once if Chromium misses a pointer capture and still fails if dragging does not work.' }
      ]
    },
    {
      version: '0.12.4',
      date: '2026-11-11',
      title: 'Maths Thinking Lab · Live integration and visible explanation stages',
      ref: '683ee70d41c1e56ea97e2b2edbb0091500b7d6a7',
      status: 'archive',
      summary: 'Loads Maths Thinking Lab on the real Beyond 100 homepage and provides a visible launcher, lesson map and shortcuts for explanation practice, glossary and parent review.',
      areas: [
        { id: 'lab-live-entrypoint', title: 'Fix missing homepage module', kind: 'repair', summary: 'Adds thinking-lab/main.mjs to the production index and binds a visible launcher to the full-screen Maths Thinking Lab dialog.' },
        { id: 'lab-visible-journey', title: 'Make explanation activities discoverable', kind: 'ux', summary: 'A learning journey panel locates the maths experiment, six question words, the explanation ladder and parent review before any model answers are revealed.' },
        { id: 'lab-real-page-smoke', title: 'Verify the real homepage', kind: 'workflow', summary: 'Deployment smoke tests ensure index.html loads and opens the Lab, with glossary, explanation, parent review, and close/reopen.' }
      ]
    },
    {
      version: '0.12.3',
      date: '2026-11-11',
      title: 'Maths Thinking Lab · Full-screen workspace',
      ref: '878ede51cda7ed9c19b2fc8b9a853b6aa89846ad',
      status: 'archive',
      summary: 'Opens Maths Thinking Lab in a dedicated full-screen modal without the surrounding syllabus. Adds a persistent Close control, responsive sizing for iPad, phone and desktop, and preserves the current activity and parent/learner mode when reopened.',
      areas: [
        { id: 'thinking-fullscreen', title: 'Dedicated full-screen Lab', kind: 'ux', summary: 'Moves the entire interactive Thinking Lab out of the crowded syllabus panel and into a full-viewport native dialog with a fixed header and independent scroll region.' },
        { id: 'thinking-return', title: 'Close, return and resume', kind: 'workflow', summary: 'Close or Escape returns to Beyond 100, restores keyboard focus and keeps the current exercise, input values, selected topic and mode alive for reopening.' },
        { id: 'thinking-modal-tests', title: 'Responsive dialog regression', kind: 'workflow', summary: 'Extends phone and desktop browser smoke tests for deep linking, full-screen dimensions, absence of horizontal overflow, close/reopen state retention and Escape.' }
      ]
    },
    {
      version: '0.12.2',
      date: '2026-11-11',
      title: 'Explain Your Thinking · Maths Thinking Lab',
      ref: '1dff04aab7cb1590ba9f090761978547ec2f15a2',
      status: 'archive',
      summary: 'Adds child-led mathematical explanations to all 20 Thinking Lab techniques: describe what changed, explain why, show evidence, compare everyday and mathematical models, improve wording and transfer the principle to new numbers.',
      areas: [
        { id: 'thinking-command-words', title: 'Question-word definitions', kind: 'curriculum', summary: 'Distinguishes describe, explain, why, how, justify and prove using clear primary-school language and mathematical examples.' },
        { id: 'thinking-explain-ladder', title: 'First explanation, model comparison and revision', kind: 'learning', summary: 'Captures a learner-first answer before showing everyday and precise mathematical explanations, with vocabulary and a revised response.' },
        { id: 'thinking-compensation-transfer', title: 'Compensation in both directions', kind: 'learning', summary: 'Builds on the child-led 729 + 21 experiment and checks equivalent friendly-number transfers with new addends and both directions.' },
        { id: 'thinking-parent-review', title: 'Separate reasoning assessment', kind: 'assessment', summary: 'Parent Academy compares first and revised answers and separately assesses description, why, evidence and mathematical vocabulary, without treating correct arithmetic as proof of sound reasoning.' },
        { id: 'thinking-offline-records', title: 'Role-scoped explanation records', kind: 'data', summary: 'Retains independent first drafts, model/help exposure, revisions, new-example calculations and parent ratings in on-device history, separate from the existing learning-evidence hook.' },
        { id: 'topic-context-visibility', title: 'Only the active topic remains visible', kind: 'platform', summary: 'Respects the hidden attribute on topic context panels so switching from Place Value to Roman Numerals does not leave previous lesson content on screen.' },
        { id: 'responsive-syllabus-smoke', title: 'Responsive syllabus navigation regression', kind: 'workflow', summary: 'The Pages smoke test opens the mobile syllabus menu only when visible; on desktop it checks the always-visible sidebar directly.' },
        { id: 'thinking-print-tests', title: 'Printable explanations and regression tests', kind: 'workflow', summary: 'Adds separate what/why/evidence lines on practice sheets and runs unit plus mobile/desktop browser explanation-flow tests in CI.' }
      ]
    },
    {
      version: '0.11.5',
      date: '2026-10-04',
      title: 'Shared PWA Platform Adoption',
      ref: '98947643456c0205fa55d321f7577610d303389b',
      status: 'archive',
      summary: 'Adopts the shared Apps PWA capability with a manifest, install icon, shared service-worker wrapper and release-gate protection.',
      areas: [
        { id: 'shared-pwa', title: 'Shared PWA capability', kind: 'platform', summary: 'Adds installable standalone app support through the central Apps PWA module while keeping Beyond 100 app logic separate.' },
        { id: 'pwa-release-gate', title: 'PWA release protection', kind: 'workflow', summary: 'Validates the manifest, icon, local worker wrapper and shared PWA bootstrap on every relevant push.' }
      ]
    },
    {
      version: '0.11.4',
      date: '2026-10-02',
      title: 'Runtime Repair Complete',
      ref: 'main',
      status: 'archive',
      summary: 'Completes the runtime repair by removing the remaining malformed literal newline in the Maths topic list.',
      areas: [
        { id: 'data-parse-repair', title: 'Maths data parse repair', kind: 'platform', summary: 'Removes the remaining malformed literal newline from data.js so the dynamic app can initialise.' }
      ]
    },
    {
      version: '0.11.3',
      date: '2026-10-02',
      title: 'Multi-topic Runtime Repair',
      ref: 'main',
      status: 'archive',
      summary: 'Repairs the app.js parse failure introduced during the multi-topic migration so dynamic navigation, topic content and progression render again.',
      areas: [
        { id: 'runtime-repair', title: 'Runtime parse repair', kind: 'platform', summary: 'Removes accidental literal newline escape text from executable app.js declarations.' },
        { id: 'topic-ui-restored', title: 'Dynamic topic UI restored', kind: 'platform', summary: 'Restores subject tabs, topic list, Why this matters content, progression cards and topic switching.' }
      ]
    },
    {
      version: '0.11.2',
      date: '2026-10-02',
      title: 'Roman Numerals Mental Model',
      ref: 'main',
      status: 'archive',
      summary: 'Strengthens Roman-numeral teaching around the key misconception that Roman notation is a conventional writing system, not a free-form arithmetic expression.',
      areas: [
        { id: 'roman-writing-system', title: 'Writing-system mental model', kind: 'curriculum', summary: 'Teaches number/numeral/digit and the idea of a different conventional notation before detailed Roman construction rules.' },
        { id: 'roman-place-table', title: 'Place-value construction bridge', kind: 'learning', summary: 'Adds a visible thousands/hundreds/tens/ones table to construct standard Roman chunks while explicitly noting that Roman notation itself is not positional.' },
        { id: 'roman-ixx-rescue', title: 'IXX misconception rescue', kind: 'diagnostic', summary: 'If a learner defends IXX=19 arithmetically, teaching returns to the writing-system model and place table, then retests with 49 and 99.' },
        { id: 'roman-regression', title: 'Roman teaching safeguards', kind: 'platform', summary: 'CI now protects the writing-system sequence, place-table model and XIX example alongside existing Place Value regression checks.' }
      ]
    },
    {
      version: '0.11.1',
      date: '2026-10-02',
      title: 'Multi-topic Engine + Roman Numerals',
      ref: 'main',
      status: 'archive',
      summary: 'Preserves Place Value as the reference implementation while making the learning engine topic-aware and adding Roman Numerals as the first full second topic.',
      areas: [
        { id: 'topic-state', title: 'Reusable active-topic engine', kind: 'platform', summary: 'Main UI, Focus Mode and learning evidence resolve the selected detailed topic instead of assuming Place Value.' },
        { id: 'place-value-protection', title: 'Place Value regression protection', kind: 'learning', summary: 'CI explicitly protects the seven-stage progression, 20-question bank, mastery depth and key conceptual diagnostics.' },
        { id: 'roman-numerals', title: 'Roman Numerals', kind: 'curriculum', summary: 'Adds staged teaching, fixed construction rules, place-by-place conversion, invalid-form traps, XIX/IXX misconception diagnosis, history, edge cases and 1729-style exploration.' },
        { id: 'roman-evidence', title: 'Roman diagnostic evidence', kind: 'learning', summary: 'Adds a Roman-specific diagnostic ladder and language probes while retaining the existing Place Value evidence ladder.' }
      ]
    },
    {
      version: '0.11.0',
      date: '2026-10-02',
      title: 'Maths Catalogue Foundation',
      ref: 'main',
      status: 'archive',
      summary: 'Introduces the audited machine-readable Maths curriculum model with stable skill IDs, statutory and selective-school layers, six attainment bands, and 1729-inspired mathematical-thinking evidence.',
      areas: [
        { id: 'canonical-maths-catalogue', title: 'Canonical Maths catalogue', kind: 'curriculum', summary: 'Adds domain/topic/subtopic/atomic-skill hierarchy with stable IDs while preserving the existing flat catalogue for compatibility.' },
        { id: 'mastery-bands', title: 'Six attainment bands', kind: 'learning', summary: 'Defines Not assessed, Emerging, Developing, Secure, Mastered and Mathematician · 1729, with thinking kept available throughout learning rather than gated until mastery.' },
        { id: 'coverage-audits', title: 'Statutory and selective audits', kind: 'curriculum', summary: 'Maps Y1-Y6 and KS3 statutory requirements and separately records 11+/12+ selective-school transfer skills and catalogue gaps.' },
        { id: 'catalogue-validation', title: 'Catalogue CI validation', kind: 'platform', summary: 'Validates stable IDs, hierarchy, layers, thinking tags, Roman-numeral coverage and audited gap skills before Pages deployment.' }
      ]
    },
    {
      version: '0.10.4',
      date: '2026-09-24',
      title: 'Firebase Usage Count Accuracy',
      ref: 'main',
      status: 'archive',
      summary: 'Counts Beyond 100 note-query document reads by the number of documents returned rather than treating each collection query as a single read.',
      areas: [
        { id: 'notes-query-counts', title: 'Accurate note-query read counts', kind: 'data', summary: 'Firebase usage attribution now records the logical document-read count for note queries, including the minimum read for an empty query.' }
      ]
    },
    {
      version: '0.10.3',
      date: '2026-09-24',
      title: 'Monitoring & Identity Integration',
      ref: 'main',
      status: 'archive',
      summary: 'Adds the shared Apps identity bridge and completes browser-side Firebase usage attribution for learner profiles, migrations, private learner context and review configuration.',
      areas: [
        { id: 'shared-identity', title: 'Shared Apps identity bridge', kind: 'platform', summary: 'Publishes the active Firebase identity to the independent Apps identity layer while keeping Beyond 100 authorization in its existing Firebase project.' },
        { id: 'usage-coverage', title: 'Complete reviewed Firebase usage coverage', kind: 'data', summary: 'Adds usage attribution for learner-catalogue reads, legacy migration reads/writes, private learner-context reads/writes and review-config writes.' }
      ]
    },
    {
      version: '0.10.2',
      date: '2026-09-22',
      title: 'Controller Sync Hotfix',
      ref: 'main',
      status: 'archive',
      summary: 'Completes the persistent parent-controller sync repair and makes the child compact status derive from the active question state rather than timer-render timing.',
      areas: [
        { id: 'question-progress-state', title: 'Reliable question progress status', kind: 'repair', summary: 'Question in progress is now driven by the current task state, avoiding a first-paint Ready state before the automatic timer starts.' },
        { id: 'controller-sync-recovery', title: 'Persistent controller recovery', kind: 'repair', summary: 'Keeps live state and command listeners attached to the persistent QR controller after transient fallback.' }
      ]
    },
    {
      version: '0.10.1',
      date: '2026-09-22',
      title: 'Reliable Parent Controller Sync',
      ref: 'main',
      status: 'archive',
      summary: 'Fixes stale persistent-controller state and mixed waiting/live panels, makes Check again actively request fresh state, keeps the iPad publishing to the persistent QR controller, and renames the child status from Thinking to Question in progress.',
      areas: [
        { id: 'controller-state-sync', title: 'Persistent controller state recovery', kind: 'repair', summary: 'Every Focus publish re-discovers the persistent capability if needed and writes the current state to it instead of silently drifting to the legacy controller document.' },
        { id: 'controller-heartbeat', title: 'Live Focus heartbeat', kind: 'repair', summary: 'Active Focus sessions republish their state every five seconds so a suspended or late-opening phone catches up automatically.' },
        { id: 'command-listener-recovery', title: 'Command listener recovery', kind: 'repair', summary: 'If the child temporarily fell back to the legacy listener, it switches back to the persistent capability listener so phone commands work again.' },
        { id: 'refresh-state', title: 'Check again requests state', kind: 'ux', summary: 'The phone Check again action now requests a fresh snapshot from the iPad instead of only resubscribing to stale state.' },
        { id: 'exclusive-parent-views', title: 'Exclusive parent controller views', kind: 'repair', summary: 'Waiting, revoked, login and live-controller panels are now guaranteed to remain mutually exclusive.' },
        { id: 'status-wording', title: 'Question in progress wording', kind: 'ux', summary: 'The child-facing compact dock now says Question in progress rather than implying that the app knows the child is thinking.' }
      ]
    },
    {
      version: '0.10.0',
      date: '2026-09-21',
      title: 'Focus Completion & Learning Dashboard',
      ref: 'main',
      status: 'archive',
      summary: 'Makes Focus completion child-first, hides live timing from the child, expands parent observations, improves remote-controller status feedback, adds a visual learning dashboard, opens Notes activity by default and introduces browser UI regression checks.',
      areas: [
        { id: 'done-flow', title: 'Done-first diagnostic flow', kind: 'ux', summary: 'Adds a child-facing Done control and matching parent control. Done stops the timer, then reveals child confidence; the next task advances once parent evidence and confidence are both captured.' },
        { id: 'hidden-timer', title: 'Timer hidden from child', kind: 'ux', summary: 'The compact Focus dock now shows a thinking spinner/status rather than a running seconds counter; exact timing remains in parent controls and evidence.' },
        { id: 'equal-confidence', title: 'Neutral confidence choices', kind: 'repair', summary: 'Got it, Makes sense, Half sure and Don’t understand now have equal neutral styling until the child makes a selection.' },
        { id: 'parent-observations', title: 'Additional parent observations', kind: 'data', summary: 'Adds optional self-corrected, guessed, explained clearly, needed re-reading and attention-drift tags to question evidence.' },
        { id: 'focus-layout', title: 'Readable non-overlapping parent panel', kind: 'repair', summary: 'Larger control text and a responsive split layout keep the expanded parent panel from covering the child task on wide/iPad-sized screens.' },
        { id: 'controller-state', title: 'Controller connection feedback', kind: 'repair', summary: 'QR pairing and the phone controller now show explicit connecting, signed-in/paired, connected, waiting and error states with Sai identified.' },
        { id: 'learning-dashboard', title: 'Learning statistics dashboard', kind: 'feature', summary: 'Adds visual KPI cards and charts for response quality, speed, prompting, confidence, breakdown causes, activity, learning-cycle evidence and skill patterns.' },
        { id: 'notes-summary-open', title: 'Notes activity expanded by default', kind: 'ux', summary: 'Notes activity summary now opens expanded whenever Notes is opened.' },
        { id: 'ui-regression', title: 'Automated browser UI checks', kind: 'workflow', summary: 'GitHub Pages deployment now runs Playwright smoke tests for Focus completion, confidence defaults, parent-panel overlap, Notes defaults, dashboard availability and non-blank controller pairing states.' }
      ]
    },
    {
      version: '0.9.1',
      date: '2026-09-21',
      title: 'Persistent QR Parent Controller',
      ref: 'main',
      status: 'archive',
      summary: 'Adds a persistent learner-level parent-controller key with locally generated QR pairing, no repeat login on paired devices, manual revocation, connection presence and a GitHub-only security trade-off log.',
      areas: [
        { id: 'persistent-controller', title: 'Persistent learner-level controller', kind: 'feature', summary: 'The controller key is linked to Sai’s Beyond 100 profile and remains usable across future Focus sessions until manually disconnected.' },
        { id: 'qr-pairing', title: 'Local QR pairing', kind: 'feature', summary: 'Shows a locally generated QR code alongside Share, Copy Link and Open controls without sending the bearer link to a third-party QR service.' },
        { id: 'no-repeat-login', title: 'No repeat login on paired device', kind: 'ux', summary: 'Opening the unique capability link can attach the phone controller without another Firebase sign-in once the capability rules are deployed.' },
        { id: 'manual-revocation', title: 'Manual controller revocation', kind: 'security', summary: 'Disconnect controller invalidates all copies of the old QR/link; there is deliberately no automatic expiry.' },
        { id: 'security-log', title: 'GitHub-only security issues log', kind: 'documentation', summary: 'Known bearer-link risks and deferred hardening options are tracked in .github/SECURITY_ISSUES.md and excluded from the published Pages artifact.' }
      ]
    },
    {
      version: '0.9.0',
      date: '2026-09-21',
      title: 'One-Task Focus & Remote Parent Control',
      ref: 'main',
      status: 'archive',
      summary: 'Reframes Focus around one child-facing task at a time, question-level evidence, compact parent controls, child confidence, phase completion history, in-app documentation, and an authenticated phone-based parent controller.',
      areas: [
        { id: 'one-task-focus', title: 'One-task child view', kind: 'feature', summary: 'Focus no longer exposes the full year card or a worksheet of questions; diagnostics and learning tasks are presented one at a time.' },
        { id: 'question-level-evidence', title: 'Question-by-question recording', kind: 'data', summary: 'Each diagnostic response records timing, response quality, prompt level and likely breakdown cause separately.' },
        { id: 'prompt-ladder', title: 'Prompt ladder', kind: 'diagnostic', summary: 'Parent controls distinguish independent reading, read-aloud support, wording clarification, hints and explanation.' },
        { id: 'child-confidence', title: 'Child confidence faces', kind: 'feature', summary: 'Adds Got it, Makes sense, Half sure and Don’t understand as a separate self-report from demonstrated performance.' },
        { id: 'phase-history', title: 'Phase journey and completion', kind: 'ux', summary: 'Phase tiles show sequence, current state, completed ticks and completion metadata instead of acting only as coloured selectors.' },
        { id: 'remote-parent', title: 'Remote parent controller', kind: 'feature', summary: 'A parent can keep the iPad child-facing and control response recording from another authenticated device such as an iPhone.' },
        { id: 'app-guide', title: 'In-app product guide', kind: 'documentation', summary: 'Documents the purpose of Beyond 100, Focus mode, natural Focus workflow, diagnostics, controls, confidence faces, learning phases and app sections.' }
      ]
    },
    {
      version: '0.8.3',
      date: '2026-09-21',
      title: 'Focus Flow & Touch-Safe Notes',
      ref: 'main',
      status: 'archive',
      summary: 'Makes Focus phases an explicit guided progression, clarifies the transition into later retrieval, and fixes iPad Notes minimisation by separating drag gestures from header controls.',
      areas: [
        { id: 'phase-flow', title: 'Guided phase progression', kind: 'ux', summary: 'Adds previous/next phase controls alongside the coloured phase bank so the learning cycle can be followed deliberately rather than only labelled.' },
        { id: 'retrieve-later', title: 'Explicit retrieval transition', kind: 'learning', summary: 'After Practise, the next-stage control says Retrieve later and reminds the parent that retrieval should normally happen after a gap and without prompting.' },
        { id: 'touch-minimise', title: 'Reliable iPad Notes minimise', kind: 'repair', summary: 'Moves drag handling onto the title area only, gives header controls normal touch behaviour, and isolates the minimise button from pointer capture.' }
      ]
    },
    {
      version: '0.8.2',
      date: '2026-09-20',
      title: 'Vivid Focus & Notes Defaults',
      ref: 'main',
      status: 'archive',
      summary: 'Makes Focus phases distinctive and explanatory, hardens Notes minimisation, opens Notes history by default, collapses the technical review feed, and enlarges Notes activity visuals.',
      areas: [
        { id: 'phase-themes', title: 'Memorable phase themes', kind: 'ux', summary: 'Each Focus phase now has its own visual identity with themed colour, gradient/glow, a persistent phase description and immediate selection feedback.' },
        { id: 'compact-notes', title: 'Reliable compact Notes bar', kind: 'repair', summary: 'Minimised Notes is forced into a compact non-modal bar and hides Firebase/sync controls so minimisation cannot be mistaken for a sync-state change.' },
        { id: 'notes-defaults', title: 'Better Notes defaults', kind: 'ux', summary: 'Notes history is expanded by default while the technical Review feed is collapsed.' },
        { id: 'activity-scale', title: 'Larger Notes activity visuals', kind: 'ux', summary: 'Increases the size and legibility of Notes-at-a-glance text, icons, totals, recent activity and category bars.' }
      ]
    },
    {
      version: '0.8.1',
      date: '2026-09-20',
      title: 'Notes Insight & Focus Phase Polish',
      ref: 'main',
      status: 'archive',
      summary: 'Makes the minimised Notes window annotatable and directly restorable, turns Notes activity into a graphical all-time dashboard, and replaces the Focus phase dropdown with an icon-tile phase bank.',
      areas: [
        { id: 'annotate-minimised-notes', title: 'Annotate the minimised Notes window', kind: 'repair', summary: 'Narrows the self-annotation safeguard so the compact Notes window is a valid annotation target while the full editor remains protected.' },
        { id: 'restore-notes-body', title: 'Tap mini Notes to restore', kind: 'ux', summary: 'Clicking or tapping the non-control area of the minimised Notes header restores the full Notes window.' },
        { id: 'notes-dashboard', title: 'Graphical Notes activity dashboard', kind: 'ux', summary: 'Adds all-time workflow tiles, recent activity, implemented share and category bars; archived notes remain represented even when older than 30 days.' },
        { id: 'phase-tiles', title: 'Icon learning-phase bank', kind: 'ux', summary: 'Replaces the Focus phase combo box with seven rounded icon tiles, hover descriptions and a coloured active state.' }
      ]
    },
    {
      version: '0.8.0',
      date: '2026-09-20',
      title: 'Guided Focus Workspace',
      ref: 'main',
      status: 'archive',
      summary: 'Rebuilds Focus as a parent-guided learning workspace: preserve meaningful context, hide peripheral chrome, expose response timing and diagnostic controls, record evidence, suggest the next learning action, and make Notes minimise into a true floating non-modal state.',
      areas: [
        { id: 'focus-workspace', title: 'Context-preserving Focus', kind: 'feature', summary: 'Focus is now entered at a meaningful learning block or active section rather than stepping through arbitrary DOM cards.' },
        { id: 'parent-controls', title: 'Parent control drawer', kind: 'feature', summary: 'Adds timer, response quality, K/C/Q/P/F/R/A cause classification, contextual notes, session stats and a suggested next learning action.' },
        { id: 'cycle-aware', title: 'Learning-cycle phase', kind: 'feature', summary: 'Focused observations can be recorded against Diagnose, Teach, Demonstrate, Practise, Retrieve, Retrieve again or Apply and feed the existing evidence model.' },
        { id: 'focus-here', title: 'Focus here actions', kind: 'ux', summary: 'Relevant learning blocks expose a Focus here action so the parent chooses the pedagogical scope instead of the app hiding cards arbitrarily.' },
        { id: 'notes-minimise', title: 'True Notes minimisation', kind: 'repair', summary: 'Minimising Notes now reopens it non-modally as a compact floating header so the underlying page remains visible and usable while a draft is preserved.' },
        { id: 'notes-summary', title: 'Clearer Notes activity summary', kind: 'ux', summary: 'Renames Review summary to Notes activity summary, explains that it is note-workflow administration rather than learner performance, and keeps it collapsed by default.' }
      ]
    },
    {
      version: '0.7.6',
      date: '2026-09-20',
      title: 'Implemented Status Sync',
      ref: 'main',
      status: 'archive',
      summary: 'Ensures implemented notes are normalised to archived status whenever local and Firebase note data merge, including on a new device.',
      areas: [
        { id: 'implemented-sync', title: 'Implemented status survives cloud merge', kind: 'repair', summary: 'Any legacy actioned note is converted to Status: implemented and archived whenever notes are saved after Firebase reconciliation.' }
      ]
    },
    {
      version: '0.7.5',
      date: '2026-09-20',
      title: 'Notes Status & Chrome Cleanup',
      ref: 'main',
      status: 'archive',
      summary: 'Clarifies implemented-note status, automatically archives completed review notes, strengthens Firebase/sync controls, clarifies Notes minimise behaviour and removes the duplicate Version Lab control.',
      areas: [
        { id: 'implemented-status', title: 'Implemented status and auto-archive', kind: 'workflow', summary: 'Review decisions previously marked actioned now display as Status: implemented and move automatically into Archived.' },
        { id: 'cloud-icons', title: 'Stronger Firebase and sync icons', kind: 'ux', summary: 'Makes the Firebase flame and sync controls larger, heavier and easier to recognise at a glance.' },
        { id: 'minimise-clarity', title: 'Clear Notes minimise control', kind: 'ux', summary: 'Replaces the ambiguous boxed hyphen with explicit minimise/restore iconography and tooltips.' },
        { id: 'version-lab-duplicate', title: 'Single Version Lab entry', kind: 'repair', summary: 'Removes the older duplicate top-bar Version Lab icon and keeps the version-labelled control.' }
      ]
    },
    {
      version: '0.7.4',
      date: '2026-09-18',
      title: 'Notes & Firebase UI Polish',
      ref: 'main',
      status: 'archive',
      summary: 'Simplifies Notes into a product-style review and Firebase workflow with icon-led account/sync states, clearer review links, compact actions, password visibility controls and a distinct logout-all-devices danger action.',
      areas: [
        { id: 'firebase-icons', title: 'Firebase and sync state icons', kind: 'ux', summary: 'Replaces verbose header status pills with a Firebase flame and separate sync control, including signed-out, syncing, synced and error states.' },
        { id: 'account-card', title: 'Cleaner Firebase account card', kind: 'ux', summary: 'Groups account identity, one-tap sync and disconnect controls together and shows last sync feedback without duplicating lower-page buttons.' },
        { id: 'password-eye', title: 'Password eye control', kind: 'ux', summary: 'Moves password reveal into an eye icon inside the password field.' },
        { id: 'review-links', title: 'Simplified review links', kind: 'workflow', summary: 'Renames technical bridge fields and actions, adds copy/open icons and reduces the workflow to create/refresh the review link and check reviewed notes.' },
        { id: 'danger-zone', title: 'Logout-all danger action', kind: 'security', summary: 'Moves app-level logout from all devices into a separate full-width danger action at the bottom of the Firebase account section.' },
        { id: 'feedback', title: 'Compact interaction feedback', kind: 'ux', summary: 'Adds disabled states, copy/sync toasts, sync animation and success feedback for touch-first use.' }
      ]
    },
    {
      version: '0.7.3',
      date: '2026-09-18',
      title: 'Semantic Version Guard',
      ref: 'main',
      status: 'archive',
      summary: 'Enforces a semantic-version increase on every push to main so every deployed change has a distinct app version.',
      areas: [
        { id: 'semver-per-push', title: 'Version bump required on every push', kind: 'workflow', summary: 'GitHub Actions now compares the pushed currentVersion with the version at the pre-push main revision and fails deployment unless the new version is valid SemVer and greater.' },
        { id: 'release-discipline', title: 'Patch by default', kind: 'workflow', summary: 'Routine fixes and small changes increment PATCH; backward-compatible feature releases increment MINOR; breaking releases increment MAJOR.' }
      ]
    },
    {
      version: '0.7.2',
      date: '2026-09-18',
      title: 'Focus & Review Reliability',
      ref: 'main',
      status: 'archive',
      summary: 'Makes the review feed account-level rather than browser-specific, preserves a quick Firebase sync indicator, adds a low-distraction focus view, collapsible topic navigation, flippable mastery cards and annotations on the brand/topics area.',
      areas: [
        { id: 'canonical-review-feed', title: 'One permanent review feed', kind: 'repair', summary: 'All devices now publish review notes to the same permanent Firestore capability document used by the GitHub bridge.' },
        { id: 'firebase-sync-indicator', title: 'Firebase sync indicator retained', kind: 'ux', summary: 'The Notes UI keeps its quick signed-in/synced visual status while the separate review-feed state is shown independently.' },
        { id: 'focus-view', title: 'Progressive focus view', kind: 'feature', summary: 'Adds a Focus control that presents one learning block at a time with previous/next navigation and temporarily collapses the topic sidebar.' },
        { id: 'collapsible-topics', title: 'Collapsible topic sidebar', kind: 'feature', summary: 'Desktop topic navigation can be collapsed manually and auto-collapses on narrower desktop layouts or in Focus mode.' },
        { id: 'flippable-mastery', title: 'Flippable mastery cards', kind: 'feature', summary: 'Mastery cards hide their examples until revealed by double-click, keyboard Enter or the explicit reveal button.' },
        { id: 'broader-annotations', title: 'Brand and topics annotations', kind: 'repair', summary: 'Annotation discovery now includes the Beyond 100 brand, Topics sidebar, subject tabs and individual topic controls.' }
      ]
    },
    {
      version: '0.7.1',
      date: '2026-09-17',
      title: 'Learner Identity & Private Context',
      ref: 'main',
      status: 'archive',
      summary: 'Separates Beyond 100 as the app from Sai as the learner, resolves Sai’s existing learner profile in the shared Firebase project, migrates legacy Beyond 100 records, and adds a Firebase-only area for personal school context.',
      areas: [
        { id: 'identity-separation', title: 'App and learner identity separated', kind: 'architecture', summary: 'Beyond 100 remains the application name while learner data is routed to Sai’s existing Firebase learner profile rather than treating sai-beyond100 as a username.' },
        { id: 'learner-resolution', title: 'Existing learner profile resolution', kind: 'data', summary: 'After parent authentication the app resolves Sai from the shared learner catalogue and routes subsequent notes, evidence and sessions to that learner record.' },
        { id: 'legacy-migration', title: 'Legacy Beyond 100 migration', kind: 'data', summary: 'Existing Beyond 100 progress documents under the earlier app-specific learner path are copied into the resolved learner profile without deleting the originals.' },
        { id: 'private-context', title: 'Firebase-only learner context', kind: 'privacy', summary: 'Adds an authenticated private context panel for school/source material, school observations, assessment context, parent observations, priorities and meeting aims without publishing that content in GitHub or the review feed.' }
      ]
    },
    {
      version: '0.7.0',
      date: '2026-09-17',
      title: 'Learning Evidence & Retention',
      ref: '5d40fdcdc3ae281010ec08dbcde5f1f325f90e52',
      status: 'archive',
      summary: 'Turns diagnostic observations into longitudinal evidence: find the first fragile layer, separate knowledge from understanding and recall, require spaced retrieval and transfer before advancing, and build a half-term evidence brief.',
      areas: [
        { id: 'evidence-cycle', title: 'Evidence-gated learning cycle', kind: 'feature', summary: 'Tracks diagnose → teach → demonstrate understanding → practise → retrieve → retrieve again → apply in a new context → advance, with longer retention checks after advancement.' },
        { id: 'response-quality', title: 'Response quality and timing', kind: 'data', summary: 'Records correct + fast, correct + hesitant, understands after prompt, and incorrect / no concept alongside optional response time and K/C/Q/P/F/R/A error causes.' },
        { id: 'first-breakdown', title: 'First breakdown diagnostic', kind: 'feature', summary: 'Adds an A–H Place Value ladder from tens and ones through reasoning so the first layer where fluency or explanation becomes fragile can be identified.' },
        { id: 'five-dimensions', title: 'Five mastery dimensions', kind: 'feature', summary: 'Tracks Knowledge, Understanding, Recall, Application and Retention separately instead of treating one successful attempt as mastery.' },
        { id: 'language-load', title: 'Language-load comparison', kind: 'diagnostic', summary: 'Pairs mathematically similar questions with different verbal demands to distinguish mathematical weakness from question-processing difficulty.' },
        { id: 'half-term-brief', title: 'Half-term evidence plan', kind: 'workflow', summary: 'Builds evidence for secure vs fragile areas, recurring errors, prompting, retention, hesitation, language load and cross-subject patterns, with a copyable meeting brief.' },
        { id: 'long-term-success', title: 'Observable success measures', kind: 'progress', summary: 'Tracks foundations, current-curriculum security, 30-day retention, fluency, reasoning, transfer, independence and speed without using a single test score as the primary target.' },
        { id: 'notes-and-sessions', title: 'Notes and session reliability', kind: 'repair', summary: 'Uses generic annotation discovery, restores native mobile controls, adds contextual Place Value examples and keeps session identity local-first before Firebase sync.' }
      ]
    },
    {
      version: '0.6.0',
      date: '2026-09-16',
      title: 'Static Review Feed',
      ref: 'releases/v0.6.0',
      status: 'archive',
      summary: 'Replaces the Firebase Functions dependency for ChatGPT review notes with a permanent GitHub Pages capability URL backed by one sanitized Firestore review-feed document.',
      areas: [
        { id: 'static-review-page', title: 'Static GitHub review page', kind: 'feature', summary: 'Adds review.html, a permanent GitHub Pages URL that reads the current review snapshot directly from Firestore.' },
        { id: 'review-publisher', title: 'Authenticated feed publisher', kind: 'data', summary: 'While the parent is signed into Firebase, Beyond 100 publishes only notes marked for review into one sanitized capability document.' },
        { id: 'raw-json', title: 'Raw JSON access', kind: 'workflow', summary: 'The review page exposes the direct Firestore REST URL so automated readers can retrieve the same feed without executing page JavaScript.' },
        { id: 'capability-security', title: 'Capability-scoped read rule', kind: 'security', summary: 'Firestore allows get on an exact long random feed ID, forbids collection listing, and keeps writes owner-authenticated.' }
      ]
    },
    {
      version: '0.5.0',
      date: '2026-09-16',
      title: 'Assessment Evidence & Workflow Repairs',
      ref: 'releases/v0.5.0',
      status: 'archive',
      summary: 'Restores visible Notes controls, synchronizes Version Lab scrolling, adds free-form comparison notes and turns uploaded school work into topic-based assessment evidence.',
      areas: [
        { id: 'notes-visibility', title: 'Visible Notes controls', kind: 'repair', summary: 'Repairs the top-bar insertion bug and keeps the Notes label visible on small screens.' },
        { id: 'permanent-review-link', title: 'Permanent ChatGPT notes link', kind: 'workflow', summary: 'Introduces the first reusable review-link UI, later simplified in v0.6.' },
        { id: 'synced-compare', title: 'Synchronized version scrolling', kind: 'feature', summary: 'Scrolling either Version Lab preview moves the other to the same relative position, with a toggle to disable synchronization.' },
        { id: 'comparison-notes', title: 'Notes while comparing', kind: 'workflow', summary: 'Capture free-form change notes against a version pair and include them in the development brief.' },
        { id: 'assessment-evidence', title: 'Assessment evidence by topic', kind: 'content', summary: 'Organizes uploaded Year 4→5 maths work by topic with source pages, working assessment, likely error types and next cold checks.' }
      ]
    },
    {
      version: '0.4.0',
      date: '2026-09-16',
      title: 'Review Link Automation',
      ref: '068b364521175312d6966bb14971f9a93da32192',
      status: 'archive',
      summary: 'Adds an expiring Firebase-backed capability URL so ChatGPT can retrieve pending review notes directly and update their status after changes are successfully applied.',
      areas: [
        { id: 'review-feed', title: 'Private JSON review feed', kind: 'feature', summary: 'Generate an expiring URL that returns only Beyond 100 notes explicitly marked for review.' },
        { id: 'scoped-actions', title: 'Scoped status actions', kind: 'workflow', summary: 'Each note includes narrowly scoped actions for actioned, needs-user and reopen states.' },
        { id: 'two-step-confirmation', title: 'Two-step confirmation', kind: 'safety', summary: 'Opening an action link does not change data; an explicit short-lived confirmation URL is required before the status is written.' },
        { id: 'revocable-capability', title: 'Expiry and revocation', kind: 'security', summary: 'Review URLs expire after 1–30 days and can be revoked from the Notes panel without changing Firebase credentials.' }
      ]
    },
    {
      version: '0.3.0',
      date: '2026-09-16',
      title: 'Version Lab',
      ref: '542728f52337d0875dc90570ea1edf4a395a54b6',
      status: 'archive',
      summary: 'Adds a first-class version history and comparison workflow so individual design or behaviour changes can be kept, reverted or reworked without losing unrelated improvements.',
      areas: [
        { id: 'version-history', title: 'Version history', kind: 'feature', summary: 'Browse named releases with a concise explanation of what changed and why.' },
        { id: 'live-compare', title: 'Live side-by-side comparison', kind: 'feature', summary: 'Open two runnable versions next to each other, using immutable historical Git commits for older releases.' },
        { id: 'decision-log', title: 'Keep / Revert / Rework decisions', kind: 'workflow', summary: 'Record a decision for each change area and generate a development brief for the next iteration.' },
        { id: 'release-discipline', title: 'Release discipline', kind: 'workflow', summary: 'Future meaningful changes should be grouped into named releases with change areas rather than becoming an unstructured sequence of edits.' }
      ]
    },
    {
      version: '0.2.0',
      date: '2026-09-16',
      title: 'Contextual Notes',
      ref: 'b006d8012714e653dcefe87c6573100598669a0c',
      status: 'archive',
      summary: 'Adds element-level and text-selection notes, a review queue and Firebase-backed storage while preserving local-first use.',
      areas: [
        { id: 'annotations', title: 'Element annotations', kind: 'feature', summary: 'Attach a note to a stable syllabus element such as stage:Y5, a mastery dimension or a question.' },
        { id: 'text-selection', title: 'Text-selection notes', kind: 'feature', summary: 'Select exact words on the page and attach the quoted text to a note.' },
        { id: 'review-queue', title: 'Review queue', kind: 'workflow', summary: 'Mark notes for review, jump back to the referenced element and copy a structured review pack.' },
        { id: 'firebase-notes', title: 'Firebase note sync', kind: 'data', summary: 'Owner-only Firestore sync in a dedicated sai-beyond100 namespace, with local storage as the immediate fallback.' }
      ]
    },
    {
      version: '0.1.0',
      date: '2026-09-16',
      title: 'Topic-first Syllabus Prototype',
      ref: 'cdd3dfdaa80623b96a99cafa77229ee60e26c10d',
      status: 'archive',
      summary: 'The original working Beyond 100 concept: a topic-first Y1→Y7 progression, deep Place Value mastery, diagnostics, misconceptions, question bank and Topic Factory.',
      areas: [
        { id: 'topic-first', title: 'Topic-first navigation', kind: 'design', summary: 'Maths, English and Science are organised by topic, with year-by-year progression inside each topic.' },
        { id: 'place-value', title: 'Place Value showcase', kind: 'content', summary: 'Y1→Y7 progression with quick diagnostics and a deep mastery model.' },
        { id: 'diagnostic', title: 'Cold diagnostic flow', kind: 'feature', summary: 'Generate questions around a selected year and classify the dominant source of errors.' },
        { id: 'topic-factory', title: 'Topic Factory', kind: 'workflow', summary: 'Generate a consistent schema and prompt for building the remaining syllabus topics.' }
      ]
    }
  ]
};