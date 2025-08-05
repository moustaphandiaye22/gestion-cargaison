import { Produit } from './Produit.js';

export class ProduitAlimentaire extends Produit{
    
    constructor(libelle:string,poids:number){
        super(libelle,poids);
    }

    getInfo(): string {
        return `Produit Alimentaire - ${this.getLibelle()}, Poids: ${this.getPoids()}kg`;
    }
}
