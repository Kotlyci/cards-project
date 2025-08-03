import React from "react";
import Card from "./Card";

function Cards() {
  const cardsData = [
    {
      image: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/1.jpg",
      title: "Card 1",
      description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
      buttonText: "Go somewhere"
    },
    {
      image: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/2.jpg",
      title: "Card 2",
      description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
      buttonText: "Go somewhere"
    },
    {
      image: "https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/events-state/layouts/img/3.jpg",
      title: "Card 3",
      description: "Some quick example text to build on the card title and make up the bulk of the card's content.",
      buttonText: "Go somewhere"
    }
  ];

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center"
    }}>
      {cardsData.map((card, index) => (
        <Card key={index} {...card} />
      ))}
    </div>
  );
}

export default Cards;