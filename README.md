\# Event Ticket Booking System



A full-stack web application for managing events and booking tickets. Users can explore upcoming events, search and filter events, book tickets, and manage their bookings. Administrators can manage events and available seats.



\## Features



\### User Features

\- User registration and login

\- JWT-based authentication

\- Browse upcoming events

\- Search events by name, venue, and category

\- Filter events by date and ticket price

\- Book event tickets

\- View personal bookings

\- Cancel bookings before the event starts



\### Admin Features

\- Admin-only event creation

\- Update and delete events

\- Add seats to existing events

\- Role-based authorization



\## Tech Stack



\*\*Frontend\*\*

\- React.js

\- Vite

\- Tailwind CSS

\- Axios

\- React Router DOM

\- Lucide React



\*\*Backend\*\*

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- JWT

\- bcryptjs



\*\*Testing\*\*

\- Jest

\- Supertest



\## Project Structure



```text

event-ticket-booking-system/

├── backend/

│   ├── src/

│   │   ├── config/

│   │   ├── controllers/

│   │   ├── middleware/

│   │   ├── models/

│   │   ├── routes/

│   │   ├── app.js

│   │   └── server.js

│   ├── tests/

│   └── package.json

├── frontend/

│   ├── src/

│   │   ├── components/

│   │   ├── context/

│   │   ├── pages/

│   │   └── services/

│   └── package.json

└── README.md

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone https://github.com/Dipak2627/event-ticket-booking-system.git

cd event-ticket-booking-system

```



\### 2. Backend Setup



```bash

cd backend

npm install

```



Create a `.env` file inside the backend directory:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

JWT\_SECRET=your\_secret\_key

```



Start the backend:



```bash

npm run dev

```



Backend runs at `http://localhost:5000`.



\### 3. Frontend Setup



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Frontend runs at `http://localhost:5173`.



\## API Endpoints



\### Authentication



| Method | Endpoint | Description |

|---|---|---|

| POST | /api/auth/register | Register user |

| POST | /api/auth/login | Login user |



\### Events



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/events | Get upcoming events |

| GET | /api/events/search | Search and filter events |

| POST | /api/events | Create event (Admin) |

| PUT | /api/events/:id | Update event (Admin) |

| DELETE | /api/events/:id | Delete event (Admin) |

| POST | /api/events/:id/add-seats | Add seats (Admin) |



\### Bookings



| Method | Endpoint | Description |

|---|---|---|

| POST | /api/events/:id/book | Book tickets |

| GET | /api/bookings/me | Get user bookings |

| POST | /api/bookings/:id/cancel | Cancel booking |



Protected endpoints require a valid JWT token.



\## Testing



Run backend tests:



```bash

cd backend

npm test

```



Run test coverage:



```bash

npm run test:coverage

```



Latest recorded backend test results:



\- Test Suites: 8 passed

\- Tests: 58 passed

\- Statement Coverage: 92.85%



\## My AI Usage



AI Tool Used: ChatGPT



AI was used as a development assistant during the project to:

\- Understand backend and frontend implementation concepts.

\- Debug errors and resolve integration issues.

\- Review API logic and validation.

\- Improve UI styling and component structure.

\- Understand and improve automated test cases.

\- Prepare project documentation.



\*\*Reflection:\*\* AI helped accelerate development and understand unfamiliar concepts. I reviewed, tested, and integrated the generated suggestions into the application. The final implementation and verification were performed as part of my development work.



\## Author



Dipak Kumar

