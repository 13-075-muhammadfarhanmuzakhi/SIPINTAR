import React, { createContext, useState, useEffect } from "react";

export const ClassroomContext = createContext();

export function ClassroomProvider({ children }) {
  const [appLoading, setAppLoading] = useState(true);
  const [currentTab, setCurrentTab] = useState("dashboard");

  // Peran Pengguna: 'guru' atau 'siswa'
  const [userRole, setUserRole] = useState("siswa");
  const [userData, setUserData] = useState({
    name: "Farhan Muzakhi",
    avatar: "🦁",
    level: 1,
    exp: 40,
    score: 120,
  });

  // Database Simulasi Kelas Virtual
  const [classes, setClasses] = useState([
    {
      id: "cls-1",
      name: "Kelas Matematika Dasar B",
      subject: "Aljabar & Geometri",
      code: "MTK407",
      teacher: "Budi Santoso, M.T.",
      studentsCount: 14,
      description:
        "Ruang belajar matematika dasar interaktif untuk mengasah logika analitik anak.",
    },
    {
      id: "cls-2",
      name: "Sains Eksperimen Cilik",
      subject: "Ilmu Pengetahuan Alam",
      code: "SAI992",
      teacher: "Siti Aminah, S.Pd.",
      studentsCount: 8,
      description:
        "Mengenal fenomena alam fisika dan biologi melalui eksperimen sederhana yang aman.",
    },
  ]);

  // Daftar ID kelas yang sudah diikuti oleh siswa saat ini
  const [joinedClassIds, setJoinedClassIds] = useState(["cls-1"]);

  useEffect(() => {
    const timer = setTimeout(() => setAppLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Fungsi Guru: Create Kelas Baru & Auto-Generate Code Unik
  const createClass = (name, subject, description) => {
    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const newClass = {
      id: `cls-${Date.now()}`,
      name,
      subject,
      code: randomCode,
      teacher: `${userData.name} (Anda)`,
      studentsCount: 0,
      description,
    };
    setClasses([newClass, ...classes]);
  };

  // Fungsi Guru: Delete Kelas
  const deleteClass = (id) => {
    setClasses(classes.filter((c) => c.id !== id));
    setJoinedClassIds(joinedClassIds.filter((cid) => cid !== id));
  };

  // Fungsi Guru: Update Deskripsi / Nama Kelas
  const updateClass = (id, updatedFields) => {
    setClasses(
      classes.map((c) => (c.id === id ? { ...c, ...updatedFields } : c)),
    );
  };

  // Fungsi Siswa: Bergabung ke kelas menggunakan 6 Digit Kode Unik
  const joinClassWithCode = (code) => {
    const targetClass = classes.find(
      (c) => c.code === code.trim().toUpperCase(),
    );
    if (!targetClass)
      return {
        success: false,
        message:
          "Kode kelas tidak valid! Periksa kembali kombinasi angka & huruf.",
      };

    if (joinedClassIds.includes(targetClass.id)) {
      return {
        success: false,
        message: "Anda sudah tergabung di dalam kelas ini sebelumnya!",
      };
    }

    setJoinedClassIds([...joinedClassIds, targetClass.id]);
    // Simulasi update jumlah siswa di dalam kelas tersebut
    setClasses(
      classes.map((c) =>
        c.id === targetClass.id
          ? { ...c, studentsCount: c.studentsCount + 1 }
          : c,
      ),
    );
    return {
      success: true,
      message: `Sukses bergabung ke kelas: ${targetClass.name}`,
    };
  };

  return (
    <ClassroomContext.Provider
      value={{
        appLoading,
        currentTab,
        setCurrentTab,
        userRole,
        setUserRole,
        userData,
        setUserData,
        classes,
        createClass,
        deleteClass,
        updateClass,
        joinClassWithCode,
        joinedClassIds,
      }}
    >
      {children}
    </ClassroomContext.Provider>
  );
}
