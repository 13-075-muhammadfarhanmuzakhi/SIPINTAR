import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  ArrowLeft,
  Search,
  GraduationCap,
  PlayCircle,
  Star,
  Layers,
} from "lucide-react";
import { AppContext } from "../context/AppContext"; // FIXED PATH!

const Classroom = () => {
  const navigate = useNavigate();
  const { dataSipintar } = useContext(AppContext);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const materiLokal = [
    {
      id: 1,
      title: "Algoritma & Struktur Data",
      code: "INF-201",
      tutor: "Dosen Informatika ITERA",
      level: "Dasar",
      modules: 8,
    },
    {
      id: 2,
      title: "Pemrograman Berorientasi Objek",
      code: "INF-204",
      tutor: "Tim Lab Komputer",
      level: "Menengah",
      modules: 12,
    },
    {
      id: 3,
      title: "Arsitektur Cloud & REST API",
      code: "INF-302",
      tutor: "Expert Dev Laravel",
      level: "Lanjutan",
      modules: 10,
    },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", padding: "40px" }}>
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
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            padding: "10px 20px",
            borderRadius: "12px",
            color: "#1e293b",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          <ArrowLeft size={18} /> Kembali
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <GraduationCap color="#4f46e5" size={26} />
          <h2 style={{ margin: 0, color: "#0f172a", fontWeight: "800" }}>
            Ruang Kelas & Silabus
          </h2>
        </div>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "30px" }}
      >
        {/* Panel Kiri: List Mata Kuliah */}
        <div>
          <h3 style={{ marginBottom: "20px", color: "#1e293b" }}>
            Mata Kuliah Utama
          </h3>
          {materiLokal.map((subject) => (
            <div
              key={subject.id}
              onClick={() => setSelectedSubject(subject)}
              style={{
                padding: "20px",
                background: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: "16px",
                marginBottom: "15px",
                cursor: "pointer",
                borderLeft:
                  selectedSubject?.id === subject.id
                    ? "6px solid #4f46e5"
                    : "1px solid #e2e8f0",
                boxShadow: "0 4px 6px rgba(0,0,0,0.02)",
                transition: "all 0.2s",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: "700",
                  color: "#4f46e5",
                  background: "#eef2ff",
                  padding: "3px 8px",
                  borderRadius: "6px",
                }}
              >
                {subject.code}
              </span>
              <h4
                style={{
                  margin: "10px 0 5px 0",
                  fontSize: "16px",
                  color: "#1e293b",
                }}
              >
                {subject.title}
              </h4>
              <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
                {subject.tutor}
              </p>
            </div>
          ))}
        </div>

        {/* Panel Kanan: Detail Silabus Konten */}
        <div
          style={{
            background: "#fff",
            padding: "30px",
            borderRadius: "24px",
            border: "1px solid #e2e8f0",
          }}
        >
          {selectedSubject ? (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "25px",
                  paddingBottom: "15px",
                  borderBottom: "1px solid #f1f5f9",
                }}
              >
                <div>
                  <h2 style={{ margin: 0, color: "#1e293b" }}>
                    {selectedSubject.title}
                  </h2>
                  <p style={{ margin: "5px 0 0 0", color: "#64748b" }}>
                    Pengajar: {selectedSubject.tutor} • Level{" "}
                    {selectedSubject.level}
                  </p>
                </div>
                <div
                  style={{
                    background: "#f0fdf4",
                    color: "#10b981",
                    padding: "8px 16px",
                    borderRadius: "12px",
                    fontWeight: "700",
                    fontSize: "14px",
                  }}
                >
                  {selectedSubject.modules} Modul Aktif
                </div>
              </div>

              {/* Generator Pertemuan Modul */}
              {[...Array(4)].map((_, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "18px",
                    background: "#f8fafc",
                    borderRadius: "14px",
                    marginBottom: "12px",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                    }}
                  >
                    <div style={{ color: "#4f46e5" }}>
                      <PlayCircle size={24} />
                    </div>
                    <div>
                      <h5
                        style={{
                          margin: 0,
                          fontSize: "14px",
                          color: "#1e293b",
                        }}
                      >
                        Pertemuan Minggu ke-{index + 1}
                      </h5>
                      <small style={{ color: "#64748b" }}>
                        Materi Pembahasan Teknis Kuliah & Studi Kasus
                      </small>
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#4f46e5",
                      cursor: "pointer",
                    }}
                  >
                    Buka Silabus
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "80px 0",
                color: "#94a3b8",
              }}
            >
              <BookOpen size={40} style={{ marginBottom: "15px" }} />
              <p>
                Silakan pilih mata kuliah di sebelah kiri untuk menampilkan
                struktur silabus kelas.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Classroom;
