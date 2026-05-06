import React from 'react';
function Child({ name = "Unknown", age = "N/A" }) {
  return (
    <div>
      <h3>Child Component</h3>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}

export default Child