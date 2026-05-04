const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

let members = {};
let history = [];

function getMembersList() {
  return Object.values(members);
}

function getCounts() {
  const list = getMembersList();

  return {
    online: list.filter((m) => m.status === "En ligne").length,
    absent: list.filter((m) => m.status === "Absent").length,
    busy: list.filter((m) => m.status === "Occupé").length,
    total: list.length
  };
}

function emitUpdate() {
  io.emit("members:update", {
    members: getMembersList(),
    history,
    counts: getCounts()
  });
}

io.on("connection", (socket) => {
  console.log("Socket connecté :", socket.id);

  socket.on("user:join", ({ name }) => {
    if (!name || !name.trim()) return;

    members[socket.id] = {
      id: socket.id,
      name: name.trim(),
      status: "En ligne"
    };

    history.push({
      text: `${name} a rejoint le board`,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    });

    emitUpdate();
  });

  socket.on("status:change", ({ status }) => {
    if (!members[socket.id]) return;

    members[socket.id].status = status;

    history.push({
      text: `${members[socket.id].name} → ${status}`,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    });

    emitUpdate();
  });

  socket.on("disconnect", () => {
    if (members[socket.id]) {
      history.push({
        text: `${members[socket.id].name} a quitté le board`,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })
      });

      delete members[socket.id];
      emitUpdate();
    }
  });
});

server.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});