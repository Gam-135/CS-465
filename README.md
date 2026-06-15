# CS-465
# Travlr Getaways Full Stack Web Application

## Project Overview

Travlr Getaways is a full stack travel application developed for CS 465: Full Stack Development I. The application includes both a public customer-facing website and a secure administrator single-page application. The customer-facing website allows users to view available travel packages, while the administrator application allows authorized users to manage trip information.

The project was developed using the MEAN stack:

* MongoDB for database storage
* Express for server-side routing and application logic
* Angular for the administrator single-page application
* Node.js for the server environment

The application also uses Mongoose for database modeling, Handlebars for server-rendered customer pages, Passport for authentication, and JSON Web Tokens for securing administrative features.

## Features

The completed Travlr Getaways application includes:

* A public customer-facing travel website
* Dynamic trip information retrieved from MongoDB
* Express routes, controllers, models, and Handlebars views
* A RESTful API for managing trip records
* An Angular administrator single-page application
* User registration and login
* Password hashing and authentication
* JSON Web Token authorization
* Protected administrative API endpoints
* Add, view, edit, and delete trip functionality
* Persistent storage using MongoDB

## Technologies Used

### Frontend

* HTML
* CSS
* JavaScript
* Handlebars
* Angular
* TypeScript
* Bootstrap

### Backend

* Node.js
* Express
* RESTful API
* Passport
* JSON Web Tokens
* bcrypt

### Database

* MongoDB
* Mongoose

### Development and Testing Tools

* Visual Studio Code
* Angular CLI
* MongoDB
* DBeaver
* Postman
* Git
* GitHub

# Architecture

## Frontend Development

The Travlr Getaways project uses two different approaches to frontend development. The public customer-facing website uses Express, HTML, JavaScript, CSS, and Handlebars templates. The administrator interface uses Angular to provide a single-page application.

The Express portion follows a traditional server-rendered approach. When a user requests a page, the browser sends the request to the Express server. Express processes the request through a route and controller, retrieves the required information, and renders a completed Handlebars page. The entire page is then returned to the browser.

JavaScript is also used throughout the project to handle application logic, route requests, database communication, and user interactions. On the server side, JavaScript is used with Node.js and Express. In the Angular project, TypeScript is used to organize frontend logic into components, services, models, and routes.

The Angular administrator application works differently from the Express customer-facing website. Angular runs much of the interface logic in the browser and updates individual components without requiring the entire page to reload. Angular routing makes it possible to move between the trip listing, login page, add-trip page, and edit-trip page while maintaining a single-page application experience.

The Angular SPA provides richer functionality than a traditional server-rendered interaction. Administrators can log in, view available trips, add trips, edit existing trip records, and delete trips through one responsive interface. Angular components update in response to user actions, and services communicate with the RESTful API in the background. This makes the administrator interface feel faster and more interactive than a website that reloads a complete page after every request.

## Angular and Express Project Structures

The Express project is organized using the model-view-controller architecture. Routes determine which controller should handle a request. Controllers process the request and communicate with models or services. Views use Handlebars templates to display information to the customer. Mongoose models define how application data is stored in MongoDB.

The Angular project is organized around components, services, models, routes, and authentication features. Components control individual sections of the administrator interface, such as trip cards, trip listings, login forms, add-trip forms, and edit-trip forms. Services handle communication with the API and allow multiple components to reuse the same data-access logic. Angular models define the structure of trip and user information.

Although the two projects are organized differently, they work together through the API. Express and Node.js provide the server and API, while Angular sends HTTP requests to those endpoints and displays the results.

## Why MongoDB Was Used

The backend uses MongoDB because it is a NoSQL database that stores information in flexible document-based records. Trip information contains several related fields, including a trip code, name, length, start date, resort, price, image, and description. These values can be stored naturally as a MongoDB document.

MongoDB also works well with JavaScript and JSON-style data. Because the application uses Node.js, Express, and Angular, the data can move between the database, server, API, and frontend without being converted into a completely different structure.

Mongoose was used to define schemas and models for the application. The schema ensures that trip records contain the expected properties and data types. It also provides a structured way for the Express application to create, retrieve, update, and delete MongoDB documents.

# Functionality

## JavaScript and JSON

JavaScript is a programming language used to create application behavior and logic. It supports variables, functions, classes, conditions, loops, objects, and many other programming features.

JSON, or JavaScript Object Notation, is a text-based format used to represent and transfer structured information. JSON resembles a JavaScript object, but it is used primarily for data exchange rather than application logic.

For example, a JavaScript function can send a request to the API, while the API can return trip information in JSON format. A trip record may include properties such as:

```json
{
  "code": "GALR210214",
  "name": "Gale Reef",
  "length": "4 nights / 5 days",
  "start": "2026-07-15",
  "resort": "Emerald Bay Resort",
  "perPerson": "799.00",
  "image": "reef1.jpg",
  "description": "A tropical travel package."
}
```

JSON connects the frontend and backend portions of the Travlr Getaways application. MongoDB stores document-based data, the Express API retrieves the data, and the server returns it as JSON. The Angular SPA receives that JSON and converts it into trip objects that can be displayed through Angular components.

When an administrator edits a trip, Angular collects the form information and sends it to the API as JSON. Express processes the request and uses Mongoose to update the corresponding MongoDB document. The updated record can then be retrieved again and displayed in the Angular application.

## Code Refactoring

Several parts of the project were refactored as the application became more complex.

The customer-facing travel page originally used static HTML. It was later converted to a Handlebars template so trip information could be generated dynamically instead of being written directly into the page. This reduced repeated markup and made it easier to display multiple trip records.

The trip information was initially stored in a JSON file. The application was later refactored to store the data in MongoDB. This allowed trip records to remain available after the application stopped running and made it possible for the administrator SPA to add, edit, and delete records.

The backend was also separated into a public Express application and a RESTful API. Routes, controllers, and models were organized into separate folders to improve maintainability. This separation made it easier to identify where requests were received, where application logic was processed, and where database operations occurred.

In the Angular application, trip rendering was moved into reusable components. Instead of placing all display logic inside one large page, the application uses a trip-listing component and reusable trip-card components. A trip data service was created to handle API requests so individual components did not need to repeat the same HTTP logic.

Authentication logic was also placed into a dedicated Angular authentication service. This service manages login information, stores the JSON Web Token, checks whether the user is logged in, and adds authorization information to protected requests.

## Benefits of Reusable UI Components

Reusable UI components improve consistency and reduce duplicate code. The trip-card component can display multiple trips using the same layout while receiving different trip data for each card. When the design of a trip card needs to change, the change can be made in one component instead of being repeated throughout the application.

Reusable components also make the application easier to test, maintain, and expand. Each component has a specific responsibility, which makes errors easier to locate. New features can be added without rewriting the entire interface.

# Testing

## Methods and Endpoints

HTTP methods describe the action that a client wants the server to perform.

* GET retrieves information.
* POST creates new information.
* PUT updates existing information.
* DELETE removes information.

An endpoint is a specific API URL that accepts one or more HTTP methods. The Travlr Getaways API includes endpoints such as:

* `GET /api/trips` retrieves all trip records.
* `GET /api/trips/:tripCode` retrieves one trip using its trip code.
* `POST /api/trips` creates a new trip.
* `PUT /api/trips/:tripCode` updates an existing trip.
* `DELETE /api/trips/:tripCode` removes an existing trip.
* `POST /api/register` creates a user account.
* `POST /api/login` verifies credentials and returns a JSON Web Token.

The HTTP method and endpoint work together to tell the server what operation should be performed. For example, `GET /api/trips/GALR210214` retrieves the specified trip, while `PUT /api/trips/GALR210214` updates that trip.

## API Testing

The API was tested with Postman and through the Angular administrator application. GET requests were tested first to confirm that trip records could be retrieved from MongoDB and returned as JSON. The data was then compared with the trip information displayed in the customer-facing website and Angular SPA.

POST requests were tested by creating new trip records. The API response was checked to confirm that the request succeeded, and MongoDB was reviewed to verify that the new document was stored correctly.

PUT requests were tested by opening an existing trip in the Angular edit form, changing selected information, and saving the changes. The Angular application sent the updated data to the correct endpoint using the trip code. The trip listing and API response were then reviewed to verify that the updated information was returned. The MongoDB record was also checked to confirm that the change was stored permanently.

DELETE requests were tested by removing a trip from the Angular administrator interface. The trip listing was refreshed, and the API was checked to confirm that the removed trip was no longer returned.

Testing both the input and output of each operation was important. A successful status code alone did not prove that the database was updated correctly. The stored records and user interface also needed to be reviewed.

## Security Testing

Adding authentication made API testing more complex because protected requests require a valid JSON Web Token. User registration was tested by submitting an email address, name, and password. Login was tested by submitting valid credentials and confirming that the server returned a token.

The token was then included in protected API requests. Requests with a valid token were allowed to add, edit, or delete trips. Requests without a token or with invalid login information were rejected.

Security testing also included checking the Angular application while logged in and logged out. Administrative features were available after a successful login, while protected actions were unavailable to unauthenticated users. Logout was tested to confirm that the stored token was removed and protected access ended.

The passwords stored in the database were hashed rather than saved as readable plain text. Passport was used to validate login credentials, and JSON Web Tokens were used to maintain authorized access to the protected API endpoints.

# Reflection

This course helped me develop a better understanding of how the separate parts of a full stack application work together. Before completing this project, I had experience writing programs and working with individual technologies, but this course gave me the opportunity to connect a frontend interface, backend server, RESTful API, database, and authentication system into one complete application.

One of the most valuable skills I developed was organizing an application into clear layers. I learned how the model-view-controller pattern separates routes, controllers, views, and data models. I also learned how Angular organizes a frontend into components and services. This structure makes larger applications easier to understand, maintain, and expand.

I gained hands-on experience using MongoDB and Mongoose to create schemas, seed a database, retrieve records, and perform create, read, update, and delete operations. I also learned how JSON allows data to move between MongoDB, Express, and Angular.

Developing and testing the RESTful API improved my understanding of HTTP methods, endpoints, status codes, request bodies, and responses. Using Postman helped me isolate backend problems before testing the complete application through the Angular interface.

The security portion of the project gave me experience with user registration, login, password hashing, Passport authentication, JSON Web Tokens, protected routes, and frontend authentication services. These skills are important because modern applications must protect user information and prevent unauthorized changes.

Troubleshooting was another important part of the course. I encountered errors involving module paths, Mongoose model registration, Angular imports, routing, authentication, and API communication. Solving these problems improved my ability to read error messages, test one part of an application at a time, and identify whether an issue was occurring in the frontend, backend, API, or database.

This project supports my professional goal of moving into software development. It demonstrates that I can build and test a complete application using technologies that are commonly used in web development. The experience I gained with JavaScript, TypeScript, Angular, Express, Node.js, MongoDB, RESTful APIs, authentication, Git, and GitHub makes me a more marketable candidate for software development and full stack development positions.

The completed Travlr Getaways application is also a useful portfolio project because it demonstrates more than a static website. It shows my ability to design application architecture, create reusable interfaces, connect a database, build API endpoints, manage data, secure administrative functions, and document the development process.

# Installation and Setup

## Prerequisites

Before running the application, install:

* Node.js
* npm
* MongoDB
* Angular CLI

## Install Express Dependencies

From the root project folder, run:

```bash
npm install
```

## Install Angular Dependencies

Navigate to the Angular administrator folder:

```bash
cd app_admin
npm install
```

## Environment Variables

Create a `.env` file in the root project directory and add a JWT secret:

```env
JWT_SECRET=replace_with_a_secure_secret
```

The actual `.env` file should not be committed to GitHub.

## Seed the Database

Start MongoDB and run the project’s database seed script if the database has not already been populated.

For example:

```bash
node app_server/models/seed.js
```

The exact seed file location may vary depending on the final project structure.

## Run the Express Application

From the root project directory, run:

```bash
npm start
```

The Express application will normally be available at:

```text
http://localhost:3000
```

## Run the Angular Administrator Application

From the `app_admin` folder, run:

```bash
ng serve
```

The Angular administrator application will normally be available at:

```text
http://localhost:4200
```

# Repository Notes

The following files and folders should not be committed to the repository:

```text
node_modules/
app_admin/node_modules/
.env
.vs/
.angular/
dist/
```

These items can be regenerated locally or may contain private environment information.

# Author

Dylan Harris

Southern New Hampshire University
CS 465: Full Stack Development I

# AI Usage Acknowledgment

Generative AI tools were used to assist with reviewing, organizing, and refining portions of the written project documentation. The application code, testing, troubleshooting, and final implementation were reviewed and completed by me. Any AI-supported content was evaluated and revised to accurately reflect the completed Travlr Getaways project.
