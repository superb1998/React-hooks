# Movie App - React Hooks Project

A responsive movie collection app built with React and React Hooks that allows users to manage their favorite movies and TV shows.

## Features

- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🎬 **Movie Management**: Add new movies with title, description, poster, and rating
- 🔍 **Filtering**: Filter movies by title and minimum rating
- ⭐ **Rating System**: Visual star ratings and numeric scores
- 🎨 **Modern UI**: Clean, modern interface with smooth animations

## Components

### MovieCard
- Displays individual movie information
- Shows poster image, title, description, and rating
- Visual star rating system
- Hover effects and responsive design

### MovieList
- Renders a grid of MovieCard components
- Responsive grid layout
- Shows movie count
- Empty state when no movies match filters

### Filter
- Search by movie title (case-insensitive)
- Filter by minimum rating
- Clear filters functionality
- Real-time filtering

### AddMovieForm
- Collapsible form to add new movies
- Form validation
- Required fields: title, description, rating
- Optional poster URL with fallback image

## Movie Attributes

Each movie has the following properties:
- **title**: The movie title
- **description**: Brief plot summary
- **posterURL**: Image URL for the movie poster
- **rating**: Numeric rating (0-10 scale)

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the project files
2. Navigate to the project directory:
   ```bash
   cd React-Hooks
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open your browser and navigate to `http://localhost:3000`

## React Hooks Used

- **useState**: For managing component state (movies list, filters, form data)
- **useEffect**: Implicit usage through event handlers and form management

## Project Structure

```
src/
├── components/
│   ├── MovieCard.js
│   ├── MovieCard.css
│   ├── MovieList.js
│   ├── MovieList.css
│   ├── Filter.js
│   ├── Filter.css
│   ├── AddMovieForm.js
│   └── AddMovieForm.css
├── App.js
├── App.css
├── index.js
└── index.css
```

## Usage

1. **View Movies**: Browse the collection of movies in a responsive grid
2. **Filter Movies**: Use the search box to filter by title or select a minimum rating
3. **Add New Movie**: Click "Add New Movie" and fill out the form
4. **Clear Filters**: Click "Clear Filters" to reset all filter criteria

## Sample Data

The app comes with three sample movies:
- The Shawshank Redemption (9.3/10)
- The Godfather (9.2/10)
- The Dark Knight (9.0/10)

## Responsive Design

The app is fully responsive and adapts to different screen sizes:
- **Desktop**: Multi-column grid layout with sidebar
- **Tablet**: Adjusted grid columns and spacing
- **Mobile**: Single column layout with stacked components

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

## License

This project is open source and available under the MIT License.
