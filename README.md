# Inventory Management App

A React Native mobile application for managing inventory items with features to view all items, track low stock items, and create/edit/delete inventory entries.

## Features

- **Dashboard View**: Navigate between different sections of the app
- **All Items**: View all inventory items with their current stock quantities
- **Low Stock Alert**: Filter and view items with stock below 15 units (highlighted in red)
- **Create/Edit Items**: Add new inventory items or edit existing ones
- **Delete Items**: Remove items from inventory
- **Visual Indicators**: Low stock items are automatically highlighted in red

## Prerequisites

Before you begin, ensure you have met the following requirements:

- **Node.js**: Version 20 or higher
- **React Native**: Development environment set up
- **Android Studio**: For Android development (if building for Android)
- **Xcode**: For iOS development (if building for iOS, macOS only)
- **CocoaPods**: For iOS dependencies (install via `bundle install`)

For detailed setup instructions, visit the [React Native Environment Setup Guide](https://reactnative.dev/docs/set-up-your-environment).

## Installation

1. Clone the repository:
```sh
git clone <repository-url>
cd yt
```

2. Install dependencies:
```sh
npm install
```

3. For iOS, install CocoaPods dependencies:
```sh
cd ios
bundle install
bundle exec pod install
cd ..
```

## Running the App

### Start Metro Bundler

First, start the Metro bundler (JavaScript build tool):

```sh
npm start
```

### Run on Android

In a new terminal window:

```sh
npm run android
```

Or use the custom script:
```sh
./scripts/run-android.sh
```

### Run on iOS

In a new terminal window:

```sh
npm run ios
```

**Note**: iOS development requires macOS and Xcode.

## Project Structure

```
yt/
├── src/
│   ├── Home.jsx          # Main dashboard component with navigation
│   ├── Allitems.jsx      # Component to display list of items
│   ├── Create.jsx        # Component for creating/editing items
│   ├── LowStock.jsx      # Component for low stock items view
│   ├── Post.jsx          # Additional component
│   └── Story.jsx         # Additional component
├── App.jsx               # Root component with state management
├── android/              # Android native code
├── ios/                  # iOS native code
└── package.json          # Project dependencies
```

## Technologies Used

- **React Native**: 0.82.1
- **React**: 19.1.1
- **JavaScript/JSX**: For component development
- **React Native Safe Area Context**: For safe area handling

## Usage

1. **View All Items**: Tap on "ALL ITEMS" to see all inventory items
2. **Check Low Stock**: Tap on "Low Stock" to view items with stock below 15 units
3. **Add New Item**: 
   - Tap on "Create"
   - Enter item name and stock quantity
   - Tap "Add item" button
4. **Edit Item**: 
   - Go to Create page
   - Tap "Edit" next to an item
   - Modify the details and tap "Edit Item"
5. **Delete Item**: Tap "Delete" next to any item in the Create page

## Development

### Running Tests

```sh
npm test
```

### Linting

```sh
npm run lint
```

## Troubleshooting

- **Metro bundler issues**: Try clearing cache with `npm start -- --reset-cache`
- **Android build issues**: Clean the build folder: `cd android && ./gradlew clean`
- **iOS build issues**: Clean derived data and rebuild in Xcode
- **Pod installation issues**: Run `cd ios && bundle exec pod install` again

For more troubleshooting help, visit the [React Native Troubleshooting Guide](https://reactnative.dev/docs/troubleshooting).

## Learn More

- [React Native Documentation](https://reactnative.dev)
- [React Native Getting Started](https://reactnative.dev/docs/getting-started)
- [React Native Blog](https://reactnative.dev/blog)

## License

This project is private.
