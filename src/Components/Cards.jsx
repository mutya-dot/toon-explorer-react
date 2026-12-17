import React from "react";
import { toTitleCase } from "../Utils/FormatText";
import "./Cards.css";

const Cards = ({ items = [], loading = false, error = null }) => {
  if (loading) {
    return <p>Loading Characters...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!Array.isArray(items) || items.length === 0) {
    return <p>No Characters Found.</p>;
  }

  return (
    <div className="cards-container">
      {items.map((item, index) => (
        <div className="card" key={item.id ?? index}>
          <img
            src={item.image || ""}
            alt={toTitleCase(item.name) || "Character"}
          />
          <h2>{toTitleCase(item.name)}</h2>
          <p>{toTitleCase(item.info)}</p>
        </div>
      ))}
    </div>
  );
};

export default Cards;