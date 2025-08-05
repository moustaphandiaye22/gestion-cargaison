import { ProduitMateriel } from "./ProduitMateriel.js";

export class ProduitFragile extends ProduitMateriel{
    
    constructor(libelle:string,poids:number){
        super(libelle,poids);
    }

    getInfo(): string {
        return `Produit fragile: ${this.getLibelle()}, Poids: ${this.getPoids()}kg - Manipulation délicate requise`;
    }
}
