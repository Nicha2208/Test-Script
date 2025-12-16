//Mocha test example
const assert = require('assert');
console.log('Running Mocha test example');

describe('Math Tests', function() {
  it('should add two numbers correctly', function() {
    const result = 2 + 3;
    if (result !== 5) {
      throw new Error('Addition failed');
    }
  });
it('should sub two numbers correctly', function() {
    let x = 10
    let y = 5;
    let z = x-y+3
    const result = x - y 
    if (result !==z ){
        throw new Error('Subtraction failed');
    }
    });
});



// Run with command: mocha .\test\api.unit.test.js