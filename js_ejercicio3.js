const addButton = document.getElementById("addItemButton");
const inputField = document.getElementById("itemInput");
const itemList = document.getElementById("itemList");

addButton.addEventListener("click", () => {
  const item = inputField.value;

  if (item) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = item;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Eliminar";
    deleteButton.className = "deleteButton";

    li.appendChild(span);
    li.appendChild(deleteButton);
    itemList.appendChild(li);
    inputField.value = "";
  }
});

itemList.addEventListener("click", (event) => {
  if (event.target.classList.contains("deleteButton")) {
    const li = event.target.parentElement;
    itemList.removeChild(li);
  }
});
