import { Cargaison } from './Cargaison.js';
import { ProduitChimique } from './ProduitChimique.js';
export class CargaisonAerienne extends Cargaison {
    constructor(distance, capacite, produits = []) {
        super(distance, capacite, produits);
    }
    AjouterProduit(produit) {
        if (produit instanceof ProduitChimique) {
            console.log("Erreur: Les produits chimiques ne peuvent pas être transportés par cargaison aérienne!");
            return;
        }
        this.ajouterProduitBase(produit);
    }
    CalculerFrais() {
        return 5000;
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
            case 'ProduitAlimentaire': return 300;
            case 'ProduitChimique': ;
            case 'ProduitFragile': return 100;
            case 'ProduitIncassable': return 100;
            default: return 100;
        }
    }
}
