# 💧 Hostel Water Shortage Reporting System

A full-stack web application developed to manage and monitor water shortage complaints in college hostels.

The system allows students to report water-related problems, track complaint status, and view updates. Hostel administrators can manage complaints, update their status, and provide resolution remarks.

The application is developed using **Java, Spring Boot, Spring Data JPA, Hibernate, MySQL, React.js, and REST APIs**.

---

## 📌 Project Overview

Water shortage is a common problem in hostels. Managing complaints manually can be time-consuming and makes it difficult to track whether problems have been resolved.

The Hostel Water Shortage Reporting System provides a centralized platform where students can submit water-related complaints and administrators can efficiently manage and monitor them.

### 🎯 Objectives

- Provide an online platform for reporting water shortage complaints.
- Maintain student and complaint information.
- Track complaints based on their status.
- Allow administrators to update complaint progress.
- Improve communication and complaint management.
- Maintain complaint records in a MySQL database.

---

## 🛠️ Technologies Used

### Backend
- Java
- Spring Boot
- Spring Web / REST API
- Spring Data JPA
- Hibernate
- MySQL
- Maven

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Lucide React Icons

### Development Tools
- Eclipse IDE
- Visual Studio Code
- MySQL Workbench
- Postman
- Git
- GitHub
- Node.js
- npm

---

## ✨ Features

### 1. Complaint Management
- Register new water shortage complaints.
- Store student details.
- Record hostel, block, and room information.
- Select complaint type and priority.
- Add a detailed complaint description.

### 2. Complaint Tracking
- View all submitted complaints.
- Search complaints using student name, email, hostel, block, room, or description.
- Filter complaints based on their status.
- View complaint details.

### 3. Complaint Status Management

Complaints can have the following statuses:

- PENDING
- IN_PROGRESS
- RESOLVED

### 4. Priority Management

Complaints can be categorized based on priority:

- LOW
- MEDIUM
- HIGH

### 5. Dashboard
- Display total complaints.
- Display pending complaints.
- Display complaints in progress.
- Display resolved complaints.

### 6. CRUD Operations
- Create complaints.
- Read complaint records.
- Update complaint details.
- Delete complaint records.

---

## 🏗️ Project Architecture

The application follows a layered architecture.

```text
HostelWaterReportingSystem/
│
├── hostelwaterstoragereportsystem/
│   │
│   ├── src/main/java/
│   │   └── com/hostelwaterstoragereport/
│   │       │
│   │       ├── controller/
│   │       │   └── HostelWaterReportController.java
│   │       │
│   │       ├── entity/
│   │       │   └── HostelWaterReport.java
│   │       │
│   │       ├── repository/
│   │       │   └── HostelWaterReportRepository.java
│   │       │
│   │       ├── service/
│   │       │   ├── HostelWaterReportServiceInt.java
│   │       │   └── HostelWaterReportServiceImpl.java
│   │       │
│   │       └── HostelwaterstoragereportsystemApplication.java
│   │
│   ├── src/main/resources/
│   │   └── application.properties
│   │
│   └── pom.xml
│
├── hostelwaterstoragereportsystem-Frontend/
│   │
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

### Architecture Layers

| Layer | Responsibility |
|---|---|
| Controller | Handles HTTP requests and REST API endpoints |
| Service | Contains business logic and application operations |
| Repository | Communicates with the MySQL database using Spring Data JPA |
| Entity | Represents the complaint data stored in the database |
| Frontend | Provides the user interface using React.js |
| Database | Stores hostel water complaint records |

---

## 🗄️ Database Configuration

**Database:** MySQL

**Database Name:** `HOSTELWATERREPORT`

Create the database:

```sql
CREATE DATABASE HOSTELWATERREPORT;
```

### application.properties

Configure the database connection in the backend `src/main/resources/application.properties` file.

```properties
spring.application.name=hostelwaterstoragereportsystem

server.port=8080

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.url=jdbc:mysql://localhost:3306/HOSTELWATERREPORT

spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Set `DB_USERNAME` and `DB_PASSWORD` as environment variables with your local MySQL credentials.

Hibernate automatically creates or updates database tables based on the entity configuration.

**Note:** Never upload database passwords or other sensitive credentials to GitHub.

---

## 🚀 How to Run the Project

### Prerequisites

Install the following software:

- JDK compatible with the Java version configured in the project
- MySQL Server
- Node.js and npm
- Maven
- Eclipse IDE or Visual Studio Code
- Postman (for API testing)

### 1. Clone the Repository

```bash
git clone https://github.com/sowmya2619/HostelWaterReportingSystem.git
```

Navigate to the project directory:

```bash
cd HostelWaterReportingSystem
```

### 2. Configure MySQL

1. Start your MySQL server.
2. Create the database `HOSTELWATERREPORT`.
3. Configure your database username and password as environment variables.
4. Verify the database connection settings in `application.properties`.

### 3. Run the Backend

Open a terminal inside the backend folder:

```bash
cd hostelwaterstoragereportsystem
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend server will start at:

```text
http://localhost:8080
```

### 4. Run the Frontend

Open another terminal inside the frontend folder:

```bash
cd hostelwaterstoragereportsystem-Frontend
```

Install the required dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

**Important:** Keep both the Spring Boot backend and React frontend servers running while using the application.

---

## 🔗 REST API Documentation

The backend exposes RESTful APIs using Spring Boot. These APIs allow the frontend to communicate with the backend to create, retrieve, update, and delete hostel water shortage complaints.

### Controller Information

| Detail | Value |
|---|---|
| Controller Class | `HostelWaterReportController` |
| Base URL | `http://localhost:8080/hostelwaterreport` |
| Framework | Spring Boot REST API |
| Data Format | JSON |
| Server Port | 8080 |

### REST API Summary

| No. | HTTP Method | Endpoint | Description |
|---|---|---|---|
| 1 | POST | `/Post` | Create a new complaint |
| 2 | GET | `/Get` | Retrieve all complaints |
| 3 | GET | `/GetById/{complaintId}` | Retrieve complaint by ID |
| 4 | GET | `/GetByBlockName/{blockName}` | Retrieve complaints by block |
| 5 | PUT | `/Put/{complaintId}` | Update an existing complaint |
| 6 | DELETE | `/Delete/{complaintId}` | Delete a complaint |

### 1. Create a Water Shortage Complaint

**HTTP Method:** POST

**Endpoint:**

```http
POST /hostelwaterreport/Post
```

**Full URL:**

```text
http://localhost:8080/hostelwaterreport/Post
```

**Purpose:**

Registers a new water shortage complaint and saves the complaint details in the MySQL database.

**Request Body:**

```json
{
  "studentName": "Rahul Kumar",
  "studentEmail": "rahul@example.com",
  "hostelName": "Boys Hostel",
  "blockName": "Block A",
  "roomNumber": "101",
  "complaintType": "NO_WATER_SUPPLY",
  "description": "No water supply in the bathroom since morning.",
  "priority": "HIGH",
  "complaintStatus": "PENDING",
  "resolutionRemarks": ""
}
```

**Expected Response:**

```json
{
  "complaintId": 1,
  "studentName": "Rahul Kumar",
  "studentEmail": "rahul@example.com",
  "hostelName": "Boys Hostel",
  "blockName": "Block A",
  "roomNumber": "101",
  "complaintType": "NO_WATER_SUPPLY",
  "description": "No water supply in the bathroom since morning.",
  "priority": "HIGH",
  "complaintStatus": "PENDING",
  "resolutionRemarks": ""
}
```

**Expected Result:** Returns the newly saved complaint record.

---

### 2. Retrieve All Complaints

**HTTP Method:** GET

**Endpoint:**

```http
GET /hostelwaterreport/Get
```

**Full URL:**

```text
http://localhost:8080/hostelwaterreport/Get
```

**Purpose:**

Retrieves all water shortage complaints stored in the database.

**Request Body:** Not required.

**Expected Response:**

```json
[
  {
    "complaintId": 1,
    "studentName": "Rahul Kumar",
    "studentEmail": "rahul@example.com",
    "hostelName": "Boys Hostel",
    "blockName": "Block A",
    "roomNumber": "101",
    "complaintType": "NO_WATER_SUPPLY",
    "description": "No water supply in the bathroom.",
    "priority": "HIGH",
    "complaintStatus": "PENDING",
    "resolutionRemarks": ""
  },
  {
    "complaintId": 2,
    "studentName": "Priya",
    "studentEmail": "priya@example.com",
    "hostelName": "Girls Hostel",
    "blockName": "Block B",
    "roomNumber": "205",
    "complaintType": "LOW_WATER_PRESSURE",
    "description": "Water pressure is very low.",
    "priority": "MEDIUM",
    "complaintStatus": "IN_PROGRESS",
    "resolutionRemarks": ""
  }
]
```

**Expected Result:** Returns a list of all complaint records.

---

### 3. Retrieve Complaint by ID

**HTTP Method:** GET

**Endpoint:**

```http
GET /hostelwaterreport/GetById/{complaintId}
```

**Full URL Example:**

```text
http://localhost:8080/hostelwaterreport/GetById/1
```

**Purpose:**

Retrieves a particular complaint using its unique complaint ID.

**Path Variable:**

| Parameter | Description |
|---|---|
| `complaintId` | Unique ID of the complaint |

**Request Body:** Not required.

**Expected Result:** Returns the complaint details matching the given ID.

---

### 4. Retrieve Complaints by Block Name

**HTTP Method:** GET

**Endpoint:**

```http
GET /hostelwaterreport/GetByBlockName/{blockName}
```

**Full URL Example:**

```text
http://localhost:8080/hostelwaterreport/GetByBlockName/Block%20A
```

**Purpose:**

Retrieves all complaints submitted from a particular hostel block.

**Path Variable:**

| Parameter | Description |
|---|---|
| `blockName` | Name of the hostel block |

**Request Body:** Not required.

**Expected Result:** Returns all complaints associated with the specified block name.

---

### 5. Update an Existing Complaint

**HTTP Method:** PUT

**Endpoint:**

```http
PUT /hostelwaterreport/Put/{complaintId}
```

**Full URL Example:**

```text
http://localhost:8080/hostelwaterreport/Put/1
```

**Purpose:**

Updates the details and status of an existing complaint using its complaint ID.

**Path Variable:**

| Parameter | Description |
|---|---|
| `complaintId` | ID of the complaint to update |

**Request Body:**

```json
{
  "studentName": "Rahul Kumar",
  "studentEmail": "rahul@example.com",
  "hostelName": "Boys Hostel",
  "blockName": "Block A",
  "roomNumber": "101",
  "complaintType": "NO_WATER_SUPPLY",
  "description": "Water supply problem in the bathroom.",
  "priority": "HIGH",
  "complaintStatus": "RESOLVED",
  "resolutionRemarks": "Water supply has been restored."
}
```

**Expected Result:** Updates the existing complaint and returns the updated record.

---

### 6. Delete a Complaint

**HTTP Method:** DELETE

**Endpoint:**

```http
DELETE /hostelwaterreport/Delete/{complaintId}
```

**Full URL Example:**

```text
http://localhost:8080/hostelwaterreport/Delete/1
```

**Purpose:**

Deletes a complaint from the database using its unique complaint ID.

**Path Variable:**

| Parameter | Description |
|---|---|
| `complaintId` | ID of the complaint to delete |

**Request Body:** Not required.

**Expected Result:** Deletes the complaint with the specified ID. The current controller method does not return a response body.

---

## 🧪 API Testing Using Postman

All backend REST APIs can be tested using Postman.

### Testing Steps

1. Start the MySQL server.
2. Run the Spring Boot backend.
3. Open Postman.
4. Select the required HTTP method (GET, POST, PUT, DELETE).
5. Enter the API endpoint.
6. For POST and PUT, select Body → raw → JSON.
7. Enter the request JSON data.
8. Click Send.
9. Verify the API response.

### API Testing Checklist

- [ ] Create a new complaint.
- [ ] Retrieve all complaints.
- [ ] Retrieve a complaint using its ID.
- [ ] Retrieve complaints using block name.
- [ ] Update complaint details.
- [ ] Delete a complaint.

---

## 🔄 Application Workflow

1. Student opens the application.
2. Student submits a water shortage complaint.
3. React frontend sends the request to the Spring Boot REST API.
4. Controller receives the HTTP request.
5. Service layer processes the application logic.
6. Repository communicates with MySQL using Spring Data JPA.
7. Complaint details are stored in the database.
8. Complaints are retrieved and displayed on the dashboard.
9. Complaint details and status can be updated.
10. Once resolved, the complaint is marked as RESOLVED.

---

## 🔐 Security and Configuration

- Database credentials should be configured through environment variables.
- Do not commit passwords, API keys, or other secrets to GitHub.
- Do not upload `node_modules/` or generated build folders.
- Configure CORS to allow the React development server to communicate with Spring Boot.
- Use appropriate validation for complaint data.

---

## 📈 Future Enhancements

- Student and administrator login.
- Role-based access control using Spring Security.
- Email notifications for complaint updates.
- Real-time complaint status notifications.
- Complaint analytics and reports.
- Image upload for water shortage evidence.
- Admin dashboard with charts.
- Cloud deployment.

---

## 👩‍💻 Developer

**Sowmya Sushma Balla**

- GitHub Profile: https://github.com/sowmya2619
- Project Repository: https://github.com/sowmya2619/HostelWaterReportingSystem

---

## 📄 License

This project is developed for educational and learning purposes.

