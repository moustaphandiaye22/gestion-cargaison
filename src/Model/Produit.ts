 export abstract class Produit{

   private libelle:string;
    private poids:number;

    constructor(libelle:string,poids:number){
        this.libelle=libelle;
        this.poids=poids;
    }

    getLibelle():string{
        return this.libelle;
    }

    getPoids():number{
        return this.poids;
    }

    setLibelle(value:string){
        this.libelle=value;
    }

    setPoids(value:number){
        this.poids=value;
    }

    abstract getInfo():string;
}
