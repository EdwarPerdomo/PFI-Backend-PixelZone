import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";

// Lectura de las credenciales de Firebase
const serviceAccount = JSON.parse(
    readFileSync(
        new URL("./serviceAccountKey.json", import.meta.url),
        "utf8"
    )
);

// Inicialización de Firebase Admin
initializeApp({
    credential: cert(serviceAccount)
});

// Conexión con la base de datos Firestore
const db = getFirestore();

// Exportación de la base de datos
export default db;