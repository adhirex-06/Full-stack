const menuJSON = `{
  "restaurant": {
    "categories": [
      {
        "name": "Main Course",
        "items": [
          {"name": "Veg Biryani", "price": 120, "veg": true},
          {"name": "Chicken Biryani", "price": 180, "veg": false}
        ]
      },
      {
        "name": "Snacks",
        "items": [
          {"name": "Samosa", "price": 20, "veg": true},
          {"name": "Egg Puff", "price": 30, "veg": false}
        ]
      }
    ]
  }
}`;

let allItems = [];
let order = [];

function loadMenu() {
  const data = JSON.parse(menuJSON);
  allItems = data.restaurant.categories.flatMap(cat => cat.items);

  displayMenu(allItems);
  showSummary(allItems);
}

function displayMenu(items) {
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
      <p class="${item.veg ? "veg" : ""}">
        ${item.veg ? "Veg" : "Non-Veg"}
      </p>
      <button onclick="addToOrder('${item.name}')">Add</button>
    `;

    menuDiv.appendChild(card);
  });
}

function showSummary(items) {
  const vegItems = items.filter(i => i.veg);
  const totalPrice = items.reduce((sum, i) => sum + i.price, 0);

  document.getElementById("summary").innerHTML = `
    <h3>Summary</h3>
    <p>Total Items: ${items.length}</p>
    <p>Veg Items: ${vegItems.length}</p>
    <p>Total Price (All Items): ₹${totalPrice}</p>
    <button onclick="saveMenu()">Save Menu</button>
  `;
}

document.getElementById("search").addEventListener("keyup", e => {
  const text = e.target.value.toLowerCase();
  const filtered = allItems.filter(i =>
    i.name.toLowerCase().includes(text)
  );
  displayMenu(filtered);
});

function saveMenu() {
  localStorage.setItem("savedMenu", menuJSON);
  alert("Menu saved to localStorage!");
}


function addToOrder(name) {
  const item = allItems.find(i => i.name === name);
  order.push(item);
  updateOrder();
}

function updateOrder() {
  const orderList = document.getElementById("orderList");
  orderList.innerHTML = "";

  order.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    orderList.appendChild(li);
  });

  const total = order.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("total").textContent = total;
}

loadMenu();

