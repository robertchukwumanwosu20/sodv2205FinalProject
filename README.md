# BiteFinder

Robert Chukwuma-Nwosu

## Project overview

BiteFinder is a planned React Native app for finding restaurants by city and food type. Users will browse matching restaurants and open a result to view its available details.

## Screens

1. Home and Search: enter a city and food type.
2. Restaurant Results: browse a list of matching restaurants.
3. Restaurant Details: view photos, ratings, address, phone number and a link to Yelp when available.

## API and implementation

The app will use the Yelp Places API Business Search and Business Details endpoints. I will test the requests in Postman before connecting them to the screens.

The planned tools are Expo SDK 58, JavaScript, Axios with async/await, React Navigation, React Hooks, FlatList, Flexbox and Expo vector icons. Reusable components will handle the search form, restaurant cards, photos and request messages. A small Express server will keep the private Yelp API key outside the mobile app and GitHub.

Restaurant data will come from live requests. The app will not use a local restaurant dataset or database.

## Phase 1 files

- [Project proposal](BiteFinder_Proposal.pdf)
- [Three screen wireframes](BiteFinder_Wireframes.pdf)

Phase 1 contains the project plan and wireframes. There is no app to install yet. Setup instructions will be added during implementation.

## Responsibilities and testing

I am working alone and will handle planning, development, testing and documentation. Testing will cover API requests in Postman, blank inputs, result selection, back navigation, missing data, request failures and different screen sizes.

## Repository

https://github.com/robertchukwumanwosu20/sodv2205FinalProject
