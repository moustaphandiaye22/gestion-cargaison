import { Cargaison } from './Cargaison.js';
import { Produit } from './Produit.js';
import { ProduitChimique } from './ProduitChimique.js';

export class CargaisonAerienne extends Cargaison{
    
    constructor(distance:number,capacite:number,produits:Produit[] = []){
        super(distance,capacite,produits);
    }
    
    AjouterProduit(produit:Produit): void {
        if(produit instanceof ProduitChimique){
            console.log("Erreur: Les produits chimiques ne peuvent pas être transportés par cargaison aérienne!");
            return;
        }
        this.ajouterProduitBase(produit);
    }
    
    CalculerFrais(): number {
        return 5000;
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
            case 'ProduitAlimentaire': return 300;
            case 'ProduitChimique': ;
            case 'ProduitFragile': return 100;
            case 'ProduitIncassable': return 100;
            default: return 100;
        }
    }
}
