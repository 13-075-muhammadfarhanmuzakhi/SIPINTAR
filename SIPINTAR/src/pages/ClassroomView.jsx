import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import axios from "axios";

const ClassroomView = ({
  userRole,
  userData,
  classes,
  setClasses,
  onSelectClass,
}) => {
  const [title, setTitle] = useState("");
  const [instructor, setInstructor] = useState("");
  const [tokenInput, setTokenInput] = useState("");

  const handleCreateClass = async (e) => {
    e.preventDefault();
    if (!title || !instructor) return alert("Lengkapi Nama Kelas & Dosen!");

    const uniqueToken = Math.random()
      .toString(36)
      .substring(2, 7)
      .toUpperCase();

    try {
      // POST data kelas ke Laravel
      const response = await axios.post(
        "http://127.0.0.1:8000/api/classes/create",
        {
          title,
          instructor,
          token: uniqueToken,
          schedule: "Senin, 09:00 - 11:30 WIB",
        },
      );

      setClasses([...classes, response.data.classroom]);
      setTitle("");
      setInstructor("");
      alert(`Kelas Berhasil Masuk MySQL! Token Akses: ${uniqueToken}`);
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan kelas baru ke Laravel");
    }
  };

  const handleJoinByToken = async (e) => {
    e.preventDefault();
    if (!tokenInput) return alert("Ketik token dlu!");

    try {
      // Mengirimkan token ke backend untuk validasi pendaftaran mahasiswa mandiri
      const response = await axios.post(
        "http://127.0.0.1:8000/api/classes/join",
        {
          token: tokenInput.trim().toUpperCase(),
          nomorInduk: userData.nomorInduk,
        },
      );

      // Update daftar kelas di frontend berdasarkan respon sukses database
      setClasses(response.data.classes);
      alert("Sukses tergabung ke dalam kelas akademik!");
      setTokenInput("");
    } catch (error) {
      console.error(error);
      alert("Token salah atau kelas tidak ditemukan di database.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {userRole === "guru" ? (
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "14px",
            border: "1px solid #e2e8f0",
          }}
        >
          <h4
            style={{
              margin: "0 0 12px 0",
              fontSize: "14px",
              color: "#ea580c",
              fontWeight: "800",
            }}
          >
            Buat Kelas Baru
          </h4>
          <form
            onSubmit={handleCreateClass}
            style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
          >
            <input
              type="text"
              placeholder="Nama Mata Kuliah"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                padding: "10px",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                flex: 1,
              }}
            />
            <input
              type="text"
              placeholder="Nama Dosen Pengampu"
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
              style={{
                padding: "10px",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                flex: 1,
              }}
            />
            <button
              type="submit"
              style={{
                padding: "10px 20px",
                background: "#ea580c",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Rilis Kelas
            </button>
          </form>
        </div>
      ) : (
        <div
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "14px",
            border: "1px solid #e2e8f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h4
              style={{
                margin: "0 0 2px 0",
                fontSize: "14px",
                fontWeight: "800",
              }}
            >
              Gabung Kelas Akademik
            </h4>
            <small style={{ color: "#64748b" }}>
              Masukkan kode token unik mata kuliah untuk sinkronisasi KRS.
            </small>
          </div>
          <form
            onSubmit={handleJoinByToken}
            style={{ display: "flex", gap: "8px" }}
          >
            <input
              type="text"
              placeholder="TOKEN"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              style={{
                padding: "10px",
                width: "100px",
                textAlign: "center",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                fontWeight: "700",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "10px 16px",
                background: "#0d9488",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Join Kelas
            </button>
          </form>
        </div>
      )}

      <div>
        <h3
          style={{
            margin: "0 0 16px 0",
            fontSize: "15px",
            fontWeight: "800",
            color: "#334155",
          }}
        >
          Dashboard Ruang Kelas Saya
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {classes.map((cls) => (
            <div
              key={cls.id}
              onClick={() => onSelectClass(cls)}
              style={{
                background: "#fff",
                borderRadius: "16px",
                border: "1px solid #e2e8f0",
                overflow: "hidden",
                cursor: "pointer",
                position: "relative",
                boxShadow: "0 4px 10px rgba(0,0,0,0.01)",
              }}
            >
              <div style={{ position: "relative", height: "110px" }}>
                <img
                  src={
                    cls.cover ||
                    "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=600"
                  }
                  alt="Cover"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />

                <div
                  style={{
                    position: "absolute",
                    bottom: "-20px",
                    left: "16px",
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "3px solid #fff",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    background: "#cbd5e1",
                  }}
                >
                  <img
                    src={
                      cls.instructorAvatar ||
                      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150"
                    }
                    alt="Lecturer"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </div>

              <div style={{ padding: "28px 16px 16px 16px" }}>
                <h4
                  style={{
                    margin: "0 0 4px 0",
                    fontSize: "15px",
                    fontWeight: "800",
                    color: "#1e293b",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {cls.title}
                </h4>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#64748b",
                    marginBottom: "12px",
                  }}
                >
                  {cls.instructor}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingTop: "10px",
                    borderTop: "1px solid #f1f5f9",
                    fontSize: "11px",
                    color: "#94a3b8",
                  }}
                >
                  <span>📅 {cls.schedule}</span>
                  <span
                    style={{
                      color: "#0d9488",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      gap: "2px",
                    }}
                  >
                    Buka <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClassroomView;
