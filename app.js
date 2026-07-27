/* ============================================
   App - Main Application Logic
   ============================================ */

const App = {
  // State
  currentTab: 'dashboard',
  userData: null,
  missions: [],
  currentVocabIdx: 0,
  currentGrammarIdx: 0,
  currentEngReadingIdx: 0,
  _pendingTaskId: null,
  _taskManageSubject: null,
  _passwordCallback: null,

  // --- Init ---
  init() {
    this.loadUserData();
    this.reloadTaskData();
    this.setupNavigation();
    this.setupDashboard();
    this.setupSubjectTasks();
    this.setupHabits();
    this.setupEnglishVocab();
    this.setupEnglishGrammar();
    this.setupEnglishReading();
    this.setupSubjectMenus();
    this.renderPokedex();
    this.updateBattleStatus();
    this.updateClock();
    setInterval(() => this.updateClock(), 30000);
    this.updateDashboard();
  },

  reloadTaskData() {
    SUBJECT_TASKS = loadSubjectTasks();
    HABITS = loadHabits();
  },

  // --- User Data Persistence ---
  loadUserData() {
    const saved = localStorage.getItem('pokemon_study_data');
    const today = new Date().toISOString().split('T')[0];

    if (saved) {
      this.userData = JSON.parse(saved);
      if (this.userData.lastDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        const prevDailyMissions = this.userData.dailyMissions || {};
        const allMissions = getDailyMissions();
        const prevAllDone = allMissions.every(m => prevDailyMissions[m.id]);

        if (this.userData.lastDate === yesterdayStr && prevAllDone) {
          this.userData.fullCompleteDays = (this.userData.fullCompleteDays || 0) + 1;
        } else if (this.userData.lastDate !== yesterdayStr || !prevAllDone) {
          this.userData.fullCompleteDays = 0;
        }

        if (this.userData.lastDate === yesterdayStr) {
          this.userData.streakDays++;
        } else {
          this.userData.streakDays = 0;
        }
        this.userData.lastDate = today;
        this.userData.dailyMissions = {};
        this.userData.taskStatuses = {};
        this.userData._caughtToday = false;
      }
    } else {
      this.userData = {
        lastDate: today,
        streakDays: 0,
        exp: 0,
        level: 1,
        totalTasks: 0,
        totalMinutes: 0,
        dailyMissions: {},
        taskStatuses: {},
        badges: [],
        partner: 'pikachu',
        caughtPokemon: [1],
        fullCompleteDays: 0,
        battleCount: 0,
        battleWins: 0,
        _caughtToday: false,
      };
    }
    this.saveUserData();
  },

  saveUserData() {
    localStorage.setItem('pokemon_study_data', JSON.stringify(this.userData));
  },

  // --- Navigation ---
  setupNavigation() {
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const targetTab = tab.dataset.tab;
        this.switchTab(targetTab);
      });
    });
  },

  switchTab(tab) {
    this.currentTab = tab;
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.nav-tab[data-tab="${tab}"]`).classList.add('active');
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.getElementById(`tab-${tab}`).classList.add('active');

    if (tab === 'speaking') {
      // Refresh speaking module if needed
    }
    if (tab === 'tasks') {
      this.reloadTaskData();
      this.renderSubjectTasks();
    }
    if (tab === 'habits') {
      this.reloadTaskData();
      this.renderHabits();
    }
    if (tab === 'dashboard') {
      this.reloadTaskData();
      this.updateDashboard();
    }
    if (tab === 'pokedex') {
      this.renderPokedex();
      this.updateBattleStatus();
    }
  },

  // --- Dashboard ---
  setupDashboard() {
    document.getElementById('dateToday').textContent = new Date().toLocaleDateString('zh-CN', {
      year: 'numeric', month: 'long', day: 'numeric', weekday: 'long',
    });
    this.renderDailyMissions();
    this.renderBadges();
    this.updatePartnerDisplay();
    this.updateStats();
  },

  updateDashboard() {
    this.renderDailyMissions();
    this.renderBadges();
    this.updatePartnerDisplay();
    this.updateStats();
    this.updateMissionProgress();
    this.renderPokedex();
    this.updateBattleStatus();
  },

  renderDailyMissions() {
    const list = document.getElementById('dailyMissions');
    this.missions = getDailyMissions();
    list.innerHTML = this.missions.map(m => {
      const done = this.userData.dailyMissions[m.id];
      return `
        <div class="mission-item ${done ? 'done' : ''}" data-mission="${m.id}">
          <div class="mission-check" onclick="App.toggleMission('${m.id}')">${done ? '✅' : ''}</div>
          <div class="mission-info">
            <div class="mission-name">${m.name}</div>
            <div class="mission-desc">${m.desc}</div>
          </div>
          <div class="mission-reward">${m.reward}</div>
        </div>
      `;
    }).join('');
    this.updateMissionProgress();
  },

  toggleMission(missionId) {
    if (this.userData.dailyMissions[missionId]) return;

    const mission = this.missions.find(m => m.id === missionId);
    if (!mission) return;

    if (missionId === 'mission-tasks' || missionId === 'mission-habits') {
      // Can only be completed via task/habit confirmation
      return;
    }

    this.userData.dailyMissions[missionId] = true;
    this.userData.totalTasks++;

    let exp = 20;
    if (missionId === 'mission-speaking') exp = 40;
    if (missionId === 'mission-all') exp = 50;
    this.addExp(exp);

    if (mission.subject && mission.subject !== 'all') {
      this.switchTab(mission.subject);
    }

    this.saveUserData();
    this.updateDashboard();
    this.checkBadges();
  },

  completeMission(missionId) {
    if (!this.userData.dailyMissions[missionId]) {
      this.userData.dailyMissions[missionId] = true;
      this.userData.totalTasks++;
      let exp = 20;
      if (missionId === 'mission-speaking') exp = 40;
      if (missionId === 'mission-all') exp = 50;
      if (missionId === 'mission-tasks') exp = 30;
      this.addExp(exp);
      this.saveUserData();
      this.updateDashboard();
      this.checkBadges();
    }
  },

  updateMissionProgress() {
    const done = Object.keys(this.userData.dailyMissions).length;
    const total = this.missions.length;
    const pct = total > 0 ? (done / total) * 100 : 0;
    document.getElementById('dailyProgressBar').style.width = pct + '%';
    document.getElementById('dailyProgressText').textContent = `${done}/${total} 完成`;

    if (done >= total - 1) {
      const allDone = this.missions.filter(m => m.id !== 'mission-all')
        .every(m => this.userData.dailyMissions[m.id]);
      if (allDone && !this.userData.dailyMissions['mission-all']) {
        setTimeout(() => this.completeMission('mission-all'), 500);
      }
    }

    if (done >= total && !this.userData._caughtToday) {
      const fullyDone = this.missions.every(m => this.userData.dailyMissions[m.id]);
      if (fullyDone) {
        this.userData._caughtToday = true;
        this.saveUserData();
        setTimeout(() => this.catchPokemon(), 800);
      }
    }
  },

  // --- EXP & Level ---
  addExp(amount) {
    this.userData.exp += amount;
    const neededExp = this.userData.level * 100;
    if (this.userData.exp >= neededExp) {
      this.userData.exp -= neededExp;
      this.userData.level++;
      this.showLevelUpModal();
    }
    this.updatePartnerDisplay();
    this.saveUserData();
  },

  showLevelUpModal() {
    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    content.innerHTML = `
      <div class="modal-icon">🎊</div>
      <div class="modal-title">升级了！</div>
      <div class="modal-message">
        恭喜！你的伙伴升级到了 <strong>Lv.${this.userData.level}</strong>！<br>
        宝可梦变得更强了！
      </div>
      <button class="poke-btn primary" onclick="document.getElementById('modalOverlay').style.display='none'">
        太棒了！
      </button>
    `;
    overlay.style.display = 'flex';
  },

  // --- Partner ---
  updatePartnerDisplay() {
    const partner = POKEMON_PARTNERS[0];
    const neededExp = this.userData.level * 100;
    const expPct = (this.userData.exp / neededExp) * 100;

    document.getElementById('partnerLevel').textContent = this.userData.level;
    document.getElementById('partnerNameLarge').textContent = partner.name;
    document.getElementById('partnerAnimation').textContent = partner.sprite;
    document.getElementById('partnerMotto').textContent = partner.motto;
    document.getElementById('expBar').style.width = expPct + '%';
    document.getElementById('expText').textContent = `EXP: ${this.userData.exp}/${neededExp}`;

    document.getElementById('partnerDisplay').querySelector('.partner-sprite').textContent = partner.sprite;
    document.getElementById('partnerDisplay').querySelector('.partner-name').textContent = partner.name;
  },

  // --- Stats ---
  updateStats() {
    document.getElementById('statTasks').textContent = this.userData.totalTasks;
    document.getElementById('statStreak').textContent = this.userData.streakDays;
    document.getElementById('statBadges').textContent = (this.userData.caughtPokemon || []).length;
    document.getElementById('streakDays').textContent = this.userData.streakDays;
    const minutes = this.userData.totalTasks * 10 + Math.floor(Math.random() * 15);
    document.getElementById('statMinutes').textContent = minutes;
  },

  // --- Badges ---
  renderBadges() {
    const grid = document.getElementById('badgesGrid');
    grid.innerHTML = BADGES.map(b => {
      const earned = this.userData.badges.includes(b.id);
      return `
        <div class="badge-item ${earned ? 'earned' : ''}" title="${b.desc}">
          <span class="badge-icon">${b.icon}</span>
          <span class="badge-name">${earned ? b.name : '???'}</span>
        </div>
      `;
    }).join('');
  },

  checkBadges() {
    const newBadges = [];
    const b = this.userData;

    if (!this.hasBadge('allround') && 
        b.dailyMissions['mission-tasks'] && b.dailyMissions['mission-english'] && 
        b.dailyMissions['mission-speaking'] && b.dailyMissions['mission-habits']) {
      newBadges.push('allround');
    }
    if (!this.hasBadge('streak3') && b.streakDays >= 3) newBadges.push('streak3');
    if (!this.hasBadge('streak7') && b.streakDays >= 7) newBadges.push('streak7');
    if (!this.hasBadge('streak14') && b.streakDays >= 14) newBadges.push('streak14');
    if (!this.hasBadge('speaking') && this.countSpeakingDays() >= 7) newBadges.push('speaking');

    newBadges.forEach(badgeId => {
      b.badges.push(badgeId);
      this.showBadgeModal(badgeId);
    });

    if (newBadges.length > 0) {
      this.saveUserData();
      this.renderBadges();
    }
  },

  hasBadge(id) { return this.userData.badges.includes(id); },

  countSpeakingDays() {
    return this.userData.dailyMissions['mission-speaking'] ? 
      (this.userData.streakDays || 1) : 0;
  },

  showBadgeModal(badgeId) {
    const badge = BADGES.find(b => b.id === badgeId);
    if (!badge) return;
    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    content.innerHTML = `
      <div class="modal-icon">${badge.icon}</div>
      <div class="modal-title">获得新徽章！</div>
      <div class="modal-message">
        <strong>${badge.name}</strong><br>
        ${badge.desc}
      </div>
      <div class="modal-reward" style="font-size: 48px;">${badge.icon}</div>
      <button class="poke-btn primary" onclick="document.getElementById('modalOverlay').style.display='none'">
        收到！
      </button>
    `;
    overlay.style.display = 'flex';
  },

  // ============================================
  // Subject Tasks (语文+数学 打卡系统 + 管理)
  // ============================================
  setupSubjectTasks() {
    this.renderSubjectTasks();
    const fileInput = document.getElementById('taskPhotoInput');
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file || !this._pendingTaskId) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          this.saveTaskPhoto(this._pendingTaskId, ev.target.result);
          this.renderSubjectTasks();
          fileInput.value = '';
        };
        reader.readAsDataURL(file);
      });
    }
    // Task add button
    document.getElementById('btnAddTask').addEventListener('click', () => this.addTask());
  },

  renderSubjectTasks() {
    this.renderOneTaskList('chinese', 'chineseTaskList', 'chineseTaskProgress', SUBJECT_TASKS.chinese || []);
    this.renderOneTaskList('math', 'mathTaskList', 'mathTaskProgress', SUBJECT_TASKS.math || []);
  },

  renderOneTaskList(subject, listId, progressId, tasks) {
    const list = document.getElementById(listId);
    const progressEl = document.getElementById(progressId);
    if (!list) return;

    const statuses = this.userData.taskStatuses || {};
    const todayTasks = tasks.filter(t => taskActiveToday(t));
    const confirmed = todayTasks.filter(t => (statuses[t.id] || {}).status === 'confirmed').length;

    if (progressEl) {
      progressEl.textContent = `${confirmed}/${todayTasks.length}`;
      progressEl.style.background = confirmed === todayTasks.length && todayTasks.length > 0 ? 'var(--poke-grass)' :
                                     confirmed > 0 ? 'var(--poke-yellow)' : '';
      if (confirmed > 0 && confirmed < todayTasks.length) {
        progressEl.style.color = 'var(--poke-dark)';
      } else if (confirmed === todayTasks.length && todayTasks.length > 0) {
        progressEl.style.color = '#fff';
      } else {
        progressEl.style.color = '';
        progressEl.style.background = '';
      }
    }

    list.innerHTML = tasks.map(task => {
      const st = statuses[task.id] || { status: 'pending' };
      const isPending = st.status === 'pending';
      const isUploaded = st.status === 'uploaded';
      const isConfirmed = st.status === 'confirmed';
      const active = taskActiveToday(task);

      // Day dots
      const dayDots = WEEKDAY_NAMES.map((name, idx) => {
        const on = (task.days || []).includes(idx);
        const today = idx === getTodayWeekday();
        return `<span class="task-day-dot ${on ? 'active' : ''} ${on && today ? 'today' : ''}">${name.charAt(1)}</span>`;
      }).join('');

      let statusTag = '';
      let actions = '';

      if (!active) {
        statusTag = '<span class="task-status-tag" style="background:#ccc;color:#999;">⏸ 今天休息</span>';
      } else if (isPending) {
        statusTag = '<span class="task-status-tag">⏳ 未开始</span>';
        actions = `<button class="task-btn upload" onclick="App.openPhotoUpload('${task.id}')">📷 上传打卡</button>`;
      } else if (isUploaded) {
        statusTag = '<span class="task-status-tag">⏰ 待家长确认</span>';
        const previewHtml = st.image ?
          `<img class="task-photo-preview" src="${st.image}" onclick="App.enlargePhoto('${task.id}')" title="点击查看大图">` : '';
        actions = `
          ${previewHtml}
          <button class="task-btn confirm" onclick="App.confirmTask('${task.id}')">✅ 家长确认</button>
          <button class="task-btn reset" onclick="App.resetTask('${task.id}')">🔄</button>
        `;
      } else if (isConfirmed) {
        statusTag = '<span class="task-status-tag">✅ 已确认</span>';
        const previewHtml = st.image ?
          `<img class="task-photo-preview" src="${st.image}" onclick="App.enlargePhoto('${task.id}')" title="点击查看大图">` : '';
        actions = previewHtml;
      }

      return `
        <div class="task-item status-${st.status} ${!active ? 'not-today-task' : ''}">
          <span class="task-icon">${task.icon}</span>
          <div class="task-info">
            <div class="task-name">${task.name}</div>
            <div class="task-desc">${task.desc}</div>
            <div class="task-days">${dayDots}</div>
          </div>
          <div class="task-actions">
            ${statusTag}
            ${actions}
          </div>
        </div>
      `;
    }).join('');

    this.checkTaskMissions();
  },

  checkTaskMissions() {
    const statuses = this.userData.taskStatuses || {};
    const allChinese = (SUBJECT_TASKS.chinese || []).filter(t => taskActiveToday(t));
    const allMath = (SUBJECT_TASKS.math || []).filter(t => taskActiveToday(t));
    const allTasks = [...allChinese, ...allMath];
    const allConfirmed = allTasks.length > 0 && allTasks.every(t => (statuses[t.id] || {}).status === 'confirmed');
    if (allConfirmed) {
      this.completeMission('mission-tasks');
    }
  },

  // --- Password Gate ---
  getManagePassword() {
    return localStorage.getItem('pokemon_manage_pwd') || '2018';
  },

  requirePassword(callback) {
    this._passwordCallback = callback;
    document.getElementById('passwordInput').value = '';
    document.getElementById('passwordError').style.display = 'none';
    document.getElementById('passwordOverlay').style.display = 'flex';
    document.getElementById('passwordInput').focus();
  },

  verifyPassword() {
    const input = document.getElementById('passwordInput').value;
    if (input === this.getManagePassword()) {
      document.getElementById('passwordOverlay').style.display = 'none';
      const cb = this._passwordCallback;
      this._passwordCallback = null;
      if (cb) cb();
    } else {
      document.getElementById('passwordError').style.display = 'block';
      document.getElementById('passwordInput').value = '';
      document.getElementById('passwordInput').focus();
    }
  },

  closePassword() {
    document.getElementById('passwordOverlay').style.display = 'none';
    this._passwordCallback = null;
  },

  // --- Task Management ---
  openTaskManager(subject) {
    this.requirePassword(() => this._openTaskManager(subject));
  },

  _openTaskManager(subject) {
    this._taskManageSubject = subject;
    const title = document.getElementById('taskManageTitle');
    title.textContent = subject === 'chinese' ? '📖 管理语文任务' : '🔢 管理数学任务';

    const tasks = SUBJECT_TASKS[subject] || [];
    document.getElementById('taskManageList').innerHTML = tasks.map(task => {
      const dayLabels = WEEKDAY_NAMES.map((name, idx) => {
        const on = (task.days || []).includes(idx);
        return `<span class="mdot ${on ? 'on' : ''}">${name.charAt(1)}</span>`;
      }).join('');
      return `
        <div class="manage-item" id="mgi-${task.id}">
          <span class="manage-item-icon">${task.icon}</span>
          <div class="manage-item-info">
            <div class="manage-item-name">${task.name}</div>
            <div class="manage-item-desc">${task.desc}</div>
            <div class="manage-item-days" id="mgd-${task.id}">${dayLabels}</div>
          </div>
          <button class="manage-item-edit" onclick="App.editTaskDays('${subject}','${task.id}')">✏️</button>
          <button class="manage-item-del" onclick="App.deleteTask('${subject}','${task.id}')">🗑️</button>
        </div>
      `;
    }).join('');

    // Pre-fill new task form with defaults
    document.getElementById('newTaskName').value = '';
    document.getElementById('newTaskDesc').value = '';
    const dayChecks = document.querySelectorAll('#newTaskDays input[type="checkbox"]');
    dayChecks.forEach(cb => { cb.checked = ['1','2','3','4','5'].includes(cb.value); });

    document.getElementById('taskManageOverlay').style.display = 'flex';
  },

  closeTaskManager() {
    document.getElementById('taskManageOverlay').style.display = 'none';
  },

  deleteTask(subject, taskId) {
    if (!confirm('确定要删除这个任务吗？')) return;
    SUBJECT_TASKS[subject] = (SUBJECT_TASKS[subject] || []).filter(t => t.id !== taskId);
    saveSubjectTasks();
    this._openTaskManager(subject);
    this.renderSubjectTasks();
    this.updateDashboard();
  },

  editTaskDays(subject, taskId) {
    const task = (SUBJECT_TASKS[subject] || []).find(t => t.id === taskId);
    if (!task) return;
    const daysDiv = document.getElementById('mgd-' + taskId);
    if (!daysDiv) return;
    const currentDays = task.days || [];
    daysDiv.innerHTML = `
      <div class="mg-edit-days">
        ${WEEKDAY_NAMES.map((name, idx) => `
          <label class="day-chip mg-chip">
            <input type="checkbox" value="${idx}" ${currentDays.includes(idx) ? 'checked' : ''}>
            <span>${name.charAt(1)}</span>
          </label>
        `).join('')}
        <button class="mg-save-btn" onclick="App.saveTaskDays('${subject}','${taskId}')">💾 保存</button>
        <button class="mg-cancel-btn" onclick="App._openTaskManager('${subject}')">✕ 取消</button>
      </div>
    `;
  },

  saveTaskDays(subject, taskId) {
    const daysDiv = document.getElementById('mgd-' + taskId);
    if (!daysDiv) return;
    const checkboxes = daysDiv.querySelectorAll('input[type="checkbox"]');
    const days = [];
    checkboxes.forEach(cb => { if (cb.checked) days.push(parseInt(cb.value)); });
    const task = (SUBJECT_TASKS[subject] || []).find(t => t.id === taskId);
    if (task) {
      task.days = days;
      saveSubjectTasks();
    }
    this._openTaskManager(subject);
    this.renderSubjectTasks();
    this.updateDashboard();
  },

  addTask() {
    const name = document.getElementById('newTaskName').value.trim();
    const desc = document.getElementById('newTaskDesc').value.trim();
    if (!name) { alert('请输入任务名称'); return; }

    const days = [];
    document.querySelectorAll('#newTaskDays input[type="checkbox"]:checked').forEach(cb => {
      days.push(parseInt(cb.value));
    });

    const subject = this._taskManageSubject;
    const task = {
      id: nextTaskId(subject === 'chinese' ? 'cn' : 'ma'),
      name, desc: desc || name,
      icon: subject === 'chinese' ? '📝' : '🧮',
      days,
    };

    if (!SUBJECT_TASKS[subject]) SUBJECT_TASKS[subject] = [];
    SUBJECT_TASKS[subject].push(task);
    saveSubjectTasks();
    this._openTaskManager(subject);
    this.renderSubjectTasks();
    this.updateDashboard();
  },

  // ============================================
  // Habits Module
  // ============================================
  setupHabits() {
    document.getElementById('btnAddHabit').addEventListener('click', () => this.addHabit());
    this.renderHabits();
  },

  renderHabits() {
    const list = document.getElementById('habitsList');
    if (!list) return;
    const today = getTodayWeekday();
    const hStatuses = this.userData.habitStatuses || {};

    list.innerHTML = HABITS.map(h => {
      const active = taskActiveToday(h);
      const done = (hStatuses[h.id] || {}).done || false;
      const streak = (hStatuses[h.id] || {}).streak || 0;
      const doneClass = done ? 'done' : '';
      const notTodayClass = !active ? 'not-today' : '';
      const dayDots = WEEKDAY_NAMES.map((name, idx) => {
        const on = (h.days || []).includes(idx);
        const isToday = idx === today;
        return `<span class="task-day-dot ${on ? 'active' : ''} ${on && isToday ? 'today' : ''}">${name.charAt(1)}</span>`;
      }).join('');

      return `
        <div class="habit-item ${doneClass} ${notTodayClass}" onclick="${active ? "App.toggleHabit('" + h.id + "')" : ''}" title="${active ? '点击打卡' : '今天休息'}">
          <span class="habit-icon">${h.icon}</span>
          <div class="habit-info">
            <div class="habit-name">${h.name} ${!active ? '(今天休息)' : ''}</div>
            <div class="habit-desc">${h.desc}</div>
            <div class="task-days">${dayDots}</div>
          </div>
          <div class="habit-check">${done ? '✅' : ''}</div>
          <div class="habit-streak">🔥${streak}天</div>
        </div>
      `;
    }).join('');

    // Stats
    this.renderHabitStats();
  },

  renderHabitStats() {
    const grid = document.getElementById('habitsStreakGrid');
    if (!grid) return;
    const hStatuses = this.userData.habitStatuses || {};
    grid.innerHTML = HABITS.map(h => {
      const streak = (hStatuses[h.id] || {}).streak || 0;
      const total = (hStatuses[h.id] || {}).total || 0;
      const maxStreak = Math.min(streak, 30);
      const barPct = (maxStreak / 30) * 100;
      return `
        <div class="habit-streak-item">
          <span class="habit-streak-icon">${h.icon}</span>
          <span class="habit-streak-name">${h.name}</span>
          <div class="habit-streak-bar-wrap">
            <div class="habit-streak-bar" style="width:${barPct}%;"></div>
          </div>
          <span class="habit-streak-count">🔥${streak}天</span>
        </div>
      `;
    }).join('');
  },

  toggleHabit(habitId) {
    if (!this.userData.habitStatuses) this.userData.habitStatuses = {};
    const st = this.userData.habitStatuses[habitId] || { done: false, streak: 0, total: 0, lastDate: '' };
    const today = new Date().toISOString().split('T')[0];

    if (st.done && st.lastDate === today) {
      // Undo
      st.done = false;
      if (st.streak > 0) st.streak--;
    } else if (!st.done) {
      st.done = true;
      st.total = (st.total || 0) + 1;
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      if (st.lastDate === yesterdayStr) {
        st.streak = (st.streak || 0) + 1;
      } else if (st.lastDate !== today) {
        st.streak = 1;
      }
      st.lastDate = today;
    }

    this.userData.habitStatuses[habitId] = st;
    this.saveUserData();
    this.renderHabits();
    this.checkHabitMissions();
  },

  checkHabitMissions() {
    const hStatuses = this.userData.habitStatuses || {};
    const today = getTodayWeekday();
    const activeHabits = HABITS.filter(h => taskActiveToday(h));
    const allDone = activeHabits.length > 0 && activeHabits.every(h => (hStatuses[h.id] || {}).done);
    if (allDone) {
      this.completeMission('mission-habits');
    }
  },

  // --- Habit Management ---
  openHabitManager() {
    this.requirePassword(() => this._openHabitManager());
  },

  _openHabitManager() {
    document.getElementById('habitManageList').innerHTML = HABITS.map(h => {
      const dayLabels = WEEKDAY_NAMES.map((name, idx) => {
        const on = (h.days || []).includes(idx);
        return `<span class="mdot ${on ? 'on' : ''}">${name.charAt(1)}</span>`;
      }).join('');
      return `
        <div class="manage-item" id="hmgi-${h.id}">
          <span class="manage-item-icon">${h.icon}</span>
          <div class="manage-item-info">
            <div class="manage-item-name">${h.name}</div>
            <div class="manage-item-desc">${h.desc}</div>
            <div class="manage-item-days" id="hmgd-${h.id}">${dayLabels}</div>
          </div>
          <button class="manage-item-edit" onclick="App.editHabitDays('${h.id}')">✏️</button>
          <button class="manage-item-del" onclick="App.deleteHabit('${h.id}')">🗑️</button>
        </div>
      `;
    }).join('');

    document.getElementById('newHabitName').value = '';
    document.getElementById('newHabitDesc').value = '';
    const dayChecks = document.querySelectorAll('#newHabitDays input[type="checkbox"]');
    dayChecks.forEach(cb => { cb.checked = ['0','1','2','3','4','5','6'].includes(cb.value); });

    document.getElementById('habitManageOverlay').style.display = 'flex';
  },

  closeHabitManager() {
    document.getElementById('habitManageOverlay').style.display = 'none';
  },

  deleteHabit(habitId) {
    if (!confirm('确定要删除这个习惯吗？')) return;
    HABITS = HABITS.filter(h => h.id !== habitId);
    saveHabits();
    this._openHabitManager();
    this.renderHabits();
  },

  addHabit() {
    const name = document.getElementById('newHabitName').value.trim();
    const desc = document.getElementById('newHabitDesc').value.trim();
    if (!name) { alert('请输入习惯名称'); return; }

    const days = [];
    document.querySelectorAll('#newHabitDays input[type="checkbox"]:checked').forEach(cb => {
      days.push(parseInt(cb.value));
    });

    HABITS.push({
      id: nextHabitId(),
      name, desc: desc || name,
      icon: '✅',
      days,
    });
    saveHabits();
    this._openHabitManager();
    this.renderHabits();
  },

  editHabitDays(habitId) {
    const h = HABITS.find(hh => hh.id === habitId);
    if (!h) return;
    const daysDiv = document.getElementById('hmgd-' + habitId);
    if (!daysDiv) return;
    const currentDays = h.days || [];
    daysDiv.innerHTML = `
      <div class="mg-edit-days">
        ${WEEKDAY_NAMES.map((name, idx) => `
          <label class="day-chip mg-chip">
            <input type="checkbox" value="${idx}" ${currentDays.includes(idx) ? 'checked' : ''}>
            <span>${name.charAt(1)}</span>
          </label>
        `).join('')}
        <button class="mg-save-btn" onclick="App.saveHabitDays('${habitId}')">💾 保存</button>
        <button class="mg-cancel-btn" onclick="App._openHabitManager()">✕ 取消</button>
      </div>
    `;
  },

  saveHabitDays(habitId) {
    const daysDiv = document.getElementById('hmgd-' + habitId);
    if (!daysDiv) return;
    const checkboxes = daysDiv.querySelectorAll('input[type="checkbox"]');
    const days = [];
    checkboxes.forEach(cb => { if (cb.checked) days.push(parseInt(cb.value)); });
    const h = HABITS.find(hh => hh.id === habitId);
    if (h) {
      h.days = days;
      saveHabits();
    }
    this._openHabitManager();
    this.renderHabits();
  },

  // ============================================
  // Photo upload / confirm / reset
  // ============================================
  openPhotoUpload(taskId) {
    this._pendingTaskId = taskId;
    document.getElementById('taskPhotoInput').click();
  },

  saveTaskPhoto(taskId, imageData) {
    if (!this.userData.taskStatuses) this.userData.taskStatuses = {};
    this.userData.taskStatuses[taskId] = {
      status: 'uploaded',
      image: imageData,
      uploadedAt: new Date().toISOString(),
    };
    this.saveUserData();
    this.updateDashboard();
  },

  confirmTask(taskId) {
    if (!this.userData.taskStatuses) this.userData.taskStatuses = {};
    const st = this.userData.taskStatuses[taskId] || {};
    st.status = 'confirmed';
    st.confirmedAt = new Date().toISOString();
    this.userData.taskStatuses[taskId] = st;
    this.saveUserData();
    this.renderSubjectTasks();
    this.updateDashboard();
    this.checkTaskMissions();
  },

  resetTask(taskId) {
    if (!this.userData.taskStatuses) this.userData.taskStatuses = {};
    this.userData.taskStatuses[taskId] = { status: 'pending' };
    this.saveUserData();
    this.renderSubjectTasks();
    this.updateDashboard();
  },

  enlargePhoto(taskId) {
    const st = (this.userData.taskStatuses || {})[taskId];
    if (!st || !st.image) return;
    const existing = document.querySelector('.photo-enlarge-overlay');
    if (existing) existing.remove();
    const overlay = document.createElement('div');
    overlay.className = 'photo-enlarge-overlay';
    overlay.innerHTML = `<img src="${st.image}" alt="打卡照片">`;
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  },

  // ============================================
  // English Vocabulary
  // ============================================
  setupEnglishVocab() {
    this.currentVocabIdx = 0;
    this.loadEnglishVocab();
  },

  loadEnglishVocab() {
    const word = ENGLISH_VOCAB[this.currentVocabIdx];
    document.getElementById('vocabArea').innerHTML = `
      <div class="vocab-card">
        <div class="vocab-word">${word.en}</div>
        <div class="vocab-phonetic">${word.phonetic}</div>
        <div class="vocab-meaning">${word.cn}</div>
        <div class="vocab-example">"${word.example}"</div>
      </div>
      <div class="vocab-nav">
        <button class="poke-btn" onclick="App.prevVocab()">◀ 上一个</button>
        <button class="poke-btn accent" onclick="App.speakVocab('${word.en}')">🔊 跟读</button>
        <button class="poke-btn primary" onclick="App.nextVocab()">下一个 ▶</button>
      </div>
      <p style="text-align:center;margin-top:8px;color:#888;font-size:13px;">${this.currentVocabIdx + 1} / ${ENGLISH_VOCAB.length}</p>
    `;
  },

  prevVocab() {
    this.currentVocabIdx = (this.currentVocabIdx - 1 + ENGLISH_VOCAB.length) % ENGLISH_VOCAB.length;
    this.loadEnglishVocab();
  },

  nextVocab() {
    this.currentVocabIdx = (this.currentVocabIdx + 1) % ENGLISH_VOCAB.length;
    this.loadEnglishVocab();
    if (this.currentVocabIdx >= 5) this.completeMission('mission-english');
  },

  speakVocab(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  },

  // ============================================
  // English Grammar
  // ============================================
  setupEnglishGrammar() {
    this.currentGrammarIdx = 0;
    this.loadEnglishGrammar();
  },

  loadEnglishGrammar() {
    const g = ENGLISH_GRAMMAR[this.currentGrammarIdx];
    const sentenceParts = g.sentence.split('___');
    document.getElementById('grammarArea').innerHTML = `
      <div class="grammar-question">
        <div class="grammar-sentence">
          ${sentenceParts[0]}<span class="grammar-blank" id="grammarBlank">___</span>${sentenceParts[1]}
        </div>
        <div class="problem-options" id="grammarOptions">
          ${g.options.map((opt, oi) => `
            <div class="problem-option" onclick="App.answerGrammar(${oi})">${opt}</div>
          `).join('')}
        </div>
        <div style="display:none;margin-top:12px;" id="grammarHint">
          <p style="color:var(--poke-blue);">💡 ${g.hint}</p>
        </div>
      </div>
      <div style="display:flex;gap:12px;justify-content:center;">
        <button class="poke-btn sm" onclick="document.getElementById('grammarHint').style.display='block'">💡 提示</button>
        <button class="poke-btn primary" onclick="App.nextGrammar()">▶️ 下一题</button>
      </div>
    `;
  },

  answerGrammar(optionIdx) {
    const g = ENGLISH_GRAMMAR[this.currentGrammarIdx];
    const isCorrect = g.answer === optionIdx;
    const options = document.querySelectorAll('#grammarOptions .problem-option');
    options.forEach(o => o.style.pointerEvents = 'none');
    options[optionIdx].classList.add(isCorrect ? 'correct' : 'wrong');
    document.getElementById('grammarBlank').textContent = g.options[optionIdx];
    document.getElementById('grammarBlank').style.color = isCorrect ? 'var(--poke-grass)' : 'var(--poke-red)';
    if (!isCorrect) {
      options[g.answer].classList.add('correct');
      setTimeout(() => {
        document.getElementById('grammarBlank').textContent = g.options[g.answer];
        document.getElementById('grammarBlank').style.color = 'var(--poke-grass)';
      }, 800);
    } else {
      this.completeMission('mission-english');
    }
  },

  nextGrammar() {
    this.currentGrammarIdx = (this.currentGrammarIdx + 1) % ENGLISH_GRAMMAR.length;
    this.loadEnglishGrammar();
  },

  // ============================================
  // English Reading
  // ============================================
  setupEnglishReading() {
    this.currentEngReadingIdx = 0;
    this.loadEnglishReading();
  },

  loadEnglishReading() {
    const reading = ENGLISH_READINGS[this.currentEngReadingIdx];
    document.getElementById('engReadingArea').innerHTML = `
      <h3 style="margin-bottom:12px;color:var(--poke-blue);">📖 ${reading.title}</h3>
      <div class="eng-passage">${reading.passage}</div>
      <div class="reading-questions">
        ${reading.questions.map((q, qi) => `
          <div class="question-item">
            <div class="q-text">${qi + 1}. ${q.q}</div>
            <div class="problem-options" id="engReadingOptions${qi}">
              ${q.options.map((opt, oi) => `
                <div class="problem-option" onclick="App.answerEngReading(${qi}, ${oi})">${String.fromCharCode(65 + oi)}. ${opt}</div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
      <div style="text-align:center;margin-top:16px;">
        <button class="poke-btn" onclick="App.nextEngReading()">▶️ 下一篇</button>
      </div>
    `;
  },

  answerEngReading(qIdx, optionIdx) {
    const reading = ENGLISH_READINGS[this.currentEngReadingIdx];
    const isCorrect = reading.questions[qIdx].answer === optionIdx;
    const options = document.querySelectorAll(`#engReadingOptions${qIdx} .problem-option`);
    options.forEach(o => o.style.pointerEvents = 'none');
    options[optionIdx].classList.add(isCorrect ? 'correct' : 'wrong');
    options[reading.questions[qIdx].answer].classList.add('correct');
    if (isCorrect) this.completeMission('mission-english');
  },

  nextEngReading() {
    this.currentEngReadingIdx = (this.currentEngReadingIdx + 1) % ENGLISH_READINGS.length;
    this.loadEnglishReading();
  },

  // ============================================
  // Subject Menu Navigation
  // ============================================
  setupSubjectMenus() {
    document.querySelectorAll('.subject-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const sub = btn.dataset.sub;
        const parent = btn.closest('.subject-layout');
        if (!parent) return;
        parent.querySelectorAll('.subject-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const contentArea = parent.querySelector('.subject-content');
        if (!contentArea) return;
        contentArea.querySelectorAll('.sub-panel').forEach(p => p.classList.remove('active'));
        const panel = document.getElementById(sub);
        if (panel) panel.classList.add('active');
      });
    });
  },

  // ============================================
  // Clock & Footer
  // ============================================
  updateClock() {
    const now = new Date();
    document.getElementById('clockDisplay').textContent = 
      `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const quote = DAILY_QUOTES[Math.floor(Math.random() * DAILY_QUOTES.length)];
    document.getElementById('dailyQuote').textContent = quote;
  },

  // ============================================
  // Pokédex & Collection
  // ============================================
  renderPokedex() {
    const grid = document.getElementById('pokedexGrid');
    if (!grid) return;
    const caught = this.userData.caughtPokemon || [];
    const caughtCount = caught.length;
    document.getElementById('caughtCount').textContent = caughtCount;

    grid.innerHTML = COLLECTIBLE_POKEMON.map(poke => {
      const isCaught = caught.includes(poke.id);
      return `
        <div class="pokedex-slot ${isCaught ? 'caught' : 'empty'}" title="${isCaught ? poke.name + ' - ' + poke.type + '系' : '???'}">
          <span class="slot-number">No.${String(poke.id).padStart(2, '0')}</span>
          <span class="slot-sprite">${isCaught ? poke.sprite : '❓'}</span>
          <span class="slot-name">${isCaught ? poke.name : '???'}</span>
          ${isCaught ? `<span class="slot-type">${poke.type}</span>` : ''}
          ${isCaught ? `<span class="slot-rare">${'⭐'.repeat(poke.rarity)}</span>` : ''}
        </div>
      `;
    }).join('');

    const badge = document.getElementById('pokedexCount');
    if (badge) {
      badge.textContent = caughtCount;
      badge.style.display = caughtCount > 0 ? 'inline-flex' : 'none';
    }
  },

  catchPokemon() {
    const caught = this.userData.caughtPokemon || [];
    const uncaught = COLLECTIBLE_POKEMON.filter(p => !caught.includes(p.id));
    if (uncaught.length === 0) {
      this.showAllCaughtModal();
      return;
    }
    const weightedPool = [];
    uncaught.forEach(p => {
      const weight = Math.max(1, 6 - p.rarity);
      for (let i = 0; i < weight; i++) weightedPool.push(p);
    });
    const caughtPoke = weightedPool[Math.floor(Math.random() * weightedPool.length)];
    caught.push(caughtPoke.id);
    this.userData.caughtPokemon = caught;
    this.saveUserData();
    this.showCatchModal(caughtPoke);
    this.renderPokedex();
    this.updateBattleStatus();
  },

  showCatchModal(poke) {
    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    content.innerHTML = `
      <div class="modal-icon catch-animation" style="font-size:80px;">${poke.sprite}</div>
      <div class="modal-title" style="color:var(--poke-yellow);">🎉 捕获成功！</div>
      <div class="modal-message">
        太棒了！你捕获了<br>
        <strong style="font-size:22px;">${poke.name}</strong><br>
        <span style="color:#888;">${poke.type}系 · HP:${poke.maxHp} · ATK:${poke.attack}</span><br>
        <span style="color:var(--poke-yellow);">${'⭐'.repeat(poke.rarity)} 稀有度</span>
      </div>
      <div class="modal-reward">招式：${poke.moves[0].name} / ${poke.moves[1].name}</div>
      <button class="poke-btn primary" onclick="document.getElementById('modalOverlay').style.display='none';App.renderPokedex();">
        收下宝可梦！
      </button>
    `;
    overlay.style.display = 'flex';
    this.addExp(25);
  },

  showAllCaughtModal() {
    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    content.innerHTML = `
      <div class="modal-icon">🏆</div>
      <div class="modal-title">图鉴完成！</div>
      <div class="modal-message">
        你已收集全部 ${COLLECTIBLE_POKEMON.length} 只宝可梦！<br>
        你是真正的宝可梦大师！
      </div>
      <button class="poke-btn primary" onclick="document.getElementById('modalOverlay').style.display='none'">
        太厉害了！
      </button>
    `;
    overlay.style.display = 'flex';
  },

  // ============================================
  // Battle Unlock
  // ============================================
  updateBattleStatus() {
    const card = document.getElementById('battleEntryCard');
    const statusEl = document.getElementById('battleStatus');
    const lockedInfo = document.getElementById('battleLockedInfo');
    const unlockedDiv = document.getElementById('battleUnlocked');
    const fullStreak = document.getElementById('fullStreakDisplay');
    if (!card) return;
    const days = this.userData.fullCompleteDays || 0;
    fullStreak.textContent = days;
    card.style.display = 'block';
    if (days >= 3) {
      statusEl.textContent = '✅ 已解锁';
      statusEl.style.color = 'var(--poke-grass)';
      lockedInfo.style.display = 'none';
      unlockedDiv.style.display = 'block';
      card.style.borderColor = 'var(--poke-grass)';
    } else {
      statusEl.textContent = `🔒 还需 ${3 - days} 天`;
      statusEl.style.color = 'var(--poke-red)';
      lockedInfo.style.display = 'block';
      unlockedDiv.style.display = 'none';
      card.style.borderColor = 'var(--poke-red)';
    }
  },
};

// --- Modal & Manage overlay close ---
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('modalOverlay').addEventListener('click', function(e) {
    if (e.target === this) this.style.display = 'none';
  });
  document.getElementById('passwordOverlay').addEventListener('click', function(e) {
    if (e.target === this) App.closePassword();
  });
  document.getElementById('passwordInput').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') App.verifyPassword();
  });
  document.getElementById('taskManageOverlay').addEventListener('click', function(e) {
    if (e.target === this) App.closeTaskManager();
  });
  document.getElementById('habitManageOverlay').addEventListener('click', function(e) {
    if (e.target === this) App.closeHabitManager();
  });
});

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});