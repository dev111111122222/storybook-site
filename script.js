document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("storyForm");
const statusEl = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");
const ageSelect = document.getElementById("ageGroup");
const formatSelect = document.getElementById("format");

// Pre-fill age & format when clicking "Request a similar story"
document.querySelectorAll(".text-btn[data-age]").forEach((btn) => {
  btn.addEventListener("click", () => {
    ageSelect.value = btn.dataset.age;
    formatSelect.value = btn.dataset.format;
    document.getElementById("request").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("message").focus(), 450);
  });
});

// Send request directly to your email via Web3Forms
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const accessKey = form.querySelector('input[name="access_key"]').value.trim();
  if (!accessKey || accessKey === "YOUR_ACCESS_KEY_HERE") {
    statusEl.textContent =
      "Setup step needed: add your free Web3Forms access key inside index.html.";
    statusEl.className = "form-status info";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  statusEl.textContent = "";
  statusEl.className = "form-status";

  try {
    const formData = new FormData(form);
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });
    const result = await response.json();

    if (result.success) {
      statusEl.textContent =
        "Thank you! Your story request has been sent. I will reply by email soon.";
      statusEl.className = "form-status success";
      form.reset();
    } else {
      throw new Error(result.message || "Submission failed");
    }
  } catch (err) {
    statusEl.textContent =
      "Sorry, something went wrong while sending your request. Please try again.";
    statusEl.className = "form-status error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Story Request";
  }
});