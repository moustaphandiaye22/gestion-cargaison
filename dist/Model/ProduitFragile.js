import { ProduitMateriel } from "./ProduitMateriel.js";
export class ProduitFragile extends ProduitMateriel {
    constructor(libelle, poids) {
        super(libelle, poids);
    }
    getInfo() {
        return `Produit fragile: ${this.getLibelle()}, Poids: ${this.getPoids()}kg - Manipulation délicate requise`;
    }
}
