import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";

export default function DashboardView() {
  const { currentUser, classes, joinedClassIds } = useContext(AppContext);
  const roomCount =
    currentUser.role === "guru"
      ? classes.filter((c) => c.teacherId === currentUser.uid).length
      : joinedClassIds.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-white p-6 border rounded-2xl shadow-sm">
        <h1 className="text-xl font-bold text-slate-800">
          Selamat Datang Kembali, {currentUser.name}!
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Sistem Akademik Terpadu • Google Classroom Mode
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 border rounded-xl shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Total Ruang Kelas
          </span>
          <h2 className="text-2xl font-black text-slate-800 mt-2">
            {roomCount} Terdaftar
          </h2>
        </div>
        <div className="bg-white p-5 border rounded-xl shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Status Otoritas
          </span>
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-wide mt-3">
            Verified {currentUser.role} ✓
          </h2>
        </div>
        <div className="bg-white p-5 border rounded-xl shadow-sm">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Poin Belajar (Siswa)
          </span>
          <h2 className="text-2xl font-black text-slate-800 mt-2">
            {currentUser.role === "siswa" ? currentUser.totalScore : "N/A"} PTS
          </h2>
        </div>
      </div>
    </motion.div>
  );
}
