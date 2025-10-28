import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbarf() {
  return (
    <>
       <nav className="navbar navbar-expand-lg background">
          <div className="container-fluid">
            <Link className="navbar-brand text-light" to="/">
              Newsapp
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
             <i className="bi bi-list text-light fs-2"></i>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link active text-light" aria-current="page" to="/All">
                    All
                  </Link>
                </li>
                <li className="nav-item"><Link className="nav-link text-light" to="/Politics">Politics</Link></li>
                <li className="nav-item"><Link className="nav-link text-light" to="/Crime">Crime</Link></li>
                <li className="nav-item"><Link className="nav-link text-light" to="/Science">Science</Link></li>
                <li className="nav-item"><Link className="nav-link text-light" to="/Technology">Technology</Link></li>
                <li className="nav-item"><Link className="nav-link text-light" to="/Sports">Sports</Link></li>
                <li className="nav-item"><Link className="nav-link text-light" to="/Cricket">Cricket</Link></li>
                <li className="nav-item dropdown">
                  <Link
                    className="nav-link dropdown-toggle text-light"
                    to="/"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Others
                  </Link>
                  <ul className="dropdown-menu">  
                    <li><Link className="dropdown-item" to="/Entertainment">Entertainment</Link> </li> 
                    <li><Link className="dropdown-item" to="/Economics">Economics</Link> </li> 
                    <li><Link className="dropdown-item" to="/World">World</Link> </li> 
                    <li><Link className="dropdown-item" to="/India">India</Link> </li> 
                    <li><Link className="dropdown-item" to="/Jokes">Jokes</Link> </li> 
                    <li><Link className="dropdown-item" to="/Mahakumbh">Mahakumbh</Link> </li> 
                  </ul>
                </li>
                <li className="nav-item dropdown">
                  <Link
                    className="nav-link dropdown-toggle text-light"
                    to="/"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Language
                  </Link>
                  <ul className="dropdown-menu">  
                    <li><button className="dropdown-item" onClick={()=>this.props.getlanguage("hi")} >Hindi</button> </li> 
                    <li><button className="dropdown-item" onClick={()=>this.props.getlanguage("en")} >English</button> </li> 
                  </ul>
                  </li>
              </ul>
              <form className="d-flex" role="search">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                />
                <button className="btn btn-outline-light" type="button" onClick={(e)=>{this.props.getSearch(e.target.value)}}>
                  Search
                </button>
              </form>
            </div>
          </div>
        </nav>
    </>
  )
}
