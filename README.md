# 🚀 Startup Pitch — Registration

A modern, responsive **Startup Pitch Competition Registration** website built with **HTML5, CSS3, and Vanilla JavaScript**.

The interface is designed like a premium event ticket, featuring a dark stage-inspired background, gold spotlight accents, violet focus states, responsive form controls, validation, and a registration success experience.

The project also includes an optional **Google Sheets backend using Google Apps Script** for storing registration submissions.

---

## ✨ Features

* 📱 Fully responsive registration page
* 🎟️ Ticket-inspired UI design
* 🚀 Startup Pitch Competition registration form
* 👤 Founder name validation
* 📧 Email validation
* 📱 10-digit phone number validation
* 🏢 Team / Startup name validation
* 💡 Startup idea validation
* ⚡ Live field validation
* ❌ Inline validation error messages
* ♿ Keyboard-friendly form interaction
* 🎫 Random seat number generated after registration
* ✅ Registration success screen
* 📊 Optional Google Sheets integration
* 🔥 Optional Firebase Firestore integration
* 🚫 No framework or build tools required

---

## 🛠️ Tech Stack

| Technology         | Purpose                           |
| ------------------ | --------------------------------- |
| HTML5              | Page structure                    |
| CSS3               | Styling, responsive design and UI |
| JavaScript         | Form validation and interactions  |
| Google Apps Script | Optional backend                  |
| Google Sheets      | Optional registration database    |
| Google Fonts       | Typography                        |

### Fonts

* **Space Grotesk** — Headings and event branding
* **Inter** — Body text and form elements

---

## 📂 Project Structure

```text
Startup-Pitch-Competition/
│
├── index.html
├── script.js
├── google-apps-script.gs
└── README.md
```

### File Description

#### `index.html`

Contains:

* Startup Pitch Competition interface
* Registration form
* Form fields
* Ticket-style UI
* Success message
* Responsive CSS
* Google Fonts

#### `script.js`

Handles:

* Form validation
* Live validation
* Phone number formatting
* Error messages
* Registration submission
* Random seat number generation
* Optional Google Sheets connection
* Optional Firebase connection

#### `google-apps-script.gs`

Provides an optional backend that receives registration data and saves it to a Google Sheet.

---

# 🚀 Getting Started

## Option 1 — Open Directly

1. Download or clone the repository.
2. Open the project folder.
3. Double-click:

```text
index.html
```

4. The registration page will open in your browser.

No installation is required.

---

## Option 2 — VS Code + Live Server

1. Open the project in **Visual Studio Code**.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select:

```text
Open with Live Server
```

The website will open at an address similar to:

```text
http://127.0.0.1:5500/
```

---

## Option 3 — Python Local Server

If Python is installed, run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

---

# 📝 Registration Form

The registration form collects:

* Founder Name
* Email
* Phone Number
* Team / Startup Name
* Startup Idea

All fields are validated before submission.

### Validation Rules

| Field        | Requirement                       |
| ------------ | --------------------------------- |
| Founder Name | Required, minimum 2 characters    |
| Email        | Must contain a valid email format |
| Phone        | Exactly 10 digits                 |
| Team Name    | Required                          |
| Startup Idea | Required, minimum 10 characters   |

---

# 🎫 Registration Success

After a valid submission:

1. The form is hidden.
2. A success message is displayed.
3. A random seat number is generated.

Example:

```text
SEAT 427
```

The submitted data is also logged in the browser console in the current frontend-only version.

---

# 📊 Google Sheets Backend

The project includes:

```text
google-apps-script.gs
```

This can be used to store registration data permanently in Google Sheets.

## Google Sheets Setup

### Step 1 — Create a Google Sheet

Create a new Google Sheet and add the following headers in row 1:

```text
Timestamp | Full Name | Email | Phone | Team Name | Startup Idea
```

### Step 2 — Open Apps Script

Inside Google Sheets:

```text
Extensions → Apps Script
```

Delete the existing code and paste the contents of:

```text
google-apps-script.gs
```

### Step 3 — Deploy the Web App

Select:

```text
Deploy → New deployment
```

Choose:

```text
Type → Web app
```

Configure:

```text
Execute as → Me
Who has access → Anyone
```

Then click **Deploy**.

### Step 4 — Copy the Web App URL

Google will provide a URL similar to:

```text
https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

Copy this URL.

### Step 5 — Add the URL to `script.js`

Find:

```javascript
const GOOGLE_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';
```

Replace the placeholder with your actual Apps Script Web App URL.

### Step 6 — Enable the Submission Call

In the submit handler, enable:

```javascript
await sendToGoogleSheets(registrationData);
```

After that, registrations can be sent to your Google Sheet.

---

# 🔥 Firebase Option

The project also contains comments explaining how to connect the form to **Firebase Firestore**.

Firebase can be used when you need:

* Permanent registration storage
* Scalable database
* Authentication
* Cloud-based data management

You will need to create a Firebase project and add your Firebase configuration before using this option.

---

# 🎨 Design System

The website uses a **Startup Pitch / Event Ticket** visual concept.

### Color Palette

```text
Background     #12141C
Card           #1B1E29
Card Border    #2A2E3D
Gold           #FFB627
Violet         #7C5CFC
Success        #3ECF8E
Error          #FF6B6B
Text           #F5F3EF
Muted          #9AA0AE
```

### Design Characteristics

* Dark stage-inspired background
* Gold spotlight accent
* Violet interaction states
* Ticket-card layout
* Dashed perforation line
* Rounded corners
* Responsive form controls
* Accessible focus states
* Subtle hover interactions

---

# 📱 Responsive Design

The registration page is designed for:

* 💻 Desktop
* 💻 Laptop
* 📱 Tablet
* 📱 Mobile

The layout automatically adapts using CSS media queries.

---

# 🔐 Data & Privacy

### Frontend-only mode

By default, the website does **not permanently store registration data**.

The submitted information is only processed by the browser and logged to the console.

### Google Sheets mode

If Google Apps Script is configured, registration information will be sent to the connected Google Sheet.

Do not collect sensitive personal information unless your event's privacy and data-handling requirements allow it.

---

# 🌐 Deployment

Because the frontend is static, it can be deployed using:

* GitHub Pages
* Vercel
* Netlify
* Cloudflare Pages

If using Google Sheets as the backend, deploy the Apps Script separately as a Web App.

---

# 📤 GitHub Submission

Initialize the repository:

```bash
git init
```

Add all files:

```bash
git add .
```

Commit:

```bash
git commit -m "Create startup pitch competition registration"
```

Set the main branch:

```bash
git branch -M main
```

Connect your GitHub repository:

```bash
git remote add origin YOUR_GITHUB_REPOSITORY_URL
```

Push the project:

```bash
git push -u origin main
```

---

# 🔮 Future Improvements

* [ ] Admin dashboard
* [ ] Participant management
* [ ] Automatic confirmation emails
* [ ] QR-code event tickets
* [ ] Real seat allocation
* [ ] Registration database
* [ ] Authentication
* [ ] Team member registration
* [ ] Startup category selection
* [ ] File/pitch-deck upload
* [ ] Registration deadline handling
* [ ] Automatic event reminders
* [ ] Firebase integration
* [ ] Production deployment

---

# 🤝 Contributing

Contributions are welcome.

Create a new branch:

```bash
git checkout -b feature/your-feature
```

Make your changes and commit them:

```bash
git add .
git commit -m "Add your feature"
```

Push your branch:

```bash
git push origin feature/your-feature
```

Then create a Pull Request on GitHub.

---

# 📄 License

This project is created for the **Startup Pitch Competition / E-Cell project**.

If this project is made publicly available, add an appropriate open-source license such as the **MIT License** if applicable.

---

## 📌 Project Status

**Project:** Startup Pitch Competition Registration
**Version:** 1.0
**Frontend:** HTML5 + CSS3 + JavaScript
**Backend:** Optional Google Apps Script
**Database:** Optional Google Sheets / Firebase
**Responsive:** Yes
**Status:** 🚀 Ready for GitHub submission

---

### ⭐ Startup Pitch Competition

**Pitch Bold. Build Smart. Change the Room.**
