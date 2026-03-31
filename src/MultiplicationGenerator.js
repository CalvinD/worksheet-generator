import React, { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

const generateProblems = (count, minTop, maxTop, minBottom, maxBottom) => {
  const problems = [];
  for (let i = 0; i < count; i++) {
    const top = Math.floor(Math.random() * (maxTop - minTop + 1)) + minTop;
    const bottom = Math.floor(Math.random() * (maxBottom - minBottom + 1)) + minBottom;
    problems.push({ top, bottom });
  }
  return problems;
};

const COLS = 5;

function Problem({ top, bottom, showAnswer, size }) {
  const answer = top * bottom;
  const fontSize = size === "large" ? 22 : size === "medium" ? 18 : 15;
  const boxW = size === "large" ? 64 : size === "medium" ? 54 : 46;
  const boxH = size === "large" ? 26 : size === "medium" ? 22 : 18;
  const gap = size === "large" ? 4 : 2;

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
      <div style={{ textAlign: "right", width: boxW, marginBottom: gap }}>{top}</div>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        width: boxW,
        marginBottom: gap,
      }}>
        <span style={{ color: "#555", fontWeight: 400 }}>×</span>
        <span>{bottom}</span>
      </div>
      <div style={{
        width: boxW,
        borderTop: "2px solid #1a1a1a",
        paddingTop: gap + 2,
      }}>
        {showAnswer ? (
          <div style={{
            textAlign: "right",
            color: "#c0392b",
            fontSize: fontSize - 1,
          }}>{answer}</div>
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
  const rows = Math.ceil(problems.length / COLS);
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
          <Problem key={i} top={p.top} bottom={p.bottom} showAnswer={showAnswers} size={size} />
        ))}
      </div>
    </div>
  );
}

function RangeSlider({ label, min, max, value, onChange, absMin = 1, absMax = 12 }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 13,
        fontWeight: 600,
        color: "#e8e0d4",
        marginBottom: 6,
        letterSpacing: 0.5,
      }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontFamily: "monospace", fontSize: 14, color: "#b8a88a", width: 20, textAlign: "center" }}>{min}</span>
        <input
          type="range"
          min={absMin}
          max={absMax}
          value={min}
          onChange={(e) => {
            const v = parseInt(e.target.value);
            onChange(v, Math.max(v, max));
          }}
          style={{ flex: 1, accentColor: "#c9a96e" }}
        />
        <span style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 11,
          color: "#8a7e6e",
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
          style={{ flex: 1, accentColor: "#c9a96e" }}
        />
        <span style={{ fontFamily: "monospace", fontSize: 14, color: "#b8a88a", width: 20, textAlign: "center" }}>{max}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [minTop, setMinTop] = useState(2);
  const [maxTop, setMaxTop] = useState(9);
  const [minBottom, setMinBottom] = useState(2);
  const [maxBottom, setMaxBottom] = useState(9);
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
      const problems = generateProblems(problemCount, minTop, maxTop, minBottom, maxBottom);
      if (sortOrder === "asc") {
        problems.sort((a, b) => a.top - b.top);
      } else if (sortOrder === "desc") {
        problems.sort((a, b) => b.top - a.top);
      }
      sheets.push(problems);
    }
    setWorksheets(sheets);
    setKey((k) => k + 1);
  }, [problemCount, pages, minTop, maxTop, minBottom, maxBottom, sortOrder]);

  const handlePrint = () => {
    window.print();
  };

  const title = showTitle
    ? `Multiplication Practice: ${minTop === maxTop ? minTop : `${minTop}-${maxTop}`} × ${minBottom === maxBottom ? minBottom : `${minBottom}-${maxBottom}`}`
    : null;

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
        background: "linear-gradient(135deg, #2c2418 0%, #3d3225 50%, #2a2015 100%)",
        padding: "24px 28px",
        fontFamily: "'DM Sans', sans-serif",
        color: "#e8e0d4",
        borderBottom: "3px solid #c9a96e",
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
        }}>
          <div>
            <Link to="/" style={{ textDecoration: "none", fontSize: 12, color: "#8a7e6e", letterSpacing: 0.5 }}>← Back to Home</Link>
            <h1 style={{
              margin: "4px 0 0",
              fontSize: 22,
              fontWeight: 700,
              color: "#c9a96e",
              letterSpacing: 1.5,
            }}>MULTIPLICATION WORKSHEET GENERATOR</h1>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "#8a7e6e", letterSpacing: 0.5 }}>
              Configure parameters and generate printable worksheets
            </p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={generate}
              style={{
                padding: "10px 24px",
                background: "#c9a96e",
                color: "#1a1408",
                border: "none",
                borderRadius: 6,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: 0.5,
                transition: "all 0.15s",
              }}
              onMouseOver={(e) => e.target.style.background = "#ddbf88"}
              onMouseOut={(e) => e.target.style.background = "#c9a96e"}
            >
              Generate
            </button>
            {worksheets && (
              <button
                onClick={handlePrint}
                style={{
                  padding: "10px 24px",
                  background: "transparent",
                  color: "#c9a96e",
                  border: "1.5px solid #c9a96e",
                  borderRadius: 6,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  letterSpacing: 0.5,
                  transition: "all 0.15s",
                }}
                onMouseOver={(e) => { e.target.style.background = "rgba(201,169,110,0.1)"; }}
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
              label="TOP NUMBER RANGE"
              min={minTop}
              max={maxTop}
              onChange={(lo, hi) => { setMinTop(lo); setMaxTop(hi); }}
            />
            <RangeSlider
              label="BOTTOM NUMBER RANGE"
              min={minBottom}
              max={maxBottom}
              onChange={(lo, hi) => { setMinBottom(lo); setMaxBottom(hi); }}
            />
          </div>

          {/* Count & Pages */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e8e0d4", marginBottom: 6, letterSpacing: 0.5 }}>
                PROBLEMS PER PAGE
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {[25, 30, 40, 50].map((n) => (
                  <button
                    key={n}
                    onClick={() => setProblemCount(n)}
                    style={{
                      padding: "6px 14px",
                      background: problemCount === n ? "#c9a96e" : "rgba(255,255,255,0.06)",
                      color: problemCount === n ? "#1a1408" : "#b8a88a",
                      border: problemCount === n ? "none" : "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 5,
                      fontFamily: "monospace",
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >{n}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e8e0d4", marginBottom: 6, letterSpacing: 0.5 }}>
                NUMBER OF PAGES
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    onClick={() => setPages(n)}
                    style={{
                      padding: "6px 14px",
                      background: pages === n ? "#c9a96e" : "rgba(255,255,255,0.06)",
                      color: pages === n ? "#1a1408" : "#b8a88a",
                      border: pages === n ? "none" : "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 5,
                      fontFamily: "monospace",
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >{n}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Options */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e8e0d4", marginBottom: 6, letterSpacing: 0.5 }}>
                PROBLEM SIZE
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {["small", "medium", "large"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    style={{
                      padding: "6px 14px",
                      background: size === s ? "#c9a96e" : "rgba(255,255,255,0.06)",
                      color: size === s ? "#1a1408" : "#b8a88a",
                      border: size === s ? "none" : "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 5,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      textTransform: "capitalize",
                      transition: "all 0.15s",
                    }}
                  >{s}</button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e8e0d4", marginBottom: 6, letterSpacing: 0.5 }}>
                SORT TOP NUMBER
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
                      padding: "6px 14px",
                      background: sortOrder === s.val ? "#c9a96e" : "rgba(255,255,255,0.06)",
                      color: sortOrder === s.val ? "#1a1408" : "#b8a88a",
                      border: sortOrder === s.val ? "none" : "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 5,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >{s.label}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 20 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, color: "#b8a88a" }}>
                <input
                  type="checkbox"
                  checked={showAnswers}
                  onChange={(e) => setShowAnswers(e.target.checked)}
                  style={{ accentColor: "#c9a96e", width: 16, height: 16 }}
                />
                Show answers
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13, color: "#b8a88a" }}>
                <input
                  type="checkbox"
                  checked={showTitle}
                  onChange={(e) => setShowTitle(e.target.checked)}
                  style={{ accentColor: "#c9a96e", width: 16, height: 16 }}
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
          background: "#f0ebe3",
          minHeight: worksheets ? "auto" : 300,
          justifyContent: worksheets ? "flex-start" : "center",
        }}
        className="print-area"
      >
        {!worksheets ? (
          <div className="no-print" style={{
            textAlign: "center",
            color: "#8a7e6e",
            fontFamily: "'DM Sans', sans-serif",
          }}>
            <div style={{ fontSize: 48, marginBottom: 12, opacity: 0.3 }}>×</div>
            <div style={{ fontSize: 16, fontWeight: 500 }}>Configure your parameters and click Generate</div>
            <div style={{ fontSize: 13, marginTop: 6, opacity: 0.7 }}>Worksheets will appear here for preview and printing</div>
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
