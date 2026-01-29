# 🎬 MovieFlix - React Movie Search App

A modern, responsive movie search application built with React and Vite, featuring a beautiful dark theme and glass morphism design.

## ✨ Features

- **🔍 Movie Search**: Search for movies, TV series, and episodes using the OMDB API
- **📅 Advanced Filters**: Filter by release year and content type
- **❤️ Favorites System**: Add/remove movies from your favorites with local storage
- **📱 Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **🎨 Modern UI**: Dark gradient theme with glass morphism effects
- **⚡ Fast Performance**: Built with Vite for optimal performance
- **🎭 Movie Details**: Detailed view with ratings, cast, plot, and more

## 🚀 Live Demo

[Add your deployed app link here]

## 📸 Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Movie Details
![Movie Details](screenshots/details.png)

### Favorites
![Favorites](screenshots/favorites.png)

## 🛠️ Technologies Used

- **React 18** - Frontend framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API requests
- **React Icons** - Icon library
- **React DatePicker** - Date selection component
- **OMDB API** - Movie database API

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/movieflix-app.git
   cd movieflix-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 API Configuration

This app uses the OMDB API. The API key is included for demo purposes, but for production use, you should:

1. Get your own API key from [OMDB API](http://www.omdbapi.com/apikey.aspx)
2. Replace the API key in the components
3. Consider using environment variables for security

## 📁 Project Structure

```
src/
├── Components/
│   ├── MovieCard.jsx      # Main search and movie grid
│   ├── MovieDetails.jsx   # Individual movie details
│   └── Favorites.jsx      # Favorites page
├── App.jsx               # Main app component
├── main.jsx             # Entry point
└── index.css           # Global styles
```

## 🎨 Design Features

- **Dark Gradient Background**: Slate to purple gradient theme
- **Glass Morphism**: Backdrop blur effects with transparency
- **Smooth Animations**: Hover effects and transitions
- **Responsive Grid**: Adaptive layout for all screen sizes
- **Modern Typography**: Gradient text and proper hierarchy

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OMDB API](http://www.omdbapi.com/) for movie data
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [React Icons](https://react-icons.github.io/react-icons/) for icons
- [Vite](https://vitejs.dev/) for the amazing build tool

## 📧 Contact

Your Name - your.email@example.com

Project Link: [https://github.com/yourusername/movieflix-app](https://github.com/yourusername/movieflix-app)