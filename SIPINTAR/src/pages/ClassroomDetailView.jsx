import React, { useState } from "react";
import { ArrowLeft, FileText, Calendar, Paperclip } from "lucide-react";
import axios from "axios";

const ClassroomDetailView = ({
  userRole,
  activeClass,
  onBack,
  onUpdateClassStructure,
}) => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDeadline, setTaskDeadline] = useState("");

  const handleUploadModuleFile = (weekNum) => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".pdf,.doc,.docx";

    fileInput.onchange = async (e) => {
      const file = e.target.files[0];
      if (file) {
        const dataPayload = new FormData();
        dataPayload.append("file_modul", file);
        dataPayload.append("week_number", weekNum);
        dataPayload.append("class_id", activeClass.id);

        try {
          // Upload file mentah (.pdf/.docx) menggunakan axios ke laravel storage
          const response = await axios.post(
            "http://127.0.0.1:8000/api/modules/upload",
            dataPayload,
            {
              headers: { "Content-Type": "multipart/form-data" },
            },
          );

          const updatedWeeks = activeClass.weeks.map((w) => {
            if (w.weekNum === weekNum) {
              return {
                ...w,
                materials: [...w.materials, response.data.file_name],
              };
            }
            return w;
          });

          onUpdateClassStructure(activeClass.id, updatedWeeks);
          alert("Berkas Modul sukses tersimpan di public storage & MySQL!");
        } catch (error) {
          console.error(error);
          alert("Gagal mengunggah berkas ke backend.");
        }
      }
    };
    fileInput.click();
  };

  const handleAddTaskSubmit = async (e) => {
    e.preventDefault();
    if (!taskTitle || !taskDeadline)
      return alert("Lengkapi judul dan kalender tenggat!");

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/tasks/create",
        {
          class_id: activeClass.id,
          title: taskTitle,
          deadline: taskDeadline, // Kirim string tanggal YYYY-MM-DD hasil kalender otomatis
        },
      );

      const updatedWeeks = activeClass.weeks.map((w) => {
        if (w.weekNum === 1) {
          return { ...w, tasks: [...w.tasks, response.data.task] };
        }
        return w;
      });

      onUpdateClassStructure(activeClass.id, updatedWeeks);
      setTaskTitle("");
      setTaskDeadline("");
      alert("Tugas ber-kalender otomatis sukses disimpan di database!");
    } catch (error) {
      console.error(error);
      alert("Gagal menerbitkan tugas.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          onClick={onBack}
          style={{
            padding: "6px",
            background: "#fff",
            border: "1px solid #e2e8f0",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          <ArrowLeft size={14} />
        </button>
        <h2 style={{ margin: 0, fontSize: "18px", fontWeight: "800" }}>
          {activeClass.title}
        </h2>
      </div>

      {userRole === "guru" && (
        <div
          style={{
            background: "#fff",
            padding: "16px",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
          }}
        >
          <h4
            style={{ margin: "0 0 12px 0", fontSize: "13px", color: "#ea580c" }}
          >
            Buat Penugasan Baru
          </h4>
          <form
            onSubmit={handleAddTaskSubmit}
            style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
          >
            <input
              type="text"
              placeholder="Nama Tugas"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              style={{
                padding: "8px 12px",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                flex: 2,
                fontSize: "13px",
              }}
            />
            <input
              type="date"
              value={taskDeadline}
              onChange={(e) => setTaskDeadline(e.target.value)}
              style={{
                padding: "8px 12px",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                flex: 1,
                fontSize: "13px",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "8px 16px",
                background: "#ea580c",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                fontWeight: "700",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              Terbitkan
            </button>
          </form>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {activeClass.weeks?.map((wk) => (
          <div
            key={wk.weekNum}
            style={{
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "16px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "14px",
                borderBottom: "1px solid #f1f5f9",
                paddingBottom: "8px",
              }}
            >
              <h4 style={{ margin: 0, fontSize: "14px" }}>
                Pertemuan Minggu ke-{wk.weekNum}
              </h4>
              <small style={{ color: "#64748b" }}>{wk.topic}</small>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <span style={{ fontSize: "12px", fontWeight: "700" }}>
                    Bahan Ajar / Modul:
                  </span>
                  {userRole === "guru" && (
                    <button
                      onClick={() => handleUploadModuleFile(wk.weekNum)}
                      style={{
                        padding: "2px 8px",
                        background: "#0d9488",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        fontSize: "11px",
                        fontWeight: "700",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Paperclip size={10} /> + Berkas
                    </button>
                  )}
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  {wk.materials?.length === 0 ? (
                    <small style={{ color: "#94a3b8" }}>
                      Belum ada file (.pdf / .docx)
                    </small>
                  ) : (
                    wk.materials?.map((m, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: "8px",
                          background: "#f8fafc",
                          borderRadius: "6px",
                          fontSize: "12px",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <FileText size={14} color="#0d9488" /> {m}
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "700",
                    display: "block",
                    marginBottom: "8px",
                  }}
                >
                  Daftar Tugas Praktikum:
                </span>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  {wk.tasks?.length === 0 ? (
                    <small style={{ color: "#94a3b8" }}>
                      Tidak ada penugasan.
                    </small>
                  ) : (
                    wk.tasks?.map((t, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: "8px",
                          background: "#fef2f2",
                          border: "1px solid #fee2e2",
                          borderRadius: "6px",
                          fontSize: "12px",
                        }}
                      >
                        <strong>{t.title}</strong>
                        <div
                          style={{
                            fontSize: "11px",
                            color: "#ef4444",
                            marginTop: "2px",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <Calendar size={12} /> Batas Waktu: {t.deadline}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassroomDetailView;
