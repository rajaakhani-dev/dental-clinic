
// HTML Elements

const form = document.getElementById("bookingForm");
const bookingList = document.getElementById("bookingList");
const message = document.getElementById("message");

const patientInput = document.getElementById("patient");
const phoneInput = document.getElementById("phone");
const doctorInput = document.getElementById("doctor");
const serviceInput = document.getElementById("service");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Get bookings from LocalStorage

let bookings = JSON.parse(
  localStorage.getItem("dentalBookings")
) || [];

// Prevent past dates using local date

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;

// Mobile Menu

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("active");
});

nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("active");
  });
});

// Save Bookings

function saveBookings() {
  localStorage.setItem(
    "dentalBookings",
    JSON.stringify(bookings)
  );
}

// Booking Form

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const patient = patientInput.value.trim();
  const phone = phoneInput.value.trim();
  const doctor = doctorInput.value;
  const service = serviceInput.value;
  const date = dateInput.value;
  const time = timeInput.value;

  if (!patient) {
    message.textContent = "Please enter your name.";
    message.style.color = "red";
    return;
  }

  // Check duplicate slot

  const slotBooked = bookings.some(function (booking) {
    return (
      booking.doctor === doctor &&
      booking.date === date &&
      booking.time === time
    );
  });

  if (slotBooked) {
    message.textContent = "This time slot is already booked.";
    message.style.color = "red";
    return;
  }

  // Create booking object

  const booking = {
    id: Date.now(),
    patient: patient,
    phone: phone,
    doctor: doctor,
    service: service,
    date: date,
    time: time
  };

  // Add booking to array

  bookings.push(booking);

  saveBookings();
  displayBookings();

  message.textContent = "Appointment saved successfully!";
  message.style.color = "green";

  form.reset();
});

// Display Bookings

function displayBookings() {
  bookingList.innerHTML = "";

  if (bookings.length === 0) {
    bookingList.textContent = "No appointments found.";
    return;
  }

  bookings.forEach(function (booking) {
    const card = document.createElement("div");
    card.className = "booking-card";

    const heading = document.createElement("h3");
    heading.textContent = booking.patient;

    card.appendChild(heading);

    const details = [
      "Phone: " + booking.phone,
      "Doctor: " + booking.doctor,
      "Treatment: " + booking.service,
      "Date: " + booking.date,
      "Time: " + booking.time
    ];

    details.forEach(function (detail) {
      const p = document.createElement("p");
      p.textContent = detail;
      card.appendChild(p);
    });

    const cancelBtn = document.createElement("button");

    cancelBtn.className = "cancel-btn";
    cancelBtn.textContent = "Cancel Appointment";

    cancelBtn.addEventListener("click", function () {
      cancelBooking(booking.id);
    });

    card.appendChild(cancelBtn);
    bookingList.appendChild(card);
  });
}

// Cancel Booking

function cancelBooking(id) {
  const confirmed = confirm("Cancel this appointment?");

  if (!confirmed) {
    return;
  }

  bookings = bookings.filter(function (booking) {
    return booking.id !== id;
  });

  saveBookings();
  displayBookings();

  message.textContent = "Appointment cancelled.";
  message.style.color = "red";
}

// Display on page load

displayBookings();