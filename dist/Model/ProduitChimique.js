import { Produit } from "./Produit.js";
export class ProduitChimique extends Produit {
    constructor(libelle, poids, degreToxicite) {
        super(libelle, poids);
        if (degreToxicite > 5) {
            throw new Error("Le produit chimique est trop toxique pour être transporté.");
        }
        this.degreToxicite = degreToxicite;
    }
    getDegreToxicite() {
        return this.degreToxicite;
    }
    getInfo() {
        return `Produit chimique: ${this.getLibelle()}, Poids: ${this.getPoids()}kg, Toxicité: ${this.degreToxicite}`;
    }
}
