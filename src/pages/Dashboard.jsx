import "../index.css";
export default function Dashboard() {
    return (
        <div style={{ padding: "2rem" }}>
            <h1 className="hero">Speedo Delivery Dashboard</h1>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "1.5rem",
                    marginTop: "2rem",
                }}
            >
                <div className="card reveal" style={{ animationDelay: "0.1s" }}>
                    <h3>📦 Colis en cours</h3>
                    <p style={{ fontSize: "2rem", fontWeight: "bold" }}>124</p>
                </div>

                <div className="card reveal" style={{ animationDelay: "0.2s" }}>
                    <h3>🚚 Livraisons aujourd’hui</h3>
                    <p style={{ fontSize: "2rem", fontWeight: "bold" }}>38</p>
                </div>

                <div className="card reveal" style={{ animationDelay: "0.3s" }}>
                    <h3>💰 Paiements validés</h3>
                    <p style={{ fontSize: "2rem", fontWeight: "bold" }}>12 450 DT</p>
                </div>

                <div className="card reveal" style={{ animationDelay: "0.4s" }}>
                    <h3>📍 Suivi GPS actif</h3>
                    <p style={{ fontSize: "2rem", fontWeight: "bold" }}>Oui</p>
                </div>
            </div>

            <div style={{ marginTop: "3rem" }}>
                <h2 style={{ marginBottom: "1rem" }}>Dernières livraisons</h2>

                <div className="card reveal" style={{ animationDelay: "0.5s" }}>
                    🚚 SPD-2045 — Tunis → Ariana — 15 DT
                </div>

                <div className="card reveal" style={{ animationDelay: "0.6s", marginTop: "1rem" }}>
                    🚚 SPD-2046 — Sfax → Gabès — 25 DT
                </div>

                <div className="card reveal" style={{ animationDelay: "0.7s", marginTop: "1rem" }}>
                    🚚 SPD-2047 — Nabeul → Tunis — 10 DT
                </div>
            </div>
        </div>
    );
}
