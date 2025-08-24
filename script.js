document.addEventListener('DOMContentLoaded', () => {
    const puissanceSelect = document.getElementById('puissance-select');
    const efficaciteSelect = document.getElementById('efficacite-select');
    const calculerBtn = document.getElementById('calculer-btn');
    const popupOverlay = document.getElementById('popup-overlay');
    const popupResultats = document.getElementById('popup-resultats');
    const validerBtn = document.getElementById('valider-btn');

    let minerData = {};

    calculerBtn.addEventListener('click', () => {
        const puissance = parseInt(puissanceSelect.value);
        const efficacite = parseInt(efficaciteSelect.value);

        fetch('revenu.json')
            .then(response => response.json())
            .then(data => {
                const resultats = data.find(item => item.puissance === puissance && item.efficacite === efficacite);

                if (resultats) {
                    minerData = {
                        puissance: puissance,
                        efficacite: efficacite,
                        revenuJour: resultats.revenuJour,
                        revenuMois: resultats.revenuMois,
                        revenuAnnee: resultats.revenuAnnee,
                        dateMiseEnService: new Date().toLocaleString()
                    };

                    popupResultats.innerHTML = `
                        <h3>Résultats du calcul</h3>
                        <p>Puissance : <strong>${minerData.puissance} TH</strong></p>
                        <p>Efficacité : <strong>${minerData.efficacite} W</strong></p>
                        <p>Revenu par jour : <strong>${minerData.revenuJour} €</strong></p>
                        <p>Revenu par mois : <strong>${minerData.revenuMois} €</strong></p>
                        <p>Revenu par an : <strong>${minerData.revenuAnnee} €</strong></p>
                    `;
                    popupOverlay.classList.add('visible');
                } else {
                    popupResultats.innerHTML = `
                        <p style="color: red;">Aucune donnée de revenu trouvée pour cette combinaison.</p>
                    `;
                    popupOverlay.classList.add('visible');
                }
            })
            .catch(error => {
                console.error("Erreur lors de la lecture du fichier JSON:", error);
                popupResultats.innerHTML = `<p style="color: red;">Erreur : impossible de charger les données.</p>`;
                popupOverlay.classList.add('visible');
            });
    });

    validerBtn.addEventListener('click', () => {
        // 1. On récupère la liste existante des mineurs
        const existingMiners = JSON.parse(localStorage.getItem('minersList')) || [];
        
        // 2. On ajoute le nouveau mineur à la liste
        existingMiners.push(minerData);
        
        // 3. On enregistre la liste complète dans le localStorage
        localStorage.setItem('minersList', JSON.stringify(existingMiners));
        
        window.location.href = 'index.html';
    });
});