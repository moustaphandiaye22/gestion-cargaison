import { Produit } from './Produit.js';
export class ProduitMateriel extends Produit {
    constructor(libelle, poids) {
        super(libelle, poids);
    }
    getInfo() {
        return `Produit matériel - ${this.getLibelle()}, Poids: ${this.getPoids()}kg`;
    }
}
