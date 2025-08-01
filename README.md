# Candidate Assessment Integration Module

This project is a simple integration module designed to support candidate assessment workflows. It includes a secure webhook receiver API for scheduling assessments and a script to push assessment results to an endpoint.

---

## 🔹 Project Overview

The application provides two key functionalities:

1. **Webhook Receiver API**  
   A secure POST endpoint that accepts candidate and assessment details and stores them locally.

2. **Assessment Result Push Script**  
   A script (`pushResult.js`) that sends result data to the same endpoint, simulating external result submission.

---

## 🔧 How to Run the Server

1. Navigate to the project directory:
   ```bash
   cd submission

Install dependencies:Install dependencies:
    npm install express basic-auth axios

Start the server:
    node server.js

The server will start on http://localhost:3000

How to Test the API:
Using Postman:
URL: http://localhost:3000/api/assessments/schedule
Method: POST
Auth: Basic Auth
    Username: integration_user
    Password: secure123
Body (raw JSON):
{
  "candidateName": "Divya",
  "assessmentId": "A102",
  "email": "divya@example.com"
}
Response on Success:
{
  "message": "Assessment scheduled successfully"
}
Duplicate assessmentId will return:
{
  "error": "Assessment ID must be unique"
}


## How to Run the Result Push Script
Open a new terminal window (make sure the server is still running)
Run the script:
node pushResult.js
The script sends sample result data to the API using basic auth and logs the response or error in the console

Dependencies:
express – Web framework for handling routes

axios – For making HTTP requests from the push script

basic-auth – To handle Basic Authentication on the server

fs.promises – For reading/writing to schedule.json



## DATA PERSISTENCE:
All scheduled assessments are stored in a local file called schedule.json. If the file doesn’t exist, it’s automatically created when the first entry is added.