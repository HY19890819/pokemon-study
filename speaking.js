/* ============================================
   Speaking Module - RAZ 英语口语 (Multi-Level)
   Handles: TTS, Speech Recognition, Timer, Level Progression
   ============================================ */

const SpeakingModule = {
  // State
  currentLevel: 'B',
  currentLessonIndex: 0,
  currentSentenceIndex: 0,
  isPlaying: false,
  timerSeconds: 15 * 60,
  phaseDuration: 5 * 60,
  currentPhase: 'teach',
  timerInterval: null,
  isTimerRunning: false,
  recognition: null,
  isRecognizing: false,
  speechSynth: window.speechSynthesis,
  selectedVoice: null,
  slowMode: false,
  dailyLog: [],
  completedLessons: {},      // { 'B': [0,1,2,...], 'C': [], ... }
  unlockedLevels: ['B'],     // Levels the user can access

  // Get current level's lessons
  get lessons() {
    return RAZ_CURRICULUM[this.currentLevel] || RAZ_CURRICULUM['B'];
  },

  // Initialize
  init() {
    this.loadProgress();
    this.loadDailyLog();
    this.setupSpeechSynth();
    this.setupRecognition();
    this.renderLesson();
    this.bindEvents();
    this.updateTimerDisplay();
    this.renderLevelSelector();
  },

  // --- Level Progress ---
  loadProgress() {
    const saved = localStorage.getItem('raz_progress');
    if (saved) {
      const data = JSON.parse(saved);
      this.completedLessons = data.completedLessons || { 'B': [] };
      this.unlockedLevels = data.unlockedLevels || ['B'];
      this.currentLevel = data.currentLevel || 'B';
      this.currentLessonIndex = data.currentLessonIndex || 0;
    } else {
      this.completedLessons = { 'B': [], 'C': [], 'D': [], 'E': [] };
      this.unlockedLevels = ['B'];
      this.currentLevel = 'B';
      this.currentLessonIndex = 0;
    }
  },

  saveProgress() {
    localStorage.setItem('raz_progress', JSON.stringify({
      completedLessons: this.completedLessons,
      unlockedLevels: this.unlockedLevels,
      currentLevel: this.currentLevel,
      currentLessonIndex: this.currentLessonIndex,
    }));
  },

  isLessonCompleted(level, lessonId) {
    return (this.completedLessons[level] || []).includes(lessonId);
  },

  markLessonCompleted() {
    const lessons = RAZ_CURRICULUM[this.currentLevel];
    if (!lessons) return;
    const lesson = lessons[this.currentLessonIndex];
    if (!lesson) return;

    if (!this.completedLessons[this.currentLevel]) {
      this.completedLessons[this.currentLevel] = [];
    }
    if (!this.completedLessons[this.currentLevel].includes(lesson.id)) {
      this.completedLessons[this.currentLevel].push(lesson.id);
    }

    // Check if all lessons in current level are done
    const allDone = lessons.every(l => this.completedLessons[this.currentLevel].includes(l.id));
    if (allDone) {
      // Unlock next level
      const currentIdx = RAZ_LEVELS.indexOf(this.currentLevel);
      const nextLevel = RAZ_LEVELS[currentIdx + 1];
      if (nextLevel && !this.unlockedLevels.includes(nextLevel)) {
        this.unlockedLevels.push(nextLevel);
        this.showLevelUpModal(nextLevel);
      }
    }
    this.saveProgress();
    this.renderLevelSelector();
    this.renderLesson();
  },

  showLevelUpModal(nextLevel) {
    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    content.innerHTML = `
      <div class="modal-icon">🎉</div>
      <div class="modal-title">级别提升！</div>
      <div class="modal-message">
        恭喜！你完成了 RAZ ${this.currentLevel} 级的所有内容！<br>
        <strong>${nextLevel} 级</strong> 已经解锁啦！
      </div>
      <div class="modal-reward">🏆 新级别解锁</div>
      <button class="poke-btn primary" onclick="document.getElementById('modalOverlay').style.display='none';SpeakingModule.switchLevel('${nextLevel}')">
        进入 ${nextLevel} 级！
      </button>
    `;
    overlay.style.display = 'flex';
  },

  switchLevel(level) {
    if (!this.unlockedLevels.includes(level)) {
      alert('这个级别还没解锁哦！先完成当前级别的所有课程吧~');
      return;
    }
    this.currentLevel = level;
    this.currentLessonIndex = 0;
    this.currentSentenceIndex = 0;
    this.saveProgress();
    this.renderLevelSelector();
    this.renderLesson();
  },

  renderLevelSelector() {
    const container = document.getElementById('razLevelSelector');
    if (!container) return;
    container.innerHTML = RAZ_LEVELS.map(level => {
      const isUnlocked = this.unlockedLevels.includes(level);
      const isCurrent = this.currentLevel === level;
      const totalLessons = RAZ_CURRICULUM[level].length;
      const completedCount = (this.completedLessons[level] || []).length;
      return `
        <div class="raz-level-card ${isCurrent ? 'current' : ''} ${!isUnlocked ? 'locked' : ''}"
             onclick="${isUnlocked ? `SpeakingModule.switchLevel('${level}')` : ''}">
          <div class="raz-level-letter">${level}</div>
          <div class="raz-level-info">
            <span class="raz-level-label">Level ${level}</span>
            <span class="raz-level-progress">${completedCount}/${totalLessons} 课</span>
          </div>
          ${!isUnlocked ? '<div class="raz-level-lock">🔒</div>' : (completedCount === totalLessons ? '<div class="raz-level-done">✅</div>' : '')}
        </div>
      `;
    }).join('');

    // Update level badge in header
    const badge = document.querySelector('.level-badge');
    if (badge) badge.textContent = this.currentLevel + '级';
    const razLevelSpan = document.getElementById('razLevelBadge');
    if (razLevelSpan) razLevelSpan.textContent = 'RAZ Level ' + this.currentLevel;
  },

  // --- Speech Synthesis ---
  setupSpeechSynth() {
    const loadVoices = () => {
      const voices = this.speechSynth.getVoices();
      this.selectedVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Female'))
        || voices.find(v => v.lang.startsWith('en-US'))
        || voices.find(v => v.lang.startsWith('en'))
        || voices[0];
    };
    loadVoices();
    this.speechSynth.onvoiceschanged = loadVoices;
  },

  speak(text, callback) {
    this.speechSynth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = this.selectedVoice;
    utterance.rate = this.slowMode ? 0.65 : 0.9;
    utterance.pitch = 1.1;
    utterance.volume = 1;
    this.updateSpeechStatus('speaking', '正在朗读...');
    this.speechSynth.speak(utterance);
    utterance.onend = () => {
      this.updateSpeechStatus('idle', '准备就绪');
      if (callback) callback();
    };
  },

  speakAllSentences(index = 0) {
    const lessons = this.lessons;
    const lesson = lessons[this.currentLessonIndex];
    if (index >= lesson.sentences.length) {
      this.isPlaying = false;
      this.updateSpeechStatus('idle', '朗读完毕！');
      return;
    }
    const sentence = lesson.sentences[index];
    this.highlightSentence(index);
    this.speak(sentence.en, () => {
      setTimeout(() => { this.speakAllSentences(index + 1); }, 800);
    });
  },

  speakCurrentSentence() {
    const lessons = this.lessons;
    const lesson = lessons[this.currentLessonIndex];
    const sentence = lesson.sentences[this.currentSentenceIndex];
    this.highlightSentence(this.currentSentenceIndex);
    this.speak(sentence.en);
  },

  speakSlowly(text) {
    this.slowMode = true;
    this.speak(text, () => { this.slowMode = false; });
  },

  // --- Speech Recognition ---
  setupRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { console.warn('Speech recognition not supported'); return; }
    this.recognition = new SpeechRecognition();
    this.recognition.lang = 'en-US';
    this.recognition.interimResults = true;
    this.recognition.maxAlternatives = 1;

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim().toLowerCase();
      const confidence = event.results[0][0].confidence;
      document.getElementById('speechFeedback').style.display = 'block';
      const lessons = this.lessons;
      const expectedSentence = lessons[this.currentLessonIndex]
        .sentences[this.currentSentenceIndex].en.toLowerCase();
      this.evaluateSpeech(transcript, expectedSentence, confidence);
    };

    this.recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      this.updateSpeechStatus('idle', '识别出错，请再试一次');
      this.isRecognizing = false;
    };

    this.recognition.onend = () => {
      if (this.isRecognizing) {
        setTimeout(() => { if (this.isRecognizing) this.recognition.start(); }, 300);
      } else {
        this.updateSpeechStatus('idle', '准备就绪');
      }
    };
  },

  startRecognition() {
    if (!this.recognition) {
      alert('你的浏览器不支持语音识别功能，请使用Chrome浏览器打开。');
      return;
    }
    this.isRecognizing = true;
    this.updateSpeechStatus('listening', '正在聆听...请朗读');
    document.getElementById('speechFeedback').style.display = 'none';
    try { this.recognition.start(); } catch (e) { this.isRecognizing = true; }
  },

  stopRecognition() {
    this.isRecognizing = false;
    if (this.recognition) { try { this.recognition.stop(); } catch (e) { /* ignore */ } }
    this.updateSpeechStatus('idle', '准备就绪');
  },

  evaluateSpeech(spoken, expected, confidence) {
    const feedbackDiv = document.getElementById('speechFeedback');
    const starsDiv = document.getElementById('feedbackStars');
    const msgP = document.getElementById('feedbackMessage');
    const spokenWords = spoken.split(/\s+/);
    const expectedWords = expected.split(/\s+/);
    let matchCount = 0;
    for (const word of spokenWords) { if (expectedWords.includes(word)) matchCount++; }
    const score = Math.min(matchCount / expectedWords.length, 1);
    const adjustedScore = score * 0.7 + confidence * 0.3;
    const stars = adjustedScore > 0.85 ? 5 : adjustedScore > 0.7 ? 4 : adjustedScore > 0.5 ? 3 : adjustedScore > 0.3 ? 2 : 1;
    const starStr = '\u2B50'.repeat(stars) + '\u2606'.repeat(5 - stars);

    let message;
    if (stars >= 4) message = '太棒了！发音非常好！皮卡丘为你骄傲！\u26A1';
    else if (stars >= 3) message = '不错哦！继续加油，你会越来越好的！';
    else if (stars >= 2) message = '加油！多听几遍老师的读音，再来一次！';
    else message = '没关系，让我们再听听老师的发音，慢慢来！';

    starsDiv.innerHTML = starStr;
    msgP.textContent = message;
    this.addLogEntry('跟读练习', '"' + expected + '" \u2192 ' + stars + '\u2B50');
  },

  // --- Timer ---
  startTimer() {
    if (this.isTimerRunning) return;
    this.isTimerRunning = true;
    this.currentPhase = 'teach';
    this.updatePhaseDisplay();
    this.updateTimerDisplay();

    this.timerInterval = setInterval(() => {
      this.timerSeconds--;
      this.updateTimerDisplay();
      const elapsed = 15 * 60 - this.timerSeconds;
      if (elapsed >= 10 * 60) this.currentPhase = 'output';
      else if (elapsed >= 5 * 60) this.currentPhase = 'practice';
      this.updatePhaseDisplay();
      if (this.timerSeconds <= 0) { this.stopTimer(); this.onTimerComplete(); }
    }, 1000);

    this.stopRecognition();
    this.speakAllSentences(0);
  },

  stopTimer() {
    this.isTimerRunning = false;
    if (this.timerInterval) { clearInterval(this.timerInterval); this.timerInterval = null; }
    this.stopRecognition();
    this.speechSynth.cancel();
  },

  updateTimerDisplay() {
    const display = document.getElementById('timerDisplay');
    const mins = Math.floor(this.timerSeconds / 60);
    const secs = this.timerSeconds % 60;
    display.textContent = String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
    if (this.timerSeconds < 60) display.classList.add('warning');
    else display.classList.remove('warning');
  },

  updatePhaseDisplay() {
    document.querySelectorAll('.timer-phase').forEach(el => el.classList.remove('active', 'done'));
    const phases = ['teach', 'practice', 'output'];
    const currentIdx = phases.indexOf(this.currentPhase);
    phases.forEach((phase, i) => {
      const el = document.querySelector('.timer-phase[data-phase="' + phase + '"]');
      if (i < currentIdx) el.classList.add('done');
      else if (i === currentIdx) el.classList.add('active');
    });
  },

  onTimerComplete() {
    const lessons = this.lessons;
    const lesson = lessons[this.currentLessonIndex];
    this.addLogEntry('今日口语', '完成15分钟训练 - ' + this.currentLevel + '级 ' + lesson.title + ' \u2705');
    // Mark lesson as completed
    this.markLessonCompleted();
    this.showCompletionModal();
    if (typeof App !== 'undefined') {
      App.completeMission('mission-speaking');
    }
  },

  showCompletionModal() {
    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    const pokemons = ['\u26A1皮卡丘', '\uD83D\uDD25小火龙', '\uD83D\uDCA7杰尼龟', '\uD83C\uDF31妙蛙种子'];
    const randomPoke = pokemons[Math.floor(Math.random() * pokemons.length)];
    content.innerHTML = `
      <div class="modal-icon">\uD83C\uDF89</div>
      <div class="modal-title">太厉害了！</div>
      <div class="modal-message">
        你完成了今天15分钟的口语训练！<br>
        ${randomPoke}为你感到骄傲！
      </div>
      <div class="modal-reward">\u2B50 +40 EXP</div>
      <button class="poke-btn primary" onclick="document.getElementById('modalOverlay').style.display='none'">
        继续加油！
      </button>
    `;
    overlay.style.display = 'flex';
  },

  // --- Lesson Navigation ---
  prevLesson() {
    if (this.currentLessonIndex > 0) {
      this.currentLessonIndex--;
    } else {
      // Go to previous level's last lesson if possible
      const currentIdx = RAZ_LEVELS.indexOf(this.currentLevel);
      if (currentIdx > 0 && this.unlockedLevels.includes(RAZ_LEVELS[currentIdx - 1])) {
        this.currentLevel = RAZ_LEVELS[currentIdx - 1];
        this.currentLessonIndex = RAZ_CURRICULUM[this.currentLevel].length - 1;
      }
    }
    this.currentSentenceIndex = 0;
    this.saveProgress();
    this.renderLevelSelector();
    this.renderLesson();
  },

  nextLesson() {
    const lessons = this.lessons;
    if (this.currentLessonIndex < lessons.length - 1) {
      this.currentLessonIndex++;
    } else {
      // Check if next level is unlocked
      const currentIdx = RAZ_LEVELS.indexOf(this.currentLevel);
      const nextLevel = RAZ_LEVELS[currentIdx + 1];
      if (nextLevel && this.unlockedLevels.includes(nextLevel)) {
        this.currentLevel = nextLevel;
        this.currentLessonIndex = 0;
      } else if (nextLevel && !this.unlockedLevels.includes(nextLevel)) {
        alert('完成当前级别所有课程后，' + nextLevel + '级就会解锁哦！');
        return;
      }
    }
    this.currentSentenceIndex = 0;
    this.saveProgress();
    this.renderLevelSelector();
    this.renderLesson();
  },

  // --- Rendering ---
  renderLesson() {
    const lessons = this.lessons;
    const lesson = lessons[this.currentLessonIndex];
    document.getElementById('razTitle').textContent = lesson.title;
    document.getElementById('lessonIndicator').textContent =
      (this.currentLessonIndex + 1) + '/' + lessons.length;

    // Show completion status
    const isDone = this.isLessonCompleted(this.currentLevel, lesson.id);

    // Render sentences with completion status
    const passageDiv = document.getElementById('razPassage');
    passageDiv.innerHTML = lesson.sentences.map((s, i) =>
      '<div class="raz-sentence' + (isDone ? ' done' : '') + '" data-idx="' + i + '" onclick="SpeakingModule.selectSentence(' + i + ')">' +
        '<strong>' + s.en + '</strong>' +
        '<br><small style="color:#888;">' + s.cn + '</small>' +
      '</div>'
    ).join('');

    // Render vocabulary
    const vocabDiv = document.getElementById('vocabList');
    vocabDiv.innerHTML = lesson.vocabulary.map(v =>
      '<div class="vocab-item" onclick="SpeakingModule.speakWord(\'' + v.en + '\')">' +
        '<span class="vocab-en">' + v.en + '</span>' +
        '<span class="vocab-cn">' + v.cn + '</span>' +
      '</div>'
    ).join('');

    this.highlightSentence(0);
  },

  selectSentence(idx) {
    this.currentSentenceIndex = idx;
    this.highlightSentence(idx);
  },

  highlightSentence(idx) {
    this.currentSentenceIndex = idx;
    document.querySelectorAll('.raz-sentence').forEach(el => el.classList.remove('active-sentence'));
    const target = document.querySelector('.raz-sentence[data-idx="' + idx + '"]');
    if (target) {
      target.classList.add('active-sentence');
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  },

  speakWord(word) { this.speak(word); },

  updateSpeechStatus(status, text) {
    const dot = document.querySelector('.status-dot');
    const textEl = document.getElementById('speechStatusText');
    if (!dot || !textEl) return;
    dot.className = 'status-dot';
    if (status === 'speaking') dot.classList.add('speaking');
    if (status === 'listening') dot.classList.add('listening');
    textEl.textContent = text;
  },

  // --- Daily Log ---
  loadDailyLog() {
    const today = new Date().toISOString().split('T')[0];
    const saved = localStorage.getItem('raz_daily_log');
    if (saved) {
      const log = JSON.parse(saved);
      if (log.date === today) {
        this.dailyLog = log.entries || [];
        this.timerSeconds = log.remainingTime || 15 * 60;
      } else {
        this.dailyLog = [];
        this.timerSeconds = 15 * 60;
        this.saveDailyLog();
      }
    }
    this.renderLog();
  },

  saveDailyLog() {
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem('raz_daily_log', JSON.stringify({
      date: today, entries: this.dailyLog, remainingTime: this.timerSeconds,
    }));
  },

  addLogEntry(type, content) {
    const now = new Date();
    const time = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    this.dailyLog.unshift({ type, content, time });
    this.saveDailyLog();
    this.renderLog();
  },

  renderLog() {
    const logDiv = document.getElementById('razLog');
    if (!logDiv) return;
    if (this.dailyLog.length === 0) {
      logDiv.innerHTML = '<div class="log-empty">今天还没有练习哦～</div>';
      return;
    }
    logDiv.innerHTML = this.dailyLog.map(entry =>
      '<div class="log-item"><span class="log-date">' + entry.time + '</span><span class="log-content">' + entry.content + '</span></div>'
    ).join('');
  },

  // --- Event Bindings ---
  bindEvents() {
    document.getElementById('btnStartSpeaking').addEventListener('click', () => {
      if (this.isTimerRunning) {
        this.stopTimer();
        document.getElementById('btnStartSpeaking').textContent = '\u25B6\uFE0F 继续训练';
        this.addLogEntry('计时暂停', '口语训练暂停中...');
      } else {
        document.getElementById('btnStartSpeaking').textContent = '\u23F8\uFE0F 暂停训练';
        this.startTimer();
      }
    });

    document.getElementById('btnPrevLesson').addEventListener('click', () => this.prevLesson());
    document.getElementById('btnNextLesson').addEventListener('click', () => this.nextLesson());

    document.getElementById('btnListen').addEventListener('click', () => {
      this.isPlaying = true; this.speakAllSentences(0);
    });

    document.getElementById('btnRepeat').addEventListener('click', () => { this.speakCurrentSentence(); });

    document.getElementById('btnRecord').addEventListener('click', () => {
      if (this.isRecognizing) {
        this.stopRecognition();
        document.getElementById('btnRecord').textContent = '\uD83C\uDF99\uFE0F 我来读';
      } else {
        this.startRecognition();
        document.getElementById('btnRecord').textContent = '\u23F9\uFE0F 停止录音';
      }
    });

    document.getElementById('btnSlowDown').addEventListener('click', () => {
      const lessons = this.lessons;
      const lesson = lessons[this.currentLessonIndex];
      const sentence = lesson.sentences[this.currentSentenceIndex];
      this.speakSlowly(sentence.en);
    });
  },
};

// Auto-init when DOM ready
document.addEventListener('DOMContentLoaded', () => { SpeakingModule.init(); });
