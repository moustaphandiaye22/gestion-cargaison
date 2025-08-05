export class Cargaison {
    constructor(distance, capacite, produits = []) {
        this.MAX_PRODUITS = 10;
        this.distance = distance;
        this.capacite = capacite;
        this.produits = produits;
    }
    getDistance() {
        return this.distance;
    }
    getCapacite() {
        return this.capacite;
    }
    getProduits() {
        return this.produits;
    }
    setDistance(value) {
        this.distance = value;
    }
    setCapacite(value) {
        this.capacite = value;
    }
    setProduits(value) {
        this.produits = value;
    }
    ajouterProduitBase(produit) {
        if (this.produits.length >= this.MAX_PRODUITS) {
            console.log("Erreur: La cargaison est pleine! Maximum 10 produits autorisés.");
            return false;
        }
        this.produits.push(produit);
        console.log(`Produit ajouté. Montant total actuel: ${this.SommeTotal()}F`);
        return true;
    }
    NombreProduits() {
        return this.produits.length;
    }
}
