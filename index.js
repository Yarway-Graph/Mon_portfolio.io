console.log("🚀 index.js chargé sur :", window.location.pathname);



// let connexion = document.getElementById("connexion")
// let formulaire = document.querySelector(".formulaire")

// formulaire.style.visibility = "hidden"

// connexion.addEventListener("click",() =>{
//     formulaire.style.visibility = "visible"
// })


let formulaire = document.getElementById("formulaire");
let email = document.getElementById("email");
let message = document.getElementById("message");
let envoyer = document.getElementById("envoyer");
let resultat = document.getElementById("resultat");

resultat.style.visibility = "hidden";

formulaire.addEventListener("submit" , async function(event) {
    event.preventDefault(); // Empecher le rechargement de la page

    // Desactiver le bouton pendant l'envoie
    envoyer.disabled = true;
    envoyer.textContent = "Envoie en cours...";
    resultat.textContent = "";

    // Recuperer les donnees su formulaire
    const formData = new FormData(formulaire);

    // URL fournis par formspree sur lequel on recevra les mails
    const FORMSPREE_URL = "https://formspree.io/f/mojrzjzj";

    try {
    // Envoyer les données avec fetch
    const response = await fetch(FORMSPREE_URL, {
      method: "POST",
      body: formData,
      headers: {
        "Accept": "application/json"
      }
    });
     // Traiter la réponse
    if (response.ok) {
      resultat.textContent = "Message envoyé avec succès !!!";
      resultat.style.color = "orangered";
      resultat.style.visibility = "visible";
      formulaire.reset(); // Vider le formulaire
    } else {
      throw new Error("Erreur lors de l'envoi");
    }

  } catch (error) {
    // Gérer les erreurs
    resultat.textContent = "❌ Oups : " + error.message;
    resultat.style.color = "red";
    
  } finally {
    // Toujours réactiver le bouton (succès ou échec)
    envoie.disabled = false;
    envoie.textContent = "Envoyer";
  }

});
