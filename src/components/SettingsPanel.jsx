import { useSettings } from "../context/SettingsContext";

export default function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } = useSettings();

  return (
    <div style={{ padding: "20px", border: "1px solid gray", borderRadius: "8px", marginBottom: "20px" }}>
      <h3>Settings / ตั้งค่า</h3>
      
      {/* Theme Selector */}
      <div style={{ marginBottom: "10px" }}>
        <span style={{ marginRight: "10px" }}>Theme:</span>
        <button 
          onClick={() => setTheme("light")} 
          disabled={theme === "light"}
        >
          Light
        </button>
        <button 
          onClick={() => setTheme("dark")} 
          disabled={theme === "dark"}
          style={{ marginLeft: "5px" }}
        >
          Dark
        </button>
      </div>

      {/* Language Selector */}
      <div style={{ marginBottom: "10px" }}>
        <span style={{ marginRight: "10px" }}>Language:</span>
        <button 
          onClick={() => setLanguage("en")} 
          disabled={language === "en"}
        >
          EN
        </button>
        <button 
          onClick={() => setLanguage("th")} 
          disabled={language === "th"}
          style={{ marginLeft: "5px" }}
        >
          TH
        </button>
      </div>

      <hr />
      
      {/* Reset Button */}
      <button 
        onClick={resetSettings}
        style={{ backgroundColor: "red", color: "white", border: "none", padding: "8px 16px" }}
      >
        Reset to Default
      </button>
    </div>
  );
}