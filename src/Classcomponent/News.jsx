import React, { Component } from 'react'
import { Link } from "react-router-dom";

export default class News extends Component {
  render() {
    return (
      <>
        <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
          <div className="card cardheight">
            <img className="card-img-top imagesize" src={this.props.img} alt="Card image cap" />
            <div className="card-body">
              <h5 className="card-title discription">{this.props.title}</h5>
              <div className="div"><hr /></div>
              <div>
                <p className='Source'>{this.props.source}</p>
                <p>{new Date(this.props.date).toLocaleDateString()}</p>
              </div>
              <p className="card-text caption">{this.props.description}</p>
              <Link to={this.props.url} target="_blank" rel="noreferrer" className="btn btn-primary">Read Full Aritical</Link>
            </div>
          </div>
        </div>
      </>
    )
  }
}
