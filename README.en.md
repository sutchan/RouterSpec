<div align="center">
<img width="1200" height="475" alt="RouterSpec Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# RouterSpec - Router Hardware Parameter Query and Comparison Website

A router hardware parameter query and comparison website that provides detailed router hardware specification information, supports horizontal comparison of multiple routers, and features quick preview, filtering, sorting, and pagination.

[中文版本](./README.md)

## Features

- 📋 **Router List**: Display various routers, support filtering by brand, WiFi standard, etc.
- 🔍 **Detailed Parameters**: Display detailed information such as CPU, memory, flash storage, wireless chip, port configuration, etc.
- ⚖️ **Comparison Feature**: Support users to select up to 4 routers for parameter comparison
- ⭐ **User Reviews**: Support users to rate routers and write reviews
- 👁️ **Quick Preview**: Provide modal box to quickly view router core parameters on the list page
- 🔎 **Search Function**: Filter dropdown supports search functionality
- 📱 **Responsive Design**: Adapt to desktop and mobile devices

## Running the Project

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Run development server:
   `npm run dev`
3. Build production version:
   `npm run build`

## Tech Stack

- **Framework**: Next.js 15.4.9 (App Router)
- **Styling**: Tailwind CSS 4.1.11
- **Icons**: Lucide React 0.553.0
- **Data**: Local JSON data simulation
- **Storage**: LocalStorage (for saving user reviews and comparison list)
- **Animation**: Motion 12.23.24

## Project Structure

- `app/`: Page routing
- `components/`: UI components
- `lib/`: Utility functions and data sources
- `context/`: Global state management
- `hooks/`: Custom Hooks
- `openspec/`: Project documentation
