import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";                    
import ViewDoctors from "./pages/doctors/ViewDoctors";
import AddDoctor from "./pages/doctors/AddDoctor";
import UpdateDoctor from "./pages/doctors/UpdateDoctor";
import ViewSpecializations from "./pages/specializations/ViewSpecializations";
import ViewTodaysSurgery from "./pages/surgeries/ViewTodaySurgeries";   
import UpdateSurgery from "./pages/surgeries/UpdateSurgery";

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<ViewDoctors />} />
          <Route path="/specializations" element={<ViewSpecializations />} />
          <Route path="/todays-surgery" element={<ViewTodaysSurgery />} />
          <Route path="/add-doctors" element={<AddDoctor />} />
          <Route path="/update-doctor/:id/:name" element={<UpdateDoctor />} />
          <Route path="/update-surgery/:id/:doctorId/:date/:start/:end/:category" element={<UpdateSurgery />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
