# Mini Event Platform (MERN Stack)

A full-stack event management platform where users can create events, upload images, and RSVP. This project demonstrates robust backend logic including JWT authentication, image handling with Cloudinary, and concurrency control for event capacity.

## Features

- **User Authentication:** Secure Login/Register using JWT & Bcrypt.
- **Event Management:** Create, Read, Update, and Delete events.
- **Image Upload:** Integrated with Cloudinary for handling event images.
- **RSVP System:** Users can join events with real-time capacity checks.
- **Dashboard:** Responsive UI built with React & Tailwind CSS.

## Technical Explanation: Concurrency Handling

**Challenge:** Preventing "overbooking" when multiple users try to RSVP to the last available spot simultaneously (Race Condition).

**Solution:** Instead of a traditional "Read-Check-Write" approach (which causes race conditions), I used **MongoDB Atomic Operators**.

The RSVP logic utilizes `findOneAndUpdate` with a specific condition:

```javascript
Event.findOneAndUpdate(
  {
    _id: eventId,
    $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] } // Atomic Check
  },
  { $addToSet: { attendees: userId } }, // Atomic Update
  { new: true }
)
$expr & $lt: The database checks if the attendees array size is strictly less than capacity during the write operation.

Atomicity: This ensures that no two requests can claim the last spot at the same exact moment. If the condition fails, the update is rejected instantly.

 Tech Stack
Frontend: React + Vite, Tailwind CSS, Axios, Context API.

Backend: Node.js, Express.js.

Database: MongoDB Atlas.

Image Storage: Cloudinary.

 Local Setup Instructions
Clone the repo:

Bash

git clone <your-repo-link>
cd mini-event-platform

Setup Backend:

Bash

cd server
npm install
# Create a .env file with PORT, MONGO_URI, JWT_SECRET, CLOUDINARY_KEYS
npm run start

Setup Frontend:

Bash

cd ../client
npm install
npm run dev
```
