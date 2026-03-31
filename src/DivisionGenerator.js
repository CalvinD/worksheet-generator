import React, { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

const generateProblems = (count, minDivisor, maxDivisor, maxDividend) => {
  const problems = [];
  for (let i = 0; i < count; i++) {
    const divisor = Math.floor(Math.random() * (maxDivisor - minDivisor + 1)) + minDivisor;
    const maxQuotient = Math.floor(maxDividend / divisor);
    const minQuotient = 1;
    if (maxQuotient < minQuotient) {
      problems.push({ dividend: divisor, divisor, quotient: 1 });
      continue;
    }
    const quotient = Math.floor(Math.random() * (maxQuotient - minQuotient + 1)) + minQuotient;
    const dividend = divisor * quotient;
    problems.push({ dividend, divisor, quotient });
  }
  return problems;
};

const COLS = 5;

function Problem({ dividend, divisor, showAnswer, quotient, size }) {
  const fontSize = size === "large" ? 22 : size === "medium" ? 18 : 15;
  const boxW = size === "large" ? 70 : size === "medium" ? 58 : 48;
  const boxH = size === "large" ? 26 : size === "medium" ? 22 : 18;
  const gap = size === "large" ? 4 : 2;
  const symbolSize = size === "large" ? 18 : size === "medium" ? 15 : 12;

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      fontFamily: "'Courier Prime', 'Courier New', monospace",
      fontSize,
      fontWeight: 600,
      lineHeight: 1.3,
      color: "#1a1a1a",
    }}>
      <div style={{ textAlign: "right", width: boxW, marginBottom: gap }}>
        {dividend}
      </div>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        width: boxW,
        marginBottom: gap,
      }}>
        <span style={{ color: "#555", fontWeight: 400, fontSize: symbolSize }}>÷</span>
        <span>{divisor}</span>
      </div>
      <div style={{
        width: boxW,
        borderTop: "2px solid #1a1a1a",
        paddingTop: gap + 2,
      }}>
        {showAnswer ? (
          <div style={{
            textAlign: "right",
            color: "#2471a3",
            fontSize: fontSize - 1,
          }}>{quotient}</div>
        ) : (
          <div style={{
            width: boxW,
            height: boxH,
            border: "1.5px solid #aaa",
            borderRadius: 3,
            background: "#fafafa",
          }} />
        )}
      </div>
    </div>
  );
}

function Worksheet({ problems, showAnswers, size, title }) {
  const gridGapY = size === "large" ? 28 : size === "medium" ? 20 : 14;
  const gridGapX = size === "large" ? 24 : size === "medium" ? 16 : 10;

  return (
    <div style={{
      width: "7.5in",
      minHeight: "10in",
      padding: "0.4in 0.5in",
      background: "white",
      boxSizing: "border-box",
      pageBreakAfter: "always",
    }}>
      {title && (
        <div style={{
          textAlign: "center",
          fontFamily: "'Courier Prime', monospace",
          fontSize: 16,
          fontWeight: 700,
          color: "#333",
          marginBottom: 16,
          letterSpacing: 1,
        }}>{title}</div>
      )}
      <div style={{
        display: "grid",
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        rowGap: gridGapY,
        columnGap: gridGapX,
        justifyItems: "center",
      }}>
        {problems.map((p, i) => (
          <Problem
            key={i}
            dividend={p.dividend}
            divisor={p.divisor}
            quotient={p.quotient}
            showAnswer={showAnswers}
            size={size}
          />
        ))}
      </div>
    </div>
  );
}

function RangeSlider({ label, min, max, value, onChange, absMin = 2, absMax = 12 }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 13,
        fontWeight: 600,
        color: "#e0e4e8",
        marginBottom: 6,
        letterSpacing: 0.5,
      }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontFamily: "monospace", fontSize: 14, color: "#8aabc9", width: 20, textAlign: "center" }}>{min}</span>
        <input
          type="range"
          min={absMin}
          max={absMax}
          value={min}
          onChange={(e) => {
            const v = parseInt(e.target.value);
            onChange(v, Math.max(v, max));
          }}
          style={{ flex: 1, accentColor: "#5b9bd5" }}
        />
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 11,
          color: "#6e7e8a",
        }}>to</span>
        <input
          type="range"
          min={absMin}
          max={absMax}
          value={max}
          onChange={(e) => {
            const v = parseInt(e.target.value);
            onChange(Math.min(min, v), v);
          }}
          style={{ flex: 1, accentColor: "#5b9bd5" }}
        />
        <span style={{ fontFamily: "monospace", fontSize: 14, color: "#8aabc9", width: 20, textAlign: "center" }}>{max}</span>
      </div>
    </div>
  );
}

function SingleSlider({ label, value, onChange, absMin, absMax }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 13,
        fontWeight: 600,
        color: "#e0e4e8",
        marginBottom: 6,
        letterSpacing: 0.5,
      }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <input
          type="range"
          min={absMin}
          max={absMax}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          style={{ flex: 1, accentColor: "#5b9bd5" }}
        />
        <span style={{ fontFamily: "monospace", fontSize: 14, color: "#8aabc9", width: 32, textAlign: "center" }}>{value}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [minDivisor, setMinDivisor] = useState(2);
  const [maxDivisor, setMaxDivisor] = useState(9);
  const [maxDividend, setMaxDividend] = useState(81);
  const [problemCount, setProblemCount] = useState(50);
  const [pages, setPages] = useState(2);
  const [showAnswers, setShowAnswers] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [size, setSize] = useState("medium");
  const [sortOrder, setSortOrder] = useState("none");
  const [worksheets, setWorksheets] = useState(null);
  const [key, setKey] = useState(0);
  const printRef = useRef(null);

  const generate = useCallback(() => {
    const sheets = [];
    for (let p = 0; p < pages; p++) {
      const problems = generateProblems(problemCount, minDivisor, maxDivisor, maxDividend);
      if (sortOrder === "asc") {
        problems.sort((a, b) => a.dividend - b.dividend);
      } else if (sortOrder === "desc") {
        problems.sort((a, b) => b.dividend - a.dividend);
      }
      sheets.push(problems);
    }
    setWorksheets(sheets);
    setKey((k) => k + 1);
  }, [problemCount, pages, minDivisor, maxDivisor, maxDividend, sortOrder]);

  const handlePrint = () => {
    window.print();
  };

  const title = showTitle
    ? `Division Practice: ÷ ${minDivisor === maxDivisor ? minDivisor : `${minDivisor}-${maxDivisor}`} (up to ${maxDividend})`
    : null;

  const btnStyle = (active) => ({
    padding: "6px 14px",
    background: active ? "#5b9bd5" : "rgba(255,255,255,0.06)",
    color: active ? "#0a1928" : "#8aabc9",
    border: active ? "none" : "1px solid rgba(255,255,255,0.1)",
    borderRadius: 5,
    fontFamily: "monospace",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.15s",
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=DM+Sans:wght@400;500;600;700&display=swap');
        
        @media print {
          .no-print { display: none !important; }
          body { margin: 0; padding: 0; background: white; }
          .print-area { box-shadow: none !important; }
        }
        
        @media screen {
          .print-area {
            box-shadow: 0 2px 20px rgba(0,0,0,0.12);
            border-radius: 4px;
            overflow: hidden;
          }
        }

        input[type="range"] {
          height: 4px;
          border-radius: 2px;
          cursor: pointer;
        }
      `}</style>

      {/* Control Panel */}
      <div className="no-print" style={{
        background: "linear-gradient(135deg, #0f1c2e 0%, #1a2d45 50%, #0d1825 100%)",
        padding: "24px 28px",
        fontFamily: "'DM Sans', sans-serif",
        color: "#e0e4e8",
        borderBottom: "3px solid #5b9bd5",
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
        }}>
          <div>
            <Link to="/" style={{ textDecoration: "none", fontSize: 12, color: "#6e7e8a", letterSpacing: 0.5 }}>← Back to Home</Link>
            <h1 style={{
              margin: "4px 0 0",
              fontSize: 22,
              fontWeight: 700,
              color: "#5b9bd5",
              letterSpacing: 1.5,
            }}>DIVISION WORKSHEET GENERATOR</h1>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "#6e7e8a", letterSpacing: 0.5 }}>
              All problems produce whole-number answers (no remainders)
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={generate}
              style={{
                padding: "10px 24px",
                background: "#5b9bd5",
                color: "#0a1928",
                border: "none",
                borderRadius: 6,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: 0.5,
                transition: "all 0.15s",
              }}
              onMouseOver={(e) => e.target.style.background = "#7db3e0"}
              onMouseOut={(e) => e.target.style.background = "#5b9bd5"}
            >
              Generate
            </button>
            {worksheets && (
              <button
                onClick={handlePrint}
                style={{
                  padding: "10px 24px",
                  background: "transparent",
                  color: "#5b9bd5",
                  border: "1.5px solid #5b9bd5",
                  borderRadius: 6,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: 0.5,
                  transition: "all 0.15s",
                }}
                onMouseOver={(e) => { e.target.style.background = "rgba(91,155,213,0.1)"; }}
                onMouseOut={(e) => { e.target.style.background = "transparent"; }}
              >
                Print / Save PDF
              </button>
            )}
          </div>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 24,
        }}>
          {/* Number Ranges */}
          <div>
            <RangeSlider
              label="DIVISOR RANGE (÷ by)"
              min={minDivisor}
              max={maxDivisor}
              onChange={(lo, hi) => { setMinDivisor(lo); setMaxDivisor(hi); }}
              absMin={2}
              absMax={12}
            />
            <SingleSlider
              label="MAX DIVIDEND (top number)"
              value={maxDividend}
              onChange={setMaxDividend}
              absMin={10}
              absMax={100}
            />
          </div>

          {/* Count & Pages */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e0e4e8", marginBottom: 6, letterSpacing: 0.5 }}>
                PROBLEMS PER PAGE
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {[25, 30, 40, 50].map((n) => (
                  <button key={n} onClick={() => setProblemCount(n)} style={btnStyle(problemCount === n)}>
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e0e4e8", marginBottom: 6, letterSpacing: 0.5 }}>
                NUMBER OF PAGES
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {[1, 2, 3, 4].map((n) => (
                  <button key={n} onClick={() => setPages(n)} style={btnStyle(pages === n)}>
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Options */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e0e4e8", marginBottom: 6, letterSpacing: 0.5 }}>
                PROBLEM SIZE
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {["small", "medium", "large"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    style={{
                      ...btnStyle(size === s),
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 13,
                      textTransform: "capitalize",
                    }}
                  >{s}</button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e0e4e8", marginBottom: 6, letterSpacing: 0.5 }}>
                SORT DIVIDEND
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {[
                  { val: "none", label: "Random" },
                  { val: "asc", label: "Small → Large" },
                  { val: "desc", label: "Large → Small" },
                ].map((s) => (
                  <button
                    key={s.val}
                    onClick={() => setSortOrder(s.val)}
                    style={{
                      ...btnStyle(sortOrder === s.val),
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 12,
                    }}
                  >{s.label}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 20 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, color: "#8aabc9" }}>
                <input
                  type="checkbox"
                  checked={showAnswers}
                  onChange={(e) => setShowAnswers(e.target.checked)}
                  style={{ accentColor: "#5b9bd5", width: 16, height: 16 }}
                />
                Show answers
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, color: "#8aabc9" }}>
                <input
                  type="checkbox"
                  checked={showTitle}
                  onChange={(e) => setShowTitle(e.target.checked)}
                  style={{ accentColor: "#5b9bd5", width: 16, height: 16 }}
                />
                Show title
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Preview / Print Area */}
      <div
        ref={printRef}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          padding: worksheets ? 32 : 0,
          background: "#e8edf2",
          minHeight: worksheets ? "auto" : 300,
          justifyContent: worksheets ? "flex-start" : "center",
        }}
        className="print-area"
      >
        {!worksheets ? (
          <div className="no-print" style={{
            textAlign: "center",
            color: "#6e7e8a",
            fontFamily: "'DM Sans', sans-serif",
          }}>
            <div style={{ fontSize: 48, marginBottom: 12, opacity: 0.3 }}>÷</div>
            <div style={{ fontSize: 16, fontWeight: 500 }}>Configure your parameters and click Generate</div>
            <div style={{ fontSize: 13, marginTop: 6, opacity: 0.7 }}>All division problems will have whole-number answers</div>
          </div>
        ) : (
          worksheets.map((problems, i) => (
            <Worksheet
              key={`${key}-${i}`}
              problems={problems}
              showAnswers={showAnswers}
              size={size}
              title={title}
            />
          ))
        )}
      </div>
    </>
  );
}
