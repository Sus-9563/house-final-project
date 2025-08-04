document.getElementById("propertyForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let form = e.target;
    let isValid = true;
    let fields = form.querySelectorAll("input, select, textarea");

    fields.forEach(field => {
      if (field.hasAttribute("required") && !field.value.trim()) {
        field.classList.add("is-invalid");
        isValid = false;
      } else {
        field.classList.remove("is-invalid");
      }
    });

    if (isValid) {
      alert("Form submitted successfully!");
      form.reset();
      fields.forEach(f => f.classList.remove("is-invalid"));
    } else {
      alert("Please fill out all required fields.");
    }
  });