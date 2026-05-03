import React, { useEffect, useState } from "react";
import background from "./assets/background.png";
import close3 from "./assets/close2.png";
import slimey from "./assets/slimey.gif";

function Home() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        // Setiap detik berkurang, kita tambahkan 1 detik ke data Analysis
        // Kita hanya hitung jika bukan masa 'Break' (opsional)
        if (!isBreak) {
          const currentSeconds = Number(localStorage.getItem("totalSeconds") || 0);
          localStorage.setItem("totalSeconds", (currentSeconds + 1).toString());
        }
        
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, isBreak]);

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${secs}`;
  };

  const getAnalysisData = () => {
    const totalSecs = Number(localStorage.getItem("totalSeconds") || 0);
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    return { h, m, s };
  };

  const handleClick = () => {
    if (!isRunning) {
      setIsRunning(true);
    } else {
      setIsRunning(false);
      setTimeLeft(isBreak ? 5 * 60 : 25 * 60);
    }
  };

  const handleSwitch = (breakMode: boolean) => {
    setIsBreak(breakMode);
    setIsRunning(false);
    setTimeLeft(breakMode ? 5 * 60 : 25 * 60);
  };

  const handleExitApp = () => {
    window.close();
  };
  
  // TAMPILAN HALAMAN ANALYSIS
 if (showAnalysis) {
  const { h, m, s } = getAnalysisData();
  return (
    <div className="homeContainer" style={{ backgroundImage: `url(${background})` }}>
      <button className="closeButton" onClick={handleExitApp}>
          <img src={close3} alt="close" />
        </button>
      
      <div className="homeContent">
        <h1 className="homeTimer analysisTimer">
          {h}h {m}m {s}s
        </h1>
        <p className="analysisLabel">TOTAL TIME SPENT</p>
        <button className="homeButton" onClick={() => setShowAnalysis(false)}>
          BACK
        </button>
      </div>
    </div>
  );
}
  return (
    <div className="homeContainer" style={{ backgroundImage: `url(${background})` }}>
      <img src={slimey} alt="slime" className="slimey" />
      <button className="closeButton" onClick={handleExitApp} style={{ position: 'absolute', zIndex: 9999 }}>
          <img src={close3} alt="close" />
       </button>

      <div className="homeContent">
        <div className="homeControls">
          <button className="imageButton" onClick={() => handleSwitch(false)}>Work</button>
          <button className="imageButton" onClick={() => handleSwitch(true)}>Break</button>
          <button className="imageButton" onClick={() => setShowAnalysis(true)}>Total</button>
        </div>

        <h1 className="homeTimer">{formatTime(timeLeft)}</h1>

        <button className="homeButton" onClick={handleClick}>
          {isRunning ? "Stop" : "Start"}
        </button>
      </div>
    </div>
  );
}

export default Home;