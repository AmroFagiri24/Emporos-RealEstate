# PropTech - Real Estate Platform

A modern real estate platform built with React and Firebase featuring property listings and admin management.

## Features

### Customer Features
- Browse available properties (apartments, houses, villas)
- Search properties by title or location
- Filter properties by type
- View property details with images, price, and specifications
- Modern blue and white design

### Admin Features
- Add new properties with complete details
- Manage existing properties
- Delete properties
- Real-time database updates

## Tech Stack
- React 18
- Firebase (Firestore Database)
- Lucide React (Icons)
- Modern CSS with blue/white theme

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Configure Firebase:
   - Create a Firebase project
   - Enable Firestore Database
   - Update `src/utils/firebase.js` with your Firebase config

3. Start the development server:
```bash
npm start
```

## Firebase Configuration

Update the Firebase config in `src/utils/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

## Database Structure

Properties are stored in Firestore with the following structure:

```javascript
{
  title: "Property Title",
  location: "Property Location", 
  price: 450000000, // Price in RWF
  type: "Apartment", // Apartment, House, Villa
  bedrooms: 2,
  bathrooms: 2,
  area: 120, // Area in m²
  image: "image-url",
  description: "Property description",
  createdAt: timestamp
}
```

## Usage

1. **View Properties**: Navigate to the Properties page to browse all available properties
2. **Search & Filter**: Use the search bar and filter dropdown to find specific properties
3. **Admin Panel**: Access the Admin panel to add, edit, or delete properties
4. **Add Property**: Fill out the form with property details and submit

The platform includes demo data that loads automatically if Firebase is not configured.