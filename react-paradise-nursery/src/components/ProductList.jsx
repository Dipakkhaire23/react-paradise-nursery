import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/CartSlice";

const plantsArray = [
  {
    category: "Indoor Plants",
    plants: [
      { id: 1, name: "Aloe Vera", price: 10, image: "https://via.placeholder.com/100" },
      { id: 2, name: "Snake Plant", price: 15, image: "https://via.placeholder.com/100" }
    ]
  },
  {
    category: "Outdoor Plants",
    plants: [
      { id: 3, name: "Rose", price: 20, image: "https://via.placeholder.com/100" },
      { id: 4, name: "Tulip", price: 18, image: "https://via.placeholder.com/100" }
    ]
  },
  {
    category: "Medicinal Plants",
    plants: [
      { id: 5, name: "Neem", price: 25, image: "https://via.placeholder.com/100" },
      { id: 6, name: "Tulsi", price: 12, image: "https://via.placeholder.com/100" }
    ]
  }
];

function ProductList() {
  const dispatch = useDispatch();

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
              <button onClick={() => dispatch(addItem(plant))}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default ProductList;