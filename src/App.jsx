import { useState } from 'react';
import './App.css';
import BanList from "./components/BanList";
import History from "./components/History";
import ItemDisplay from "./components/ItemDisplay";

const ACCESS_KEY = import.meta.env.VITE_DOG_API_KEY;

function App() {
  const [banList, setBanList] = useState([]);
  const [history, setHistory] = useState([]);

  const addToBanList = (item) => {
    setBanList([...banList, item]);
  };

  const addToHistory = (item) => {
    setHistory([...history, item]);
  };

  return (
    <div className="app-container">
      <h1>James Levi Z23677798</h1>
      <div className="content">
        <div className="history-section">
          <History history={history} />
        </div>
        <div className="item-display-section">
          <ItemDisplay accessKey={ACCESS_KEY} banList={banList} addToBanList={addToBanList} addToHistory={addToHistory} />
        </div>
        <div className="ban-list-section">
          <BanList banList={banList} />
        </div>
      </div>
    </div>
  );
}

export default App;
