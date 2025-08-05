// Imports de toutes les classes
import { Cargaison } from './Model/Cargaison.js';
import { CargaisonRoutiere } from './Model/CargaisonRoutiere.js';
import { CargaisonAerienne } from './Model/CargaisonAerienne.js';
import { CargaisonMaritime } from './Model/CargaisonMaritime.js';
import { Produit } from './Model/Produit.js';
import { ProduitAlimentaire } from './Model/ProduitAlimentaire.js';
import { ProduitChimique } from './Model/ProduitChimique.js';
import { ProduitFragile } from './Model/ProduitFragile.js';
import { ProduitIncassable } from './Model/ProduitIncassable.js';
import { ProduitMateriel } from './Model/ProduitMateriel.js';

let cargaisonActuelle: Cargaison | null = null;

function showAlert(message: string, type: 'success' | 'error' | 'info' = 'info'): void {
    const alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) return;
    
    const alertDiv = document.createElement('div');
    
    const colors = {
        success: 'bg-green-100 border-green-500 text-green-700',
        error: 'bg-red-100 border-red-500 text-red-700',
        info: 'bg-blue-100 border-blue-500 text-blue-700'
    };

    alertDiv.className = `${colors[type]} border-l-4 p-4 mb-4 rounded shadow-lg max-w-sm`;
    alertDiv.innerHTML = `
        <div class="flex justify-between items-center">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-xl leading-none cursor-pointer">&times;</button>
        </div>
    `;

    alertContainer.appendChild(alertDiv);
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

function getTypeIcon(type: string): string {
    const icons: { [key: string]: string } = {
        'routiere': '🚛',
        'maritime': '🚢',
        'aerienne': '✈️',
        'alimentaire': '',
        'chimique': '',
        'fragile': '',
        'incassable': '',
        'materiel': ''
    };
    return icons[type] || '📦';
}

function formatNumber(num: number): string {
    return new Intl.NumberFormat('fr-FR').format(num);
}

function creerProduit(type: string, libelle: string, poids: number): Produit | null {
    try {
        switch (type) {
            case 'alimentaire':
                return new ProduitAlimentaire(libelle, poids);
            case 'chimique':
                return new ProduitChimique(libelle, poids, 5);
            case 'fragile':
                return new ProduitFragile(libelle, poids);
            case 'incassable':
                return new ProduitIncassable(libelle, poids);
            case 'materiel':
                return new ProduitIncassable(libelle, poids);
            default:
                return null;
        }
    } catch (error) {
        console.error('Erreur lors de la création du produit:', error);
        return null;
    }
}

function creerCargaison(type: string, distance: number, capacite: number): Cargaison | null {
    try {
        switch (type) {
            case 'routiere':
                return new CargaisonRoutiere(distance, capacite);
            case 'aerienne':
                return new CargaisonAerienne(distance, capacite);
            case 'maritime':
                return new CargaisonMaritime(distance, capacite);
            default:
                return null;
        }
    } catch (error) {
        console.error('Erreur lors de la création de la cargaison:', error);
        return null;
    }
}

function updateInterface(): void {
    if (!cargaisonActuelle) return;

    const detailsElement = document.getElementById('cargaisonDetails');
    const produitSection = document.getElementById('produitSection');
    
    if (detailsElement) detailsElement.style.display = 'block';
    if (produitSection) produitSection.style.display = 'block';
    
    const typeElement = document.getElementById('detailType');
    const distanceElement = document.getElementById('detailDistance');
    const capaciteElement = document.getElementById('detailCapacite');
    
    if (typeElement) {
        const typeName = cargaisonActuelle.constructor.name.replace('Cargaison', '').toLowerCase();
        typeElement.textContent = `${getTypeIcon(typeName)} ${typeName.charAt(0).toUpperCase() + typeName.slice(1)}`;
    }
    if (distanceElement) distanceElement.textContent = `${formatNumber(cargaisonActuelle.getDistance())} km`;
    if (capaciteElement) capaciteElement.textContent = `${formatNumber(cargaisonActuelle.getCapacite())} kg`;
    
    const listeProduits = document.getElementById('listeProduits');
    if (listeProduits) {
        const produits = cargaisonActuelle.getProduits();
        
        if (produits.length === 0) {
            listeProduits.innerHTML = `
                <div class="text-gray-500 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">
                    Aucun produit ajouté (0/10)
                </div>
            `;
        } else {
            listeProduits.innerHTML = produits.map((produit, index) => {
                const typeName = produit.constructor.name.replace('Produit', '').toLowerCase();
                return `
                    <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
                        <div class="flex items-center space-x-3">
                            <span class="text-2xl">${getTypeIcon(typeName)}</span>
                            <div>
                                <div class="font-medium text-gray-900">${produit.getLibelle()}</div>
                                <div class="text-sm text-gray-500">${typeName.charAt(0).toUpperCase() + typeName.slice(1)} - ${produit.getPoids()} kg</div>
                            </div>
                        </div>
                        <button onclick="retirerProduit(${index})" class="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-100">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                `;
            }).join('') + `
                <div class="text-center text-sm text-gray-500 mt-2">
                    ${produits.length}/10 produits
                </div>
            `;
        }
    }
    
    const fraisBase = cargaisonActuelle.CalculerFrais();
    const total = cargaisonActuelle.SommeTotal();
    
    const fraisBaseElement = document.getElementById('fraisBase');
    const totalPayerElement = document.getElementById('totalPayer');
    const cargaisonInfoElement = document.getElementById('cargaisonInfo');
    
    if (fraisBaseElement) fraisBaseElement.textContent = `${formatNumber(fraisBase)} F`;
    if (totalPayerElement) totalPayerElement.textContent = `${formatNumber(total)} F`;
    if (cargaisonInfoElement) {
        cargaisonInfoElement.textContent = `${cargaisonActuelle.NombreProduits()} produit(s) - ${formatNumber(total)} F`;
    }
}

function retirerProduit(index: number): void {
    if (cargaisonActuelle && index >= 0 && index < cargaisonActuelle.getProduits().length) {
        const produits = cargaisonActuelle.getProduits();
        const produitRetiré = produits[index];
        produits.splice(index, 1);
        showAlert(`Produit "${produitRetiré.getLibelle()}" retiré`, 'info');
        updateInterface();
    }
}

(window as any).retirerProduit = retirerProduit;

// Gestionnaires d'événements
document.addEventListener('DOMContentLoaded', function() {
    console.log('Interface de gestion des cargaisons chargée');
    
    // Gestionnaire pour créer une cargaison
    const cargaisonForm = document.getElementById('cargaisonForm') as HTMLFormElement;
    if (cargaisonForm) {
        cargaisonForm.addEventListener('submit', function(e: Event) {
            e.preventDefault();
            
            const typeElement = document.getElementById('typeCargaison') as HTMLSelectElement;
            const distanceElement = document.getElementById('distance') as HTMLInputElement;
            const capaciteElement = document.getElementById('capacite') as HTMLInputElement;
            
            const type = typeElement?.value;
            const distance = parseInt(distanceElement?.value || '0');
            const capacite = parseInt(capaciteElement?.value || '0');
            
            if (!type || !distance || !capacite) {
                showAlert('Veuillez remplir tous les champs', 'error');
                return;
            }
            
            if (distance <= 0 || capacite <= 0) {
                showAlert('La distance et la capacité doivent être positives', 'error');
                return;
            }
            
            cargaisonActuelle = creerCargaison(type, distance, capacite);
            
            if (cargaisonActuelle) {
                showAlert('Cargaison créée avec succès!', 'success');
                updateInterface();
                cargaisonForm.reset();
            } else {
                showAlert('Erreur lors de la création de la cargaison', 'error');
            }
        });
    }
    
    // Gestionnaire pour ajouter un produit
    const produitForm = document.getElementById('produitForm') as HTMLFormElement;
    if (produitForm) {
        produitForm.addEventListener('submit', function(e: Event) {
            e.preventDefault();
            
            if (!cargaisonActuelle) {
                showAlert('Veuillez d\'abord créer une cargaison', 'error');
                return;
            }
            
            const typeElement = document.getElementById('typeProduit') as HTMLSelectElement;
            const libelleElement = document.getElementById('libelle') as HTMLInputElement;
            const poidsElement = document.getElementById('poids') as HTMLInputElement;
            
            const type = typeElement?.value;
            const libelle = libelleElement?.value.trim();
            const poids = parseFloat(poidsElement?.value || '0');
            
            if (!type || !libelle || !poids) {
                showAlert('Veuillez remplir tous les champs', 'error');
                return;
            }
            
            if (poids <= 0) {
                showAlert('Le poids doit être positif', 'error');
                return;
            }
            
            const produit = creerProduit(type, libelle, poids);
            
            if (produit) {
                try {
                    const originalLog = console.log;
                    console.log = (message: string) => {
                        if (message.includes('Erreur:')) {
                            showAlert(message, 'error');
                        } else if (message.includes('Produit ajouté')) {
                            showAlert('Produit ajouté avec succès!', 'success');
                        }
                    };
                    
                    cargaisonActuelle.AjouterProduit(produit);
                    updateInterface();
                    produitForm.reset();
                    
                    console.log = originalLog;
                } catch (error) {
                    showAlert('Erreur lors de l\'ajout du produit', 'error');
                    console.error(error);
                }
            } else {
                showAlert('Erreur lors de la création du produit', 'error');
            }
        });
    }
});
