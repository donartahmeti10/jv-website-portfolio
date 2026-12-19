import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainPage from "./Pages/MainPage";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function App() {

    useEffect(() => {
    Aos.init({
      duration: 1250,
      once: true,
    });
  }, []);

  return (
    <div className="App">
        <Router>
          <Routes>
              <Route path="/" element={<MainPage />} />
          </Routes>
        </Router>
    </div>
  );
}

export default App;