/* ============================================
   Data - All Learning Content
   ============================================ */

// --- Pokémon Partner Data ---
const POKEMON_PARTNERS = [
  { name: '皮卡丘', sprite: '⚡', level: 1, motto: '一起加油吧！皮卡皮卡~' },
  { name: '小火龙', sprite: '🔥', level: 1, motto: '燃烧学习的热情吧！' },
  { name: '杰尼龟', sprite: '💧', level: 1, motto: '知识像水一样流动~' },
  { name: '妙蛙种子', sprite: '🌱', level: 1, motto: '每天进步一点点！' },
  { name: '伊布', sprite: '🦊', level: 1, motto: '今天也要努力进化哦！' },
];

// --- Daily Quotes ---
const DAILY_QUOTES = [
  '"训练家，今天的努力会变成明天的力量！"',
  '"皮卡丘相信你可以做到！"',
  '"每一次练习都是一次进化！"',
  '"学习就像收服宝可梦，越练越强！"',
  '"加油训练家！徽章在等着你！"',
  '"没有困难的题目，只有勇敢的训练家！"',
  '"大声读出来，口语才会进步！"',
];

// --- Badges ---
const BADGES = [
  { id: 'writing', name: '写作之星', icon: '✏️', desc: '完成10次写作练习' },
  { id: 'math', name: '数学达人', icon: '🧮', desc: '口算答对100题' },
  { id: 'english', name: '英语先锋', icon: '🔤', desc: '完成10次英语练习' },
  { id: 'speaking', name: '口语勇士', icon: '🎤', desc: '完成7天口语练习' },
  { id: 'streak3', name: '坚持训练', icon: '🔥', desc: '连续3天学习打卡' },
  { id: 'streak7', name: '毅力徽章', icon: '💪', desc: '连续7天学习打卡' },
  { id: 'streak14', name: '超级毅力', icon: '🏆', desc: '连续14天学习打卡' },
  { id: 'allround', name: '全能训练家', icon: '⭐', desc: '所有科目都练习过' },
];

// --- Collectible Pokémon Data ---
const COLLECTIBLE_POKEMON = [
  { id: 1, name: '皮卡丘', sprite: '⚡', type: '电', rarity: 1, hp: 120, maxHp: 120, attack: 40, defense: 25, moves: [{name:'十万伏特', power:55, icon:'⚡'}, {name:'电光一闪', power:30, icon:'💨'}] },
  { id: 2, name: '小火龙', sprite: '🔥', type: '火', rarity: 1, hp: 100, maxHp: 100, attack: 38, defense: 22, moves: [{name:'喷射火焰', power:50, icon:'🔥'}, {name:'抓', power:28, icon:'👊'}] },
  { id: 3, name: '杰尼龟', sprite: '💧', type: '水', rarity: 1, hp: 110, maxHp: 110, attack: 30, defense: 35, moves: [{name:'水枪', power:45, icon:'💧'}, {name:'缩壳', power:15, icon:'🛡️'}] },
  { id: 4, name: '妙蛙种子', sprite: '🌱', type: '草', rarity: 1, hp: 105, maxHp: 105, attack: 35, defense: 28, moves: [{name:'飞叶快刀', power:48, icon:'🍃'}, {name:'藤鞭', power:30, icon:'🌿'}] },
  { id: 5, name: '伊布', sprite: '🦊', type: '普通', rarity: 2, hp: 95, maxHp: 95, attack: 33, defense: 30, moves: [{name:'撞击', power:32, icon:'💥'}, {name:'电光一闪', power:30, icon:'💨'}] },
  { id: 6, name: '卡比兽', sprite: '😴', type: '普通', rarity: 3, hp: 180, maxHp: 180, attack: 45, defense: 40, moves: [{name:'泰山压顶', power:60, icon:'🏋️'}, {name:'睡觉', power:0, icon:'💤'}] },
  { id: 7, name: '耿鬼', sprite: '👻', type: '幽灵', rarity: 3, hp: 85, maxHp: 85, attack: 48, defense: 18, moves: [{name:'暗影球', power:55, icon:'🌑'}, {name:'催眠术', power:20, icon:'😵'}] },
  { id: 8, name: '快龙', sprite: '🐉', type: '龙', rarity: 4, hp: 150, maxHp: 150, attack: 52, defense: 35, moves: [{name:'龙之怒', power:65, icon:'🐲'}, {name:'翅膀攻击', power:38, icon:'🪽'}] },
  { id: 9, name: '超梦', sprite: '🧬', type: '超能力', rarity: 5, hp: 170, maxHp: 170, attack: 60, defense: 38, moves: [{name:'精神强念', power:70, icon:'🌀'}, {name:'波导弹', power:50, icon:'💫'}] },
  { id: 10, name: '梦幻', sprite: '🌸', type: '超能力', rarity: 5, hp: 160, maxHp: 160, attack: 55, defense: 40, moves: [{name:'精神冲击', power:60, icon:'✨'}, {name:'变身', power:40, icon:'🔄'}] },
  { id: 11, name: '喷火龙', sprite: '🐲🔥', type: '火', rarity: 3, hp: 130, maxHp: 130, attack: 50, defense: 28, moves: [{name:'大字爆', power:62, icon:'💥'}, {name:'飞翔', power:42, icon:'🕊️'}] },
  { id: 12, name: '水箭龟', sprite: '🐢💧', type: '水', rarity: 3, hp: 135, maxHp: 135, attack: 42, defense: 42, moves: [{name:'水炮', power:58, icon:'🌊'}, {name:'火箭头槌', power:44, icon:'🚀'}] },
  { id: 13, name: '妙蛙花', sprite: '🌺', type: '草', rarity: 3, hp: 140, maxHp: 140, attack: 44, defense: 38, moves: [{name:'阳光烈焰', power:65, icon:'☀️'}, {name:'花瓣舞', power:46, icon:'💐'}] },
  { id: 14, name: '路卡利欧', sprite: '🐺', type: '格斗', rarity: 4, hp: 115, maxHp: 115, attack: 55, defense: 30, moves: [{name:'波导弹', power:58, icon:'💫'}, {name:'近身战', power:52, icon:'👊'}] },
  { id: 15, name: '沙奈朵', sprite: '💃', type: '超能力', rarity: 4, hp: 100, maxHp: 100, attack: 48, defense: 28, moves: [{name:'月亮之力', power:55, icon:'🌙'}, {name:'精神强念', power:50, icon:'🌀'}] },
  { id: 16, name: '烈空坐', sprite: '🐍🟢', type: '龙', rarity: 5, hp: 175, maxHp: 175, attack: 62, defense: 35, moves: [{name:'画龙点睛', power:72, icon:'🌟'}, {name:'龙之波动', power:55, icon:'🐲'}] },
  { id: 17, name: '甲贺忍蛙', sprite: '🐸', type: '水', rarity: 3, hp: 105, maxHp: 105, attack: 50, defense: 25, moves: [{name:'水手里剑', power:48, icon:'💧'}, {name:'暗袭要害', power:45, icon:'🗡️'}] },
  { id: 18, name: '仙子伊布', sprite: '🎀', type: '妖精', rarity: 3, hp: 100, maxHp: 100, attack: 42, defense: 32, moves: [{name:'魔法闪耀', power:52, icon:'✨'}, {name:'魅惑之声', power:35, icon:'🎵'}] },
  { id: 19, name: '班基拉斯', sprite: '🦖', type: '岩石', rarity: 4, hp: 160, maxHp: 160, attack: 56, defense: 45, moves: [{name:'岩崩', power:58, icon:'🪨'}, {name:'咬碎', power:48, icon:'🦷'}] },
  { id: 20, name: '洛奇亚', sprite: '🕊️', type: '超能力', rarity: 5, hp: 180, maxHp: 180, attack: 50, defense: 50, moves: [{name:'气旋攻击', power:65, icon:'🌪️'}, {name:'神通力', power:48, icon:'🔮'}] },
  { id: 21, name: '胖丁', sprite: '🎈', type: '妖精', rarity: 1, hp: 90, maxHp: 90, attack: 25, defense: 20, moves: [{name:'唱歌', power:22, icon:'🎶'}, {name:'连环巴掌', power:28, icon:'🖐️'}] },
  { id: 22, name: '鲤鱼王', sprite: '🐟', type: '水', rarity: 1, hp: 60, maxHp: 60, attack: 5, defense: 15, moves: [{name:'水溅跃', power:5, icon:'💦'}, {name:'撞击', power:15, icon:'💥'}] },
  { id: 23, name: '暴鲤龙', sprite: '🐍💧', type: '水', rarity: 4, hp: 155, maxHp: 155, attack: 55, defense: 32, moves: [{name:'破坏光线', power:68, icon:'💀'}, {name:'龙之舞', power:40, icon:'🐲'}] },
  { id: 24, name: '拉普拉斯', sprite: '🐬', type: '水', rarity: 3, hp: 145, maxHp: 145, attack: 40, defense: 38, moves: [{name:'冰冻光束', power:52, icon:'❄️'}, {name:'冲浪', power:45, icon:'🏄'}] },
];

// --- Battle Opponents (wild Pokémon) ---
const BATTLE_OPPONENTS = [
  { name: '小拉达', sprite: '🐭', type: '普通', hp: 70, maxHp: 70, attack: 18, defense: 12, moves: [{name:'撞击', power:15}, {name:'咬住', power:22}] },
  { name: '波波', sprite: '🐦', type: '飞行', hp: 65, maxHp: 65, attack: 20, defense: 10, moves: [{name:'啄', power:18}, {name:'起风', power:25}] },
  { name: '小拳石', sprite: '🪨', type: '岩石', hp: 80, maxHp: 80, attack: 25, defense: 30, moves: [{name:'落石', power:22}, {name:'滚动', power:28}] },
  { name: '凯西', sprite: '🧘', type: '超能力', hp: 55, maxHp: 55, attack: 30, defense: 8, moves: [{name:'念力', power:28}, {name:'瞬间移动', power:12}] },
  { name: '大岩蛇', sprite: '🐍', type: '岩石', hp: 120, maxHp: 120, attack: 28, defense: 40, moves: [{name:'落石', power:30}, {name:'绑紧', power:20}] },
  { name: '拉达', sprite: '🐀', type: '普通', hp: 90, maxHp: 90, attack: 30, defense: 18, moves: [{name:'必杀门牙', power:35}, {name:'电光一闪', power:22}] },
  { name: '大嘴蝠', sprite: '🦇', type: '飞行', hp: 85, maxHp: 85, attack: 32, defense: 15, moves: [{name:'翅膀攻击', power:30}, {name:'超声波', power:18}] },
  { name: '豪力', sprite: '💪', type: '格斗', hp: 100, maxHp: 100, attack: 35, defense: 22, moves: [{name:'空手劈', power:32}, {name:'地狱翻滚', power:38}] },
];

// --- Daily Missions ---
function getDailyMissions() {
  const today = getTodayWeekday();
  const activeSubjectTasks = [...(SUBJECT_TASKS.chinese || []), ...(SUBJECT_TASKS.math || [])]
    .filter(t => taskActiveToday(t));
  const activeHabits = HABITS.filter(h => taskActiveToday(h));
  
  return [
    { id: 'mission-tasks', name: '学科任务', desc: `完成语文+数学全部任务（${activeSubjectTasks.length}项，家长已确认）`, reward: '⭐ 30 EXP', subject: 'tasks' },
    { id: 'mission-english', name: '英语练习', desc: '完成单词或语法练习', reward: '⭐ 20 EXP', subject: 'english' },
    { id: 'mission-speaking', name: 'RAZ口语', desc: '完成15分钟口语训练', reward: '⭐ 40 EXP', subject: 'speaking' },
    { id: 'mission-habits', name: '习惯养成', desc: `完成今日习惯打卡（${activeHabits.length}项）`, reward: '⭐ 25 EXP', subject: 'habits' },
    { id: 'mission-all', name: '全能训练', desc: '完成以上所有任务', reward: '🏅 50 EXP', subject: 'all' },
  ];
}

// --- Weekday helpers ---
const WEEKDAY_NAMES = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
function getTodayWeekday() { return new Date().getDay(); } // 0=Sun, 1=Mon ... 6=Sat

// --- Default Subject Task Checklist (语文+数学) ---
const DEFAULT_SUBJECT_TASKS = {
  chinese: [
    { id: 'cn-1', name: '每日练字', desc: '完成一页字帖练习（不少于50字），注意笔画和结构', icon: '✍️', days: [1,2,3,4,5] },
    { id: 'cn-2', name: '课文朗读', desc: '朗读当天课文3遍，注意停顿和语气，录视频或音频', icon: '📖', days: [1,2,3,4,5] },
    { id: 'cn-3', name: '阅读理解', desc: '完成一篇课外阅读理解练习，圈出好词好句', icon: '📝', days: [1,2,3,4,5] },
    { id: 'cn-4', name: '日记/作文', desc: '写一篇日记或命题作文（不少于100字）', icon: '✏️', days: [1,3,5] },
  ],
  math: [
    { id: 'ma-1', name: '口算练习', desc: '完成一页口算练习题（20题以上），计时完成', icon: '🧮', days: [1,2,3,4,5] },
    { id: 'ma-2', name: '应用题训练', desc: '完成3道应用题，写出完整的解题步骤和答案', icon: '📋', days: [1,2,3,4,5] },
    { id: 'ma-3', name: '错题订正', desc: '订正之前做错的题目，分析错误原因并重新做一遍', icon: '🔍', days: [1,3,5] },
    { id: 'ma-4', name: '预习/复习', desc: '预习下一课内容，或复习当天学过的知识点', icon: '📐', days: [1,2,3,4,5] },
  ],
};

// --- Runtime SUBJECT_TASKS (loaded from localStorage or defaults) ---
let SUBJECT_TASKS = loadSubjectTasks();

function loadSubjectTasks() {
  try {
    const saved = localStorage.getItem('pokemon_study_tasks');
    if (saved) return JSON.parse(saved);
  } catch(e) {}
  return JSON.parse(JSON.stringify(DEFAULT_SUBJECT_TASKS));
}

function saveSubjectTasks() {
  localStorage.setItem('pokemon_study_tasks', JSON.stringify(SUBJECT_TASKS));
}

// --- Default Habits ---
const DEFAULT_HABITS = [
  { id: 'hb-1', name: '整理书包', desc: '自己收拾好书包，准备好明天的课本和文具', icon: '🎒', days: [1,2,3,4,5] },
  { id: 'hb-2', name: '9:30前睡觉', desc: '最晚9点30分上床睡觉，保证充足睡眠', icon: '😴', days: [0,1,2,3,4,5,6] },
  { id: 'hb-3', name: '帮忙做家务', desc: '帮爸爸妈妈做一件家务（收拾碗筷/扫地/整理房间等）', icon: '🧹', days: [0,1,2,3,4,5,6] },
  { id: 'hb-4', name: '晨读15分钟', desc: '早上起来大声朗读课文或英语15分钟', icon: '🌅', days: [1,2,3,4,5] },
  { id: 'hb-5', name: '运动30分钟', desc: '跳绳、跑步、打球等体育活动至少30分钟', icon: '⚽', days: [0,1,2,3,4,5,6] },
];

// --- Runtime HABITS (loaded from localStorage or defaults) ---
let HABITS = loadHabits();

function loadHabits() {
  try {
    const saved = localStorage.getItem('pokemon_study_habits');
    if (saved) return JSON.parse(saved);
  } catch(e) {}
  return JSON.parse(JSON.stringify(DEFAULT_HABITS));
}

function saveHabits() {
  localStorage.setItem('pokemon_study_habits', JSON.stringify(HABITS));
}

// --- Task id counter ---
function nextTaskId(prefix) {
  let max = 0;
  const allTasks = [...(SUBJECT_TASKS.chinese || []), ...(SUBJECT_TASKS.math || [])];
  allTasks.forEach(t => {
    const m = t.id.match(new RegExp('^' + prefix + '-(\\d+)'));
    if (m) max = Math.max(max, parseInt(m[1]));
  });
  return prefix + '-' + (max + 1);
}

function nextHabitId() {
  let max = 0;
  HABITS.forEach(h => {
    const m = h.id.match(/^hb-(\d+)/);
    if (m) max = Math.max(max, parseInt(m[1]));
  });
  return 'hb-' + (max + 1);
}

function taskActiveToday(task) {
  if (!task.days || task.days.length === 0) return true;
  return task.days.includes(getTodayWeekday());
}

// ============================================
// RAZ Curriculum - Multi-Level (B/C/D/E)
// ============================================
const RAZ_CURRICULUM = {
  B: [
    { id: 1, title: 'At the Zoo', theme: '在动物园',
      sentences: [
        { en: 'I see a lion.', cn: '我看到一头狮子。', keywords: ['lion'] },
        { en: 'I see a monkey.', cn: '我看到一只猴子。', keywords: ['monkey'] },
        { en: 'I see a zebra.', cn: '我看到一匹斑马。', keywords: ['zebra'] },
        { en: 'I see a tiger.', cn: '我看到一只老虎。', keywords: ['tiger'] },
        { en: 'I see an elephant.', cn: '我看到一头大象。', keywords: ['elephant'] },
        { en: 'I see a giraffe.', cn: '我看到一只长颈鹿。', keywords: ['giraffe'] },
        { en: 'I see a panda.', cn: '我看到一只熊猫。', keywords: ['panda'] },
        { en: 'I love the zoo!', cn: '我爱动物园！', keywords: ['love', 'zoo'] },
      ],
      vocabulary: [
        { en: 'see', cn: '看见' }, { en: 'lion', cn: '狮子' }, { en: 'monkey', cn: '猴子' },
        { en: 'zebra', cn: '斑马' }, { en: 'tiger', cn: '老虎' }, { en: 'elephant', cn: '大象' },
        { en: 'giraffe', cn: '长颈鹿' }, { en: 'panda', cn: '熊猫' }, { en: 'love', cn: '爱' }, { en: 'zoo', cn: '动物园' },
      ],
    },
    { id: 2, title: 'My Family', theme: '我的家人',
      sentences: [
        { en: 'This is my mom.', cn: '这是我的妈妈。', keywords: ['mom'] },
        { en: 'This is my dad.', cn: '这是我的爸爸。', keywords: ['dad'] },
        { en: 'This is my sister.', cn: '这是我的姐姐。', keywords: ['sister'] },
        { en: 'This is my brother.', cn: '这是我的弟弟。', keywords: ['brother'] },
        { en: 'This is my grandma.', cn: '这是我的奶奶。', keywords: ['grandma'] },
        { en: 'This is my grandpa.', cn: '这是我的爷爷。', keywords: ['grandpa'] },
        { en: 'This is my family.', cn: '这是我的家人。', keywords: ['family'] },
        { en: 'I love my family!', cn: '我爱我的家人！', keywords: ['love', 'family'] },
      ],
      vocabulary: [
        { en: 'mom', cn: '妈妈' }, { en: 'dad', cn: '爸爸' }, { en: 'sister', cn: '姐姐/妹妹' },
        { en: 'brother', cn: '哥哥/弟弟' }, { en: 'grandma', cn: '奶奶/外婆' },
        { en: 'grandpa', cn: '爷爷/外公' }, { en: 'family', cn: '家庭/家人' },
      ],
    },
    { id: 3, title: 'What Animals Eat', theme: '动物吃什么',
      sentences: [
        { en: 'The bird eats seeds.', cn: '小鸟吃种子。', keywords: ['bird', 'seeds'] },
        { en: 'The cat eats fish.', cn: '小猫吃鱼。', keywords: ['cat', 'fish'] },
        { en: 'The dog eats meat.', cn: '小狗吃肉。', keywords: ['dog', 'meat'] },
        { en: 'The cow eats grass.', cn: '奶牛吃草。', keywords: ['cow', 'grass'] },
        { en: 'The rabbit eats carrots.', cn: '兔子吃胡萝卜。', keywords: ['rabbit', 'carrots'] },
        { en: 'The monkey eats bananas.', cn: '猴子吃香蕉。', keywords: ['monkey', 'bananas'] },
        { en: 'What do you eat?', cn: '你吃什么？', keywords: ['what', 'eat'] },
      ],
      vocabulary: [
        { en: 'bird', cn: '鸟' }, { en: 'seeds', cn: '种子' }, { en: 'cat', cn: '猫' },
        { en: 'fish', cn: '鱼' }, { en: 'dog', cn: '狗' }, { en: 'meat', cn: '肉' },
        { en: 'cow', cn: '奶牛' }, { en: 'grass', cn: '草' }, { en: 'rabbit', cn: '兔子' },
        { en: 'carrots', cn: '胡萝卜' }, { en: 'bananas', cn: '香蕉' },
      ],
    },
    { id: 4, title: 'Playful Pets', theme: '顽皮的宠物',
      sentences: [
        { en: 'The dog can run.', cn: '小狗会跑。', keywords: ['dog', 'run'] },
        { en: 'The cat can jump.', cn: '小猫会跳。', keywords: ['cat', 'jump'] },
        { en: 'The bird can fly.', cn: '小鸟会飞。', keywords: ['bird', 'fly'] },
        { en: 'The fish can swim.', cn: '小鱼会游泳。', keywords: ['fish', 'swim'] },
        { en: 'The rabbit can hop.', cn: '兔子会蹦跳。', keywords: ['rabbit', 'hop'] },
        { en: 'The turtle can walk.', cn: '乌龟会走。', keywords: ['turtle', 'walk'] },
        { en: 'My pet is the best!', cn: '我的宠物最棒！', keywords: ['pet', 'best'] },
      ],
      vocabulary: [
        { en: 'run', cn: '跑' }, { en: 'jump', cn: '跳' }, { en: 'fly', cn: '飞' },
        { en: 'swim', cn: '游泳' }, { en: 'hop', cn: '蹦跳' }, { en: 'turtle', cn: '乌龟' },
        { en: 'pet', cn: '宠物' }, { en: 'best', cn: '最好的' },
      ],
    },
    { id: 5, title: 'On the Farm', theme: '在农场',
      sentences: [
        { en: 'The cow says moo.', cn: '奶牛哞哞叫。', keywords: ['cow', 'moo'] },
        { en: 'The pig says oink.', cn: '小猪哼哼叫。', keywords: ['pig', 'oink'] },
        { en: 'The duck says quack.', cn: '鸭子嘎嘎叫。', keywords: ['duck', 'quack'] },
        { en: 'The sheep says baa.', cn: '绵羊咩咩叫。', keywords: ['sheep', 'baa'] },
        { en: 'The horse says neigh.', cn: '马儿嘶嘶叫。', keywords: ['horse', 'neigh'] },
        { en: 'The rooster says doodle-doo!', cn: '公鸡喔喔叫！', keywords: ['rooster'] },
        { en: 'I like the farm!', cn: '我喜欢农场！', keywords: ['like', 'farm'] },
      ],
      vocabulary: [
        { en: 'cow', cn: '奶牛' }, { en: 'pig', cn: '猪' }, { en: 'duck', cn: '鸭子' },
        { en: 'sheep', cn: '绵羊' }, { en: 'horse', cn: '马' }, { en: 'rooster', cn: '公鸡' },
        { en: 'farm', cn: '农场' }, { en: 'like', cn: '喜欢' },
      ],
    },
    { id: 6, title: 'Weather', theme: '天气',
      sentences: [
        { en: 'It is sunny today.', cn: '今天是晴天。', keywords: ['sunny', 'today'] },
        { en: 'It is rainy today.', cn: '今天是雨天。', keywords: ['rainy'] },
        { en: 'It is cloudy today.', cn: '今天是多云。', keywords: ['cloudy'] },
        { en: 'It is windy today.', cn: '今天有风。', keywords: ['windy'] },
        { en: 'It is snowy today.', cn: '今天下雪。', keywords: ['snowy'] },
        { en: 'What is the weather like?', cn: '今天天气怎么样？', keywords: ['weather'] },
        { en: 'I like sunny days!', cn: '我喜欢晴天！', keywords: ['sunny', 'days'] },
      ],
      vocabulary: [
        { en: 'sunny', cn: '晴天' }, { en: 'rainy', cn: '下雨' }, { en: 'cloudy', cn: '多云' },
        { en: 'windy', cn: '有风' }, { en: 'snowy', cn: '下雪' }, { en: 'today', cn: '今天' },
        { en: 'weather', cn: '天气' }, { en: 'days', cn: '日子' },
      ],
    },
    { id: 7, title: 'My Body', theme: '我的身体',
      sentences: [
        { en: 'I have two eyes.', cn: '我有两只眼睛。', keywords: ['eyes'] },
        { en: 'I have one nose.', cn: '我有一个鼻子。', keywords: ['nose'] },
        { en: 'I have two ears.', cn: '我有两只耳朵。', keywords: ['ears'] },
        { en: 'I have one mouth.', cn: '我有一张嘴。', keywords: ['mouth'] },
        { en: 'I have two hands.', cn: '我有两只手。', keywords: ['hands'] },
        { en: 'I have two feet.', cn: '我有两只脚。', keywords: ['feet'] },
        { en: 'This is my body!', cn: '这是我的身体！', keywords: ['body'] },
      ],
      vocabulary: [
        { en: 'eyes', cn: '眼睛' }, { en: 'nose', cn: '鼻子' }, { en: 'ears', cn: '耳朵' },
        { en: 'mouth', cn: '嘴' }, { en: 'hands', cn: '手' }, { en: 'feet', cn: '脚' }, { en: 'body', cn: '身体' },
      ],
    },
    { id: 8, title: 'In the Classroom', theme: '在教室里',
      sentences: [
        { en: 'I have a book.', cn: '我有一本书。', keywords: ['book'] },
        { en: 'I have a pencil.', cn: '我有一支铅笔。', keywords: ['pencil'] },
        { en: 'I have a ruler.', cn: '我有一把尺子。', keywords: ['ruler'] },
        { en: 'I have an eraser.', cn: '我有一块橡皮。', keywords: ['eraser'] },
        { en: 'I have a bag.', cn: '我有一个书包。', keywords: ['bag'] },
        { en: 'I like my classroom.', cn: '我喜欢我的教室。', keywords: ['classroom'] },
        { en: 'Let us learn together!', cn: '让我们一起学习！', keywords: ['learn', 'together'] },
      ],
      vocabulary: [
        { en: 'book', cn: '书' }, { en: 'pencil', cn: '铅笔' }, { en: 'ruler', cn: '尺子' },
        { en: 'eraser', cn: '橡皮' }, { en: 'bag', cn: '书包' }, { en: 'classroom', cn: '教室' },
        { en: 'learn', cn: '学习' }, { en: 'together', cn: '一起' },
      ],
    },
  ],
  C: [
    { id: 1, title: 'Going to School', theme: '上学路上',
      sentences: [
        { en: 'I walk to school every morning.', cn: '我每天早上走路去上学。', keywords: ['walk', 'school', 'morning'] },
        { en: 'I see many cars on the road.', cn: '我在路上看到很多汽车。', keywords: ['cars', 'road'] },
        { en: 'The traffic light turns red.', cn: '红绿灯变红了。', keywords: ['traffic light', 'red'] },
        { en: 'I wait for the green light.', cn: '我等绿灯亮起。', keywords: ['wait', 'green'] },
        { en: 'I cross the street carefully.', cn: '我小心地过马路。', keywords: ['cross', 'street', 'carefully'] },
        { en: 'My friend waits for me at the gate.', cn: '我的朋友在校门口等我。', keywords: ['friend', 'waits', 'gate'] },
        { en: 'We go into the classroom together.', cn: '我们一起走进教室。', keywords: ['together', 'classroom'] },
        { en: 'I am ready to learn new things!', cn: '我准备好学习新知识啦！', keywords: ['ready', 'learn', 'new'] },
      ],
      vocabulary: [
        { en: 'walk', cn: '走路' }, { en: 'traffic light', cn: '红绿灯' }, { en: 'cross', cn: '穿过' },
        { en: 'street', cn: '街道' }, { en: 'carefully', cn: '小心地' }, { en: 'gate', cn: '大门' },
        { en: 'ready', cn: '准备好' }, { en: 'road', cn: '道路' },
      ],
    },
    { id: 2, title: 'My Community', theme: '我的社区',
      sentences: [
        { en: 'There is a park near my home.', cn: '我家附近有一个公园。', keywords: ['park', 'near', 'home'] },
        { en: 'People go jogging there every day.', cn: '人们每天在那里慢跑。', keywords: ['people', 'jogging'] },
        { en: 'There is a small library on the corner.', cn: '街角有一个小图书馆。', keywords: ['library', 'corner'] },
        { en: 'I borrow books from the library.', cn: '我从图书馆借书。', keywords: ['borrow', 'books'] },
        { en: 'There is a bakery next to the library.', cn: '图书馆旁边有一个面包店。', keywords: ['bakery'] },
        { en: 'The bread smells so good!', cn: '面包闻起来真香！', keywords: ['bread', 'smells'] },
        { en: 'I love my community very much.', cn: '我非常喜欢我的社区。', keywords: ['community'] },
      ],
      vocabulary: [
        { en: 'community', cn: '社区' }, { en: 'park', cn: '公园' }, { en: 'library', cn: '图书馆' },
        { en: 'borrow', cn: '借' }, { en: 'bakery', cn: '面包店' }, { en: 'corner', cn: '角落' },
        { en: 'jogging', cn: '慢跑' }, { en: 'smells', cn: '闻起来' },
      ],
    },
    { id: 3, title: 'Healthy Food', theme: '健康食物',
      sentences: [
        { en: 'I eat vegetables every day.', cn: '我每天都吃蔬菜。', keywords: ['vegetables'] },
        { en: 'Carrots are good for my eyes.', cn: '胡萝卜对我的眼睛好。', keywords: ['carrots', 'eyes'] },
        { en: 'I drink milk in the morning.', cn: '我早上喝牛奶。', keywords: ['drink', 'milk'] },
        { en: 'Milk makes my bones strong.', cn: '牛奶让我的骨骼强壮。', keywords: ['bones', 'strong'] },
        { en: 'I like to eat fruits after lunch.', cn: '我喜欢午饭后吃水果。', keywords: ['fruits', 'lunch'] },
        { en: 'Apples and bananas are my favorite.', cn: '苹果和香蕉是我的最爱。', keywords: ['apples', 'bananas', 'favorite'] },
        { en: 'Eating healthy food gives me energy!', cn: '吃健康食物给我能量！', keywords: ['healthy', 'energy'] },
      ],
      vocabulary: [
        { en: 'vegetables', cn: '蔬菜' }, { en: 'carrots', cn: '胡萝卜' }, { en: 'milk', cn: '牛奶' },
        { en: 'bones', cn: '骨骼' }, { en: 'strong', cn: '强壮' }, { en: 'fruits', cn: '水果' },
        { en: 'healthy', cn: '健康的' }, { en: 'energy', cn: '能量' },
      ],
    },
    { id: 4, title: 'Seasons and Clothes', theme: '季节与衣服',
      sentences: [
        { en: 'In spring, I wear a light jacket.', cn: '春天我穿一件薄外套。', keywords: ['spring', 'jacket'] },
        { en: 'The flowers begin to bloom.', cn: '花儿开始绽放。', keywords: ['flowers', 'bloom'] },
        { en: 'In summer, I wear shorts and a T-shirt.', cn: '夏天我穿短裤和T恤。', keywords: ['summer', 'shorts'] },
        { en: 'It is very hot outside.', cn: '外面非常热。', keywords: ['hot', 'outside'] },
        { en: 'In autumn, I wear a sweater.', cn: '秋天我穿一件毛衣。', keywords: ['autumn', 'sweater'] },
        { en: 'The leaves turn yellow and red.', cn: '树叶变成黄色和红色。', keywords: ['leaves', 'yellow'] },
        { en: 'In winter, I wear a warm coat and boots.', cn: '冬天我穿暖和的大衣和靴子。', keywords: ['winter', 'coat', 'boots'] },
      ],
      vocabulary: [
        { en: 'spring', cn: '春天' }, { en: 'summer', cn: '夏天' }, { en: 'autumn', cn: '秋天' },
        { en: 'winter', cn: '冬天' }, { en: 'jacket', cn: '外套' }, { en: 'sweater', cn: '毛衣' },
        { en: 'coat', cn: '大衣' }, { en: 'boots', cn: '靴子' }, { en: 'bloom', cn: '开花' },
      ],
    },
    { id: 5, title: 'Animal Homes', theme: '动物的家',
      sentences: [
        { en: 'A bird lives in a nest.', cn: '小鸟住在鸟巢里。', keywords: ['bird', 'nest'] },
        { en: 'The nest is high up in the tree.', cn: '鸟巢高高地筑在树上。', keywords: ['high', 'tree'] },
        { en: 'A bee lives in a hive.', cn: '蜜蜂住在蜂巢里。', keywords: ['bee', 'hive'] },
        { en: 'The hive is full of honey.', cn: '蜂巢里装满了蜂蜜。', keywords: ['honey'] },
        { en: 'A rabbit lives in a burrow.', cn: '兔子住在地洞里。', keywords: ['rabbit', 'burrow'] },
        { en: 'The burrow is under the ground.', cn: '地洞在地面下。', keywords: ['under', 'ground'] },
        { en: 'Every animal has a special home.', cn: '每种动物都有一个特别的家。', keywords: ['special'] },
      ],
      vocabulary: [
        { en: 'nest', cn: '鸟巢' }, { en: 'hive', cn: '蜂巢' }, { en: 'burrow', cn: '地洞' },
        { en: 'bee', cn: '蜜蜂' }, { en: 'honey', cn: '蜂蜜' }, { en: 'high', cn: '高的' },
        { en: 'under', cn: '在...下面' }, { en: 'special', cn: '特别的' },
      ],
    },
    { id: 6, title: 'My Day', theme: '我的一天',
      sentences: [
        { en: 'I wake up at seven o\'clock.', cn: '我七点起床。', keywords: ['wake up', 'seven'] },
        { en: 'First, I brush my teeth and wash my face.', cn: '首先，我刷牙洗脸。', keywords: ['brush', 'teeth', 'wash'] },
        { en: 'Then I eat breakfast with my family.', cn: '然后我和家人一起吃早餐。', keywords: ['breakfast', 'family'] },
        { en: 'After school, I do my homework.', cn: '放学后，我做作业。', keywords: ['homework'] },
        { en: 'In the evening, I read a storybook.', cn: '晚上，我读一本故事书。', keywords: ['evening', 'storybook'] },
        { en: 'I go to bed at nine o\'clock.', cn: '我九点上床睡觉。', keywords: ['bed', 'nine'] },
        { en: 'It was a wonderful day!', cn: '真是美好的一天！', keywords: ['wonderful'] },
      ],
      vocabulary: [
        { en: 'wake up', cn: '起床' }, { en: 'brush', cn: '刷' }, { en: 'teeth', cn: '牙齿' },
        { en: 'breakfast', cn: '早餐' }, { en: 'homework', cn: '作业' }, { en: 'evening', cn: '晚上' },
        { en: 'storybook', cn: '故事书' }, { en: 'wonderful', cn: '美好的' },
      ],
    },
    { id: 7, title: 'Feelings', theme: '各种感受',
      sentences: [
        { en: 'I feel happy when I play with friends.', cn: '和朋友玩的时候我感到开心。', keywords: ['happy', 'friends'] },
        { en: 'I feel sad when I lose my toy.', cn: '弄丢玩具时我感到难过。', keywords: ['sad', 'lose', 'toy'] },
        { en: 'I feel excited on my birthday.', cn: '过生日时我感到兴奋。', keywords: ['excited', 'birthday'] },
        { en: 'I feel scared when I hear thunder.', cn: '听到雷声时我感到害怕。', keywords: ['scared', 'thunder'] },
        { en: 'I feel proud when I do a good job.', cn: '做好一件事时我感到自豪。', keywords: ['proud'] },
        { en: 'It is okay to have different feelings.', cn: '有不同的感受是正常的。', keywords: ['different', 'feelings'] },
      ],
      vocabulary: [
        { en: 'happy', cn: '开心的' }, { en: 'sad', cn: '难过的' }, { en: 'excited', cn: '兴奋的' },
        { en: 'scared', cn: '害怕的' }, { en: 'proud', cn: '自豪的' }, { en: 'thunder', cn: '雷声' },
        { en: 'feelings', cn: '感受' }, { en: 'different', cn: '不同的' },
      ],
    },
    { id: 8, title: 'Transportation', theme: '交通工具',
      sentences: [
        { en: 'I go to school by bus.', cn: '我坐公交车去上学。', keywords: ['bus'] },
        { en: 'Some children go by car.', cn: '有些小朋友坐小汽车去。', keywords: ['children', 'car'] },
        { en: 'My uncle rides a bike to work.', cn: '我叔叔骑自行车上班。', keywords: ['uncle', 'bike'] },
        { en: 'The train goes very fast.', cn: '火车开得非常快。', keywords: ['train', 'fast'] },
        { en: 'Airplanes fly high in the sky.', cn: '飞机在高高的天空中飞。', keywords: ['airplanes', 'sky'] },
        { en: 'Ships sail across the ocean.', cn: '轮船横渡海洋。', keywords: ['ships', 'ocean'] },
        { en: 'How do you go to school?', cn: '你怎么去上学？', keywords: ['how'] },
      ],
      vocabulary: [
        { en: 'bus', cn: '公交车' }, { en: 'car', cn: '汽车' }, { en: 'bike', cn: '自行车' },
        { en: 'train', cn: '火车' }, { en: 'airplane', cn: '飞机' }, { en: 'ship', cn: '轮船' },
        { en: 'fast', cn: '快' }, { en: 'sky', cn: '天空' }, { en: 'ocean', cn: '海洋' },
      ],
    },
  ],
  D: [
    { id: 1, title: 'Jobs People Do', theme: '不同的职业',
      sentences: [
        { en: 'A doctor helps sick people get better.', cn: '医生帮助病人恢复健康。', keywords: ['doctor', 'sick', 'better'] },
        { en: 'A teacher teaches children at school.', cn: '老师在学校教孩子们知识。', keywords: ['teacher', 'teaches'] },
        { en: 'A police officer keeps us safe.', cn: '警察保护我们的安全。', keywords: ['police officer', 'safe'] },
        { en: 'A firefighter puts out fires.', cn: '消防员扑灭火灾。', keywords: ['firefighter', 'fires'] },
        { en: 'A chef cooks delicious food in a restaurant.', cn: '厨师在餐厅烹饪美味的食物。', keywords: ['chef', 'cooks', 'restaurant'] },
        { en: 'A farmer grows vegetables and fruits.', cn: '农民种植蔬菜和水果。', keywords: ['farmer', 'grows'] },
        { en: 'What do you want to be when you grow up?', cn: '你长大后想做什么？', keywords: ['grow up'] },
      ],
      vocabulary: [
        { en: 'doctor', cn: '医生' }, { en: 'teacher', cn: '老师' }, { en: 'police officer', cn: '警察' },
        { en: 'firefighter', cn: '消防员' }, { en: 'chef', cn: '厨师' }, { en: 'farmer', cn: '农民' },
        { en: 'safe', cn: '安全' }, { en: 'restaurant', cn: '餐厅' },
      ],
    },
    { id: 2, title: 'At the Supermarket', theme: '超市购物',
      sentences: [
        { en: 'We go to the supermarket on Saturday.', cn: '我们周六去超市。', keywords: ['supermarket', 'Saturday'] },
        { en: 'Mom pushes the shopping cart.', cn: '妈妈推着购物车。', keywords: ['shopping cart'] },
        { en: 'We need to buy fruits and vegetables.', cn: '我们需要买水果和蔬菜。', keywords: ['need', 'buy'] },
        { en: 'Dad picks up some milk and eggs.', cn: '爸爸拿了一些牛奶和鸡蛋。', keywords: ['eggs'] },
        { en: 'I choose my favorite cereal.', cn: '我选了最喜欢的麦片。', keywords: ['choose', 'cereal'] },
        { en: 'We pay at the checkout counter.', cn: '我们在收银台买单。', keywords: ['pay', 'checkout'] },
        { en: 'Shopping with family is fun!', cn: '和家人一起购物很有趣！', keywords: ['shopping', 'fun'] },
      ],
      vocabulary: [
        { en: 'supermarket', cn: '超市' }, { en: 'shopping cart', cn: '购物车' }, { en: 'choose', cn: '选择' },
        { en: 'cereal', cn: '麦片' }, { en: 'checkout', cn: '收银台' }, { en: 'pay', cn: '付款' },
        { en: 'eggs', cn: '鸡蛋' }, { en: 'fun', cn: '有趣的' },
      ],
    },
    { id: 3, title: 'How Things Move', theme: '物体怎样移动',
      sentences: [
        { en: 'A ball can roll on the ground.', cn: '球可以在地上滚动。', keywords: ['ball', 'roll', 'ground'] },
        { en: 'A kite can fly in the wind.', cn: '风筝可以在风中飞。', keywords: ['kite', 'wind'] },
        { en: 'A boat can float on the water.', cn: '船可以浮在水面上。', keywords: ['boat', 'float', 'water'] },
        { en: 'A car moves on its wheels.', cn: '汽车靠轮子行驶。', keywords: ['wheels'] },
        { en: 'I can push a heavy box.', cn: '我可以推动一个重箱子。', keywords: ['push', 'heavy', 'box'] },
        { en: 'I can pull my little wagon.', cn: '我可以拉我的小拖车。', keywords: ['pull', 'wagon'] },
        { en: 'Things move in many different ways!', cn: '物体有很多不同的移动方式！', keywords: ['move', 'ways'] },
      ],
      vocabulary: [
        { en: 'roll', cn: '滚动' }, { en: 'float', cn: '漂浮' }, { en: 'wheels', cn: '轮子' },
        { en: 'push', cn: '推' }, { en: 'pull', cn: '拉' }, { en: 'heavy', cn: '重的' },
        { en: 'wagon', cn: '拖车' }, { en: 'wind', cn: '风' },
      ],
    },
    { id: 4, title: 'Plants and Flowers', theme: '植物与花',
      sentences: [
        { en: 'A seed is planted in the soil.', cn: '一颗种子被种在土壤里。', keywords: ['seed', 'planted', 'soil'] },
        { en: 'It needs water and sunlight to grow.', cn: '它需要水和阳光来生长。', keywords: ['water', 'sunlight', 'grow'] },
        { en: 'First, a tiny root comes out.', cn: '首先，一根小根长出来。', keywords: ['tiny', 'root'] },
        { en: 'Then a small stem pushes through the soil.', cn: '然后一根小茎从土里钻出来。', keywords: ['stem', 'through'] },
        { en: 'Green leaves begin to appear.', cn: '绿叶开始出现。', keywords: ['leaves', 'appear'] },
        { en: 'Finally, a beautiful flower blooms!', cn: '终于，一朵美丽的花盛开了！', keywords: ['finally', 'blooms'] },
        { en: 'Taking care of plants is amazing!', cn: '照顾植物真是太神奇了！', keywords: ['plants', 'amazing'] },
      ],
      vocabulary: [
        { en: 'seed', cn: '种子' }, { en: 'soil', cn: '土壤' }, { en: 'sunlight', cn: '阳光' },
        { en: 'root', cn: '根' }, { en: 'stem', cn: '茎' }, { en: 'appear', cn: '出现' },
        { en: 'bloom', cn: '开花' }, { en: 'amazing', cn: '神奇的' },
      ],
    },
    { id: 5, title: 'Places in Town', theme: '城市场所',
      sentences: [
        { en: 'I go to the hospital to see a doctor.', cn: '我去医院看医生。', keywords: ['hospital'] },
        { en: 'I go to the post office to mail a letter.', cn: '我去邮局寄信。', keywords: ['post office', 'mail'] },
        { en: 'I go to the bank to save money.', cn: '我去银行存钱。', keywords: ['bank', 'save', 'money'] },
        { en: 'I go to the museum to learn about history.', cn: '我去博物馆了解历史。', keywords: ['museum', 'history'] },
        { en: 'I go to the cinema to watch a movie.', cn: '我去电影院看电影。', keywords: ['cinema', 'movie'] },
        { en: 'I go to the stadium to watch a game.', cn: '我去体育场看比赛。', keywords: ['stadium', 'game'] },
        { en: 'There are many interesting places in town!', cn: '城里有很多有趣的地方！', keywords: ['interesting', 'places'] },
      ],
      vocabulary: [
        { en: 'hospital', cn: '医院' }, { en: 'post office', cn: '邮局' }, { en: 'bank', cn: '银行' },
        { en: 'museum', cn: '博物馆' }, { en: 'cinema', cn: '电影院' }, { en: 'stadium', cn: '体育场' },
        { en: 'history', cn: '历史' }, { en: 'interesting', cn: '有趣的' },
      ],
    },
    { id: 6, title: 'Sports and Games', theme: '运动与游戏',
      sentences: [
        { en: 'I like to play basketball after school.', cn: '我喜欢放学后打篮球。', keywords: ['basketball'] },
        { en: 'My best friend enjoys playing soccer.', cn: '我最好的朋友喜欢踢足球。', keywords: ['soccer', 'enjoys'] },
        { en: 'We practice swimming every Friday.', cn: '我们每周五练习游泳。', keywords: ['practice', 'swimming', 'Friday'] },
        { en: 'Running makes my heart beat faster.', cn: '跑步让我的心跳加快。', keywords: ['running', 'heart', 'faster'] },
        { en: 'Winning is exciting, but trying is more important.', cn: '赢很激动，但努力尝试更重要。', keywords: ['winning', 'trying', 'important'] },
        { en: 'Teamwork helps us win the game!', cn: '团队合作帮助我们赢得比赛！', keywords: ['teamwork'] },
      ],
      vocabulary: [
        { en: 'basketball', cn: '篮球' }, { en: 'soccer', cn: '足球' }, { en: 'swimming', cn: '游泳' },
        { en: 'practice', cn: '练习' }, { en: 'heart', cn: '心脏' }, { en: 'teamwork', cn: '团队合作' },
        { en: 'important', cn: '重要的' }, { en: 'enjoy', cn: '享受' },
      ],
    },
    { id: 7, title: 'Modes of Travel', theme: '旅行方式',
      sentences: [
        { en: 'We took a train to visit my grandparents.', cn: '我们坐火车去看望爷爷奶奶。', keywords: ['train', 'visit', 'grandparents'] },
        { en: 'The train went through many tunnels.', cn: '火车穿过了很多隧道。', keywords: ['through', 'tunnels'] },
        { en: 'Last summer, we flew on an airplane.', cn: '去年夏天，我们坐了飞机。', keywords: ['summer', 'airplane'] },
        { en: 'We could see clouds below us.', cn: '我们能看到下面的云朵。', keywords: ['clouds', 'below'] },
        { en: 'Some people like to travel by cruise ship.', cn: '有些人喜欢坐游轮旅行。', keywords: ['cruise ship', 'travel'] },
        { en: 'Traveling to new places is so exciting!', cn: '去新的地方旅行太令人兴奋了！', keywords: ['traveling', 'places'] },
      ],
      vocabulary: [
        { en: 'visit', cn: '看望' }, { en: 'tunnel', cn: '隧道' }, { en: 'clouds', cn: '云' },
        { en: 'below', cn: '在...下面' }, { en: 'cruise ship', cn: '游轮' }, { en: 'travel', cn: '旅行' },
        { en: 'grandparents', cn: '爷爷奶奶' }, { en: 'exciting', cn: '令人兴奋的' },
      ],
    },
    { id: 8, title: 'Helping at Home', theme: '在家帮忙',
      sentences: [
        { en: 'I help my mom set the table.', cn: '我帮妈妈摆桌子。', keywords: ['help', 'set table'] },
        { en: 'I put the plates and chopsticks on the table.', cn: '我把盘子和筷子放在桌上。', keywords: ['plates', 'chopsticks'] },
        { en: 'After dinner, I wash the dishes.', cn: '晚饭后，我洗碗。', keywords: ['dinner', 'dishes'] },
        { en: 'I also help to sweep the floor.', cn: '我还帮忙扫地。', keywords: ['sweep', 'floor'] },
        { en: 'My little sister waters the plants.', cn: '我妹妹给植物浇水。', keywords: ['waters', 'plants'] },
        { en: 'Dad says we are great helpers!', cn: '爸爸说我们是好帮手！', keywords: ['helpers'] },
        { en: 'Helping at home makes everyone happy!', cn: '在家帮忙让每个人都很开心！', keywords: ['everyone', 'happy'] },
      ],
      vocabulary: [
        { en: 'set table', cn: '摆桌子' }, { en: 'plates', cn: '盘子' }, { en: 'chopsticks', cn: '筷子' },
        { en: 'dishes', cn: '碗碟' }, { en: 'sweep', cn: '扫地' }, { en: 'floor', cn: '地板' },
        { en: 'waters', cn: '浇水' }, { en: 'helpers', cn: '帮手' },
      ],
    },
  ],
  E: [
    { id: 1, title: 'The Solar System', theme: '太阳系',
      sentences: [
        { en: 'The sun is the biggest star in our solar system.', cn: '太阳是我们太阳系中最大的恒星。', keywords: ['sun', 'star', 'solar system'] },
        { en: 'Earth is the third planet from the sun.', cn: '地球是离太阳第三近的行星。', keywords: ['Earth', 'planet'] },
        { en: 'The moon goes around the Earth.', cn: '月球绕着地球转。', keywords: ['moon', 'around'] },
        { en: 'Mars is called the Red Planet.', cn: '火星被称为红色星球。', keywords: ['Mars'] },
        { en: 'Jupiter is the largest planet of all.', cn: '木星是最大的行星。', keywords: ['Jupiter', 'largest'] },
        { en: 'Saturn has beautiful rings around it.', cn: '土星有美丽的光环环绕。', keywords: ['Saturn', 'rings'] },
        { en: 'I want to be an astronaut and explore space!', cn: '我想成为宇航员去探索太空！', keywords: ['astronaut', 'explore', 'space'] },
      ],
      vocabulary: [
        { en: 'solar system', cn: '太阳系' }, { en: 'planet', cn: '行星' }, { en: 'moon', cn: '月球' },
        { en: 'Mars', cn: '火星' }, { en: 'Jupiter', cn: '木星' }, { en: 'Saturn', cn: '土星' },
        { en: 'astronaut', cn: '宇航员' }, { en: 'explore', cn: '探索' }, { en: 'space', cn: '太空' },
      ],
    },
    { id: 2, title: 'Dinosaurs', theme: '恐龙世界',
      sentences: [
        { en: 'Dinosaurs lived on Earth millions of years ago.', cn: '恐龙在数百万年前生活在地球上。', keywords: ['dinosaurs', 'millions', 'ago'] },
        { en: 'Some dinosaurs were very small, like chickens.', cn: '有些恐龙很小，像鸡一样。', keywords: ['small', 'chickens'] },
        { en: 'Some dinosaurs were huge, taller than a building!', cn: '有些恐龙巨大，比大楼还高！', keywords: ['huge', 'taller', 'building'] },
        { en: 'Tyrannosaurus Rex had sharp teeth.', cn: '霸王龙有锋利的牙齿。', keywords: ['T-Rex', 'sharp', 'teeth'] },
        { en: 'Triceratops had three horns on its head.', cn: '三角龙头上有三只角。', keywords: ['Triceratops', 'horns'] },
        { en: 'Scientists learn about dinosaurs from fossils.', cn: '科学家从化石中了解恐龙。', keywords: ['scientists', 'fossils'] },
        { en: 'Dinosaurs are mysterious and fascinating!', cn: '恐龙真是神秘又迷人！', keywords: ['mysterious', 'fascinating'] },
      ],
      vocabulary: [
        { en: 'dinosaur', cn: '恐龙' }, { en: 'million', cn: '百万' }, { en: 'huge', cn: '巨大的' },
        { en: 'sharp', cn: '锋利的' }, { en: 'horns', cn: '角' }, { en: 'fossil', cn: '化石' },
        { en: 'scientist', cn: '科学家' }, { en: 'mysterious', cn: '神秘的' },
      ],
    },
    { id: 3, title: 'Ocean Life', theme: '海洋生物',
      sentences: [
        { en: 'The ocean covers most of our planet.', cn: '海洋覆盖了我们星球的大部分。', keywords: ['ocean', 'covers', 'planet'] },
        { en: 'Whales are the biggest animals in the ocean.', cn: '鲸鱼是海洋中最大的动物。', keywords: ['whales', 'biggest'] },
        { en: 'Dolphins are very smart and friendly.', cn: '海豚非常聪明和友好。', keywords: ['dolphins', 'smart', 'friendly'] },
        { en: 'Colorful fish swim among the coral reefs.', cn: '五颜六色的鱼在珊瑚礁间游来游去。', keywords: ['colorful', 'coral reefs'] },
        { en: 'Sea turtles can live for over 100 years!', cn: '海龟可以活100多年！', keywords: ['sea turtles', 'live'] },
        { en: 'Jellyfish look beautiful but can sting.', cn: '水母看起来很漂亮但会蜇人。', keywords: ['jellyfish', 'beautiful', 'sting'] },
        { en: 'We should protect our oceans and sea life.', cn: '我们应该保护我们的海洋和海洋生物。', keywords: ['protect', 'oceans'] },
      ],
      vocabulary: [
        { en: 'ocean', cn: '海洋' }, { en: 'whale', cn: '鲸鱼' }, { en: 'dolphin', cn: '海豚' },
        { en: 'coral reef', cn: '珊瑚礁' }, { en: 'sea turtle', cn: '海龟' }, { en: 'jellyfish', cn: '水母' },
        { en: 'protect', cn: '保护' }, { en: 'planet', cn: '星球' },
      ],
    },
    { id: 4, title: 'Countries and Flags', theme: '国家与国旗',
      sentences: [
        { en: 'China has a red flag with five yellow stars.', cn: '中国国旗是红色的，有五颗黄色的星。', keywords: ['China', 'flag', 'stars'] },
        { en: 'The Great Wall is one of the wonders of the world.', cn: '长城是世界奇迹之一。', keywords: ['Great Wall', 'wonders'] },
        { en: 'The United States has fifty stars on its flag.', cn: '美国国旗上有五十颗星。', keywords: ['United States', 'fifty'] },
        { en: 'Japan is called the Land of the Rising Sun.', cn: '日本被称为日出之国。', keywords: ['Japan', 'rising sun'] },
        { en: 'Australia has kangaroos and koalas.', cn: '澳大利亚有袋鼠和考拉。', keywords: ['Australia', 'kangaroos', 'koalas'] },
        { en: 'Every country has its own culture and traditions.', cn: '每个国家都有自己的文化和传统。', keywords: ['culture', 'traditions'] },
      ],
      vocabulary: [
        { en: 'flag', cn: '国旗' }, { en: 'China', cn: '中国' }, { en: 'wonder', cn: '奇迹' },
        { en: 'kangaroo', cn: '袋鼠' }, { en: 'koala', cn: '考拉' }, { en: 'culture', cn: '文化' },
        { en: 'tradition', cn: '传统' }, { en: 'world', cn: '世界' },
      ],
    },
    { id: 5, title: 'Famous Stories', theme: '经典故事',
      sentences: [
        { en: 'The Monkey King is a famous Chinese story.', cn: '孙悟空是一个著名的中国故事。', keywords: ['Monkey King', 'famous'] },
        { en: 'He can change into 72 different forms!', cn: '他能七十二变！', keywords: ['change', 'forms'] },
        { en: 'The Little Prince comes from a tiny planet.', cn: '小王子来自一个很小的星球。', keywords: ['Little Prince', 'tiny', 'planet'] },
        { en: 'He learns about love and friendship.', cn: '他学到了爱与友谊。', keywords: ['love', 'friendship'] },
        { en: 'Cinderella loses her glass slipper at the ball.', cn: '灰姑娘在舞会上丢了她的水晶鞋。', keywords: ['Cinderella', 'slipper'] },
        { en: 'Stories can teach us important lessons about life.', cn: '故事可以教会我们人生重要的道理。', keywords: ['stories', 'lessons', 'life'] },
      ],
      vocabulary: [
        { en: 'Monkey King', cn: '孙悟空' }, { en: 'famous', cn: '著名的' }, { en: 'form', cn: '形态' },
        { en: 'friendship', cn: '友谊' }, { en: 'slipper', cn: '拖鞋' }, { en: 'lesson', cn: '道理' },
        { en: 'life', cn: '人生' }, { en: 'tiny', cn: '微小的' },
      ],
    },
    { id: 6, title: 'Music and Instruments', theme: '音乐与乐器',
      sentences: [
        { en: 'I am learning to play the piano at school.', cn: '我在学校学弹钢琴。', keywords: ['piano'] },
        { en: 'The piano has black and white keys.', cn: '钢琴有黑白琴键。', keywords: ['keys', 'black', 'white'] },
        { en: 'My friend plays the guitar very well.', cn: '我朋友吉他弹得很好。', keywords: ['guitar', 'well'] },
        { en: 'Drums can make a very loud sound.', cn: '鼓能发出很大的声音。', keywords: ['drums', 'loud'] },
        { en: 'The violin has a beautiful, soft sound.', cn: '小提琴有优美柔和的声音。', keywords: ['violin', 'soft'] },
        { en: 'Music brings joy to everyone around the world!', cn: '音乐给世界各地的人带来快乐！', keywords: ['music', 'joy', 'world'] },
      ],
      vocabulary: [
        { en: 'piano', cn: '钢琴' }, { en: 'guitar', cn: '吉他' }, { en: 'drums', cn: '鼓' },
        { en: 'violin', cn: '小提琴' }, { en: 'keys', cn: '琴键' }, { en: 'sound', cn: '声音' },
        { en: 'joy', cn: '快乐' }, { en: 'soft', cn: '柔和的' },
      ],
    },
    { id: 7, title: 'Inventions', theme: '伟大的发明',
      sentences: [
        { en: 'The light bulb was invented by Thomas Edison.', cn: '电灯泡是托马斯·爱迪生发明的。', keywords: ['light bulb', 'invented', 'Edison'] },
        { en: 'He tried thousands of times before he succeeded.', cn: '他尝试了数千次才成功。', keywords: ['tried', 'thousands', 'succeeded'] },
        { en: 'The telephone lets us talk to people far away.', cn: '电话让我们能和远方的人说话。', keywords: ['telephone', 'far away'] },
        { en: 'The Internet connects the whole world together.', cn: '互联网把整个世界连接在一起。', keywords: ['Internet', 'connects', 'world'] },
        { en: 'Computers can do calculations very fast.', cn: '电脑可以非常快地做计算。', keywords: ['computers', 'calculations'] },
        { en: 'New inventions make our lives better every day.', cn: '新发明让我们的生活每天变得更好。', keywords: ['inventions', 'lives', 'better'] },
      ],
      vocabulary: [
        { en: 'invent', cn: '发明' }, { en: 'light bulb', cn: '电灯泡' }, { en: 'telephone', cn: '电话' },
        { en: 'Internet', cn: '互联网' }, { en: 'connect', cn: '连接' }, { en: 'succeed', cn: '成功' },
        { en: 'thousand', cn: '千' }, { en: 'calculation', cn: '计算' },
      ],
    },
    { id: 8, title: 'Keeping Healthy', theme: '保持健康',
      sentences: [
        { en: 'To stay healthy, we need a balanced diet.', cn: '要保持健康，我们需要均衡的饮食。', keywords: ['balanced diet'] },
        { en: 'We should eat more vegetables and less junk food.', cn: '我们应该多吃蔬菜，少吃垃圾食品。', keywords: ['vegetables', 'junk food'] },
        { en: 'Exercise at least 30 minutes every day.', cn: '每天至少锻炼30分钟。', keywords: ['exercise'] },
        { en: 'Getting enough sleep is very important for children.', cn: '充足的睡眠对孩子非常重要。', keywords: ['sleep', 'important', 'children'] },
        { en: 'Washing hands often can stop germs from spreading.', cn: '勤洗手可以阻止细菌传播。', keywords: ['washing', 'germs', 'spreading'] },
        { en: 'A healthy body makes a happy mind!', cn: '健康的身体才能有快乐的心情！', keywords: ['healthy', 'happy', 'mind'] },
      ],
      vocabulary: [
        { en: 'balanced diet', cn: '均衡饮食' }, { en: 'junk food', cn: '垃圾食品' }, { en: 'exercise', cn: '锻炼' },
        { en: 'enough', cn: '足够的' }, { en: 'germs', cn: '细菌' }, { en: 'spread', cn: '传播' },
        { en: 'mind', cn: '心情' }, { en: 'body', cn: '身体' },
      ],
    },
  ],
};

// --- Backward compatibility alias ---
const RAZ_LESSONS = RAZ_CURRICULUM['B'];
const RAZ_LEVELS = ['B', 'C', 'D', 'E'];

// ============================================
// Chinese Writing Topics (保留但不再使用)
// ============================================
const CHINESE_WRITING_TOPICS = {
  prompt: [{title:'我的好朋友',desc:'写一写你最好的朋友',words:['活泼','可爱','一起','开心']}],
  diary: [{title:'快乐的一天',desc:'写一篇日记',words:['今天','开心']}],
  continue: [{title:'续写故事',desc:'续写',words:['神秘','发现']}],
};

// ============================================
// Chinese Reading (保留但不再使用)
// ============================================
const CHINESE_READINGS = [
  {title:'小蚂蚁搬家',passage:'天阴沉沉的...',questions:[{q:'小蚂蚁们在做什么？',options:['在玩耍','在搬家','在吃东西','在睡觉'],answer:1}]},
];

// ============================================
// Chinese Words (保留但不再使用)
// ============================================
const CHINESE_WORDS = [
  {word:'茂盛',pinyin:'mao sheng',meaning:'形容植物生长得多而茁壮',sentence:'春天到了，公园里的花草长得非常茂盛。'},
];

// ============================================
// Math Arithmetic Generator (保留)
// ============================================
function generateArithmetic(grade = 3) {
  const ops = ['+', '-', 'x', '/'];
  const op = ops[Math.floor(Math.random() * 4)];
  let a, b, answer, displayOp;
  switch (op) {
    case '+':
      a = Math.floor(Math.random() * 900) + 100;
      b = Math.floor(Math.random() * 500) + 50;
      answer = a + b; displayOp = '+'; break;
    case '-':
      a = Math.floor(Math.random() * 900) + 100;
      b = Math.floor(Math.random() * a);
      answer = a - b; displayOp = '-'; break;
    case 'x':
      a = Math.floor(Math.random() * 9) + 2;
      b = Math.floor(Math.random() * 9) + 2;
      answer = a * b; displayOp = 'x'; break;
    case '/':
      b = Math.floor(Math.random() * 9) + 2;
      const quotient = Math.floor(Math.random() * 9) + 2;
      a = b * quotient;
      answer = quotient; displayOp = '/'; break;
  }
  return { a, b, op: displayOp, answer };
}

// ============================================
// Math Word Problems (保留)
// ============================================
const MATH_WORD_PROBLEMS = [
  {text:'小明有24颗糖果，小红有18颗糖果。他们一共有多少颗糖果？',options:['36颗','42颗','40颗','38颗'],answer:1,hint:'用加法：24 + 18 = ?'},
  {text:'图书馆有85本故事书，借出去了37本。还剩多少本？',options:['48本','52本','58本','45本'],answer:0,hint:'用减法：85 - 37 = ?'},
  {text:'每个盒子装8个苹果，5个盒子一共能装多少个苹果？',options:['35个','40个','45个','30个'],answer:1,hint:'用乘法：8 x 5 = ?'},
  {text:'老师把42本练习本平均分给6个小组，每个小组能分到几本？',options:['6本','8本','7本','9本'],answer:2,hint:'用除法：42 / 6 = ?'},
  {text:'一支铅笔3元，一个文具盒12元。买2支铅笔和1个文具盒一共要花多少钱？',options:['15元','18元','20元','16元'],answer:1,hint:'先算铅笔：3 x 2 = 6，再加文具盒：6 + 12 = 18'},
  {text:'操场上有45个男生，比女生多12个，女生有多少人？',options:['57人','43人','33人','37人'],answer:2,hint:'男生比女生多，所以女生 = 45 - 12 = 33'},
  {text:'一根绳子长96厘米，剪成每段8厘米，可以剪成几段？',options:['10段','11段','12段','13段'],answer:2,hint:'用除法：96 / 8 = 12'},
  {text:'小明从家到学校要走15分钟，每天来回2次。他每天在路上花多少时间？',options:['30分钟','45分钟','60分钟','75分钟'],answer:2,hint:'来回一次 = 15x2 = 30分钟，两次来回 = 30x2 = 60分钟'},
];

// ============================================
// English Vocabulary (提高难度)
// ============================================
const ENGLISH_VOCAB = [
  { en: 'beautiful', phonetic: '/ˈbjuːtɪfl/', cn: '美丽的', example: 'The garden is full of beautiful flowers.' },
  { en: 'favorite', phonetic: '/ˈfeɪvərɪt/', cn: '最喜欢的', example: 'My favorite color is blue.' },
  { en: 'delicious', phonetic: '/dɪˈlɪʃəs/', cn: '美味的', example: 'The cake is very delicious.' },
  { en: 'weather', phonetic: '/ˈweðər/', cn: '天气', example: 'The weather is sunny today.' },
  { en: 'library', phonetic: '/ˈlaɪbreri/', cn: '图书馆', example: 'I like to read books in the library.' },
  { en: 'weekend', phonetic: '/ˌwiːkˈend/', cn: '周末', example: 'We go to the park on the weekend.' },
  { en: 'breakfast', phonetic: '/ˈbrekfəst/', cn: '早餐', example: 'I have milk and bread for breakfast.' },
  { en: 'homework', phonetic: '/ˈhəʊmwɜːrk/', cn: '家庭作业', example: 'I do my homework after dinner.' },
  { en: 'playground', phonetic: '/ˈpleɪɡraʊnd/', cn: '操场', example: 'The children play on the playground.' },
  { en: 'exercise', phonetic: '/ˈeksərsaɪz/', cn: '运动，练习', example: 'Running is good exercise.' },
  { en: 'together', phonetic: '/təˈɡeðər/', cn: '一起', example: 'Let us sing a song together.' },
  { en: 'tomorrow', phonetic: '/təˈmɒrəʊ/', cn: '明天', example: 'We will have a test tomorrow.' },
];

// ============================================
// English Grammar (提高难度 - 含时态/比较级/从句)
// ============================================
const ENGLISH_GRAMMAR = [
  { sentence: 'She ___ to school by bus every day.', blank: 'goes', options: ['go', 'goes', 'going', 'went'], answer: 1, hint: '一般现在时，第三人称单数 +s' },
  { sentence: 'Look! The boys ___ football in the park.', blank: 'are playing', options: ['play', 'plays', 'are playing', 'played'], answer: 2, hint: 'Look! 表示正在发生，用现在进行时' },
  { sentence: 'I ___ my homework when my friend called.', blank: 'was doing', options: ['do', 'did', 'was doing', 'have done'], answer: 2, hint: '过去某一时刻正在发生用过去进行时' },
  { sentence: 'Tom is ___ than his brother.', blank: 'taller', options: ['tall', 'taller', 'tallest', 'more tall'], answer: 1, hint: '两者比较用比较级，单音节词 +er' },
  { sentence: 'This is ___ interesting book I have ever read.', blank: 'the most', options: ['more', 'most', 'the most', 'the more'], answer: 2, hint: '多音节形容词最高级用 the most' },
  { sentence: 'We will ___ a picnic if it is sunny tomorrow.', blank: 'have', options: ['have', 'has', 'had', 'having'], answer: 0, hint: 'will 后跟动词原形' },
  { sentence: 'She ___ never ___ to Beijing before.', blank: 'has been', options: ['has been', 'have been', 'was', 'is'], answer: 0, hint: 'never + 现在完成时表示从未做过某事' },
  { sentence: 'I like reading, ___ my brother likes playing games.', blank: 'but', options: ['and', 'but', 'or', 'because'], answer: 1, hint: '转折关系用 but' },
  { sentence: '___ it was raining, we still went outside.', blank: 'Although', options: ['Because', 'Although', 'If', 'When'], answer: 1, hint: '虽然...但是...用 Although 引导让步状语从句' },
  { sentence: 'If I ___ you, I would study harder.', blank: 'were', options: ['am', 'was', 'were', 'be'], answer: 2, hint: '虚拟语气：if I were you' },
  { sentence: 'The book ___ by a famous writer last year.', blank: 'was written', options: ['wrote', 'was written', 'written', 'is writing'], answer: 1, hint: '被动语态：be + 过去分词，last year 用过去式' },
  { sentence: 'He asked me where I ___ from.', blank: 'came', options: ['come', 'comes', 'came', 'coming'], answer: 2, hint: '间接引语中主句过去式，从句也要用过去式' },
];

// ============================================
// English Reading (提高难度 - 更长文章+推理题)
// ============================================
const ENGLISH_READINGS = [
  {
    title: 'A Special Gift',
    passage: 'Last Saturday was my grandmother\'s 70th birthday. My family wanted to give her a special gift. We decided to make a photo album with pictures from her whole life. We spent many hours looking through old photographs. There were black-and-white pictures of her as a little girl, wedding photos, and pictures of her holding my dad when he was a baby. When she opened the album, tears came to her eyes. "This is the most wonderful gift I have ever received," she said with a big smile. That moment made all our hard work worthwhile.',
    questions: [
      { q: 'Why did the family make a photo album?', options: ['They were bored', 'For grandma\'s 70th birthday', 'They wanted to sell it', 'The teacher asked them to'], answer: 1 },
      { q: 'How did the grandmother feel when she saw the album?', options: ['Angry', 'Surprised and happy', 'Sad and lonely', 'She did not care'], answer: 1 },
      { q: 'What can we learn from this story?', options: ['Photos are expensive', 'The best gifts come from the heart', 'Old people do not like gifts', 'Making albums is difficult'], answer: 1 },
    ],
  },
  {
    title: 'The Brave Little Turtle',
    passage: 'A tiny sea turtle named Timmy hatched on a sandy beach one summer night. His mother had already returned to the ocean, so Timmy had to find his way alone. The journey to the sea was dangerous. Seagulls flew above, looking for baby turtles to eat. The sand was hot under the bright moon. Timmy crawled as fast as his little flippers could move. He saw other baby turtles being caught by the birds, but he did not give up. He kept moving toward the sound of the waves. Finally, he felt the cool water touch his body. He had made it! As he swam into the deep blue ocean, he promised himself he would return to this same beach one day to lay his own eggs.',
    questions: [
      { q: 'Where did Timmy hatch?', options: ['In a forest', 'On a sandy beach', 'In a river', 'In a zoo'], answer: 1 },
      { q: 'What was the biggest danger for the baby turtles?', options: ['The hot sand', 'Seagulls trying to eat them', 'Strong wind', 'Big fish in the ocean'], answer: 1 },
      { q: 'Which word best describes Timmy?', options: ['Lazy', 'Brave and determined', 'Scared and weak', 'Angry and mean'], answer: 1 },
      { q: 'What will Timmy probably do in the future?', options: ['Never go in the ocean again', 'Return to the same beach to lay eggs', 'Stay on the beach forever', 'Fight the seagulls'], answer: 1 },
    ],
  },
  {
    title: 'The Mystery of the Missing Seeds',
    passage: 'Emma planted sunflower seeds in her garden last spring. Every day she watered them and pulled out the weeds. After two weeks, tiny green sprouts appeared from the soil. Emma was very excited! But one morning, she found that some sprouts were missing. She looked around and saw small footprints in the dirt. "Who took my sunflowers?" she wondered. She decided to stay up and watch the garden that night. Around midnight, she saw a small rabbit hopping into her garden. The rabbit carefully dug up a sprout and ate it. Instead of getting angry, Emma put some carrots at the edge of the garden. The next night, the rabbit ate the carrots and left her sunflowers alone. By summer, Emma had beautiful tall sunflowers, and every evening, the rabbit would visit for a carrot snack.',
    questions: [
      { q: 'What happened to Emma\'s sunflower sprouts?', options: ['They died from lack of water', 'A rabbit was eating them', 'The wind blew them away', 'Emma pulled them out herself'], answer: 1 },
      { q: 'How did Emma solve the problem?', options: ['She caught and scared the rabbit away', 'She put carrots for the rabbit to eat instead', 'She built a tall fence', 'She stopped watering the sunflowers'], answer: 1 },
      { q: 'What is the best title for this story?', options: ['The Hungry Rabbit', 'How to Grow Sunflowers', 'Emma and the Clever Solution', 'Spring Garden Problems'], answer: 2 },
      { q: 'What kind of person is Emma?', options: ['Impatient and angry', 'Kind and smart', 'Lazy and careless', 'Shy and scared'], answer: 1 },
    ],
  },
  {
    title: 'The Invention of the Telephone',
    passage: 'Long ago, if you wanted to talk to someone far away, you had to write a letter. It could take weeks or even months to get a reply! Alexander Graham Bell wanted to change that. He worked for many years trying to send voices through wires. Many people thought his idea was impossible and laughed at him. But Bell did not give up. On March 10, 1876, he spoke the first words ever heard through a telephone: "Mr. Watson, come here. I want to see you." His assistant, Thomas Watson, heard him clearly from another room! This invention changed the world forever. Today, we can talk to people on the other side of the planet instantly, thanks to Bell\'s hard work and imagination.',
    questions: [
      { q: 'Before the telephone, how did people communicate over long distances?', options: ['By email', 'By writing letters', 'By shouting loudly', 'By sending birds'], answer: 1 },
      { q: 'What did people think of Bell\'s idea at first?', options: ['Everyone loved it', 'They thought it was impossible', 'They gave him money right away', 'They wanted to help him'], answer: 1 },
      { q: 'What was the first message sent through a telephone?', options: ['"Hello, how are you?"', '"Mr. Watson, come here. I want to see you."', '"Can you hear me?"', '"The telephone works!"'], answer: 1 },
      { q: 'What lesson can we learn from Bell\'s story?', options: ['Inventions are easy to make', 'Never give up on your dreams', 'Letters are better than phones', 'You need a lot of money to invent things'], answer: 1 },
    ],
  },
];

// --- Export for module use ---
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    RAZ_CURRICULUM, RAZ_LEVELS,
    CHINESE_WRITING_TOPICS, CHINESE_READINGS, CHINESE_WORDS,
    generateArithmetic, MATH_WORD_PROBLEMS,
    ENGLISH_VOCAB, ENGLISH_GRAMMAR, ENGLISH_READINGS,
    POKEMON_PARTNERS, DAILY_QUOTES, BADGES, getDailyMissions,
    SUBJECT_TASKS, DEFAULT_SUBJECT_TASKS, HABITS, DEFAULT_HABITS,
    COLLECTIBLE_POKEMON, BATTLE_OPPONENTS,
    WEEKDAY_NAMES, getTodayWeekday, taskActiveToday,
    loadSubjectTasks, saveSubjectTasks, loadHabits, saveHabits,
    nextTaskId, nextHabitId,
  };
}
