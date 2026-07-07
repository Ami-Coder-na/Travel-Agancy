// Packages Dataset Mockup Database
const packages = [
  {
    id: 1,
    title: "Maldives Romantic Escape",
    destination: "maldives",
    location: "Maldives",
    duration: "4 Days / 3 Nights",
    rating: 4.9,
    price: "৳65,000",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=600&q=80",
    tags: ["international", "honeymoon", "luxury"],
    features: ["Flight", "Resort", "Meal", "Transfer"]
  },
  {
    id: 2,
    title: "Dubai City Experience",
    destination: "dubai",
    location: "Dubai, UAE",
    duration: "4 Days / 3 Nights",
    rating: 4.6,
    price: "৳42,000",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80",
    tags: ["international", "popular", "family"],
    features: ["Hotel", "Safari", "Tour", "Transfer"]
  },
  {
    id: 3,
    title: "Bali Island Paradise",
    destination: "bali",
    location: "Bali, Indonesia",
    duration: "5 Days / 4 Nights",
    rating: 4.8,
    price: "৳58,000",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80",
    tags: ["international", "honeymoon", "luxury"],
    features: ["Resort", "Tour", "Spa", "Transfer"]
  },
  {
    id: 4,
    title: "Sajek Valley Tour",
    destination: "sajek",
    location: "Rangamati, BD",
    duration: "2 Days / 1 Night",
    rating: 4.7,
    price: "৳6,500",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc18a52b?auto=format&fit=crop&w=600&q=80",
    tags: ["domestic", "budget", "family"],
    features: ["Resort", "Guidance", "Meal", "Transport"]
  },
  {
    id: 5,
    title: "Cox's Bazar Getaway",
    destination: "coxs-bazar",
    location: "Cox's Bazar, BD",
    duration: "3 Days / 2 Nights",
    rating: 4.7,
    price: "৳4,999",
    image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&w=600&q=80",
    tags: ["domestic", "budget", "family"],
    features: ["Hotel", "Tour", "Breakfast", "Transfer"]
  },
  {
    id: 6,
    title: "Thailand Explorer",
    destination: "thailand",
    location: "Bangkok & Pattaya",
    duration: "5 Days / 4 Nights",
    rating: 4.7,
    price: "৳39,000",
    image: "https://images.unsplash.com/photo-1528181304800-2f17024136a0?auto=format&fit=crop&w=600&q=80",
    tags: ["international", "adventure", "family"],
    features: ["Hotel", "Cruise", "Tour", "Transfer"]
  }
];

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
  renderPackages("all");
  setupNavigation();
  setupFilters();
  setupAccordions();
  setupCountdown();
  setupForms();
});

// Setup Mobile Navigation Toggle
function setupNavigation() {
  const navToggle = document.getElementById("navToggle");
  const navBar = document.getElementById("navBar");

  navToggle.addEventListener("click", () => {
    navBar.classList.toggle("open");
    const icon = navToggle.querySelector("i");
    if (navBar.classList.contains("open")) {
      icon.className = "fa-solid fa-xmark";
    } else {
      icon.className = "fa-solid fa-bars";
    }
  });

  // Close nav on nav link click
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navBar.classList.remove("open");
      navToggle.querySelector("i").className = "fa-solid fa-bars";
      
      // Update active nav link
      document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
}

// Setup Packages Filtering Grid
function setupFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filterValue = btn.getAttribute("data-filter");
      renderPackages(filterValue);
    });
  });

  // Setup Style item filters
  const styleItems = document.querySelectorAll(".style-item");
  styleItems.forEach(item => {
    item.addEventListener("click", () => {
      const style = item.getAttribute("data-style");
      
      // Update filter buttons
      filterButtons.forEach(b => b.classList.remove("active"));
      const matchedFilter = document.querySelector(`.filter-btn[data-filter="${style}"]`);
      if (matchedFilter) matchedFilter.classList.add("active");
      
      renderPackages(style);
      
      // Scroll to packages section
      document.getElementById("packages").scrollIntoView({ behavior: 'smooth' });
    });
  });

  // View All packages button scroll
  const viewAllPackagesBtn = document.getElementById("viewAllPackagesBtn");
  viewAllPackagesBtn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    filterButtons[0].classList.add("active");
    renderPackages("all");
    document.getElementById("packages").scrollIntoView({ behavior: 'smooth' });
  });

  // View All destinations (trending) scroll
  const viewAllDestinations = document.getElementById("viewAllDestinations");
  viewAllDestinations.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("packages").scrollIntoView({ behavior: 'smooth' });
  });

  // Trending Destination card click
  document.querySelectorAll(".destination-card").forEach(card => {
    card.addEventListener("click", () => {
      const dest = card.getAttribute("data-destination");
      
      // Filter packages matching this destination
      const filtered = packages.filter(p => p.destination === dest);
      renderPackagesList(filtered);
      
      document.getElementById("packages").scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// Render dynamic packages list inside grid
function renderPackages(filter) {
  let filteredPackages = packages;
  if (filter !== "all") {
    filteredPackages = packages.filter(p => p.tags.includes(filter) || p.destination === filter);
  }
  renderPackagesList(filteredPackages);
}

function renderPackagesList(list) {
  const packagesGrid = document.getElementById("packagesGrid");
  packagesGrid.innerHTML = "";

  if (list.length === 0) {
    packagesGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--gray-600);">
        <i class="fa-solid fa-circle-question" style="font-size: 3rem; color: var(--gray-400); margin-bottom: 16px;"></i>
        <h3>No packages found matching your criteria.</h3>
        <p>Try searching another category or browse all packages.</p>
      </div>
    `;
    return;
  }

  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "package-card";
    
    // Build features HTML list
    const featuresHtml = p.features.map(f => `
      <span class="feature-tag">
        <i class="fa-solid fa-circle-check"></i> ${f}
      </span>
    `).join("");

    card.innerHTML = `
      <div class="package-image">
        <img src="${p.image}" alt="${p.title}">
      </div>
      <div class="package-content">
        <div class="package-location"><i class="fa-solid fa-location-dot"></i> ${p.location}</div>
        <h3 class="package-title">${p.title}</h3>
        <div class="package-duration"><i class="fa-regular fa-clock"></i> ${p.duration}</div>
        <div class="package-features">
          ${featuresHtml}
        </div>
        <div class="package-price-row">
          <div>
            <span class="price-label">Price starts from</span>
            <span class="price-amount">${p.price}</span>
          </div>
          <span class="card-rating"><i class="fa-solid fa-star"></i> ${p.rating}</span>
        </div>
        <div class="package-actions">
          <button class="btn btn-secondary" onclick="openItineraryModal('${p.title}')">View Itinerary</button>
          <button class="btn btn-primary" onclick="openBookingInquiry('${p.title}')">Book Now</button>
        </div>
      </div>
    `;
    packagesGrid.appendChild(card);
  });
}

// Setup Accordion/FAQ controls
function setupAccordions() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const header = item.querySelector(".faq-header");
    header.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      faqItems.forEach(i => i.classList.remove("active"));
      
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

// Setup Countdown Timer
function setupCountdown() {
  const daysVal = document.getElementById("days");
  const hoursVal = document.getElementById("hours");
  const minutesVal = document.getElementById("minutes");
  const secondsVal = document.getElementById("seconds");

  // Reset Countdown target to 5 days from now
  const targetDate = new Date().getTime() + (5 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000);

  const timerInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      clearInterval(timerInterval);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysVal.innerText = String(days).padStart(2, "0");
    hoursVal.innerText = String(hours).padStart(2, "0");
    minutesVal.innerText = String(minutes).padStart(2, "0");
    secondsVal.innerText = String(seconds).padStart(2, "0");
  }, 1000);
}

// Setup form handlers (Search and custom planning)
function setupForms() {
  // Hero Section Search Form
  const heroSearchForm = document.getElementById("heroSearchForm");
  heroSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const destination = document.getElementById("searchDestination").value.toLowerCase();
    const tripType = document.getElementById("searchType").value;

    let filtered = packages;
    if (destination) {
      filtered = packages.filter(p => p.location.toLowerCase().includes(destination) || p.title.toLowerCase().includes(destination));
    }
    if (tripType !== "any") {
      filtered = filtered.filter(p => p.tags.includes(tripType));
    }

    renderPackagesList(filtered);
    document.getElementById("packages").scrollIntoView({ behavior: 'smooth' });
    showToast("Search complete!", `Found ${filtered.length} matching packages.`);
  });

  // Custom Travel planner form
  const customPlanForm = document.getElementById("customPlanForm");
  customPlanForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("planName").value;
    const dest = document.getElementById("planDestination").value;

    showToast("Plan Submitted!", `Thank you ${name}. Our agents will contact you for your trip to ${dest}.`);
    customPlanForm.reset();
  });

  // Modal Inquiry Form submission
  const modalInquiryForm = document.getElementById("modalInquiryForm");
  modalInquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const packageName = document.getElementById("modalPackageName").value || "General inquiry";
    const clientName = document.getElementById("modalName").value;

    closeInquiryModal();
    showToast("Inquiry Received", `Thank you ${clientName}. We received your inquiry for: "${packageName}".`);
    modalInquiryForm.reset();
  });
}

// Modal handling routines
const inquiryModal = document.getElementById("inquiryModal");

function openEnquireModal() {
  document.getElementById("modalHeading").innerText = "Custom Enquiry";
  document.getElementById("modalSubheading").innerText = "Need assistance? Tell us your preferences and we'll handle the rest.";
  document.getElementById("modalPackageName").value = "General Inquiry";
  inquiryModal.classList.add("open");
}

function openBookingInquiry(packageName) {
  document.getElementById("modalHeading").innerText = `Book: ${packageName}`;
  document.getElementById("modalSubheading").innerText = "Submit your details and we will confirm booking slots.";
  document.getElementById("modalPackageName").value = packageName;
  inquiryModal.classList.add("open");
}

function openItineraryModal(packageName) {
  document.getElementById("modalHeading").innerText = `Itinerary: ${packageName}`;
  document.getElementById("modalSubheading").innerText = "Sample Itinerary details. Click request schedule for customizations.";
  document.getElementById("modalPackageName").value = packageName;
  inquiryModal.classList.add("open");
}

function openDealInquiry() {
  openBookingInquiry("Dubai Special Holiday Package (20% OFF Deal)");
}

function closeInquiryModal() {
  inquiryModal.classList.remove("open");
}

// Custom Toast System
function showToast(title, description) {
  const toast = document.getElementById("toastNotification");
  toast.querySelector(".toast-title").innerText = title;
  toast.querySelector(".toast-desc").innerText = description;
  
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}
