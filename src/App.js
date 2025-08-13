import React from "react";

// Toggle
const useTailwind = true;

// Static imports
import Header from "./components/Header";
import HeaderTailwind from "./components/HeaderTailwind";
import Sidebar from "./components/Sidebar";
import SidebarTailwind from "./components/SidebarTailwind";
import MainContent from "./components/MainContent";
import MainContentTailwind from "./components/MainContentTailwind";

// Static CSS imports
import "./Layout.css";
import "./LayoutTailwind.css";

function App() {
  const HeaderComponent = useTailwind ? HeaderTailwind : Header;
  const SidebarComponent = useTailwind ? SidebarTailwind : Sidebar;
  const MainContentComponent = useTailwind ? MainContentTailwind : MainContent;

  return (
    <div className="app">
      <HeaderComponent />
      <div className="main-layout">
        <SidebarComponent />
        <MainContentComponent />
      </div>
    </div>
  );
}

export default App;
