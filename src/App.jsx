import { useState } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import RepoChart from "./components/RepoChart";

function App() {
  const [user, setUser] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [theme, setTheme] = useState("light");
  const [error, setError] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // ⚡ Hızlandırılmış handleSearch fonksiyonu
  const handleSearch = async (username) => {
    setHasSearched(true);
    setUser(null);
    setChartData([]);

    try {
      // 1️⃣ Kullanıcı bilgisi öncelikli
      const userRes = await axios.get(`https://api.github.com/users/${username}`);
      setUser(userRes.data); // kullanıcı hemen gösterilir

      // 2️⃣ Repos verisi arka planda işlenir
      const repoRes = await axios.get(`https://api.github.com/users/${username}/repos`);
      const languageCount = {};

      repoRes.data.forEach((repo) => {
        if (repo.language) {
          languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
        }
      });

      const chartReady = Object.entries(languageCount).map(([name, value]) => ({
        name,
        value,
      }));

      setChartData(chartReady); // chart en son render edilir
    } catch (err) {
      setError("Kullanıcı bulunamadı veya API hatası!");
      setShowErrorModal(true);
      setUser(null);
      setChartData([]);
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const handleModalClose = () => {
    setShowErrorModal(false);
    window.location.reload();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "var(--bg-color)",
        color: "var(--text-color)",
        transition: "all 0.3s",
        padding: "0 10px",
        boxSizing: "border-box",
      }}
    >
      {/* Dark/Light Mode */}
      <button
        onClick={toggleTheme}
        style={{
          position: "fixed",
          top: "50px",
          right: "80px",
          backgroundColor: "var(--card-bg)",
          color: "var(--text-color)",
          border: "1px solid var(--border-color)",
          borderRadius: "8px",
          padding: "8px 14px",
          zIndex: 100,
          fontWeight: "bold",
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
        }}
      >
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>

      {/* Ana İçerik */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: hasSearched ? "flex-start" : "center",
          minHeight: "100vh",
          paddingTop: hasSearched ? "50px" : "0",
          transition: "all 0.5s ease",
          width: "100%",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: hasSearched ? "20px" : "0",
            fontSize: "40px",
          }}
        >
          🐙 GitHub Kullanıcı Görselleştirici
        </h1>

        {/* Arama Alanı */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            width: "100%",
            maxWidth: "400px",
          }}
        >
          <SearchBar
            onSearch={handleSearch}
            style={{
              width: "100%",
              fontSize: "16px",
              fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1px solid var(--border-color)",
            }}
          />
        </div>

        {/* Kullanıcı Bilgisi */}
        {user && (
          <div
            className="card"
            style={{
              padding: "20px",
              marginTop: "20px",
              width: "100%",
              maxWidth: "600px",
              boxSizing: "border-box",
            }}
          >
            <UserCard user={user} />
          </div>
        )}

        {/* Repo Chart */}
        {chartData.length > 0 && (
          <div
            className="card"
            style={{
              padding: "20px",
              marginTop: "20px",
              width: "100%",
              maxWidth: "600px",
              boxSizing: "border-box",
            }}
          >
            <RepoChart key={theme} data={chartData} theme={theme} />
          </div>
        )}
      </div>

      {/* Hata Modal */}
      {showErrorModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "10px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              backgroundColor: "var(--card-bg)",
              color: "var(--text-color)",
              padding: "30px",
              borderRadius: "12px",
              textAlign: "center",
              width: "100%",
              maxWidth: "320px",
              boxSizing: "border-box",
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
            }}
          >
            <p style={{ marginBottom: "20px", fontWeight: "bold" }}>{error}</p>
            <button
              onClick={handleModalClose}
              style={{
                padding: "8px 20px",
                borderRadius: "8px",
                backgroundColor: "#2da44e",
                color: "white",
                fontWeight: "bold",
                border: "none",
                cursor: "pointer",
                width: "100%",
              }}
            >
              Tamam
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
