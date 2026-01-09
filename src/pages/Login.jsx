import { useState } from "react";
import { login } from "../auth/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 500));

        const role = login(email, password);

        if (!role) {
            setError("Email ou mot de passe incorrect");
            setIsLoading(false);
            return;
        }

        navigate(`/${role}`);
    };

    const demoAccounts = [
        { role: "Admin", email: "admin@speedo.tn", password: "Admin@2025", color: "#e74c3c" },
        { role: "Shipper", email: "shipper@speedo.tn", password: "Speedo@2025", color: "#3498db" },
        { role: "Driver", email: "driver@speedo.tn", password: "Driver@2025", color: "#2ecc71" },
    ];

    const handleDemoLogin = (demoEmail, demoPassword) => {
        setEmail(demoEmail);
        setPassword(demoPassword);

        setTimeout(() => {
            const role = login(demoEmail, demoPassword);
            if (role) navigate(`/${role}`);
        }, 300);
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <div className="login-header">
                    <div className="logo-circle">
                        <i className="fas fa-shipping-fast"></i>
                    </div>
                    <h1>Speedo Delivery</h1>
                    <p>Plateforme de gestion de livraisons</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    {error && (
                        <div className="error-message">
                            <i className="fas fa-exclamation-circle"></i>
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label>
                            <i className="fas fa-envelope"></i>
                            Email
                        </label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email.com" required />
                    </div>

                    <div className="form-group">
                        <label>
                            <i className="fas fa-lock"></i>
                            Mot de passe
                        </label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
                    </div>

                    <button type="submit" className="login-btn" disabled={isLoading}>
                        {isLoading ? (
                            <>
                                <i className="fas fa-spinner fa-spin"></i>
                                Connexion...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-sign-in-alt"></i>
                                Se connecter
                            </>
                        )}
                    </button>

                    <div className="separator">
                        <span>ou</span>
                    </div>

                    <div className="demo-section">
                        <h4>
                            <i className="fas fa-flask"></i> Mode Démo
                        </h4>
                        <div className="demo-accounts">
                            {demoAccounts.map((account, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    className="demo-account-btn"
                                    style={{ borderLeftColor: account.color }}
                                    onClick={() => handleDemoLogin(account.email, account.password)}
                                >
                                    <div className="demo-account-icon">
                                        {account.role === "Admin" && <i className="fas fa-user-shield"></i>}
                                        {account.role === "Shipper" && <i className="fas fa-box"></i>}
                                        {account.role === "Driver" && <i className="fas fa-truck"></i>}
                                    </div>
                                    <div className="demo-account-info">
                                        <strong>{account.role}</strong>
                                        <small>{account.email}</small>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </form>

                <div className="login-footer">
                    <p>© 2024 Speedo Delivery. Tous droits réservés.</p>
                </div>
            </div>
        </div>
    );
}
