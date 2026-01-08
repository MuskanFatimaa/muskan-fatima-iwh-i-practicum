# Muskan Fatima - Integrating With HubSpot I Practicum

## Overview

This is my HubSpot Integrating With HubSpot I Practicum project.  
It is a Node.js application that demonstrates how to:

- Fetch records from HubSpot using the **HubSpot API**  
- Display HubSpot CRM data in a table using **Pug templates**  
- Create new records in HubSpot via an HTML form  
- Use environment variables to safely store a **Private App Access Token**  

The app uses the following technologies:

- **Node.js**  
- **Express.js**  
- **Axios** for API calls  
- **Pug** templating engine  
- **dotenv** for environment variable management  

---

## Features

1. **Homepage (`/`)**  
   - Displays a table of all contacts in the HubSpot test account  
   - Shows contact properties such as First Name, Last Name, and Email  
   - Link to add new contacts via a form

2. **Form Page (`/update-cobj`)**  
   - Allows users to create new contacts in HubSpot  
   - Fields: First Name, Last Name, Email  
   - Submitting the form creates the record in HubSpot and redirects to the homepage

3. **Environment Variables**  
   - The HubSpot private app token is stored in a `.env` file:  

     ```env
     PRIVATE_APP_ACCESS=your_private_app_token_here
     ```

---

## HubSpot List View

You can view all contacts created via this app in the HubSpot test account here:

[View Contacts List](https://app.hubspot.com/contacts/<your-test-account-id>/objects/contacts/views/all/list)

> Replace `<your-test-account-id>` with your HubSpot test account ID.

---

## Project Structure

# Muskan Fatima - Integrating With HubSpot I Practicum

## Overview

This is my HubSpot Integrating With HubSpot I Practicum project.  
It is a Node.js application that demonstrates how to:

- Fetch records from HubSpot using the **HubSpot API**  
- Display HubSpot CRM data in a table using **Pug templates**  
- Create new records in HubSpot via an HTML form  
- Use environment variables to safely store a **Private App Access Token**  

The app uses the following technologies:

- **Node.js**  
- **Express.js**  
- **Axios** for API calls  
- **Pug** templating engine  
- **dotenv** for environment variable management  

---

## Features

1. **Homepage (`/`)**  
   - Displays a table of all contacts in the HubSpot test account  
   - Shows contact properties such as First Name, Last Name, and Email  
   - Link to add new contacts via a form

2. **Form Page (`/update-cobj`)**  
   - Allows users to create new contacts in HubSpot  
   - Fields: First Name, Last Name, Email  
   - Submitting the form creates the record in HubSpot and redirects to the homepage

3. **Environment Variables**  
   - The HubSpot private app token is stored in a `.env` file:  

     ```env
     PRIVATE_APP_ACCESS=your_private_app_token_here
     ```

---

## HubSpot List View

You can view all contacts created via this app in the HubSpot test account here:

[View Contacts List](https://app.hubspot.com/contacts/<your-test-account-id>/objects/contacts/views/all/list)

> Replace `<your-test-account-id>` with your HubSpot test account ID.

---

## Project Structure
muskan-fatima-iwh-i-practicum/
├── public/
│ └── css/
│ └── style.css
├── views/
│ ├── homepage.pug
│ └── updates.pug
├── .gitignore
├── .env # NOT included in the repo
├── index.js
├── package.json
└── README.md

## How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/MuskanFatimaa/muskan-fatima-iwh-i-practicum.git
Install dependencies:

bash
Copy code
npm install
Add your .env file in the project root:

env
Copy code
PRIVATE_APP_ACCESS=your_private_app_token_here
Start the server:

bash
Copy code
node index.js
Open your browser:

arduino
Copy code
http://localhost:3000/