import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Award,
  Search,
  Bell,
  CheckCircle2,
  ArrowRight,
  Bookmark,
  Calendar,
  Clock,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Users,
  HelpCircle,
  ShieldAlert,
  Menu,
  X,
  Plus,
  Trash2,
  Edit3,
  Upload,
  Copyright,
  User,
  Trophy,
  LayoutDashboard,
} from "lucide-react";

const Dashboard = () => {
  // ==========================================
  // 1. ENGINE UTAMA & CORE STATE MANAGEMENT
  // ==========================================
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentRole, setCurrentRole] = useState("mahasiswa"); // 'mahasiswa' atau 'admin_guru'
  const [activeTab, setActiveTab] = useState("dashboard"); // 'dashboard', 'kuliah', 'quiz', 'leaderboard', 'profil'
  const [selectedFilter, setSelectedFilter] = useState("semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeClassModal, setActiveClassModal] = useState(null);

  // State Input Form Admin/Guru (CRUD Simulator)
  const [inputTitle, setInputTitle] = useState("");
  const [inputInstructor, setInputInstructor] = useState("");
  const [inputCategory, setInputCategory] = useState("inti");
  const [inputBadge, setInputBadge] = useState("Wajib");
  const [inputImage, setInputImage] = useState("");

  // ==========================================
  // 2. SIMULATOR DATABASE DATA
  // ==========================================
  const [classesDatabase, setClassesDatabase] = useState([
    {
      id: 1,
      title: "Algoritma & Struktur Data Lanjutan",
      instructor: "Tim Dosen Informatika ITERA",
      progress: 75,
      category: "inti",
      badge: "Wajib Teori",
      color: "#4f46e5",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&auto=format&fit=crop&q=80",
      nextTopic: "Minggu 11: Implementasi Binary Search Tree",
      totalModules: 14,
      completedModules: 10,
      deadline: "Besok, 23:59 WIB",
    },
    {
      id: 2,
      title: "Praktikum Pemrograman Berorientasi Objek",
      instructor: "Asisten Lab Komputer Gedung E",
      progress: 45,
      category: "praktikum",
      badge: "Praktikum",
      color: "#06b6d4",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80",
      nextTopic: "Minggu 9: Polimorfisme & Interface Java",
      totalModules: 12,
      completedModules: 5,
      deadline: "24 Mei 2026",
    },
    {
      id: 3,
      title: "Kecerdasan Buatan & Pengolahan Citra Digital",
      instructor: "AI & Smart City Research Unit",
      progress: 88,
      category: "pilihan",
      badge: "Pilihan Utama",
      color: "#10b981",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=600&auto=format&fit=crop&q=80",
      nextTopic: "Minggu 12: Evaluasi Model Deteksi Objek CCTV",
      totalModules: 10,
      completedModules: 9,
      deadline: "Selesai",
    },
  ]);

  const leaderboardData = [
    {
      name: "Zacky Ghozi Al Miqdad",
      rank: "GRANDMASTER",
      points: "480 Pts",
      avatar: "🐱",
    },
    {
      name: "Aliya Ammara Ananta",
      rank: "MASTER",
      points: "420 Pts",
      avatar: "🦊",
    },
    { name: "Muhammad Dzaky", rank: "EXPERT", points: "390 Pts", avatar: "🐼" },
    {
      name: "Farhan Muzakhi (Anda)",
      rank: "WARMING UP",
      points: "120 Pts",
      avatar: "🦁",
      current: true,
    },
  ];

  const quizData = [
    {
      id: 1,
      title: "Kuis 3: Convolutional Neural Network Basics",
      course: "Kecerdasan Buatan",
      duration: "45 Menit",
      status: "Belum Diikuti",
    },
    {
      id: 2,
      title: "Evaluasi Akhir Praktikum: Polimorfisme Java",
      course: "Praktikum PBO",
      duration: "90 Menit",
      status: "Selesai",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // ==========================================
  // 3. HANDLERS (CRUD & UTILITIES)
  // ==========================================
  const handleFakeImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setInputImage(URL.createObjectURL(file));
    }
  };

  const handleSaveClass = (e) => {
    e.preventDefault();
    if (!inputTitle || !inputInstructor)
      return alert("Isi form dengan lengkap!");

    const newClass = {
      id: Date.now(),
      title: inputTitle,
      instructor: inputInstructor,
      progress: 0,
      category: inputCategory,
      badge: inputBadge,
      color: "#7c3aed",
      image:
        inputImage ||
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
      nextTopic: "Sesi Silabus Baru",
      totalModules: 12,
      completedModules: 0,
      deadline: "Materi Baru",
    };
    setClassesDatabase([newClass, ...classesDatabase]);
    setInputTitle("");
    setInputInstructor("");
    setInputImage("");
  };

  const filteredClasses = classesDatabase.filter((cls) => {
    const matchesSearch = cls.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesFilter =
      selectedFilter === "semua" || cls.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div
      style={{
        display: "flex",
        background: "#f8fafc",
        minHeight: "100vh",
        fontFamily: "Inter, sans-serif",
        width: "100%",
      }}
    >
      {/* ==========================================
          A. SIDEBAR FIXED NAVIGATION (STAY ON PLACE)
          ========================================== */}
      <div
        style={{
          width: isSidebarOpen ? "260px" : "0px",
          opacity: isSidebarOpen ? 1 : 0,
          background: "#0f172a",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          position: "fixed",
          top: 0,
          bottom: 0,
          left: 0,
          zIndex: 100,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          boxShadow: "4px 0 20px rgba(0,0,0,0.1)",
        }}
      >
        {/* LOGO AREA */}
        <div
          style={{
            padding: "24px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              background: "linear-gradient(135deg, #6366f1, #4f46e5)",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "900",
            }}
          >
            S
          </div>
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "15px",
                fontWeight: "800",
                letterSpacing: "0.5px",
              }}
            >
              SIPINTAR
            </h3>
            <span
              style={{ fontSize: "10px", color: "#38bdf8", fontWeight: "700" }}
            >
              PORTAL AKADEMIK
            </span>
          </div>
        </div>

        {/* INTERACTIVE NAVIGATION LINKS */}
        <div
          style={{
            padding: "20px 14px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            flex: 1,
          }}
        >
          {[
            {
              id: "dashboard",
              name: "Dashboard Utama",
              icon: <LayoutDashboard size={18} />,
            },
            {
              id: "kuliah",
              name: "Ruang Kuliah",
              icon: <BookOpen size={18} />,
            },
            {
              id: "quiz",
              name: "Sesi Ujian / Quiz",
              icon: <Award size={18} />,
            },
            {
              id: "leaderboard",
              name: "Papan Peringkat",
              icon: <Trophy size={18} />,
            },
            { id: "profil", name: "Profil Pengguna", icon: <User size={18} /> },
          ].map((menu) => (
            <button
              key={menu.id}
              onClick={() => setActiveTab(menu.id)}
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: "12px",
                background:
                  activeTab === menu.id
                    ? "rgba(99, 102, 241, 0.15)"
                    : "transparent",
                color: activeTab === menu.id ? "#818cf8" : "#94a3b8",
                border: "none",
                fontWeight: activeTab === menu.id ? "700" : "600",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                cursor: "pointer",
                textAlign: "left",
                fontSize: "13.5px",
                transition: "all 0.2s",
              }}
            >
              {menu.icon} {menu.name}
            </button>
          ))}
        </div>

        {/* COPYRIGHT PANEL BOTTOM SIDEBAR */}
        <div
          style={{
            padding: "20px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            color: "#64748b",
            fontSize: "11px",
          }}
        >
          <Copyright size={12} /> <span>All rights reserved 2026</span>
        </div>
      </div>

      {/* ==========================================
          B. CONTENT AREA WITH STICKY TOPBAR
          ========================================== */}
      <div
        style={{
          flex: 1,
          marginLeft: isSidebarOpen ? "260px" : "0px",
          transition: "margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        {/* STICKY TOPBAR HEADER */}
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 90,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#fff",
            padding: "16px 30px",
            borderBottom: "1px solid #e2e8f0",
            boxShadow: "0 2px 4px rgba(0,0,0,0.01)",
          }}
        >
          {/* HAMBURGER TRIGGER & TITLE */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              style={{
                background: "#f1f5f9",
                border: "none",
                padding: "10px",
                borderRadius: "10px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#e2e8f0")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#f1f5f9")
              }
            >
              {isSidebarOpen ? (
                <X size={20} color="#1e293b" />
              ) : (
                <Menu size={20} color="#1e293b" />
              )}
            </button>
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: "20px",
                  fontWeight: "800",
                  color: "#0f172a",
                  letterSpacing: "-0.3px",
                }}
              >
                {activeTab === "dashboard" && "Pusat Kontrol SIPINTAR"}
                {activeTab === "kuliah" && "Ruang Kelas & Modul"}
                {activeTab === "quiz" && "Sistem Evaluasi Quiz"}
                {activeTab === "leaderboard" && "Klasemen Kompetensi Global"}
                {activeTab === "profil" && "Manajemen Akun Terintegrasi"}
              </h2>
            </div>
          </div>

          {/* RIGHT SIDE: ROLE SWITCHER (TOPBAR COMPONENT) & PROFILE */}
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            {/* SEGMENTED SWITCH CONTROL - PRODUCTION STANDARD */}
            <div
              style={{
                display: "flex",
                background: "#f1f5f9",
                padding: "4px",
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
              }}
            >
              <button
                onClick={() => setCurrentRole("mahasiswa")}
                style={{
                  padding: "6px 12px",
                  border: "none",
                  borderRadius: "7px",
                  background:
                    currentRole === "mahasiswa" ? "#fff" : "transparent",
                  color: currentRole === "mahasiswa" ? "#4f46e5" : "#64748b",
                  fontSize: "12px",
                  fontWeight: "700",
                  cursor: "pointer",
                  boxShadow:
                    currentRole === "mahasiswa"
                      ? "0 2px 4px rgba(0,0,0,0.05)"
                      : "none",
                  transition: "all 0.2s",
                }}
              >
                👨‍🎓 Mahasiswa
              </button>
              <button
                onClick={() => setCurrentRole("admin_guru")}
                style={{
                  padding: "6px 12px",
                  border: "none",
                  borderRadius: "7px",
                  background:
                    currentRole === "admin_guru" ? "#fff" : "transparent",
                  color: currentRole === "admin_guru" ? "#ea580c" : "#64748b",
                  fontSize: "12px",
                  fontWeight: "700",
                  cursor: "pointer",
                  boxShadow:
                    currentRole === "admin_guru"
                      ? "0 2px 4px rgba(0,0,0,0.05)"
                      : "none",
                  transition: "all 0.2s",
                }}
              >
                👩‍🏫 Admin / Guru
              </button>
            </div>

            <div
              style={{ height: "24px", width: "1px", background: "#e2e8f0" }}
            />

            {/* AVATAR PROFILE INFO */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontWeight: "bold",
                  fontSize: "13px",
                }}
              >
                FM
              </div>
              <div style={{ display: "block" }}>
                <h4
                  style={{
                    margin: 0,
                    fontSize: "13px",
                    fontWeight: "700",
                    color: "#1e293b",
                  }}
                >
                  Farhan Muzakhi
                </h4>
                <small
                  style={{
                    color: "#94a3b8",
                    display: "block",
                    fontSize: "11px",
                  }}
                >
                  NIM. 123140075
                </small>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN INNER SCROLLABLE CONTAINER */}
        <div style={{ padding: "30px", boxSizing: "border-box" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + "-" + currentRole}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {/* ==========================================
                  TAB CONTAINER 1: DASHBOARD UTAMA
                  ========================================== */}
              {activeTab === "dashboard" && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "2fr 1fr",
                    gap: "30px",
                    alignItems: "flex-start",
                  }}
                >
                  {/* Left Column Content Dashboard */}
                  <div>
                    {currentRole === "mahasiswa" ? (
                      <div>
                        {/* Summary Widget Cards Row */}
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "20px",
                            marginBottom: "30px",
                          }}
                        >
                          <div
                            style={{
                              background: "#fff",
                              padding: "24px",
                              borderRadius: "18px",
                              border: "1px solid #e2e8f0",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "12px",
                                color: "#64748b",
                                fontWeight: "700",
                              }}
                            >
                              KELAS VIRTUAL TERDAFTAR
                            </span>
                            <h2
                              style={{
                                margin: "8px 0 0 0",
                                fontSize: "32px",
                                fontWeight: "800",
                              }}
                            >
                              {classesDatabase.length} Ruangan
                            </h2>
                          </div>
                          <div
                            style={{
                              background: "#fff",
                              padding: "24px",
                              borderRadius: "18px",
                              border: "1px solid #e2e8f0",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "12px",
                                color: "#64748b",
                                fontWeight: "700",
                              }}
                            >
                              AKUMULASI SKOR KUIS
                            </span>
                            <h2
                              style={{
                                margin: "8px 0 0 0",
                                fontSize: "32px",
                                fontWeight: "800",
                                color: "#4f46e5",
                              }}
                            >
                              120 Pts
                            </h2>
                          </div>
                        </div>

                        {/* Quick View Main Course Modul */}
                        <div
                          style={{
                            background: "#fff",
                            padding: "24px",
                            borderRadius: "20px",
                            border: "1px solid #e2e8f0",
                          }}
                        >
                          <h4
                            style={{
                              margin: "0 0 16px 0",
                              fontSize: "14px",
                              color: "#1e293b",
                            }}
                          >
                            Modul Layanan Utama (MySQL REST API)
                          </h4>
                          <div
                            style={{
                              borderLeft: "4px solid #10b981",
                              paddingLeft: "16px",
                            }}
                          >
                            <h5 style={{ margin: 0, fontSize: "16px" }}>
                              Modul Edukasi Pintar
                            </h5>
                            <p
                              style={{
                                margin: "4px 0 0 0",
                                fontSize: "13px",
                                color: "#64748b",
                              }}
                            >
                              Materi interaktif untuk membantu proses belajar
                              anak secara digital.
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Admin/Guru Control Panel inside Dashboard Tab */
                      <div
                        style={{
                          background: "#fff",
                          padding: "24px",
                          borderRadius: "20px",
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            marginBottom: "20px",
                          }}
                        >
                          <Plus size={18} color="#ea580c" />
                          <h3
                            style={{
                              margin: 0,
                              fontSize: "16px",
                              fontWeight: "800",
                            }}
                          >
                            Daftarkan Mata Kuliah Baru Ke Kurikulum
                          </h3>
                        </div>
                        <form
                          onSubmit={handleSaveClass}
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "16px",
                          }}
                        >
                          <input
                            type="text"
                            placeholder="Nama Mata Kuliah"
                            value={inputTitle}
                            onChange={(e) => setInputTitle(e.target.value)}
                            style={{
                              padding: "10px",
                              border: "1px solid #cbd5e1",
                              borderRadius: "8px",
                              fontSize: "13px",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Nama Dosen"
                            value={inputInstructor}
                            onChange={(e) => setInputInstructor(e.target.value)}
                            style={{
                              padding: "10px",
                              border: "1px solid #cbd5e1",
                              borderRadius: "8px",
                              fontSize: "13px",
                            }}
                          />
                          <select
                            value={inputCategory}
                            onChange={(e) => setInputCategory(e.target.value)}
                            style={{
                              padding: "10px",
                              border: "1px solid #cbd5e1",
                              borderRadius: "8px",
                            }}
                          >
                            <option value="inti">Mata Kuliah Inti</option>
                            <option value="praktikum">Praktikum</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Badge Tag"
                            value={inputBadge}
                            onChange={(e) => setInputBadge(e.target.value)}
                            style={{
                              padding: "10px",
                              border: "1px solid #cbd5e1",
                              borderRadius: "8px",
                            }}
                          />

                          <div
                            style={{
                              gridColumn: "1 / span 2",
                              background: "#f8fafc",
                              padding: "14px",
                              borderRadius: "8px",
                              border: "2px dashed #cbd5e1",
                              textAlign: "center",
                            }}
                          >
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleFakeImageUpload}
                              style={{ fontSize: "12px" }}
                            />
                          </div>

                          <button
                            type="submit"
                            style={{
                              gridColumn: "1 / span 2",
                              padding: "10px",
                              background: "#ea580c",
                              color: "#fff",
                              border: "none",
                              borderRadius: "8px",
                              fontWeight: "700",
                              cursor: "pointer",
                            }}
                          >
                            Publikasikan Kelas Baru
                          </button>
                        </form>
                      </div>
                    )}
                  </div>

                  {/* Right Side Column Dashboard Info Widgets */}
                  <div>
                    <div
                      style={{
                        background: "#fff",
                        padding: "20px",
                        borderRadius: "18px",
                        border: "1px solid #e2e8f0",
                        marginBottom: "20px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "14px",
                        }}
                      >
                        <Calendar size={15} color="#ef4444" />
                        <h4
                          style={{
                            margin: 0,
                            fontSize: "13px",
                            fontWeight: "800",
                          }}
                        >
                          Agenda Terdekat
                        </h4>
                      </div>
                      <div
                        style={{
                          fontSize: "12px",
                          color: "#475569",
                          background: "#f8fafc",
                          padding: "10px",
                          borderRadius: "8px",
                        }}
                      >
                        <strong>
                          [Tugas] Analisis Kompleksitas Run-time Tree
                        </strong>
                        <p style={{ margin: "4px 0 0 0", color: "#ef4444" }}>
                          Sisa 1 Hari lagi
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==========================================
                  TAB CONTAINER 2: RUANG KULIAH (GRID KELAS)
                  ========================================== */}
              {activeTab === "kuliah" && (
                <div>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      marginBottom: "20px",
                    }}
                  >
                    {["semua", "inti", "praktikum"].map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setSelectedFilter(filter)}
                        style={{
                          padding: "8px 16px",
                          borderRadius: "8px",
                          border: "none",
                          background:
                            selectedFilter === filter ? "#4f46e5" : "#fff",
                          color: selectedFilter === filter ? "#fff" : "#64748b",
                          fontWeight: "700",
                          textTransform: "capitalize",
                          cursor: "pointer",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
                        }}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "20px",
                    }}
                  >
                    {filteredClasses.map((cls) => (
                      <div
                        key={cls.id}
                        style={{
                          background: "#fff",
                          borderRadius: "16px",
                          overflow: "hidden",
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        <div style={{ height: "120px", position: "relative" }}>
                          <img
                            src={cls.image}
                            alt=""
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              filter: "brightness(0.7)",
                            }}
                          />
                          <span
                            style={{
                              position: "absolute",
                              top: "12px",
                              left: "12px",
                              background: cls.color,
                              color: "#fff",
                              padding: "3px 8px",
                              borderRadius: "5px",
                              fontSize: "10px",
                              fontWeight: "700",
                            }}
                          >
                            {cls.badge}
                          </span>
                          <h4
                            style={{
                              position: "absolute",
                              bottom: "12px",
                              left: "16px",
                              margin: 0,
                              color: "#fff",
                              fontSize: "16px",
                              fontWeight: "800",
                            }}
                          >
                            {cls.title}
                          </h4>
                        </div>
                        <div style={{ padding: "16px" }}>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "12px",
                              color: "#64748b",
                            }}
                          >
                            Dosen: {cls.instructor}
                          </p>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              marginTop: "14px",
                              paddingTop: "12px",
                              borderTop: "1px solid #f1f5f9",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "12px",
                                fontWeight: "700",
                                color: cls.color,
                              }}
                            >
                              {cls.progress}% Selesai
                            </span>
                            <button
                              onClick={() => setActiveClassModal(cls)}
                              style={{
                                padding: "6px 12px",
                                background: "#0f172a",
                                color: "#fff",
                                border: "none",
                                borderRadius: "6px",
                                fontSize: "11px",
                                fontWeight: "700",
                                cursor: "pointer",
                              }}
                            >
                              Masuk Kelas
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ==========================================
                  TAB CONTAINER 3: SESI UJIAN / QUIZ
                  ========================================== */}
              {activeTab === "quiz" && (
                <div
                  style={{
                    background: "#fff",
                    padding: "24px",
                    borderRadius: "20px",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <h3
                    style={{
                      margin: "0 0 16px 0",
                      fontSize: "16px",
                      fontWeight: "800",
                    }}
                  >
                    Daftar Evaluasi & Kuis Aktif
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                    }}
                  >
                    {quizData.map((quiz) => (
                      <div
                        key={quiz.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "16px",
                          background: "#f8fafc",
                          borderRadius: "12px",
                          border: "1px solid #e2e8f0",
                        }}
                      >
                        <div>
                          <span
                            style={{
                              fontSize: "10px",
                              background: "#e0e7ff",
                              color: "#4f46e5",
                              padding: "2px 6px",
                              borderRadius: "4px",
                              fontWeight: "700",
                            }}
                          >
                            {quiz.course}
                          </span>
                          <h4
                            style={{
                              margin: "6px 0 0 0",
                              fontSize: "14px",
                              color: "#1e293b",
                            }}
                          >
                            {quiz.title}
                          </h4>
                          <small style={{ color: "#94a3b8" }}>
                            Durasi: {quiz.duration}
                          </small>
                        </div>
                        <button
                          style={{
                            padding: "8px 14px",
                            background:
                              quiz.status === "Selesai" ? "#e2e8f0" : "#4f46e5",
                            color:
                              quiz.status === "Selesai" ? "#64748b" : "#fff",
                            border: "none",
                            borderRadius: "8px",
                            fontSize: "12px",
                            fontWeight: "700",
                            cursor:
                              quiz.status === "Selesai"
                                ? "not-allowed"
                                : "pointer",
                          }}
                        >
                          {quiz.status === "Selesai"
                            ? "Selesai"
                            : "Mulai Ujian"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ==========================================
                  TAB CONTAINER 4: LEADERBOARD GLOBAL
                  ========================================== */}
              {activeTab === "leaderboard" && (
                <div
                  style={{
                    maxWidth: "600px",
                    margin: "0 auto",
                    background: "#fff",
                    padding: "30px",
                    borderRadius: "24px",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <div style={{ textAlign: "center", marginBottom: "24px" }}>
                    <span style={{ fontSize: "32px" }}>🏆</span>
                    <h3
                      style={{
                        margin: "8px 0 0 0",
                        fontSize: "18px",
                        fontWeight: "800",
                      }}
                    >
                      Klasemen Kompetensi Global
                    </h3>
                    <p
                      style={{ margin: 0, fontSize: "12px", color: "#64748b" }}
                    >
                      Akumulasi otomatis dari poin keberhasilan penyelesaian
                      kuis di seluruh ruang kelas.
                    </p>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    {leaderboardData.map((user, idx) => (
                      <div
                        key={idx}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "14px 20px",
                          background: user.current ? "#eef2ff" : "#f8fafc",
                          border: user.current
                            ? "1px solid #818cf8"
                            : "1px solid #e2e8f0",
                          borderRadius: "14px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          <span
                            style={{
                              fontWeight: "800",
                              color: "#64748b",
                              width: "20px",
                            }}
                          >
                            #{idx + 1}
                          </span>
                          <span style={{ fontSize: "20px" }}>
                            {user.avatar}
                          </span>
                          <div>
                            <h5
                              style={{
                                margin: 0,
                                fontSize: "13.5px",
                                color: "#1e293b",
                                fontWeight: "700",
                              }}
                            >
                              {user.name}
                            </h5>
                            <small
                              style={{ color: "#94a3b8", fontWeight: "600" }}
                            >
                              {user.rank}
                            </small>
                          </div>
                        </div>
                        <span
                          style={{
                            background: "#f59e0b",
                            color: "#fff",
                            padding: "4px 10px",
                            borderRadius: "8px",
                            fontSize: "12px",
                            fontWeight: "800",
                          }}
                        >
                          {user.points}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ==========================================
                  TAB CONTAINER 5: PROFIL PENGGUNA
                  ========================================== */}
              {activeTab === "profil" && (
                <div
                  style={{
                    background: "#fff",
                    padding: "24px",
                    borderRadius: "20px",
                    border: "1px solid #e2e8f0",
                    maxWidth: "500px",
                  }}
                >
                  <h3 style={{ margin: "0 0 16px 0", fontSize: "16px" }}>
                    Identitas Mahasiswa Terverifikasi
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      fontSize: "14px",
                    }}
                  >
                    <div
                      style={{
                        padding: "10px 14px",
                        background: "#f8fafc",
                        borderRadius: "8px",
                      }}
                    >
                      <strong>Nama Lengkap:</strong> Farhan Muzakhi
                    </div>
                    <div
                      style={{
                        padding: "10px 14px",
                        background: "#f8fafc",
                        borderRadius: "8px",
                      }}
                    >
                      <strong>Nomor Induk Mahasiswa:</strong> 123140075
                    </div>
                    <div
                      style={{
                        padding: "10px 14px",
                        background: "#f8fafc",
                        borderRadius: "8px",
                      }}
                    >
                      <strong>Program Studi:</strong> Teknik Informatika (S1)
                    </div>
                    <div
                      style={{
                        padding: "10px 14px",
                        background: "#f8fafc",
                        borderRadius: "8px",
                      }}
                    >
                      <strong>Institusi:</strong> Institut Teknologi Sumatera
                      (ITERA)
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ==========================================
          C. INTERACTIVE MODAL COMPONENT (FRAMER MOTION)
          ========================================== */}
      <AnimatePresence>
        {activeClassModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(15, 23, 42, 0.4)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 9999,
            }}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              style={{
                background: "#fff",
                width: "450px",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)",
              }}
            >
              <div style={{ height: "120px", position: "relative" }}>
                <img
                  src={activeClassModal.image}
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: "brightness(0.6)",
                  }}
                />
                <button
                  onClick={() => setActiveClassModal(null)}
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    background: "rgba(255,255,255,0.3)",
                    border: "none",
                    color: "#fff",
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    cursor: "pointer",
                  }}
                >
                  ×
                </button>
                <h3
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    left: "16px",
                    margin: 0,
                    color: "#fff",
                    fontSize: "18px",
                  }}
                >
                  {activeClassModal.title}
                </h3>
              </div>
              <div style={{ padding: "20px" }}>
                <p
                  style={{
                    margin: "0 0 16px 0",
                    fontSize: "13px",
                    color: "#64748b",
                  }}
                >
                  Selamat datang di ruang kelas utama digital yang disinkronkan
                  ke core REST API server.
                </p>
                <button
                  onClick={() => setActiveClassModal(null)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    background: "#0f172a",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    fontWeight: "700",
                    cursor: "pointer",
                  }}
                >
                  Tutup Sesi Kelas
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
