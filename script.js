// script.js (Option B: save data, reload empty form)

// REMOVE AUTO-FILL — Option B requires this
// (Do not load data into the form automatically on page load)

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("continueBtn");
  if (!btn) {
    console.error("continueBtn not found");
    return;
  }

  btn.addEventListener("click", function () {
    const errors = [];

    const cardNumber = (document.getElementById("ccnum").value || "").replace(/[\s-]/g, "");
    const cvv = (document.getElementById("cvv").value || "").trim();
    const email = (document.getElementById("email").value || "").trim();

    if (!/^\d{16}$/.test(cardNumber)) {
      errors.push("Card number must be 16 digits.");
    }
    if (!/^\d{3,4}$/.test(cvv)) {
      errors.push("CVV must be 3 or 4 digits.");
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      errors.push("Enter a valid email address.");
    }

    if (errors.length > 0) {
      alert(errors.join("\n"));
      return;
    }

    // Save non-sensitive details
    const formData = {
      fullName: (document.getElementById("fname").value || "").trim(),
      email: email,
      address: (document.getElementById("adr").value || "").trim(),
      city: (document.getElementById("city").value || "").trim(),
      state: (document.getElementById("state").value || "").trim(),
      zip: (document.getElementById("zip").value || "").trim(),
      cardName: (document.getElementById("cname").value || "").trim(),
      expMonth: (document.getElementById("expmonth").value || "").trim(),
      expYear: (document.getElementById("expyear").value || "").trim(),
      savedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem("checkoutDetails", JSON.stringify(formData));
    } catch (err) {
      console.warn("Could not save to localStorage:", err);
    }

    alert("Your details have been validated and submitted!");

    // ⭐ Clear form before reload
    document.getElementById("checkoutForm").reset();

    // Reload page (page loads empty since autofill is removed)
    window.location.reload();
  });
  // to return data on console
  const data = JSON.parse(localStorage.getItem("checkoutDetails"));
console.log(data);

});
