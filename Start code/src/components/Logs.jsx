import React from "react";

function getStyles(log) {
  if (log.isSurrender) {
    return { who: "#888", rest: "#888" };
  }
  if (!log.isDamage) {
    return { who: "#0F6E56", rest: "#1D9E75" };
  }
  if (log.isPlayer) {
    return { who: "#534AB7", rest: "#7F77DD" };
  }
  return { who: "#854F0B", rest: "#EF9F27" };
}

function getWhoLabel(log) {
  if (log.isPlayer || log.isSurrender) return "Player";
  return "Monster";
}

function Logs({ logs }) {
  return (
    <div className="logs">
      <h2>Battle Log</h2>
      <ul style={{ listStyle: "none", padding: 0, textAlign: "center" }}>
        {logs.map((log, index) => {
          const styles = getStyles(log);
          return (
            <li key={index} style={{ margin: "4px 0", fontSize: "14px" }}>
              <span style={{ color: styles.who, fontWeight: 500 }}>
                {getWhoLabel(log)}
              </span>
              <span style={{ color: styles.rest }}>
                {log.text}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Logs;