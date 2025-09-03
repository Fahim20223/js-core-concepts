const name = "Tom Hanks";
// console.log("location", location);
if (true) {
  const data = 58;
  console.log("inside the if block", data, name);
  doMath(88, 99);
}

// while(true){

// }

// for(const num of [1,2,3,4,5,6]){

// }

//function scope or local scope
function doMath(a, b) {
  console.log(a, b);
  const sum = a + b;
  const total = sum + 10;
  console.log("calling double It ", doubleIt(450));
  function doubleIt(x) {
    return x * 2;
  }
}

// var location = "balur ghat";
//Temporal dead zone
let location = "balur ghat";
