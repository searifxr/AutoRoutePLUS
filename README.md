# AutoRoute+

AutoRoute+ is a web-based route planner that helps users select the best route between two locations based on transport mode and route type. The app provides suggested waypoints and explanations for each step of the journey.

---

## Features

- **Login Screen:** Users enter their name to personalize the experience.
- **Preferences Screen:**  
  - Select city (Washington or New York)  
  - Choose start (`From`) and destination (`To`) locations  
  - Select route type: Fastest or Scenic  
  - Choose transport mode: Car, Bike, or Walk
- **Route Generation:** Generates a suggested route with waypoints based on a mock database.
- **Waypoint Details:** Click a waypoint to see detailed explanations about why that route was chosen.
- **Copy Route:** Copy the entire route with explanations to clipboard.
- **Dark Mode:** Toggle between light and dark theme.

---

## Project Structure

`AutoRoute+/
│
├── index.html # Main HTML file with login, preferences, and output screens
├── style.css # CSS styling including dark mode
├── script.js # JavaScript logic for route generation and UI interactions
└── README.md # Project overview`


---

## Mock Database

The app uses a built-in mock database containing:

- **Cities:** Washington, New York
- **Neighborhoods & Locations:**  
  - Washington: Arlington, Georgetown  
  - New York: Manhattan, Brooklyn
- **Transport Modes:** Car, Bike, Walk
- **Route Types:** Fastest, Scenic
- **Waypoints:** Each route has pre-defined waypoints.
- **Explanations:** Each waypoint has a description explaining why it was included in the route.

---

## How to Run

1. Clone the repository:

```bash
git clone https://github.com/searifxr/AutoRoutePLUS.git
cd AutoRoutePLUS
Open index.html in a web browser.
Use the login screen, set preferences, generate routes, and view waypoint details.
