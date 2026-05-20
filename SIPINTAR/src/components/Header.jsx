import React from "react";

export default function Header({ user, onNavigate }) {
  return (
    <header style={styles.header}>
      <div style={styles.logoArea} onClick={() => onNavigate("dashboard")}>
        <span style={styles.logoIcon}>🎓</span>
        <h1 style={styles.logoText}>EduKids Arena</h1>
      </div>
      <div
        style={styles.headerProfileCard}
        onClick={() => onNavigate("profil")}
      >
        <span style={styles.headerAvatar}>{user.avatar}</span>
        <div style={styles.headerProfileInfo}>
          <p style={styles.headerName}>{user.name}</p>
          <p style={styles.headerLevel}>⭐ Level {user.level}</p>
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: "#FFF",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    borderBottom: "4px solid #CDDC39",
    cursor: "pointer",
  },
  logoArea: { display: "flex", alignItems: "center", gap: "10px" },
  logoIcon: { fontSize: "32px" },
  logoText: {
    fontSize: "24px",
    margin: 0,
    color: "#3F51B5",
    fontWeight: "bold",
  },
  headerProfileCard: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    backgroundColor: "#F5F5F5",
    padding: "8px 15px",
    borderRadius: "30px",
    border: "2px solid #E0E0E0",
  },
  headerAvatar: { fontSize: "24px" },
  headerProfileInfo: { display: "flex", flexDirection: "column" },
  headerName: {
    margin: 0,
    fontSize: "14px",
    fontWeight: "bold",
    color: "#333",
  },
  headerLevel: {
    margin: 0,
    fontSize: "12px",
    color: "#4CAF50",
    fontWeight: "bold",
  },
};
