import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Schedule() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const schedule = [
        { day: "Lundi", date: "15 Jan", slots: ["08:00-12:00", "14:00-18:00"] },
        { day: "Mardi", date: "16 Jan", slots: ["08:00-12:00"] },
        { day: "Mercredi", date: "17 Jan", slots: ["08:00-12:00", "14:00-18:00"] },
        { day: "Jeudi", date: "18 Jan", slots: ["08:00-12:00"] },
        { day: "Vendredi", date: "19 Jan", slots: ["08:00-12:00", "14:00-18:00"] },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>📅 Planning</h1>
                    <p>Gérez vos horaires de travail</p>
                    <button className="btn-primary">
                        <i className="fas fa-plus"></i>
                        Ajouter un créneau
                    </button>
                </div>

                <div className="content-grid">
                    <div className="content-card">
                        <h3>🗓️ Semaine du 15 Janvier</h3>
                        <div className="schedule-grid">
                            {schedule.map((day, index) => (
                                <div key={index} className="schedule-day">
                                    <div className="day-header">
                                        <h4>{day.day}</h4>
                                        <span className="day-date">{day.date}</span>
                                    </div>
                                    <div className="day-slots">
                                        {day.slots.map((slot, slotIndex) => (
                                            <div key={slotIndex} className="time-slot">
                                                {slot}
                                                <button className="slot-remove">
                                                    <i className="fas fa-times"></i>
                                                </button>
                                            </div>
                                        ))}
                                        <button className="add-slot">
                                            <i className="fas fa-plus"></i>
                                            Ajouter
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="content-card">
                        <h3>📊 Statistiques</h3>
                        <div className="schedule-stats">
                            <div className="stat-item">
                                <div className="stat-label">Heures cette semaine</div>
                                <div className="stat-value">40h</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-label">Jours de travail</div>
                                <div className="stat-value">5 jours</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-label">Créneaux disponibles</div>
                                <div className="stat-value">8 créneaux</div>
                            </div>
                        </div>

                        <div className="availability">
                            <h4>Disponibilités</h4>
                            <div className="availability-grid">
                                <div className="availability-item">
                                    <span className="availability-day">Lun</span>
                                    <span className="availability-status available">Disponible</span>
                                </div>
                                <div className="availability-item">
                                    <span className="availability-day">Mar</span>
                                    <span className="availability-status available">Disponible</span>
                                </div>
                                <div className="availability-item">
                                    <span className="availability-day">Mer</span>
                                    <span className="availability-status available">Disponible</span>
                                </div>
                                <div className="availability-item">
                                    <span className="availability-day">Jeu</span>
                                    <span className="availability-status unavailable">Indisponible</span>
                                </div>
                                <div className="availability-item">
                                    <span className="availability-day">Ven</span>
                                    <span className="availability-status available">Disponible</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
