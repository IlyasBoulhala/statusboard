import { useState } from "react";

function LoginForm({ socket, onJoin }) {
  const [name, setName] = useState("");

  const handleJoin = () => {
    if (!name.trim()) return;

    socket.emit("user:join", { name });
    onJoin(name);
  };

  return (
    <div className="login-page">
      <div className="login-box">
        <div className="logo">S</div>
        <h2>StatusBoard</h2>
        <p>Entrez votre nom pour rejoindre</p>

        <input
          type="text"
          placeholder="Votre nom"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={handleJoin}>Rejoindre →</button>
      </div>
    </div>
  );
}

export default LoginForm;