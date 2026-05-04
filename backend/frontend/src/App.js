import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import LoginForm from "./components/LoginForm";
import StatusBoard from "./components/StatusBoard";

const socket = io("https://statusboard-pbu0.onrender.com");

function App() {
  const [name, setName] = useState("");
  const [members, setMembers] = useState([]);
  const [history, setHistory] = useState([]);
  const [counts, setCounts] = useState({
    online: 0,
    absent: 0,
    busy: 0,
    total: 0
  });

  useEffect(() => {
    socket.on("members:update", (data) => {
      setMembers(data.members);
      setHistory(data.history);
      setCounts(data.counts);
    });

    return () => {
      socket.off("members:update");
    };
  }, []);

  if (!name) {
    return <LoginForm socket={socket} onJoin={setName} />;
  }

  return (
    <StatusBoard
      name={name}
      socket={socket}
      members={members}
      history={history}
      counts={counts}
    />
  );
}

export default App;