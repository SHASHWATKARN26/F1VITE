import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function History() {
  useEffect(() => {
    // Timeline animations handled by CSS
  }, []);

  return (
    <>
    <header className="hero history-hero">
        <div className="hero-overlay"></div>
        <div className="hero-text">
            <h1 className="fade-in">THE <span className="red">EVOLUTION</span></h1>
            <p className="fade-in">FROM GLORIOUS PAST TO DIGITAL FUTURE</p>
        </div>
    </header>

    <main className="timeline-container">
        <div className="timeline-line"></div>

        <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">1950</div>
            <div className="timeline-content">
                <span className="tag">The Inaugural Season</span>
                <h2>The Birth of F1</h2>
                <p>The first official World Championship race took place at Silverstone. Giuseppe Farina won in an Alfa
                    Romeo, beginning the era of front-engined giants.</p>
                <img src="https://images.unsplash.com/photo-1589100984317-7447e324896d?q=80" alt="1950s F1" />
            </div>
        </div>

        <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">1962</div>
            <div className="timeline-content">
                <span className="tag">Innovation</span>
                <h2>The Monocoque Revolution</h2>
                <p>Colin Chapman introduced the Lotus 25—the first car with a monocoque chassis. It was lighter,
                    stiffer, and faster, changing car design forever.</p>
                <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80" alt="Lotus Engineering" />
            </div>
        </div>

        <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">1976</div>
            <div className="timeline-content">
                <span className="tag">Legendary Duel</span>
                <h2>Hunt vs. Lauda</h2>
                <p>The most dramatic season in history. Niki Lauda returned from a near-fatal crash to fight James Hunt
                    in a rain-soaked Japanese finale.</p>
                <img src="https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?q=80" alt="70s Racing Aesthetic" />
            </div>
        </div>

        <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">1988</div>
            <div className="timeline-content">
                <span className="tag">The MP4/4 Era</span>
                <h2>Senna & Prost Dominance</h2>
                <p>McLaren won 15 out of 16 races. Ayrton Senna claimed his first title, cementing his status as a "Rain
                    Master" and global icon.</p>
                <img src="https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?q=80" alt="Senna McLaren Era" />
            </div>
        </div>

        <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2004</div>
            <div className="timeline-content">
                <span className="tag">The Schumacher Era</span>
                <h2>Michael's 7th Heaven</h2>
                <p>Michael Schumacher secured his record-breaking 7th World Title with Ferrari. The V10 era reached its
                    technical and acoustic peak.</p>
                <img src="https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80" alt="Ferrari Pit Stop" />
            </div>
        </div>

        <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2014</div>
            <div className="timeline-content">
                <span className="tag">Efficiency</span>
                <h2>The Turbo-Hybrid Era</h2>
                <p>F1 moved to 1.6L V6 Hybrid units. Mercedes began an unprecedented 8-year streak of Constructors'
                    Titles, led by Lewis Hamilton.</p>
                <img src="https://images.unsplash.com/photo-1562132470-388909f2d119?q=80"
                    alt="Modern F1 Steering Wheel" />
            </div>
        </div>

        <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2021</div>
            <div className="timeline-content">
                <span className="tag">Controversy</span>
                <h2>Abu Dhabi Showdown</h2>
                <p>Max Verstappen and Lewis Hamilton entered the final race equal on points. A last-lap overtake secured
                    Verstappen's first title in dramatic fashion.</p>
                <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80" alt="Night Race Lights" />
            </div>
        </div>

        <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">2026</div>
            <div className="timeline-content">
                <span className="tag">The Future</span>
                <h2>Sustainable Racing</h2>
                <p>A massive rule change: 100% sustainable fuels and a 50/50 power split between electric and combustion
                    engines. The next chapter begins.</p>
                <img src="https://images.unsplash.com/photo-1551288049-bbbda5366991?q=80" alt="F1 Telemetry" />
            </div>
        </div>
    </main>

    </>
  );
}