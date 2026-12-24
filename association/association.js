
/*  async function ouvrir(num)
{
    const rep = await fetch("association.json");
    const liste = await rep.json();
    const club = liste[num];

    document.getElementById("logo-ciugb").src = club.logo;
    document.getElementById("nom-ciugb").textContent = club.nom;
    document.getElementById("cigle-ciugb").textContent=club.sigle;
    document.getElementById("categorie-ciugb").textContent=club.categorie;
    document.getElementById("ufr-ciugb").textContent=club.ufr;
    document.getElementById("description-ciugb").textContent=club.description;
    document.getElementById("date-ciugb").textContent=club.date_creation;
    document.getElementById("nbr-ciugb").textContent=club.nombre_membres;
}

ouvrir(0);
ouvrir(1);
ouvrir(2);
*/
const compt = document.getElementById("compteur");
const liste_cartes = document.getElementById("association");
async function chargerAsso(){
    
    const lejson = await fetch("association.json");
    const liste = await lejson.json();
    affichage(liste);
}

async function affichage(liste_association)
{
    if(liste_association.length === 0)
    {
        compt.textContent = "aucune association trouvées";
        return;
    }
    compt.textContent = liste_association.length + " association(s) trouvé(es)";
    liste_cartes.innerHTML = "";
    for(let i=0;i<liste_association.length;i++)
    {
        const asso = liste_association[i];
        const carte = document.createElement("div");
        carte.className = "carte";
        const logo = document.createElement("img")
        logo.className = "logo";
        logo.src = asso.logo;
        logo.alt = "logo de "+ asso.nom;
        const nom = document.createElement("h3");
        nom.className ="nom";
        nom.textContent = asso.nom;
        const sigle = document.createElement("h4");
        sigle.className = "sigle";
        sigle.textContent = asso.sigle;
        const ufr = document.createElement("span");
        ufr.className = "ufr";
        ufr.textContent = asso.ufr;
        const categorie = document.createElement("span");
        if(asso.categorie=="Amicale")
            categorie.className = "categorie" + "A";
        if(asso.categorie=="Scientifique")
            categorie.className = "categorie" + "Sc";
        if(asso.categorie=="Culturelle")
            categorie.className = "categorie" + "C";
        if(asso.categorie=="Sportive")
            categorie.className = "categorie" + "Sp";
        if(asso.categorie=="Religieuse")
            categorie.className = "categorie" + "R";
        if(asso.categorie=="Humanitaire")
            categorie.className = "categorie" + "H";
        categorie.textContent = asso.categorie;
        const ufr_categorie = document.createElement("p");
        ufr_categorie.className = "ufr_categorie";
        ufr_categorie.append(categorie," ",ufr);
        const hori = document.createElement("hr");
        const description = document.createElement("p");
        description.className = "description";
        description.textContent = asso.description;
        const fleche = document.createElement("span");
        fleche.className="fleche";
        fleche.textContent="→";
        const emoji1 = document.createElement("span");
        emoji1.className="emoji1";
        emoji1.textContent="📆";
        const emoji2 = document.createElement("span");
        emoji2.className="emoji2";
        emoji2.textContent="👥";
        const date = document.createElement("span");
        date.className = "date";
        date.append(emoji1,asso.date_creation);
        const membre = document.createElement("span");
        membre.className = "membre";
        membre.append(emoji2,asso.nombre_membres, " membre(s)");
        const date_membre = document.createElement("p");
        date_membre.className = "date_membre " ;
        date_membre.append(date,membre,fleche);
        const bouton = document.createElement("button");
        bouton.className = "bouton";
        carte.appendChild(logo);
        carte.appendChild(nom);
        carte.appendChild(sigle);
        carte.appendChild(ufr_categorie);
        carte.appendChild(description);
        carte.appendChild(hori);
        carte.appendChild(date_membre);
        bouton.appendChild(carte);
        liste_cartes.appendChild(bouton);

    }
}

chargerAsso();
