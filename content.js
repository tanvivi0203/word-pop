"use strict";

window.WORD_POP_CONTENT = {
  primaryStageMeta: {
    3: { name: "三年级", subtitle: "字母、问候与身边事物" },
    4: { name: "四年级", subtitle: "能力、时间与日常生活" },
    5: { name: "五年级", subtitle: "习惯、方向与生活表达" },
    6: { name: "六年级", subtitle: "时态、比较与观点表达" }
  },

  xiangShaoQuestions: [
    { before: "Hello! My", answer: "name", after: "is Mingming.", hint: "介绍自己时会说 My ___ is...", translation: "你好！我叫明明。", level: "easy", grade: 3, term: "上册", unit: "问候与姓名", topic: "自我介绍" },
    { before: "This is my", answer: "family", after: ".", hint: "爸爸、妈妈和孩子组成的家庭。", translation: "这是我的家人。", level: "easy", grade: 3, term: "上册", unit: "我的家人", topic: "家庭" },
    { before: "It is a", answer: "dog", after: ".", hint: "会汪汪叫的动物。", translation: "它是一只狗。", level: "easy", grade: 3, term: "上册", unit: "认识动物", topic: "动物" },
    { before: "Touch your", answer: "head", after: ".", hint: "身体最上面的部位。", translation: "摸摸你的头。", level: "easy", grade: 3, term: "上册", unit: "身体部位", topic: "身体" },
    { before: "The balloon is", answer: "red", after: ".", hint: "像苹果一样的颜色。", translation: "气球是红色的。", level: "easy", grade: 3, term: "下册", unit: "颜色", topic: "颜色" },
    { before: "It is seven", answer: "oclock", after: ".", hint: "表示整点时说 seven ___.", translation: "现在七点钟。", level: "easy", grade: 3, term: "下册", unit: "时间", topic: "时间" },
    { before: "There are six", answer: "pens", after: "on the desk.", hint: "用来写字的文具，复数形式。", translation: "桌上有六支钢笔。", level: "easy", grade: 3, term: "下册", unit: "数量", topic: "文具" },
    { before: "I go to school by", answer: "bus", after: ".", hint: "一种常见的公共交通工具。", translation: "我乘公交车上学。", level: "easy", grade: 3, term: "下册", unit: "交通方式", topic: "上学" },

    { before: "I can", answer: "swim", after: "in the pool.", hint: "在水中运动。", translation: "我会在泳池里游泳。", level: "easy", grade: 4, term: "上册", unit: "我会做什么", topic: "能力" },
    { before: "Do you have a", answer: "ticket", after: "?", hint: "乘车或看演出时使用的票。", translation: "你有票吗？", level: "easy", grade: 4, term: "上册", unit: "物品", topic: "出行" },
    { before: "It is very", answer: "cold", after: "today.", hint: "冬天常见的天气感受。", translation: "今天很冷。", level: "easy", grade: 4, term: "上册", unit: "天气", topic: "天气" },
    { before: "I have bread for", answer: "breakfast", after: ".", hint: "一天中的第一顿饭。", translation: "我早餐吃面包。", level: "easy", grade: 4, term: "上册", unit: "一日三餐", topic: "食物" },
    { before: "The sofa is in the living", answer: "room", after: ".", hint: "living ___ 表示客厅。", translation: "沙发在客厅里。", level: "easy", grade: 4, term: "下册", unit: "我的家", topic: "房间" },
    { before: "My favourite subject is", answer: "English", after: ".", hint: "我们正在学习的语言学科。", translation: "我最喜欢的科目是英语。", level: "easy", grade: 4, term: "下册", unit: "学校课程", topic: "学习" },
    { before: "We have music on", answer: "Monday", after: ".", hint: "一周的第一天。", translation: "我们星期一有音乐课。", level: "easy", grade: 4, term: "下册", unit: "星期", topic: "课程表" },
    { before: "The", answer: "elephant", after: "has a long nose.", hint: "有长鼻子的大型动物。", translation: "大象有一个长鼻子。", level: "easy", grade: 4, term: "下册", unit: "动物特点", topic: "动物" },

    { before: "I usually", answer: "wake", after: "up at seven.", hint: "固定搭配 ___ up，表示醒来。", translation: "我通常七点醒来。", level: "medium", grade: 5, term: "上册", unit: "日常作息", topic: "习惯" },
    { before: "My hobby is", answer: "drawing", after: "pictures.", hint: "用笔画画。", translation: "我的爱好是画画。", level: "medium", grade: 5, term: "上册", unit: "兴趣爱好", topic: "爱好" },
    { before: "Turn", answer: "left", after: "at the cinema.", hint: "与 right 相反的方向。", translation: "在电影院处左转。", level: "medium", grade: 5, term: "上册", unit: "问路", topic: "方向" },
    { before: "We eat", answer: "mooncakes", after: "at the Mid-Autumn Festival.", hint: "中秋节的传统食品，复数。", translation: "我们在中秋节吃月饼。", level: "medium", grade: 5, term: "上册", unit: "传统节日", topic: "节日" },
    { before: "He has a", answer: "fever", after: "and should rest.", hint: "体温升高、发烧。", translation: "他发烧了，应该休息。", level: "medium", grade: 5, term: "下册", unit: "健康", topic: "身体" },
    { before: "This bag is too", answer: "expensive", after: ".", hint: "价格太高。", translation: "这个包太贵了。", level: "medium", grade: 5, term: "下册", unit: "购物", topic: "价格" },
    { before: "The leaves turn yellow in", answer: "autumn", after: ".", hint: "树叶变黄的季节。", translation: "秋天树叶变黄。", level: "medium", grade: 5, term: "下册", unit: "季节", topic: "自然" },
    { before: "I will", answer: "visit", after: "my grandparents this weekend.", hint: "去看望某人。", translation: "这个周末我会去看望祖父母。", level: "medium", grade: 5, term: "下册", unit: "周末计划", topic: "计划" },

    { before: "We", answer: "went", after: "to the park yesterday.", hint: "go 的过去式。", translation: "我们昨天去了公园。", level: "medium", grade: 6, term: "上册", unit: "过去的事情", topic: "时态" },
    { before: "They will", answer: "travel", after: "to Beijing next month.", hint: "去另一个地方旅行。", translation: "他们下个月将去北京旅行。", level: "medium", grade: 6, term: "上册", unit: "旅行计划", topic: "旅行" },
    { before: "She wants to be a", answer: "scientist", after: ".", hint: "从事科学研究的人。", translation: "她想成为一名科学家。", level: "medium", grade: 6, term: "上册", unit: "未来职业", topic: "职业" },
    { before: "Tom is", answer: "taller", after: "than Peter.", hint: "tall 的比较级。", translation: "汤姆比彼得高。", level: "medium", grade: 6, term: "上册", unit: "比较", topic: "人物" },
    { before: "We should", answer: "recycle", after: "paper and bottles.", hint: "把废旧物品重新利用。", translation: "我们应该回收纸张和瓶子。", level: "medium", grade: 6, term: "下册", unit: "保护环境", topic: "环境" },
    { before: "Would you like to", answer: "join", after: "our football game?", hint: "加入一项活动。", translation: "你愿意加入我们的足球比赛吗？", level: "medium", grade: 6, term: "下册", unit: "邀请", topic: "活动" },
    { before: "I feel", answer: "excited", after: "about the school trip.", hint: "对即将发生的好事感到兴奋。", translation: "我对学校旅行感到兴奋。", level: "medium", grade: 6, term: "下册", unit: "情绪表达", topic: "感受" },
    { before: "Never share your password", answer: "online", after: ".", hint: "在互联网上。", translation: "绝不要在网上分享你的密码。", level: "medium", grade: 6, term: "下册", unit: "网络安全", topic: "安全" }
  ],

  mockScenarios: [
    {
      id: "hometown-study",
      title: "Hometown & Study",
      titleZh: "家乡与学习",
      prompts: [
        { part: 1, question: "Let's talk about your hometown. What do you like most about the place where you live?", minWords: 20 },
        { part: 1, question: "Has your hometown changed much in recent years?", minWords: 25 },
        { part: 1, question: "Do you prefer studying alone or with other people? Why?", minWords: 25 },
        { part: 2, question: "Describe a teacher who has influenced you. You should say who the teacher is, what they taught you, what they were like, and explain how they influenced you.", minWords: 80, cueCard: true },
        { part: 3, question: "What qualities make someone an effective teacher?", minWords: 40 },
        { part: 3, question: "How might technology change the role of teachers in the future?", minWords: 50 }
      ]
    },
    {
      id: "technology-work",
      title: "Technology & Work",
      titleZh: "科技与工作",
      prompts: [
        { part: 1, question: "How often do you use technology for your studies or work?", minWords: 20 },
        { part: 1, question: "Is there a piece of technology you find difficult to use?", minWords: 25 },
        { part: 1, question: "Would you like to work from home in the future?", minWords: 25 },
        { part: 2, question: "Describe a useful app or website. You should say what it is, how you use it, when you first used it, and explain why it is useful to you.", minWords: 80, cueCard: true },
        { part: 3, question: "What are the advantages and disadvantages of working remotely?", minWords: 45 },
        { part: 3, question: "Should governments regulate the development of artificial intelligence?", minWords: 55 }
      ]
    },
    {
      id: "environment-travel",
      title: "Environment & Travel",
      titleZh: "环境与旅行",
      prompts: [
        { part: 1, question: "Do you enjoy travelling to natural places?", minWords: 20 },
        { part: 1, question: "What kind of transport do you use most often?", minWords: 25 },
        { part: 1, question: "What do people in your area do to protect the environment?", minWords: 30 },
        { part: 2, question: "Describe a journey you remember well. You should say where you went, who you travelled with, what happened, and explain why you remember it.", minWords: 80, cueCard: true },
        { part: 3, question: "How can tourism benefit local communities?", minWords: 45 },
        { part: 3, question: "Who should take more responsibility for environmental problems: individuals or governments?", minWords: 55 }
      ]
    }
  ]
};
