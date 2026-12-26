"use strict";

const {
  xiangShaoQuestions,
  mockScenarios,
  primaryStageMeta
} = window.WORD_POP_CONTENT;

const questions = [
  { before: "I drink a glass of", answer: "water", after: "every morning.", hint: "一种没有颜色、每天都需要喝的液体。", translation: "我每天早上喝一杯水。", level: "easy" },
  { before: "The sun is very", answer: "bright", after: "today.", hint: "形容光线很强、很明亮。", translation: "今天阳光很明亮。", level: "easy" },
  { before: "Please open the", answer: "window", after: "to let in some fresh air.", hint: "房间里可以打开通风的地方。", translation: "请打开窗户，让新鲜空气进来。", level: "easy" },
  { before: "My sister can play the", answer: "piano", after: "very well.", hint: "一种有黑白琴键的乐器。", translation: "我姐姐钢琴弹得很好。", level: "easy" },
  { before: "We usually eat", answer: "dinner", after: "at seven o'clock.", hint: "一天中通常在晚上吃的一餐。", translation: "我们通常七点吃晚餐。", level: "easy" },
  { before: "The cat is sleeping", answer: "under", after: "the table.", hint: "表示位置在某个物体的下方。", translation: "猫正在桌子下面睡觉。", level: "easy" },
  { before: "He rides his", answer: "bicycle", after: "to school every day.", hint: "一种有两个轮子、靠脚蹬行驶的交通工具。", translation: "他每天骑自行车上学。", level: "easy" },
  { before: "There are twelve", answer: "months", after: "in a year.", hint: "一年由十二个这样的时间单位组成。", translation: "一年有十二个月。", level: "easy" },
  { before: "She is wearing a blue", answer: "dress", after: "to the party.", hint: "一种常见的连身衣服。", translation: "她穿着一条蓝色连衣裙去参加聚会。", level: "easy" },
  { before: "Don't forget to brush your", answer: "teeth", after: "before bed.", hint: "我们用它们咀嚼食物。", translation: "睡前别忘了刷牙。", level: "easy" },
  { before: "The meeting has been", answer: "postponed", after: "until next Monday.", hint: "因为某种原因被推迟到更晚。", translation: "会议已经推迟到下周一。", level: "medium" },
  { before: "Could you", answer: "recommend", after: "a good restaurant nearby?", hint: "向别人介绍你认为不错的选择。", translation: "你能推荐一家附近的好餐厅吗？", level: "medium" },
  { before: "Exercise can improve both physical and", answer: "mental", after: "health.", hint: "与思想、情绪和心理有关。", translation: "运动可以改善身心健康。", level: "medium" },
  { before: "She felt", answer: "nervous", after: "before giving her presentation.", hint: "面对压力时感到紧张、不安。", translation: "演讲前她感到很紧张。", level: "medium" },
  { before: "This museum is famous for its", answer: "collection", after: "of modern art.", hint: "被收集在一起的一组物品。", translation: "这家博物馆以其现代艺术藏品闻名。", level: "medium" },
  { before: "We need to find a practical", answer: "solution", after: "to this problem.", hint: "解决问题的办法或答案。", translation: "我们需要找到这个问题的实际解决办法。", level: "medium" },
  { before: "The train arrived exactly on", answer: "schedule", after: ".", hint: "预先安排好的时间表。", translation: "火车完全按时到达。", level: "medium" },
  { before: "He apologized for the", answer: "mistake", after: "and corrected it immediately.", hint: "做得不正确的事情或错误。", translation: "他为错误道歉，并立即改正了。", level: "medium" },
  { before: "Reading helps you expand your", answer: "vocabulary", after: ".", hint: "一个人知道并使用的全部词语。", translation: "阅读能帮助你扩大词汇量。", level: "medium" },
  { before: "The weather is quite", answer: "unpredictable", after: "at this time of year.", hint: "很难提前知道会发生什么。", translation: "每年这个时候的天气很难预测。", level: "medium" },
  { before: "The evidence was not", answer: "sufficient", after: "to support the claim.", hint: "数量或程度足够，能够满足需要。", translation: "证据不足以支持这一说法。", level: "hard" },
  { before: "Her explanation was clear and", answer: "concise", after: ".", hint: "表达简短但包含了所有必要信息。", translation: "她的解释清晰而简洁。", level: "hard" },
  { before: "The company aims to promote environmental", answer: "sustainability", after: ".", hint: "以不损害未来资源的方式长期维持。", translation: "该公司致力于促进环境可持续性。", level: "hard" },
  { before: "His actions were completely", answer: "inconsistent", after: "with his promises.", hint: "前后不一致，或与某事不相符。", translation: "他的行动与承诺完全不一致。", level: "hard" },
  { before: "The new policy may have serious", answer: "consequences", after: "for small businesses.", hint: "某个行动或决定带来的结果。", translation: "新政策可能会给小企业带来严重后果。", level: "hard" },
  { before: "We should not", answer: "underestimate", after: "the importance of good communication.", hint: "低估某人或某事的价值、规模或难度。", translation: "我们不应低估良好沟通的重要性。", level: "hard" },
  { before: "The two approaches are fundamentally", answer: "different", after: ".", hint: "在最基本、最重要的方面不相同。", translation: "这两种方法有根本区别。", level: "hard" },
  { before: "The scientist remained", answer: "skeptical", after: "of the extraordinary claim.", hint: "尚未相信某件事是真的，持怀疑态度。", translation: "这位科学家仍然对这一非凡说法持怀疑态度。", level: "hard" },
  { before: "Learning a language requires patience and", answer: "persistence", after: ".", hint: "即使困难也继续努力、不轻易放弃。", translation: "学习一门语言需要耐心和坚持。", level: "hard" },
  { before: "The instructions were deliberately", answer: "ambiguous", after: ".", hint: "含义不明确，可以有多种理解。", translation: "这些说明被故意写得模棱两可。", level: "hard" }
];

const ieltsQuestions = [
  { before: "I", answer: "study", after: "English every evening.", hint: "表示有规律地学习。", translation: "我每天晚上学习英语。", level: "easy", stage: 1, topic: "学习" },
  { before: "The library is", answer: "between", after: "the bank and the café.", hint: "表示在两者之间。", translation: "图书馆在银行和咖啡馆之间。", level: "easy", stage: 1, topic: "地点" },
  { before: "Students should bring their", answer: "notebooks", after: "to class.", hint: "课堂上用于记笔记的物品。", translation: "学生应把笔记本带到课堂。", level: "easy", stage: 1, topic: "教育" },
  { before: "Public transport is often cheaper", answer: "than", after: "driving.", hint: "比较级后常用的连接词。", translation: "公共交通通常比开车便宜。", level: "easy", stage: 1, topic: "交通" },
  { before: "She wants to improve her speaking", answer: "skills", after: ".", hint: "通过学习和练习获得的能力。", translation: "她想提高口语能力。", level: "easy", stage: 1, topic: "学习" },

  { before: "Many people move to cities in", answer: "search", after: "of better jobs.", hint: "固定搭配 in ___ of，表示寻找。", translation: "许多人为了寻找更好的工作而搬到城市。", level: "easy", stage: 2, topic: "城市" },
  { before: "The graph shows a steady", answer: "increase", after: "in online shopping.", hint: "数量逐渐上升。", translation: "图表显示网上购物稳步增长。", level: "easy", stage: 2, topic: "图表" },
  { before: "Governments should", answer: "invest", after: "more money in public transport.", hint: "投入资金以获得长期收益。", translation: "政府应在公共交通上投入更多资金。", level: "easy", stage: 2, topic: "政府" },
  { before: "Regular exercise has a positive", answer: "effect", after: "on mental health.", hint: "固定搭配 have an ___ on，表示产生影响。", translation: "规律运动对心理健康有积极影响。", level: "easy", stage: 2, topic: "健康" },
  { before: "Some students find it difficult to", answer: "manage", after: "their time effectively.", hint: "合理安排和控制。", translation: "一些学生觉得很难有效管理时间。", level: "easy", stage: 2, topic: "教育" },

  { before: "The chart", answer: "compares", after: "the use of three types of transport.", hint: "图表写作中表示对照多个对象。", translation: "该图表比较了三种交通方式的使用情况。", level: "medium", stage: 3, topic: "图表" },
  { before: "One major", answer: "advantage", after: "of working from home is greater flexibility.", hint: "某事带来的主要好处。", translation: "居家办公的一大优势是灵活性更高。", level: "medium", stage: 3, topic: "工作" },
  { before: "Air pollution is a serious", answer: "problem", after: "in many large cities.", hint: "需要解决的困难或问题。", translation: "空气污染是许多大城市的严重问题。", level: "medium", stage: 3, topic: "环境" },
  { before: "Universities should provide students", answer: "with", after: "practical experience.", hint: "固定搭配 provide somebody ___ something。", translation: "大学应为学生提供实践经验。", level: "medium", stage: 3, topic: "教育" },
  { before: "The number of visitors", answer: "increased", after: "significantly between 2010 and 2020.", hint: "描述数量在过去明显上升。", translation: "2010 年至 2020 年间，游客数量显著增加。", level: "medium", stage: 3, topic: "图表" },
  { before: "A balanced diet is", answer: "essential", after: "for maintaining good health.", hint: "绝对必要、不可缺少。", translation: "均衡饮食对保持健康至关重要。", level: "medium", stage: 3, topic: "健康" },

  { before: "The data", answer: "indicates", after: "a gradual decline in car ownership.", hint: "较正式地表示数据说明了某种趋势。", translation: "数据显示汽车拥有量逐渐下降。", level: "hard", stage: 4, topic: "图表" },
  { before: "Governments must strike a", answer: "balance", after: "between economic growth and environmental protection.", hint: "固定搭配 strike a ___，表示取得平衡。", translation: "政府必须在经济增长和环境保护之间取得平衡。", level: "hard", stage: 4, topic: "环境" },
  { before: "This trend can be", answer: "attributed", after: "to changes in consumer behaviour.", hint: "固定搭配 be ___ to，表示归因于。", translation: "这一趋势可归因于消费者行为的变化。", level: "hard", stage: 4, topic: "社会" },
  { before: "Access to education plays a", answer: "crucial", after: "role in reducing inequality.", hint: "极其重要、决定性的。", translation: "获得教育的机会在减少不平等方面起着关键作用。", level: "hard", stage: 4, topic: "教育" },
  { before: "Although the proposal has merits, its long-term effects remain", answer: "uncertain", after: ".", hint: "尚不确定或难以预测。", translation: "尽管该提案有优点，其长期影响仍不确定。", level: "hard", stage: 4, topic: "论证" },
  { before: "Employers increasingly value candidates who can think", answer: "critically", after: ".", hint: "以分析和判断的方式思考。", translation: "雇主越来越重视能够进行批判性思考的求职者。", level: "hard", stage: 4, topic: "工作" },
  { before: "The benefits of urban development should be", answer: "weighed", after: "against its environmental costs.", hint: "把优势和代价进行权衡。", translation: "城市发展的好处应与其环境代价进行权衡。", level: "hard", stage: 4, topic: "城市" },
  { before: "A lack of affordable housing may", answer: "exacerbate", after: "social inequality.", hint: "使问题进一步恶化。", translation: "缺乏可负担住房可能加剧社会不平等。", level: "hard", stage: 4, topic: "社会" },

  { before: "The findings appear to", answer: "contradict", after: "the assumption that technology always improves productivity.", hint: "与某个观点或假设相矛盾。", translation: "研究结果似乎与技术总能提高生产力这一假设相矛盾。", level: "hard", stage: 5, topic: "科技" },
  { before: "Policy makers should consider the broader", answer: "implications", after: "of rapid automation.", hint: "行动可能带来的广泛后果或影响。", translation: "政策制定者应考虑快速自动化带来的更广泛影响。", level: "hard", stage: 5, topic: "科技" },
  { before: "The argument overlooks a", answer: "fundamental", after: "distinction between equality and equity.", hint: "最基础且最重要的。", translation: "这一论点忽略了平等与公平之间的根本区别。", level: "hard", stage: 5, topic: "论证" },
  { before: "The two trends are not necessarily", answer: "causal", after: "; other factors may explain the correlation.", hint: "表示一个因素直接导致另一个因素。", translation: "这两种趋势不一定存在因果关系；其他因素也可能解释这种关联。", level: "hard", stage: 5, topic: "研究" },
  { before: "Public trust can be difficult to restore once it has been", answer: "undermined", after: ".", hint: "逐渐削弱或损害。", translation: "公众信任一旦受损，可能很难恢复。", level: "hard", stage: 5, topic: "社会" },
  { before: "The author presents a", answer: "nuanced", after: "account that acknowledges both benefits and drawbacks.", hint: "能够体现细微差别，不简单绝对化。", translation: "作者给出了细致入微的论述，同时承认优点和缺点。", level: "hard", stage: 5, topic: "论证" },
  { before: "Any meaningful reform must address the", answer: "underlying", after: "causes of the problem.", hint: "隐藏在表面之下的根本原因。", translation: "任何有意义的改革都必须处理问题的根本原因。", level: "hard", stage: 5, topic: "社会" }
];

const placementQuestions = [
  { before: "She", answer: "goes", after: "to school by bus every day.", stage: 1 },
  { before: "Please give me a glass of", answer: "water", after: ".", stage: 1 },
  { before: "The café is", answer: "between", after: "the bank and the library.", stage: 1 },
  { before: "I have lived here", answer: "since", after: "2020.", stage: 2 },
  { before: "The graph shows a steady", answer: "increase", after: "in sales.", stage: 2 },
  { before: "Exercise has a positive", answer: "effect", after: "on health.", stage: 2 },
  { before: "The chart", answer: "compares", after: "three forms of transport.", stage: 3 },
  { before: "The course provides students", answer: "with", after: "practical experience.", stage: 3 },
  { before: "We need to strike a", answer: "balance", after: "between work and rest.", stage: 4 },
  { before: "The decline can be", answer: "attributed", after: "to changing habits.", stage: 4 },
  { before: "We should consider the wider", answer: "implications", after: "of this policy.", stage: 5 },
  { before: "The report offers a", answer: "nuanced", after: "view of the issue.", stage: 5 }
];

const stageMeta = {
  1: { name: "基础起步", badge: "L1 · 基础", testLabel: "基础句型", description: "从高频词和基本句型开始，先建立稳定的表达基础。" },
  2: { name: "雅思入门", badge: "L2 · 入门", testLabel: "日常搭配", description: "开始积累雅思常见话题词汇和基础搭配。" },
  3: { name: "目标 5.5", badge: "L3 · 5.5", testLabel: "雅思基础", description: "重点练习常见话题、同义替换和准确完整的句子。" },
  4: { name: "目标 6.5", badge: "L4 · 6.5", testLabel: "学术表达", description: "你的目标级别：强化学术搭配、复杂句和清晰论证。" },
  5: { name: "冲刺 7+", badge: "L5 · 7+", testLabel: "精准论证", description: "挑战更精准、更有层次的词汇和观点表达。" }
};

const generalStageMap = (index) => {
  if (index < 10) return 1;
  if (index < 15) return 2;
  if (index < 20) return 3;
  if (index < 25) return 4;
  return 5;
};

const questionBank = [
  ...questions.map((question, index) => ({
    ...question,
    stage: generalStageMap(index),
    topic: "综合英语"
  })),
  ...ieltsQuestions
];

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const speechRecognitionAvailable = Boolean(SpeechRecognition) && window.isSecureContext;

const elements = {
  difficulty: document.querySelector("#difficulty"),
  installButton: document.querySelector("#install-button"),
  userButton: document.querySelector("#user-button"),
  userAvatar: document.querySelector("#user-avatar"),
  userName: document.querySelector("#user-name"),
  brandSubtitle: document.querySelector("#brand-subtitle"),
  courseButtons: [...document.querySelectorAll(".course-button")],
  modeButtons: [...document.querySelectorAll(".mode-button")],
  mockModeButton: document.querySelector("#mock-mode-button"),
  profileLevel: document.querySelector("#profile-level"),
  profileDistance: document.querySelector("#profile-distance"),
  routeProgressFill: document.querySelector("#route-progress-fill"),
  routeGoal: document.querySelector("#route-goal"),
  routeGoalLabel: document.querySelector("#route-goal-label"),
  routeLabel: document.querySelector("#route-label"),
  placementOpenButton: document.querySelector("#placement-open-button"),
  rewardsButton: document.querySelector("#rewards-button"),
  learnerLevel: document.querySelector("#learner-level"),
  xpTitle: document.querySelector("#xp-title"),
  xpCount: document.querySelector("#xp-count"),
  xpFill: document.querySelector("#xp-fill"),
  coinValue: document.querySelector("#coin-value"),
  score: document.querySelector("#score"),
  streak: document.querySelector("#streak"),
  best: document.querySelector("#best"),
  completed: document.querySelector("#completed"),
  number: document.querySelector("#question-number"),
  badge: document.querySelector("#difficulty-badge"),
  promptWrap: document.querySelector("#prompt-wrap"),
  eyebrow: document.querySelector("#eyebrow"),
  sentence: document.querySelector("#sentence"),
  guide: document.querySelector("#word-guide"),
  form: document.querySelector("#answer-form"),
  inputShell: document.querySelector("#input-shell"),
  input: document.querySelector("#answer-input"),
  inputStatus: document.querySelector("#input-status"),
  feedback: document.querySelector("#feedback"),
  submit: document.querySelector("#submit-button"),
  fillActions: document.querySelector("#fill-actions"),
  hintButton: document.querySelector("#hint-button"),
  speakButton: document.querySelector("#speak-button"),
  skipButton: document.querySelector("#skip-button"),
  hintBox: document.querySelector("#hint-box"),
  hintText: document.querySelector("#hint-text"),
  speakingPractice: document.querySelector("#speaking-practice"),
  speechScore: document.querySelector("#speech-score"),
  recordButton: document.querySelector("#record-button"),
  recordLabel: document.querySelector("#record-label"),
  speechStatus: document.querySelector("#speech-status"),
  transcriptBox: document.querySelector("#transcript-box"),
  transcriptText: document.querySelector("#transcript-text"),
  wordFeedback: document.querySelector("#word-feedback"),
  modelButton: document.querySelector("#model-button"),
  speechNextButton: document.querySelector("#speech-next-button"),
  browserNote: document.querySelector("#browser-note"),
  mockPractice: document.querySelector("#mock-practice"),
  mockSetup: document.querySelector("#mock-setup"),
  mockSession: document.querySelector("#mock-session"),
  mockResult: document.querySelector("#mock-result"),
  mockScenarioSelect: document.querySelector("#mock-scenario-select"),
  mockStartButton: document.querySelector("#mock-start-button"),
  mockPartBadge: document.querySelector("#mock-part-badge"),
  mockQuestionCount: document.querySelector("#mock-question-count"),
  mockProgressFill: document.querySelector("#mock-progress-fill"),
  mockChat: document.querySelector("#mock-chat"),
  mockResponseInput: document.querySelector("#mock-response-input"),
  mockListenButton: document.querySelector("#mock-listen-button"),
  mockMicButton: document.querySelector("#mock-mic-button"),
  mockSubmitButton: document.querySelector("#mock-submit-button"),
  mockFeedback: document.querySelector("#mock-feedback"),
  mockCompletionScore: document.querySelector("#mock-completion-score"),
  mockVocabularyScore: document.querySelector("#mock-vocabulary-score"),
  mockCoherenceScore: document.querySelector("#mock-coherence-score"),
  mockResultCopy: document.querySelector("#mock-result-copy"),
  mockTips: document.querySelector("#mock-tips"),
  mockRestartButton: document.querySelector("#mock-restart-button"),
  keyboardTip: document.querySelector("#keyboard-tip"),
  networkStatus: document.querySelector("#network-status"),
  resetButton: document.querySelector("#reset-button"),
  toast: document.querySelector("#toast"),
  placementModal: document.querySelector("#placement-modal"),
  placementCloseButton: document.querySelector("#placement-close-button"),
  placementIntro: document.querySelector("#placement-intro"),
  placementTest: document.querySelector("#placement-test"),
  placementResult: document.querySelector("#placement-result"),
  placementStartButton: document.querySelector("#placement-start-button"),
  placementSkipButton: document.querySelector("#placement-skip-button"),
  placementCount: document.querySelector("#placement-count"),
  placementProgressFill: document.querySelector("#placement-progress-fill"),
  placementStageLabel: document.querySelector("#placement-stage-label"),
  placementSentence: document.querySelector("#placement-sentence"),
  placementForm: document.querySelector("#placement-form"),
  placementInput: document.querySelector("#placement-input"),
  placementFeedback: document.querySelector("#placement-feedback"),
  placementResultMark: document.querySelector("#placement-result-mark"),
  placementResultTitle: document.querySelector("#placement-result-title"),
  placementResultDescription: document.querySelector("#placement-result-description"),
  placementCorrect: document.querySelector("#placement-correct"),
  placementUseButton: document.querySelector("#placement-use-button"),
  loginModal: document.querySelector("#login-modal"),
  loginForm: document.querySelector("#login-form"),
  loginName: document.querySelector("#login-name"),
  loginCourse: document.querySelector("#login-course"),
  loginGrade: document.querySelector("#login-grade"),
  loginGradeLabel: document.querySelector("#login-grade-label"),
  loginFeedback: document.querySelector("#login-feedback"),
  guestButton: document.querySelector("#guest-button"),
  accountModal: document.querySelector("#account-modal"),
  accountCloseButton: document.querySelector("#account-close-button"),
  accountAvatar: document.querySelector("#account-avatar"),
  accountSummary: document.querySelector("#account-summary"),
  accountLevel: document.querySelector("#account-level"),
  accountXp: document.querySelector("#account-xp"),
  accountCoins: document.querySelector("#account-coins"),
  switchUserButton: document.querySelector("#switch-user-button"),
  rewardsModal: document.querySelector("#rewards-modal"),
  rewardsCloseButton: document.querySelector("#rewards-close-button"),
  rewardLevel: document.querySelector("#reward-level"),
  rewardRank: document.querySelector("#reward-rank"),
  rewardNext: document.querySelector("#reward-next"),
  dailyRewardButton: document.querySelector("#daily-reward-button"),
  dailyRewardCopy: document.querySelector("#daily-reward-copy"),
  badgeGrid: document.querySelector("#badge-grid")
};

function loadCurrentUser() {
  try {
    const saved = JSON.parse(localStorage.getItem("wordPopCurrentUser") || "null");
    return saved && saved.id && saved.name ? saved : null;
  } catch (error) {
    return null;
  }
}

function userStorageKey(prefix, user) {
  return `${prefix}:${user?.id || "guest"}`;
}

function loadProfile(user) {
  try {
    const userValue = localStorage.getItem(userStorageKey("wordPopProfile", user));
    const legacyValue = localStorage.getItem("wordPopProfile");
    const saved = JSON.parse(userValue || legacyValue || "null");
    return saved && Number.isInteger(saved.stage) && saved.stage >= 1 && saved.stage <= 5
      ? saved
      : null;
  } catch (error) {
    return null;
  }
}

function defaultProgress() {
  return {
    xp: 0,
    coins: 0,
    correct: 0,
    speaking: 0,
    mockCompleted: 0,
    bestStreak: 0,
    dailyClaimed: null
  };
}

function loadProgress(user) {
  try {
    const saved = JSON.parse(localStorage.getItem(userStorageKey("wordPopProgress", user)) || "null");
    return saved ? { ...defaultProgress(), ...saved } : defaultProgress();
  } catch (error) {
    return defaultProgress();
  }
}

const initialUser = loadCurrentUser();
const rankTitles = ["新手学习者", "坚持练习者", "词汇探索者", "表达进阶者", "口语挑战者", "英语达人"];
const achievementDefinitions = [
  { id: "first", icon: "★", name: "第一步", detail: "完成 1 题", check: (progress) => progress.correct >= 1 },
  { id: "ten", icon: "10", name: "小试牛刀", detail: "答对 10 题", check: (progress) => progress.correct >= 10 },
  { id: "speaker", icon: "●", name: "敢于开口", detail: "完成 5 次口语", check: (progress) => progress.speaking >= 5 },
  { id: "mock", icon: "✦", name: "模拟考生", detail: "完成模拟口试", check: (progress) => progress.mockCompleted >= 1 },
  { id: "streak", icon: "⚡", name: "连续高手", detail: "达到 7 连胜", check: (progress) => progress.bestStreak >= 7 },
  { id: "level5", icon: "⑤", name: "进阶达人", detail: "升到 5 级", check: (progress) => levelFromXp(progress.xp) >= 5 }
];

function xpFloorForLevel(level) {
  return 50 * (level - 1) * level;
}

function levelFromXp(xp) {
  let level = 1;
  while (level < 20 && xp >= xpFloorForLevel(level + 1)) level += 1;
  return level;
}

let state = {
  mode: "fill",
  user: initialUser,
  course: initialUser?.course || "ielts",
  primaryGrade: Number.parseInt(initialUser?.grade || "3", 10),
  profile: loadProfile(initialUser),
  progress: loadProgress(initialUser),
  score: 0,
  streak: 0,
  best: Number.parseInt(localStorage.getItem("wordPopBest") || "0", 10),
  completed: 0,
  current: null,
  queue: [],
  questionNumber: 0,
  usedHint: false,
  resolved: false,
  missedCurrent: false,
  speechScored: false,
  isListening: false,
  recognition: null,
  placementIndex: 0,
  placementAnswers: [],
  placementResultStage: 3,
  mockScenario: null,
  mockIndex: 0,
  mockResponses: [],
  mockRecognition: null,
  mockScored: false
};

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
}

function activeStage() {
  const selected = elements.difficulty.value;
  if (state.course === "primary") return Number.parseInt(selected, 10) || state.primaryGrade;
  return selected === "auto" ? (state.profile?.stage || 3) : Number.parseInt(selected, 10);
}

function filteredQuestions() {
  const stage = activeStage();
  if (state.course === "primary") {
    return xiangShaoQuestions.filter((question) => question.grade === stage);
  }
  return questionBank.filter((question) => question.stage === stage);
}

function refillQueue() {
  const previous = state.current;
  state.queue = shuffle(filteredQuestions());
  if (previous && state.queue.length > 1 && state.queue[0] === previous) {
    [state.queue[0], state.queue[1]] = [state.queue[1], state.queue[0]];
  }
}

function fullSentence(question) {
  const afterSeparator = /^[.,!?;:]/.test(question.after) ? "" : " ";
  return `${question.before} ${question.answer}${afterSeparator}${question.after}`;
}

function makeBlank(word) {
  return "_".repeat(Math.max(4, Math.min(word.length, 10)));
}

function renderFillSentence(question, reveal = false) {
  const answer = reveal ? question.answer : makeBlank(question.answer);
  const afterSeparator = /^[.,!?;:]/.test(question.after) ? "" : " ";
  elements.sentence.replaceChildren(
    document.createTextNode(`${question.before} `),
    Object.assign(document.createElement("span"), { className: "blank-word", textContent: answer }),
    document.createTextNode(`${afterSeparator}${question.after}`)
  );
}

function clearResultStyles() {
  elements.inputShell.classList.remove("success", "error", "shake");
  elements.feedback.className = "feedback";
  elements.inputStatus.textContent = "";
}

function updateStats() {
  elements.score.textContent = state.score;
  elements.streak.textContent = state.streak;
  elements.best.textContent = state.best;
  elements.completed.textContent = state.completed;
}

function updateBest() {
  if (state.streak > state.best) {
    state.best = state.streak;
    localStorage.setItem("wordPopBest", String(state.best));
  }
  if (state.streak > state.progress.bestStreak) {
    state.progress.bestStreak = state.streak;
    saveProgress();
    updateRewardsUI();
  }
}

function saveCurrentUser() {
  if (state.user) localStorage.setItem("wordPopCurrentUser", JSON.stringify(state.user));
}

function saveProgress() {
  localStorage.setItem(userStorageKey("wordPopProgress", state.user), JSON.stringify(state.progress));
}

function rankForLevel(level) {
  return rankTitles[Math.min(rankTitles.length - 1, Math.floor((level - 1) / 2))];
}

function updateUserUI() {
  const name = state.user?.name || "登录";
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  elements.userName.textContent = name;
  elements.userAvatar.textContent = initial;
  elements.accountAvatar.textContent = initial;
  elements.accountSummary.textContent = state.user?.guest
    ? "游客档案 · 数据仅保存在当前浏览器"
    : `${name} · ${state.course === "ielts" ? "IELTS 6.5 路线" : `湘少版${state.primaryGrade}年级`}`;
}

function renderAchievementBadges() {
  const cards = achievementDefinitions.map((definition) => {
    const unlocked = definition.check(state.progress);
    const card = document.createElement("div");
    card.className = `achievement${unlocked ? " unlocked" : ""}`;
    const icon = document.createElement("span");
    icon.textContent = definition.icon;
    const name = document.createElement("strong");
    name.textContent = definition.name;
    const detail = document.createElement("small");
    detail.textContent = unlocked ? "已解锁" : definition.detail;
    card.replaceChildren(icon, name, detail);
    return card;
  });
  elements.badgeGrid.replaceChildren(...cards);
}

function updateRewardsUI() {
  const level = levelFromXp(state.progress.xp);
  const currentFloor = xpFloorForLevel(level);
  const nextFloor = xpFloorForLevel(level + 1);
  const levelXp = state.progress.xp - currentFloor;
  const needed = nextFloor - currentFloor;
  const percentage = Math.min(100, (levelXp / needed) * 100);
  const rank = rankForLevel(level);
  elements.learnerLevel.textContent = level;
  elements.xpTitle.textContent = rank;
  elements.xpCount.textContent = `${levelXp} / ${needed} XP`;
  elements.xpFill.style.width = `${percentage}%`;
  elements.coinValue.textContent = state.progress.coins;
  elements.accountLevel.textContent = level;
  elements.accountXp.textContent = state.progress.xp;
  elements.accountCoins.textContent = state.progress.coins;
  elements.rewardLevel.textContent = level;
  elements.rewardRank.textContent = rank;
  elements.rewardNext.textContent = `距离下一级还需 ${Math.max(0, nextFloor - state.progress.xp)} XP`;
  const today = new Date().toISOString().slice(0, 10);
  const claimed = state.progress.dailyClaimed === today;
  elements.dailyRewardButton.disabled = claimed;
  elements.dailyRewardCopy.textContent = claimed ? "今天已领取，明天再来" : "领取 20 金币 + 10 XP";
  renderAchievementBadges();
}

function awardProgress(xp, coins, activity) {
  const previousLevel = levelFromXp(state.progress.xp);
  state.progress.xp += xp;
  state.progress.coins += coins;
  if (activity === "correct") state.progress.correct += 1;
  if (activity === "speaking") state.progress.speaking += 1;
  if (activity === "mock") state.progress.mockCompleted += 1;
  const newLevel = levelFromXp(state.progress.xp);
  if (newLevel > previousLevel) {
    const bonus = 30 * (newLevel - previousLevel);
    state.progress.coins += bonus;
    showToast(`升级到 Lv.${newLevel}！奖励 ${bonus} 金币`);
  }
  saveProgress();
  updateRewardsUI();
}

function updateProfileUI() {
  if (state.course === "primary") {
    const grade = state.primaryGrade;
    elements.routeGoal.textContent = `G${grade}`;
    elements.routeGoalLabel.textContent = "GRADE";
    elements.routeLabel.textContent = "湘少版同步拓展";
    elements.profileLevel.textContent = `${primaryStageMeta[grade].name} · 原创练习`;
    elements.profileDistance.textContent = primaryStageMeta[grade].subtitle;
    elements.routeProgressFill.style.width = `${(grade - 2) * 25}%`;
    elements.placementOpenButton.textContent = "切换年级";
    return;
  }

  elements.routeGoal.textContent = "6.5";
  elements.routeGoalLabel.textContent = "GOAL";
  elements.routeLabel.textContent = "IELTS 学习路线";
  if (!state.profile) {
    elements.profileLevel.textContent = "等待能力测试";
    elements.profileDistance.textContent = "完成测试后匹配起点";
    elements.routeProgressFill.style.width = "0%";
    elements.placementOpenButton.textContent = "能力测试";
    return;
  }

  const stage = state.profile.stage;
  elements.profileLevel.textContent = `L${stage} · ${stageMeta[stage].name}`;
  elements.profileDistance.textContent = stage < 4
    ? `距离 6.5 还有 ${4 - stage} 级`
    : stage === 4 ? "已到达目标练习级别" : "已进入 7+ 冲刺";
  elements.routeProgressFill.style.width = `${Math.min(100, stage * 25)}%`;
  elements.placementOpenButton.textContent = "重新测试";
}

function saveProfile(stage, source, correct = null) {
  state.profile = {
    stage,
    goal: "ielts-6.5",
    source,
    correct,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(userStorageKey("wordPopProfile", state.user), JSON.stringify(state.profile));
  updateProfileUI();
}

function showPlacementView(view) {
  elements.placementIntro.hidden = view !== "intro";
  elements.placementTest.hidden = view !== "test";
  elements.placementResult.hidden = view !== "result";
}

function openPlacement() {
  if (state.course === "primary") {
    elements.difficulty.focus();
    showToast("请在右上角选择三至六年级");
    return;
  }
  showPlacementView("intro");
  elements.placementCloseButton.hidden = !state.profile;
  elements.placementModal.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => elements.placementStartButton.focus());
}

function closePlacement() {
  if (!state.profile) return;
  elements.placementModal.hidden = true;
  document.body.classList.remove("modal-open");
  elements.placementOpenButton.focus();
}

function renderPlacementQuestion() {
  const question = placementQuestions[state.placementIndex];
  const afterSeparator = /^[.,!?;:]/.test(question.after) ? "" : " ";
  const blank = document.createElement("span");
  blank.className = "placement-blank";
  blank.textContent = "_____";
  elements.placementSentence.replaceChildren(
    document.createTextNode(`${question.before} `),
    blank,
    document.createTextNode(`${afterSeparator}${question.after}`)
  );
  elements.placementCount.textContent = `${state.placementIndex + 1} / ${placementQuestions.length}`;
  elements.placementProgressFill.style.width = `${((state.placementIndex + 1) / placementQuestions.length) * 100}%`;
  elements.placementStageLabel.textContent = stageMeta[question.stage].testLabel;
  elements.placementInput.value = "";
  elements.placementFeedback.textContent = "";
  requestAnimationFrame(() => elements.placementInput.focus());
}

function startPlacement() {
  state.placementIndex = 0;
  state.placementAnswers = [];
  showPlacementView("test");
  renderPlacementQuestion();
}

function finishPlacement() {
  const correct = state.placementAnswers.filter(Boolean).length;
  const stage = correct >= 11 ? 5 : correct >= 9 ? 4 : correct >= 6 ? 3 : correct >= 3 ? 2 : 1;
  state.placementResultStage = stage;
  elements.placementResultMark.textContent = `L${stage}`;
  elements.placementResultTitle.textContent = stageMeta[stage].name;
  elements.placementResultDescription.textContent = stageMeta[stage].description;
  elements.placementCorrect.textContent = `${correct} / ${placementQuestions.length}`;
  showPlacementView("result");
  requestAnimationFrame(() => elements.placementUseButton.focus());
}

function usePlacementResult() {
  const correct = state.placementAnswers.filter(Boolean).length;
  saveProfile(state.placementResultStage, "placement", correct);
  elements.difficulty.value = "auto";
  elements.placementModal.hidden = true;
  document.body.classList.remove("modal-open");
  state.queue = [];
  state.questionNumber = 0;
  showToast(`已匹配到 L${state.profile.stage} · ${stageMeta[state.profile.stage].name}`);
  nextQuestion();
}

function skipPlacement() {
  saveProfile(3, "skipped");
  elements.difficulty.value = "auto";
  elements.placementModal.hidden = true;
  document.body.classList.remove("modal-open");
  state.queue = [];
  state.questionNumber = 0;
  showToast("已从 L3 · 目标 5.5 开始");
  nextQuestion();
}

function setupFillQuestion() {
  elements.promptWrap.hidden = false;
  elements.eyebrow.textContent = "Fill in the missing word";
  elements.guide.textContent = `请在下方输入缺失的 ${state.current.answer.length} 个字母单词`;
  elements.form.hidden = false;
  elements.fillActions.hidden = false;
  elements.speakingPractice.hidden = true;
  elements.mockPractice.hidden = true;
  elements.hintBox.hidden = true;
  elements.keyboardTip.innerHTML = "按 <kbd>Enter</kbd> 检查答案，再按一次进入下一题";
  elements.input.value = "";
  elements.input.disabled = false;
  elements.input.placeholder = "Type the word here…";
  elements.submit.innerHTML = "检查答案 <span aria-hidden=\"true\">→</span>";
  elements.hintButton.disabled = false;
  elements.hintButton.innerHTML = '<span aria-hidden="true">💡</span> 查看提示';
  elements.skipButton.textContent = "跳过此题";
  elements.feedback.textContent = "";
  clearResultStyles();
  renderFillSentence(state.current);
  requestAnimationFrame(() => elements.input.focus());
}

function setupSpeakingQuestion() {
  elements.promptWrap.hidden = false;
  elements.eyebrow.textContent = "Listen · Speak · Improve";
  elements.sentence.textContent = fullSentence(state.current);
  elements.guide.textContent = state.current.translation;
  elements.form.hidden = true;
  elements.fillActions.hidden = true;
  elements.hintBox.hidden = true;
  elements.speakingPractice.hidden = false;
  elements.mockPractice.hidden = true;
  elements.keyboardTip.textContent = "先听示范，再用自然语速朗读完整句子";
  elements.speechScore.className = "speech-score";
  elements.speechScore.querySelector("strong").textContent = "--";
  elements.recordButton.classList.remove("listening");
  elements.recordLabel.textContent = "开始跟读";
  elements.recordButton.disabled = !speechRecognitionAvailable;
  elements.speechStatus.className = "speech-status";
  elements.speechStatus.textContent = "点击按钮，用自然语速读出上面的完整句子";
  elements.transcriptBox.hidden = true;
  elements.transcriptText.textContent = "";
  elements.wordFeedback.replaceChildren();
  elements.speechNextButton.innerHTML = "换一句 <span aria-hidden=\"true\">→</span>";
  elements.browserNote.hidden = speechRecognitionAvailable;
  if (!speechRecognitionAvailable) {
    elements.browserNote.textContent = SpeechRecognition && !window.isSecureContext
      ? "手机口语识别需要 HTTPS 安全连接；当前局域网地址可使用填词和示范朗读。"
      : "当前浏览器不支持语音识别。请使用最新版 Chrome 或 Edge。";
  }
}

function configureLevelOptions() {
  const options = state.course === "ielts"
    ? [
      ["auto", "适合我的级别"], ["1", "L1 · 基础起步"], ["2", "L2 · 雅思入门"],
      ["3", "L3 · 目标 5.5"], ["4", "L4 · 目标 6.5"], ["5", "L5 · 冲刺 7+"]
    ]
    : [["3", "三年级"], ["4", "四年级"], ["5", "五年级"], ["6", "六年级"]];
  const optionNodes = options.map(([value, label]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    return option;
  });
  elements.difficulty.replaceChildren(...optionNodes);
  elements.difficulty.value = state.course === "ielts" ? "auto" : String(state.primaryGrade);
}

function setCourse(course, options = {}) {
  const { persist = true, announce = true } = options;
  state.course = course;
  if (course === "primary" && state.mode === "mock") state.mode = "fill";
  elements.courseButtons.forEach((button) => {
    const active = button.dataset.course === course;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  elements.mockModeButton.hidden = course !== "ielts";
  elements.modeButtons.forEach((button) => {
    const active = button.dataset.mode === state.mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  elements.brandSubtitle.textContent = course === "ielts"
    ? "你的 IELTS 6.5 练习路线"
    : "湘少版小学英语同步拓展";
  configureLevelOptions();
  if (state.user && persist) {
    state.user.course = course;
    state.user.grade = state.primaryGrade;
    saveCurrentUser();
  }
  state.queue = [];
  state.questionNumber = 0;
  updateProfileUI();
  updateUserUI();
  if (announce) showToast(course === "ielts" ? "已进入 IELTS 学习路线" : "已进入湘少版小学同步练习");
  if (state.mode === "mock") setupMockPractice();
  else nextQuestion();
}

function nextQuestion() {
  stopListening();
  if (state.queue.length === 0) refillQueue();
  state.current = state.queue.shift();
  state.questionNumber += 1;
  state.usedHint = false;
  state.resolved = false;
  state.missedCurrent = false;
  state.speechScored = false;

  if (state.course === "primary") {
    const grade = state.current.grade;
    elements.number.textContent = `第 ${state.questionNumber} 题 · ${state.current.unit}`;
    elements.badge.textContent = `G${grade} · ${state.current.term}`;
    elements.badge.className = `badge ${grade <= 4 ? "easy" : "medium"}`;
  } else {
    const stage = state.current.stage;
    const badgeClass = stage <= 2 ? "easy" : stage === 3 ? "medium" : "hard";
    elements.number.textContent = `第 ${state.questionNumber} 题 · ${state.current.topic}`;
    elements.badge.textContent = stageMeta[stage].badge;
    elements.badge.className = `badge ${badgeClass}`;
  }
  if (state.mode === "fill") setupFillQuestion();
  else setupSpeakingQuestion();
  updateStats();
}

function setMode(mode) {
  if (mode === state.mode) return;
  stopListening();
  state.mode = mode;
  state.queue = [];
  state.questionNumber = 0;
  elements.modeButtons.forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const labels = { fill: "已切换到填词练习", speak: "已切换到口语练习", mock: "已进入 IELTS 模拟口试" };
  showToast(labels[mode]);
  if (mode === "mock") setupMockPractice();
  else nextQuestion();
}

function normalizeAnswer(value) {
  return value.trim().toLowerCase().replace(/[.!?,;:'\"“”‘’]/g, "");
}

function normalizeSpeech(value) {
  return value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveCorrect() {
  state.resolved = true;
  state.completed += 1;
  state.streak += 1;
  const earned = Math.max(5, 10 + Math.min(state.streak - 1, 5) * 2 - (state.usedHint ? 3 : 0));
  state.score += earned;
  updateBest();
  awardProgress(10, 3, "correct");

  elements.input.disabled = true;
  elements.inputShell.classList.remove("error");
  elements.inputShell.classList.add("success");
  elements.inputStatus.textContent = "✓";
  elements.feedback.className = "feedback success";
  elements.feedback.textContent = `答对了！+${earned} 分 · ${state.current.translation}`;
  elements.submit.innerHTML = "下一题 <span aria-hidden=\"true\">→</span>";
  elements.hintButton.disabled = true;
  elements.skipButton.textContent = "下一题";
  renderFillSentence(state.current, true);
  updateStats();
}

function showIncorrect() {
  if (!state.missedCurrent) {
    state.streak = 0;
    state.missedCurrent = true;
  }
  elements.inputShell.classList.remove("success", "shake");
  void elements.inputShell.offsetWidth;
  elements.inputShell.classList.add("error", "shake");
  elements.inputStatus.textContent = "×";
  elements.feedback.className = "feedback error";
  elements.feedback.textContent = "还差一点，再检查一下拼写吧。";
  updateStats();
  elements.input.select();
}

function skipQuestion() {
  if (state.resolved) {
    nextQuestion();
    return;
  }

  state.resolved = true;
  state.completed += 1;
  state.streak = 0;
  elements.input.value = state.current.answer;
  elements.input.disabled = true;
  elements.inputShell.classList.add("error");
  elements.inputStatus.textContent = "!";
  elements.feedback.className = "feedback error";
  elements.feedback.textContent = `正确答案是 ${state.current.answer} · ${state.current.translation}`;
  elements.submit.innerHTML = "下一题 <span aria-hidden=\"true\">→</span>";
  elements.hintButton.disabled = true;
  elements.skipButton.textContent = "下一题";
  renderFillSentence(state.current, true);
  updateStats();
}

function showHint() {
  if (state.resolved) return;
  state.usedHint = true;
  const answer = state.current.answer;
  const edgeHint = answer.length > 5
    ? `首字母是 “${answer[0].toUpperCase()}”，末字母是 “${answer.at(-1).toUpperCase()}”`
    : `首字母是 “${answer[0].toUpperCase()}”`;
  elements.hintText.textContent = `${state.current.hint} ${edgeHint}，共 ${answer.length} 个字母。`;
  elements.hintBox.hidden = false;
  elements.hintButton.innerHTML = '<span aria-hidden="true">💡</span> 提示已显示';
  elements.input.focus();
}

function speakSentence() {
  if (!("speechSynthesis" in window)) {
    showToast("当前浏览器不支持语音朗读");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(fullSentence(state.current));
  utterance.lang = "en-US";
  utterance.rate = 0.86;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
  showToast("正在播放美式英语示范");
}

function alignWords(expectedWords, spokenWords) {
  const rows = expectedWords.length + 1;
  const columns = spokenWords.length + 1;
  const matrix = Array.from({ length: rows }, () => Array(columns).fill(0));
  for (let row = 0; row < rows; row += 1) matrix[row][0] = row;
  for (let column = 0; column < columns; column += 1) matrix[0][column] = column;

  for (let row = 1; row < rows; row += 1) {
    for (let column = 1; column < columns; column += 1) {
      const substitution = matrix[row - 1][column - 1]
        + (expectedWords[row - 1] === spokenWords[column - 1] ? 0 : 1);
      matrix[row][column] = Math.min(
        substitution,
        matrix[row - 1][column] + 1,
        matrix[row][column - 1] + 1
      );
    }
  }

  const operations = [];
  let row = expectedWords.length;
  let column = spokenWords.length;
  while (row > 0 || column > 0) {
    if (
      row > 0
      && column > 0
      && expectedWords[row - 1] === spokenWords[column - 1]
      && matrix[row][column] === matrix[row - 1][column - 1]
    ) {
      operations.push({ type: "match", word: expectedWords[row - 1] });
      row -= 1;
      column -= 1;
    } else if (
      row > 0
      && column > 0
      && matrix[row][column] === matrix[row - 1][column - 1] + 1
    ) {
      operations.push({ type: "substitute", word: expectedWords[row - 1], heard: spokenWords[column - 1] });
      row -= 1;
      column -= 1;
    } else if (row > 0 && matrix[row][column] === matrix[row - 1][column] + 1) {
      operations.push({ type: "missing", word: expectedWords[row - 1] });
      row -= 1;
    } else {
      operations.push({ type: "extra", word: spokenWords[column - 1] });
      column -= 1;
    }
  }

  return { distance: matrix[expectedWords.length][spokenWords.length], operations: operations.reverse() };
}

function renderWordFeedback(operations) {
  const fragments = [];
  operations.forEach((operation) => {
    if (operation.type === "substitute") {
      const expected = document.createElement("span");
      expected.className = "missed";
      expected.textContent = operation.word;
      expected.title = `听成了 ${operation.heard}`;
      fragments.push(expected);
      return;
    }
    const word = document.createElement("span");
    word.textContent = operation.word;
    if (operation.type === "missing") word.className = "missed";
    if (operation.type === "extra") word.className = "extra";
    fragments.push(word);
  });
  elements.wordFeedback.replaceChildren(...fragments);
}

function evaluateSpeech(transcript) {
  const expectedWords = normalizeSpeech(fullSentence(state.current)).split(" ").filter(Boolean);
  const spokenWords = normalizeSpeech(transcript).split(" ").filter(Boolean);
  const comparison = alignWords(expectedWords, spokenWords);
  const accuracy = Math.max(
    0,
    Math.round((1 - comparison.distance / Math.max(expectedWords.length, spokenWords.length, 1)) * 100)
  );

  elements.speechScore.querySelector("strong").textContent = `${accuracy}%`;
  elements.speechScore.className = `speech-score ${accuracy >= 90 ? "good" : accuracy >= 70 ? "okay" : "retry"}`;
  renderWordFeedback(comparison.operations);

  if (accuracy >= 70) {
    elements.speechStatus.className = "speech-status success";
    elements.speechStatus.textContent = accuracy >= 90
      ? "很棒！节奏和内容都很清楚。"
      : "已经很接近了，注意标红的单词。";
    elements.speechNextButton.innerHTML = "下一句 <span aria-hidden=\"true\">→</span>";

    if (!state.speechScored) {
      const earned = accuracy >= 90 ? 15 : accuracy >= 80 ? 12 : 10;
      state.score += earned;
      state.completed += 1;
      if (!state.missedCurrent && accuracy >= 85) state.streak += 1;
      else state.streak = 0;
      state.speechScored = true;
      state.resolved = true;
      updateBest();
      awardProgress(15, 5, "speaking");
      updateStats();
      showToast(`口语练习完成，+${earned} 分`);
    }
  } else {
    if (!state.missedCurrent) {
      state.streak = 0;
      state.missedCurrent = true;
      updateStats();
    }
    elements.speechStatus.className = "speech-status error";
    elements.speechStatus.textContent = "再试一次吧：先听示范，再放慢一点朗读。";
  }
}

function resetRecordingButton() {
  state.isListening = false;
  elements.recordButton.classList.remove("listening");
  elements.recordLabel.textContent = "再读一次";
}

function stopListening() {
  if (state.recognition && state.isListening) state.recognition.stop();
  state.isListening = false;
  state.recognition = null;
  elements.recordButton.classList.remove("listening");
}

function startListening() {
  if (!speechRecognitionAvailable) {
    elements.speechStatus.className = "speech-status error";
    elements.speechStatus.textContent = window.isSecureContext
      ? "当前浏览器不支持语音识别。"
      : "口语识别需要 HTTPS 安全连接。";
    return;
  }
  if (state.isListening && state.recognition) {
    state.recognition.stop();
    return;
  }

  window.speechSynthesis?.cancel();
  const recognition = new SpeechRecognition();
  state.recognition = recognition;
  recognition.lang = "en-US";
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;
  let finalTranscript = "";
  let evaluated = false;

  recognition.onstart = () => {
    state.isListening = true;
    elements.recordButton.classList.add("listening");
    elements.recordLabel.textContent = "正在听…";
    elements.speechStatus.className = "speech-status";
    elements.speechStatus.textContent = "请开始朗读，读完后稍等一下";
    elements.transcriptBox.hidden = false;
    elements.transcriptText.textContent = "…";
    elements.wordFeedback.replaceChildren();
  };

  recognition.onresult = (event) => {
    let interimTranscript = "";
    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      const resultText = event.results[index][0].transcript;
      if (event.results[index].isFinal) finalTranscript += resultText;
      else interimTranscript += resultText;
    }
    const heard = (finalTranscript || interimTranscript).trim();
    elements.transcriptText.textContent = heard || "…";
    if (finalTranscript && !evaluated) {
      evaluated = true;
      evaluateSpeech(finalTranscript);
    }
  };

  recognition.onerror = (event) => {
    const messages = {
      "not-allowed": "麦克风权限未开启，请在浏览器设置中允许访问麦克风。",
      "audio-capture": "没有检测到可用的麦克风。",
      "no-speech": "没有听到声音，请靠近麦克风再试一次。",
      network: "语音识别服务暂时不可用，请检查网络后重试。"
    };
    elements.speechStatus.className = "speech-status error";
    elements.speechStatus.textContent = messages[event.error] || "识别没有成功，请再试一次。";
  };

  recognition.onend = () => {
    resetRecordingButton();
    if (!finalTranscript && elements.transcriptText.textContent === "…") {
      elements.transcriptBox.hidden = true;
    }
  };

  try {
    recognition.start();
  } catch (error) {
    resetRecordingButton();
    elements.speechStatus.className = "speech-status error";
    elements.speechStatus.textContent = "麦克风正在启动，请稍后再试。";
  }
}

function initializeMockScenarios() {
  const options = mockScenarios.map((scenario) => {
    const option = document.createElement("option");
    option.value = scenario.id;
    option.textContent = `${scenario.title} · ${scenario.titleZh}`;
    return option;
  });
  elements.mockScenarioSelect.replaceChildren(...options);
  elements.mockMicButton.disabled = !speechRecognitionAvailable;
}

function setupMockPractice() {
  stopListening();
  elements.promptWrap.hidden = true;
  elements.form.hidden = true;
  elements.fillActions.hidden = true;
  elements.hintBox.hidden = true;
  elements.speakingPractice.hidden = true;
  elements.mockPractice.hidden = false;
  elements.number.textContent = "IELTS Speaking · 模拟口试";
  elements.badge.textContent = "PART 1–3";
  elements.badge.className = "badge hard";
  elements.keyboardTip.textContent = "回答越完整，练习反馈越有参考价值";
  elements.mockSetup.hidden = false;
  elements.mockSession.hidden = true;
  elements.mockResult.hidden = true;
}

function addMockBubble(role, text) {
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${role}`;
  const label = document.createElement("span");
  label.textContent = role === "examiner" ? "Examiner" : "You";
  const content = document.createElement("div");
  content.textContent = text;
  bubble.replaceChildren(label, content);
  elements.mockChat.appendChild(bubble);
  elements.mockChat.scrollTop = elements.mockChat.scrollHeight;
}

function currentMockPrompt() {
  return state.mockScenario?.prompts[state.mockIndex] || null;
}

function speakMockQuestion() {
  const prompt = currentMockPrompt();
  if (!prompt || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(prompt.question);
  utterance.lang = "en-GB";
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}

function renderMockQuestion() {
  const prompt = currentMockPrompt();
  if (!prompt) return;
  elements.mockPartBadge.textContent = `PART ${prompt.part}`;
  elements.mockQuestionCount.textContent = `${state.mockIndex + 1} / ${state.mockScenario.prompts.length}`;
  elements.mockProgressFill.style.width = `${((state.mockIndex + 1) / state.mockScenario.prompts.length) * 100}%`;
  addMockBubble("examiner", prompt.question);
  elements.mockResponseInput.value = "";
  elements.mockFeedback.textContent = prompt.cueCard
    ? "Part 2 建议尽量完整展开；本练习不设强制计时。"
    : `建议至少回答 ${prompt.minWords} 个单词。`;
  elements.mockResponseInput.focus();
  speakMockQuestion();
}

function startMockExam() {
  state.mockScenario = mockScenarios.find((scenario) => scenario.id === elements.mockScenarioSelect.value)
    || mockScenarios[0];
  state.mockIndex = 0;
  state.mockResponses = [];
  state.mockScored = false;
  elements.mockSetup.hidden = true;
  elements.mockSession.hidden = false;
  elements.mockResult.hidden = true;
  elements.mockChat.replaceChildren();
  renderMockQuestion();
}

function mockWordList(text) {
  return normalizeSpeech(text).split(" ").filter(Boolean);
}

function finishMockExam() {
  const responses = state.mockResponses;
  const totalWords = responses.reduce((sum, response) => sum + response.words.length, 0);
  const completion = Math.round(
    responses.reduce((sum, response) => sum + Math.min(1, response.words.length / response.minWords), 0)
      / Math.max(1, responses.length) * 100
  );
  const allWords = responses.flatMap((response) => response.words);
  const uniqueWords = new Set(allWords);
  const diversity = allWords.length ? uniqueWords.size / allWords.length : 0;
  const vocabulary = Math.min(100, Math.round(35 + diversity * 95 + Math.min(15, totalWords / 18)));
  const connectorPattern = /\b(because|however|although|also|therefore|while|for example|for instance|on the other hand|so)\b/gi;
  const connectorCount = responses.reduce((sum, response) => sum + (response.text.match(connectorPattern) || []).length, 0);
  const developedAnswers = responses.filter((response) => response.words.length >= response.minWords * 0.7).length;
  const coherence = Math.min(100, Math.round(40 + connectorCount * 6 + developedAnswers * 5));
  const tips = [];
  if (completion < 70) tips.push("尝试加入原因、例子和个人感受，把答案展开得更完整。");
  if (vocabulary < 70) tips.push("减少重复词，准备教育、科技、环境等话题的同义表达。");
  if (coherence < 70) tips.push("使用 because、however、for example 等连接词组织观点。");
  if (tips.length === 0) tips.push("回答结构已经比较完整，下一步可以关注语法准确性和自然停顿。");

  elements.mockCompletionScore.textContent = completion;
  elements.mockVocabularyScore.textContent = vocabulary;
  elements.mockCoherenceScore.textContent = coherence;
  elements.mockResultCopy.textContent = `你完成了 ${responses.length} 个问题，共表达 ${totalWords} 个单词。`;
  elements.mockTips.textContent = tips.join(" ");
  elements.mockSession.hidden = true;
  elements.mockResult.hidden = false;
  if (!state.mockScored) {
    state.mockScored = true;
    state.completed += 1;
    state.score += 50;
    awardProgress(50, 20, "mock");
    updateStats();
  }
}

function submitMockResponse() {
  const text = elements.mockResponseInput.value.trim();
  const words = mockWordList(text);
  if (words.length < 3) {
    elements.mockFeedback.textContent = "请至少用一个完整英语句子回答。";
    elements.mockResponseInput.focus();
    return;
  }
  const prompt = currentMockPrompt();
  state.mockResponses.push({ text, words, minWords: prompt.minWords, part: prompt.part });
  addMockBubble("candidate", text);
  state.mockIndex += 1;
  if (state.mockIndex >= state.mockScenario.prompts.length) finishMockExam();
  else renderMockQuestion();
}

function startMockListening() {
  if (!speechRecognitionAvailable) {
    elements.mockFeedback.textContent = window.isSecureContext
      ? "当前浏览器不支持语音识别，可以改用键盘回答。"
      : "语音回答需要 HTTPS 安全连接。";
    return;
  }
  if (state.mockRecognition) {
    state.mockRecognition.stop();
    return;
  }
  const recognition = new SpeechRecognition();
  state.mockRecognition = recognition;
  recognition.lang = "en-GB";
  recognition.interimResults = true;
  recognition.continuous = false;
  let finalText = "";
  recognition.onstart = () => {
    elements.mockMicButton.textContent = "■ 停止录音";
    elements.mockFeedback.textContent = "正在听，请自然回答问题…";
  };
  recognition.onresult = (event) => {
    let interimText = "";
    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      const text = event.results[index][0].transcript;
      if (event.results[index].isFinal) finalText += text;
      else interimText += text;
    }
    elements.mockResponseInput.value = (finalText || interimText).trim();
  };
  recognition.onerror = (event) => {
    elements.mockFeedback.textContent = event.error === "not-allowed"
      ? "麦克风权限未开启，请允许访问或改用键盘回答。"
      : "没有识别成功，请再试一次或改用键盘回答。";
  };
  recognition.onend = () => {
    state.mockRecognition = null;
    elements.mockMicButton.textContent = "● 语音回答";
    if (elements.mockResponseInput.value.trim()) elements.mockFeedback.textContent = "已转写，可以修改后提交。";
  };
  recognition.start();
}

function localUserId(name) {
  let hash = 0;
  for (const character of name.trim().toLowerCase()) {
    hash = ((hash << 5) - hash + character.codePointAt(0)) | 0;
  }
  return `learner-${Math.abs(hash)}`;
}

function openLogin() {
  elements.loginModal.hidden = false;
  document.body.classList.add("modal-open");
  elements.loginFeedback.textContent = "";
  elements.loginCourse.value = state.course;
  elements.loginGrade.value = String(state.primaryGrade);
  const primary = elements.loginCourse.value === "primary";
  elements.loginGrade.hidden = !primary;
  elements.loginGradeLabel.hidden = !primary;
  requestAnimationFrame(() => elements.loginName.focus());
}

function completeLogin(user) {
  state.user = user;
  state.course = user.course || "ielts";
  state.primaryGrade = Number.parseInt(user.grade || "3", 10);
  state.profile = loadProfile(user);
  state.progress = loadProgress(user);
  saveCurrentUser();
  elements.loginModal.hidden = true;
  document.body.classList.remove("modal-open");
  updateUserUI();
  updateRewardsUI();
  setCourse(state.course, { persist: false, announce: false });
  if (state.course === "ielts" && !state.profile) requestAnimationFrame(openPlacement);
}

function openAccount() {
  if (!state.user) {
    openLogin();
    return;
  }
  updateUserUI();
  updateRewardsUI();
  elements.accountModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeAccount() {
  elements.accountModal.hidden = true;
  document.body.classList.remove("modal-open");
}

function switchUser() {
  localStorage.removeItem("wordPopCurrentUser");
  state.user = null;
  elements.accountModal.hidden = true;
  openLogin();
}

function openRewards() {
  updateRewardsUI();
  elements.rewardsModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeRewards() {
  elements.rewardsModal.hidden = true;
  document.body.classList.remove("modal-open");
}

function claimDailyReward() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.progress.dailyClaimed === today) return;
  state.progress.dailyClaimed = today;
  awardProgress(10, 20, "daily");
  showToast("今日奖励：+10 XP，+20 金币");
}

let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 1800);
}

function resetProgress() {
  state.score = 0;
  state.streak = 0;
  state.completed = 0;
  state.questionNumber = 0;
  state.queue = [];
  showToast("本次进度已重置");
  if (state.mode === "mock") setupMockPractice();
  else nextQuestion();
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (state.resolved) {
    nextQuestion();
    return;
  }

  const answer = normalizeAnswer(elements.input.value);
  if (!answer) {
    elements.feedback.className = "feedback error";
    elements.feedback.textContent = "先输入一个单词吧。";
    elements.input.focus();
    return;
  }

  if (answer === normalizeAnswer(state.current.answer)) resolveCorrect();
  else showIncorrect();
});

elements.input.addEventListener("input", () => {
  if (!state.resolved) clearResultStyles();
  if (!state.resolved) elements.feedback.textContent = "";
});

elements.placementForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = normalizeAnswer(elements.placementInput.value);
  if (!answer) {
    elements.placementFeedback.textContent = "请输入一个英文单词后继续。";
    elements.placementInput.focus();
    return;
  }

  const question = placementQuestions[state.placementIndex];
  state.placementAnswers.push(answer === normalizeAnswer(question.answer));
  state.placementIndex += 1;
  if (state.placementIndex >= placementQuestions.length) finishPlacement();
  else renderPlacementQuestion();
});

elements.placementInput.addEventListener("input", () => {
  elements.placementFeedback.textContent = "";
});

elements.placementOpenButton.addEventListener("click", openPlacement);
elements.placementCloseButton.addEventListener("click", closePlacement);
elements.placementStartButton.addEventListener("click", startPlacement);
elements.placementSkipButton.addEventListener("click", skipPlacement);
elements.placementUseButton.addEventListener("click", usePlacementResult);
elements.placementModal.addEventListener("click", (event) => {
  if (event.target === elements.placementModal && state.profile) closePlacement();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elements.placementModal.hidden && state.profile) closePlacement();
  if (event.key === "Escape" && !elements.accountModal.hidden) closeAccount();
  if (event.key === "Escape" && !elements.rewardsModal.hidden) closeRewards();
});

elements.loginCourse.addEventListener("change", () => {
  const primary = elements.loginCourse.value === "primary";
  elements.loginGrade.hidden = !primary;
  elements.loginGradeLabel.hidden = !primary;
});

elements.loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = elements.loginName.value.trim();
  if (!name) {
    elements.loginFeedback.textContent = "请输入一个学习昵称。";
    elements.loginName.focus();
    return;
  }
  completeLogin({
    id: localUserId(name),
    name,
    guest: false,
    course: elements.loginCourse.value,
    grade: Number.parseInt(elements.loginGrade.value, 10)
  });
});

elements.guestButton.addEventListener("click", () => {
  completeLogin({
    id: "guest",
    name: "游客",
    guest: true,
    course: elements.loginCourse.value,
    grade: Number.parseInt(elements.loginGrade.value, 10)
  });
});

elements.userButton.addEventListener("click", openAccount);
elements.accountCloseButton.addEventListener("click", closeAccount);
elements.switchUserButton.addEventListener("click", switchUser);
elements.accountModal.addEventListener("click", (event) => {
  if (event.target === elements.accountModal) closeAccount();
});

elements.rewardsButton.addEventListener("click", openRewards);
elements.rewardsCloseButton.addEventListener("click", closeRewards);
elements.dailyRewardButton.addEventListener("click", claimDailyReward);
elements.rewardsModal.addEventListener("click", (event) => {
  if (event.target === elements.rewardsModal) closeRewards();
});

elements.courseButtons.forEach((button) => {
  button.addEventListener("click", () => setCourse(button.dataset.course));
});

elements.modeButtons.forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});
elements.hintButton.addEventListener("click", showHint);
elements.speakButton.addEventListener("click", speakSentence);
elements.skipButton.addEventListener("click", skipQuestion);
elements.recordButton.addEventListener("click", startListening);
elements.modelButton.addEventListener("click", speakSentence);
elements.speechNextButton.addEventListener("click", nextQuestion);
elements.mockStartButton.addEventListener("click", startMockExam);
elements.mockListenButton.addEventListener("click", speakMockQuestion);
elements.mockMicButton.addEventListener("click", startMockListening);
elements.mockSubmitButton.addEventListener("click", submitMockResponse);
elements.mockResponseInput.addEventListener("input", () => {
  elements.mockFeedback.textContent = "";
});
elements.mockRestartButton.addEventListener("click", setupMockPractice);
elements.resetButton.addEventListener("click", resetProgress);
elements.difficulty.addEventListener("change", () => {
  if (state.course === "primary") {
    state.primaryGrade = Number.parseInt(elements.difficulty.value, 10);
    if (state.user) {
      state.user.grade = state.primaryGrade;
      saveCurrentUser();
    }
    updateProfileUI();
    updateUserUI();
  }
  state.queue = [];
  state.questionNumber = 0;
  showToast(`已切换为${elements.difficulty.options[elements.difficulty.selectedIndex].text}`);
  if (state.mode === "mock") setupMockPractice();
  else nextQuestion();
});

let deferredInstallPrompt = null;
const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (!isStandalone) elements.installButton.hidden = false;
});

if (isIos && !isStandalone) elements.installButton.hidden = false;

elements.installButton.addEventListener("click", async () => {
  if (!window.isSecureContext) {
    showToast("安装与手机口语功能需要 HTTPS 地址");
    return;
  }
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice.outcome === "accepted") elements.installButton.hidden = true;
    deferredInstallPrompt = null;
    return;
  }
  if (isIos) {
    showToast("请点 Safari 分享按钮，再选“添加到主屏幕”");
    return;
  }
  showToast("请使用浏览器菜单中的“安装应用”或“添加到主屏幕”");
});

function updateNetworkStatus() {
  const offline = !navigator.onLine;
  elements.networkStatus.textContent = offline ? "● 当前离线" : "";
  elements.networkStatus.classList.toggle("offline", offline);
  if (offline) showToast("网络已断开，已缓存内容仍可使用");
}

window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);
updateNetworkStatus();

if ("serviceWorker" in navigator && window.isSecureContext) {
  navigator.serviceWorker.register("./service-worker.js").catch(() => {
    elements.networkStatus.textContent = "离线缓存未启用";
    elements.networkStatus.classList.add("offline");
  });
}

initializeMockScenarios();
updateUserUI();
updateRewardsUI();
setCourse(state.course, { persist: false, announce: false });
if (!state.user) requestAnimationFrame(openLogin);
else if (state.course === "ielts" && !state.profile) requestAnimationFrame(openPlacement);
