import React, { Component } from "react";
import { Link } from "react-router-dom";

export default class Navbar extends Component {
  constructor() {
    super();
    this.state = {
      Search: "",
    };
  }
  sendSearchdata(e) {
    e.preventDefault();
    this.props.getSearch(this.state.Search);
  }
  render() {
    return (
      <>
        <nav className="navbar navbar-expand-lg background">
          <div className="container-fluid">
            <Link
              className="navbar-brand text-light"
              to="/"
              onClick={() => this.props.getSearch("")}
            >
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
                  <Link
                    className="nav-link active text-light"
                    aria-current="page"
                    to="/All"
                    onClick={() => this.props.getSearch("")}
                  >
                    All
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="nav-link text-light"
                    to="/Politics"
                    onClick={() => this.props.getSearch("")}
                  >
                    Politics
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/Crime"onClick={() => this.props.getSearch("")}>
                    Crime
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/Science" onClick={() => this.props.getSearch("")}>
                    Science
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/Technology" onClick={() => this.props.getSearch("")}>
                    Technology
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/Sports" onClick={() => this.props.getSearch("")}>
                    Sports
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-light" to="/Cricket" onClick={() => this.props.getSearch("")}>
                    Cricket
                  </Link>
                </li>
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
                    <li>
                      <Link className="dropdown-item" to="/Entertainment" onClick={() => this.props.getSearch("")}>
                        Entertainment
                      </Link>{" "}
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/Economics" onClick={() => this.props.getSearch("")}>
                        Economics
                      </Link>{" "}
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/World" onClick={() => this.props.getSearch("")}>
                        World
                      </Link>{" "}
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/India" onClick={() => this.props.getSearch("")}>
                        India
                      </Link>{" "}
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/Jokes" onClick={() => this.props.getSearch("")}>
                        Jokes
                      </Link>{" "}
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/Mahakumbh" onClick={() => this.props.getSearch("")}>
                        Mahakumbh
                      </Link>{" "}
                    </li>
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
                    <li>
                      <button
                        className="dropdown-item"
                        onClick={() => this.props.getlanguage("hi")}
                      >
                        Hindi
                      </button>{" "}
                    </li>
                    <li>
                      <button
                        className="dropdown-item"
                        onClick={() => this.props.getlanguage("en")}
                      >
                        English
                      </button>{" "}
                    </li>
                  </ul>
                </li>
              </ul>
              <form
                className="d-flex"
                role="search"
                onSubmit={(e) => this.sendSearchdata(e)}
              >
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                  name="Search"
                  onChange={(e) => {
                    this.setState({ Search: e.target.value });
                  }}
                />
                <button className="btn btn-outline-light" type="submit">
                  Search
                </button>
              </form>
            </div>
          </div>
        </nav>
      </>
    );
  }
}
