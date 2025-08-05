export class Produit {
    constructor(libelle, poids) {
        this.libelle = libelle;
        this.poids = poids;
    }
    getLibelle() {
        return this.libelle;
    }
    getPoids() {
        return this.poids;
    }
    setLibelle(value) {
        this.libelle = value;
    }
    setPoids(value) {
        this.poids = value;
    }
}
