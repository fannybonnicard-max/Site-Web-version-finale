/* ==========================================================================
   1. GESTION INTERACTIVE DES QCM & FUN FACTS
   ========================================================================== */

// Sélectionne toutes les cartes QCM de la page et parcourt chacune d'elles
document.querySelectorAll(".qcm-card").forEach((card) => {
  // Récupère la lettre de la bonne réponse stockée dans l'attribut HTML data-answer
  const correctChoice = card.dataset.answer;
  // Sélectionne le paragraphe caché contenant le Fun Fact de cette carte
  const feedback = card.querySelector(".qcm-feedback");
  // Sélectionne les 3 boutons de réponse à l'intérieur de cette carte
  const buttons = card.querySelectorAll(".qcm-btn");

  // Ajoute un écouteur de clic sur chaque bouton de réponse
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Réinitialise les classes visuelles de tous les boutons de la carte avant de noter
      buttons.forEach((b) => {
        b.classList.remove("is-selected", "is-correct", "is-wrong");
      });

      // Récupère le choix correspondant au bouton cliqué (a, b ou c)
      const chosen = btn.dataset.choice;
      // Marque visuellement le bouton sur lequel l'utilisateur a cliqué
      btn.classList.add("is-selected");

      // Vérifie si le choix de l'utilisateur correspond à la bonne réponse
      if (chosen === correctChoice) {
        // Applique le style vert de réussite sur le bouton cliqué
        btn.classList.add("is-correct");
      } else {
        // Applique le style rouge/corail d'erreur sur le mauvais bouton cliqué
        btn.classList.add("is-wrong");
        // Recherche le bouton qui contenait la bonne réponse pour l'afficher en vert
        const rightBtn = card.querySelector(`.qcm-btn[data-choice="${correctChoice}"]`);
        // Si le bon bouton existe, lui applique le style vert de réussite
        if (rightBtn) {
          rightBtn.classList.add("is-correct");
        }
      }

      // Rend visible le paragraphe du Fun Fact en retirant l'attribut hidden
      if (feedback) {
        feedback.hidden = false;
      }
    });
  });
});

/* ==========================================================================
   2. MODULE COMPARATEUR DE TAILLE (REQUIN VS HUMAIN)
   ========================================================================== */

// Fonction auto-exécutée (IIFE) pour isoler les variables du comparateur
(function initSharkComparator() {
  // Récupère le conteneur principal du comparateur
  const comparator = document.getElementById("shark-comparator");
  // Stoppe la fonction par sécurité si le module n'est pas présent sur la page
  if (!comparator) return;

  // Définit l'échelle maximale en mètres (16 m = Mégalodon = 100 % de largeur)
  const maxMeters = 16.0;
  // Définit la taille de référence du plongeur humain en mètres
  const humanSize = 1.8;

  // Récupère les éléments HTML nécessaires à l'affichage dynamique
  const humanBar = document.getElementById("human-bar");
  const sharkBar = document.getElementById("shark-bar");
  const sharkLabel = document.getElementById("shark-label");
  const sharkFact = document.getElementById("shark-fact");
  const buttons = comparator.querySelectorAll(".shark-btn");

  // Vérifie que tous les éléments indispensables existent avant d'aller plus loin
  if (!buttons.length || !humanBar || !sharkBar || !sharkLabel || !sharkFact) return;

  // Calcule et applique la largeur fixe en pourcentage de la barre du plongeur (11,25 %)
  humanBar.style.width = `${(humanSize / maxMeters) * 100}%`;

  // Fonction chargée de mettre à jour l'affichage selon le bouton de requin cliqué
  function updateShark(btn) {
    // Retire l'état actif de tous les boutons du comparateur
    buttons.forEach((b) => b.classList.remove("active"));
    // Ajoute l'état actif sur le bouton qui vient d'être sélectionné
    btn.classList.add("active");

    // Extrait les données stockées dans les attributs data-* du bouton
    const name = btn.dataset.name;
    const size = parseFloat(btn.dataset.size);
    const info = btn.dataset.info;

    // Calcule le pourcentage de largeur (minimum 1,5 % pour que les petits requins restent visibles)
    const percentage = Math.max((size / maxMeters) * 100, 1.5);
    // Applique la nouvelle largeur à la barre violette du requin (déclenche la transition CSS)
    sharkBar.style.width = `${percentage}%`;
    // Met à jour le texte de la légende en formatant la taille avec 2 décimales et une virgule
    sharkLabel.textContent = `${name} (${size.toFixed(2).replace(".", ",")} m)`;
    // Met à jour l'anecdote affichée dans l'encadré sous le graphique
    sharkFact.textContent = info;
  }

  // Associe l'événement de clic à chaque bouton d'espèce de requin
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => updateShark(btn));
  });

  // Initialise le comparateur dès le chargement avec le premier requin de la liste
  updateShark(buttons[0]);
})();