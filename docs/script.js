$(document).ready(function () {
    $("#registrationForm").submit(function (e) {
        e.preventDefault();

        let name = $("#fullname").val().trim();
        let email = $("#email").val().trim();
        let phone = $("#phone").val().trim();
        let gender = $("#gender").val();
        let course = $("#course").val().trim();

        if (name === "" || email === "" || phone === "" || gender === "" || course === "") {
            alert("All fields are required!");
            return;
        }

        if (phone.length !== 10 || isNaN(phone)) {
            alert("Enter a valid 10-digit phone number");
            return;
        }

        alert("Form validated successfully!\n(PHP processing available in local XAMPP version)");
    });
});
