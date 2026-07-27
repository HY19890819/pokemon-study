/* ============================================
   Battle Module - 宝可梦对决系统
   ============================================ */

const BattleModule = {
  playerPoke: null,
  opponentPoke: null,
  battleActive: false,
  playerCurrentHp: 0,
  opponentCurrentHp: 0,
  battleOver: false,
  turnCount: 0,

  init() {
    document.getElementById('btnStartBattle').addEventListener('click', () => {
      this.showTeamSelect();
    });

    document.getElementById('btnCancelTeam').addEventListener('click', () => {
      document.getElementById('teamSelectOverlay').style.display = 'none';
    });

    document.getElementById('btnLeaveBattle').addEventListener('click', () => {
      this.endBattle(false);
    });

    document.getElementById('btnBattleDone').addEventListener('click', () => {
      document.getElementById('battleResult').style.display = 'none';
      document.getElementById('moveSelector').style.display = 'flex';
      this.endBattle(false);
    });
  },

  // --- Show team selection ---
  showTeamSelect() {
    const caught = App.userData.caughtPokemon || [];
    if (caught.length === 0) {
      alert('你还没有任何宝可梦！快去完成任务捕获一些吧！');
      return;
    }

    const grid = document.getElementById('teamSelectGrid');
    grid.innerHTML = caught.map(pokeId => {
      const poke = COLLECTIBLE_POKEMON.find(p => p.id === pokeId);
      if (!poke) return '';
      return `
        <div class="team-slot" onclick="BattleModule.selectPokemon(${poke.id})">
          <span class="team-sprite">${poke.sprite}</span>
          <span class="team-name">${poke.name}</span>
          <span class="team-hp">HP: ${poke.maxHp}</span>
          <span class="team-moves">${poke.moves[0].name} / ${poke.moves[1].name}</span>
        </div>
      `;
    }).join('');

    document.getElementById('teamSelectOverlay').style.display = 'flex';
  },

  // --- Select Pokémon and start battle ---
  selectPokemon(pokeId) {
    this.playerPoke = COLLECTIBLE_POKEMON.find(p => p.id === pokeId);
    if (!this.playerPoke) return;
    
    document.getElementById('teamSelectOverlay').style.display = 'none';
    this.startBattle();
  },

  // --- Start Battle ---
  startBattle() {
    // Pick random opponent
    const opponentData = BATTLE_OPPONENTS[Math.floor(Math.random() * BATTLE_OPPONENTS.length)];
    this.opponentPoke = { ...opponentData };
    this.opponentPoke.maxHp = opponentData.hp;
    
    // Reset state
    this.playerCurrentHp = this.playerPoke.maxHp;
    this.opponentCurrentHp = this.opponentPoke.maxHp;
    this.battleActive = true;
    this.battleOver = false;
    this.turnCount = 0;

    // Update UI
    this.setupBattleUI();
    
    // Show arena, hide entry
    document.getElementById('battleEntryCard').style.display = 'none';
    document.getElementById('battleArena').style.display = 'block';
    document.getElementById('battleResult').style.display = 'none';
    document.getElementById('moveSelector').style.display = 'flex';

    // Setup move buttons
    this.setupMoveButtons();

    // Scroll to arena
    document.getElementById('battleArena').scrollIntoView({ behavior: 'smooth' });
  },

  setupBattleUI() {
    // Player
    document.getElementById('playerName').textContent = this.playerPoke.name;
    document.getElementById('playerSprite').textContent = this.playerPoke.sprite;
    document.getElementById('playerSprite').classList.remove('faint-anim');
    this.updatePlayerHp();

    // Opponent
    document.getElementById('opponentName').textContent = '野生' + this.opponentPoke.name;
    document.getElementById('opponentSprite').textContent = this.opponentPoke.sprite;
    document.getElementById('opponentSprite').classList.remove('faint-anim');
    this.updateOpponentHp();

    // Log
    document.getElementById('battleLog').innerHTML = 
      `<p class="battle-log-entry">⚡ 野生${this.opponentPoke.name}出现了！</p>
       <p class="battle-log-entry">加油，${this.playerPoke.name}！选择你的招式吧！</p>`;

    // Move buttons
    const mb0 = document.getElementById('moveBtn0');
    const mb1 = document.getElementById('moveBtn1');
    mb0.querySelector('.move-icon').textContent = this.playerPoke.moves[0].icon;
    mb0.querySelector('.move-name').textContent = this.playerPoke.moves[0].name;
    mb0.querySelector('.move-power').textContent = '威力:' + this.playerPoke.moves[0].power;
    mb0.classList.remove('disabled');
    
    mb1.querySelector('.move-icon').textContent = this.playerPoke.moves[1].icon;
    mb1.querySelector('.move-name').textContent = this.playerPoke.moves[1].name;
    mb1.querySelector('.move-power').textContent = '威力:' + this.playerPoke.moves[1].power;
    mb1.classList.remove('disabled');
  },

  updatePlayerHp() {
    const pct = Math.max(0, (this.playerCurrentHp / this.playerPoke.maxHp) * 100);
    const bar = document.getElementById('playerHpBar');
    bar.style.width = pct + '%';
    bar.classList.toggle('low', pct < 30);
    document.getElementById('playerHpText').textContent = 
      `HP: ${Math.max(0, this.playerCurrentHp)}/${this.playerPoke.maxHp}`;
  },

  updateOpponentHp() {
    const pct = Math.max(0, (this.opponentCurrentHp / this.opponentPoke.maxHp) * 100);
    const bar = document.getElementById('opponentHpBar');
    bar.style.width = pct + '%';
    bar.classList.toggle('low', pct < 30);
    document.getElementById('opponentHpText').textContent = 
      `HP: ${Math.max(0, this.opponentCurrentHp)}/${this.opponentPoke.maxHp}`;
  },

  setupMoveButtons() {
    document.getElementById('moveBtn0').onclick = () => this.playerAttack(0);
    document.getElementById('moveBtn1').onclick = () => this.playerAttack(1);
  },

  // --- Player Attack ---
  playerAttack(moveIdx) {
    if (!this.battleActive || this.battleOver) return;

    // Disable buttons during animation
    document.getElementById('moveBtn0').classList.add('disabled');
    document.getElementById('moveBtn1').classList.add('disabled');

    const move = this.playerPoke.moves[moveIdx];
    const damage = this.calculateDamage(this.playerPoke, this.opponentPoke, move.power);

    // Player attack animation
    const playerSprite = document.getElementById('playerSprite');
    playerSprite.classList.add('attack-anim');
    setTimeout(() => playerSprite.classList.remove('attack-anim'), 400);

    // Show damage on opponent after delay
    setTimeout(() => {
      this.applyDamageToOpponent(damage);
      this.addBattleLog(`${this.playerPoke.name}使用了【${move.name}】${move.icon}！造成 ${damage} 点伤害！`, 'damage');

      if (this.opponentCurrentHp <= 0) {
        this.victory();
        return;
      }

      // Opponent attacks back
      setTimeout(() => this.opponentAttack(), 800);
    }, 500);
  },

  // --- Opponent Attack ---
  opponentAttack() {
    if (!this.battleActive || this.battleOver) return;

    const moveIdx = Math.floor(Math.random() * this.opponentPoke.moves.length);
    const move = this.opponentPoke.moves[moveIdx];
    const damage = this.calculateDamage(this.opponentPoke, this.playerPoke, move.power);

    // Opponent attack animation
    const opponentSprite = document.getElementById('opponentSprite');
    opponentSprite.classList.add('attack-anim');
    setTimeout(() => opponentSprite.classList.remove('attack-anim'), 400);

    setTimeout(() => {
      this.applyDamageToPlayer(damage);
      this.addBattleLog(`野生${this.opponentPoke.name}使用了【${move.name}】！造成 ${damage} 点伤害！`, 'player-damage');

      if (this.playerCurrentHp <= 0) {
        this.defeat();
        return;
      }

      // Re-enable buttons
      document.getElementById('moveBtn0').classList.remove('disabled');
      document.getElementById('moveBtn1').classList.remove('disabled');
      this.addBattleLog(`轮到你了！选择招式吧！`);
    }, 500);
  },

  // --- Damage Calculation ---
  calculateDamage(attacker, defender, power) {
    const baseDmg = ((2 * power * attacker.attack) / defender.defense / 5) + 2;
    const randomFactor = 0.85 + Math.random() * 0.3; // 0.85 - 1.15
    return Math.max(1, Math.floor(baseDmg * randomFactor));
  },

  // --- Apply Damage ---
  applyDamageToOpponent(damage) {
    this.opponentCurrentHp = Math.max(0, this.opponentCurrentHp - damage);
    this.updateOpponentHp();
    this.showDamageNumber(document.getElementById('opponentSprite'), damage);
    this.shakeElement(document.getElementById('opponentSprite'));
  },

  applyDamageToPlayer(damage) {
    this.playerCurrentHp = Math.max(0, this.playerCurrentHp - damage);
    this.updatePlayerHp();
    this.showDamageNumber(document.getElementById('playerSprite'), damage);
    this.shakeElement(document.getElementById('playerSprite'));
  },

  // --- Visual Effects ---
  showDamageNumber(element, damage) {
    const rect = element.getBoundingClientRect();
    const num = document.createElement('div');
    num.className = 'damage-number';
    num.textContent = '-' + damage;
    num.style.left = rect.left + rect.width / 2 - 20 + 'px';
    num.style.top = rect.top + 'px';
    num.style.position = 'fixed';
    document.body.appendChild(num);
    setTimeout(() => num.remove(), 1000);
  },

  shakeElement(element) {
    element.classList.add('hurt-anim');
    setTimeout(() => element.classList.remove('hurt-anim'), 400);
  },

  // --- Battle Log ---
  addBattleLog(message, className = '') {
    const log = document.getElementById('battleLog');
    const entry = document.createElement('p');
    entry.className = 'battle-log-entry' + (className ? ' ' + className : '');
    entry.textContent = message;
    log.appendChild(entry);
    log.scrollTop = log.scrollHeight;
  },

  // --- Victory ---
  victory() {
    this.battleActive = false;
    this.battleOver = true;
    document.getElementById('opponentSprite').classList.add('faint-anim');
    document.getElementById('moveSelector').style.display = 'none';

    const expGain = 30 + Math.floor(Math.random() * 20);
    this.addBattleLog(`🎉 野生${this.opponentPoke.name}倒下了！`);
    this.addBattleLog(`${this.playerPoke.name}获得了胜利！`);

    setTimeout(() => {
      document.getElementById('resultIcon').textContent = '🏆';
      document.getElementById('resultTitle').textContent = '战斗胜利！';
      document.getElementById('resultTitle').style.color = 'var(--poke-gold)';
      document.getElementById('resultMessage').innerHTML = 
        `${this.playerPoke.name}击败了野生${this.opponentPoke.name}！<br>获得 <strong>+${expGain} EXP</strong> ⭐`;
      document.getElementById('battleResult').style.display = 'block';
    }, 800);

    // Award EXP
    if (typeof App !== 'undefined') {
      App.addExp(expGain);
    }
  },

  // --- Defeat ---
  defeat() {
    this.battleActive = false;
    this.battleOver = true;
    document.getElementById('playerSprite').classList.add('faint-anim');
    document.getElementById('moveSelector').style.display = 'none';

    this.addBattleLog(`😢 ${this.playerPoke.name}倒下了...`);
    this.addBattleLog(`下次换一只更强的宝可梦再来吧！`);

    setTimeout(() => {
      document.getElementById('resultIcon').textContent = '😢';
      document.getElementById('resultTitle').textContent = '战斗失败';
      document.getElementById('resultTitle').style.color = 'var(--poke-red)';
      document.getElementById('resultMessage').innerHTML = 
        `${this.playerPoke.name}还需要更多训练！<br>继续完成任务，捕获更强的宝可梦吧！`;
      document.getElementById('battleResult').style.display = 'block';
    }, 800);
  },

  // --- End Battle ---
  endBattle(showEntry = true) {
    this.battleActive = false;
    this.battleOver = true;
    document.getElementById('battleArena').style.display = 'none';
    if (showEntry) {
      document.getElementById('battleEntryCard').style.display = 'block';
    }
    // Refresh Pokédex view
    if (typeof App !== 'undefined') {
      App.renderPokedex();
    }
  },
};

// Init battle module on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  BattleModule.init();
});