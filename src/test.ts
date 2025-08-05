import { CargaisonAerienne } from './Model/CargaisonAerienne';
import { CargaisonMaritime } from './Model/CargaisonMaritime';
import { CargaisonRoutiere } from './Model/CargaisonRoutiere';
import { ProduitAlimentaire } from './Model/ProduitAlimentaire';
import { ProduitChimique } from './Model/ProduitChimique';
import { ProduitFragile } from './Model/ProduitFragile';
import { ProduitIncassable } from './Model/ProduitIncassable';

console.log("=== TEST DU SYSTÈME DE GESTION DE CARGAISONS ===\n");

const produitAlimentaire = new ProduitAlimentaire("Riz", 50);
const produitChimique = new ProduitChimique("Acide", 20, 8);
const produitFragile = new ProduitFragile("Verre", 10);
const produitIncassable = new ProduitIncassable("Métal", 30);

console.log("=== INFORMATIONS DES PRODUITS ===");
console.log(produitAlimentaire.getInfo());
console.log(produitChimique.getInfo());
console.log(produitFragile.getInfo());
console.log(produitIncassable.getInfo());
console.log();

console.log("=== TEST CARGAISON AÉRIENNE ===");
const cargaisonAerienne = new CargaisonAerienne(1000, 500);

cargaisonAerienne.AjouterProduit(produitAlimentaire);
cargaisonAerienne.AjouterProduit(produitChimique);
cargaisonAerienne.AjouterProduit(produitFragile); // Autorisé en aérien

console.log(`Nombre de produits: ${cargaisonAerienne.NombreProduits()}`);
console.log(`Somme totale: ${cargaisonAerienne.SommeTotal()}F`);
console.log();

console.log("=== TEST CARGAISON MARITIME ===");
const cargaisonMaritime = new CargaisonMaritime(2000, 1000);

cargaisonMaritime.AjouterProduit(produitAlimentaire);
cargaisonMaritime.AjouterProduit(produitChimique);
cargaisonMaritime.AjouterProduit(produitFragile); // Interdit en maritime
cargaisonMaritime.AjouterProduit(produitIncassable);

console.log(`Nombre de produits: ${cargaisonMaritime.NombreProduits()}`);
console.log(`Somme totale: ${cargaisonMaritime.SommeTotal()}F`);
console.log();

console.log("=== TEST CARGAISON ROUTIÈRE ===");
const cargaisonRoutiere = new CargaisonRoutiere(500, 800);

cargaisonRoutiere.AjouterProduit(produitAlimentaire);
cargaisonRoutiere.AjouterProduit(produitChimique);
cargaisonRoutiere.AjouterProduit(produitFragile); // Interdit en routière
cargaisonRoutiere.AjouterProduit(produitIncassable);

console.log(`Nombre de produits: ${cargaisonRoutiere.NombreProduits()}`);
console.log(`Somme totale: ${cargaisonRoutiere.SommeTotal()}F`);
console.log();

// Test de la limite de 10 produits
console.log("=== TEST LIMITE DE 10 PRODUITS ===");
const cargaisonTest = new CargaisonAerienne(100, 1000);

for (let i = 1; i <= 12; i++) {
    const produit = new ProduitAlimentaire(`Produit${i}`, 5);
    cargaisonTest.AjouterProduit(produit);
}

console.log(`Nombre final de produits: ${cargaisonTest.NombreProduits()}`);
console.log();

console.log("=== RÉSUMÉ DES TESTS ===");
console.log(`Cargaison Aérienne - Produits: ${cargaisonAerienne.NombreProduits()}, Total: ${cargaisonAerienne.SommeTotal()}F`);
console.log(`Cargaison Maritime - Produits: ${cargaisonMaritime.NombreProduits()}, Total: ${cargaisonMaritime.SommeTotal()}F`);
console.log(`Cargaison Routière - Produits: ${cargaisonRoutiere.NombreProduits()}, Total: ${cargaisonRoutiere.SommeTotal()}F`);
