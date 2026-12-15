# BiteFinder
Robert Chukwuma-Nwosu

React Native app for finding restaurants by city and food type using the Yelp Places API. Includes Search, Results and Details screens. No database is used.

## Setup
Requires Node.js, Expo Go or a compatible simulator, and a Yelp API key.

1. In `server`, run `npm install`, copy `.env.example` to `.env`, and set `YELP_API_KEY`. Run `npm start`.
2. In the project root, run `npm install` and `npx expo install --fix`.
3. Copy `.env.example` to `.env` and replace `YOUR_COMPUTER_IP` with your computer's LAN IP. Keep the phone and computer on the same network.
4. Run `npx expo start` and open the app on a compatible device or simulator.

## Phase 1
- [Proposal](BiteFinder_Proposal.pdf)
- [Wireframes](BiteFinder_Wireframes.pdf)

## API
- `GET /api/restaurants?city=Calgary&food=pizza`
- `GET /api/restaurants/:id`

The Yelp key stays on the Express server. Do not commit `.env` files.
