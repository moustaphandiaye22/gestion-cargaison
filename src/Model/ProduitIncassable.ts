import { ProduitMateriel } from "./ProduitMateriel.js";

export class ProduitIncassable extends ProduitMateriel{

    constructor(libelle:string,poids:number){
        super(libelle,poids);
    }

    getInfo(): string {
        return `Produit incassable: ${this.getLibelle()}, Poids: ${this.getPoids()}kg - Résistant aux chocs`;
    }
}
