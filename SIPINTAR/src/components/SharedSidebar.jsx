import React from "react";
import {
  LayoutDashboard,
  BookOpen,
  Award,
  User,
  LogOut,
  X,
} from "lucide-react";

const SharedSidebar = ({
  isOpen,
  toggleSidebar,
  activeMenu,
  setActiveMenu,
  onLogout,
  userRole,
  userData,
}) => {
  const menuItems = [
    {
      id: "dashboard",
      name: "Dashboard Utama",
      icon: <LayoutDashboard size={18} />,
    },
    { id: "kuliah", name: "Ruang Kuliah", icon: <BookOpen size={18} /> },
    { id: "quiz", name: "Sesi Ujian / Quiz", icon: <Award size={18} /> },
    { id: "profil", name: "Profil Pribadi", icon: <User size={18} /> },
  ];

  return (
    <div
      style={{
        width: isOpen ? "270px" : "0px",
        opacity: isOpen ? 1 : 0,
        background: "#111827",
        color: "#fff",
        position: "fixed",
        top: 0,
        bottom: 0,
        left: 0,
        zIndex: 100,
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "4px 0 20px rgba(0,0,0,0.2)",
      }}
    >
      {/* HEADER: Berisi Foto, Nama, NIM/NIDN + Motif Batik Tipis */}
      <div
        style={{
          padding: "24px 18px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.05,
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          <svg width="100%" height="100%">
            <pattern
              id="batikSide"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="20" cy="20" r="5" fill="#fff" />
              <path
                d="M20 0 L40 20 L20 40 L0 20 Z"
                fill="none"
                stroke="#fff"
                strokeWidth="1"
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#batikSide)" />
          </svg>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {userData.foto ? (
              <img
                src={userData.foto}
                alt="Avatar"
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #0d9488",
                }}
              />
            ) : (
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: userRole === "guru" ? "#ea580c" : "#0d9488",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "800",
                  fontSize: "14px",
                }}
              >
                {userData.nama.substring(0, 2).toUpperCase()}
              </div>
            )}
            <div style={{ maxWidth: "150px" }}>
              <h4
                style={{
                  margin: 0,
                  fontSize: "13px",
                  fontWeight: "700",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {userData.nama}
              </h4>
              <small
                style={{ color: "#9ca3af", fontSize: "11px", display: "block" }}
              >
                {userData.nomorInduk}
              </small>
            </div>
          </div>

          <button
            onClick={toggleSidebar}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "none",
              padding: "5px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            <X size={16} color="#9ca3af" />
          </button>
        </div>
      </div>

      {/* BODY MENU ITEMS */}
      <div
        style={{
          padding: "16px 12px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          flex: 1,
        }}
      >
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveMenu(item.id)}
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: "8px",
              background:
                activeMenu === item.id
                  ? "rgba(13, 148, 136, 0.2)"
                  : "transparent",
              color: activeMenu === item.id ? "#2dd4bf" : "#9ca3af",
              border: "none",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              cursor: "pointer",
              textAlign: "left",
              fontSize: "13.5px",
              transition: "all 0.2s",
            }}
          >
            {item.icon} {item.name}
          </button>
        ))}
      </div>

      {/* MINIMALIST COMPACT LOGOUT BUTTON */}
      <div
        style={{
          padding: "14px 16px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <button
          onClick={onLogout}
          style={{
            background: "transparent",
            color: "#f87171",
            border: "1px solid rgba(248,113,113,0.3)",
            width: "100%",
            padding: "8px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: "700",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            transition: "all 0.2s",
          }}
        >
          <LogOut size={13} /> Keluar
        </button>
      </div>
    </div>
  );
};

export default SharedSidebar;
