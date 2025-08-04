$(document).ready(function () {
  $("#registerForm").submit(function (e) {
    e.preventDefault();

    // Clear old errors
    $(".error").text("");

    // Field values
    const firstName = $("#firstName").val().trim();
    const lastName = $("#lastName").val().trim();
    const phone = $("#phone").val().trim();
    const email = $("#email").val().trim();
    const password = $("#password").val();
    const confirmPassword = $("#confirmPassword").val();
    const termsChecked = $("#terms").is(":checked");

    // Regex patterns
    const nameRegex = /^[A-Za-z]{2,}$/;
    const phoneRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let valid = true;

    // Name validation
    if (!nameRegex.test(firstName) || !nameRegex.test(lastName)) {
      $("#nameError").text(
        "Enter valid first and last names (only letters, min 4 chars)"
      );
      valid = false;
    }

    // Phone & email validation
    if (!phoneRegex.test(phone)) {
      $("#contactError").text("Invalid phone (10 digits, starts with 6-9)");
      valid = false;
    } else if (!emailRegex.test(email)) {
      $("#contactError").text("Invalid email address");
      valid = false;
    }

    // Password validation
    if (!passwordRegex.test(password)) {
      $("#passError").text(
        "Password must have 8+ chars, uppercase, lowercase, number & special char"
      );
      valid = false;
    } else if (password !== confirmPassword) {
      $("#confirmError").text("Passwords do not match");
      valid = false;
    }

    // Terms & Conditions
    if (!termsChecked) {
      $("#termsError").text("You must accept the terms & conditions");
      valid = false;
    }

    if (valid) {
      alert("Form submitted successfully!");
      // Perform AJAX or form submission here
    }
  });
});
