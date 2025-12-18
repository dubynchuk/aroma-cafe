// Обробка форми контактів
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form")

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault()

      const name = document.getElementById("name").value
      const email = document.getElementById("email").value
      const message = document.getElementById("message").value

      // Валідація
      if (!name || !email || !message) {
        alert("Будь ласка, заповніть всі поля форми.")
        return
      }

      // Імітація відправки форми
      alert(
        `Дякуємо, ${name}!\n\nВаше повідомлення успішно відправлено.\nМи зв'яжемося з вами на ${email} найближчим часом.`,
      )

      // Очищення форми
      contactForm.reset()
    })
  }
})
