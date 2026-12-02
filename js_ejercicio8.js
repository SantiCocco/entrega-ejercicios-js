const textarea = document.getElementById('texto');
const contadorPalabras = document.getElementById('contador-palabras');
const contadorCaracteres = document.getElementById('contador-caracteres');

textarea.addEventListener('input', () => {
    const texto = textarea.value.trim();
    const palabras = texto.split(/\s+/).filter(palabra => palabra.length > 0);
    const caracteres = texto.replace(/\s/g, '');

    contadorPalabras.textContent = palabras.length;
    contadorCaracteres.textContent = caracteres.length;
});