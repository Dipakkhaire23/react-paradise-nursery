import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/CartSlice";

function ProductList() {
  const dispatch = useDispatch();
  const [addedItems, setAddedItems] = useState({});

  const plantsArray = [
    {
      category: "Indoor Plants",
      plants: [
        { id: 1, name: "Aloe Vera", price: 10, image: "https://via.placeholder.com/100" },
        { id: 2, name: "Snake Plant", price: 15, image: "https://via.placeholder.com/100" },
        { id: 3, name: "Peace Lily", price: 20, image: "https://via.placeholder.com/100" },
        { id: 4, name: "Spider Plant", price: 12, image: "https://via.placeholder.com/100" },
        { id: 5, name: "ZZ Plant", price: 18, image: "https://via.placeholder.com/100" },
        { id: 6, name: "Rubber Plant", price: 22, image: "https://via.placeholder.com/100" }
      ]
    },
    {
      category: "Outdoor Plants",
      plants: [
        { id: 7, name: "Rose", price: 20, image: "https://via.placeholder.com/100" },
        { id: 8, name: "Tulip", price: 18, image: "https://via.placeholder.com/100" },
        { id: 9, name: "Sunflower", price: 14, image: "https://via.placeholder.com/100" },
        { id: 10, name: "Lavender", price: 16, image: "https://via.placeholder.com/100" },
        { id: 11, name: "Hibiscus", price: 19, image: "https://via.placeholder.com/100" },
        { id: 12, name: "Marigold", price: 11, image: "https://via.placeholder.com/100" }
      ]
    },
    {
      category: "Medicinal Plants",
      plants: [
        { id: 13, name: "Neem", price: 25, image: "https://via.placeholder.com/100" },
        { id: 14, name: "Tulsi", price: 12, image: "https://via.placeholder.com/100" },
        { id: 15, name: "Mint", price: 8, image: "https://via.placeholder.com/100" },
        { id: 16, name: "Aloe", price: 10, image: "https://via.placeholder.com/100" },
        { id: 17, name: "Ashwagandha", price: 30, image: "https://via.placeholder.com/100" },
        { id: 18, name: "Basil", price: 9, image: "https://via.placeholder.com/100" }
      ]
    }
  ];

  const handleAdd = (plant) => {
    dispatch(addItem(plant));
    setAddedItems({ ...addedItems, [plant.id]: true });
  };

  return (
    <div>
      <h2>Our Plants</h2>

      {plantsArray.map((category, index) => (
        <div key={index}>
          <h3>{category.category}</h3>

          {category.plants.map((plant) => (
            <div key={plant.id}>
              <img src={plant.image} alt={plant.name} />
              <h4>{plant.name}</h4>
              <p>${plant.price}</p>

              <button
                onClick={() => handleAdd(plant)}
                disabled={addedItems[plant.id]}
              >
                {addedItems[plant.id] ? "Added" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default ProductList;