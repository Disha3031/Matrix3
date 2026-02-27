# **App Name**: VeriSight

## Core Features:

- Secure Image Upload: Allow users to securely upload image files via drag-and-drop or file selection, with immediate preview display.
- Dynamic Analysis Progress: Provide an animated visual indicator for 'Scanning...' and handle loading states while waiting for backend analysis.
- Core Forensic Insights: Display the computed 'Digital Trust Score' via an animated circular gauge with color coding, and a prominent verdict badge ('Likely Human' or 'Likely Manipulated').
- In-depth Visual & Data Analysis: Offer detailed examination with a side-by-side comparison of the original and ELA images including hover zoom, a comprehensive metadata table, and a horizontal AI probability bar.
- External Trace Intelligence: Present relevant external links from reverse image searches in a navigable card list, and display an embedded interactive Leaflet map for GPS coordinates if available.
- Robust Backend Interaction: Seamlessly interface with the `POST /api/analyze` endpoint, managing data submission, loading states, and comprehensive error feedback from the backend.
- Development Mocking Tool: Implement a user-toggleable mock mode to simulate backend responses with predefined test data for isolated frontend development and demonstration.

## Style Guidelines:

- Primary color: Vibrant 'neon cyan' (#00CCFF) to represent advanced technology and clarity against dark backgrounds.
- Background color: Deep, desaturated navy-charcoal (#182629) establishing a cybersecurity-themed, modern dark aesthetic.
- Accent color: Striking 'neon purple' (#E500FF) to highlight interactive elements, scores, and draw attention, offering dynamic contrast.
- Headline and body font: 'Space Grotesk' (sans-serif) for a modern, techy, and scientific aesthetic suitable for a digital forensic toolkit.
- Use sharp, geometric line icons that align with a high-tech, cybersecurity interface, rendered with the primary or accent color for visual pop.
- Implement 'glassmorphism cards' with subtle transparency and blur effects to compartmentalize content. Utilize a responsive, grid-based layout for dashboard elements, ensuring optimal viewing across devices.
- Incorporate smooth micro-interactions, subtle hover effects, and progressive load animations, including an animated 'Scanning...' state and a dynamic fill for the Digital Trust Score gauge, for an engaging user experience.