import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getCurrentUser } from "../auth/auth";

export default function Profile() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [user, setUser] = useState(getCurrentUser());

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>👤 Mon Profil</h1>
                    <p>Gérez vos informations personnelles</p>
                </div>

                <div className="content-grid">
                    <div className="content-card">
                        <div className="profile-header">
                            <div className="profile-avatar">{user?.name?.charAt(0) || "U"}</div>
                            <div className="profile-info">
                                <h2>{user?.name}</h2>
                                <p className="profile-email">{user?.email}</p>
                                <span className="profile-role">
                                    {user?.role === "admin" && "👑 Administrateur"}
                                    {user?.role === "shipper" && "📦 Expéditeur"}
                                    {user?.role === "driver" && "🚚 Livreur"}
                                </span>
                            </div>
                        </div>

                        <form className="profile-form">
                            <div className="form-group">
                                <label>Nom complet</label>
                                <input type="text" defaultValue={user?.name} />
                            </div>

                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" defaultValue={user?.email} />
                            </div>

                            <div className="form-group">
                                <label>Téléphone</label>
                                <input type="tel" placeholder="+216 XX XXX XXX" />
                            </div>

                            <div className="form-group">
                                <label>Adresse</label>
                                <textarea placeholder="Votre adresse"></textarea>
                            </div>

                            <button type="submit" className="btn-primary">
                                <i className="fas fa-save"></i>
                                Enregistrer les modifications
                            </button>
                        </form>
                    </div>

                    <div className="content-card">
                        <h3>🔐 Sécurité</h3>
                        <div className="security-section">
                            <div className="security-item">
                                <div className="security-info">
                                    <h4>Mot de passe</h4>
                                    <p>Dernière modification il y a 30 jours</p>
                                </div>
                                <button className="btn-secondary">Modifier</button>
                            </div>

                            <div className="security-item">
                                <div className="security-info">
                                    <h4>Authentification à deux facteurs</h4>
                                    <p>Non activée</p>
                                </div>
                                <button className="btn-secondary">Activer</button>
                            </div>

                            <div className="security-item">
                                <div className="security-info">
                                    <h4>Sessions actives</h4>
                                    <p>1 appareil connecté</p>
                                </div>
                                <button className="btn-secondary">Voir</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
