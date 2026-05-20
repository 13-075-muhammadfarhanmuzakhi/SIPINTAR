import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trophy, Medal } from "lucide-react";

const Leaderboard = () => {
  const navigate = useNavigate();

  const rankData = [
    {
      rank: 1,
      name: "Zacky Ghozi Al Miqdad",
      role: "GRANDMASTER",
      pts: 480,
      avatar: "🦊",
    },
    {
      rank: 2,
      name: "Aliya Ammara Ananta",
      role: "MASTER",
      pts: 420,
      avatar: "🐱",
    },
    { rank: 3, name: "Muhammad Dzaky", role: "EXPERT", pts: 390, avatar: "🐼" },
    {
      rank: 4,
      name: "Farhan Muzakhi (Anda)",
      role: "WARMING UP",
      pts: 120,
      avatar: "🦁",
      isSelf: true,
    },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: "40px" }}>
      {/* Header Navigasi */}
      <div
        style={{
          maxWidth: "750px",
          margin: "0 auto 30px auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#fff",
            border: "1px solid #e2e8f0",
            padding: "10px 20px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "600",
            color: "#1e293b",
          }}
        >
          <ArrowLeft size={18} /> Kembali
        </button>
        <span style={{ fontSize: "14px", fontWeight: "700", color: "#64748b" }}>
          Sesi Musim Genap 2026
        </span>
      </div>

      {/* Main Card */}
      <div
        style={{
          maxWidth: "750px",
          margin: "0 auto",
          background: "#fff",
          padding: "40px",
          borderRadius: "24px",
          border: "1px solid #e2e8f0",
          boxShadow: "0 10px 30px rgba(0,0,0,0.01)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "35px" }}>
          <Trophy size={48} color="#f59e0b" style={{ marginBottom: "12px" }} />
          <h2
            style={{
              margin: 0,
              color: "#0f172a",
              fontWeight: "800",
              fontSize: "28px",
            }}
          >
            Klasemen Kompetensi Global
          </h2>
          <p
            style={{ margin: "6px 0 0 0", color: "#64748b", fontSize: "14px" }}
          >
            Akumulasi otomatis dari poin keberhasilan penyelesaian kuis di
            seluruh ruang kelas.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {rankData.map((user) => (
            <div
              key={user.rank}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "18px 24px",
                background: user.isSelf ? "#eff6ff" : "#fff",
                border: user.isSelf ? "1px solid #bfdbfe" : "1px solid #e2e8f0",
                borderRadius: "16px",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "20px" }}
              >
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: "800",
                    color: "#64748b",
                    width: "25px",
                  }}
                >
                  #{user.rank}
                </span>
                <span style={{ fontSize: "24px" }}>{user.avatar}</span>
                <div>
                  <h4
                    style={{
                      margin: 0,
                      color: user.isSelf ? "#1d4ed8" : "#1e293b",
                      fontSize: "16px",
                      fontWeight: "700",
                    }}
                  >
                    {user.name}
                  </h4>
                  <small
                    style={{
                      color: "#94a3b8",
                      fontWeight: "700",
                      fontSize: "11px",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {user.role}
                  </small>
                </div>
              </div>
              <span
                style={{
                  background: "#f59e0b",
                  color: "#fff",
                  padding: "8px 16px",
                  borderRadius: "10px",
                  fontWeight: "800",
                  fontSize: "14px",
                }}
              >
                {user.pts} Pts
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
