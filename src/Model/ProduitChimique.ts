import { Produit } from "./Produit.js";

export class ProduitChimique extends Produit{
   private degreToxicite:number;
   

    constructor(libelle:string,poids:number,degreToxicite:number){
        super(libelle,poids);
        if(degreToxicite > 10){
            throw new Error("Le produit chimique est trop toxique pour être transporté.");
        }
        this.degreToxicite=degreToxicite;
    }

    getDegreToxicite(): number {
        return this.degreToxicite;
    }

    getInfo(): string {
        return `Produit chimique: ${this.getLibelle()}, Poids: ${this.getPoids()}kg, Toxicité: ${this.degreToxicite}`;
    }
}
