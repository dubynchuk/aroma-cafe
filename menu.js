// Меню товарів
const menuData = {
  coffee: [
    { name: "Еспресо", description: "Класичний італійський напій", price: 45 },
    { name: "Американо", description: "Еспресо з гарячою водою", price: 50 },
    { name: "Капучіно", description: "Еспресо з молочною пінкою", price: 60 },
    { name: "Лате", description: "Ніжний кавовий напій з молоком", price: 65 },
    { name: "Флет Вайт", description: "Австралійська класика", price: 70 },
    { name: "Мокко", description: "Кава з шоколадом", price: 75 },
  ],
  tea: [
    { name: "Чорний чай", description: "Класичний цейлонський чай", price: 35 },
    { name: "Зелений чай", description: "Освіжаючий зелений чай", price: 35 },
    { name: "Чай з чебрецем", description: "Ароматний трав'яний чай", price: 40 },
    { name: "Фруктовий чай", description: "Мікс фруктів та ягід", price: 45 },
    { name: "М'ятний чай", description: "Освіжаючий м'ятний настій", price: 40 },
  ],
  desserts: [
    { name: "Тірамісу", description: "Італійський десерт з маскарпоне", price: 85 },
    { name: "Чізкейк", description: "Ніжний сирний торт", price: 80 },
    { name: "Круасан", description: "Французька випічка", price: 55 },
    { name: "Брауні", description: "Шоколадний пиріг", price: 70 },
    { name: "Макарон", description: "Французьке тістечко (3 шт)", price: 65 },
  ],
  snacks: [
    { name: "Сендвіч з куркою", description: "Свіжий сендвіч з грильованою куркою", price: 95 },
    { name: "Сендвіч з лососем", description: "Сендвіч з копченим лососем", price: 110 },
    { name: "Круасан з шинкою", description: "Круасан з шинкою та сиром", price: 75 },
    { name: "Салат Цезар", description: "Класичний салат з курчею", price: 120 },
    { name: "Панінi", description: "Гарячий італійський сендвіч", price: 85 },
  ],
}

function renderMenu(category) {
  const menuItemsContainer = document.getElementById("menu-items")
  const items = menuData[category]

  menuItemsContainer.innerHTML = items
    .map(
      (item) => `
        <div class="menu-item">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="menu-item-price">${item.price} грн</div>
        </div>
    `,
    )
    .join("")
}

// Ініціалізація меню
document.addEventListener("DOMContentLoaded", () => {
  renderMenu("coffee")

  const categoryButtons = document.querySelectorAll(".category-btn")
  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      // Видалити активний клас з усіх кнопок
      categoryButtons.forEach((b) => b.classList.remove("active"))
      // Додати активний клас до поточної кнопки
      this.classList.add("active")
      // Відобразити відповідну категорію
      const category = this.dataset.category
      renderMenu(category)
    })
  })
})
