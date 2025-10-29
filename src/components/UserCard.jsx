function UserCard({ user }) {
  return (
    <div style={{ textAlign: "center" }}>
      <img
        src={user.avatar_url}
        alt={user.login}
        style={{
          width: "130px",
          borderRadius: "50%",
          border: "3px solid var(--border-color)",
          marginBottom: "10px",
        }}
      />
      <h2>{user.name || user.login}</h2>
      <p style={{ opacity: 0.8 }}>{user.bio || "Biyografi bulunamadı."}</p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          marginTop: "15px",
          fontSize: "15px",
        }}
      >
        <span>👥 Takipçi: {user.followers}</span>
        <span>➡️ Takip Edilen: {user.following}</span>
        <span>📦 Repo: {user.public_repos}</span>
      </div>
    </div>
  );
}

export default UserCard;
