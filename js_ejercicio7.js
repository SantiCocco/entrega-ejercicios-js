const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}|;:,.<>?';
const longitud = document.getElementById('longitud');
const generarBtn = document.getElementById('generarBtn');
const resultado = document.getElementById('resultado');
const errorElement = document.querySelector('.error');

generarBtn.addEventListener('click', function() {
  const longitudValor = parseInt(longitud.value);
  if (isNaN(longitudValor) || longitudValor < 4) {
    errorElement.textContent = 'Por favor, ingrese un número válido mayor o igual a 4.';
    resultado.value = '';
    return;
  }

  errorElement.textContent = '';
  
  let password = '';
  for (let i = 0; i < longitudValor; i++) {
    const randomIndex = Math.floor(Math.random() * caracteres.length);
    password += caracteres[randomIndex];
  }

  resultado.value = password;
});

