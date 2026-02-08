import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <header className="bg-primary">
            <nav className="container navbar navbar-expand-lg navbar-dark">
                <div className="container">
                    <Link className="navbar-brand text-light" to="/">Intern House</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav">
                            <li className="nav-item">
                                <Link className="nav-link" to="/">Job Postings</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/job-post">Post a Job</Link>
                            </li>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Navbar