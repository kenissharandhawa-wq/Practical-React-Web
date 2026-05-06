import React from 'react';
import Child from './Child';
function Parent() {
  const name = "Jane";
  const age = 19;

  return (
    <div style={{ border: '2px solid black', padding: '10px' }}>
      <h2>Parent Component</h2>
      <Child name={name} age={age} />
    </div>
  );
}
export default  Parent
