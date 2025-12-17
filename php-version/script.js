$(document).ready(function () {
    $("#registrationForm").submit(function () {

        let name = $("#fullname").val().trim();
        let email = $("#email").val().trim();
        let phone = $("#phone").val().trim();
        let gender = $("#gender").val();
        let course = $("#course").val().trim();

        if (name === "" || email === "" || phone === "" || gender === "" || course === "") {
            alert("All fields are required!");
            return false;
        }

        if (phone.length !== 10 || isNaN(phone)) {
            alert("Enter a valid 10-digit phone number");
            return false;
        }

        return true;
    });
});
