function displayList() {
  const fruits = document.getElementById('fruits');
  const items = fruits.querySelectorAll('p');

  const ul = document.createElement('ul');
  items.forEach((p) => {
    const li = document.createElement('li');
    li.textContent = p.textContent;
    ul.appendChild(li);
  });

  fruits.innerHTML = '';
  fruits.appendChild(ul);
}