import React from "react";
import { Menu } from "lucide-react";

const Navbar = ({ isSidebarOpen, toggleSidebar }) => {
  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 90,
        display: "flex",
        alignItems: "center",
        background: "#fff",
        padding: "14px 24px",
        borderBottom: "1px solid #e2e8f0",
        height: "60px",
        boxSizing: "border-box",
      }}
    >
      {!isSidebarOpen && (
        <button
          onClick={toggleSidebar}
          style={{
            background: "#f1f5f9",
            border: "none",
            padding: "8px",
            borderRadius: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Menu size={18} color="#1e293b" />
        </button>
      )}
      <div
        style={{
          marginLeft: isSidebarOpen ? "0px" : "12px",
          fontWeight: "700",
          fontSize: "15px",
          color: "#334155",
        }}
      >
        Workspace Portal Utama
      </div>
    </div>
  );
};

export default Navbar;
