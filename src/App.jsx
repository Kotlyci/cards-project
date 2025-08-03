import React from "react";
import Card from "./components/Card";

function App() {
  return (
    <div className="container" style={{ display: "flex", flexWrap: "wrap" }}>
      <Card image="https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/1.jpg">
        <h5 className="card-title">Card Title 1</h5>
        <p className="card-text">
          Some quick example text to build on the card title and make up the bulk of the card's content.
        </p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </Card>
      <Card image="https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/2.jpg">
        <h5 className="card-title">Card Title 2</h5>
        <p className="card-text">
          Some quick example text to build on the card title and make up the bulk of the card's content.
        </p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </Card>
    </div>
  );
}

export default App;