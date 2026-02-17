import Sidebar from "../components/Sidebar";
import BottomBar from "../components/BottomBar";

function MainLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">{children}</main>

      <BottomBar />
    </div>
  );
}

export default MainLayout;
