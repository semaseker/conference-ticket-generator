const form = document.querySelector(".ticket-form");
const heroTxt = document.querySelector(".hero-Txt");
const avatarInput = document.querySelector(".avatar-input");
const emailInput = document.getElementById("email");
const fullNameInput = document.getElementById("full-name"); // Get full name input
const uploadBox = document.querySelector(".upload-box");

const validAvatar = document.querySelector(".valid-avatar");
const unValidAvatar = document.querySelector(".unvalid-avatar");
const previewImg = document.getElementById("preview");
const uploadIcon = document.querySelector(".upload-img");
const emailError = document.querySelector(".unvalid-email");

const githubInput = document.getElementById("github");
const unvalidGitHub = document.getElementById("unvalid-github");

const submitBtn = document.querySelector('button[type="submit"]');

const generetedTicket = document.querySelector(".generated-ticket");
const generetedTicketInfo = document.querySelector(".genereted-ticket-info");
const secureYourSpot = document.querySelector(".secure-your-spot");
const formCta = document.getElementById('CTA');
const ticketNumber = document.querySelector(".ticket-number p");
const generatedPersonName = document.querySelector(".person-info .name"); // Ticket name target
const generatedPersonEmail = document.querySelector(".person-name-email .email-text"); // Ticket email target
const generatedHeadlineName = document.querySelector(".genereted-ticket-info .person-name"); // Header name target
const generatedAvatar = document.querySelector(".avatar-photo img"); // Ticket avatar target

// AVATAR CHANGE

avatarInput.addEventListener("change", (e) => {
  const file = avatarInput.files[0];

  // Check if a file is selected
  if (!file) {
    validAvatar.style.display = "flex";
    return;
  }

  // File size validation (500KB)
  if (file.size > 500 * 1024) {
    unValidAvatar.style.display = "flex";
    validAvatar.style.display = "none";
  } else {
    validAvatar.style.display = "none";
  }

  // Image preview
  if (file && file.size <= 500 * 1024) {
    previewImg.src = URL.createObjectURL(file);

    previewImg.onload = () => {
      previewImg.style.display = "block";
      uploadIcon.style.display = "none";
    };
  }
});

// FORM SUBMIT


function syncTicketDetails() {
  const typedName = fullNameInput.value.trim(); // Read typed full name
  const typedEmail = emailInput.value.trim(); // Read typed email

  generatedHeadlineName.textContent = typedName || "Jonatan Kristof"; // Update headline name
  generatedPersonName.textContent = typedName || "Jonatan Kristof"; // Update ticket card name
  generatedPersonEmail.textContent = typedEmail || "@jonatankristof0101"; // Update ticket card email
}

fullNameInput.addEventListener("input", syncTicketDetails); // Sync on name typing
emailInput.addEventListener("input", syncTicketDetails); // Sync on email typing

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent page refresh on form submit

  const emailValue = emailInput.value.trim(); // Remove extra spaces from email input
  const emailRegex = /^\S+@\S+\.\S+$/; // Basic email validation pattern

  if (emailValue === "" || !emailRegex.test(emailValue)) {
    emailError.style.display = "flex";
    return;
  } else {
    emailError.style.display = "none"; 
  }

  const githubValue = githubInput.value.trim();
  const githubRegex = /^@/; // Check if username starts with "@"

  if (githubValue === "" || !githubRegex.test(githubValue)) {
    unvalidGitHub.style.display = "flex"; 
    return;
  } else {
    unvalidGitHub.style.display = "none";
  }

  syncTicketDetails(); // Ensure final values before showing ticket

  if (previewImg.src) {
    generatedAvatar.src = previewImg.src; // Copy uploaded avatar to ticket
  }

  // RANDOM TICKET NUMBER

  const randomNumber = Math.floor(Math.random() * 100000) // Generate random number between 0 - 99999
    .toString() // Convert number to string because padStart() only works with strings
    .padStart(5, "0"); // Add leading zeros until length becomes 5

  ticketNumber.textContent = `#${randomNumber}`; // Display ticket number

  generetedTicket.style.display = "flex"; // Show generated ticket card
  generetedTicketInfo.style.display = "flex"; // Show generated ticket heading
  form.style.display = "none"; // Hide form after success
  heroTxt.style.display = "none"; // Hide hero title after success
  secureYourSpot.innerHTML = `We've emailed your ticket to <span class="secure-email">${emailValue}</span> and will send updates in the run up to the event.`; // Show dynamic success message
  secureYourSpot.style.display = "block"; // Keep subtitle visible after success
});


// OUTLINE FUNCTIONS

function addOutline(element) {
  element.style.outline = "1px solid #fff";
}

function removeOutline(element) {
  element.style.outline = "none";
}

// AVATAR INPUT FOCUS

avatarInput.addEventListener("focus", () => {
  addOutline(avatarInput);
});

avatarInput.addEventListener("blur", () => {
  removeOutline(avatarInput);
});

// SUBMIT BUTTON FOCUS

submitBtn.addEventListener("focus", () => {
  addOutline(submitBtn);
});

submitBtn.addEventListener("blur", () => {
  removeOutline(submitBtn);
});


