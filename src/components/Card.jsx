import React from "react";

function Card({ image, children }) {
  return (
    <div className="card" style={{ width: "18rem", margin: "10px" }}>
      <img src={image} className="card-img-top" alt="Card image cap" />
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}

export default Card;