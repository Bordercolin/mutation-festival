# MutationFest Website

Welcome to the **MutationFest Website** project! This repository contains the code and assets for the official website of MutationFest, an event-focused platform that allows users to explore programs, news, and other event-related details interactively.

---

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Wireframes and Design](#wireframes-and-design)
- [Setup and Installation](#setup-and-installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

The **MutationFest Website** is designed to provide users with an intuitive and visually appealing experience for exploring event programs, news, and details. It incorporates responsive design and dynamic data fetching to ensure a seamless experience across devices.

This project is built with a focus on flexibility, scalability, and ease of use.

---

## Features

- **Dynamic Program Listings**: Displays program details dynamically fetched from the backend.
- **News Section**: Keeps users updated with the latest news related to MutationFest.
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices.
- **Filters and Navigation**: Allows users to filter programs by categories, locations, and access types.
- **Program Details**: Provides detailed views of individual programs with metadata and images.
- **Interactive Wireframe Reference**: The design and wireframes for the website are available on Figma.

---

## Technologies Used

- **Frontend**:
  - React
  - Next.js
  - TypeScript
  - CSS Modules
  - Tailwind CSS (for styling in some sections)

- **Backend**:
  - Strapi (Headless CMS)

- **Database**:
  - PostgreSQL

- **API Communication**:
  - GraphQL (via `graphql-request`)

- **Other Tools**:
  - Figma (for wireframes and design)
  - Git (for version control)

---

## Wireframes and Design

The wireframes and design for the MutationFest website are hosted on Figma. You can view them here:

[MutationFest Wireframes and Design on Figma](https://www.figma.com/design/m1BJP8TeHP5yS8MUbvSYeI/%40work3Design?node-id=2-2&t=ryF0T86WgKDQy44a-1)

---

## Setup and Installation

### Prerequisites
Ensure you have the following installed:
- Node.js (v16 or later)
- npm or yarn
- PostgreSQL
- Strapi (backend already set up)

### Steps
1. Clone this repository:
   ```bash
   git clone https://github.com/pgm-2425-atwork-3/project-atwork-3-mutationfest.git
   cd mutationfest
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Create an `.env.local` file for environment variables:
   ```
   NEXT_PUBLIC_STRAPI_GRAPHQL_URL=http://localhost:1337/graphql
   NEXT_PUBLIC_API_URL=http://localhost:1337
   ```

4. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Access the website locally:
   - Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Usage

- **Programs**: Navigate to the Programs page to explore a list of events. Use filters to refine your search by location, category, or date.
- **News**: View the latest updates in the News section. Click on an article to read its details.
- **Dynamic Pages**: Click on any program or news card to view its details dynamically.

---

## Project Structure

```plaintext
src/
├── app/
│   ├── components/
│   │   ├── card/          # Cards for programs and news
│   │   ├── hero/          # Hero section
│   │   ├── navigation/    # Navigation components
│   ├── pages/          # Pages (Home, Programs, News)
│   ├── queries/        # GraphQL queries
│   ├── styles/         # Global styles
├── public/
│   ├── assets/         # Static assets (images, icons)
├── types/           # TypeScript types
```

---

## Contributing

Contributions are welcome! To contribute:
1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Commit your changes with clear messages.
4. Push the branch and create a pull request.

---

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

---

Thank you for contributing to the MutationFest Website!

