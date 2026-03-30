import React from "react";
import GroceryList from "./GroceryList";
import ClickCounter from "./ClickCounter";
import Alert from "./Alert";
import ItemManager from "./ItemManager";

function App() {
  return (
    <div>
      <h1>React Assignments</h1>

      <GroceryList />

      <ClickCounter />

      <Alert variant="success">Operation Successful!</Alert>
      <Alert variant="error">Something went wrong!</Alert>

      <ItemManager />
    </div>
  );
}

export default App;