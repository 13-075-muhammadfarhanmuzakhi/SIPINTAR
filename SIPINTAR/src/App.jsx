import React, { useState, useEffect } from "react";
import Login from "./pages/Login";
import SharedSidebar from "./components/SharedSidebar";
import Navbar from "./components/Navbar";
import ClassroomView from "./pages/ClassroomView";
import ClassroomDetailView from "./pages/ClassroomDetailView";
import QuizView from "./pages/QuizView";
import Profile from "./pages/Profile";
import axios from "axios";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState("mahasiswa");
  const [userData, setUserData] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [selectedClass, setSelectedClass] = useState(null);

  const [classes, setClasses] = useState([]);
  const [quizzes, setQuizzes] = useState([]);

  // AUTO FETCH DATA DARI MYSQL SAAT BERHASIL LOGIN
  useEffect(() => {
    if (isAuthenticated && userData) {
      const fetchDataFromMySQL = async () => {
        try {
          // Ambil data ruang kelas aktif untuk user terkait
          const classRes = await axios.get(
            `http://127.0.0.1:8000/api/classes?nomorInduk=${userData.nomorInduk}&role=${userRole}`,
          );
          setClasses(classRes.data.classes);

          // Ambil data kuis aktif
          const quizRes = await axios.get("http://127.0.0.1:8000/api/quizzes");
          setQuizzes(quizRes.data.quizzes);
        } catch (error) {
          console.error("Koneksi ke API Laravel / MySQL terputus:", error);
        }
      };
      fetchDataFromMySQL();
    }
  }, [isAuthenticated, userData, userRole]);

  const handleLoginSuccess = (role, data) => {
    setUserRole(role);
    setUserData(data);
    setIsAuthenticated(true);
  };

  const handleUpdateClassStructure = (classId, updatedWeeks) => {
    const updated = classes.map((c) =>
      c.id === classId ? { ...c, weeks: updatedWeeks } : c,
    );
    setClasses(updated);
    if (selectedClass && selectedClass.id === classId) {
      setSelectedClass({ ...selectedClass, weeks: updatedWeeks });
    }
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div
      style={{
        display: "flex",
        background: "#f8fafc",
        minHeight: "100vh",
        width: "100vw",
        overflowX: "hidden",
        fontFamily: '"Plus Jakarta Sans", sans-serif',
      }}
    >
      <SharedSidebar
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        activeMenu={activeMenu}
        setActiveMenu={(menu) => {
          setActiveMenu(menu);
          setSelectedClass(null);
        }}
        onLogout={() => setIsAuthenticated(false)}
        userRole={userRole}
        userData={userData}
      />

      <div
        style={{
          flex: 1,
          marginLeft: isSidebarOpen ? "270px" : "0px",
          transition: "margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <Navbar
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        <div style={{ padding: "24px", boxSizing: "border-box", flex: 1 }}>
          {activeMenu === "dashboard" && (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <div
                style={{
                  background: "#fff",
                  padding: "24px",
                  borderRadius: "16px",
                  border: "1px solid #e2e8f0",
                }}
              >
                <h2
                  style={{
                    margin: "0 0 6px 0",
                    fontSize: "20px",
                    fontWeight: "800",
                  }}
                >
                  Selamat Datang Kembali, {userData.nama}!
                </h2>
                <p style={{ color: "#64748b", margin: 0, fontSize: "13.5px" }}>
                  Semua aktivitas pengerjaan kuis dan pengumpulan modul terekam
                  otomatis pada REST API MySQL.
                </p>
              </div>
              <ClassroomView
                userRole={userRole}
                userData={userData}
                classes={classes}
                setClasses={setClasses}
                onSelectClass={(cls) => {
                  setSelectedClass(cls);
                  setActiveMenu("kuliah");
                }}
              />
            </div>
          )}

          {activeMenu === "kuliah" &&
            (selectedClass ? (
              <ClassroomDetailView
                userRole={userRole}
                activeClass={selectedClass}
                onBack={() => setSelectedClass(null)}
                onUpdateClassStructure={handleUpdateClassStructure}
              />
            ) : (
              <ClassroomView
                userRole={userRole}
                userData={userData}
                classes={classes}
                setClasses={setClasses}
                onSelectClass={(cls) => setSelectedClass(cls)}
              />
            ))}

          {activeMenu === "quiz" && (
            <QuizView
              userRole={userRole}
              quizzes={quizzes}
              setQuizzes={setQuizzes}
              classes={classes}
              currentStudentName={userData.nama}
            />
          )}

          {activeMenu === "profil" && (
            <Profile userData={userData} setUserData={setUserData} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
