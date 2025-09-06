document.getElementById("registrationForm").addEventListener("submit", function(e) {
      e.preventDefault();
      let isValid = true;

      // Get all inputs
      const firstName = document.getElementById("firstName");
      const middleName = document.getElementById("middleName");
      const lastName = document.getElementById("lastName");
      const batch = document.getElementById("batch");
      const technology = document.getElementById("technology");
      const idNumber = document.getElementById("idNumber");
      const contact = document.getElementById("contact");

      // Reset error messages
      document.querySelectorAll(".error-message").forEach(el => el.style.display = "none");

      // Validation checks
      if (firstName.value.trim() === "") {
        document.getElementById("firstNameError").style.display = "block";
        isValid = false;
      }
      if (middleName.value.trim() === "") {
        document.getElementById("middleNameError").style.display = "block";
        isValid = false;
      }
      if (lastName.value.trim() === "") {
        document.getElementById("lastNameError").style.display = "block";
        isValid = false;
      }
      if (batch.value.trim() === "") {
        document.getElementById("batchError").style.display = "block";
        isValid = false;
      }
      if (technology.value === "") {
        document.getElementById("technologyError").style.display = "block";
        isValid = false;
      }
      if (idNumber.value.trim() === "") {
        document.getElementById("idNumberError").style.display = "block";
        isValid = false;
      }
      if (!/^\d{11}$/.test(contact.value.trim())) {
        document.getElementById("contactError").style.display = "block";
        isValid = false;
      }

      // If all good
      if (isValid) {
        document.getElementById("successMessage").style.display = "block";
        this.reset();
      } else {
        document.getElementById("successMessage").style.display = "none";
      }
    });