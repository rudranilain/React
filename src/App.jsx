import  { useState } from "react";
import SearchForm from "./Components/SearchForm";
import TrainList from "./Components/TrainList";
import BookingModal from "./Components/BookingModal";
import  trainpic from "./Background/pic3.jpg"
import "./App.css"
function App() {
  const [searchData, setSearchData] = useState(null);
  const [selectedTrain, setSelectedTrain] = useState(null);

  const trains = [
    { id: 1, name: "Express 101", time: "10:00 AM", seats: 20 },
    { id: 2, name: "SuperFast 202", time: "2:00 PM", seats: 15 },
    { id: 3, name: "Metro 303", time: "6:00 PM", seats: 12 },
  ];

  return (
    <div
  style={{
    backgroundImage: `url(${trainpic})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "40px",
  }}
>

    <div  style={{padding:"100%", width:"100%", fontFamily: "serif" }}>
      <h2 style={{color:"white"}}>🚆 Railway Train Booking</h2>
      <SearchForm search={(data) => setSearchData(data)} />    
      {searchData && (
        <TrainList trains={trains} onSelectTrain={(train) => setSelectedTrain(train)} />
      )}     
      {selectedTrain && (
        <BookingModal
          train={selectedTrain}
          onClose={() => setSelectedTrain(null)}
        />
      )}
    </div>
    </div>
  );
}

export default App;
