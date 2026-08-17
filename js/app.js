const { useState, useEffect, useMemo, useRef } = React;


const COURSES = [
  { code: "CS 201", title: "Data Structures & Algorithms", instructor: "Dr.Chum Vathanak", credits: 4, dept: "Computer Science", schedule: "Mon/Wed 10:00–11:20" },
  { code: "CS 340", title: "Database Systems", instructor: "Prof. Hem EamSocheat", credits: 3, dept: "Computer Science", schedule: "Tue/Thu 13:00–14:20" },
  { code: "MATH 210", title: "Linear Algebra", instructor: "Dr. Pan Sovanrotht", credits: 3, dept: "Mathematics", schedule: "Mon/Wed/Fri 09:00–09:50" },
  { code: "PHY 150", title: "Classical Mechanics", instructor: "Dr. Bros MOl", credits: 4, dept: "Physics", schedule: "Tue/Thu 09:00–10:20" },
  { code: "ENG 110", title: "Academic Writing", instructor: "Prof.Thol Sokleap", credits: 2, dept: "English", schedule: "Wed 15:00–17:00" },
  { code: "BIO 220", title: "Cellular Biology", instructor: "Dr.Devith ", credits: 4, dept: "Biology", schedule: "Mon/Wed 13:00–14:20" }
];

const QUIZZES = [
  {
    id: "q1", title: "Arrays, Stacks & Queues", course: "CS 201", duration: 90,
    questions: [
      { q: "What is the time complexity of accessing an element in an array by index?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], correct: 0 },
      { q: "A stack follows which access pattern?", options: ["FIFO", "LIFO", "Random access", "Priority order"], correct: 1 },
      { q: "Which operation removes an element from the front of a queue?", options: ["push", "pop", "enqueue", "dequeue"], correct: 3 },
      { q: "What happens when you push onto a full, fixed-size stack?", options: ["Silent resize", "Stack underflow", "Stack overflow", "Nothing"], correct: 2 },
      { q: "Which structure is best suited for undo functionality in an editor?", options: ["Queue", "Stack", "Array", "Hash map"], correct: 1 }
    ]
  },
  {
    id: "q2", title: "SQL Joins & Normalization", course: "CS 340", duration: 120,
    questions: [
      { q: "Which join returns only matching rows from both tables?", options: ["LEFT JOIN", "INNER JOIN", "FULL OUTER JOIN", "CROSS JOIN"], correct: 1 },
      { q: "What does 1NF primarily require?", options: ["No repeating groups / atomic values", "No foreign keys", "No primary key", "Denormalized tables"], correct: 0 },
      { q: "A LEFT JOIN keeps all rows from which table?", options: ["The right table", "Neither table", "The left table", "Both, always"], correct: 2 },
      { q: "Which clause filters rows *after* aggregation?", options: ["WHERE", "GROUP BY", "HAVING", "ORDER BY"], correct: 2 },
      { q: "What is a primary purpose of normalization?", options: ["Increase redundancy", "Reduce data redundancy", "Slow down writes", "Remove indexes"], correct: 1 }
    ]
  },
  {
    id: "q3", title: "Vectors & Linear Systems", course: "MATH 210", duration: 75,
    questions: [
      { q: "The dot product of two orthogonal vectors is:", options: ["1", "Undefined", "0", "Their magnitude product"], correct: 2 },
      { q: "A matrix has no inverse when its determinant is:", options: ["Positive", "Negative", "1", "0"], correct: 3 },
      { q: "Eigenvectors of a matrix are vectors that, under transformation:", options: ["Rotate 90°", "Only change in scale", "Become zero", "Are always orthogonal"], correct: 1 },
      { q: "Two vectors are linearly independent if:", options: ["One is a scalar multiple of the other", "Neither is a scalar multiple of the other", "They are equal", "They are both zero"], correct: 1 }
    ]
  }
];

const DATE_FMT = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

function letterGrade(pct) {
  if (pct >= 90) return { letter: "A", cls: "a" };
  if (pct >= 80) return { letter: "B", cls: "b" };
  if (pct >= 70) return { letter: "C", cls: "c" };
  return { letter: "D", cls: "c" };
}

   //HEADER
function Masthead() {
  return (
    <header className="masthead py-3">
      <div className="container d-flex align-items-center justify-content-between flex-wrap gap-2">
        <div className="d-flex align-items-center gap-3">
          <div className="brand-mark">M</div>
          <div>
            <div className="eyebrow">Meridian University</div>
            <div className="display" style={{ fontSize: "1.25rem", fontWeight: 600 }}>Student Portal &amp; Assessment Ledger</div>
          </div>
        </div>
        <div className="id-chip">ID 08841&nbsp;&nbsp;·&nbsp;&nbsp;TERM FALL 2026</div>
      </div>
    </header>
  );
}

   //COURSES TAB — search / filter, no timers involved

function CoursesTab() {
  const [term, setTerm] = useState("");
  const [dept, setDept] = useState("");

  const depts = useMemo(() => [...new Set(COURSES.map(c => c.dept))].sort(), []);

  const filtered = useMemo(() => {
    const t = term.trim().toLowerCase();
    return COURSES.filter(c => {
      const matchesTerm = !t || c.title.toLowerCase().includes(t) || c.code.toLowerCase().includes(t) || c.instructor.toLowerCase().includes(t);
      const matchesDept = !dept || c.dept === dept;
      return matchesTerm && matchesDept;
    });
  }, [term, dept]);

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 align-items-end justify-content-between mb-3">
        <div>
          <div className="display" style={{ fontSize: "1.15rem", fontWeight: 600 }}>Course Listing</div>
          <div className="course-meta">Search the current term catalog by title, code, or instructor.</div>
        </div>
        <div className="d-flex gap-2 flex-wrap">
          <input
            type="text"
            className="form-control"
            style={{ borderRadius: 0, width: 220 }}
            placeholder="Search courses…"
            value={term}
            onChange={e => setTerm(e.target.value)}
          />
          <select className="form-select" style={{ borderRadius: 0, width: 170 }} value={dept} onChange={e => setDept(e.target.value)}>
            <option value="">All departments</option>
            {depts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div className="row g-3">
        {filtered.map(c => (
          <div className="col-12 col-md-6 col-lg-4" key={c.code}>
            <div className="course-card">
              <div className="d-flex justify-content-between align-items-start">
                <span className="course-code">{c.code}</span>
                <span className="dept-pill">{c.dept}</span>
              </div>
              <div className="course-title">{c.title}</div>
              <div className="course-meta">{c.instructor}</div>
              <div className="course-meta mono mt-2">{c.schedule} · {c.credits} cr</div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">No courses match that search. Try a different term or department.</div>
      )}
    </div>
  );
}


   //STAMP RING — pure presentational countdown ring
function StampRing({ remaining, duration, freshTimer }) {
  const pct = Math.max(0, Math.round((remaining / duration) * 100));
  const mm = Math.floor(remaining / 60);
  const ss = remaining % 60;
  const lowTime = remaining <= Math.min(20, Math.ceil(duration * 0.2)) && remaining > 0;

  return (
    <div className={`stamp-ring ${lowTime ? "warn" : ""} ${freshTimer ? "stamped" : ""}`} style={{ "--pct": pct }}>
      <div className="t">{mm}:{String(ss).padStart(2, "0")}</div>
      <div className="l">Left</div>
    </div>
  );
}

   //QUIZ ACTIVE — 
   
function QuizActive({ quiz, onComplete, onExit }) {
  const [status, setStatus] = useState("active");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(() => Array(quiz.questions.length).fill(null));
  const [remaining, setRemaining] = useState(quiz.duration);
  const [expired, setExpired] = useState(false);
  const reportedRef = useRef(false); // guards against double-reporting a result

  // --- Timer effect: starts once per attempt, cleans itself up ---
  // Depends only on `status`, not on `remaining`, so it does NOT tear down
  // and recreate the interval on every tick (that's the "improper re-render"
  // trap). The tick itself uses a functional update so it never reads a
  // stale `remaining` value from a stale closure.
  useEffect(() => {
    if (status !== "active") return;
    const id = setInterval(() => {
      setRemaining(r => Math.max(0, r - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [status]);

  // --- Separate effect: watches the clock, decides when time is up ---
  useEffect(() => {
    if (status === "active" && remaining <= 0) {
      setExpired(true);
      setStatus("submitted");
    }
  }, [remaining, status]);

  // --- Reports the finished attempt to the parent exactly once ---
  useEffect(() => {
    if (status === "submitted" && !reportedRef.current) {
      reportedRef.current = true;
      const correct = quiz.questions.reduce((s, q, i) => s + (answers[i] === q.correct ? 1 : 0), 0);
      onComplete({ quiz, correct, total: quiz.questions.length, expired });
    }
  }, [status]);

  function selectAnswer(qIndex, optIndex) {
    if (status !== "active") return;
    setAnswers(prev => {
      const next = [...prev];
      next[qIndex] = optIndex;
      return next;
    });
  }

  function goTo(i) {
    setCurrentIndex(Math.max(0, Math.min(quiz.questions.length - 1, i)));
  }

  function submitNow() {
    if (status !== "active") return;
    setStatus("submitted");
  }

  if (status === "submitted") {
    return <QuizResults quiz={quiz} answers={answers} expired={expired} onExit={onExit} />;
  }

  const question = quiz.questions[currentIndex];
  const answeredCount = answers.filter(a => a !== null).length;
  const lowTime = remaining <= Math.min(20, Math.ceil(quiz.duration * 0.2)) && remaining > 0;

  return (
    <div>
      <div className="d-flex flex-wrap gap-3 align-items-center justify-content-between mb-3">
        <div>
          <div className="quiz-meta-mono mb-1">{quiz.course} — IN PROGRESS</div>
          <div className="display" style={{ fontSize: "1.1rem", fontWeight: 600 }}>{quiz.title}</div>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div className="text-end">
            <div className="course-meta">Answered</div>
            <div className="mono" style={{ fontWeight: 600 }}>{answeredCount} / {quiz.questions.length}</div>
          </div>
          <StampRing remaining={remaining} duration={quiz.duration} freshTimer={currentIndex === 0 && answeredCount === 0} />
        </div>
      </div>

      {lowTime && (
        <div className="alert alert-timelimit p-2 px-3 mb-3">
          ⏱ Less than 20% of your time remains — review and submit soon.
        </div>
      )}

      <div className="d-flex flex-wrap gap-2 mb-3">
        {quiz.questions.map((_, i) => {
          const cls = i === currentIndex ? "current" : answers[i] !== null ? "answered" : "";
          return <button key={i} className={`q-dot ${cls}`} onClick={() => goTo(i)}>{i + 1}</button>;
        })}
      </div>

      <div className="mb-3">
        <div className="mono mb-2" style={{ fontSize: ".75rem", color: "#5B6580" }}>
          QUESTION {currentIndex + 1} OF {quiz.questions.length}
        </div>
        <div style={{ fontSize: "1.02rem", fontWeight: 500, marginBottom: "1rem" }}>{question.q}</div>
        <div>
          {question.options.map((opt, i) => (
            <button
              key={i}
              className={`q-option ${answers[currentIndex] === i ? "selected" : ""}`}
              onClick={() => selectAnswer(currentIndex, i)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="d-flex justify-content-between flex-wrap gap-2">
        <div className="d-flex gap-2">
          <button className="btn btn-outline-ink" disabled={currentIndex === 0} onClick={() => goTo(currentIndex - 1)}>← Previous</button>
          <button className="btn btn-outline-ink" disabled={currentIndex === quiz.questions.length - 1} onClick={() => goTo(currentIndex + 1)}>Next →</button>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-ink" onClick={onExit}>Exit without saving</button>
          <button className="btn btn-stamp" onClick={submitNow}>Submit Quiz</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   QUIZ RESULTS — pure, derived from final answers, no timers
============================================================ */
function QuizResults({ quiz, answers, expired, onExit }) {
  const correct = quiz.questions.reduce((s, q, i) => s + (answers[i] === q.correct ? 1 : 0), 0);
  const total = quiz.questions.length;
  const pct = Math.round((correct / total) * 100);
  const g = letterGrade(pct);

  return (
    <div>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <div>
          <div className="quiz-meta-mono mb-1">{quiz.course} — {expired ? "TIME EXPIRED" : "SUBMITTED"}</div>
          <div className="display" style={{ fontSize: "1.15rem", fontWeight: 600 }}>{quiz.title} — Results</div>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div className="text-end">
            <div className="stat-num" style={{ fontSize: "1.6rem" }}>{pct}%</div>
            <div className="stat-label">{correct} / {total} correct</div>
          </div>
          <span className={`grade-badge ${g.cls}`} style={{ fontSize: ".95rem", padding: ".3rem .7rem" }}>{g.letter}</span>
        </div>
      </div>

      {expired && (
        <div className="alert alert-timelimit p-2 px-3 mb-3">
          ⏱ Time ran out before you submitted — unanswered questions were marked incorrect.
        </div>
      )}

      {quiz.questions.map((q, i) => {
        const chosen = answers[i];
        return (
          <div key={i} className="mb-3 pb-3" style={{ borderBottom: "1px solid var(--paper-line)" }}>
            <div className="mono mb-1" style={{ fontSize: ".75rem", color: "#5B6580" }}>QUESTION {i + 1}</div>
            <div style={{ fontWeight: 500, marginBottom: ".6rem" }}>{q.q}</div>
            {q.options.map((opt, oi) => {
              let cls = "";
              if (oi === q.correct) cls = "correct";
              else if (oi === chosen && chosen !== q.correct) cls = "incorrect";
              return <div key={oi} className={`q-option ${cls}`} style={{ pointerEvents: "none" }}>{opt}</div>;
            })}
            {chosen === null && <div className="mono mt-1" style={{ fontSize: ".75rem", color: "var(--stamp)" }}>No answer selected</div>}
          </div>
        );
      })}

      <button className="btn btn-outline-ink" onClick={onExit}>← Back to quiz list</button>
    </div>
  );
}

/* ============================================================
   QUIZZES TAB — browse list, or the active attempt
============================================================ */
function QuizzesTab({ onAttemptComplete }) {
  const [activeQuizId, setActiveQuizId] = useState(null);
  // key forces a fresh QuizActive instance (and thus a fresh effect/interval)
  // every time a new attempt starts, even re-attempts of the same quiz
  const [attemptKey, setAttemptKey] = useState(0);

  const activeQuiz = QUIZZES.find(q => q.id === activeQuizId) || null;

  function start(id) {
    setActiveQuizId(id);
    setAttemptKey(k => k + 1);
  }

  function exit() {
    setActiveQuizId(null);
  }

  function complete(result) {
    onAttemptComplete(result);
  }

  if (activeQuiz) {
    return <QuizActive key={attemptKey} quiz={activeQuiz} onComplete={complete} onExit={exit} />;
  }

  return (
    <div>
      <div className="display mb-1" style={{ fontSize: "1.15rem", fontWeight: 600 }}>Timed Quizzes</div>
      <div className="course-meta mb-3">Each attempt is timed. The clock starts the moment you begin and cannot be paused.</div>
      {QUIZZES.map(qz => {
        const mins = Math.floor(qz.duration / 60), secs = qz.duration % 60;
        const timeLabel = mins > 0 ? `${mins}:${String(secs).padStart(2, "0")} min` : `${secs}s`;
        return (
          <div className="quiz-row" key={qz.id}>
            <div>
              <div className="course-title" style={{ fontSize: ".98rem" }}>{qz.title}</div>
              <div className="quiz-meta-mono">{qz.course} · {qz.questions.length} questions · {timeLabel}</div>
            </div>
            <button className="btn btn-stamp" onClick={() => start(qz.id)}>Begin Quiz</button>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================
   PERFORMANCE TAB — derived entirely from lifted `attempts` state
============================================================ */
function PerformanceTab({ attempts }) {
  const n = attempts.length;
  const avg = n ? Math.round(attempts.reduce((s, a) => s + a.pct, 0) / n) : null;
  const best = n ? Math.max(...attempts.map(a => a.pct)) : null;
  const timeouts = attempts.filter(a => a.expired).length;

  return (
    <div>
      <div className="display mb-3" style={{ fontSize: "1.15rem", fontWeight: 600 }}>Performance Report</div>

      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div className="stat-num">{n}</div>
            <div className="stat-label">Attempts</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div className="stat-num">{avg !== null ? avg + "%" : "—"}</div>
            <div className="stat-label">Average Score</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div className="stat-num">{best !== null ? best + "%" : "—"}</div>
            <div className="stat-label">Best Score</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="stat-card">
            <div className="stat-num">{timeouts}</div>
            <div className="stat-label">Time Expired</div>
          </div>
        </div>
      </div>

      {n === 0 ? (
        <div className="empty-state">No attempts logged yet. Complete a quiz on the Quizzes tab to see your report here.</div>
      ) : (
        <table className="gradebook">
          <thead>
            <tr>
              <th>Quiz</th><th>Course</th><th>Score</th><th>Percent</th><th>Grade</th><th>Result</th><th>Logged</th>
            </tr>
          </thead>
          <tbody>
            {[...attempts].reverse().map((a, i) => {
              const g = letterGrade(a.pct);
              return (
                <tr key={i}>
                  <td>{a.quizTitle}</td>
                  <td className="mono">{a.course}</td>
                  <td className="mono">{a.correctCount}/{a.totalCount}</td>
                  <td className="mono">{a.pct}%</td>
                  <td><span className={`grade-badge ${g.cls}`}>{g.letter}</span></td>
                  <td>{a.expired ? <span style={{ color: "var(--stamp)" }}>Time expired</span> : "Submitted"}</td>
                  <td className="mono" style={{ fontSize: ".75rem", color: "#5B6580" }}>{DATE_FMT.format(a.when)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* ============================================================
   TABS — Bootstrap-styled nav, plain React state (no bootstrap JS needed for this part)
============================================================ */
function Tabs({ active, onChange }) {
  const items = [
    { id: "courses", label: "Courses", num: "01" },
    { id: "quizzes", label: "Quizzes", num: "02" },
    { id: "performance", label: "Performance", num: "03" }
  ];
  return (
    <ul className="nav ledger-tabs mb-0">
      {items.map(it => (
        <li className="nav-item" key={it.id}>
          <button
            className={`nav-link ${active === it.id ? "active" : ""}`}
            onClick={() => onChange(it.id)}
          >
            <span className="num">{it.num}</span>{it.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

/* ============================================================
   APP ROOT
============================================================ */
function App() {
  const [activeTab, setActiveTab] = useState("courses");
  const [attempts, setAttempts] = useState([]);

  function recordAttempt({ quiz, correct, total, expired }) {
    const pct = Math.round((correct / total) * 100);
    setAttempts(prev => [...prev, {
      quizTitle: quiz.title,
      course: quiz.course,
      correctCount: correct,
      totalCount: total,
      pct,
      expired,
      when: new Date()
    }]);
  }

  return (
    <React.Fragment>
      <Masthead />
      <main className="container py-4">
        <Tabs active={activeTab} onChange={setActiveTab} />
        <div className="panel">
          {activeTab === "courses" && <CoursesTab />}
          {activeTab === "quizzes" && <QuizzesTab onAttemptComplete={recordAttempt} />}
          {activeTab === "performance" && <PerformanceTab attempts={attempts} />}
        </div>
      </main>
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
