// App.tsx — Main component for the CircleCI Demo App
// This file defines the entire application UI.

import { useState } from "react";
import "./index.css";

function App() {
  // Track whether the button has been clicked
  const [clicked, setClicked] = useState(false);

  // Called when the "Click me" button is pressed
  function handleClick() {
    setClicked(true);
  }

  return (
    <div className="container">
      {/* Page title */}
      <h1>CircleCI Demo App</h1>

      {/* Button that triggers the greeting */}
      <button onClick={handleClick}>Click me</button>

      {/* Greeting text — only shown after the button is clicked */}
      {clicked && (
        <p className="greeting" data-testid="greeting">
          Hello from CircleCI!
        </p>
      )}
    </div>
  );
}

export default App;
