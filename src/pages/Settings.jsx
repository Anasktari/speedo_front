import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Settings() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        sounds: false,
    });

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>⚙️ Paramètres</h1>
                    <p>Personnalisez votre expérience</p>
                </div>

                <div className="content-grid">
                    <div className="content-card">
                        <h3>🎨 Apparence</h3>
                        <div className="settings-group">
                            <div className="setting-item">
                                <div className="setting-info">
                                    <h4>Mode sombre</h4>
                                    <p>Activez le mode sombre pour réduire la fatigue oculaire</p>
                                </div>
                                <label className="switch">
                                    <input type="checkbox" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />
                                    <span className="slider"></span>
                                </label>
                            </div>

                            <div className="setting-item">
                                <div className="setting-info">
                                    <h4>Langue</h4>
                                    <p>Sélectionnez votre langue préférée</p>
                                </div>
                                <select className="select-input">
                                    <option>Français</option>
                                    <option>Anglais</option>
                                    <option>Arabe</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="content-card">
                        <h3>🔔 Notifications</h3>
                        <div className="settings-group">
                            {Object.entries(notifications).map(([key, value]) => (
                                <div key={key} className="setting-item">
                                    <div className="setting-info">
                                        <h4>
                                            {key === "email" && "Notifications email"}
                                            {key === "push" && "Notifications push"}
                                            {key === "sounds" && "Sons"}
                                        </h4>
                                        <p>
                                            {key === "email" && "Recevoir des notifications par email"}
                                            {key === "push" && "Recevoir des notifications push"}
                                            {key === "sounds" && "Activer les sons de notification"}
                                        </p>
                                    </div>
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={value}
                                            onChange={(e) =>
                                                setNotifications({
                                                    ...notifications,
                                                    [key]: e.target.checked,
                                                })
                                            }
                                        />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="content-card">
                    <h3>⚠️ Zone de danger</h3>
                    <div className="danger-zone">
                        <div className="danger-item">
                            <div>
                                <h4>Supprimer mon compte</h4>
                                <p>Cette action est irréversible. Toutes vos données seront supprimées.</p>
                            </div>
                            <button className="btn-danger">
                                <i className="fas fa-trash"></i>
                                Supprimer le compte
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
