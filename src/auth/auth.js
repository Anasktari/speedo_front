const users = {
    "admin@speedo.tn": {
        password: "Admin@2025",
        role: "admin",
        name: "Admin Principal",
        email: "admin@speedo.tn",
    },
    "shipper@speedo.tn": {
        password: "Speedo@2025",
        role: "shipper",
        name: "Expéditeur Test",
        email: "shipper@speedo.tn",
    },
    "driver@speedo.tn": {
        password: "Driver@2025",
        role: "driver",
        name: "Livreur Test",
        email: "driver@speedo.tn",
    },
};

export function login(email, password) {
    const user = users[email];

    if (user && user.password === password) {
        const authData = {
            ...user,
            timestamp: Date.now(),
        };

        localStorage.setItem("authData", JSON.stringify(authData));
        return user.role;
    }

    return null;
}

export function logout() {
    localStorage.removeItem("authData");
}

export function isAuth() {
    const authData = localStorage.getItem("authData");
    if (!authData) return false;

    try {
        const data = JSON.parse(authData);
        // Session valid for 8 hours
        const SESSION_TIMEOUT = 8 * 60 * 60 * 1000;
        return Date.now() - data.timestamp < SESSION_TIMEOUT;
    } catch {
        return false;
    }
}

export function getRole() {
    const authData = localStorage.getItem("authData");
    if (!authData) return null;

    try {
        const data = JSON.parse(authData);
        return data.role;
    } catch {
        return null;
    }
}

export function getCurrentUser() {
    const authData = localStorage.getItem("authData");
    if (!authData) return null;

    try {
        return JSON.parse(authData);
    } catch {
        return null;
    }
}
