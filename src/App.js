import React, { useState } from "react";

// ── SIMULATED AGGREGATE DATA ──
const AGGREGATES = {
  1: { dist: [18, 22, 20, 24, 16] },
  2: { dist: [28, 35, 25, 12] },
  4: { dist: [30, 28, 18, 16, 8] },
  5: { dist: [32, 30, 22, 16] },
  7: { dist: [35, 25, 20, 14, 6] },
  8: { dist: [38, 28, 20, 14] },
};

const PAST_ROUND = {
  topFindings: [
    { pct: 71, text: "said they lacked proper AI training" },
    { pct: 64, text: "felt AI decisions weren't explained to them" },
    { pct: 58, text: "had never been asked their opinion on AI tools before" },
  ],
  actions: [
    { done: true,  text: "Monthly AI open Q&A sessions" },
    { done: true,  text: "AI tool onboarding guide published for all staff" },
    
  ],
};

const QUESTIONS = [
  {
    id: 1,
    section: "Your AI Experience",
    sectionNum: 1,
    type: "likert",
    stem: "I feel comfortable experimenting with AI tools without worrying about how it looks if something goes wrong.",
    labels: ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"],
  },
  {
    id: 2,
    section: "Your AI Experience",
    sectionNum: 1,
    type: "radio",
    stem: "Which best describes where you are with AI tools right now?",
    options: [
      "I haven't started yet — not sure where to begin",
      "I use them occasionally but haven't built a routine",
      "AI tools are a regular part of how I work",
      "I experiment a lot and enjoy sharing what I discover",
    ],
  },
  {
    id: 3,
    section: "Your AI Experience",
    sectionNum: 1,
    type: "open",
    stem: "What's one thing that would make you feel more supported in using AI tools at work?",
    placeholder: "Even a half-formed thought is genuinely useful to us. Management uses these surveys to improve the experience of you and your colleagues. Your feedback is extremely valuable to us.",
  },
  {
    id: 4,
    section: "Team & Culture",
    sectionNum: 2,
    type: "likert",
    stem: "My team openly discusses both the benefits and the limitations of AI tools.",
    labels: ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"],
  },
  {
    id: 5,
    section: "Team & Culture",
    sectionNum: 2,
    type: "radio",
    stem: "How does your team currently share knowledge about AI tools?",
    options: [
      "We don't really — everyone figures it out alone",
      "Occasionally in meetings or chat",
      "We have informal channels or regular check-ins",
      "We have a structured process for sharing and learning together",
    ],
  },
  {
    id: 6,
    section: "Team & Culture",
    sectionNum: 2,
    type: "open",
    stem: "Are there any concerns about AI at work that you've wanted to raise but haven't felt able to? You can be as vague or specific as you like.",
    placeholder: "Even a half-formed thought is genuinely useful to us. Management uses these surveys to improve the experience of you and your colleagues. Your feedback is extremely valuable to us.",
  },
  {
    id: 7,
    section: "Looking Ahead",
    sectionNum: 3,
    type: "likert",
    stem: "I feel that leadership is being transparent about how AI will affect my role over the next few years.",
    labels: ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"],
  },
  {
    id: 8,
    section: "Looking Ahead",
    sectionNum: 3,
    type: "radio",
    stem: "What would most increase your confidence about AI at work?",
    options: [
      "Clearer communication from leadership",
      "More training and hands-on practice",
      "Knowing that human judgment will still be valued",
      "Seeing real examples of colleagues using it well",
    ],
  },
  {
    id: 9,
    section: "Looking Ahead",
    sectionNum: 3,
    type: "open",
    stem: "Any final thoughts — about AI, this survey, or anything you'd like us to know?",
    placeholder: "Even a half-formed thought is genuinely useful to us. Management uses these surveys to improve the experience of you and your colleagues. Your feedback is extremely valuable to us.",
  },
  {
    id: 10,
    section: "Your Demands",
    sectionNum: 4,
    type: "demand",
    stem: "In one sentence — what do you want leadership to actually do differently?",
    note: "This response (anonymised) contributes to a word cloud published to all staff. It's yours.",
    placeholder: "e.g. 'Stop pretending AI won't change our jobs and be honest about it.'",
  },
];

const TOTAL = QUESTIONS.length;

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Nunito:wght@300;400;500;600;700&display=swap');

  :root {
    --terra-dark:   #8C3A20;
    --terra:        #B85530;
    --terra-mid:    #C96A3F;
    --terra-warm:   #D4784A;
    --terra-light:  #EEC4A8;
    --terra-pale:   #FAF0E8;
    --teal:         #2D6B68;
    --teal-mid:     #3A8A86;
    --teal-light:   #D4EDEA;
    --teal-pale:    #EAF6F5;
    --amber:        #C8882A;
    --amber-light:  #F5E4C0;
    --sand:         #F2EDE6;
    --sand-mid:     #EBE4DB;
    --bg-top:       #EDE8E0;
    --bg-bot:       #E4DDD4;
    --warm-white:   #FDFBF8;
    --card-white:   #FEFCFA;
    --ink:          #2C2018;
    --ink-soft:     #5A4A3A;
    --ink-muted:    #9A8D80;
    --border:       #E2D8CC;
    --green-ok:     #2E7A50;
    --green-bg:     #E8F5EE;
    --red-no:       #A84030;
    --red-bg:       #FDECEA;
    --flag:         #7A3A98;
    --flag-bg:      #F4ECF8;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body { font-family: 'Nunito', sans-serif; color: var(--ink); }

  .survey-shell {
    min-height: 100vh;
    background:
      radial-gradient(ellipse at 0% 0%, #E8E0D4 0%, transparent 55%),
      radial-gradient(ellipse at 100% 100%, #DDD4C8 0%, transparent 55%),
      linear-gradient(170deg, #EDEAE4 0%, #E6E0D8 50%, #DDD8D0 100%);
    display: flex;
    flex-direction: column;
  }

  /* ── TOP NAV ── */
  .top-nav {
    background: linear-gradient(135deg, #1A4A48 0%, var(--teal) 55%, var(--teal-mid) 100%);
    padding: 0 40px;
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    gap: 24px;
    flex-wrap: wrap;
    box-shadow: 0 4px 24px rgba(26, 74, 72, 0.35);
  }
  .nav-brand { display: flex; align-items: center; gap: 12px; padding: 18px 0; }
  .brand-mark {
    width: 36px; height: 36px;
    background: rgba(255,255,255,0.18);
    border: 1.5px solid rgba(255,255,255,0.4);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
  }
  .brand-text { display: flex; flex-direction: column; gap: 1px; }
  .brand-name { font-family: 'DM Serif Display', serif; font-size: 20px; color: white; letter-spacing: 0.5px; line-height: 1; }
  .brand-sub { font-size: 10.5px; color: rgba(255,255,255,0.65); font-weight: 500; letter-spacing: 2px; text-transform: uppercase; }
  .nav-trust { display: flex; align-items: center; gap: 10px; padding: 14px 0; flex-wrap: wrap; }
  .shield-pill {
    display: flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.28);
    border-radius: 24px; padding: 7px 16px 7px 10px;
  }
  .shield-pill-text { font-size: 12px; color: white; font-weight: 600; }
  .shield-pill-sub { font-size: 10.5px; color: rgba(255,255,255,0.65); font-weight: 400; }
  .nav-pill {
    background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.22);
    border-radius: 20px; padding: 6px 14px;
    font-size: 11px; color: rgba(255,255,255,0.88); font-weight: 500;
    display: flex; align-items: center; gap: 6px; white-space: nowrap;
  }
  .shield-anim { animation: shieldGlow 3s ease-in-out infinite; }
  @keyframes shieldGlow {
    0%, 100% { filter: drop-shadow(0 0 0px rgba(255,255,255,0)); }
    50%       { filter: drop-shadow(0 0 7px rgba(255,255,255,0.5)); }
  }

  /* ── PLEDGE BANNER ── */
  .pledge-wrap {
    background: var(--card-white);
    border-bottom: 3px solid var(--teal-mid);
    padding: 28px 44px;
    display: flex; gap: 24px; align-items: flex-start;
    box-shadow: 0 4px 16px rgba(45,107,104,0.07);
  }
  .pledge-icon {
    flex-shrink: 0; width: 50px; height: 50px;
    background: linear-gradient(135deg, var(--teal) 0%, var(--teal-mid) 100%);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
    box-shadow: 0 4px 12px rgba(45,107,104,0.3);
  }
  .pledge-body { flex: 1; }
  .pledge-eyebrow { font-size: 10.5px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--teal-mid); margin-bottom: 6px; }
  .pledge-title { font-family: 'DM Serif Display', serif; font-size: 18px; color: var(--ink); margin-bottom: 8px; line-height: 1.3; }
  .pledge-text { font-size: 13px; color: var(--ink-soft); line-height: 1.7; margin-bottom: 14px; }
  .pledge-commitments { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 16px; }
  .pledge-item {
    display: flex; align-items: center; gap: 7px;
    background: var(--teal-pale); border: 1px solid var(--teal-light);
    border-radius: 8px; padding: 6px 12px;
    font-size: 12px; color: var(--teal); font-weight: 600;
  }
  .pledge-sig { display: flex; align-items: center; gap: 12px; }
  .sig-avatar {
    width: 34px; height: 34px; border-radius: 50%;
    background: linear-gradient(135deg, var(--teal-light), var(--teal));
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 700; color: white; flex-shrink: 0;
  }
  .sig-name { font-size: 13px; font-weight: 700; color: var(--ink); }
  .sig-role { font-size: 11px; color: var(--ink-muted); }
  .sig-right { margin-left: auto; text-align: right; }
  .sig-date { font-size: 11px; color: var(--ink-muted); }
  .sig-link { font-size: 11px; color: var(--teal); font-weight: 600; margin-top: 2px; }
  .pledge-close { background: none; border: none; cursor: pointer; color: var(--ink-muted); font-size: 22px; padding: 0 0 0 8px; align-self: flex-start; line-height: 1; }

  /* ── PROGRESS BAR ── */
  .progress-bar-wrap {
    background: rgba(253, 251, 248, 0.92);
    backdrop-filter: blur(8px);
    padding: 14px 40px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 18px;
    box-shadow: 0 2px 12px rgba(140,58,32,0.08);
  }
  .prog-section { font-size: 10.5px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--terra-mid); white-space: nowrap; min-width: 170px; }
  .prog-track { flex: 1; height: 6px; background: var(--amber-light); border-radius: 4px; overflow: hidden; }
  .prog-fill { height: 100%; background: linear-gradient(90deg, var(--terra-dark) 0%, var(--terra-warm) 100%); border-radius: 4px; transition: width 0.5s cubic-bezier(0.22,1,0.36,1); }
  .prog-count { font-size: 12px; color: var(--ink-muted); white-space: nowrap; min-width: 90px; text-align: right; }

  /* ── MAIN LAYOUT ── */
  .main-layout {
    display: grid; grid-template-columns: 1fr 284px;
    flex: 1; max-width: 1100px; width: 100%;
    margin: 0 auto; padding: 44px 24px 64px;
    gap: 32px; align-items: start;
  }
  .question-area { display: flex; flex-direction: column; }

  .section-intro { margin-bottom: 32px; }
  .section-intro h2 { font-family: 'DM Serif Display', serif; font-size: 30px; color: var(--ink); line-height: 1.3; margin-bottom: 10px; }
  .section-intro p { font-size: 15px; color: var(--ink-soft); line-height: 1.75; font-weight: 400; max-width: 520px; }

  /* ── QUESTION CARD ── */
  .qcard {
    background: var(--card-white);
    border-radius: 20px; border: 1.5px solid var(--border);
    padding: 38px 42px;
    box-shadow: 0 4px 24px rgba(140,58,32,0.09), 0 1px 3px rgba(140,58,32,0.05);
    animation: fadeUp 0.4s ease both;
  }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }

  .qcard-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
  .q-label { font-size: 10.5px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase; color: var(--terra-warm); }
  .qcard-actions { display: flex; gap: 8px; }

  .flag-btn {
    font-size: 11.5px; color: var(--ink-muted);
    background: none; border: 1px solid var(--border);
    border-radius: 16px; padding: 4px 11px;
    cursor: pointer; font-family: 'Nunito', sans-serif;
    transition: all 0.15s; display: flex; align-items: center; gap: 5px;
  }
  .flag-btn:hover { border-color: var(--flag); color: var(--flag); background: var(--flag-bg); }
  .flag-btn.flagged { border-color: var(--flag); color: var(--flag); background: var(--flag-bg); font-weight: 700; }

  .skip-btn {
    font-size: 12px; color: var(--ink-muted);
    background: none; border: 1px solid var(--border);
    border-radius: 20px; padding: 5px 14px;
    cursor: pointer; font-family: 'Nunito', sans-serif; transition: all 0.15s; flex-shrink: 0;
  }
  .skip-btn:hover { border-color: var(--terra-mid); color: var(--terra-mid); background: var(--terra-pale); }

  .q-stem { font-family: 'DM Serif Display', serif; font-size: 22px; color: var(--ink); line-height: 1.45; margin-bottom: 32px; }

  .flag-confirm {
    margin-bottom: 16px; padding: 12px 16px; border-radius: 10px;
    background: var(--flag-bg); border: 1.5px solid #C8A0D8;
    font-size: 12.5px; color: var(--flag); line-height: 1.55;
  }

  /* ── LIKERT ── */
  .likert-wrap { display: flex; flex-direction: column; gap: 14px; }
  .likert-btns { display: flex; gap: 10px; }
  .lbtn { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; cursor: pointer; border: none; background: none; padding: 0; font-family: 'Nunito', sans-serif; }
  .lbtn-face { width: 100%; height: 54px; border-radius: 14px; border: 2px solid var(--border); background: var(--sand); font-size: 17px; font-weight: 700; color: var(--ink-muted); cursor: pointer; transition: all 0.18s ease; display: flex; align-items: center; justify-content: center; }
  .lbtn:hover .lbtn-face { border-color: var(--teal-mid); background: var(--teal-light); color: var(--teal); transform: translateY(-4px); box-shadow: 0 8px 16px rgba(45,107,104,0.15); }
  .lbtn.selected .lbtn-face { background: var(--teal); border-color: var(--teal); color: white; transform: translateY(-4px); box-shadow: 0 8px 18px rgba(45,107,104,0.3); }
  .lbtn-label { font-size: 10px; color: var(--ink-muted); text-align: center; line-height: 1.3; max-width: 68px; }
  .lbtn.selected .lbtn-label { color: var(--teal); font-weight: 600; }
  .likert-ends { display: flex; justify-content: space-between; font-size: 11px; color: var(--ink-muted); font-style: italic; }

  /* ── AGGREGATE REVEAL ── */
  .agg-reveal {
    margin-top: 22px; padding: 18px 20px;
    background: linear-gradient(135deg, #F0FAF9 0%, #E8F6F4 100%);
    border-radius: 12px; border: 1.5px solid var(--teal-light);
    animation: fadeUp 0.4s ease;
  }
  .agg-eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--teal-mid); margin-bottom: 12px; display: flex; align-items: center; gap: 7px; }
  .agg-dot { width: 6px; height: 6px; background: var(--teal-mid); border-radius: 50%; animation: blink 2s infinite; flex-shrink: 0; }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
  .agg-bars { display: flex; flex-direction: column; gap: 8px; }
  .agg-row { display: flex; align-items: center; gap: 10px; }
  .agg-label { font-size: 11px; color: var(--ink-soft); min-width: 100px; }
  .agg-track { flex: 1; height: 8px; background: var(--teal-light); border-radius: 4px; overflow: hidden; }
  .agg-fill { height: 100%; background: linear-gradient(90deg, var(--teal-mid), var(--teal-mid)); border-radius: 4px; transition: width 0.8s cubic-bezier(0.22,1,0.36,1); }
  .agg-pct { font-size: 11px; color: var(--teal); font-weight: 700; min-width: 32px; text-align: right; }
  .agg-note { font-size: 11px; color: var(--ink-muted); margin-top: 10px; font-style: italic; }

  /* ── RADIO ── */
  .radio-group { display: flex; flex-direction: column; gap: 12px; }
  .ropt { display: flex; align-items: center; gap: 16px; padding: 18px 22px; border-radius: 14px; border: 2px solid var(--border); background: var(--sand); cursor: pointer; font-size: 14.5px; color: var(--ink-soft); line-height: 1.45; transition: all 0.18s ease; font-family: 'Nunito', sans-serif; text-align: left; width: 100%; }
  .ropt:hover { border-color: var(--teal-mid); background: var(--teal-light); color: var(--ink); transform: translateX(5px); }
  .ropt.selected { border-color: var(--terra-mid); background: var(--terra-pale); color: var(--ink); }
  .rdot { width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--border); flex-shrink: 0; transition: all 0.18s; display: flex; align-items: center; justify-content: center; }
  .ropt:hover .rdot { border-color: var(--teal-mid); }
  .ropt.selected .rdot { border-color: var(--terra-mid); background: var(--terra-mid); }
  .rdot-inner { width: 7px; height: 7px; background: white; border-radius: 50%; opacity: 0; transition: opacity 0.15s; }
  .ropt.selected .rdot-inner { opacity: 1; }

  /* ── OPEN TEXT ── */
  .open-field { width: 100%; padding: 20px 22px; border-radius: 14px; border: 2px solid var(--border); background: var(--sand); font-family: 'Nunito', sans-serif; font-size: 14.5px; color: var(--ink); resize: vertical; min-height: 120px; outline: none; transition: border-color 0.18s, background 0.18s, box-shadow 0.18s; line-height: 1.65; }
  .open-field:focus { border-color: var(--teal-mid); background: white; box-shadow: 0 0 0 4px rgba(58,138,134,0.1); }
  .open-field::placeholder { color: var(--ink-muted); font-style: italic; font-weight: 300; }

  /* ── DEMAND CARD ── */
  .demand-card {
    background: linear-gradient(135deg, #1A3A38 0%, var(--teal) 100%);
    border-radius: 20px; padding: 38px 42px;
    box-shadow: 0 8px 32px rgba(26,74,72,0.25);
    animation: fadeUp 0.4s ease both;
  }
  .demand-eyebrow { font-size: 10.5px; font-weight: 700; letter-spacing: 2.5px; text-transform: uppercase; color: var(--teal-light); margin-bottom: 10px; }
  .demand-stem { font-family: 'DM Serif Display', serif; font-size: 24px; color: white; line-height: 1.4; margin-bottom: 10px; }
  .demand-note { font-size: 13px; color: rgba(255,255,255,0.65); line-height: 1.6; margin-bottom: 22px; }
  .demand-field { width: 100%; padding: 18px 20px; border-radius: 12px; border: 2px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.1); font-family: 'Nunito', sans-serif; font-size: 15px; color: white; resize: none; min-height: 80px; outline: none; transition: border-color 0.18s, background 0.18s; line-height: 1.6; }
  .demand-field:focus { border-color: rgba(255,255,255,0.5); background: rgba(255,255,255,0.15); }
  .demand-field::placeholder { color: rgba(255,255,255,0.4); font-style: italic; }
  .demand-meta { margin-top: 12px; font-size: 12px; color: rgba(255,255,255,0.5); font-style: italic; display: flex; align-items: center; gap: 8px; }

  /* ── SKIPPED ── */
  .skipped-badge { display: flex; align-items: center; gap: 12px; padding: 16px 20px; border-radius: 14px; background: var(--amber-light); border: 1.5px dashed var(--amber); font-size: 13.5px; color: var(--ink-soft); font-style: italic; }
  .unskip-btn { margin-left: auto; font-size: 12px; color: var(--terra-mid); background: none; border: 1px solid var(--terra-mid); border-radius: 8px; padding: 6px 14px; cursor: pointer; font-family: 'Nunito', sans-serif; flex-shrink: 0; transition: all 0.15s; }
  .unskip-btn:hover { background: var(--terra-pale); }

  /* ── NAV ── */
  .nav-row { display: flex; justify-content: space-between; align-items: center; margin-top: 40px; padding-top: 30px; border-top: 1.5px solid var(--border); }
  .btn-back { padding: 14px 26px; border-radius: 12px; border: 2px solid var(--border); background: rgba(255,248,242,0.8); color: var(--ink-soft); font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.18s; }
  .btn-back:hover { border-color: var(--teal-mid); color: var(--teal); background: var(--teal-pale); }
  .btn-back:disabled { opacity: 0.3; cursor: default; }
  .btn-next { padding: 15px 36px; border-radius: 12px; border: none; background: linear-gradient(135deg, var(--terra-dark) 0%, var(--terra-mid) 100%); color: white; font-family: 'Nunito', sans-serif; font-size: 15px; font-weight: 700; cursor: pointer; box-shadow: 0 6px 20px rgba(140,58,32,0.35); transition: all 0.18s; letter-spacing: 0.2px; }
  .btn-next:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(140,58,32,0.45); }

  /* ── COMPLETE ── */
  .complete-wrap { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 100px 40px; text-align: center; }
  .complete-icon { font-size: 72px; margin-bottom: 28px; animation: popIn 0.6s cubic-bezier(0.34,1.56,0.64,1); }
  @keyframes popIn { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  .complete-wrap h2 { font-family: 'DM Serif Display', serif; font-size: 38px; color: var(--terra-dark); margin-bottom: 16px; }
  .complete-wrap p { font-size: 16px; color: var(--ink-soft); line-height: 1.75; max-width: 460px; margin-bottom: 20px; }
  .complete-demand-preview { margin: 0 auto 28px; max-width: 480px; padding: 20px 24px; background: linear-gradient(135deg, #1A3A38, var(--teal)); border-radius: 14px; color: white; font-family: 'DM Serif Display', serif; font-size: 17px; font-style: italic; line-height: 1.5; text-align: center; }
  .complete-demand-label { font-family: 'Nunito', sans-serif; font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.5); margin-bottom: 8px; font-style: normal; }
  .complete-actions { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
  .complete-btn { padding: 15px 38px; border-radius: 12px; border: none; background: linear-gradient(135deg, var(--terra-dark), var(--terra-mid)); color: white; font-family: 'Nunito', sans-serif; font-size: 15px; font-weight: 700; cursor: pointer; box-shadow: 0 6px 20px rgba(140,58,32,0.3); transition: all 0.18s; }
  .complete-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(140,58,32,0.4); }
  .complete-btn-sec { padding: 15px 28px; border-radius: 12px; border: 2px solid var(--border); background: white; color: var(--ink-soft); font-family: 'Nunito', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.18s; }
  .complete-btn-sec:hover { border-color: var(--teal-mid); color: var(--teal); }

  /* ── SIDEBAR ── */
  .sidebar { display: flex; flex-direction: column; gap: 18px; position: sticky; top: 24px; }
  .side-panel { background: var(--card-white); border-radius: 16px; border: 1.5px solid var(--border); overflow: hidden; box-shadow: 0 4px 16px rgba(140,58,32,0.07); }
  .side-panel-head { padding: 15px 20px 13px; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 9px; background: rgba(237,232,224,0.5); }
  .sph-icon { font-size: 15px; }
  .sph-label { font-size: 10.5px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--ink-muted); }
  .side-panel-body { padding: 18px 20px 22px; }

  .flow-step { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; background: var(--terra-pale); border: 1px solid var(--terra-light); font-size: 12px; color: var(--terra-dark); font-weight: 500; margin-bottom: 4px; }
  .flow-step .fi { font-size: 14px; }
  .flow-arrow { text-align: center; color: var(--terra-light); font-size: 13px; margin: 2px 0; }
  .flow-step.final { background: linear-gradient(135deg, var(--teal-light), #BEE4E0); border-color: var(--teal-mid); color: var(--teal); font-weight: 700; }

  .collect-row { display: flex; align-items: flex-start; gap: 10px; font-size: 12.5px; margin-bottom: 10px; line-height: 1.45; color: var(--ink-soft); }
  .ci { font-size: 13px; flex-shrink: 0; margin-top: 1px; }
  .collect-row.blocked { opacity: 0.5; }

  .who-row { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; margin-bottom: 6px; font-size: 12.5px; font-weight: 500; }
  .who-row.yes { background: var(--green-bg); color: var(--green-ok); }
  .who-row.no  { background: var(--red-bg); color: var(--red-no); }
  .wi { font-size: 13px; }

  .live-count-num { font-family: 'DM Serif Display', serif; font-size: 46px; color: var(--terra-mid); line-height: 1; margin-bottom: 6px; }
  .live-count-sub { font-size: 12.5px; color: var(--ink-soft); line-height: 1.55; }
  .live-dot { display: inline-block; width: 8px; height: 8px; background: var(--terra-mid); border-radius: 50%; margin-right: 6px; animation: blink 2s ease-in-out infinite; }

  /* ── RESULTS SUBSCRIPTION ── */
  .sub-check-row { display: flex; align-items: center; gap: 10px; cursor: pointer; margin-bottom: 10px; }
  .sub-checkbox { width: 20px; height: 20px; border-radius: 6px; border: 2px solid var(--border); background: var(--sand); flex-shrink: 0; transition: all 0.15s; display: flex; align-items: center; justify-content: center; cursor: pointer; }
  .sub-checkbox.checked { background: var(--teal-mid); border-color: var(--teal); }
  .sub-checkbox.checked::after { content: '✓'; font-size: 12px; color: white; font-weight: 700; }
  .sub-label { font-size: 13px; color: var(--ink-soft); line-height: 1.45; cursor: pointer; }
  .sub-email { width: 100%; padding: 10px 14px; border-radius: 10px; border: 2px solid var(--border); background: var(--sand); font-family: 'Nunito', sans-serif; font-size: 13px; color: var(--ink); outline: none; transition: border-color 0.15s; margin-bottom: 10px; }
  .sub-email:focus { border-color: var(--teal-mid); background: white; }
  .sub-email::placeholder { color: var(--ink-muted); }
  .sub-note { font-size: 11px; color: var(--ink-muted); font-style: italic; line-height: 1.5; }

  /* ── PAST ROUND ── */
  .past-finding { display: flex; align-items: flex-start; gap: 10px; padding: 10px 12px; border-radius: 10px; background: var(--amber-light); border: 1px solid #E8D4A0; font-size: 12px; color: var(--ink-soft); margin-bottom: 7px; line-height: 1.45; }
  .past-pct { font-family: 'DM Serif Display', serif; font-size: 20px; color: var(--amber); line-height: 1; flex-shrink: 0; }
  .past-action { display: flex; align-items: flex-start; gap: 9px; font-size: 12px; margin-bottom: 7px; line-height: 1.45; }
  .past-action.done { color: var(--green-ok); }
  .past-action.pending { color: var(--ink-muted); font-style: italic; }
  .panel-divider { height: 1px; background: var(--border); margin: 14px 0; }
  .past-section-label { font-size: 10px; font-weight: 700; letter-spacing: 1.8px; text-transform: uppercase; color: var(--ink-muted); margin-bottom: 10px; }
`;

function AggBar({ label, pct, delay = 0 }) {
  const [width, setWidth] = useState(0);
  React.useEffect(() => {
    const t = setTimeout(() => setWidth(pct), 120 + delay);
    return () => clearTimeout(t);
  }, [pct, delay]);
  return (
    <div className="agg-row">
      <div className="agg-label">{label}</div>
      <div className="agg-track">
        <div className="agg-fill" style={{ width: `${width}%` }} />
      </div>
      <div className="agg-pct">{pct}%</div>
    </div>
  );
}

export default function AISurvey() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [skipped, setSkipped] = useState({});
  const [flagged, setFlagged] = useState({});
  const [complete, setComplete] = useState(false);
  const [showPledge, setShowPledge] = useState(true);
  const [wantsSub, setWantsSub] = useState(false);
  const [subEmail, setSubEmail] = useState("");

  const q = QUESTIONS[current];
  const progress = (current / TOTAL) * 100;
  const sectionChanged = current === 0 || QUESTIONS[current].section !== QUESTIONS[current - 1].section;
  const hasAnswered = answers[q?.id] !== undefined;
  const showAgg = hasAnswered && AGGREGATES[q?.id] && q?.type !== "open" && q?.type !== "demand";

  function setAnswer(id, val) {
    setAnswers(prev => ({ ...prev, [id]: val }));
    setSkipped(prev => { const n = { ...prev }; delete n[id]; return n; });
  }
  function skipQuestion(id) {
    setSkipped(prev => ({ ...prev, [id]: true }));
    setAnswers(prev => { const n = { ...prev }; delete n[id]; return n; });
  }
  function unskip(id) { setSkipped(prev => { const n = { ...prev }; delete n[id]; return n; }); }
  function toggleFlag(id) { setFlagged(prev => ({ ...prev, [id]: !prev[id] })); }
  function next() { if (current < TOTAL - 1) setCurrent(c => c + 1); else setComplete(true); }
  function back() { if (current > 0) setCurrent(c => c - 1); }

  return (
    <>
      <style>{styles}</style>
      <div className="survey-shell">

        {/* ── TOP NAV ── */}
        <div className="top-nav">
          <div className="nav-brand">
            <div className="brand-mark">✦</div>
            <div className="brand-text">
              <div className="brand-name">Lyra</div>
              <div className="brand-sub">AI Pulse Survey — Created by: Anand Narendran</div>
            </div>
          </div>
          <div className="nav-trust">
            <div className="shield-pill">
              <svg className="shield-anim" width="22" height="22" viewBox="0 0 28 28" fill="none">
                <path d="M14 3L24 7.5L24 15.5C24 20.5 19.5 24.5 14 26.5C8.5 24.5 4 20.5 4 15.5L4 7.5Z"
                  fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4"/>
                <path d="M10 14L13 17L18 12" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div>
                <div className="shield-pill-text">Fully anonymous</div>
                <div className="shield-pill-sub">Your identity is never recorded</div>
              </div>
            </div>
            <div className="nav-pill">🔐 Encrypted</div>
            <div className="nav-pill">👥 Min. 5 per group</div>
            <div className="nav-pill">🗑 Data deleted after 45 days</div>
          </div>
        </div>

        {/* ── PLEDGE BANNER ── */}
        {showPledge && (
          <div className="pledge-wrap">
            <div className="pledge-icon">📋</div>
            <div className="pledge-body">
              <div className="pledge-eyebrow">Our commitment to you — before you answer a single question</div>
              <div className="pledge-title">We are publicly accountable for what happens with your answers.</div>
              <div className="pledge-text">This isn't a survey that disappears. Below is a named, dated commitment. If we don't follow through, you can point to this.</div>
              <div className="pledge-commitments">
                <div className="pledge-item">📅 Full results published by March 14, 2025</div>
                <div className="pledge-item">📢 All-hands presentation of findings</div>
                <div className="pledge-item">✍️ Written response to every theme raised</div>
                <div className="pledge-item">🔄 Follow-up survey in 6 months</div>
              </div>
              <div className="pledge-sig">
                <div className="sig-avatar">SN</div>
                <div>
                  <div className="sig-name">---------</div>
                  <div className="sig-role">Chief People Officer</div>
                </div>
                <div className="sig-right">
                  <div className="sig-date">Signed February 17, 2025</div>
                  <div className="sig-link">Public pledge: lyra.com/ai-pledge →</div>
                </div>
              </div>
            </div>
            <button className="pledge-close" onClick={() => setShowPledge(false)}>×</button>
          </div>
        )}

        {!complete && (
          <>
            <div className="progress-bar-wrap">
              <div className="prog-section">{q.section}</div>
              <div className="prog-track">
                <div className="prog-fill" style={{ width: `${Math.max(4, progress)}%` }} />
              </div>
              <div className="prog-count">Question {current + 1} of {TOTAL}</div>
            </div>

            <div className="main-layout">
              <div className="question-area">
                {sectionChanged && (
                  <div className="section-intro" key={q.section}>
                    <h2>
                      {q.section === "Your AI Experience" && "Your experience with AI at work"}
                      {q.section === "Team & Culture" && "Your team and the culture around AI"}
                      {q.section === "Looking Ahead" && "Looking ahead together"}
                      {q.section === "Your Demands" && "Your demands — not suggestions"}
                    </h2>
                    <p>
                      {q.section === "Your AI Experience" && "Take your time — there are no wrong answers. We want to understand your real experience, and this includes any complaints or feedback."}
                      {q.section === "Team & Culture" && "This section is about how AI feels across your team, not just individually. You can be honest about friction or challenges."}
                      {q.section === "Looking Ahead" && "Help us understand what support would actually be meaningful to you. Your input shapes what comes next."}
                      {q.section === "Your Demands" && "This last question is different. It's yours, and it goes public."}
                    </p>
                  </div>
                )}

                {/* ── DEMAND CARD ── */}
                {q.type === "demand" ? (
                  <div className="demand-card" key={q.id}>
                    <div className="demand-eyebrow">Question {current + 1} · Your voice, made public</div>
                    <div className="demand-stem">{q.stem}</div>
                    <div className="demand-note">{q.note}</div>
                    <textarea
                      className="demand-field"
                      placeholder={q.placeholder}
                      value={answers[q.id] || ""}
                      onChange={e => setAnswer(q.id, e.target.value)}
                    />
                    <div className="demand-meta">
                      <span>🌐</span>
                      Your response (anonymised) goes into a word cloud visible to all staff.
                    </div>
                  </div>
                ) : (
                  /* ── STANDARD CARD ── */
                  <div className="qcard" key={q.id}>
                    <div className="qcard-top">
                      <span className="q-label">Question {current + 1}</span>
                      <div className="qcard-actions">
                        <button
                          className={`flag-btn ${flagged[q.id] ? "flagged" : ""}`}
                          onClick={() => toggleFlag(q.id)}
                        >
                          🚩 {flagged[q.id] ? "Flagged" : "Flag this question"}
                        </button>
                        {!skipped[q.id] && (
                          <button className="skip-btn" onClick={() => skipQuestion(q.id)}>
                            Skip this question ↷
                          </button>
                        )}
                      </div>
                    </div>

                    {flagged[q.id] && (
                      <div className="flag-confirm">
                        🚩 <strong>You've flagged this question.</strong> Your flag is recorded anonymously. If enough people flag the same question, it gets reviewed and explained publicly. You can still answer it if you'd like.
                      </div>
                    )}

                    <div className="q-stem">{q.stem}</div>

                    {skipped[q.id] ? (
                      <div className="skipped-badge">
                        <span>↷</span>
                        <span>You've skipped this question — that's completely fine.</span>
                        <button className="unskip-btn" onClick={() => unskip(q.id)}>Answer it →</button>
                      </div>
                    ) : (
                      <>
                        {q.type === "likert" && (
                          <div className="likert-wrap">
                            <div className="likert-btns">
                              {[1,2,3,4,5].map(v => (
                                <button key={v} className={`lbtn ${answers[q.id] === v ? "selected" : ""}`} onClick={() => setAnswer(q.id, v)}>
                                  <div className="lbtn-face">{v}</div>
                                  <div className="lbtn-label">{q.labels[v-1]}</div>
                                </button>
                              ))}
                            </div>
                            <div className="likert-ends">
                              <span>Not true for me at all</span>
                              <span>Completely true for me</span>
                            </div>
                          </div>
                        )}
                        {q.type === "radio" && (
                          <div className="radio-group">
                            {q.options.map((opt, i) => (
                              <button key={i} className={`ropt ${answers[q.id] === i ? "selected" : ""}`} onClick={() => setAnswer(q.id, i)}>
                                <div className="rdot"><div className="rdot-inner" /></div>
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}
                        {q.type === "open" && (
                          <textarea className="open-field" placeholder={q.placeholder}
                            value={answers[q.id] || ""} onChange={e => setAnswer(q.id, e.target.value)} />
                        )}
                      </>
                    )}

                    {/* ── AGGREGATE REVEAL after answering ── */}
                    {showAgg && (
                      <div className="agg-reveal">
                        <div className="agg-eyebrow"><div className="agg-dot" /> How your colleagues answered</div>
                        <div className="agg-bars">
                          {q.type === "likert" && AGGREGATES[q.id].dist.map((pct, i) => (
                            <AggBar key={i} label={q.labels[i]} pct={pct} delay={i * 80} />
                          ))}
                          {q.type === "radio" && AGGREGATES[q.id].dist.map((pct, i) => (
                            <AggBar key={i} label={q.options[i].length > 28 ? q.options[i].substring(0, 28) + "…" : q.options[i]} pct={pct} delay={i * 80} />
                          ))}
                        </div>
                        <div className="agg-note">Based on 247 responses so far. You're seeing what others see.</div>
                      </div>
                    )}
                  </div>
                )}

                <div className="nav-row">
                  <button className="btn-back" onClick={back} disabled={current === 0}>← Previous</button>
                  <button className="btn-next" onClick={next}>
                    {current < TOTAL - 1 ? "Save & Continue →" : "Submit Survey →"}
                  </button>
                </div>
              </div>

              {/* ── SIDEBAR ── */}
              <div className="sidebar">

                <div className="side-panel">
                  <div className="side-panel-head"><span className="sph-icon">🔍</span><span className="sph-label">How your data moves</span></div>
                  <div className="side-panel-body">
                    <div className="flow-step"><span className="fi">✏️</span> You answer a question</div>
                    <div className="flow-arrow">↓</div>
                    <div className="flow-step"><span className="fi">✂️</span> Name &amp; identity stripped</div>
                    <div className="flow-arrow">↓</div>
                    <div className="flow-step"><span className="fi">🔐</span> Encrypted &amp; transmitted</div>
                    <div className="flow-arrow">↓</div>
                    <div className="flow-step"><span className="fi">👥</span> Pooled with others (min. 5)</div>
                    <div className="flow-arrow">↓</div>
                    <div className="flow-step final"><span className="fi">📊</span> Leadership sees trends only</div>
                    <p style={{ fontSize:"11px", color:"var(--ink-muted)", marginTop:"14px", fontStyle:"italic", lineHeight:"1.6" }}>
                      Your individual response can never be isolated, tracked, or identified.
                    </p>
                  </div>
                </div>

                <div className="side-panel">
                  <div className="side-panel-head"><span className="sph-icon">📋</span><span className="sph-label">What do we collect?</span></div>
                  <div className="side-panel-body">
                    <div className="collect-row"><span className="ci">✅</span> Your answers (no name attached)</div>
                    <div className="collect-row"><span className="ci">✅</span> Your department (for group trends)</div>
                    <div className="collect-row blocked"><span className="ci">🚫</span> Your name or email</div>
                    <div className="collect-row blocked"><span className="ci">🚫</span> Your device or IP address</div>
                    <div className="collect-row blocked"><span className="ci">🚫</span> Time spent per question</div>
                  </div>
                </div>

                <div className="side-panel">
                  <div className="side-panel-head"><span className="sph-icon">👁</span><span className="sph-label">Who sees results</span></div>
                  <div className="side-panel-body">
                    <div className="who-row yes"><span className="wi">✓</span> People &amp; Culture team</div>
                    <div className="who-row yes"><span className="wi">✓</span> Department heads (aggregated)</div>
                    <div className="who-row no"><span className="wi">✗</span> Your direct manager</div>
                    <div className="who-row no"><span className="wi">✗</span> Anyone outside the organisation</div>
                  </div>
                </div>

                {/* ── HOLD US TO IT ── */}
                <div className="side-panel">
                  <div className="side-panel-head"><span className="sph-icon">📬</span><span className="sph-label">Hold us to it</span></div>
                  <div className="side-panel-body">
                    <div className="sub-check-row" onClick={() => setWantsSub(v => !v)}>
                      <div className={`sub-checkbox ${wantsSub ? "checked" : ""}`} />
                      <div className="sub-label">Email me the results report when it's published</div>
                    </div>
                    {wantsSub && (
                      <input className="sub-email" type="email" placeholder="your@email.com"
                        value={subEmail} onChange={e => setSubEmail(e.target.value)} />
                    )}
                    <div className="sub-note">Your email is stored separately from your answers and deleted after the report is sent. It creates a real obligation — we know who's waiting.</div>
                  </div>
                </div>

                {/* ── PAST ROUND ── */}
                <div className="side-panel">
                  <div className="side-panel-head"><span className="sph-icon">📈</span><span className="sph-label">Last time, you told us</span></div>
                  <div className="side-panel-body">
                    <div className="past-section-label">What the team said (Jun 2024)</div>
                    {PAST_ROUND.topFindings.map((f, i) => (
                      <div key={i} className="past-finding">
                        <div className="past-pct">{f.pct}%</div>
                        <div>{f.text}</div>
                      </div>
                    ))}
                    <div className="panel-divider" />
                    <div className="past-section-label">What we did about it</div>
                    {PAST_ROUND.actions.map((a, i) => (
                      <div key={i} className={`past-action ${a.done ? "done" : "pending"}`}>
                        <span>{a.done ? "✅" : "⏳"}</span>
                        <span>{a.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="side-panel">
                  <div className="side-panel-head"><span className="sph-icon">⬤</span><span className="sph-label">Live participation</span></div>
                  <div className="side-panel-body">
                    <div className="live-count-num">247</div>
                    <div className="live-count-sub">
                      <span className="live-dot" />
                      of your colleagues have responded so far — you're not alone.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </>
        )}

        {complete && (
          <div className="complete-wrap">
            <div className="complete-icon">🌿</div>
            <h2>Thank you — genuinely.</h2>
            <p>Your responses have been received anonymously. Within the next four weeks we will analyse and respond to your feedback.</p>
            {answers[10] && (
              <div className="complete-demand-preview">
                <div className="complete-demand-label">Your demand, now in the collective</div>
                "{answers[10]}"
              </div>
            )}
            <div className="complete-actions">
              <button className="complete-btn" onClick={() => { setCurrent(0); setAnswers({}); setSkipped({}); setFlagged({}); setComplete(false); setShowPledge(true); }}>
                Start over
              </button>
              <button className="complete-btn-sec">View the public pledge →</button>
            </div>
          </div>
        )}

      </div>
    </>
  );
}
