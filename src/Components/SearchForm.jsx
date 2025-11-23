import { useState } from "react";

function SearchForm({ search }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (from==="" || to==="" || date==="") 
        return alert("Enter all the fields or not ride 😏");
    search({ from, to, date });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
      <div>
        <label style={{color:"white"}}>From: </label>
        <input  value={from} onChange={(e) => setFrom(e.target.value)} />
      </div>

      <div>
        <label style={{color:"white"}}>To: </label>
        <input value={to} onChange={(e) => setTo(e.target.value)} />
      </div>

      <div>
        <label style={{color:"white"}}>Date: </label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <button type="submit" style={{ marginTop: 10 }}>Search Trains</button>
    </form>
  );
}

export default SearchForm;
