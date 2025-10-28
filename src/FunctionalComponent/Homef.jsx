import React, { useState, useEffect } from "react";

export default function Homef(props) {
  let [Articles, Setarticals] = useState([]);
  let [TotalResults, Settotalresult] = useState(0);
  let [query, setQuery] = useState("");
  // fetch news data from api
  async function getapidata() {
    let responce = await fetch(
      `https://newsapi.org/v2/everything?q=${props.q}&language=hi&apiKey=31193a76b1f04704b56d16b7d4f9861b`
    );
    let data = await responce.json();
    Setarticals(data.articles);
    Settotalresult(data.totalResults);
  }
  // call this function when component mounts
  useEffect(() => {
    getapidata();
    setQuery(props.q)
  }, [props.q]);
  return (
    <>
      <div className="container-fluid">
         <h5 className="background h5 text-light text-center p-1">{props.q}</h5> 
        <div className="row">
          {Articles.map((item,index) => {
            return (
              <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 border">
                <div className="card" key={index}>
                  <img
                    src={item.urlToImage}
                    className="card-img-top"
                    alt="..."
                  />
                  <div className="card-body">
                    <h5 className="card-title">{item.title}</h5>
                    <p className="card-text">{item.description}</p>
                    <a href={item.url} className="btn btn-primary">
                      Read More
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
