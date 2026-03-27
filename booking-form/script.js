const bookingForm = document.getElementById("bookingForm");
const summaryContent = document.getElementById("summaryContent");
const checkInInput = document.getElementById("checkIn");
const checkOutInput = document.getElementById("checkOut");

const formatDate = (dateValue) => {
  if (!dateValue) {
    return "Not selected";
  }

  const date = new Date(dateValue);
  return date.toLocaleDateString("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const getFormValues = () => ({
  fullName: document.getElementById("fullName").value.trim(),
  email: document.getElementById("email").value.trim(),
  destination: document.getElementById("destination").value,
  guests: document.getElementById("guests").value,
  checkIn: checkInInput.value,
  checkOut: checkOutInput.value,
  requests: document.getElementById("requests").value.trim(),
});

const renderSummary = (message = "") => {
  const values = getFormValues();

  const summaryItems = [
    ["Guest Name", values.fullName || "Waiting for input"],
    ["Email", values.email || "Waiting for input"],
    ["Destination", values.destination || "Choose a destination"],
    ["Guests", values.guests || "Select number of guests"],
    ["Check-in", formatDate(values.checkIn)],
    ["Check-out", formatDate(values.checkOut)],
    ["Special Requests", values.requests || "No requests added yet"],
  ];

  summaryContent.innerHTML = `
    ${message ? `<p class="summary__success">${message}</p>` : ""}
    <ul>
      ${summaryItems
        .map(
          ([label, value]) =>
            `<li><strong>${label}:</strong> ${value}</li>`
        )
        .join("")}
    </ul>
  `;
};

const today = new Date().toISOString().split("T")[0];
checkInInput.min = today;
checkOutInput.min = today;

checkInInput.addEventListener("change", () => {
  checkOutInput.min = checkInInput.value || today;

  if (checkOutInput.value && checkOutInput.value < checkInInput.value) {
    checkOutInput.value = "";
  }

  renderSummary();
});

checkOutInput.addEventListener("change", renderSummary);

bookingForm.addEventListener("input", renderSummary);

bookingForm.addEventListener("reset", () => {
  setTimeout(() => {
    checkInInput.min = today;
    checkOutInput.min = today;
    renderSummary();
  }, 0);
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const values = getFormValues();

  if (!values.fullName || !values.email || !values.destination || !values.guests || !values.checkIn || !values.checkOut) {
    renderSummary("Please complete all required booking details.");
    return;
  }

  if (values.checkOut < values.checkIn) {
    renderSummary("Check-out date must be after the check-in date.");
    return;
  }

  renderSummary("Booking confirmed. Your reservation details are ready.");
});

renderSummary();
