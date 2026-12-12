// CONTACT FORM
// Sends the form to Web3Forms in the background and shows a message on the
// page, so visitors stay on the site. Web3Forms then emails it to Mia.
(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("contact-status");
  var button = form.querySelector(".contact-submit");

  function show(text, kind) {
    status.textContent = text;
    status.className = "contact-status " + (kind || "");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (form.access_key.value === "YOUR_ACCESS_KEY_HERE") {
      show("The form isn't connected yet. Please try again later.", "is-error");
      return;
    }

    button.disabled = true;
    button.textContent = "Sending…";
    show("");

    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.success) {
          form.reset();
          show("Thanks! Your message is on its way. I'll get back to you soon.", "is-success");
        } else {
          show("Something went wrong. Please try again in a moment.", "is-error");
        }
      })
      .catch(function () {
        show("Couldn't send right now. Please check your connection and try again.", "is-error");
      })
      .then(function () {
        button.disabled = false;
        button.textContent = "Send message";
      });
  });
})();
