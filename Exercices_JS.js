
//--------[Exercices 1]:---------- 

/* alert("BONJOUR 🖐️ ET BIENVENUE SUR NOTRE SYSTEME 💁‍♂️");

const name = prompt("Comment t'appelles-tu? ");
const age = prompt(`Quel age as-tu ${name} ?`);
new_age = age.trim();

if (isNaN(new_age)) {
    console.log("Erreur: Accès refusé 🤣");    
    alert("Ce n'est pas un nombre 🙏");
}else{
    if (parseInt(new_age) == 0) {
        console.log("Erreur: Accès refusé 🤣");
        alert("Veuillez entrer un new_age > 0 🙏");
    }else if(parseInt(new_age) >= 18){
        console.log("🥳 Accès autorisé ✅");
        alert(`Bienvenue ${name}!`);
    }else{
        console.log("Erreur: Accès refusé 🤣");
        alert("Accès refusé 🤣, Il vous faut au moins 18 ans pour acceder au Club.");
    }
}

console.log("Le type de la variable age est: " + typeof(new_age));
alert(`AUREVOIR ${name} 🖐️`);
*/
//---------[Exercice 2]:---------

/*const TVA = 0.2;
const HT = prompt("Entre le prix Hors-Taxe (HT 💸)👇: ");

if (isNaN(HT)) {
    console.error("Valeur invalide ❎");
}else{
    const prix = parseInt(HT);
    let TTC = HT*(TVA + 1);
    TTC = TTC.toString();
    console.log("👉 Prix TTC = " + TTC + "FCFA.🙏");
    console.log("Le type de la variable TTC est 👉 " + typeof(TTC));
}
*/
//----[Exercices 3]:-------
/*const color = prompt("Entrer la couleur du feu de signalisation 👇(vert🟢/rouge🔴/orange🟠)");

switch (color.toLowerCase()) {
    case "rouge" && "red":
        console.error("🛑 STOP");
        break;
    case "orange":
        console.warn("RALENTIR");
        break;
    case "vert" && "green":
        console.log("AVANCER 👉...");
        break;
    default:
        console.error("Couleur inconnue 😶‍🌫️");
}

console.log("Le type de la variable couleur est 👉 " + typeof(color));
*/
//--------[Exercice 4]:----------

/*alert("BONJOUR 🖐️ ET BIENVENUE SUR NOTRE MINI-SYSTEME 💁‍♂️");

const name = prompt("Comment t'appelles-tu❔");

if (name === null) {
    alert("Tu as Annuler, Bye.🖐️");
}else if(name.trim() === ""){
    alert("Tu n'as rien entré 🥲");
}else{
    let age = prompt(`Quel age as-tu ${name} ❔`);
        
    if (isNaN(age) || age <= 0) {
        alert("Age invalide!❎");
        console.error("Age invalide!");
    }else{
        const estEtudiant = confirm("Etes-vous etudiant❔(OUI 👉 OK) et (NON 👉 ANNULER)");
        age = parseInt(age);
        age = age.toString();
        console.log(`Nom: ${name} \nAge: ${age}\nEtudiant: ${estEtudiant}\nType age: `+ typeof(age));
        if (estEtudiant) {
            console.log("Tarif étudiant appliqué 💸");
        }else{
            console.warn("Tarif normal 🤑");
        }
        alert("Profil enregistré ✅");
    }

}
*/
//----------------FIN DES EXERCICES-----------------------
