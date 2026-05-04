import MemberCard from "./MemberCard";

function StatusBoard({ name, socket, members, history, counts }) {
  return (
    <div className="app">
      <header>
        <div className="brand">
          <div className="small-logo">S</div>
          <h1>StatusBoard</h1>
          <span>{counts.total} en ligne</span>
        </div>

        <p>Connecté : {name}</p>
      </header>

      <main>
        <aside>
          <h3>STATUS</h3>

          <div className="stat online">
            <span>● En ligne</span>
            <b>{counts.online}</b>
          </div>

          <div className="stat absent">
            <span>● Absent</span>
            <b>{counts.absent}</b>
          </div>

          <div className="stat busy">
            <span>● Occupé</span>
            <b>{counts.busy}</b>
          </div>
        </aside>

        <section className="content">
          <h2>Membres connectés</h2>

          <div className="grid">
            {members.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                socket={socket}
                currentName={name}
              />
            ))}
          </div>

          <h2>Historique des événements</h2>

          <div className="history">
            {history.map((event, index) => (
              <div className="event" key={index}>
                <span>● {event.text}</span>
                <small>{event.time}</small>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <span>● Socket.io connecté</span>
        <span>ws://localhost:3001</span>
      </footer>
    </div>
  );
}

export default StatusBoard;