
async function ouvrir(num)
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