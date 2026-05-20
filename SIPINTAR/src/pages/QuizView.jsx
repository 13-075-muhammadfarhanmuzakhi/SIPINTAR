import React, { useState } from "react";
import axios from "axios";

const QuizView = ({
  userRole,
  quizzes,
  setQuizzes,
  classes,
  currentStudentName,
}) => {
  const [targetClassId, setTargetClassId] = useState("");
  const [quizTitle, setQuizTitle] = useState("");
  const [questions, setQuestions] = useState([
    {
      type: "PG",
      text: "",
      optA: "",
      optB: "",
      optC: "",
      optD: "",
      correct: "A",
    },
  ]);

  const [activeQuiz, setActiveQuiz] = useState(null);
  const [answers, setAnswers] = useState({});

  const handleAddQuestionRow = () => {
    setQuestions([
      ...questions,
      {
        type: "PG",
        text: "",
        optA: "",
        optB: "",
        optC: "",
        optD: "",
        correct: "A",
      },
    ]);
  };

  const handleUpdateQuestionRow = (index, key, value) => {
    const list = [...questions];
    list[index][key] = value;
    setQuestions(list);
  };

  const handlePublishQuiz = async (e) => {
    e.preventDefault();
    if (!targetClassId || !quizTitle)
      return alert("Pilih target kelas dan tentukan judul kuis dlu!");

    try {
      // Kirim seluruh skema soal ujian lengkap berelasi kelas khusus ke MySQL via Laravel
      const response = await axios.post(
        "http://127.0.0.1:8000/api/quizzes/create",
        {
          class_id: targetClassId,
          title: quizTitle,
          questions: questions,
        },
      );

      setQuizzes([...quizzes, response.data.quiz]);
      setQuizTitle("");
      setQuestions([
        {
          type: "PG",
          text: "",
          optA: "",
          optB: "",
          optC: "",
          optD: "",
          correct: "A",
        },
      ]);
      alert("Kuis Berhasil Terbit ke MySQL Database!");
    } catch (error) {
      console.error(error);
      alert("Gagal mendistribusikan kuis baru.");
    }
  };

  const handleSubmitStudentAnswers = async (quiz) => {
    try {
      // Mengirimkan lembar jawab mentah mahasiswa untuk diperiksa otomatis di backend
      const response = await axios.post(
        "http://127.0.0.1:8000/api/quizzes/submit",
        {
          quiz_id: quiz.id,
          student_name: currentStudentName,
          answers: answers,
        },
      );

      // Sinkronisasi ulang gradebook kuis di UI
      setQuizzes(
        quizzes.map((q) => (q.id === quiz.id ? response.data.quiz : q)),
      );
      alert(`Ujian Terkirim! Nilai Anda: ${response.data.score} Poin`);
      setActiveQuiz(null);
      setAnswers({});
    } catch (error) {
      console.error(error);
      alert("Gagal memproses lembar jawaban.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {userRole === "guru" && (
        <div
          style={{
            background: "#fff",
            padding: "24px",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
          }}
        >
          <h3
            style={{
              margin: "0 0 16px 0",
              fontSize: "15px",
              color: "#ea580c",
              fontWeight: "800",
            }}
          >
            Google Form Quiz Builder
          </h3>

          <form
            onSubmit={handlePublishQuiz}
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: "700",
                    marginBottom: "4px",
                  }}
                >
                  1. Pilih Kelas Target Kuis
                </label>
                <select
                  value={targetClassId}
                  onChange={(e) => setTargetClassId(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #cbd5e1",
                    borderRadius: "8px",
                  }}
                >
                  <option value="">-- Hubungkan Ke Kelas --</option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: "700",
                    marginBottom: "4px",
                  }}
                >
                  2. Judul Ujian
                </label>
                <input
                  type="text"
                  placeholder="Contoh: UTS Sistem Operasi"
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    border: "1px solid #cbd5e1",
                    borderRadius: "8px",
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                marginTop: "10px",
              }}
            >
              {questions.map((q, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "16px",
                    background: "#f8fafc",
                    borderRadius: "10px",
                    border: "1px solid #cbd5e1",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifycontent: "space-between",
                      marginBottom: "8px",
                    }}
                  >
                    <span style={{ fontSize: "12px", fontWeight: "700" }}>
                      Butir Soal Nomor {idx + 1}
                    </span>
                    <select
                      value={q.type}
                      onChange={(e) =>
                        handleUpdateQuestionRow(idx, "type", e.target.value)
                      }
                      style={{ padding: "4px", borderRadius: "4px" }}
                    >
                      <option value="PG">Pilihan Ganda (A-D)</option>
                      <option value="ESSAY">Isian Esai</option>
                    </select>
                  </div>

                  <input
                    type="text"
                    placeholder="Ketik kalimat pertanyaan di sini..."
                    value={q.text}
                    onChange={(e) =>
                      handleUpdateQuestionRow(idx, "text", e.target.value)
                    }
                    style={{
                      width: "100%",
                      padding: "8px",
                      borderRadius: "6px",
                      border: "1px solid #cbd5e1",
                      marginBottom: "10px",
                    }}
                  />

                  {q.type === "PG" && (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                    >
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "8px",
                        }}
                      >
                        <input
                          type="text"
                          placeholder="Opsi A"
                          value={q.optA}
                          onChange={(e) =>
                            handleUpdateQuestionRow(idx, "optA", e.target.value)
                          }
                          style={{ padding: "6px", fontSize: "12px" }}
                        />
                        <input
                          type="text"
                          placeholder="Opsi B"
                          value={q.optB}
                          onChange={(e) =>
                            handleUpdateQuestionRow(idx, "optB", e.target.value)
                          }
                          style={{ padding: "6px", fontSize: "12px" }}
                        />
                        <input
                          type="text"
                          placeholder="Opsi C"
                          value={q.optC}
                          onChange={(e) =>
                            handleUpdateQuestionRow(idx, "optC", e.target.value)
                          }
                          style={{ padding: "6px", fontSize: "12px" }}
                        />
                        <input
                          type="text"
                          placeholder="Opsi D"
                          value={q.optD}
                          onChange={(e) =>
                            handleUpdateQuestionRow(idx, "optD", e.target.value)
                          }
                          style={{ padding: "6px", fontSize: "12px" }}
                        />
                      </div>
                      <div style={{ fontSize: "12px", marginTop: "4px" }}>
                        Kunci Jawaban PG:
                        <select
                          value={q.correct}
                          onChange={(e) =>
                            handleUpdateQuestionRow(
                              idx,
                              "correct",
                              e.target.value,
                            )
                          }
                          style={{ marginLeft: "6px", padding: "2px 8px" }}
                        >
                          <option value="A">A</option>
                          <option value="B">B</option>
                          <option value="C">C</option>
                          <option value="D">D</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                onClick={handleAddQuestionRow}
                style={{
                  padding: "8px 14px",
                  background: "#cbd5e1",
                  color: "#334155",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: "700",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                + Tambah Form Soal
              </button>
              <button
                type="submit"
                style={{
                  padding: "8px 14px",
                  background: "#ea580c",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: "700",
                  cursor: "pointer",
                  fontSize: "12px",
                  flex: 1,
                }}
              >
                Sebarkan Ujian Ke Mahasiswa Kelas
              </button>
            </div>
          </form>
        </div>
      )}

      <div>
        {activeQuiz ? (
          <div
            style={{
              background: "#fff",
              padding: "24px",
              borderRadius: "16px",
              border: "2px solid #0d9488",
            }}
          >
            <h3 style={{ margin: "0 0 16px 0" }}>{activeQuiz.title}</h3>
            {activeQuiz.questionsList?.map((q, idx) => (
              <div
                key={idx}
                style={{
                  marginBottom: "16px",
                  paddingBottom: "12px",
                  borderBottom: "1px dashed #e2e8f0",
                }}
              >
                <p style={{ margin: "0 0 8px 0", fontSize: "13.5px" }}>
                  <strong>Soal {idx + 1}:</strong> {q.text}
                </p>
                {q.type === "PG" ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    {["A", "B", "C", "D"].map((letter) => (
                      <label
                        key={letter}
                        style={{
                          fontSize: "13px",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <input
                          type="radio"
                          name={`q-${idx}`}
                          value={letter}
                          onChange={() =>
                            setAnswers({ ...answers, [idx]: letter })
                          }
                        />{" "}
                        {letter}. {q[`opt${letter}`]}
                      </label>
                    ))}
                  </div>
                ) : (
                  <textarea
                    placeholder="Ketik jawaban esai panjang Anda disini..."
                    onChange={(e) =>
                      setAnswers({ ...answers, [idx]: e.target.value })
                    }
                    style={{
                      width: "100%",
                      padding: "8px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "6px",
                      height: "60px",
                    }}
                  />
                )}
              </div>
            ))}
            <button
              onClick={() => handleSubmitStudentAnswers(activeQuiz)}
              style={{
                width: "100%",
                padding: "12px",
                background: "#0d9488",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Kirim Ujian
            </button>
          </div>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {quizzes.map((q) => (
              <div
                key={q.id}
                style={{
                  background: "#fff",
                  padding: "16px",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <h4 style={{ margin: 0 }}>{q.title}</h4>
                    <small style={{ color: "#64748b" }}>
                      Jumlah Soal: {q.questionsList?.length || 0}
                    </small>
                  </div>
                  {userRole === "mahasiswa" ? (
                    <button
                      onClick={() => setActiveQuiz(q)}
                      style={{
                        padding: "8px 14px",
                        background: "#0d9488",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        fontWeight: "700",
                        cursor: "pointer",
                        fontSize: "12px",
                      }}
                    >
                      Mulai Ujian
                    </button>
                  ) : (
                    <div
                      style={{
                        background: "#fef3c7",
                        padding: "4px 10px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: "700",
                      }}
                    >
                      Skor Masuk: {q.submissions?.length || 0}
                    </div>
                  )}
                </div>

                {userRole === "guru" && q.submissions?.length > 0 && (
                  <div
                    style={{
                      marginTop: "12px",
                      background: "#f8fafc",
                      padding: "10px",
                      borderRadius: "6px",
                    }}
                  >
                    {q.submissions.map((sub, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "12px",
                          padding: "4px 0",
                        }}
                      >
                        <span>👤 {sub.student}</span>
                        <strong style={{ color: "#0d9488" }}>
                          {sub.score} Poin
                        </strong>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizView;
