

function BookingModal({ train, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 6,
          width: 300,
          textAlign: "center",
        }}
      >
        <h3>Booking Confirmed!</h3>
        <p><b>Train:</b> {train.name}</p>
        <p><b>Time:</b> {train.time}</p>
        <button onClick={onClose} style={{ marginTop: 10 }}>Close</button>
      </div>
    </div>
  );
}

export default BookingModal;
