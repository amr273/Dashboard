const deleteIcons = document.querySelectorAll(".delete-icon");
deleteIcons.forEach((icon) => {
  icon.addEventListener("click", () => {
    icon.parentElement.querySelector(".info").classList.toggle("deleted");
  });
});


// Settings
const changeEmail = document.querySelector(".change-email");
const emailInput = document.querySelector("#mail");

if (changeEmail) {
  changeEmail.addEventListener("click", function (e) {
    e.preventDefault();

    emailInput.disabled = false;
    emailInput.focus();
    emailInput.style.cursor = "initial";
    emailInput.value = "";
  });
}

// Friends
const removeButtons = document.querySelectorAll(".friend .bg-red");

removeButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    button.closest(".friend").remove();
  });
})