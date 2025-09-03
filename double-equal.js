// type coersion (type convert)
//

/**
 * for double-equal (==)
 * if one value is string , another is number : converts string --> number than compare 
 
if one is boolean and another is number . converts boolean to number 
true ---> 1
false ---> 0
*/

// console.log(2 == 2);
// console.log(2 == "2");
// console.log(1 == "1");
// console.log(1 == 2);
// console.log(true == 1);
// console.log(false == 0);
// console.log(true == "1"); // 1 =="1" --> 1 == 1
// console.log(false == "0"); //0 == "0" ---> 0 == 0
// console.log(null === undefined);
// console.log(NaN == NaN);
// console.log(0 == "");
console.log([] == "");
console.log([5] == "5");
console.log([5] == 5);

//when it's about non-primitive to non-primitive it will be false
console.log({} == {});
console.log([] == []);
console.log([5] == [5]);
//-----------------
const p = [4, 5, 6, 7];
const q = p;
console.log(p == q);

// console.log([5].toString());
