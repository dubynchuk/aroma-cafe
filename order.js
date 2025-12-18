// Калькулятор замовлення
const orderData = {
  coffee: [
    { id: 1, name: "Еспресо", description: "Класичний італійський напій", price: 45 },
    { id: 2, name: "Американо", description: "Еспресо з гарячою водою", price: 50 },
    { id: 3, name: "Капучіно", description: "Еспресо з молочною пінкою", price: 60 },
    { id: 4, name: "Лате", description: "Ніжний кавовий напій з молоком", price: 65 },
    { id: 5, name: "Флет Вайт", description: "Австралійська класика", price: 70 },
    { id: 6, name: "Мокко", description: "Кава з шоколадом", price: 75 },
  ],
  tea: [
    { id: 7, name: "Чорний чай", description: "Класичний цейлонський чай", price: 35 },
    { id: 8, name: "Зелений чай", description: "Освіжаючий зелений чай", price: 35 },
    { id: 9, name: "Чай з чебрецем", description: "Ароматний трав'яний чай", price: 40 },
    { id: 10, name: "Фруктовий чай", description: "Мікс фруктів та ягід", price: 45 },
  ],
  desserts: [
    { id: 11, name: "Тірамісу", description: "Італійський десерт з маскарпоне", price: 85 },
    { id: 12, name: "Чізкейк", description: "Ніжний сирний торт", price: 80 },
    { id: 13, name: "Круасан", description: "Французька випічка", price: 55 },
    { id: 14, name: "Брауні", description: "Шоколадний пиріг", price: 70 },
  ],
  snacks: [
    { id: 15, name: "Сендвіч з куркою", description: "Свіжий сендвіч з грильованою куркою", price: 95 },
    { id: 16, name: "Сендвіч з лососем", description: "Сендвіч з копченим лососем", price: 110 },
    { id: 17, name: "Круасан з шинкою", description: "Круасан з шинкою та сиром", price: 75 },
    { id: 18, name: "Салат Цезар", description: "Класичний салат з курчею", price: 120 },
  ],
}

// Об'єднуємо всі товари в один масив
const allItems = [...orderData.coffee, ...orderData.tea, ...orderData.desserts, ...orderData.snacks]

// Об'єкт для зберігання замовлення
let currentOrder = {}

// Функція відображення товарів
function renderOrderItems() {
  const container = document.getElementById("order-items")

  container.innerHTML = allItems
    .map(
      (item) => `
        <div class="order-item">
            <div class="order-item-header">
                <span class="order-item-title">${item.name}</span>
                <span class="order-item-price">${item.price} грн</span>
            </div>
            <p class="order-item-desc">${item.description}</p>
            <div class="quantity-control">
                <label for="qty-${item.id}">Кількість:</label>
                <input 
                    type="number" 
                    id="qty-${item.id}" 
                    min="0" 
                    max="99" 
                    value="0" 
                    data-id="${item.id}"
                    data-name="${item.name}"
                    data-price="${item.price}"
                >
            </div>
        </div>
    `,
    )
    .join("")

  // Додаємо обробники подій для інпутів
  const inputs = container.querySelectorAll('input[type="number"]')
  inputs.forEach((input) => {
    input.addEventListener("input", updateOrder)
  })
}

// Функція оновлення замовлення
function updateOrder(event) {
  const input = event.target
  const itemId = input.dataset.id
  const itemName = input.dataset.name
  const itemPrice = Number.parseInt(input.dataset.price)
  const quantity = Number.parseInt(input.value) || 0

  if (quantity > 0) {
    currentOrder[itemId] = {
      name: itemName,
      price: itemPrice,
      quantity: quantity,
    }
  } else {
    delete currentOrder[itemId]
  }

  renderOrderSummary()
}

// Функція відображення підсумку замовлення
function renderOrderSummary() {
  const orderList = document.getElementById("order-list")
  const subtotalElement = document.getElementById("order-subtotal")
  const totalElement = document.getElementById("order-total")

  // Перевірка, чи є товари в замовленні
  const orderItems = Object.values(currentOrder)

  if (orderItems.length === 0) {
    orderList.innerHTML = '<p class="empty-order">Ваше замовлення порожнє</p>'
    subtotalElement.textContent = "0 грн"
    totalElement.textContent = "0 грн"
    return
  }

  // Відображення товарів
  orderList.innerHTML = orderItems
    .map(
      (item) => `
        <div class="order-list-item">
            <div class="order-list-item-name">
                <span class="order-list-item-qty">${item.quantity}x</span>
                <span>${item.name}</span>
            </div>
            <span class="order-list-item-price">${item.price * item.quantity} грн</span>
        </div>
    `,
    )
    .join("")

  // Підрахунок суми
  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  subtotalElement.textContent = `${subtotal} грн`
  totalElement.textContent = `${subtotal} грн`
}

// Обробка оформлення замовлення
document.addEventListener("DOMContentLoaded", () => {
  renderOrderItems()

  const submitButton = document.getElementById("submit-order")
  submitButton.addEventListener("click", () => {
    const orderItems = Object.values(currentOrder)

    if (orderItems.length === 0) {
      alert("Ваше замовлення порожнє. Будь ласка, оберіть товари.")
      return
    }

    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const itemsList = orderItems.map((item) => `${item.name} x${item.quantity}`).join("\n")

    alert(
      `Дякуємо за замовлення!\n\nВаше замовлення:\n${itemsList}\n\nДо сплати: ${total} грн\n\nМи зв'яжемося з вами найближчим часом.`,
    )

    // Очищення замовлення
    currentOrder = {}
    document.querySelectorAll('input[type="number"]').forEach((input) => (input.value = 0))
    renderOrderSummary()
  })
})
