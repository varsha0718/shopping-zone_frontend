import React from 'react'

function Meth() {
  const arr = [1, 2, 3, 4, 5];
  arr.pop();
  console.log('After pop:', arr); 

  arr.push(10);
  console.log('After push:', arr); 
  arr.shift();
  console.log('After shift:', arr);
  arr.unshift(100);
  console.log('After unshift:', arr); 

  const cars = ["bmw", "honda", "hero", "yamaha"];
  console.log('Cars length:', cars.length);

 
  cars.splice(0, 2, "mt", 3, 1);
  console.log('After splice:', cars); 
  const slicedCars = cars.slice(3, 1); 
  console.log('After slice (original cars array):', cars); 
  console.log('Sliced cars (new array):', slicedCars); 

  const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const sum = array.reduce((acc, curr) => {
    return acc + curr;
  }, 0); 
  console.log('Sum using reduce:', sum); 
}

export default Meth;
