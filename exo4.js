// const fs = require('fs');

// // Partie 1 : texte passé en paramètre
// const text = process.argv[2]; // 2ᵉ argument

// if (!text) {
//     console.log("Usage: node exo4.js \"texte à sauvegarder\"");
//     process.exit(1);
// }

// // Nom du fichier par défaut
// const fileName = 'f.txt';

// // Écrire le texte dans le fichier
// fs.writeFileSync(fileName, text, 'utf8');
// console.log("The file has been saved!");

// // Afficher le contenu (optionnelle pour la partie 3)
// const content = fs.readFileSync(fileName, 'utf8');
// console.log(content);

const fs = require('fs');

// Récupérer les arguments
const fileName = process.argv[2]; // 1er argument = nom du fichier
const text = process.argv[3];     // 2ᵉ argument = texte

if (!fileName || !text) {
    console.log("Usage: node exo4.js <nom_du_fichier> \"texte à sauvegarder\"");
    process.exit(1);
}


fs.writeFileSync(fileName, text, 'utf8');
console.log("The file has been saved!");


const content = fs.readFileSync(fileName, 'utf8');
console.log(content);
