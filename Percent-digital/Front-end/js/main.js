document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const statusText = document.getElementById("form-status");

  if (!form || !statusText) {
    console.error("Form or status element not found");
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const message = form.message.value.trim();

    if (!name || !form.email.value.trim() || !message) {
      statusText.textContent = "Please fill in all fields.";
      statusText.style.color = "red";
      return;
    }

    statusText.textContent = "Sending…";
    statusText.style.color = "#FF7A00";

    try {
      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email: form.email.value.trim(), message })
      });

      const result = await response.json();

      if (result.success) {
        statusText.textContent = "Message sent successfully!";
        statusText.style.color = "green";
        form.reset();
      } else {
        statusText.textContent = "Failed to send message.";
        statusText.style.color = "red";
      }
    } catch (error) {
      console.error(error);
      statusText.textContent = "Server error. Try again later.";
      statusText.style.color = "red";
    }
  });
});
  

