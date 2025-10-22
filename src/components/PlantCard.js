import React, { useState } from "react";

function PlantCard({ plant, updatePlant, deletePlant }) {
  const [isInStock, setIsInStock] = useState(plant.isInStock ?? true);
  const [price, setPrice] = useState(parseFloat(plant.price));

  const handleStockToggle = () => {
    const newStockStatus = !isInStock;
    setIsInStock(newStockStatus);
    updatePlant(plant.id, { isInStock: newStockStatus });
  };

  const handlePriceChange = (e) => {
    const newPrice = parseFloat(e.target.value);
    setPrice(newPrice);
  };

  const handlePriceUpdate = () => {
    updatePlant(plant.id, { price });
  };

  const handleDelete = () => {
    deletePlant(plant.id);
  };

  return (
    <li className="card" data-testid="plant-item">
      <img src={plant.image} alt={plant.name} />
      <h4>{plant.name}</h4>
      <p>Price: {price}</p>
      <input
        type="number"
        step="0.01"
        value={price}
        onChange={handlePriceChange}
        onBlur={handlePriceUpdate}
      />
      <button onClick={handleStockToggle} className={isInStock ? "primary" : ""}>
        {isInStock ? "In Stock" : "Out of Stock"}
      </button>
      <button onClick={handleDelete}>Delete</button>
    </li>
  );
}

export default PlantCard;
