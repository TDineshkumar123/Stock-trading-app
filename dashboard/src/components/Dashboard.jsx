import { useEffect, useState } from "react";
import WatchList from "./WatchList";
import Summary from "./Summary";
import "./Dashboard.css";

const Dashboard = () => {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("username");
    setUsername(name);
  }, []);

  return (
    <div className="dashboard">
      <WatchList />
      <div className="main">
        <h2>Hi, {username} 👋</h2>
        <Summary />
      </div>
    </div>
  );
};

export default Dashboard;