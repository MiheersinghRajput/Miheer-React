import React from 'react';
import Child from './Child';

const Parent = () => {

  const message = "Hello from Parent Component";

  return (
    <Child data={message} />
  );
};

export default Parent;