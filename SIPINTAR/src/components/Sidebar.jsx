import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import BatikBunga from "../assets/batik-bunga.png";

export default function Sidebar() {
  const navigate = useNavigate();
  const [studentName, setStudentName] = useState("Mahasiswa");
  const userNim = "123140075"; // Sinkronisasi NIM pengguna

  // Ambil nama terupdate untuk ditaruh di badge profile bawah sidebar
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/user/${userNim}`)
      .then((res) => {
        if (res.data.user && res.data.user.nama) {
          setStudentName(res.data.user.nama);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="w-66 h-screen bg-slate-950 text-slate-300 flex flex-col justify-between p-4 border-r border-slate-800 select-none shadow-2xl">
      {/* BAGIAN ATAS: LOGO UTAMA & BRANDING PANEL */}
      <div className="space-y-6 flex-1 overflow-y-auto no-scrollbar">
        <div className="px-3 py-4 flex items-center gap-3 border-b border-slate-900">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-black text-slate-950 text-lg shadow-lg shadow-emerald-500/20">
            S
          </div>
          <div className="flex flex-col">
            <span className="text-md font-black text-white tracking-wider leading-none">
              SIPINTAR
            </span>
            <span className="text-[10px] text-emerald-400 font-bold mt-1 tracking-widest uppercase">
              Academic Hub
            </span>
          </div>
        </div>

        {/* GRUP MENU UTAMA NAVIGASI */}
        <nav className="space-y-6">
          <div>
            <div className="px-3 mb-2 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
              Utama
            </div>
            <div className="space-y-1">
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-600/10"
                      : "hover:bg-slate-900 text-slate-400 hover:text-slate-200"
                  }`
                }
              >
                <span className="text-base">📊</span>
                <span>Dashboard</span>
              </NavLink>
            </div>
          </div>

          <div>
            <div className="px-3 mb-2 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
              Akademik
            </div>
            <div className="space-y-1">
              <NavLink
                to="/classes"
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-600/10"
                      : "hover:bg-slate-900 text-slate-400 hover:text-slate-200"
                  }`
                }
              >
                <span className="text-base">🏫</span>
                <span>Kelas Akademi</span>
              </NavLink>

              <NavLink
                to="/schedule"
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-600/10"
                      : "hover:bg-slate-900 text-slate-400 hover:text-slate-200"
                  }`
                }
              >
                <span className="text-base">📅</span>
                <span>Jadwal Perkuliahan</span>
              </NavLink>
            </div>
          </div>

          <div>
            <div className="px-3 mb-2 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
              Evaluasi & Tugas
            </div>
            <div className="space-y-1">
              <NavLink
                to="/quizzes"
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-600/10"
                      : "hover:bg-slate-900 text-slate-400 hover:text-slate-200"
                  }`
                }
              >
                <span className="text-base">📝</span>
                <span>Kuis & Ujian</span>
              </NavLink>

              <NavLink
                to="/grades"
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-600/10"
                      : "hover:bg-slate-900 text-slate-400 hover:text-slate-200"
                  }`
                }
              >
                <span className="text-base">🏆</span>
                <span>Nilai & Transkrip</span>
              </NavLink>
            </div>
          </div>

          <div>
            <div className="px-3 mb-2 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
              Sistem
            </div>
            <div className="space-y-1">
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-600/10"
                      : "hover:bg-slate-900 text-slate-400 hover:text-slate-200"
                  }`
                }
              >
                <span className="text-base">👤</span>
                <span>Profil Saya</span>
              </NavLink>
            </div>
          </div>
        </nav>
      </div>

      {/* REVISI FITUR: CONTAINER BAWAH DENGAN BACKGROUND KUSTOM (BATIK BUNGA) */}
      <div className="mt-6 space-y-3">
        {/* MINI PROFILE CARD */}
        <div className="bg-slate-900/60 p-3 rounded-xl flex items-center gap-3 border border-slate-900">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-xs text-emerald-400 font-black">
            {studentName.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col truncate">
            <span className="text-xs font-bold text-slate-200 truncate">
              {studentName}
            </span>
            <span className="text-[10px] text-slate-500 mt-0.5 font-medium">
              {userNim}
            </span>
          </div>
        </div>

        {/* CONTAINER TOMBOL KELUAR BERMOTIF BATIK */}
        <div
          className="relative overflow-hidden rounded-2xl p-4 bg-cover bg-center border border-slate-800 shadow-xl"
          style={{ backgroundImage: `url(${BatikBunga})` }}
        >
          {/* Lapisan Gelap Transparan (Dimmer) agar Motif Batik Tidak Merusak Kontras Tulisan */}
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[0.5px] z-0"></div>

          <div className="relative z-10 space-y-2.5 text-center">
            <p className="text-[10px] text-slate-400 font-bold tracking-wide">
              Sesi Kerja Terenkripsi
            </p>
            <button
              onClick={() => navigate("/login")}
              className="w-full bg-red-600/90 hover:bg-red-600 text-white py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 font-black text-xs tracking-wider uppercase transition-all transform hover:scale-[1.02] active:scale-95 shadow-md shadow-red-950/50"
            >
              🚪 Keluar Sistem
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
