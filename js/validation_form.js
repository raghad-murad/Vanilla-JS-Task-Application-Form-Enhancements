// Wait for the DOM to fully load before initializing the contact page
document.addEventListener('DOMContentLoaded', () => {

    // Define regular expressions for input validation
    const companyPattern = /^[a-zA-Z0-9&.' \-]+$/;
    const postcodePattern = /^[a-zA-Z0-9\- ]+$/;
    const contactNamePattern = /^[a-zA-Z ]+$/;
    const phonePattern = /^\+?[0-9\s\-]{10,15}$/;
    const domainPattern = /^[a-zA-Z0-9]+$/;
    const userNamePattern = /^[a-zA-Z0-9.\_]+$/;
    const tldPattern = /^[a-zA-Z]{2,63}$/;
    const linkedinPattern = /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[a-zA-Z0-9\-]{3,100}\/?$/;

    // Global array to store uploaded files
    let allFiles = [];

    /*
        Initialize the contact page logic
        This function is exposed globally so it can be called from the router
    */
    window.initContactPage = async function () {

         // Contact Us Form and its input fields
        const contactUsForm = document.querySelector('#contactUsForm');
        const companyName = contactUsForm.elements.company;
        const businessNature = contactUsForm.elements.businessNature;
        const address = contactUsForm.elements.address;
        const postcode = contactUsForm.elements.postcode;
        const contactName = contactUsForm.elements.contactName;
        const phone = contactUsForm.elements.phone;
        const email = contactUsForm.elements.email;
        const linkedin = contactUsForm.elements.linkedin;
        const idea = contactUsForm.elements.idea;
        const fileInput = contactUsForm.elements.file;
        const nda = contactUsForm.elements.nda;

        // Subscribe Form (newsletter)  
        const subscrineForm = document.querySelector('#subscrineForm');
        console.log("sub");
        console.log(subscrineForm.elements);
        const subscrineEmail = subscrineForm.elements.subscrineEmail;

        // Terms & Conditions Modal Elements
        const readTermsBtn = document.querySelector('.form-modal button');
        const modal = document.querySelector('#termsModal');
        const closeModalBtn = document.querySelector('#closeTermsBtn');
        const acceptTermsCheckbox = document.querySelector('#acceptTermsCheckbox');
        const termsError = document.querySelector('#termsError');

        // Track whether user has accepted terms
        let isAccepted = false;

        /*
            Attach real-time validation to input fields
            Each field triggers its own validation function on keyup or change
        */
        companyName.addEventListener('keyup', () => 
            companyNameValidation(companyName)
        );

        businessNature.addEventListener('keyup', () => 
            businessNatureValidation(businessNature)
        );

        address.addEventListener('keyup', () => 
            addressValidation(address)
        );

        postcode.addEventListener('keyup', () => 
            postcodeValidation(postcode)
        );

        contactName.addEventListener('keyup', () => 
            contactNameValidation(contactName)
        ); 

        phone.addEventListener('keyup', () => 
            phoneValidation(phone)
        );

        email.addEventListener('keyup', () => 
            emailValidation(email)
        );

        subscrineEmail.addEventListener('keyup', () => 
            emailValidation(subscrineEmail)
        );

        linkedin.addEventListener('keyup', () => 
            linkedinValidation(linkedin)
        );

        idea.addEventListener('keyup', () => 
            ideaValidation(idea)
        );

        fileInput.addEventListener('change', () => { 
            uploadFile(fileInput); 
        });

        // Open modal when "Read Terms" button is clicked
        readTermsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'flex';
            // Restore previous acceptance state
            acceptTermsCheckbox.checked = isAccepted; 
        });

        // Close modal when "Close" button is clicked
        closeModalBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            isAccepted = acceptTermsCheckbox.checked;
        });

        // Close modal if user clicks outside of it
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
                isAccepted = acceptTermsCheckbox.checked;
            }
        });

        // Contact Us form submission
        contactUsForm.addEventListener('submit', async (event) => {

            // Prevent page reload
            event.preventDefault(); 

            // Run all validations and combine results (bitwise & used as logical AND) --> just for required fields
            const isValid =
                companyNameValidation(companyName) &
                businessNatureValidation(businessNature) &
                addressValidation(address) &
                postcodeValidation(postcode) &
                contactNameValidation(contactName) &
                phoneValidation(phone) &
                emailValidation(email) &
                linkedinValidation(linkedin) &
                ideaValidation(idea);

            // Check if terms are accepted
            if (isValid && !isAccepted) {
                showToast("You must accept the terms and conditions.!", "error");
            }

            // If all validations pass, submit data
            if (isValid && isAccepted) {

                const submissionFormData = {
                    company: companyName.value,
                    businessNature: businessNature.value,
                    address: address.value,
                    postcode: postcode.value,
                    contactName: contactName.value,
                    phone: phone.value,
                    email: email.value,
                    linkedin: linkedin.value,
                    idea: idea.value,
                    files: allFiles.map(f => ({
                        name: f.name,
                        size: f.size,
                        type: f.type
                    })),
                    nda: nda.checked
                };

                try {

                    // Send the data for a dummy/testing api
                    const response = await fetch("https://6897787e250b078c2042079a.mockapi.io/api/second-task/contact-us", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        // Convert object data from JavaScript Object format to JSON text format, so that it is correctly sent to the server.
                        body: JSON.stringify(submissionFormData)
                    });

                    if (response.ok) {

                        // Show a success message
                        showToast("Your message has been sent successfully!", "message");

                        // Reset form
                        contactUsForm.reset();

                        // Reset form fields
                        const fields = [
                            companyName, businessNature, address, postcode, contactName,
                            phone, email, linkedin, idea
                        ];

                        fields.forEach(field => {
                            field.classList.remove("valid-input", "invalid-input");
                        });

                        document.querySelectorAll('#contactUsForm .error-message').forEach(el => {
                            el.style.display = 'none';
                            el.innerHTML = '';
                        });

                        isAccepted = false;

                        acceptTermsCheckbox.checked = false;

                        allFiles.length = 0;

                        document.getElementById('fileSummary').innerHTML = "";

                    } else {
                        // show an error message
                        showToast("Something went wrong while sending data!", "error");
                    }
                } catch (error) {
                    console.error(error);
                }
            }

        });

        // Subscribe form submission
        subscrineForm.addEventListener('submit', (event) => {

            // Prevent page reload
            event.preventDefault(); 

            // submission check
            if (emailValidation(subscrineEmail)) {

                // Show success toast
                showToast("We happy that you join us! Welocome!!", "message");

                // Reset form fields values
                subscrineForm.reset();

                // Reset visual validation styles (remove valid/invalid classes)
                subscrineEmail.classList.remove("valid-input", "invalid-input");

                // Reset error messages
                document.querySelectorAll('#subscrineForm .error-message').style.display = 'none';
                document.querySelectorAll('#subscrineForm .error-message').innerHTML = '';
            }

        });

    };

    /*
        Functions to check the validation for each fields in the form
    */

    // Validation for company name field
    function companyNameValidation(companyName) {

        // Get the error message element for company name field in the form
        let errorMessage = document.querySelector('#companyInput span');
        // variabel to save the current error
        let error = "";

        if (companyName.value == "") {
            error = "Company name is required!";
            displayError(companyName, errorMessage, error);
            return false;
        } else if (companyName.value.length < 2) {
            error = "Invalid Company Name - Company name must be at least 2 characters!";
            displayError(companyName, errorMessage, error);
            return false;
        } else if (!companyPattern.test(companyName.value)) {
            error = "Invalid Company Name - Company name contains invalid characters";
            displayError(companyName, errorMessage, error);
            return false;
        } else {
            // default style - no errors
            companyName.classList.remove("invalid-input");
            companyName.classList.add("valid-input");
            errorMessage.style.display = "none";
            return true;
        }
    }

    // Validation for business nature field
    function businessNatureValidation(businessNature) {

        // Get the error message element for business nature field in the form
        let errorMessage = document.querySelector('#businessNatureInput span');
        // variabel to save the current error
        let error = "";

        if (businessNature.value == "") {
            error = "Business nature is required!";
            displayError(businessNature, errorMessage, error);
            return false;
        } else if (businessNature.value.length < 5) {
            error = "Invalid Business Nature - Company name must be at least 5 characters!";
            displayError(businessNature, errorMessage, error);
            return false;
        } else {
            // default style - no errors
            businessNature.classList.remove("invalid-input");
            businessNature.classList.add("valid-input");
            errorMessage.style.display = "none";
            return true;
        }
    }

    // Validation for address field
    function addressValidation(address) {

        // Get the error message element for address field in the form
        let errorMessage = document.querySelector('#addressInput span');
        // variabel to save the current error
        let error = "";

        if (address.value == "") {
            error = "Address is required!";
            displayError(address, errorMessage, error);
            return false;
        } else if (address.value.length < 5) {
            error = "Invalid address - address must be at least 5 characters!";
            displayError(address, errorMessage, error);
            return false;
        } else {
            // default style - no errors
            address.classList.remove("invalid-input");
            address.classList.add("valid-input");
            errorMessage.style.display = "none";
            return true;
        }
    }

    // Validation for postcode field
    function postcodeValidation(postcode) {

        // Get the error message element for postcode field in the form
        let errorMessage = document.querySelector('#postcodeInput span');
        // variabel to save the current error
        let error = "";

        if (postcode.value == "") {
            error = "Postcode is required!";
            displayError(postcode, errorMessage, error);
            return false;
        } else if (postcode.value.length < 4) {
            error = "Invalid Postcode - Postcode must be at least 4 characters!";
            displayError(postcode, errorMessage, error);
            return false;
        } else if (!postcodePattern.test(postcode.value)) {
            error = "Invalid Postcode - Postcode contains invalid characters";
            displayError(postcode, errorMessage, error);
            return false;
        } else {
            // default style - no errors
            postcode.classList.remove("invalid-input");
            postcode.classList.add("valid-input");
            errorMessage.style.display = "none";
            return true;
        }
    }

    // Validation for contact name field
    function contactNameValidation(contactName) {

        // Get the error message element for contact name field in the form
        let errorMessage = document.querySelector('#contactNameInput span');
        // variabel to save the current error
        let error = "";
        console.log(contactName.value);

        if (contactName.value === "") {
            error = "Contact Name is required!";
            displayError(contactName, errorMessage, error);
            return false;
        } else if (contactName.value.length < 3) {
            error = "Invalid Contact Name - Contact Name must be at least 3 characters!";
            displayError(contactName, errorMessage, error);
            return false;
        } else if (!contactNamePattern.test(contactName.value)) {
            error = "Invalid Contact Name - contactName contains invalid characters";
            displayError(contactName, errorMessage, error);
            return false;
        } else {
            // default style - no errors
            contactName.classList.remove("invalid-input");
            contactName.classList.add("valid-input");
            errorMessage.style.display = "none";
            return true;
        }
    }

    // Validation for phone field
    function phoneValidation(phone) {

        // Get the error message element for company name field in the form
        let errorMessage = document.querySelector('#phoneInput span');
        // variabel to save the current error
        let error = "";

        if (phone.value == "") {
            error = "Phone Number is required!";
            displayError(phone, errorMessage, error);
            return false;
        } else if (phone.value.length < 3) {
            error = "Invalid Phone Number - Phone Number must be at least 3 characters!";
            displayError(phone, errorMessage, error);
            return false;
        } else if (!phonePattern.test(phone.value)) {
            error = "Invalid Phone Number - Phone Number contains invalid characters";
            displayError(phone, errorMessage, error);
            return false;
        } else {
            // default style - no errors
            phone.classList.remove("invalid-input");
            phone.classList.add("valid-input");
            errorMessage.style.display = "none";
            return true;
        }
    }

    // Validation for email field 
    function emailValidation(email) {

        // Get the value of the email field
        console.log(email.name);
        let emailDiv = "";
        if (email.name == "email") {
            console.log("its email");
            emailDiv = "emailInput";
        } else {
            console.log("its subsicribe email");
            emailDiv = "subscrineInput";
        }
        console.log(emailDiv);
        const emailValue = email.value.trim();
        // Get the error message element for company name field in the form
        let errorMessage = document.querySelector(`#${emailDiv} span`);
        // variabel to save the current error
        let error = "";

        // default style - no errors
        email.classList.remove("invalid-input");
        errorMessage.style.display = "none";

        // First checl the general structure of the email

        // Check if empty
        if (emailValue === "") {
            error = "Email is required!";
            displayError(email, errorMessage, error);
            return false;
        } else {

            // Check minimum length
            if (emailValue.length < 10) {
                error = "Invalid Email - Email must be at least 10 characters!";
                displayError(email, errorMessage, error);
                return false;
            } else if (/\s/.test(emailValue)) {
                // Check for spaces
                error = "Invalid Email - Email cannot contain spaces!";
                displayError(email, errorMessage, error);
                return false;
            } else {

                // Then check the email parts

                // Split email into username, and domain+tld parts
                const emailParts = emailValue.split("@");

                // Check for exactly one @
                if (emailParts.length !== 2) {
                    error = "Invalid Email - Email must contain exactly one '@' symbol!";
                    displayError(email, errorMessage, error);
                    return false;
                } else {

                    // if we have the two parts [username, domain+tld], seperate them
                    const [username, domain] = emailParts;

                    // Check username validity
                    if (!userNamePattern.test(username)) {
                        error = "Invalid Email - Invalid characters in username part!";
                        displayError(email, errorMessage, error);
                        return false;
                    } else if (username.startsWith("_") || username.endsWith("_")) {
                        // Check username doesn't start/end with dot
                        error = "Invalid Email - Username cannot start or end with a dot!";
                        displayError(email, errorMessage, error);
                        return false;
                    } else if (username.includes("..")) {
                        // Check for consecutive dots in username
                        error = "Invalid Email - Username cannot contain consecutive dots!";
                        displayError(email, errorMessage, error);
                        return false;
                    } else if (domain.includes("..")) {
                        // check for consecutive dots in domain
                        error = "Invalid Email - Domain cannot contain consecutive dots!";
                        displayError(email, errorMessage, error);
                        return false;
                    }

                    // split the domain+tld part to parts according to the '.'
                    const domainParts = domain.split(".");

                    if (domainParts.length < 2) {
                        // Check each domain part
                        error = "Invalid Email - Email should be in this format `username@domain.tld`!";
                        displayError(email, errorMessage, error);
                        return false;
                    } else {

                        // Check each part of the domain+tld part
                        for (let i = 0; i < domainParts.length; i++) {

                            const part = domainParts[i];

                            // Check empty part (like in "example..com")
                            if (part == "") {
                                error = "Invalid Email - Domain cannot contain empty parts!";
                                displayError(email, errorMessage, error);
                                return false;
                            }

                            // Check for invalid characters in each part
                            if (!domainPattern.test(part)) {
                                error = "Invalid Email - Domain part contains invalid characters!";
                                displayError(email, errorMessage, error);
                                return false;
                            }
                        }

                        // Check TLD validity (last part)
                        const tld = domainParts[domainParts.length - 1];
                        if (!tldPattern.test(tld)) {
                            error = "Invalid Email - Invalid top-level domain (e.g. .com, .net). Must be 2-63 letters!";
                            displayError(email, errorMessage, error);
                            return false;
                        }

                        email.classList.add("valid-input");
                        errorMessage.style.display = "none";
                        return true;

                    }
                }

            }
        }
    }

    // Validation for LinkedIn field
    function linkedinValidation(linkedin) {

        // Get the linkedin field value
        const linkedinValue = linkedin.value.trim();
        // Get the error message element for linkedin field in the form
        let errorMessage = document.querySelector('#linkedinInput span');
        // variabel to save the current error
        let error = "";

        // default style - no errors
        linkedin.classList.remove("invalid-input");
        errorMessage.style.display = "none";

        // Check if empty
        if (linkedinValue === "") {
            error = "LinkedIn URL is required!";
            displayError(linkedin, errorMessage, error);
            return false;
        } else {

            // Check basic pattern
            if (!linkedinPattern.test(linkedinValue)) {
                error = "Invalid LinkedIn URL - Correct format: linkedin.com/in/your-profile";
                displayError(linkedin, errorMessage, error);
                return false;
            } else {
                // Additional checks for special cases
                const urlParts = linkedinValue.split('/');
                const usernamePart = urlParts[urlParts.length - 1].replace(/\/$/, '');

                // Check if starts or ends with hyphen
                if (usernamePart.startsWith('-') || usernamePart.endsWith('-')) {
                    error = "Invalid LinkedIn URL - Profile name cannot start or end with a hyphen (-)";
                    displayError(linkedin, errorMessage, error);
                    return false;
                }

                // Check for consecutive hyphens
                if (usernamePart.includes('--')) {
                    error = "Invalid LinkedIn URL - Profile name cannot contain consecutive hyphens (--)";
                    displayError(linkedin, errorMessage, error);
                    return false;
                }

                // If all checks passed - default style - no errors
                linkedin.classList.remove("invalid-input");
                linkedin.classList.add("valid-input");
                errorMessage.style.display = "none";
                return true;
            }

        }
    }

    // Validation for idea field
    function ideaValidation(idea) {

        // Get the error message element for company name field in the form
        let errorMessage = document.querySelector('#ideaInput span');
        // variabel to save the current error
        let error = "";

        if (idea.value == "") {
            error = "Business Idea is required!";
            displayError(idea, errorMessage, error);
            return false;
        } else if (idea.value.length < 10) {
            error = "Invalid Business Idea - business idea must be at least 10 characters!";
            displayError(idea, errorMessage, error);
            return false;
        } else {
            // default style - no errors
            idea.classList.remove("invalid-input");
            idea.classList.add("valid-input");
            errorMessage.style.display = "none";
            return true;
        }
    }

    // Validation for upload files field
    function uploadFile(fileInput) {

        // To check the validation for type, size (max 10MB), and count (max 3)
        const newFiles = Array.from(fileInput.files);
        const allowedTypes = ['png', 'jpg', 'jpeg', 'pdf'];
        const maxSize = 10 * 1024 * 1024; // 10MB
        const fileError = document.querySelector('#fileError');
        let isValid = true;

        // Reset error message
        fileError.hidden = true;
        fileError.innerText = '';

        // Merge new files with old ones after verification
        const tempFiles = [...allFiles];

        for (const file of newFiles) {
            const ext = file.name.split('.').pop().toLowerCase();

            if (!allowedTypes.includes(ext)) {
                fileError.innerText += `Invalid type: ${file.name}\n`;
                isValid = false;
            } else if (file.size > maxSize) {
                fileError.innerText += `File too large: ${file.name}\n`;
                isValid = false;
            } else {
                tempFiles.push(file);
            }
        }

        // Remove duplicates (same name and size)
        if (tempFiles.length > 3) {
            fileError.innerText += 'Only 3 files are allowed.\n';
            isValid = false;
            tempFiles.length = 3;
        }

        // show the error messages
        if (!isValid) {
            fileError.hidden = false;
            return false;
        }

        // Update old files only if they are all valid
        allFiles = tempFiles.filter(
            (f, index, self) =>
                index === self.findIndex(file => file.name === f.name && file.size === f.size)
        );

        displayFileSummary();
        return true;
    }

    // Shows the uploaded files: name and size (in MB)
    function displayFileSummary() {
        const fileSummary = document.getElementById('fileSummary');
        fileSummary.innerHTML = "";
        let html = `<p class="file-summary-title"><strong>Uploaded files:</strong> ${allFiles.length}</p>`;

        allFiles.forEach((f, index) => {
            html += `
            <div class="item-summary">
                <p class="upload-files-item">
                    Name: ${f.name}
                    &ensp;Size: ${(f.size / 1024 / 1024).toFixed(2)} MB
                </p>
                <p class="remove-file" onclick="removeFile(${index})">remove</p>
            </div>
        `;
        });

        fileSummary.innerHTML = html;
    }

    // Removes a file by index and refreshes the displayed list
    function removeFile(index) {
        allFiles.splice(index, 1); 
        displayFileSummary(); 
    }

    // Helper function to display errors for specific field
    function displayError(field, errorElement, message) {
        field.classList.remove("valid-input");
        field.classList.add("invalid-input");
        errorElement.innerHTML = message;
        errorElement.style.display = "block";
    }

    // Helper function to display toast for submission
    function showToast(message, messageType) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;

        if (messageType === "error") {
            toast.classList.remove("message-toast");
            toast.classList.add("error-toast");
        } else {
            toast.classList.remove("error-toast");
            toast.classList.add("message-toast");
        }

        document.body.appendChild(toast);

        // Auto-remove after 3 seconds
        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 500);
        }, 3000);
    }
});