// Golden Scissors Salon: interactive UI, booking flow, Razorpay payments, slider, theme, and animations.

// ─── IMPORTANT: Replace this with your actual Razorpay Key ID ─────────────────
// Get your key from: https://dashboard.razorpay.com/app/keys
const RAZORPAY_KEY_ID = "rzp_test_YOUR_KEY_ID_HERE";
// ──────────────────────────────────────────────────────────────────────────────

const services = [
  { name: "Men Haircut", category: "men", price: 299, icon: "✂", description: "A sharp consultation-led cut finished with clean styling." },
  { name: "Beard Styling", category: "men", price: 249, icon: "◆", description: "Shape, line work, and grooming for a refined beard profile." },
  { name: "Beard Trim", category: "men", price: 149, icon: "◇", description: "Quick trim and tidy-up for everyday confidence." },
  { name: "Hair Coloring", category: "premium", price: 799, icon: "◐", description: "Rich color, grey coverage, global color, and creative tones." },
  { name: "Hair Spa", category: "premium", price: 999, icon: "✦", description: "Deep nourishment for smoother, softer, shinier hair." },
  { name: "Shaving", category: "men", price: 199, icon: "⌁", description: "Classic shave with a smooth finish and skin comfort." },
  { name: "Facial Treatments", category: "premium", price: 999, icon: "◌", description: "Glow-focused care for tired, dull, or stressed skin." },
  { name: "Head Massage", category: "men", price: 399, icon: "☉", description: "Relaxing pressure work to refresh your scalp and mood." },
  { name: "Keratin Treatment", category: "premium", price: 3499, icon: "❋", description: "Frizz control and long-lasting smoothness with premium products." },
  { name: "Groom Package", category: "premium", price: 1499, icon: "★", description: "Haircut, beard grooming, facial cleanup, and finishing style." },
  { name: "Women Haircut", category: "women", price: 599, icon: "✂", description: "Face-framing shapes, layers, trims, and polished blow-dry." },
  { name: "Hair Straightening", category: "women", price: 2999, icon: "━", description: "Sleek, manageable hair with a smooth professional finish." },
  { name: "Smoothening", category: "women", price: 2499, icon: "≋", description: "Soft, natural-looking smoothness for easier daily styling." },
  { name: "Balayage", category: "women", price: 3499, icon: "◒", description: "Dimensional hand-painted color with a premium salon finish." },
  { name: "Cleanup", category: "women", price: 599, icon: "◦", description: "A quick skin refresh for brightness and clarity." },
  { name: "Bridal Makeup", category: "premium", price: 7999, icon: "♕", description: "Elegant bridal glam designed for your outfit and event." },
  { name: "Party Makeup", category: "women", price: 2499, icon: "✧", description: "Camera-ready makeup for celebrations, shoots, and evenings." },
  { name: "Waxing", category: "women", price: 499, icon: "◍", description: "Professional waxing with clean technique and skin care." },
  { name: "Manicure", category: "women", price: 699, icon: "▱", description: "Nail shaping, cuticle care, massage, and polish." },
  { name: "Pedicure", category: "women", price: 899, icon: "▰", description: "Foot care, exfoliation, massage, and premium polish." },
  { name: "Nail Art", category: "women", price: 999, icon: "✶", description: "Detailed nail styling from minimal accents to statement designs." },
  { name: "Skincare Treatments", category: "premium", price: 1499, icon: "◉", description: "Targeted care for glow, hydration, texture, and tone." }
];

const reviews = [
  {
    name: "Priya R.",
    text: "The bridal makeup was flawless and stayed fresh through the whole event. The team made everything feel calm and premium.",
    stars: 5
  },
  {
    name: "Rahul S.",
    text: "Best haircut and beard styling I have had in Maninagar. Clean space, great consultation, and very polished service.",
    stars: 5
  },
  {
    name: "Meera D.",
    text: "My hair spa and color came out beautiful. The salon has a luxurious feel without being intimidating.",
    stars: 5
  }
];

const serviceGrid = document.querySelector("#serviceGrid");
const serviceSelect = document.querySelector("#service");
const addServiceBtn = document.querySelector("#addServiceBtn");
const selectedServicesBox = document.querySelector("#selectedServices");
const bookingForm = document.querySelector("#bookingForm");
const liveSummary = document.querySelector("#liveSummary");
const dateInput = document.querySelector("#date");
const navLinks = document.querySelector("#navLinks");
const menuToggle = document.querySelector("#menuToggle");
const themeToggle = document.querySelector("#themeToggle");
const siteHeader = document.querySelector("#siteHeader");
const backToTop = document.querySelector("#backToTop");
const successModal = document.querySelector("#successModal");
const modalTitle = document.querySelector("#modalTitle");
const modalText = document.querySelector("#modalText");
const modalClose = document.querySelector("#modalClose");
const modalDone = document.querySelector("#modalDone");
const modalWhatsapp = document.querySelector("#modalWhatsapp");
const reviewCard = document.querySelector("#reviewCard");
const sliderDots = document.querySelector("#sliderDots");
const contactForm = document.querySelector("#contactForm");
const whatsappFloat = document.querySelector(".whatsapp-float");
let currentReview = 0;
let sliderTimer;
let selectedBookingServices = [];
const salonPhoneDisplay = "8780821310";
const salonWhatsappNumber = "918780821310";

function hideLoader() {
  document.querySelector("#loader").classList.add("hidden");
}

function formatPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

function renderServices(filter = "all") {
  const visibleServices = filter === "all" ? services : services.filter((service) => service.category === filter);
  serviceGrid.innerHTML = visibleServices.map((service) => `
    <article class="service-card reveal visible" data-category="${service.category}">
      <div class="service-icon" aria-hidden="true">${service.icon}</div>
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <footer>
        <strong>${formatPrice(service.price)}</strong>
        <button type="button" data-service="${service.name}">Book Now</button>
      </footer>
    </article>
  `).join("");
}

function populateServiceSelect() {
  serviceSelect.innerHTML += services.map((service) => (
    `<option value="${service.name}" data-price="${service.price}">${service.name} - ${formatPrice(service.price)}</option>`
  )).join("");
}

function setMinimumDate() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

function updateSummary() {
  const formData = new FormData(bookingForm);
  const totalPrice = selectedBookingServices.reduce((total, service) => total + service.price, 0);
  const serviceNames = selectedBookingServices.map((service) => service.name).join(", ");

  if (!selectedBookingServices.length && !formData.get("date") && !formData.get("time")) {
    liveSummary.innerHTML = "<p>Add one or more services, then select a date and time to preview your appointment.</p>";
    return;
  }

  liveSummary.innerHTML = `
    <div class="summary-list">
      <div><span>Services</span><strong>${serviceNames || "No services added"}</strong></div>
      <div><span>Total</span><strong>${selectedBookingServices.length ? formatPrice(totalPrice) : "Pending"}</strong></div>
      <div><span>Date</span><strong>${formData.get("date") || "Pending"}</strong></div>
      <div><span>Time</span><strong>${formData.get("time") || "Pending"}</strong></div>
      ${selectedBookingServices.length ? `<div class="pay-note"><span>💳 Full payment required at booking</span></div>` : ""}
    </div>
  `;
}

function renderSelectedServices() {
  if (!selectedBookingServices.length) {
    selectedServicesBox.innerHTML = "<p>No services added yet.</p>";
    updateSummary();
    return;
  }

  selectedServicesBox.innerHTML = selectedBookingServices.map((service) => `
    <div class="selected-service-chip">
      <strong>${service.name}</strong>
      <span>${formatPrice(service.price)}</span>
      <button type="button" aria-label="Remove ${service.name}" data-remove-service="${service.name}">×</button>
    </div>
  `).join("");
  updateSummary();
}

function addServiceToBooking(serviceName) {
  const service = services.find((item) => item.name === serviceName);
  if (!service) return;

  const alreadyAdded = selectedBookingServices.some((item) => item.name === service.name);
  if (alreadyAdded) {
    openModal(`${service.name} is already added to this booking.`, "Already Added");
    return;
  }

  selectedBookingServices.push(service);
  serviceSelect.value = "";
  renderSelectedServices();
}

function saveBooking(booking) {
  const bookings = JSON.parse(localStorage.getItem("goldenScissorsBookings") || "[]");
  bookings.push(booking);
  localStorage.setItem("goldenScissorsBookings", JSON.stringify(bookings));
}

function getSavedBookings() {
  return JSON.parse(localStorage.getItem("goldenScissorsBookings") || "[]");
}

function hasSlotConflict(date, time) {
  return getSavedBookings().some((booking) => booking.date === date && booking.time === time);
}

function createWhatsAppUrl(message) {
  return `https://wa.me/${salonWhatsappNumber}?text=${encodeURIComponent(message)}`;
}

function createBookingWhatsAppMessage(booking) {
  const serviceLines = booking.services.map((service, index) => (
    `${index + 1}. ${service.name} - ${formatPrice(service.price)}`
  )).join("\n");
  const notes = booking.notes ? booking.notes : "No special notes";
  const paymentInfo = booking.paymentId
    ? `\n💳 Payment ID: ${booking.paymentId}\n✅ Payment Status: PAID`
    : "\n💳 Payment: Pending";

  return `Hello Golden Scissors Salon (${salonPhoneDisplay}),\n\nAppointment Booking Confirmed 🎉\n\nName: ${booking.name}\nPhone: ${booking.phone}\nEmail: ${booking.email}\nDate: ${booking.date}\nTime: ${booking.time}\n\nServices:\n${serviceLines}\n\nTotal: ${formatPrice(booking.totalPrice)}${paymentInfo}\nNotes: ${notes}\n\nPlease confirm my slot.`;
}

function openModal(message, title = "Booking Confirmed", whatsappUrl = "") {
  modalTitle.textContent = title;
  modalText.textContent = message;
  modalWhatsapp.classList.toggle("show", Boolean(whatsappUrl));
  modalWhatsapp.href = whatsappUrl || `https://wa.me/${salonWhatsappNumber}`;
  successModal.classList.add("show");
  successModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  successModal.classList.remove("show");
  successModal.setAttribute("aria-hidden", "true");
}

// ─── Razorpay Payment Handler ────────────────────────────────────────────────
function initiateRazorpayPayment(booking) {
  // Check if Razorpay script loaded
  if (typeof Razorpay === "undefined") {
    openModal(
      "Payment gateway could not be loaded. Please check your internet connection or contact us on WhatsApp to book manually.",
      "Payment Error"
    );
    return;
  }

  const options = {
    key: RAZORPAY_KEY_ID,
    amount: booking.totalPrice * 100, // Razorpay accepts amount in paise (1 INR = 100 paise)
    currency: "INR",
    name: "Golden Scissors Salon",
    description: `Appointment: ${booking.services.map((s) => s.name).join(", ")}`,
    image: "assets/golden-scissors-logo.jpg",
    prefill: {
      name: booking.name,
      email: booking.email,
      contact: booking.phone
    },
    notes: {
      date: booking.date,
      time: booking.time,
      services: booking.services.map((s) => s.name).join(", ")
    },
    theme: {
      color: "#d8aa48"
    },
    handler: function (response) {
      // ✅ Payment successful
      booking.paymentId = response.razorpay_payment_id;
      booking.paymentStatus = "paid";

      saveBooking(booking);

      const whatsappUrl = createWhatsAppUrl(createBookingWhatsAppMessage(booking));
      bookingForm.reset();
      selectedBookingServices = [];
      renderSelectedServices();

      openModal(
        `✅ Payment successful! Thank you, ${booking.name}. Your appointment is confirmed for ${booking.date} at ${booking.time}. Total paid: ${formatPrice(booking.totalPrice)}. Payment ID: ${response.razorpay_payment_id}. Tap WhatsApp to notify the salon.`,
        "Payment & Booking Confirmed",
        whatsappUrl
      );
    },
    modal: {
      ondismiss: function () {
        // User closed payment window without paying
        openModal(
          "Payment was cancelled. Your slot is NOT reserved yet. Please complete the payment to confirm your appointment.",
          "Payment Cancelled"
        );
      }
    }
  };

  const rzp = new Razorpay(options);

  rzp.on("payment.failed", function (response) {
    openModal(
      `Payment failed: ${response.error.description}. Please try again or contact us on WhatsApp for assistance.`,
      "Payment Failed"
    );
  });

  rzp.open();
}
// ────────────────────────────────────────────────────────────────────────────

function renderReview(index) {
  const review = reviews[index];
  reviewCard.innerHTML = `
    <div class="stars" aria-label="${review.stars} star rating">${"★".repeat(review.stars)}</div>
    <blockquote>"${review.text}"</blockquote>
    <cite>${review.name}</cite>
  `;

  sliderDots.innerHTML = reviews.map((_, dotIndex) => (
    `<button type="button" class="${dotIndex === index ? "active" : ""}" aria-label="Show review ${dotIndex + 1}" data-review="${dotIndex}"></button>`
  )).join("");
}

function showReview(index) {
  currentReview = (index + reviews.length) % reviews.length;
  renderReview(currentReview);
}

function startSlider() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(() => showReview(currentReview + 1), 5000);
}

function handleScrollUi() {
  const isScrolled = window.scrollY > 20;
  siteHeader.classList.toggle("scrolled", isScrolled);
  backToTop.classList.toggle("show", window.scrollY > 500);
}

function initializeRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealElements.forEach((element) => observer.observe(element));
}

function applyStoredTheme() {
  const savedTheme = localStorage.getItem("goldenScissorsTheme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.querySelector(".theme-icon").textContent = "☀";
  }
}

document.querySelectorAll(".tab-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    renderServices(button.dataset.filter);
  });
});

serviceGrid.addEventListener("click", (event) => {
  const bookButton = event.target.closest("[data-service]");
  if (!bookButton) return;
  addServiceToBooking(bookButton.dataset.service);
  document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
});

addServiceBtn.addEventListener("click", () => {
  if (!serviceSelect.value) {
    openModal("Please choose a service first, then add it to your booking.", "Choose Service");
    return;
  }
  addServiceToBooking(serviceSelect.value);
});

serviceSelect.addEventListener("change", () => {
  if (serviceSelect.value) {
    addServiceToBooking(serviceSelect.value);
  }
});

selectedServicesBox.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-service]");
  if (!removeButton) return;
  selectedBookingServices = selectedBookingServices.filter((service) => service.name !== removeButton.dataset.removeService);
  renderSelectedServices();
});

bookingForm.addEventListener("input", updateSummary);
bookingForm.addEventListener("change", updateSummary);

// ─── Booking Form Submit → Razorpay Payment ──────────────────────────────────
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  const totalPrice = selectedBookingServices.reduce((total, service) => total + service.price, 0);

  if (!selectedBookingServices.length) {
    openModal("Please add at least one service before confirming your booking.", "Add Service");
    return;
  }

  if (hasSlotConflict(formData.get("date"), formData.get("time"))) {
    openModal("This date and time slot is already booked. Please choose another time.", "Slot Not Available");
    return;
  }

  const booking = {
    id: Date.now(),
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    services: selectedBookingServices.map((service) => ({
      name: service.name,
      price: service.price
    })),
    totalPrice,
    date: formData.get("date"),
    time: formData.get("time"),
    notes: formData.get("notes"),
    paymentStatus: "pending",
    createdAt: new Date().toISOString()
  };

  // Open Razorpay payment
  initiateRazorpayPayment(booking);
});
// ────────────────────────────────────────────────────────────────────────────

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  contactForm.reset();
  openModal("Thanks for reaching out. The Golden Scissors team will contact you shortly.", "Message Sent");
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (!event.target.matches("a")) return;
  navLinks.classList.remove("open");
  menuToggle.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
});

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-theme");
  localStorage.setItem("goldenScissorsTheme", isLight ? "light" : "dark");
  themeToggle.querySelector(".theme-icon").textContent = isLight ? "☀" : "☾";
});

document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    question.closest(".faq-item").classList.toggle("active");
  });
});

document.querySelector("#prevReview").addEventListener("click", () => {
  showReview(currentReview - 1);
  startSlider();
});

document.querySelector("#nextReview").addEventListener("click", () => {
  showReview(currentReview + 1);
  startSlider();
});

sliderDots.addEventListener("click", (event) => {
  const dot = event.target.closest("[data-review]");
  if (!dot) return;
  showReview(Number(dot.dataset.review));
  startSlider();
});

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", handleScrollUi);
modalClose.addEventListener("click", closeModal);
modalDone.addEventListener("click", closeModal);
successModal.addEventListener("click", (event) => {
  if (event.target === successModal) closeModal();
});

document.addEventListener("DOMContentLoaded", hideLoader);
window.addEventListener("load", hideLoader);
setTimeout(hideLoader, 1800);

renderServices();
populateServiceSelect();
renderSelectedServices();
setMinimumDate();
renderReview(currentReview);
startSlider();
applyStoredTheme();
whatsappFloat.href = createWhatsAppUrl("Hello Golden Scissors Salon, I want to book an appointment. Please share available slots.");
handleScrollUi();
initializeRevealAnimations();
