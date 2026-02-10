document.addEventListener("DOMContentLoaded", () => {
  const nameEl = document.getElementById("name");
  const emailEl = document.getElementById("email");
  const regDateEl = document.getElementById("reg-date");

  const editBtn = document.getElementById("edit-profile");
  const editModal = document.getElementById("edit-modal");
  const editNameInput = document.getElementById("edit-name");
  const editEmailInput = document.getElementById("edit-email");
  const saveBtn = document.getElementById("save-profile");
  const cancelBtn = document.getElementById("cancel-profile");

  let user = null;

  fetch("https://fakestoreapi.com/users/1")
    .then((res) => res.json())
    .then((data) => {
      user = data;
      renderProfile();
    })
    .catch((err) => console.error("Error fetching user:", err));

  function renderProfile() {
    if (!user) return;
    nameEl.textContent = user.name.firstname + " " + user.name.lastname;
    emailEl.textContent = user.email;
    regDateEl.textContent = new Date().toLocaleDateString();
  }


   editBtn.addEventListener("click", () => {
    editNameInput.value = user.name.firstname + " " + user.name.lastname;
    editEmailInput.value = user.email;
    editModal.style.display = "flex";
  });

  cancelBtn.addEventListener("click", () => {
    editModal.style.display = "none";
  });


  saveBtn.addEventListener("click", () => {
    const fullName = editNameInput.value.trim();
    const email = editEmailInput.value.trim();

    if (!fullName || !email) {
        alert("Name and Email must not be empty");
    }

    const [first, ...lastParts] = fullName.split(" ");
    const last = lastParts.join(" ");

    user.name.firstname = first;
    user.name.lastname = last;
    user.email = email;

    renderProfile();
    editModal.style.display = "none";

    alert("profile updated succesfully!");
  })
});
