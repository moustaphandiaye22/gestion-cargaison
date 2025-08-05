
import { Produit } from './Produit.js';

export abstract class ProduitMateriel extends Produit{

    constructor(libelle:string,poids:number){
        super(libelle,poids);
    }
        getInfo(): string {
            return `Produit matériel - ${this.getLibelle()}, Poids: ${this.getPoids()}kg`;
        }
}
