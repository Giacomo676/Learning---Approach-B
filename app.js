const SESSION_LENGTH = 12;

const FRACTION_TYPES = {
  same_denominator: {
    label: 'Same denominator',
    reminderTitle: 'Compare the top numbers when the bottom numbers match.',
    reminderBody: 'When the denominator is the same, each fraction is cut into equal-sized parts. The larger numerator means more of those parts.'
  },
  same_numerator: {
    label: 'Same numerator',
    reminderTitle: 'Compare the size of the pieces when the top numbers match.',
    reminderBody: 'If the numerator is the same, the fraction with the smaller denominator is larger because each piece is bigger.'
  },
  benchmark_half: {
    label: 'Benchmark: one-half',
    reminderTitle: 'Ask whether each fraction is below, at, or above one-half.',
    reminderBody: 'Benchmarks help you compare quickly. Check how close each fraction is to one-half before doing anything more complicated.'
  },
  unlike: {
    label: 'Unlike fractions',
    reminderTitle: 'Use a benchmark or a common denominator to compare unlike fractions.',
    reminderBody: 'When both numbers are different, choose a strategy that makes the comparison easier to trust.'
  }
};

const problems = [
  {
    id: 'sd1', type: 'same_denominator', difficulty: 1,
    left: '7/10', right: '4/10', correct: 'left',
    strategyTitle: 'Same denominator: compare the numerators',
    strategyText: 'Both fractions are tenths, so the pieces are the same size. Seven tenths is greater because it includes more tenths than four tenths.',
    note: 'When the bottom number matches, the fraction with the larger top number is greater.',
    visual: { kind: 'bars', title: 'Same-size parts', leftLabel: '7/10', leftNum: 7, leftDen: 10, rightLabel: '4/10', rightNum: 4, rightDen: 10 }
  },
  {
    id: 'sd2', type: 'same_denominator', difficulty: 1,
    left: '3/8', right: '5/8', correct: 'right',
    strategyTitle: 'Same denominator: compare the numerators',
    strategyText: 'Each fraction uses eighths, so you only need to compare how many eighths there are. Five eighths is greater than three eighths.',
    note: 'Equal-sized parts make this a quick comparison.',
    visual: { kind: 'bars', title: 'More eighths means more of the whole', leftLabel: '3/8', leftNum: 3, leftDen: 8, rightLabel: '5/8', rightNum: 5, rightDen: 8 }
  },
  {
    id: 'sd3', type: 'same_denominator', difficulty: 2,
    left: '11/14', right: '9/14', correct: 'left',
    strategyTitle: 'Same denominator: compare the numerators',
    strategyText: 'Fourteenths are equal-sized parts. Eleven fourteenths is greater because it includes more of those parts than nine fourteenths.',
    note: 'The same reasoning works even when the numbers are less familiar.',
    visual: { kind: 'bars', title: 'Fourteenths compared directly', leftLabel: '11/14', leftNum: 11, leftDen: 14, rightLabel: '9/14', rightNum: 9, rightDen: 14 }
  },
  {
    id: 'sn1', type: 'same_numerator', difficulty: 1,
    left: '2/5', right: '2/7', correct: 'left',
    strategyTitle: 'Same numerator: compare the size of the pieces',
    strategyText: 'Both fractions have two pieces, but fifths are larger pieces than sevenths. That makes two fifths greater than two sevenths.',
    note: 'With the same numerator, the smaller denominator gives the larger fraction.',
    visual: { kind: 'bars', title: 'Two pieces of different sizes', leftLabel: '2/5', leftNum: 2, leftDen: 5, rightLabel: '2/7', rightNum: 2, rightDen: 7 }
  },
  {
    id: 'sn2', type: 'same_numerator', difficulty: 1,
    left: '3/8', right: '3/6', correct: 'right',
    strategyTitle: 'Same numerator: compare the size of the pieces',
    strategyText: 'Both fractions show three pieces. Sixths are larger pieces than eighths, so three sixths is greater.',
    note: 'A larger denominator means smaller pieces when the numerator stays fixed.',
    visual: { kind: 'bars', title: 'Sixths are larger than eighths', leftLabel: '3/8', leftNum: 3, leftDen: 8, rightLabel: '3/6', rightNum: 3, rightDen: 6 }
  },
  {
    id: 'sn3', type: 'same_numerator', difficulty: 2,
    left: '5/9', right: '5/11', correct: 'left',
    strategyTitle: 'Same numerator: compare the size of the pieces',
    strategyText: 'Both fractions include five pieces. Ninths are larger pieces than elevenths, so five ninths is greater than five elevenths.',
    note: 'This is the same idea, even with bigger denominators.',
    visual: { kind: 'bars', title: 'Ninths compared with elevenths', leftLabel: '5/9', leftNum: 5, leftDen: 9, rightLabel: '5/11', rightNum: 5, rightDen: 11 }
  },
  {
    id: 'bh1', type: 'benchmark_half', difficulty: 1,
    left: '5/8', right: '1/2', correct: 'left',
    strategyTitle: 'Use one-half as a benchmark',
    strategyText: 'Half of eight is four, so five eighths is one eighth above one-half.',
    note: 'Benchmarks help you compare quickly without rewriting everything.',
    visual: { kind: 'numberLine', title: 'Where each fraction sits', leftLabel: '5/8', leftValue: 0.625, rightLabel: '1/2', rightValue: 0.5 }
  },
  {
    id: 'bh2', type: 'benchmark_half', difficulty: 1,
    left: '3/7', right: '1/2', correct: 'right',
    strategyTitle: 'Use one-half as a benchmark',
    strategyText: 'Half of seven is three and a half, so three sevenths is slightly less than one-half.',
    note: 'A familiar benchmark can make the comparison feel more trustworthy.',
    visual: { kind: 'numberLine', title: 'Three sevenths compared with one-half', leftLabel: '3/7', leftValue: 3/7, rightLabel: '1/2', rightValue: 0.5 }
  },
  {
    id: 'bh3', type: 'benchmark_half', difficulty: 2,
    left: '7/12', right: '1/2', correct: 'left',
    strategyTitle: 'Use one-half as a benchmark',
    strategyText: 'Half of twelve is six, so seven twelfths is one twelfth above one-half.',
    note: 'Once you place one-half, the comparison becomes easier to see.',
    visual: { kind: 'numberLine', title: 'Seven twelfths is just above one-half', leftLabel: '7/12', leftValue: 7/12, rightLabel: '1/2', rightValue: 0.5 }
  },
  {
    id: 'ul1', type: 'unlike', difficulty: 1,
    left: '3/4', right: '2/3', correct: 'left',
    strategyTitle: 'Unlike fractions: use a strategy that clarifies the comparison',
    strategyText: 'Three fourths is greater than two thirds. You can see it visually, or rename them as ninth twelfths and eight twelfths.',
    note: 'For unlike fractions, a benchmark or a common denominator can both work.',
    visual: { kind: 'bars', title: 'A visual comparison of two unlike fractions', leftLabel: '3/4', leftNum: 3, leftDen: 4, rightLabel: '2/3', rightNum: 2, rightDen: 3 }
  },
  {
    id: 'ul2', type: 'unlike', difficulty: 1,
    left: '4/9', right: '1/2', correct: 'right',
    strategyTitle: 'Unlike fractions: compare with a benchmark',
    strategyText: 'Four ninths is just below one-half because half of nine would be four and a half ninths.',
    note: 'A benchmark can be quicker than forcing a common denominator every time.',
    visual: { kind: 'numberLine', title: 'Four ninths sits just below one-half', leftLabel: '4/9', leftValue: 4/9, rightLabel: '1/2', rightValue: 0.5 }
  },
  {
    id: 'ul3', type: 'unlike', difficulty: 2,
    left: '5/6', right: '7/9', correct: 'left',
    strategyTitle: 'Unlike fractions: compare with a common denominator',
    strategyText: 'Rename both fractions in eighteenthths. Five sixths is fifteen eighteenthths and seven ninths is fourteen eighteenthths, so five sixths is greater.',
    note: 'This gives you a precise comparison when the fractions do not line up naturally.',
    visual: { kind: 'bars', title: 'Both fractions renamed as eighteenthths', leftLabel: '15/18', leftNum: 15, leftDen: 18, rightLabel: '14/18', rightNum: 14, rightDen: 18 }
  }
];

const state = {
  current: null,
  completed: 0,
  streak: 0,
  longestStreak: 0,
  totalCorrect: 0,
  usedIds: new Set(),
  typeStats: buildTypeStats(),
  followUpQueue: [],
  missedTypes: {},
  supportedRecoveries: new Set(),
  history: []
};

const el = {
  screenStart: document.getElementById('screenStart'),
  screenPractice: document.getElementById('screenPractice'),
  screenSummary: document.getElementById('screenSummary'),
  startSession: document.getElementById('startSession'),
  restartTop: document.getElementById('restartTop'),
  restartSummary: document.getElementById('restartSummary'),
  streakValue: document.getElementById('streakValue'),
  completedValue: document.getElementById('completedValue'),
  progressBar: document.getElementById('progressBar'),
  typeBadge: document.getElementById('typeBadge'),
  questionCounter: document.getElementById('questionCounter'),
  optionLeft: document.getElementById('optionLeft'),
  optionRight: document.getElementById('optionRight'),
  feedbackCard: document.getElementById('feedbackCard'),
  feedbackTag: document.getElementById('feedbackTag'),
  feedbackTitle: document.getElementById('feedbackTitle'),
  feedbackTone: document.getElementById('feedbackTone'),
  feedbackBody: document.getElementById('feedbackBody'),
  feedbackNote: document.getElementById('feedbackNote'),
  visualWrap: document.getElementById('visualWrap'),
  continueButton: document.getElementById('continueButton'),
  tipTitle: document.getElementById('tipTitle'),
  tipBody: document.getElementById('tipBody'),
  summaryLead: document.getElementById('summaryLead'),
  summaryAccuracy: document.getElementById('summaryAccuracy'),
  summaryStreak: document.getElementById('summaryStreak'),
  summaryImproved: document.getElementById('summaryImproved'),
  strongestType: document.getElementById('strongestType'),
  needsPractice: document.getElementById('needsPractice'),
  sessionPattern: document.getElementById('sessionPattern')
};

function buildTypeStats() {
  return Object.keys(FRACTION_TYPES).reduce((acc, key) => {
    acc[key] = { attempts: 0, correct: 0 };
    return acc;
  }, {});
}

function resetState() {
  state.current = null;
  state.completed = 0;
  state.streak = 0;
  state.longestStreak = 0;
  state.totalCorrect = 0;
  state.usedIds = new Set();
  state.typeStats = buildTypeStats();
  state.followUpQueue = [];
  state.missedTypes = {};
  state.supportedRecoveries = new Set();
  state.history = [];
}

function showScreen(name) {
  [el.screenStart, el.screenPractice, el.screenSummary].forEach(screen => screen.classList.remove('active'));
  if (name === 'start') el.screenStart.classList.add('active');
  if (name === 'practice') el.screenPractice.classList.add('active');
  if (name === 'summary') el.screenSummary.classList.add('active');
}

function startSession() {
  resetState();
  showScreen('practice');
  nextProblem();
}

function availableProblems() {
  const remaining = problems.filter(problem => !state.usedIds.has(problem.id));
  return remaining.length ? remaining : [...problems];
}

function queueFollowUpFor(type) {
  const available = problems.filter(problem => problem.type === type && !state.usedIds.has(problem.id));
  available.sort((a, b) => a.difficulty - b.difficulty);
  const candidate = available[0];
  if (candidate) state.followUpQueue.push(candidate.id);
}

function chooseNextProblem() {
  while (state.followUpQueue.length) {
    const nextId = state.followUpQueue.shift();
    const queued = problems.find(problem => problem.id === nextId && !state.usedIds.has(problem.id));
    if (queued) return queued;
  }

  const candidates = availableProblems();
  const weighted = candidates.map(problem => {
    let weight = 1;
    const misses = state.missedTypes[problem.type] || 0;

    if (state.completed < 4) weight += 0.25;
    if (misses > 0) weight += 1.3 * misses;
    if (misses > 0 && problem.difficulty === 1) weight += 0.8;

    return { problem, weight };
  });

  const total = weighted.reduce((sum, item) => sum + item.weight, 0);
  let roll = Math.random() * total;

  for (const item of weighted) {
    roll -= item.weight;
    if (roll <= 0) return item.problem;
  }

  return weighted[weighted.length - 1].problem;
}

function nextProblem() {
  if (state.completed >= SESSION_LENGTH) {
    showSummary();
    return;
  }

  state.current = chooseNextProblem();
  state.usedIds.add(state.current.id);
  renderProblem();
}

function renderProblem() {
  const problem = state.current;
  el.typeBadge.textContent = FRACTION_TYPES[problem.type].label;
  el.questionCounter.textContent = `Problem ${state.completed + 1}`;
  el.optionLeft.textContent = problem.left;
  el.optionRight.textContent = problem.right;
  el.optionLeft.className = 'answer-button';
  el.optionRight.className = 'answer-button';
  el.optionLeft.disabled = false;
  el.optionRight.disabled = false;
  el.feedbackCard.classList.add('hidden');
  el.feedbackTag.textContent = 'Coaching';
  el.feedbackTitle.textContent = 'Let’s look at a helpful way to compare these.';
  el.feedbackTone.className = 'feedback-tone';
  el.feedbackTone.textContent = '';
  el.feedbackBody.textContent = '';
  el.feedbackNote.textContent = '';
  el.visualWrap.innerHTML = '';
  updateHeader();
  updateReminder(problem.type);
}

function updateHeader() {
  el.streakValue.textContent = state.streak;
  el.completedValue.textContent = `${state.completed} / ${SESSION_LENGTH}`;
  el.progressBar.style.width = `${(state.completed / SESSION_LENGTH) * 100}%`;
}

function updateReminder(type) {
  el.tipTitle.textContent = FRACTION_TYPES[type].reminderTitle;
  el.tipBody.textContent = FRACTION_TYPES[type].reminderBody;
}

function answer(side) {
  const problem = state.current;
  const isCorrect = side === problem.correct;
  const chosenButton = side === 'left' ? el.optionLeft : el.optionRight;
  const correctButton = problem.correct === 'left' ? el.optionLeft : el.optionRight;

  el.optionLeft.disabled = true;
  el.optionRight.disabled = true;
  chosenButton.classList.add('is-selected');

  state.completed += 1;
  state.typeStats[problem.type].attempts += 1;

  if (isCorrect) {
    state.totalCorrect += 1;
    state.streak += 1;
    state.longestStreak = Math.max(state.longestStreak, state.streak);
    state.typeStats[problem.type].correct += 1;
    correctButton.classList.add('is-correct');

    if ((state.missedTypes[problem.type] || 0) > 0) {
      state.supportedRecoveries.add(problem.type);
      state.missedTypes[problem.type] = Math.max(0, state.missedTypes[problem.type] - 1);
    }

    showCorrectFeedback(problem);
  } else {
    state.streak = 0;
    state.missedTypes[problem.type] = (state.missedTypes[problem.type] || 0) + 1;
    chosenButton.classList.add('is-wrong');
    correctButton.classList.add('is-correct');
    queueFollowUpFor(problem.type);
    showIncorrectFeedback(problem);
  }

  state.history.push({ id: problem.id, type: problem.type, correct: isCorrect });
  updateHeader();
}

function showCorrectFeedback(problem) {
  el.feedbackCard.classList.remove('hidden');
  el.feedbackTag.textContent = 'Progress';
  el.feedbackTitle.textContent = 'That’s right.';
  el.feedbackTone.className = 'feedback-tone correct';
  el.feedbackTone.textContent = 'Correct';
  el.feedbackBody.textContent = `You chose ${problem.correct === 'left' ? problem.left : problem.right}. ${problem.note}`;
  el.feedbackNote.textContent = 'Keep going. The next question may revisit this idea or mix in a new one.';
  el.visualWrap.innerHTML = renderVisual(problem.visual);
}

function showIncorrectFeedback(problem) {
  el.feedbackCard.classList.remove('hidden');
  el.feedbackTag.textContent = 'Coaching';
  el.feedbackTitle.textContent = problem.strategyTitle;
  el.feedbackTone.className = 'feedback-tone incorrect';
  el.feedbackTone.textContent = 'Helpful explanation';
  el.feedbackBody.textContent = problem.strategyText;
  el.feedbackNote.textContent = 'You will see another question like this soon so you can try the same idea again.';
  el.visualWrap.innerHTML = renderVisual(problem.visual);
}

function renderVisual(visual) {
  if (!visual) return '';
  if (visual.kind === 'bars') return renderBars(visual);
  if (visual.kind === 'numberLine') return renderNumberLine(visual);
  return '';
}

function renderBars(visual) {
  return `
    <div class="visual-card">
      <h4>${visual.title}</h4>
      <div class="bar-compare">
        ${renderBarRow(visual.leftLabel, visual.leftNum, visual.leftDen)}
        ${renderBarRow(visual.rightLabel, visual.rightNum, visual.rightDen)}
      </div>
    </div>
  `;
}

function renderBarRow(label, num, den) {
  return `
    <div class="bar-row">
      <div class="bar-label"><strong>${label}</strong><span>${num} of ${den} parts</span></div>
      <div class="segment-row" style="grid-template-columns: repeat(${den}, minmax(0, 1fr));">
        ${Array.from({ length: den }, (_, index) => `<span class="segment ${index < num ? 'filled' : ''}"></span>`).join('')}
      </div>
    </div>
  `;
}

function renderNumberLine(visual) {
  const leftPos = clamp(visual.leftValue * 100, 6, 94);
  const rightPos = clamp(visual.rightValue * 100, 6, 94);

  return `
    <div class="visual-card">
      <h4>${visual.title}</h4>
      <div class="numberline">
        <div class="numberline-track"></div>
        <div class="tick" style="left: 10px; top: 34px;"><span>0</span></div>
        <div class="tick" style="left: 50%; top: 34px;"><span>1/2</span></div>
        <div class="tick" style="left: calc(100% - 10px); top: 34px;"><span>1</span></div>
        <div class="marker" style="left: ${leftPos}%; top: 26px;">
          <div class="marker-dot"></div>
          <div class="marker-label">${visual.leftLabel}</div>
        </div>
        <div class="marker secondary" style="left: ${rightPos}%; top: 58px;">
          <div class="marker-dot"></div>
          <div class="marker-label">${visual.rightLabel}</div>
        </div>
      </div>
    </div>
  `;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function showSummary() {
  showScreen('summary');

  const accuracy = Math.round((state.totalCorrect / SESSION_LENGTH) * 100);
  const improved = state.supportedRecoveries.size;
  const strongest = getStrongestType();
  const weakest = getWeakestType();

  el.summaryAccuracy.textContent = `${accuracy}%`;
  el.summaryStreak.textContent = state.longestStreak;
  el.summaryImproved.textContent = improved;
  el.strongestType.textContent = FRACTION_TYPES[strongest]?.label || 'Mixed practice';
  el.needsPractice.textContent = FRACTION_TYPES[weakest]?.label || 'Mixed practice';
  el.sessionPattern.textContent = describePattern(accuracy, improved);
  el.summaryLead.textContent = buildSummaryLead(accuracy, strongest, weakest, improved);
}

function getStrongestType() {
  const entries = Object.entries(state.typeStats).filter(([, stats]) => stats.attempts > 0);
  if (!entries.length) return 'same_denominator';

  entries.sort((a, b) => {
    const aRate = a[1].correct / a[1].attempts;
    const bRate = b[1].correct / b[1].attempts;
    if (bRate !== aRate) return bRate - aRate;
    return b[1].attempts - a[1].attempts;
  });

  return entries[0][0];
}

function getWeakestType() {
  const entries = Object.entries(state.typeStats).filter(([, stats]) => stats.attempts > 0);
  if (!entries.length) return 'unlike';

  entries.sort((a, b) => {
    const aRate = a[1].correct / a[1].attempts;
    const bRate = b[1].correct / b[1].attempts;
    if (aRate !== bRate) return aRate - bRate;
    return b[1].attempts - a[1].attempts;
  });

  return entries[0][0];
}

function buildSummaryLead(accuracy, strongest, weakest, improved) {
  const strongLabel = FRACTION_TYPES[strongest].label.toLowerCase();
  const weakLabel = FRACTION_TYPES[weakest].label.toLowerCase();

  if (accuracy >= 75) {
    return `You completed all ${SESSION_LENGTH} questions with steady accuracy. Your strongest results showed up in ${strongLabel}, and you recovered after support in ${improved} area${improved === 1 ? '' : 's'}.`;
  }

  if (accuracy >= 50) {
    return `You completed all ${SESSION_LENGTH} questions and built momentum as the session went on. ${strongLabel} looked strongest today, and ${weakLabel} is the most useful place to keep practising next.`;
  }

  return `You completed all ${SESSION_LENGTH} questions and stayed with the practice. That matters. The next useful focus is ${weakLabel}, and the support moments are there to help you build confidence with that type.`;
}

function describePattern(accuracy, improved) {
  if (accuracy >= 75) return 'Steady accuracy across the session';
  if (improved >= 2) return 'Recovery after support showed up more than once';
  if (accuracy >= 50) return 'Mixed accuracy with signs of growing confidence';
  return 'Early-stage practice with useful coaching moments';
}

el.startSession.addEventListener('click', startSession);
el.restartTop.addEventListener('click', startSession);
el.restartSummary.addEventListener('click', startSession);
el.optionLeft.addEventListener('click', () => answer('left'));
el.optionRight.addEventListener('click', () => answer('right'));
el.continueButton.addEventListener('click', nextProblem);

showScreen('start');
