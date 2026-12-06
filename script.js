document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let department = document.getElementById("department").value;
    let eventName = document.getElementById("event").value;

    let message = document.getElementById("message");

    message.innerHTML = "Registration Successful! Welcome " + name;

    alert("Your Registration is Successful!");

    console.log("Student Name: " + name);
    console.log("Email: " + email);
    console.log("Phone: " + phone);
    console.log("Department: " + department);
    console.log("Event: " + eventName);

});