const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

searchInput.addEventListener('input', () => {
  const filter = searchInput.value.toLowerCase();
  const items = searchResults.getElementsByTagName('li');

  for (let item of items) {
    const itemText = item.textContent;
    if (itemText.toLowerCase().includes(filter)) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  }
});