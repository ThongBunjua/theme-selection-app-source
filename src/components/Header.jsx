import { useSettings } from "../context/SettingsContext";

export default function Header() {
  const { language } = useSettings();

  return (
    <header style={{ marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
      <h1>
        {language === "en" ? "Welcome" : "ยินดีต้อนรับ"}
      </h1>
    </header>
  );
}