import { Produit} from "./Produit";

export abstract class Cargaison{
   private distance:number;
   private capacite:number;
   private produits:Produit[];
   private readonly MAX_PRODUITS = 10;

    constructor (distance:number,capacite:number,produits:Produit[] = []){
        this.distance=distance;
        this.capacite=capacite;
        this.produits=produits;
    }
    getDistance():number{
        return this.distance;
    }
    getCapacite():number{
        return this.capacite;
    }
    getProduits():Produit[]{
        return this.produits;
    }
    setDistance(value:number){
        this.distance=value;
    }
    setCapacite(value:number){
        this.capacite=value;
    }
    setProduits(value:Produit[]){
        this.produits=value;
    }

    protected ajouterProduitBase(produit:Produit): boolean {
        if (this.produits.length >= this.MAX_PRODUITS) {
            console.log("Erreur: La cargaison est pleine! Maximum 10 produits autorisés.");
            return false;
        }
        this.produits.push(produit);
        console.log(`Produit ajouté. Montant total actuel: ${this.SommeTotal()}F`);
        return true;
    }

    abstract AjouterProduit(produit:Produit): void;
    abstract CalculerFrais():number;
    abstract SommeTotal():number;
    
    NombreProduits():number {
        return this.produits.length;
    }
    
}
