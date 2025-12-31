let playerMoney = 100;
let casinoMoney = 0;

// Génération dynamique des options du select (Pair, Impair, et nombres 1 à 36)
document.addEventListener("DOMContentLoaded", function () {
  const choiceSelect = document.getElementById("choice");

  // Vérification que l'élément existe
  if (!choiceSelect) return;

  // Ajouter les nombres 1 à 36 dans le select principal (après Pair et Impair)
  for (let i = 1; i <= 36; i++) {
    const option = document.createElement("option");
    option.value = String(i);
    option.textContent = String(i);
    choiceSelect.appendChild(option);
  }
});

function play() {
  // Récupération des éléments avec vérification
  const choiceElement = document.getElementById("choice");
  const betElement = document.getElementById("bet");
  const resultText = document.getElementById("result");
  const playerMoneyElement = document.getElementById("playerMoney");
  const casinoMoneyElement = document.getElementById("casinoMoney");

  // Vérifications de sécurité
  if (
    !choiceElement ||
    !betElement ||
    !resultText ||
    !playerMoneyElement ||
    !casinoMoneyElement
  ) {
    return;
  }

  // Récupération des valeurs avec casting explicite
  const choice = /** @type {HTMLSelectElement} */ (choiceElement).value;
  const betValue = /** @type {HTMLInputElement} */ (betElement).value;
  const bet = parseInt(betValue);

  // Validations
  if (!choice || choice === "") {
    resultText.innerText = "⚠️ Veuillez choisir une mise !";
    resultText.style.color = "#ff6b6b";
    return;
  }

  if (!bet || bet <= 0 || isNaN(bet)) {
    resultText.innerText = "⚠️ Veuillez entrer un montant valide !";
    resultText.style.color = "#ff6b6b";
    return;
  }

  if (bet > playerMoney) {
    resultText.innerText = "⚠️ Fonds insuffisants !";
    resultText.style.color = "#ff6b6b";
    return;
  }

  // Tirage aléatoire entre 0 et 36
  const random = Math.floor(Math.random() * 37);
  let gain = 0;
  const numberChoice = parseInt(choice);

  // Calcul des gains selon les règles de la roulette
  if (random === 0) {
    // Si l'ordinateur tire 0, la mise est perdue
    gain = -bet;
  } else if (!isNaN(numberChoice) && random === numberChoice) {
    // Si l'ordinateur tire le numéro choisi, la mise est rendue plus 35 fois sa valeur
    gain = bet * 35;
  } else if (choice === "pair" && random % 2 === 0 && random !== 0) {
    // Si l'ordinateur tire un nombre pair et "Pair" a été choisi, la mise est rendue plus 1 fois sa valeur
    gain = bet;
  } else if (choice === "impair" && random % 2 !== 0 && random !== 0) {
    // Si l'ordinateur tire un nombre impair et "Impair" a été choisi, la mise est rendue plus 1 fois sa valeur
    gain = bet;
  } else {
    // Dans tous les autres cas, la mise est perdue
    gain = -bet;
  }

  // Mise à jour des porte-monnaie
  playerMoney += gain;
  casinoMoney -= gain;

  // Empêcher les valeurs négatives
  if (playerMoney < 0) playerMoney = 0;

  // Mise à jour de l'affichage
  playerMoneyElement.innerText = String(playerMoney);
  casinoMoneyElement.innerText = String(casinoMoney);

  // Affichage du résultat
  const gainText = gain > 0 ? `+${gain}` : String(gain);
  resultText.innerHTML = `
    <strong>Numéro tiré : <span style="color: #ffd700; font-size: 1.2em;">${random}</span></strong><br>
    ${gain > 0 ? "🎉 Gagné !" : "😞 Perdu"} ${
    gain !== 0 ? `(${gainText} milliers FCFA)` : ""
  }
  `;
  resultText.style.color = gain > 0 ? "#4ecdc4" : "#ff6b6b";

  // Message si le joueur n'a plus d'argent
  if (playerMoney === 0) {
    resultText.innerHTML += "<br><br>💸 Vous n'avez plus d'argent !";
  }
}
