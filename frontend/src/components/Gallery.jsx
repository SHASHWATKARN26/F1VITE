import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

function Gallery() {
    useEffect(() => {
        // Marquee animations are handled by CSS
    }, []);

    return (
        <>

            <nav className="navbar">
                <div className="logo">F1<span className="red">APEX</span></div>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/races">Races</Link></li>
                    <li><Link to="/drivers">Drivers</Link></li>
                    <li><Link to="/teams">Teams</Link></li>
                    <li><Link to="/analyzer">Analyzer</Link></li>
                    <li><Link to="/predictor">Predictor</Link></li>
                    <li><Link to="/history">History</Link></li>
                    <li><Link to="/gallery" className="active">Gallery</Link></li>
                </ul>
            </nav>

            <header className="gallery-header">
                <h1>VISUAL <span className="red">VELOCITY</span></h1>
                <p>Moments of Unstoppable </p>
            </header>

            <div className="marquee-container">
                <div className="marquee-row marquee-left">
                    <div className="marquee-content">
                        <img src="https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1551288049-bbbda5366991?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1589100984317-7447e324896d?q=80" alt="F1" />
                    </div>
                    <div className="marquee-content" aria-hidden="true">
                        <img src="https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1551288049-bbbda5366991?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1589100984317-7447e324896d?q=80" alt="F1" />
                    </div>
                </div>

                <div className="marquee-row marquee-right">
                    <div className="marquee-content">
                        <img src="https://images.unsplash.com/photo-1530906358829-e84b176927dd?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1600706432502-77a0e2e327fc?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1562132470-388909f2d119?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?q=80" alt="F1" />
                    </div>
                    <div className="marquee-content" aria-hidden="true">
                        <img src="https://images.unsplash.com/photo-1530906358829-e84b176927dd?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1600706432502-77a0e2e327fc?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1562132470-388909f2d119?q=80" alt="F1" />
                        <img src="https://images.unsplash.com/photo-1532581291347-9c39cf10a73c?q=80" alt="F1" />
                    </div>
                </div>
            </div>

        </>
    )
}

export default Gallery