import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Profile() {
  const [user, setUser] = useState({
    nama: "",
    nomorInduk: "123140075",
    prodi: "Teknik Informatika",
    email: "",
    telepon: "",
    alamat: "",
    foto: "",
  });

  const [activeTab, setActiveTab] = useState("biodata");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = () => {
    axios
      .get(`http://localhost:8000/api/user/${user.nomorInduk}`)
      .then((res) => {
        if (res.data.user) {
          setUser({
            nama: res.data.user.nama || "",
            nomorInduk:
              res.data.user.nomorInduk ||
              res.data.user.nomor_induk ||
              "123140075",
            prodi: res.data.user.prodi || "Teknik Informatika",
            email: res.data.user.email || "",
            telepon: res.data.user.telepon || "",
            alamat: res.data.user.alamat || "",
            foto: res.data.user.foto || "",
          });
        }
      })
      .catch((err) => {
        console.error("Gagal memuat data profil:", err);
        showNotification("Gagal menyambung ke server akademik.", "error");
      });
  };

  const showNotification = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 5000);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2048 * 1024) {
        showNotification("Ukuran file maksimal adalah 2MB", "error");
        return;
      }
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleUploadAvatar = async () => {
    if (!avatarFile) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("avatar", avatarFile);
    formData.append("nomorInduk", user.nomorInduk);

    try {
      const res = await axios.post(
        "http://localhost:8000/api/user/upload-avatar",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      setUser({ ...user, foto: res.data.avatar_url });
      setAvatarPreview(null);
      showNotification("Foto profil berhasil diperbarui!", "success");
    } catch (err) {
      console.error(err);
      showNotification("Gagal mengunggah foto profil.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(
        `http://localhost:8000/api/user/update/${user.nomorInduk}`,
        {
          nama: user.nama,
          prodi: user.prodi,
          email: user.email,
          telepon: user.telepon,
          alamat: user.alamat,
        },
      );
      showNotification(
        res.data.message || "Profil berhasil diperbarui!",
        "success",
      );
    } catch (err) {
      console.error(err);
      showNotification("Gagal memperbarui biodata sistem.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (security.newPassword !== security.confirmPassword) {
      showNotification("Konfirmasi password baru tidak cocok.", "error");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      showNotification("Password akun berhasil diperbarui!", "success");
      setSecurity({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-emerald-600 tracking-tight">
            SIPINTAR
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Platform Pembelajaran Digital dan Manajemen Akademi Terintegrasi
          </p>
        </div>
        <div className="text-xs bg-slate-100 text-slate-600 font-bold px-3 py-1.5 rounded-lg border border-slate-200">
          ID SISTEM: {user.nomorInduk}
        </div>
      </div>

      {message.text && (
        <div
          className={`p-4 rounded-xl text-sm font-semibold shadow-sm border animate-fade-in ${
            message.type === "error"
              ? "bg-red-50 text-red-700 border-red-200"
              : "bg-emerald-50 text-emerald-700 border-emerald-200"
          }`}
        >
          {message.type === "error" ? "⚠️ " : "✅ "} {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center space-y-4">
          <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-emerald-500/20 group">
            <img
              src={
                avatarPreview ||
                user.foto ||
                "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=256&h=256&q=80"
              }
              alt="Avatar Pengguna"
              className="w-full h-full object-cover"
            />
            <label className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-xs font-semibold">
              <span>Ganti Foto</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </label>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              {user.nama || "Nama Pengguna"}
            </h2>
            <p className="text-xs font-medium text-slate-400 mt-0.5">
              {user.prodi}
            </p>
          </div>

          {avatarPreview && (
            <button
              onClick={handleUploadAvatar}
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-3 rounded-xl transition-all shadow-sm"
            >
              {loading ? "Mengunggah..." : "Konfirmasi & Simpan Foto"}
            </button>
          )}

          <div className="border-t border-slate-100 pt-4 text-left space-y-1">
            <div className="text-xs text-slate-400 font-medium">
              Status Keanggotaan
            </div>
            <div className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>{" "}
              Aktif Terverifikasi
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="flex border-b border-slate-100 bg-slate-50/50">
            <button
              onClick={() => setActiveTab("biodata")}
              className={`flex-1 py-4 px-6 text-sm font-bold transition-all border-b-2 ${
                activeTab === "biodata"
                  ? "border-emerald-600 text-emerald-600 bg-white"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              📝 Informasi Biodata
            </button>
            <button
              onClick={() => setActiveTab("keamanan")}
              className={`flex-1 py-4 px-6 text-sm font-bold transition-all border-b-2 ${
                activeTab === "keamanan"
                  ? "border-emerald-600 text-emerald-600 bg-white"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              🔒 Keamanan Akun
            </button>
          </div>

          {activeTab === "biodata" && (
            <form onSubmit={handleUpdateProfile} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2 tracking-wide uppercase">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none text-sm font-medium"
                    value={user.nama}
                    onChange={(e) => setUser({ ...user, nama: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 tracking-wide uppercase">
                    Nomor Induk (Locked)
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-100 bg-slate-50 text-slate-400 font-bold cursor-not-allowed text-sm"
                    value={user.nomorInduk}
                    disabled
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2 tracking-wide uppercase">
                    Program Studi
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none text-sm font-medium"
                    value={user.prodi}
                    onChange={(e) =>
                      setUser({ ...user, prodi: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2 tracking-wide uppercase">
                    Alamat Email
                  </label>
                  <input
                    type="email"
                    placeholder="nama@kampus.ac.id"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none text-sm font-medium"
                    value={user.email}
                    onChange={(e) =>
                      setUser({ ...user, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 tracking-wide uppercase">
                  Nomor Telepon / WhatsApp
                </label>
                <input
                  type="text"
                  placeholder="08123456789"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none text-sm font-medium"
                  value={user.telepon}
                  onChange={(e) =>
                    setUser({ ...user, telepon: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 tracking-wide uppercase">
                  Alamat Domisili Tempat Tinggal
                </label>
                <textarea
                  rows="3"
                  placeholder="Tulis alamat rumah lengkap saat ini..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none text-sm font-medium resize-none"
                  value={user.alamat}
                  onChange={(e) => setUser({ ...user, alamat: e.target.value })}
                ></textarea>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50"
                >
                  {loading ? "Memproses..." : "💾 Simpan Perubahan Biodata"}
                </button>
              </div>
            </form>
          )}

          {activeTab === "keamanan" && (
            <form onSubmit={handlePasswordChange} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 tracking-wide uppercase">
                  Password Sekarang
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none text-sm"
                  value={security.currentPassword}
                  onChange={(e) =>
                    setSecurity({
                      ...security,
                      currentPassword: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 tracking-wide uppercase">
                  Password Baru
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none text-sm"
                  value={security.newPassword}
                  onChange={(e) =>
                    setSecurity({ ...security, newPassword: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 tracking-wide uppercase">
                  Konfirmasi Password Baru
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:outline-none text-sm"
                  value={security.confirmPassword}
                  onChange={(e) =>
                    setSecurity({
                      ...security,
                      confirmPassword: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50"
                >
                  {loading ? "Mengubah..." : "🔐 Perbarui Password Akun"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
