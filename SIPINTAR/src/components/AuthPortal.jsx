import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthPortal() {
  const { loginAccount, registerAccount } = useContext(AppContext);
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("siswa");
  const [error, setError] = useState("");

  const handleAuth = (e) => {
    e.preventDefault();
    setError("");
    if (isRegister) {
      const res = registerAccount(name, email, password, role);
      if (!res.success) setError(res.message);
    } else {
      const res = loginAccount(email, password);
      if (!res.success) setError(res.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-xl p-8"
      >
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-2xl mx-auto shadow-md mb-3">
            🎓
          </div>
          <h2 className="text-2xl font-bold text-slate-800">
            EduKids Classroom
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Silakan masuk atau buat akun baru untuk memulai
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl font-bold mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleAuth} className="space-y-4">
          <AnimatePresence mode="wait">
            {isRegister && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-1"
              >
                <label className="text-xs font-bold text-slate-500">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan Nama Lengkap"
                  className="w-full px-4 py-2 border rounded-xl text-xs font-bold bg-slate-50 outline-none focus:border-indigo-600 focus:bg-white"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500">
              Alamat Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Contoh: farhan@siswa.com / budi@guru.com"
              className="w-full px-4 py-2 border rounded-xl text-xs font-bold bg-slate-50 outline-none focus:border-indigo-600 focus:bg-white"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500">
              Kata Sandi
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan Password"
              className="w-full px-4 py-2 border rounded-xl text-xs font-bold bg-slate-50 outline-none focus:border-indigo-600 focus:bg-white"
            />
          </div>

          {isRegister && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 block">
                Pilih Peran Akun
              </label>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setRole("siswa")}
                  className={`py-2 border rounded-xl text-xs font-bold transition-all ${role === "siswa" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}
                >
                  🎒 SISWA
                </button>
                <button
                  type="button"
                  onClick={() => setRole("guru")}
                  className={`py-2 border rounded-xl text-xs font-bold transition-all ${role === "guru" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}
                >
                  👨‍🏫 GURU
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all uppercase tracking-wider"
          >
            {isRegister ? "Daftar Akun Baru 🚀" : "Masuk Sistem 🔑"}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t text-center">
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
            className="text-xs font-bold text-indigo-600 hover:underline"
          >
            {isRegister
              ? "Sudah punya akun? Masuk ke aplikasi"
              : "Belum punya akun? Daftar gratis sekarang"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
