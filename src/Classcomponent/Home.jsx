import React, { Component } from "react";
import News from "./News";
import InfiniteScroll from "react-infinite-scroll-component";

export default class Home extends Component {
  constructor() {
    super();
    this.state = {
      Artical: [],
      Totalresult: 0,
      page: 1,
    };
  }
  async getapi() {
    let responce = await fetch(
      `https://newsapi.org/v2/everything?q=${this.props.q}&page=1&pageSize=24&language=${this.props.language}&apiKey=31193a76b1f04704b56d16b7d4f9861b`
    );
    responce = await responce.json();
    if (responce.status === "ok") {
      this.setState({
        Artical: responce.articles,
        Totalresult: responce.totalResults,
      });
    }
  }
  fetchData = async () => {
    this.setState({ page: this.state.page + 1 });
    // this.setState({ loading: true, error: null });
    let responce = await fetch(
      `https://newsapi.org/v2/everything?q=${this.props.q}&${this.state.page}&pageSize=24&language=${this.props.language}&apiKey=31193a76b1f04704b56d16b7d4f9861b`
    );
    responce = await responce.json();
    if (responce.status === "ok") {
      this.setState({
        Artical: this.state.Artical.concat(responce.articles),
      });
    }
  };
  componentDidMount() {
    this.getapi();
  }
  componentDidUpdate(prevProps) {
    // Re-fetch news when query (q) changes
    if (prevProps.q !== this.props.q) {
      this.getapi();
    }
  }
  render() {
    return (
      <>
        <div className="container-fluid">
          <h5 className="background text-light text-center mt-1 p-1 text-capitalize">
            {this.props.q} Articales
          </h5>
          <InfiniteScroll className="overflow"
            dataLength={this.state.Artical.length} //This is important field to render the next data
            next={this.fetchData}
            hasMore={this.state.Artical.length < this.state.Totalresult}
            loader={
              <div className="my-5 text-center">
            <div className="spinner-border " role="status">
              <span className="visually-hidden ">Loading...</span>
            </div>
            </div>}
          >
            <div className="row overflow">
              {this.state.Artical.map((item, index) => (
                <News
                  key={index}
                  title={item.title}
                  description={item.description}
                  url={item.url}
                  img={item.urlToImage}
                  date={item.publishedAt}
                  source={item.source?.name}
                />
              ))}
            </div>
          </InfiniteScroll>
        </div>
      </>
    );
  }
}
