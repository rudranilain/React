

function TrainList({ trains, onSelectTrain }) {
  return (
    <div style={{ marginTop: 30 }}>
      <h3>Available Trains</h3>
      {trains.map((train) => (
        <div
          key={train.id}
          style={{
            border: "2px solid #e5d4d412",
            padding: 10,
            marginBottom: 10,
            borderRadius: 4,
            backgroundColor: "#e5d4d43b",
          }}
        >
          <h4 style={{color:"red"}}>{train.name}</h4>
          <p style={{color:"white"}}>Time: {train.time}</p>
          <p style={{color:"white"}}>Seats Left: {train.seats}</p>
          <button onClick={() => onSelectTrain(train)}>Book</button>
        </div>
      ))}
    </div>
  );
}

export default TrainList;
