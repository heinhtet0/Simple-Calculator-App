export default function Display({
    input,
    history,
    showHistory,
    setShowHistory,
    dark,
    setDark,
    historyList,
    handleHistoryClick,
    clearHistory
}) {
return (
    <>
      {/* Top bar */}
    <div className="top-bar">
        <button onClick={() => setShowHistory(!showHistory)}>
        📜
        </button>

        <button onClick={() => setDark(!dark)}>
            {dark ? "☀️" : "🌙"}
        </button>
    </div>

      {/* History panel */}
    {showHistory && (
        <div className="history-panel">
        <div className="history-panel-header">
            <span>History</span>
            {historyList.length > 0 && (
                <button className="clear-history" onClick={clearHistory}>
                Clear
                </button>
            )}
        </div>
        {historyList.length === 0 ? (
            <p>No history</p>
        ) : (
            historyList.map((item, i) => {
              // extract calculation before "=" and result after "="
            const calculation = item.split("=")[0]?.trim();
            const result = item.split("=")[1]?.trim();

            return (
                <div
                key={i}
                className="history-item"
                onClick={() => handleHistoryClick({ calculation, result })}
                >
                {item}
                </div>
            );
            })
        )}
        </div>
    )}

      {/* Display */}
    <div className="display">
        <div className="history">{history}</div>
        <div className="current">{input || "0"}</div>
    </div>
    </>
);
}