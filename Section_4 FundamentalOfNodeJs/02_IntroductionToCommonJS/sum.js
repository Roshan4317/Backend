function sum (...nums){
return nums.reduce((acc,curr)=>acc+=curr)
}

console.log('hi from sum');

module.exports = sum;