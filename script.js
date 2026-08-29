/* ============================================================================
   Startup Pitch Competition — Registration Form Logic
   Sections:
     1. Element references
     2. Validation rules
     3. Inline error helpers
     4. Live (on-input) validation
     5. Submit handler
     6. Bonus: send data to Google Sheets via an Apps Script webhook
   ============================================================================ */

// ---------------------------------------------------------------------------
// 1. ELEMENT REFERENCES
// ---------------------------------------------------------------------------
const form = document.getElementById('regForm');
const successMsg = document.getElementById('successMsg');
const seatNumberEl = document.getElementById('seatNumber');

const fields = {
  fullName: document.getElementById('fullName'),
  email: document.getElementById('email'),
  phone: document.getElementById('phone'),
  teamName: document.getElementById('teamName'),
  idea: document.getElementById('idea'),
};

// ---------------------------------------------------------------------------
// 2. VALIDATION RULES
// Each rule returns an error string, or '' if the value is valid.
// ---------------------------------------------------------------------------
const validators = {
  fullName: (value) => {
    if (!value.trim()) return 'Please enter your full name.';
    if (value.trim().length < 2) return 'Name looks too short.';
    return '';
  },

  email: (value) => {
    if (!value.trim()) return 'Please enter your email.';
    // Requires an "@", at least one character before it, and a domain with a dot
    // (e.g. name@example.com) — covers the "contains @ and a valid domain" rule.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(value.trim())) return 'Enter a valid email address (e.g. name@example.com).';
    return '';
  },

  phone: (value) => {
    if (!value.trim()) return 'Please enter your phone number.';
    // Exactly 10 digits, no spaces/dashes/letters
    const phonePattern = /^\d{10}$/;
    if (!phonePattern.test(value.trim())) return 'Phone number must be exactly 10 digits.';
    return '';
  },

  teamName: (value) => {
    if (!value.trim()) return 'Please enter your team or startup name.';
    return '';
  },

  idea: (value) => {
    if (!value.trim()) return 'Tell us a little about your idea.';
    if (value.trim().length < 10) return 'Give us at least a sentence — 10+ characters.';
    return '';
  },
};

// ---------------------------------------------------------------------------
// 3. INLINE ERROR HELPERS
// Toggles the .field--error class and fills in the message span.
// ---------------------------------------------------------------------------
function setFieldError(name, message) {
  const wrapper = document.getElementById(`field-${name}`);
  const errorEl = document.getElementById(`error-${name}`);
  if (message) {
    wrapper.classList.add('field--error');
    errorEl.textContent = message;
  } else {
    wrapper.classList.remove('field--error');
    errorEl.textContent = '';
  }
}

function validateField(name) {
  const value = fields[name].value;
  const message = validators[name](value);
  setFieldError(name, message);
  return message === '';
}

// ---------------------------------------------------------------------------
// 4. LIVE VALIDATION
// Validate as the user leaves a field, and clear the error as soon as they
// start correcting it — keeps error messages helpful rather than nagging.
// ---------------------------------------------------------------------------
Object.keys(fields).forEach((name) => {
  fields[name].addEventListener('blur', () => validateField(name));
  fields[name].addEventListener('input', () => {
    const wrapper = document.getElementById(`field-${name}`);
    if (wrapper.classList.contains('field--error')) validateField(name);
  });
});

// Restrict the phone field to digits only as the user types
fields.phone.addEventListener('input', () => {
  fields.phone.value = fields.phone.value.replace(/\D/g, '').slice(0, 10);
});

// ---------------------------------------------------------------------------
// 5. SUBMIT HANDLER
// ---------------------------------------------------------------------------
form.addEventListener('submit', async (event) => {
  event.preventDefault(); // stop the browser's default page reload

  // Run every validator; only proceed if ALL fields pass
  const results = Object.keys(fields).map((name) => validateField(name));
  const isFormValid = results.every(Boolean);

  if (!isFormValid) {
    // Focus the first invalid field so keyboard/screen-reader users land on it
    const firstInvalid = Object.keys(fields).find(
      (name) => document.getElementById(`field-${name}`).classList.contains('field--error')
    );
    if (firstInvalid) fields[firstInvalid].focus();
    return;
  }

  // Collect the validated data
  const registrationData = {
    fullName: fields.fullName.value.trim(),
    email: fields.email.value.trim(),
    phone: fields.phone.value.trim(),
    teamName: fields.teamName.value.trim(),
    idea: fields.idea.value.trim(),
    submittedAt: new Date().toISOString(),
  };

  // --- BONUS: send it to a backend (Google Sheets / Firebase) ---
  // See section 6 below — uncomment and configure one of the two options.
  // await sendToGoogleSheets(registrationData);

  // Show a random seat number for a nice ticket-stub touch
  seatNumberEl.textContent = `SEAT ${Math.floor(100 + Math.random() * 900)}`;

  // Swap the form out for the success message
  form.hidden = true;
  successMsg.hidden = false;

  console.log('Registration submitted:', registrationData);
});

// ---------------------------------------------------------------------------
// 6. BONUS — CONNECT TO A BACKEND
// ---------------------------------------------------------------------------

/* ----- Option A: Google Sheets via Apps Script webhook -----------------
   1. Deploy the accompanying google-apps-script.gs file as a Web App
      (see comments in that file for the exact steps).
   2. Paste the deployment URL below.
   3. Uncomment the call to sendToGoogleSheets() above.
------------------------------------------------------------------------- */
const GOOGLE_SHEETS_WEBHOOK_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';

async function sendToGoogleSheets(data) {
  try {
    await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors', // Apps Script web apps don't return CORS headers by default
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  } catch (err) {
    console.error('Failed to send registration to Google Sheets:', err);
  }
}

/* ----- Option B: Firebase Firestore ------------------------------------
   1. Add the Firebase SDK to index.html (before script.js):
        <script type="module">
          import { initializeApp } from "https://www.gstatic.com/firebasejs/10.x.x/firebase-app.js";
          import { getFirestore, collection, addDoc }
            from "https://www.gstatic.com/firebasejs/10.x.x/firebase-firestore.js";

          const firebaseConfig = {
            apiKey: "YOUR_API_KEY",
            authDomain: "YOUR_PROJECT.firebaseapp.com",
            projectId: "YOUR_PROJECT_ID",
          };
          const app = initializeApp(firebaseConfig);
          window.db = getFirestore(app);
          window.fsCollection = collection;
          window.fsAddDoc = addDoc;
        </script>

   2. Then, in the submit handler, replace the sendToGoogleSheets() call with:

        await window.fsAddDoc(
          window.fsCollection(window.db, 'registrations'),
          registrationData
        );
------------------------------------------------------------------------- */
