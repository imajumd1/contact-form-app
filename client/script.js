document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim()
  };

  const responseBox = document.getElementById("responseMessage");

  try {
    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await res.json();
    responseBox.textContent = data.message || "Message sent!";
    responseBox.style.color = "green";
  } catch (error) {
    responseBox.textContent = "Something went wrong.";
    responseBox.style.color = "red";
  }
});
