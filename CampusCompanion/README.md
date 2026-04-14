# Campus Companion App

## App Overview

This is a mobile app for new students to find important campus information easily. The app has 4 screens - Home, Contacts, Schedule, and Notice Board. Users can see important contacts, weekly class schedule, and latest announcements.

## How to Install and Run

### What you need
- Node.js installed on computer
- Expo Go app on your phone

### Steps to run

1. Download the project files

2. Open terminal in project folder and run:
```bash
npm install
```

3. Install navigation packages:
```bash
npx expo install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context
npx expo install react-native-gesture-handler
```
4. Start the app:
```bash
npx expo start
```
5. Scan QR code with Expo Go app on your phone

6. How to use the app:
- Bottom tabs let you switch between Home, Contacts, Schedule, and Notice Board
- On Contacts screen, tap any contact to see full details and call/email options
- On Schedule screen, tap different days to see classes for that day
- On Notice Board, tap any notice to read full content

7. Features:
- Home screen shows quick stats and navigation cards
- Contacts list shows 5 important people with phone and email
- Schedule shows weekly classes organized by day
- Notice board shows announcements with priority colors

8. Changing Data:
- To change contact info, open src/data/mockData.ts file and edit the contacts array
- To change schedule, edit the schedule array in same file
- To add new notices, add new object to notices array

9. Project Structure
- src/screens/ - all the screens
- src/navigation/ - navigation setup
- src/data/ - fake data for contacts, schedule, notices
- src/style/ - colors and styles

10. Technologies used:
- React Native
- Expo
- TypeScript
- React Navigation

