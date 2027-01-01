//majuscule pour sigle
const sigle = document.getElementById('sigle');
sigle.addEventListener('input', () => {
    sigle.value = sigle.value.toUppercase().replace(/[^A-Z-]/g, '');
});

//pour le comptage des caractères 
const descr = document.getElementById('descr');
const compteur = document.querySelector('.compteur span');

descr.addEventListener('input', () => {
    compteur.textContent = descr.value.length;
});

//pour le controle de saisie dans telephone
const tel = document.getElementById('tel');
tel.addEventListener('input', () => {
   let saisie = tel.value;
   if(saisie.startsWith('+221')) {
    saisie = saisie.slice(4);
   }
   else
    if(saisie.startsWith('+')){
        saisie = '';
    }

    //9 chiffres
    const c = saisie.replace(/[^0-9]/g, '').slice(0, 9);
    tel.value = ['+221', c.slice(0, 2), c.slice(2, 5), c.slice(5, 7), c.slice(7, 9)].filter(partie => partie).join(' ');
});