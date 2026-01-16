import { SettingsProvider, useSettings } from "./context/SettingsContext";
import Header from "./components/Header";
import SettingsPanel from "./components/SettingsPanel";
import PreviewCard from "./components/PreviewCard";
import "./App.css";

function MainContent() {
  const { theme } = useSettings();
  
  return (
    <div className={`app-container ${theme}`}>
      <div className="content-box">
        <Header />
        <SettingsPanel />
        <PreviewCard />
      </div>
    </div>
  );
}

function App() {
  return (
    <SettingsProvider>
      <MainContent />
    </SettingsProvider>
  );
}

export default App;