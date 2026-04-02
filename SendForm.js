const validateData = (data) => {
  if (!data.name || data.name.length < 3) return false;
  if (!data.email || !data.email.includes('@')) return false;
  if (data.message.length < 50) return false;
  return true;
};

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOMContentLoaded callback!");
  const form = document.getElementById("contact-form");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); 

    const data = {
      name: form.querySelector("#user-name")?.value.trim() || "",
      email: form.querySelector("#user-email")?.value.trim() || "",
      phone: form.querySelector("#user-phone")?.value.trim() || "",
      message: form.querySelector("#user-message")?.value.trim() || "",
    };
    console.log(data);

    let isValid = validateData(data);
    const formValidateResult = form.querySelector(".contact-form_sending-result");

    if (!isValid) {
      formValidateResult.classList.remove("successText", "show");
      formValidateResult.classList.add("errorText", "show");
      formValidateResult.textContent = "Ошибка: Имя должно быть длиннее 3 символов, сообщение - длиннее 50 символов!";

      setTimeout(() => {
        formValidateResult.classList.remove("show");
        setTimeout(() => {
          formValidateResult.classList.remove("errorText");
          formValidateResult.textContent = "";
        }, 400);
      }, 4000);
      return;
    }

    formValidateResult.classList.remove("errorText", "show");
    formValidateResult.classList.add("successText", "show");
    formValidateResult.textContent = `Спасибо, ${data.name}! Ваше сообщение отправлено `;

    setTimeout(() => {
    formValidateResult.classList.remove("successText", "show");
    formValidateResult.textContent = "";
    }, 8000);
    
    form.reset();
  });
});
