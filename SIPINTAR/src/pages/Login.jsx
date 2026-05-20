import React, { useState } from "react";

const Login = ({ onLoginSuccess }) => {
  const [role, setRole] = useState("mahasiswa");
  const [nomorInduk, setNomorInduk] = useState("123140075");
  const [nama, setNama] = useState("Farhan Muzakhi");
  const [prodi, setProdi] = useState("Teknik Informatika");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nomorInduk || !nama) return alert("Lengkapi data login!");

    const mockUserData = {
      nama,
      nomorInduk,
      prodi,
      institusi: "Institut Teknologi Sumatera",
      foto: null,
    };

    onLoginSuccess(role, mockUserData);
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        width: "100vw",
        background: "#f0f4f8",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          background: "#ffffff",
          width: "1000px",
          height: "650px",
          borderRadius: "30px",
          overflow: "hidden",
          boxShadow: "0 20px 40px rgba(15, 23, 42, 0.08)",
        }}
      >
        {/* SISI KIRI: Vektor Motif Batik Bunga & Daun Cerah Modern */}
        <div
          style={{
            width: "45%",
            background: "linear-gradient(135deg, #0d9488 0%, #115e59 100%)",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "40px",
            color: "#fff",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              opacity: 0.25,
              overflow: "hidden",
            }}
          >
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="batikDaunBunga"
                  width="120"
                  height="120"
                  patternUnits="userSpaceOnUse"
                >
                  {/* Desain Geometris Kelopak Bunga Cerah & Sulur Daun */}
                  <circle cx="60" cy="60" r="14" fill="#fbbf24" />
                  <path d="M60 10 C65 35, 55 35, 60 10 Z" fill="#34d399" />
                  <path d="M60 110 C65 85, 55 85, 60 110 Z" fill="#34d399" />
                  <path d="M10 60 C35 65, 35 55, 10 60 Z" fill="#34d399" />
                  <path d="M110 60 C85 65, 85 55, 110 60 Z" fill="#34d399" />
                  {/* Aksen Daun Diagonal */}
                  <path d="M25 25 C45 45, 40 50, 25 25 Z" fill="#fb7185" />
                  <path d="M95 95 C75 75, 80 70, 95 95 Z" fill="#fb7185" />
                  <path d="M25 95 C45 75, 40 70, 25 95 Z" fill="#fb7185" />
                  <path d="M95 25 C75 45, 80 50, 95 25 Z" fill="#fb7185" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#batikDaunBunga)" />
            </svg>
          </div>

          <div style={{ position: "relative", zIndex: 2 }}>
            <span
              style={{
                background: "#fbbf24",
                color: "#115e59",
                padding: "6px 14px",
                borderRadius: "30px",
                fontSize: "11px",
                fontWeight: "800",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}
            >
              LMS Google Engine
            </span>
            <h1
              style={{
                fontSize: "30px",
                margin: "16px 0 10px 0",
                fontWeight: "900",
                lineHeight: "1.2",
              }}
            >
              Kanal Pembelajaran Digital Modern
            </h1>
            <p
              style={{
                color: "#ccfbf1",
                fontSize: "14px",
                lineHeight: "1.5",
                margin: 0,
              }}
            >
              Kelola modul materi, integrasi ujian otomatis MySQL, dan pantau
              grafik capaian belajar real-time.
            </p>
          </div>
        </div>

        {/* SISI KANAN: Form Manajemen Autentikasi */}
        <div
          style={{
            width: "55%",
            padding: "45px 50px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            boxSizing: "border-box",
          }}
        >
          <div style={{ marginBottom: "24px" }}>
            <h2
              style={{
                margin: "0 0 4px 0",
                fontSize: "24px",
                fontWeight: "900",
                color: "#1e293b",
              }}
            >
              Selamat Datang Kembali
            </h2>
            <p style={{ margin: 0, fontSize: "14px", color: "#64748b" }}>
              Masuk untuk mengakses ruang kelas dan rekap ujian Anda.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              background: "#f1f5f9",
              padding: "4px",
              borderRadius: "12px",
              marginBottom: "20px",
            }}
          >
            <button
              type="button"
              onClick={() => {
                setRole("mahasiswa");
                setNomorInduk("123140075");
                setNama("Farhan Muzakhi");
              }}
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                borderRadius: "8px",
                background: role === "mahasiswa" ? "#ffffff" : "transparent",
                color: role === "mahasiswa" ? "#0d9488" : "#64748b",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              👨‍🎓 Mahasiswa
            </button>
            <button
              type="button"
              onClick={() => {
                setRole("guru");
                setNomorInduk("NIDN.19890522");
                setNama("Dr. Eng. Irwan Prasetyo");
              }}
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                borderRadius: "8px",
                background: role === "guru" ? "#ffffff" : "transparent",
                color: role === "guru" ? "#ea580c" : "#64748b",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              👩‍🏫 Dosen Pengampu
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: "700",
                  color: "#475569",
                  marginBottom: "4px",
                }}
              >
                Nama Lengkap Pengguna
              </label>
              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  boxSizing: "border-box",
                  fontSize: "14px",
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: "700",
                  color: "#475569",
                  marginBottom: "4px",
                }}
              >
                {role === "guru"
                  ? "Nomor Induk Dosen (NIDN)"
                  : "Nomor Induk Mahasiswa (NIM)"}
              </label>
              <input
                type="text"
                value={nomorInduk}
                onChange={(e) => setNomorInduk(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  boxSizing: "border-box",
                  fontSize: "14px",
                }}
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: "700",
                  color: "#475569",
                  marginBottom: "4px",
                }}
              >
                Program Studi / Jurusan
              </label>
              <input
                type="text"
                value={prodi}
                onChange={(e) => setProdi(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  boxSizing: "border-box",
                  fontSize: "14px",
                }}
              />
            </div>
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                background: role === "guru" ? "#ea580c" : "#0d9488",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontWeight: "700",
                fontSize: "14px",
                cursor: "pointer",
                marginTop: "6px",
              }}
            >
              Autentikasi Masuk Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
