import { ProduitChimique } from './ProduitChimique.js';
import { Cargaison } from './Cargaison.js';
export class CargaisonRoutiere extends Cargaison {
    constructor(distance, capacite, produits = []) {
        super(distance, capacite, produits);
    }
    AjouterProduit(produit) {
        if (produit instanceof ProduitChimique) {
            console.log("Erreur: Les produits chimiques ne peuvent pas être transportés par cargaison routière!");
            return;
        }
        this.ajouterProduitBase(produit);
    }
    CalculerFrais() {
        return 0;
    }
    SommeTotal() {
        let total = this.CalculerFrais();
        for (const produit of this.getProduits()) {
            const fraisParKg = this.getFraisParType(produit);
            total += produit.getPoids() * fraisParKg * this.getDistance();
        }
        return total;
    }
    getFraisParType(produit) {
        const type = produit.constructor.name;
        switch (type) {
            case 'ProduitAlimentaire': return 100;
            case 'ProduitChimique': ;
            case 'ProduitFragile': return 200;
            case 'ProduitIncassable': return 200;
            default: return 100;
        }
    }
}
