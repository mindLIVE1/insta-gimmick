import { useState, useEffect } from "react";

type Step = "intro" | "input" | "result";

export default function App() {
  const [step, setStep] = useState<Step>("intro");
  const [handle, setHandle] = useState("");
  const [animating, setAnimating] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, [step]);

  const goTo = (next: Step) => {
    setAnimating(true);
    setVisible(false);
    setTimeout(() => {
      setStep(next);
      setAnimating(false);
    }, 400);
  };

  const displayHandle = handle.startsWith("@") ? handle : `@${handle}`;

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(displayHandle);
    } catch {
      // fallback – ignore
    }
  };

  if (step === "intro") {
    return (
      <div className={`screen ${visible && !animating ? "visible" : ""}`}>
        <div className="card glass">
          <div className="emoji-hero">👋</div>
          <h1>Hey there</h1>
          <p className="subtitle">I've got one quick question for you.</p>
          <button className="btn-primary" onClick={() => goTo("input")}>
            Let's go
          </button>
        </div>
        <Orbs />
      </div>
    );
  }

  if (step === "input") {
    return (
      <div className={`screen ${visible && !animating ? "visible" : ""}`}>
        <div className="card glass">
          <div className="emoji-hero">📸</div>
          <h2>What's your Instagram?</h2>
          <div className="input-wrapper">
            <span className="input-prefix">@</span>
            <input
              type="text"
              placeholder="yourname"
              value={handle.startsWith("@") ? handle.slice(1) : handle}
              onChange={(e) => setHandle(e.target.value.replace(/^@/, ""))}
              onKeyDown={(e) => {
                if (e.key === "Enter" && handle.trim()) goTo("result");
              }}
              autoFocus
              id="instagram-input"
            />
          </div>
          <button
            className="btn-primary"
            disabled={!handle.trim()}
            onClick={() => goTo("result")}
          >
            Continue
          </button>
        </div>
        <Orbs />
      </div>
    );
  }

  return (
    <div className={`screen ${visible && !animating ? "visible" : ""}`}>
      <div className="card glass result-card">
        <p className="result-label">Nice to meet you</p>
        <div className="handle-display">{displayHandle}</div>
        <div className="btn-row">
          <button className="btn-secondary" onClick={copyHandle}>
            📋 Copy
          </button>
          <button
            className="btn-secondary"
            onClick={() => {
              setHandle("");
              goTo("intro");
            }}
          >
            🔄 Start over
          </button>
        </div>
      </div>
      <Orbs />
    </div>
  );
}

function Orbs() {
  return (
    <div className="orbs" aria-hidden="true">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
    </div>
  );
}
