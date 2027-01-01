const descr = document.getElementById('descr');
const compteur = document.querySelector('.compteur span');

descr.addEventListener('input', () => {
    compteur.textContent = descr.value.length;
});