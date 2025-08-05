import { Cargaison } from './Cargaison.js';
import { Produit } from './Produit.js';
import { ProduitAlimentaire } from './ProduitAlimentaire.js';
import { ProduitChimique } from './ProduitChimique.js';
import { ProduitFragile } from './ProduitFragile.js';

export class CargaisonMaritime extends Cargaison{
    
    constructor(distance:number,capacite:number,produits:Produit[] = []){
        super(distance,capacite,produits);
    }
    
    AjouterProduit(produit:Produit): void {
        
        if (produit instanceof ProduitFragile) {
            console.log("Erreur: Les produits fragiles ne peuvent pas être transportés par cargaison maritime!");
            return;
        }
        this.ajouterProduitBase(produit);
    }
    
    CalculerFrais(): number {
        if(Produit  instanceof ProduitChimique){
            return 10000;
        }else if(Produit instanceof ProduitAlimentaire){
            return 5000;
        }else{
         return 5000;
        } 
      
    }
    SommeTotal(): number {
        let total = this.CalculerFrais();
        for (const produit of this.getProduits()) {
            const fraisParKg = this.getFraisParType(produit);
            total += produit.getPoids() * fraisParKg * this.getDistance();
        }
        return total;
    }
    
    private getFraisParType(produit: Produit): number {
        const type = produit.constructor.name;
        switch (type) {
            case 'ProduitAlimentaire': return 90;
            case 'ProduitChimique': return 500;
            case 'ProduitFragile': return 400;
            case 'ProduitIncassable': return 400;
            default: return 100;
        }
    }
}
