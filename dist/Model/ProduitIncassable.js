import { ProduitMateriel } from "./ProduitMateriel.js";
export class ProduitIncassable extends ProduitMateriel {
    constructor(libelle, poids) {
        super(libelle, poids);
    }
    getInfo() {
        return `Produit incassable: ${this.getLibelle()}, Poids: ${this.getPoids()}kg - Résistant aux chocs`;
    }
}
