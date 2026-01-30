import TopBar from "./TopBar";
import WatchList from "./WatchList";
import Menu from "./Menu";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <TopBar />
      <div style={{ display: "flex" }}>
        <WatchList />
        <div style={{ flex: 1, padding: "20px" }}>
          <Outlet />
        </div>
      </div>
      <Menu />
    </>
  );
};

export default Layout;