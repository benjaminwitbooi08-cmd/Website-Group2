import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [tab, setTab] = useState('home');
  const [sliderIndex, setSliderIndex] = useState(0);

  const galleryImages = [
    'https://images.unsplash.com/photo-1579952363873-27f3bade9f55',
    'https://images.unsplash.com/photo-1546519638-68e109498ffc',
    'https://images.unsplash.com/photo-1517649763962-0c623066013b',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211',
  ];

  // Auto slider every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % galleryImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [galleryImages.length]);

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="navbar">
        <h2 className="logo">🏆 Sports World</h2>
        <nav>
          <button onClick={() => setTab('home')}>Home</button>
          <button onClick={() => setTab('gallery')}>Gallery</button>
          <button onClick={() => setTab('videos')}>Videos</button>
          <button onClick={() => setTab('about')}>About</button>
        </nav>
      </header>

      <main className="main">

        {/* HERO */}
        {tab === 'home' && (
          <section className="hero">
            <video autoPlay muted loop className="hero-video">
              <source src="https://www.w3schools.com/howto/rain.mp4" type="video/mp4" />
            </video>
            <div className="hero-overlay">
              <h1>Welcome to Sports World</h1>
              <p>Inspiring athletes, fans, and champions worldwide</p>
            </div>

            <div className="card-grid glass-cards">
              <div className="card">⚽ Football Excellence</div>
              <div className="card">🏀 Basketball Energy</div>
              <div className="card">🏃 Athletic Power</div>
            </div>
          </section>
        )}

        {/* GALLERY WITH AUTO SLIDER */}
        {tab === 'gallery' && (
          <section className="page">
            <h1>Sports Gallery</h1>
            <div className="slider">
              {galleryImages.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className={i === sliderIndex ? 'active' : ''}
                  alt="Sports"
                />
              ))}
            </div>
          </section>
        )}

        {/* VIDEOS */}
        {tab === 'videos' && (
          <section className="page">
            <h1>Sports Videos</h1>
            <div className="video-grid glass-cards">
              <iframe
                src="https://www.youtube.com/embed/sTJ7AzBIJoI"
                allowFullScreen
                title="Football"
              ></iframe>
              <iframe
                src="https://www.youtube.com/embed/Nn6UGINv9SA"
                allowFullScreen
                title="Basketball"
              ></iframe>
            </div>
          </section>
        )}

        {/* ABOUT */}
        {tab === 'about' && (
          <section className="page">
            <h1>About Sports World</h1>
            <p className="desc">
              Sports World is a modern platform for athletes and fans. We
              showcase stunning visuals, motivational videos, and cutting-edge
              sports content to inspire excellence.
            </p>
          </section>
        )}

      </main>
    </div>
  );
}
