import { Navigate, useLocation } from "react-router-dom";
import { isAuth, getRole } from "./auth";

export default function ProtectedRoute({ children, role }) {
    const location = useLocation();

    // Check if user is authenticated
    if (!isAuth()) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Check role if required
    if (role) {
        const userRole = getRole();
        if (userRole !== role) {
            // Redirect to user's dashboard
            return <Navigate to={`/${userRole}`} replace />;
        }
    }

    return children;
}
