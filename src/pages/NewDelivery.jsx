import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../index.css";

export default function NewDelivery() {
    return (
        <div className="app-container">
            <Navbar />
            <Sidebar role="shipper" />
            <div className="content">
                <h1>➕ Nouvelle Livraison</h1>
                <p>Page en développement...</p>
            </div>
        </div>
    );
}
