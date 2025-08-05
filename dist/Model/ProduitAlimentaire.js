import { Produit } from './Produit.js';
export class ProduitAlimentaire extends Produit {
    constructor(libelle, poids) {
        super(libelle, poids);
    }
    getInfo() {
        return `Produit Alimentaire - ${this.getLibelle()}, Poids: ${this.getPoids()}kg`;
    }
}
