import React, { useState } from "react";

function GroceryList() {
  const [items] = useState(["Milk", "Eggs", "Bread"]);

  return (
    <div>
      {items.length === 0 ? (
        <h3>No items to buy!</h3>
      ) : (
        <h3>Here's your shopping list:</h3>
      )}

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default GroceryList;