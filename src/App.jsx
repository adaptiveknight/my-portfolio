import portfolioContent from './content/portfolio.json'
import './index.css'

function App() {
  const { mediaItems, siteMeta } = portfolioContent

  return (
    <div className="site-shell">
      <header className="site-header">
        <h1>{siteMeta.name}</h1>
        <p>{siteMeta.tagline}</p>
      </header>

      <main className="gallery-grid">
        {mediaItems.map((item) => (
          <article key={item.id} className="media-card">
            {item.type === 'video' ? (
              <video
                className="media"
                controls
                preload="metadata"
                poster={item.poster}
              >
                <source src={item.src} type={item.mimeType ?? 'video/mp4'} />
                Your browser does not support this video.
              </video>
            ) : (
              <img className="media" src={item.src} alt={item.title} />
            )}
            <div className="media-meta">
              <h2>{item.title}</h2>
              {item.description ? <p>{item.description}</p> : null}
            </div>
          </article>
        ))}
      </main>

      <footer className="site-footer">
        <p>{siteMeta.footerText}</p>
      </footer>
    </div>
  )
}

export default App
