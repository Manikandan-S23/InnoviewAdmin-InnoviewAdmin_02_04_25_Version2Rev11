# ADMIN API Requirement Documentation - For Bulk Resume Upload, Send Bulk Email Invite, Custom Email Invite, Fetch All Candidate Information

# List of APIS Required

- [Bulk Resume Upload](#1-bulk-resume-upload)
- [Bulk Invite Emails](#2-bulk-invite-emails)
- [Send Custom Email with Attachments](#3-send-custom-email-with-attachments)
- [Fetch All Candidate Information](#4-fetch-all-candidate-information)

## 1. Bulk Resume Upload

_Here given endpoints and responses are just examples_

### Endpoint:

`POST /api/uploadResumes`

### Expected Data:

- **Body**: `multipart/form-data`
- **files**: An array of files (PDFs only)

### Expected Response:

- **Body**:

```json
{
  "message": "string",
  "data": [
    {
      "fileName": "string",
      "status": "string",
      "isInviteEmailSent": "boolean",
      "isSignedUp": "boolean",
      "JobsApplied": [],
      "interviewsAttended": [],
      "isGotPlacement": "boolean",
      "interviewFailedCount": "integer",
      "interviewPassedCount": "integer",
      "name": "string",
      "email": "string",
      "phone": "string",
      "resumeViewLink": "string" //working api for resume view
    }
  ]
}
```

### Frontend Interaction:

The frontend will send a FormData object with selected resume files. The server will respond with the status of each uploaded file, along with additional information such as invite email status, signup status, job applications, and interview details.

## 2. Bulk Invite Emails

### Email invite template for backend integration:

https://docs.google.com/document/d/1HhmmsjZOfXvIcnOE8UgzsDpamUSytBC4/edit?pli=1

### Endpoint:

`POST /api/sendBulkInviteEmails`

### Expected Data:

- **Body**: `application/json`

```json
{
  "candidateIds": ["id1", "id2", "id3"]
}
```

### Expected Response:

- **Body**:

```json
{
  "message": "string",
  "data": [
    {
      "candidateId": "string",
      "isInviteEmailSent": true,
      "email": "string",
      "name": "string",
      "phone": "string",
      "resumeViewLink": "string"
    }
  ]
}
```

## 3. Send Custom Email with Attachments

### Endpoint:

`POST /api/sendCustomEmail`

### Purpose:

This API allows the backend to send custom emails to one or more recipients. The email can contain attachments of various types, and a unique `customEmailSentId` will be generated and stored in the `customEmailsSent` array for each recipient to track email history.

### Expected Request Data:

- **Body**: `application/json` (for email content)
- **Multipart Form**: `multipart/form-data` (for attachments)

```json
{
  "emailContent": {
    "subject": "Job Invitation",
    "body": "Dear candidate, please find the job invitation attached.",
    "recipients": ["candidate1@example.com", "candidate2@example.com"],
    "attachments": [
      {
        "filename": "invitation.pdf",
        "fileData": "base64encodedstring"
      }
    ]
  }
}
```

### Expected Response:

- **Body**: An object with the following structure:

```json
{
  "message": "Custom emails sent successfully",
  "data": [
    {
      "email": "candidate1@example.com",
      "isCustomEmailSent": true,
      "customEmailSentIds": ["abc123xyz"],
      "attachments": ["invitation1.pdf", "invitation2.docx"]
    },
    {
      "email": "candidate2@example.com",
      "isCustomEmailSent": true,
      "customEmailSentIds": ["def456uvw"],
      "attachments": ["invitation1.pdf"]
    }
  ]
}
```

### Backend Logic:

1. **Receive Request**: The backend receives the email content, including subject, body, recipients, and any attachments in `multipart/form-data`.
2. **Send Email**: The system will send the email with the provided content and attachments using a mail service (e.g., SMTP, SendGrid, etc.).
3. **Track History**: After sending the email, the backend generates a unique `customEmailSentId` and stores it in the database for each recipient.
4. **Update Database**: The backend adds the `customEmailSentId` to the `customEmailsSent` array of the relevant candidates in the database.
5. **Respond**: The backend returns a response with the status for each recipient.

### Frontend Interaction:

- The frontend will collect the email content (subject, body, recipients) and selected attachments, then send the data in a `POST` request to this API.
- After the email is successfully sent, the frontend can display a confirmation message indicating that the custom emails were sent along with attachment details.
- The frontend will also update the `customEmailsSent` field to track the history of sent emails.

## 4. Fetch All Candidate Information

### Endpoint:

`GET /api/getCandidates`

### Purpose:

This API is used to fetch all candidate information from the server, including their details, resume status, applied jobs, interview status, custom emails sent, and other fields.

### Expected Response:

- **Body**: A list of candidate objects, each containing the following fields:

```json
{
  "_id": "string",
  "name": "string",
  "email": "string",
  "phone": "string",
  "isInviteEmailSent": true/false,
  "isSignedUp": true/false,
  "resumeViewLink": "string",
  "appliedJobsCount": "integer",
  "appliedJobs": [
    {
      "jobId": "string",
      "jobTitle": "string",
      "applicationDate": "string",
      "status": "string"
    }
  ],
  "interviewsAttended": [
    {
      "interviewId": "string",
      "companyName": "string",
      "date": "string",
      "status": "string"
    }
  ],
  "isGotPlacement": true/false,
  "interviewFailedCount": "integer",
  "interviewPassedCount": "integer",
  "customEmailSentIds": [
    "customEmailSentId1",
    "customEmailSentId2"
  ]
}

```

### Expected Response

```json
{
  "message": "Candidates fetched successfully",
  "data": [
    {
      "_id": "5f8d0d55b54764421b7156f4",
      "name": "John Doe",
      "email": "johndoe@example.com",
      "phone": "+1234567890",
      "isInviteEmailSent": true,
      "isSignedUp": true,
      "resumeViewLink": "https://server.com/resumes/johndoe.pdf",
      "appliedJobsCount": 3,
      "appliedJobs": [
        {
          "jobId": "job1",
          "jobTitle": "Software Engineer",
          "applicationDate": "2025-01-01",
          "status": "Under Review"
        },
        {
          "jobId": "job2",
          "jobTitle": "Backend Developer",
          "applicationDate": "2025-01-15",
          "status": "Interview Scheduled"
        }
      ],
      "interviewsAttended": [
        {
          "interviewId": "interview1",
          "companyName": "Tech Co.",
          "date": "2025-01-20",
          "status": "Passed"
        }
      ],
      "isGotPlacement": false,
      "interviewFailedCount": 1,
      "interviewPassedCount": 1,
      "customEmailSentIds": ["abc123xyz", "def456uvw"]
    }
  ]
}
```

## 5. Backend Implementation on Automatted Email Notifications to Candidates

- Make automatted email notification for candidates who are not signed up in our Inoview platform to make them signup.

- if the candidate is signedup but have not attended interview or applied jobs, to make do this, send automatted emails to the candidates,

\*\*These automated emails may follow specific intervals

\*\* Include that email informations and related as keys to "4. Fetch All Candidate Information"
