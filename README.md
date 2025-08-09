# Frontend Trainee Task – Application Form Enhancements (Vanilla JS)

## **Table of Contents**

- [Frontend Trainee Task – Application Form Enhancements (Vanilla JS)](#frontend-trainee-task--application-form-enhancements-vanilla-js)
  - [**Table of Contents**](#table-of-contents)
  - [**Overview**](#overview)
  - [Key Features](#key-features)
    - [1. SPA Navigation (Client-Side Routing)](#1-spa-navigation-client-side-routing)
    - [2. Product Page – API Integration](#2-product-page--api-integration)
    - [3. Contact Page – Advanced Form Validation](#3-contact-page--advanced-form-validation)
    - [4. Terms Modal](#4-terms-modal)
    - [5. Form Submission – MockAPI Integration](#5-form-submission--mockapi-integration)
    - [6. Newsletter Subscription](#6-newsletter-subscription)
  - [Technologies Used](#technologies-used)
  - [Project Structure](#project-structure)
  - [**How to Run the Project**](#how-to-run-the-project)
  - [Notes](#notes)


## **Overview**
This is **Task 2** of the Frontend Trainee Program.  
In **Task 1**, I created a fully responsive "Contact Us" page using HTML & CSS only.  
You can view Task 1 here: [Fully Responsive "Contact Us" page using HTML & CSS Repository](https://github.com/raghad-murad/First-Task---Application-Form)

In this task, I enhanced the project by:
- Converting it into a **Single Page Application (SPA)**.
- Adding **dynamic content** using public APIs.
- Implementing **advanced form validation**.
- Integrating with **MockAPI** for simulated backend data handling.

---

## Key Features

### 1. SPA Navigation (Client-Side Routing)
- Implemented in `router.js` using **hash-based routing**.
- Loads HTML partials from the `partials/` directory without page reload.
- Updates the page `<title>` and active navigation links dynamically.
- Handles invalid routes with a custom **404 page**.
- Displays a loader while fetching page content.

### 2. Product Page – API Integration
- Fetches products from **[Fake Store API](https://fakestoreapi.com/)**: [Fake Store Product API (I take 20 products only)](https://fakestoreapi.com/products?limit=20)
- Displays products as responsive cards with:
- Image
- Title
- Short description
- Price
- Includes loading animation during data fetching.

### 3. Contact Page – Advanced Form Validation
- **Field validation**:
- Required fields (company, address, contact name, etc.).
- Email pattern checks (username, domain, TLD).
- Phone number format validation.
- LinkedIn URL format validation.
- Business idea length check.
- **File upload validation**:
- Max 3 files
- Allowed types: PNG, JPG, JPEG, PDF
- Max size: 10MB per file
- Real-time validation on input.
- Clears error styles automatically when corrected.

### 4. Terms Modal
- Scrollable terms & conditions modal with a **sticky checkbox**.
- Form submission blocked until the checkbox is accepted.
- Saves the acceptance state even if the modal is closed and reopened.

### 5. Form Submission – MockAPI Integration
- Using [MockAPI](https://mockapi.io/) for testing, by sending form data to a **[MockAPI endpoint](https://6897787e250b078c2042079a.mockapi.io/api/second-task/contact-us)**
- Uses `fetch()` with `POST` to send JSON data.
- On success:
- Displays a toast notification.
- Resets all form fields and validation states.
- On failure:
- Displays an error toast notification.

### 6. Newsletter Subscription
- Validates email format before submission.
- Displays a success toast on valid submission.

---

## Technologies Used
- **HTML5** – Semantic structure.
- **CSS3** – Flexbox, Grid, responsive design, animations.
- **Vanilla JavaScript** – DOM manipulation, Fetch API, event handling.
- **MockAPI** – Simulated backend for form submissions and testing.
- **Fake Store API** – Public API for product data.
- **Git** – Version control.

---

## Project Structure

```
project/
├── index.html                    # Main entry point of the website (SPA)
│
├── assets/                       # Static assets: images, icons, etc.
│
├── css/                          # Stylesheets for styling the website
│   ├── base.css                  # Global styles (reset, fonts, variables)
│   ├── contact.css               # Specific styles for the contact page
│   ├── error.css                 # Styling for error messages and validation
│   ├── loader.css                # Animation and layout for loading spinner
│   ├── product.css               # Styles for product cards and listing page
│   └── responsive.css            # Media queries for mobile, tablet, desktop
│
├── js/                           # JavaScript files (client-side logic)
│   ├── main.js                   # General UI logic (e.g., mobile menu toggle)
│   ├── product.js                # Fetches and renders products from API
│   ├── router.js                 # Client-side router for SPA navigation
│   └── validation_form.js        # Validates and submits the contact form
│
└── partials/                     # HTML partials loaded dynamically by the router
    ├── 404.html                  # Page shown when route is not found
    ├── contact.html              # Contact page content (loaded into #app)
    └── product.html              # Product listing page content
```

## **How to Run the Project**

1. Clone the repository:

   ```bash
   git clone https://github.com/raghad-murad/Vanilla-JS-Task-Application-Form-Enhancements
   cd Vanilla-JS-Task-Application-Form-Enhancements
   ```

2. Start a local server (example using Python):

   ```bash
   # Python3
   python3 -m http.server
   ```

3. Open in your browser:

   ```bash
   http://localhost:5500
   ```

4. Make sure the `assets` folder is in the correct directory structure.

## Notes
- SPA navigation uses hash routing (#/contact, #/product).
- All partials are fetched dynamically and injected into the #app container.
- Loader is shown while fetching any page or API data.
- All features are built with Vanilla JS, without any external JavaScript frameworks.