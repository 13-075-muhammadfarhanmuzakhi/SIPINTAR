import React, { createContext, useState, useEffect } from "react";
import apiClient from "../api/client";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [dataSipintar, setDataSipintar] = useState([]); // Wajib array default []
  const [loadingSipintar, setLoadingSipintar] = useState(true);
  const [errorSipintar, setErrorSipintar] = useState(null);

  const fetchSipintarData = async () => {
    try {
      setLoadingSipintar(true);
      setErrorSipintar(null);
      const response = await apiClient.get("/fitur-sipintar");

      if (response.data && response.data.success) {
        // Pastikan yang masuk benar-benar array
        setDataSipintar(
          Array.isArray(response.data.data) ? response.data.data : [],
        );
      }
    } catch (err) {
      console.error(
        "Koneksi Laravel terputus, menggunakan data lokal fallback:",
        err,
      );
      setErrorSipintar("Gagal memuat data real-time server.");
      // Fallback data lokal agar halaman tidak putih kosong saat offline
      setDataSipintar([
        {
          id: 1,
          judul: "Modul Edukasi Pintar",
          deskripsi: "Materi interaktif untuk membantu proses belajar digital.",
          kategori: "Edukasi",
        },
      ]);
    } finally {
      setLoadingSipintar(false);
    }
  };

  useEffect(() => {
    fetchSipintarData();
  }, []);

  return (
    <AppContext.Provider
      value={{
        dataSipintar,
        loadingSipintar,
        errorSipintar,
        refreshSipintar: fetchSipintarData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
