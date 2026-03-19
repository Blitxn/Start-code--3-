import React from "react";
import Entity from "./Entity";
import Logs from "./Logs";

function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function createLogAttack(isPlayer, damage) {
  return { isPlayer, isDamage: true, text: ` takes ${damage} damages` };
}

function createLogHeal(healing) {
  return { isPlayer: true, isDamage: false, text: ` heals ${healing} life points` };
}

function createLogSurrender() {
  return { isPlayer: true, isDamage: false, isSurrender: true, text: ` surrenders!` };
}

function Game() {
  const [playerHealth, setPlayerHealth] = React.useState(100);
  const [monsterHealth, setMonsterHealth] = React.useState(100);
  const [logs, setLogs] = React.useState([]);
  const [turns, setTurns] = React.useState(0);
  const [gameOver, setGameOver] = React.useState(false);

  const canUseSpecialAttack = turns > 0 && turns % 3 === 0;

  const addLog = (log) => setLogs((prev) => [log, ...prev]);

  const monsterAttack = (currentPlayerHealth) => {
    const damage = getRandomValue(8, 15);
    const newHealth = Math.max(currentPlayerHealth - damage, 0);
    const log = createLogAttack(false, damage);
    return { newPlayerHealth: newHealth, log };
  };

  const attackHandler = () => {
    const damage = getRandomValue(5, 12);
    const newMonsterHealth = Math.max(monsterHealth - damage, 0);
    const playerLog = createLogAttack(true, damage);

    if (newMonsterHealth <= 0) {
      setMonsterHealth(0);
      addLog(playerLog);
      setTurns((t) => t + 1);
      setGameOver(true);
      return;
    }

    const { newPlayerHealth, log: monsterLog } = monsterAttack(playerHealth);
    setMonsterHealth(newMonsterHealth);
    setPlayerHealth(newPlayerHealth);
    setLogs((prev) => [monsterLog, playerLog, ...prev]);
    setTurns((t) => t + 1);
    if (newPlayerHealth <= 0) setGameOver(true);
  };

  const specialAttackHandler = () => {
    const damage = getRandomValue(10, 25);
    const newMonsterHealth = Math.max(monsterHealth - damage, 0);
    const playerLog = createLogAttack(true, damage);

    if (newMonsterHealth <= 0) {
      setMonsterHealth(0);
      addLog(playerLog);
      setTurns((t) => t + 1);
      setGameOver(true);
      return;
    }

    const { newPlayerHealth, log: monsterLog } = monsterAttack(playerHealth);
    setMonsterHealth(newMonsterHealth);
    setPlayerHealth(newPlayerHealth);
    setLogs((prev) => [monsterLog, playerLog, ...prev]);
    setTurns((t) => t + 1);
    if (newPlayerHealth <= 0) setGameOver(true);
  };

  const healHandler = () => {
    const healing = getRandomValue(8, 20);
    const newPlayerHealthAfterHeal = Math.min(playerHealth + healing, 100);
    const healLog = createLogHeal(healing);
    const { newPlayerHealth, log: monsterLog } = monsterAttack(newPlayerHealthAfterHeal);
    setPlayerHealth(newPlayerHealth);
    setLogs((prev) => [monsterLog, healLog, ...prev]);
    setTurns((t) => t + 1);
    if (newPlayerHealth <= 0) setGameOver(true);
  };

  const surrenderHandler = () => {
    setGameOver(true);
    addLog(createLogSurrender());
  };

  const resetGameHandler = () => {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setLogs([]);
    setTurns(0);
    setGameOver(false);
  };

  const getGameOverMessage = () => {
    if (monsterHealth <= 0 && playerHealth > 0) return "You defeated the monster!";
    if (playerHealth <= 0 && monsterHealth > 0) return "The monster has slain you.";
    if (playerHealth <= 0 && monsterHealth <= 0) return "You both fell at the same time.";
    return "Better luck next time.";
  };

  return (
    <div className="game">
      <Entity name="Player" health={playerHealth} />
      <Entity name="Monster" health={monsterHealth} />
      {!gameOver ? (
        <div className="actions">
          <button onClick={attackHandler}>Attack</button>
          <button onClick={specialAttackHandler} disabled={!canUseSpecialAttack}>
            Special Attack
          </button>
          <button onClick={healHandler}>Heal</button>
          <button onClick={surrenderHandler}>Kill Yourself</button>
        </div>
      ) : (
        <div className="game-over">
          <h2>Game Over</h2>
          <p>{getGameOverMessage()}</p>
          <button onClick={resetGameHandler}>Play Again</button>
        </div>
      )}
      <Logs logs={logs} />
    </div>
  );
}

export default Game;
