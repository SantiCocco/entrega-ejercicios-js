function colorAleatorio() {
  let red = Math.floor(Math.random() * 256);
  let green = Math.floor(Math.random() * 256);
  let blue = Math.floor(Math.random() * 256);
  return `rgb(${red}, ${green}, ${blue})`;
}

const button = document.getElementById("cambiarColor");
button.addEventListener("click", () => {
  document.body.style.backgroundColor = colorAleatorio();
});