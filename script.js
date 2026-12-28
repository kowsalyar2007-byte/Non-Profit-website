function donate() {
    alert("Thank you for supporting Hope Foundation!");
}

function submitForm(event) {
    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}