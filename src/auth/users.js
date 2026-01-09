// src/auth/users.js

export const users = [
    {
        id: 1,
        email: "admin@speedo.tn",
        password: "Admin@2025",
        role: "admin",
        name: "Admin Principal",
        phone: "+216 12 345 678",
        address: "Siège Social, Tunis",
        createdAt: "2024-01-15",
        status: "active",
    },
    {
        id: 2,
        email: "shipper@speedo.tn",
        password: "Speedo@2025",
        role: "shipper",
        name: "Mohamed Ali",
        phone: "+216 23 456 789",
        address: "15 Rue de la République, Tunis",
        createdAt: "2024-02-20",
        status: "active",
    },
    {
        id: 3,
        email: "driver@speedo.tn",
        password: "Driver@2025",
        role: "driver",
        name: "Ali Ben Salem",
        phone: "+216 34 567 890",
        address: "45 Avenue Habib Bourguiba",
        createdAt: "2024-03-10",
        status: "active",
        vehicle: "Peugeot Partner",
        plate: "205TU1234",
    },
    {
        id: 4,
        email: "admin2@speedo.tn",
        password: "Admin2@2025",
        role: "admin",
        name: "Sarah Ben Ahmed",
        phone: "+216 45 678 901",
        address: "Ariana, Tunis",
        createdAt: "2024-01-20",
        status: "active",
    },
    {
        id: 5,
        email: "shipper2@speedo.tn",
        password: "Shipper2@2025",
        role: "shipper",
        name: "Karim Jlassi",
        phone: "+216 56 789 012",
        address: "Lac 1, Tunis",
        createdAt: "2024-02-25",
        status: "active",
        company: "Tech Import",
    },
    {
        id: 6,
        email: "driver2@speedo.tn",
        password: "Driver2@2025",
        role: "driver",
        name: "Sami Karray",
        phone: "+216 67 890 123",
        address: "Le Bardo, Tunis",
        createdAt: "2024-03-15",
        status: "active",
        vehicle: "Renault Kangoo",
        plate: "205TU5678",
    },
    {
        id: 7,
        email: "shipper3@speedo.tn",
        password: "Shipper3@2025",
        role: "shipper",
        name: "Fatima Zahra",
        phone: "+216 78 901 234",
        address: "Sfax Centre",
        createdAt: "2024-02-28",
        status: "active",
        company: "Med Express",
    },
    {
        id: 8,
        email: "driver3@speedo.tn",
        password: "Driver3@2025",
        role: "driver",
        name: "Houssem Trabelsi",
        phone: "+216 89 012 345",
        address: "Nabeul",
        createdAt: "2024-03-20",
        status: "active",
        vehicle: "Fiat Doblo",
        plate: "205TU9012",
    },
];

// Fonctions utilitaires pour manipuler les utilisateurs
export const getUserByEmail = (email) => {
    return users.find((user) => user.email === email);
};

export const getUsersByRole = (role) => {
    return users.filter((user) => user.role === role);
};

export const getAllUsers = () => {
    return users;
};

export const validateCredentials = (email, password) => {
    const user = getUserByEmail(email);
    if (!user) return null;
    return user.password === password ? user : null;
};

// Données de démo pour les statistiques
export const userStats = {
    total: users.length,
    byRole: {
        admin: users.filter((u) => u.role === "admin").length,
        shipper: users.filter((u) => u.role === "shipper").length,
        driver: users.filter((u) => u.role === "driver").length,
    },
    active: users.filter((u) => u.status === "active").length,
    inactive: users.filter((u) => u.status !== "active").length,
};

// Données pour les drivers (informations véhicules)
export const drivers = users
    .filter((u) => u.role === "driver")
    .map((driver) => ({
        id: driver.id,
        name: driver.name,
        vehicle: driver.vehicle || "Non spécifié",
        plate: driver.plate || "N/A",
        phone: driver.phone,
        status: "available", // available, busy, offline
        rating: 4.8, // Note moyenne
        deliveriesCompleted: Math.floor(Math.random() * 100) + 50,
    }));

// Données pour les shippers (entreprises)
export const shippers = users
    .filter((u) => u.role === "shipper")
    .map((shipper) => ({
        id: shipper.id,
        name: shipper.name,
        company: shipper.company || "Particulier",
        email: shipper.email,
        phone: shipper.phone,
        monthlyShipments: Math.floor(Math.random() * 200) + 50,
        totalSpent: Math.floor(Math.random() * 10000) + 5000,
    }));

// Exporter les constantes pour les tests
export const DEMO_CREDENTIALS = {
    ADMIN: { email: "admin@speedo.tn", password: "Admin@2025" },
    SHIPPER: { email: "shipper@speedo.tn", password: "Speedo@2025" },
    DRIVER: { email: "driver@speedo.tn", password: "Driver@2025" },
};

// Message d'avertissement pour développement
console.log("%c⚠️ ATTENTION - MODE DÉVELOPPEMENT ⚠️", "color: #e74c3c; font-size: 14px; font-weight: bold;");
console.log("%cLes mots de passe sont stockés en clair dans ce fichier.\n" + "En production, utilisez un backend sécurisé avec hashage des mots de passe.", "color: #f39c12; font-size: 12px;");
