// Importer le module fs (file system)
const fs = require('fs');

// Récupérer le nom du fichier passé en paramètre
const fileName = process.argv[2]; // process.argv contient les arguments

if (!fileName) {
    console.log("Usage: node ReadFile.js <nom_du_fichier>");
    process.exit(1); // quitte le script si aucun fichier n'est fourni
}

// Lire le fichier de manière synchrone et afficher son contenu
try {
    const data = fs.readFileSync(fileName, 'utf8'); // encodage UTF-8
    console.log(data);
} catch (err) {
    console.error("Erreur lors de la lecture du fichier :", err.message);
}


