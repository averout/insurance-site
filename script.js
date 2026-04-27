const form = document.getElementById("insuranceForm");
const message = document.getElementById("message");

if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const insuranceType = document.getElementById("insuranceType").value;
    const contact = document.querySelector('input[name="contact"]:checked');
    const agree = document.getElementById("agree").checked;

    if (name.length < 5) {
      showMessage("Введите ФИО полностью.", false);
      return;
    }

    if (phone.length < 10) {
      showMessage("Введите корректный номер телефона.", false);
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      showMessage("Введите корректный email.", false);
      return;
    }

    if (insuranceType === "") {
      showMessage("Выберите вид страхования.", false);
      return;
    }

    if (!contact) {
      showMessage("Выберите удобный способ связи.", false);
      return;
    }

    if (!agree) {
      showMessage("Необходимо согласие на обработку персональных данных.", false);
      return;
    }

    showMessage("Заявка отправлена. Специалист свяжется с вами для консультации.", true);
    form.reset();
  });
}

function showMessage(text, success) {
  message.textContent = text;
  message.style.color = success ? "#15803d" : "#c62828";
}