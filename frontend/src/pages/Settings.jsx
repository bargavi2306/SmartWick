import { useEffect, useState } from "react";
import "../styles/Settings.css";

function Settings() {
  const [settings, setSettings] = useState({
    businessName: "The Candle Tales",
    appName: "SmartWick",
    tagline: "Every Flame Tells a Tale.",
    phone: "",
    email: "thecandletales@gmail.com",
    theme: "Luxury Beige",
    logo: "",
  });

  useEffect(() => {
    const savedSettings = JSON.parse(localStorage.getItem("settings"));

    if (savedSettings) {
      setSettings(savedSettings);
    }
  }, []);

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.includes("jpeg") && !file.type.includes("jpg")) {
      alert("Please upload only JPG image");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setSettings({
        ...settings,
        logo: reader.result,
      });
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("settings", JSON.stringify(settings));
    alert("Settings saved successfully!");
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage business information and branding</p>
      </div>

      <form className="settings-card" onSubmit={handleSubmit}>
        <div className="logo-section">
          <div className="logo-preview">
            {settings.logo ? (
              <img src={settings.logo} alt="Business Logo" />
            ) : (
              <span>No Logo</span>
            )}
          </div>

          <div>
            <label>Upload Logo JPG</label>
            <input type="file" accept=".jpg,.jpeg" onChange={handleLogoUpload} />
          </div>
        </div>

        <div className="settings-grid">
          <div className="settings-group">
            <label>Business Name</label>
            <input
              type="text"
              name="businessName"
              value={settings.businessName}
              onChange={handleChange}
            />
          </div>

          <div className="settings-group">
            <label>App Name</label>
            <input
              type="text"
              name="appName"
              value={settings.appName}
              onChange={handleChange}
            />
          </div>

          <div className="settings-group">
            <label>Tagline</label>
            <input
              type="text"
              name="tagline"
              value={settings.tagline}
              onChange={handleChange}
            />
          </div>

          <div className="settings-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              placeholder="Enter phone number"
              value={settings.phone}
              onChange={handleChange}
            />
          </div>

          <div className="settings-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={settings.email}
              onChange={handleChange}
            />
          </div>

          <div className="settings-group">
            <label>Theme</label>
            <input
              type="text"
              name="theme"
              value={settings.theme}
              readOnly
            />
          </div>
        </div>

        <button type="submit" className="save-settings-btn">
          Save Settings
        </button>
      </form>
    </div>
  );
}

export default Settings;