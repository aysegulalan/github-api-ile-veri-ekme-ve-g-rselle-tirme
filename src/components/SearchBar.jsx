import { useState } from "react";

function SearchBar({ onSearch }) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() === "") return;
    onSearch(username);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        flexWrap: "wrap", // mobilde alt alta geçmesi için
        marginTop: "40px",
        width: "100%",
        maxWidth: "400px",
        margin: "40px auto 0 auto",
      }}
    >
      <input
        type="text"
        placeholder="GitHub kullanıcı adı gir..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          flex: "1 1 200px", // esnek genişlik
          padding: "12px 15px",
          borderRadius: "10px",
          border: "1px solid var(--border-color)",
          fontSize: "18px",
          backgroundColor: "var(--card-bg)",
          color: "var(--text-color)",
        }}
      />
      <button
        type="submit"
        style={{
          padding: "12px 20px",
          borderRadius: "10px",
          backgroundColor: "#2da44e",
          border: "none",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
          flex: "0 0 auto",
        }}
      >
        Ara
      </button>
    </form>
  );
}

export default SearchBar;
