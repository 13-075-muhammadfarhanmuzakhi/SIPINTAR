import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HelpCircle,
  ArrowLeft,
  Award,
  Clock,
  AlertTriangle,
} from "lucide-react";

const Quiz = () => {
  const navigate = useNavigate();
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: "40px",
          borderRadius: "24px",
          border: "1px solid #e2e8f0",
          maxWidth: "500px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,0.02)",
        }}
      >
        <div
          style={{
            width: "60px",
            height: "60px",
            background: "#fff7ed",
            color: "#ea580c",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px auto",
          }}
        >
          <AlertTriangle size={28} />
        </div>
        <h2
          style={{ color: "#1e293b", margin: "0 0 10px 0", fontWeight: "800" }}
        >
          Sesi Quiz Belum Dibuka
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "14px",
            lineHeight: "1.6",
            margin: "0 0 30px 0",
          }}
        >
          Jadwal pengerjaan ujian kuis belum dirilis oleh tim dosen pengajar.
          Pastikan memantau kanal informasi berkala kelompok.
        </p>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "12px 30px",
            background: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            fontWeight: "700",
            cursor: "pointer",
          }}
        >
          Kembali ke Dashboard Utama
        </button>
      </div>
    </div>
  );
};

export default Quiz;
