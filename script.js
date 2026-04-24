function sendEmail() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let result = document.getElementById("result");
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email)) {
    result.innerHTML = "Enter a valid email!";
    result.style.color = "red";
    return;
}

    

    let link = "https://mail.google.com/mail/?view=cm&fs=1&to=abc@gmail.com"
        + "&su=Travel Website Message"
        + "&body=Name: " + name
        + "%0AEmail: " + email
        + "%0AMessage: " + message;

    window.open(link, "_blank");

    result.innerHTML = "Opening Gmail...";
    result.style.color = "green";
}
