import { Routes, Route } from "react-router-dom";
import SubmitData from "./SubmitData";

function App() {
  return (
    <Routes>
      <Route path="/submit-data" element={<SubmitData />} />
    </Routes>
  );
}

export default App;
