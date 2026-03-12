import { useState } from "react";

const modules = [
  {
    id: 1,
    label: "MODULE 1",
    title: "Understanding the Enemy",
    subtitle: "Who Really Moves Gold?",
    icon: "🏦",
    color: "#B8860B",
    content: {
      intro: "Before you trade gold, you must understand one fundamental truth: Gold is NOT moved by retail traders. It is engineered by institutions.",
      sections: [
        {
          heading: "The Illusion Most Traders Believe",
          body: "Most beginner traders think gold moves because of 'news' or 'breakouts' or 'support/resistance.' While these play a role, they are not the engine. The real engine is LIQUIDITY — and institutions need it to fill their massive orders."
        },
        {
          heading: "What Is Liquidity in Gold?",
          body: "Liquidity is simply a cluster of buy or sell orders sitting in the market. Where do these orders come from? From retail traders' stop-losses. When you place a buy trade and put your stop-loss below a recent low — that stop-loss becomes liquidity that institutions TARGET. They push price into those zones, collect the orders, then reverse powerfully."
        },
        {
          heading: "The 3 Types of Players in Gold",
          points: [
            "🏦 INSTITUTIONS (Banks, Hedge Funds, Central Banks) — They set the direction. They move billions. They cannot enter without sweeping liquidity first.",
            "📊 SMART RETAIL TRADERS — They study institutional footprints and follow the real money. This is who you will become.",
            "❌ LOST RETAIL TRADERS — They chase breakouts, buy highs, sell lows, get stop-hunted, and wonder why they always lose."
          ]
        },
        {
          heading: "Key Principle",
          highlight: true,
          body: "Gold does not reward speed. Gold rewards TIMING. Institutions don't react to price — they ENGINEER it. Your job is not to predict the future. Your job is to read what institutions already did and follow their footprints."
        }
      ]
    }
  },
  {
    id: 2,
    label: "MODULE 2",
    title: "The Strategy",
    subtitle: "The Session Liquidity Sweep Method (SLS)",
    icon: "⚡",
    color: "#DAA520",
    content: {
      intro: "This is the one strategy you will use. It is built around a proven institutional behavior that repeats in gold almost every single trading day.",
      sections: [
        {
          heading: "Strategy Name: The Session Liquidity Sweep (SLS)",
          body: "This strategy is based on one simple but powerful idea: Institutions use the quiet Asian session to BUILD a range. Then during London or New York, they SWEEP one side of that range (grabbing liquidity), then REVERSE and run to the opposite side. We enter AFTER the sweep, not before."
        },
        {
          heading: "Why This Works",
          body: "During the Asian session (roughly 12AM–6AM EST), gold moves in a tight, boring range. Retail traders see this as 'nothing happening.' But institutions are quietly accumulating orders. Equal highs and equal lows form — and these are MAGNETS for institutional sweeps. When London or New York opens, institutions push price just above the highs (or below the lows), triggering all the stop-losses sitting there, then violently reverse."
        },
        {
          heading: "The Core Formula",
          highlight: true,
          points: [
            "STEP 1: Asian Range Forms → Identify the high and low of the Asian session",
            "STEP 2: Liquidity Sweep → Price breaks ABOVE the high (or below the low) with a sharp candle — triggering stop hunts",
            "STEP 3: Confirmation → Price CLOSES back INSIDE the range or shows a clear rejection (long wick, engulfing candle)",
            "STEP 4: Entry → Enter in the OPPOSITE direction of the sweep",
            "STEP 5: Target → The opposite side of the Asian range (and beyond)"
          ]
        }
      ]
    }
  },
  {
    id: 3,
    label: "MODULE 3",
    title: "Setup Rules",
    subtitle: "Exact Rules — No Guessing",
    icon: "📐",
    color: "#CD950C",
    content: {
      intro: "Professional traders don't use feelings. They use rules. Here are your exact, mechanical rules for the SLS strategy.",
      sections: [
        {
          heading: "TIMEFRAMES TO USE",
          points: [
            "📊 H1 (1-Hour) — For identifying the Asian session range and daily bias",
            "📊 M15 (15-Minute) — For confirming the sweep and structure shift",
            "📊 M5 (5-Minute) — For your exact entry trigger"
          ]
        },
        {
          heading: "STEP 1: Mark the Asian Session Range",
          body: "Every day, mark the HIGH and LOW of the Asian session (12:00 AM – 6:00 AM EST / 5:00 AM – 11:00 AM GMT). Draw horizontal lines on both levels. These are your liquidity zones — price WILL come back to test them during London or New York."
        },
        {
          heading: "STEP 2: Wait for the Sweep",
          body: "Do NOT enter during Asia. You wait. During London open (3AM–5AM EST) or New York open (8AM–10AM EST), watch for price to aggressively spike ABOVE the Asian high or BELOW the Asian low. This spike should look sharp, impulsive, and fast. That is the stop hunt."
        },
        {
          heading: "STEP 3: Confirmation Signal",
          points: [
            "✅ After the sweep, look for a BEARISH engulfing candle (if high was swept) or BULLISH engulfing candle (if low was swept) on the M15",
            "✅ Price must close BACK inside the Asian range or show strong rejection",
            "✅ Look for a Fair Value Gap (FVG) — a 3-candle imbalance — that price will retrace into for your entry",
            "❌ NO confirmation = NO entry. This is the rule that separates professionals from gamblers."
          ]
        },
        {
          heading: "STEP 4: Entry Execution",
          body: "Enter at the 50% level of the Fair Value Gap (the middle of the imbalance zone) on the M5 timeframe. Set a limit order there. If no FVG exists, enter on the first M5 candle that closes in the direction of your trade after confirmation."
        },
        {
          heading: "STEP 5: Stop Loss Placement",
          highlight: true,
          body: "Your stop-loss goes BEYOND the sweep point — about 10-15 pips past the high/low that was swept. This is the safest placement because if price goes there again, your setup is invalid."
        },
        {
          heading: "STEP 6: Take Profit Targets",
          points: [
            "🎯 TP1 (50% of gains): Opposite side of the Asian range",
            "🎯 TP2 (remaining 50%): Previous day's high or low (PDH/PDL)",
            "📌 Minimum Risk:Reward Ratio = 1:2. If you can't get at least 1:2 on the trade, skip it."
          ]
        }
      ]
    }
  },
  {
    id: 4,
    label: "MODULE 4",
    title: "Trade Examples",
    subtitle: "Reading the Setup in Real Life",
    icon: "📈",
    color: "#B8860B",
    content: {
      intro: "Let's walk through exactly how this trade looks in practice. Two scenarios: Bullish sweep and Bearish sweep.",
      sections: [
        {
          heading: "EXAMPLE 1: Bearish Setup (High Was Swept)",
          points: [
            "1️⃣ Asian session forms a range: Low at $2,980 — High at $3,010",
            "2️⃣ London opens. Price spikes up to $3,018 — breaching the $3,010 high",
            "3️⃣ A M15 bearish engulfing candle forms. Price closes back below $3,010",
            "4️⃣ A Fair Value Gap (FVG) is visible between $3,012–$3,015",
            "5️⃣ You enter SELL at $3,013 (middle of FVG)",
            "6️⃣ Stop-loss at $3,022 (above the sweep high)",
            "7️⃣ TP1 at $2,980 (Asian low) = +33 pips / TP2 at $2,960 (PDL) = +53 pips",
            "📊 Risk: ~9 pips | Reward TP1: ~33 pips = 3.6R trade ✅"
          ]
        },
        {
          heading: "EXAMPLE 2: Bullish Setup (Low Was Swept)",
          points: [
            "1️⃣ Asian session forms a range: Low at $2,940 — High at $2,970",
            "2️⃣ New York opens. Price drops sharply to $2,931 — below the $2,940 low",
            "3️⃣ A M15 bullish engulfing candle forms. Price closes back above $2,940",
            "4️⃣ A FVG is visible between $2,935–$2,938",
            "5️⃣ You enter BUY at $2,936 (middle of FVG)",
            "6️⃣ Stop-loss at $2,927 (below the sweep low)",
            "7️⃣ TP1 at $2,970 (Asian high) = +34 pips / TP2 at $2,990 (PDH) = +54 pips",
            "📊 Risk: ~9 pips | Reward TP1: ~34 pips = 3.7R trade ✅"
          ]
        },
        {
          heading: "What Makes These Trades HIGH Probability",
          highlight: true,
          points: [
            "✅ They trade WITH institutional flow (after the sweep, not before)",
            "✅ They happen during peak liquidity hours (London/NY sessions)",
            "✅ They have defined structure — Asian range = clear boundaries",
            "✅ They have confirmation — no guess entries",
            "✅ They have excellent R:R — small risk, large reward"
          ]
        }
      ]
    }
  },
  {
    id: 5,
    label: "MODULE 5",
    title: "Risk Management",
    subtitle: "How to Never Blow Your Account",
    icon: "🛡️",
    color: "#8B6914",
    content: {
      intro: "The best strategy in the world will DESTROY you without proper risk management. This is not optional — it is the foundation.",
      sections: [
        {
          heading: "The Golden Rule of Risk",
          highlight: true,
          body: "NEVER risk more than 1% of your account on a single trade. If you have a $10,000 account, your maximum loss per trade is $100. This ensures you survive long enough to win."
        },
        {
          heading: "Position Sizing Formula",
          body: "Position Size = (Account Balance × Risk %) ÷ Stop Loss in Pips × Pip Value. For gold, 1 standard lot = $10/pip. So if your stop is 10 pips and you risk $100: Position = $100 ÷ (10 × $10) = 1 mini lot (0.1). Always calculate BEFORE entering."
        },
        {
          heading: "Trade Management Rules",
          points: [
            "📌 Move stop to breakeven once TP1 is hit — protect your capital",
            "📌 Close 50% of position at TP1, let the rest run to TP2",
            "📌 NEVER move your stop-loss further away from entry — this is how accounts get blown",
            "📌 Maximum 2 trades per day using this strategy",
            "📌 If you lose 2 trades in one day — STOP. Come back tomorrow."
          ]
        },
        {
          heading: "The Psychology Rules",
          points: [
            "🧠 Losing trades are part of the strategy — expect them. Even a 60% win rate with 1:3 R:R makes you profitable",
            "🧠 Do NOT revenge trade after a loss",
            "🧠 Do NOT increase position size after a win streak",
            "🧠 Journal every trade: entry, exit, reason, outcome",
            "🧠 Patience is the strategy — wait for the PERFECT setup, not just any setup"
          ]
        },
        {
          heading: "When NOT to Trade",
          points: [
            "🚫 Avoid trading 30 minutes before and after major news (CPI, NFP, FOMC)",
            "🚫 Avoid Mondays before 3AM EST (low liquidity)",
            "🚫 Avoid Fridays after 12PM EST (thin markets, unpredictable moves)",
            "🚫 If the Asian session range is less than 10 pips — skip. Not enough range to trade."
          ]
        }
      ]
    }
  },
  {
    id: 6,
    label: "MODULE 6",
    title: "Your Daily Routine",
    subtitle: "The Professional Trader's Checklist",
    icon: "✅",
    color: "#DAA520",
    content: {
      intro: "Consistency creates profits. Here is your exact daily routine to execute this strategy like a professional.",
      sections: [
        {
          heading: "BEFORE THE ASIAN SESSION (11PM–12AM EST)",
          points: [
            "📋 Check economic calendar for next 24 hours (use Forex Factory)",
            "📋 Mark yesterday's high and low (PDH/PDL) on your chart",
            "📋 Note the weekly high and low",
            "📋 Assess overall gold bias: Is it trending up or down on the Daily chart?"
          ]
        },
        {
          heading: "DURING ASIAN SESSION (12AM–6AM EST)",
          points: [
            "⏳ Watch price form its range — do NOT trade yet",
            "⏳ Mark the Asian High and Asian Low with horizontal lines",
            "⏳ Set price alerts just above the high and below the low",
            "⏳ Go to sleep if needed — your setup is ready"
          ]
        },
        {
          heading: "LONDON SESSION (3AM–8AM EST) — Primary Window",
          points: [
            "👀 Alert triggers — price is approaching your levels",
            "👀 Watch for a sweep of the Asian high or low",
            "👀 Wait for M15 confirmation candle after the sweep",
            "👀 Look for FVG on M5 for your entry",
            "👀 Execute trade with pre-calculated position size"
          ]
        },
        {
          heading: "NEW YORK SESSION (8AM–12PM EST) — Secondary Window",
          points: [
            "👀 If London gave no clean setup, watch New York open",
            "👀 Same rules apply — sweep + confirmation + FVG entry",
            "👀 Be extra cautious around 8:30AM EST news releases"
          ]
        },
        {
          heading: "END OF DAY",
          highlight: true,
          points: [
            "📓 Journal the trade (or why you didn't take one)",
            "📓 Review: Did I follow my rules? Yes/No",
            "📓 Screenshot your chart with the trade marked",
            "📓 Calculate today's P&L",
            "📓 Reset mentally — tomorrow is a new day"
          ]
        }
      ]
    }
  }
];

export default function GoldStrategy() {
  const [activeModule, setActiveModule] = useState(0);
  const [expandedSection, setExpandedSection] = useState(null);
  const mod = modules[activeModule];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0705 0%, #1a1005 40%, #0d0c08 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#e8d5a0",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Background texture */}
      <div style={{
        position: "fixed", inset: 0, opacity: 0.03,
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(218,165,32,0.5) 2px, rgba(218,165,32,0.5) 3px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(218,165,32,0.3) 40px, rgba(218,165,32,0.3) 41px)",
        pointerEvents: "none"
      }} />

      {/* Gold shimmer overlay */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, height: "3px",
        background: "linear-gradient(90deg, transparent, #DAA520, #FFD700, #DAA520, transparent)"
      }} />

      {/* HEADER */}
      <div style={{
        textAlign: "center", padding: "48px 24px 32px",
        borderBottom: "1px solid rgba(218,165,32,0.2)"
      }}>
        <div style={{
          display: "inline-block",
          background: "linear-gradient(135deg, rgba(184,134,11,0.15), rgba(218,165,32,0.08))",
          border: "1px solid rgba(218,165,32,0.3)",
          borderRadius: "4px",
          padding: "6px 20px",
          fontSize: "11px",
          letterSpacing: "4px",
          color: "#DAA520",
          marginBottom: "20px",
          textTransform: "uppercase"
        }}>
          Complete Trading Course
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: "normal",
          margin: "0 0 12px",
          background: "linear-gradient(180deg, #FFD700 0%, #DAA520 50%, #B8860B 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "2px",
          lineHeight: 1.2
        }}>
          The Session Liquidity Sweep
        </h1>
        <p style={{
          fontSize: "clamp(13px, 2vw, 16px)",
          color: "#a08040",
          letterSpacing: "3px",
          textTransform: "uppercase",
          margin: 0
        }}>
          One Strategy · Consistent Gold Profits · XAU/USD
        </p>

        {/* Gold bar decoration */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: "12px", marginTop: "28px"
        }}>
          <div style={{ height: "1px", width: "60px", background: "linear-gradient(90deg, transparent, #DAA520)" }} />
          <div style={{ fontSize: "20px" }}>⚜️</div>
          <div style={{ height: "1px", width: "60px", background: "linear-gradient(90deg, #DAA520, transparent)" }} />
        </div>
      </div>

      {/* MODULE NAV */}
      <div style={{
        display: "flex", overflowX: "auto", padding: "0 16px",
        borderBottom: "1px solid rgba(218,165,32,0.15)",
        scrollbarWidth: "none", gap: "0"
      }}>
        {modules.map((m, i) => (
          <button
            key={m.id}
            onClick={() => { setActiveModule(i); setExpandedSection(null); }}
            style={{
              flex: "0 0 auto",
              padding: "16px 20px",
              background: i === activeModule
                ? "linear-gradient(180deg, rgba(218,165,32,0.15), rgba(184,134,11,0.08))"
                : "transparent",
              border: "none",
              borderBottom: i === activeModule ? "2px solid #DAA520" : "2px solid transparent",
              color: i === activeModule ? "#FFD700" : "#7a6030",
              cursor: "pointer",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontFamily: "'Georgia', serif",
              transition: "all 0.2s",
              whiteSpace: "nowrap"
            }}
          >
            {m.icon} {m.label}
          </button>
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "40px 20px 80px" }}>

        {/* Module header */}
        <div style={{
          marginBottom: "36px",
          paddingBottom: "28px",
          borderBottom: "1px solid rgba(218,165,32,0.15)"
        }}>
          <div style={{
            fontSize: "11px", letterSpacing: "4px", color: "#DAA520",
            textTransform: "uppercase", marginBottom: "12px"
          }}>
            {mod.label} of {modules.length}
          </div>
          <h2 style={{
            fontSize: "clamp(22px, 4vw, 34px)", fontWeight: "normal",
            margin: "0 0 8px",
            color: "#FFD700"
          }}>
            {mod.title}
          </h2>
          <p style={{
            fontSize: "15px", color: "#9a7840",
            margin: "0 0 20px", fontStyle: "italic"
          }}>
            {mod.subtitle}
          </p>
          <div style={{
            background: "linear-gradient(135deg, rgba(218,165,32,0.1), rgba(184,134,11,0.05))",
            border: "1px solid rgba(218,165,32,0.2)",
            borderLeft: "3px solid #DAA520",
            padding: "16px 20px",
            borderRadius: "0 4px 4px 0",
            fontSize: "15px",
            lineHeight: "1.8",
            color: "#d4b870"
          }}>
            {mod.content.intro}
          </div>
        </div>

        {/* Sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {mod.content.sections.map((sec, i) => (
            <div
              key={i}
              style={{
                background: sec.highlight
                  ? "linear-gradient(135deg, rgba(218,165,32,0.12), rgba(184,134,11,0.06))"
                  : "rgba(255,255,255,0.02)",
                border: sec.highlight
                  ? "1px solid rgba(218,165,32,0.35)"
                  : "1px solid rgba(218,165,32,0.1)",
                borderRadius: "6px",
                overflow: "hidden",
                transition: "border-color 0.2s"
              }}
            >
              <button
                onClick={() => setExpandedSection(expandedSection === i ? null : i)}
                style={{
                  width: "100%", textAlign: "left",
                  padding: "18px 24px",
                  background: "transparent", border: "none",
                  cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  gap: "12px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{
                    width: "28px", height: "28px",
                    background: sec.highlight ? "rgba(218,165,32,0.2)" : "rgba(218,165,32,0.08)",
                    border: "1px solid rgba(218,165,32,0.3)",
                    borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "11px", color: "#DAA520", fontWeight: "bold", flexShrink: 0
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span style={{
                    fontSize: "14px", letterSpacing: "1px",
                    color: sec.highlight ? "#FFD700" : "#c8a860",
                    textTransform: "uppercase",
                    fontFamily: "'Georgia', serif"
                  }}>
                    {sec.heading}
                  </span>
                </div>
                <span style={{
                  color: "#DAA520", fontSize: "18px", flexShrink: 0,
                  transform: expandedSection === i ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.25s"
                }}>
                  ▾
                </span>
              </button>

              {expandedSection === i && (
                <div style={{
                  padding: "0 24px 24px",
                  borderTop: "1px solid rgba(218,165,32,0.1)"
                }}>
                  {sec.body && (
                    <p style={{
                      margin: "20px 0 0",
                      fontSize: "15px",
                      lineHeight: "1.9",
                      color: "#c8a860"
                    }}>
                      {sec.body}
                    </p>
                  )}
                  {sec.points && (
                    <ul style={{ margin: "20px 0 0", padding: 0, listStyle: "none" }}>
                      {sec.points.map((pt, j) => (
                        <li key={j} style={{
                          padding: "10px 0",
                          borderBottom: j < sec.points.length - 1 ? "1px solid rgba(218,165,32,0.07)" : "none",
                          fontSize: "14px",
                          lineHeight: "1.7",
                          color: "#b89850",
                          paddingLeft: "8px"
                        }}>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginTop: "48px", paddingTop: "28px",
          borderTop: "1px solid rgba(218,165,32,0.15)"
        }}>
          <button
            onClick={() => { setActiveModule(Math.max(0, activeModule - 1)); setExpandedSection(null); }}
            disabled={activeModule === 0}
            style={{
              padding: "12px 28px",
              background: activeModule === 0 ? "transparent" : "rgba(218,165,32,0.08)",
              border: "1px solid",
              borderColor: activeModule === 0 ? "rgba(218,165,32,0.1)" : "rgba(218,165,32,0.35)",
              color: activeModule === 0 ? "#4a3820" : "#DAA520",
              borderRadius: "4px",
              cursor: activeModule === 0 ? "default" : "pointer",
              fontSize: "12px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontFamily: "'Georgia', serif",
              transition: "all 0.2s"
            }}
          >
            ← Previous
          </button>

          <div style={{ display: "flex", gap: "8px" }}>
            {modules.map((_, i) => (
              <button
                key={i}
                onClick={() => { setActiveModule(i); setExpandedSection(null); }}
                style={{
                  width: i === activeModule ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: i === activeModule ? "#DAA520" : "rgba(218,165,32,0.2)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s",
                  padding: 0
                }}
              />
            ))}
          </div>

          <button
            onClick={() => { setActiveModule(Math.min(modules.length - 1, activeModule + 1)); setExpandedSection(null); }}
            disabled={activeModule === modules.length - 1}
            style={{
              padding: "12px 28px",
              background: activeModule === modules.length - 1 ? "transparent" : "linear-gradient(135deg, rgba(218,165,32,0.2), rgba(184,134,11,0.12))",
              border: "1px solid",
              borderColor: activeModule === modules.length - 1 ? "rgba(218,165,32,0.1)" : "rgba(218,165,32,0.4)",
              color: activeModule === modules.length - 1 ? "#4a3820" : "#FFD700",
              borderRadius: "4px",
              cursor: activeModule === modules.length - 1 ? "default" : "pointer",
              fontSize: "12px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontFamily: "'Georgia', serif",
              transition: "all 0.2s"
            }}
          >
            Next →
          </button>
        </div>

        {/* Disclaimer */}
        <div style={{
          marginTop: "40px",
          padding: "16px 20px",
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(218,165,32,0.08)",
          borderRadius: "4px",
          fontSize: "11px",
          color: "#6a5030",
          textAlign: "center",
          lineHeight: "1.7"
        }}>
          ⚠️ This is educational content. Trading financial instruments involves significant risk. Past performance is not indicative of future results. Always manage your risk and never trade with money you cannot afford to lose.
        </div>
      </div>
    </div>
  );
}