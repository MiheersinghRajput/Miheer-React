import React from 'react';
import SubChild from './SubChild';

const Child = ({ data }) => {

  return (
    <SubChild info={data} />
  );
};

export default Child;