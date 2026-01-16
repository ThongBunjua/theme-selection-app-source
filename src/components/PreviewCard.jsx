import { useSettings } from "../context/SettingsContext";

export default function PreviewCard() {
  const { theme, language } = useSettings();

  return (
    <div 
      style={{ 
        padding: "20px", 
        border: "2px dashed", 
        borderRadius: "8px",
        backgroundColor: theme === "light" ? "#f9f9f9" : "#333",
        color: theme === "light" ? "#000" : "#fff"
      }}
    >
      <h3>Preview Status</h3>
      <p><strong>Current Theme:</strong> {theme}</p>
      <p><strong>Current Language:</strong> {language}</p>
      
      <p style={{ marginTop: "20px", fontStyle: "italic" }}>
        {language === "en" 
          ? "This is your preference preview." 
          : "นี่คือหน้าตัวอย่างการตั้งค่า"}
      </p>
    </div>
  );
}