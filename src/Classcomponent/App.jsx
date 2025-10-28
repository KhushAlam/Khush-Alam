import React, { Component } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      language: "hi",
      Search: "All",
    };
    this.getlanguage = this.getlanguage.bind(this);
    // this.getSearch = this.getSearch.bind(this);
  }
  getlanguage(input) {
    this.setState({ language: input });
  }
  getSearch=(input)=> {
    this.setState({ Search: input });
  }
  render() {
    return (
      <BrowserRouter>
        <Navbar getlanguage={this.getlanguage} getSearch={this.getSearch} />
        <Routes>
          <Route
            path="/"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"All" }/>}
          />
          <Route
            path="/All"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"All"} />}
          />
          <Route
            path="/Politics"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"Politics"} />}
          />
          <Route
            path="/Crime"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"Crime"} />}
          />
          <Route
            path="/Science"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"Science"} />}
          />
          <Route
            path="/Technology"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"Technology"} />}
          />
          <Route
            path="/Sports"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"Sports" }/>}
          />
          <Route
            path="/Cricket"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"Cricket"} />}
          />
          <Route
            path="/Entertainment"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"Entertainment"} />}
          />
          <Route
            path="/Economics"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"Economics"} />}
          />
          <Route
            path="/World"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"World"} />}
          />
          <Route
            path="/India"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"India"} />}
          />
          <Route
            path="/Jokes"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"Jokes"} />}
          />
          <Route
            path="/Mahakumbh"
            element={<Home language={this.state.language} q={this.state.Search?this.state.Search:"Mahakumbh" }/>}
          />
        </Routes>
        <Footer />
      </BrowserRouter>
    );
  }
}
