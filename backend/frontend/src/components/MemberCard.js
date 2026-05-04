function MemberCard({ member, socket, currentName }) {
  const isMe = member.name === currentName;

  const changeStatus = (status) => {
    socket.emit("status:change", { status });
  };

  return (
    <div className="member-card">
      <div className="member-top">
        <div className="avatar">{member.name.substring(0, 2).toUpperCase()}</div>

        <div>
          <h3>{member.name}</h3>
          <p>{isMe ? "Vous" : "Membre"}</p>
        </div>

        {isMe && <span className="you">vous</span>}
      </div>

      <span className={`status ${member.status.replace(" ", "-").toLowerCase()}`}>
        ● {member.status}
      </span>

      {isMe && (
        <div className="buttons">
          <button onClick={() => changeStatus("En ligne")}>En ligne</button>
          <button onClick={() => changeStatus("Absent")}>Absent</button>
          <button onClick={() => changeStatus("Occupé")}>Occupé</button>
        </div>
      )}
    </div>
  );
}

export default MemberCard;