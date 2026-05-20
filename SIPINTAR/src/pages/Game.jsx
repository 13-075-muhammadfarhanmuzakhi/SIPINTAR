import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Gamepad2,
  Trophy,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Star,
  Zap,
} from "lucide-react";
import { AppContext } from "../context/AppContext"; // FIXED PATH!

const Game = () => {
  const navigate = useNavigate();
  const { dataSipintar } = useContext(AppContext);

  // State Engine Game Math Blitz
  const [gameState, setGameState] = useState("idle"); // idle, playing, gameover
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [question, setQuestion] = useState({
    a: 0,
    b: 0,
    answer: 0,
    options: [],
  });
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  // Generate Soal Acak
  const generateQuestion = () => {
    const a = Math.floor(Math.random() * 12) + 1;
    const b = Math.floor(Math.random() * 12) + 1;
    const answer = a * b;

    // Buat Pilihan Ganda Palsu
    const opt1 = answer + Math.floor(Math.random() * 5) + 1;
    const opt2 = answer - Math.floor(Math.random() * 5) - 1;
    const opt3 = a + b;
    const options = [answer, opt1, opt2, opt3].sort(() => Math.random() - 0.5);

    setQuestion({ a, b, answer, options });
    setSelectedAnswer(null);
    setIsCorrect(null);
    setTimeLeft(15);
  };

  // Timer Controller
  useEffect(() => {
    if (gameState !== "playing") return;
    if (timeLeft === 0) {
      setGameState("gameover");
      return;
    }
    const interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timeLeft, gameState]);

  const startGame = () => {
    setScore(0);
    setStreak(0);
    setGameState("playing");
    generateQuestion();
  };

  const handleAnswer = (option) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(option);

    if (option === question.answer) {
      setIsCorrect(true);
      setScore((prev) => prev + 10 + streak * 2);
      setStreak((prev) => prev + 1);
      setTimeout(() => generateQuestion(), 800);
    } else {
      setIsCorrect(false);
      setStreak(0);
      setTimeout(() => setGameState("gameover"), 1000);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "#fff",
        padding: "40px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px",
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(255,255,255,0.1)",
            border: "none",
            padding: "10px 20px",
            borderRadius: "12px",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          <ArrowLeft size={18} /> Kembali ke Dashboard
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Gamepad2 color="#818cf8" />
          <h3 style={{ margin: 0, letterSpacing: "1px" }}>
            SIPINTAR GAMING ARENA
          </h3>
        </div>
      </div>

      <div style={{ maxWidth: "650px", margin: "0 auto" }}>
        <AnimatePresence mode="wait">
          {/* SCREEN 1: IDLE / START MENU */}
          {gameState === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card"
              style={{
                padding: "40px",
                textAlign: "center",
                background: "rgba(30, 41, 59, 0.7)",
                borderRadius: "24px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  background: "linear-gradient(135deg, #4f46e5, #9333ea)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px auto",
                }}
              >
                <Zap size={36} color="#fff" />
              </div>
              <h1
                style={{
                  fontSize: "32px",
                  fontWeight: "800",
                  marginBottom: "10px",
                }}
              >
                Math Blitz Challenge
              </h1>
              <p style={{ color: "#94a3b8", marginBottom: "30px" }}>
                Asah logika berhitung cepatmu untuk melatih fokus kognitif.
                Jawab sebelum waktu habis!
              </p>
              <button
                onClick={startGame}
                style={{
                  padding: "16px 40px",
                  background: "#4f46e5",
                  color: "#fff",
                  border: "none",
                  borderRadius: "14px",
                  fontWeight: "800",
                  fontSize: "18px",
                  cursor: "pointer",
                  boxShadow: "0 8px 20px rgba(79, 70, 229, 0.4)",
                }}
              >
                Mulai Arena Game
              </button>
            </motion.div>
          )}

          {/* SCREEN 2: GAMEPLAY ACTIVE */}
          {gameState === "playing" && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              style={{
                background: "rgba(30, 41, 59, 0.5)",
                padding: "30px",
                borderRadius: "24px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              {/* Info Bar */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "30px",
                }}
              >
                <div>
                  <small style={{ color: "#94a3b8", display: "block" }}>
                    SKOR SEKARANG
                  </small>
                  <span
                    style={{
                      fontSize: "24px",
                      fontWeight: "800",
                      color: "#38bdf8",
                    }}
                  >
                    {score} XP
                  </span>
                </div>
                <div
                  style={{
                    textAlign: "center",
                    background: timeLeft < 5 ? "#ef4444" : "#1e293b",
                    padding: "8px 20px",
                    borderRadius: "12px",
                    transition: "all 0.3s",
                  }}
                >
                  <small style={{ color: "#cbd5e1", display: "block" }}>
                    SISA WAKTU
                  </small>
                  <span style={{ fontSize: "20px", fontWeight: "800" }}>
                    {timeLeft}s
                  </span>
                </div>
                <div style={{ textAlign: "right" }}>
                  <small style={{ color: "#94a3b8", display: "block" }}>
                    STREAK COMBO
                  </small>
                  <span
                    style={{
                      fontSize: "24px",
                      fontWeight: "800",
                      color: "#f59e0b",
                    }}
                  >
                    🔥 x{streak}
                  </span>
                </div>
              </div>

              {/* Progress Bar Waktu */}
              <div
                style={{
                  width: "100%",
                  height: "6px",
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "10px",
                  marginBottom: "40px",
                  overflow: "hidden",
                }}
              >
                <motion.div
                  animate={{ width: `${(timeLeft / 15) * 100}%` }}
                  transition={{ duration: 1, ease: "linear" }}
                  style={{
                    height: "100%",
                    background: timeLeft < 5 ? "#ef4444" : "#4f46e5",
                  }}
                />
              </div>

              {/* Display Soal */}
              <div style={{ textAlign: "center", marginBottom: "40px" }}>
                <h2
                  style={{
                    fontSize: "54px",
                    fontWeight: "800",
                    margin: 0,
                    letterSpacing: "2px",
                  }}
                >
                  {question.a} <span style={{ color: "#a855f7" }}>×</span>{" "}
                  {question.b}
                </h2>
                <p style={{ color: "#94a3b8", marginTop: "10px" }}>
                  Berapakah hasil perkalian di atas?
                </p>
              </div>

              {/* Pilihan Ganda */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                }}
              >
                {question.options.map((option, idx) => {
                  let btnBg = "rgba(255,255,255,0.05)";
                  let border = "1px solid rgba(255,255,255,0.1)";

                  if (selectedAnswer === option) {
                    if (isCorrect) {
                      btnBg = "#10b981";
                      border = "1px solid #10b981";
                    } else {
                      btnBg = "#ef4444";
                      border = "1px solid #ef4444";
                    }
                  }

                  return (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: selectedAnswer === null ? 1.03 : 1 }}
                      whileTap={{ scale: selectedAnswer === null ? 0.97 : 1 }}
                      onClick={() => handleAnswer(option)}
                      style={{
                        padding: "20px",
                        background: btnBg,
                        border: border,
                        borderRadius: "16px",
                        color: "#fff",
                        fontSize: "20px",
                        fontWeight: "700",
                        cursor: selectedAnswer === null ? "pointer" : "default",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                      }}
                    >
                      {option}
                      {selectedAnswer === option && isCorrect && (
                        <CheckCircle2 size={20} />
                      )}
                      {selectedAnswer === option && isCorrect === false && (
                        <XCircle size={20} />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* SCREEN 3: GAMEOVER SCOREBOARD */}
          {gameState === "gameover" && (
            <motion.div
              key="gameover"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              style={{
                textAlign: "center",
                background: "rgba(30, 41, 59, 0.8)",
                padding: "40px",
                borderRadius: "24px",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <Trophy
                size={60}
                color="#f59e0b"
                style={{ marginBottom: "20px" }}
              />
              <h1
                style={{
                  fontSize: "36px",
                  fontWeight: "800",
                  color: "#ef4444",
                  margin: 0,
                }}
              >
                Game Over!
              </h1>
              <p style={{ color: "#94a3b8", marginTop: "5px" }}>
                Kamu menjawab salah atau kehabisan batas waktu.
              </p>

              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  padding: "20px",
                  borderRadius: "16px",
                  margin: "30px 0",
                  display: "flex",
                  justifyContent: "around",
                }}
              >
                <div>
                  <h4 style={{ margin: 0, color: "#94a3b8" }}>
                    TOTAL PEROLEHAN
                  </h4>
                  <h2
                    style={{
                      margin: "5px 0 0 0",
                      fontSize: "32px",
                      color: "#10b981",
                      fontWeight: "800",
                    }}
                  >
                    +{score} XP
                  </h2>
                </div>
              </div>

              <button
                onClick={startGame}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "14px 30px",
                  background: "#4f46e5",
                  color: "#fff",
                  border: "none",
                  borderRadius: "12px",
                  fontWeight: "700",
                  margin: "0 auto",
                  cursor: "pointer",
                }}
              >
                <RefreshCw size={18} /> Main Lagi
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Game;
