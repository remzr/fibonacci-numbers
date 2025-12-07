function fibs(limit) {
    //Create array and y for number before
    let fibNumbers = [0];
    let a = 0;
    let b = 1;
    let c;

    //Fill array with Fibonacci numbers
    for (let i = 0; i < limit; i++) {
      fibNumbers.push(b);
      c = b;
      b = b + a;
      a = c;    
    }

    //Output
    console.log(fibNumbers);
}   

//Create array for numbers
let fibsRecNumbers = [];

//Call function that only runs once, to empty array
function fibsRec(limit) {
  fibsRecNumbers = [];

  //Call recursion
  function recursion(i) {
    if (i === 0) {
      fibsRecNumbers.push(0);
      return;
    }
    if (i === 1) {
      fibsRecNumbers.push(0);
      fibsRecNumbers.push(1);
      return;
    }

    recursion(i - 1);

    const next = fibsRecNumbers[i - 1] + fibsRecNumbers[i - 2];
    fibsRecNumbers.push(next);
  }

  recursion(limit);
  console.log(fibsRecNumbers);
}

//Get console params
const func = process.argv[2];
const param = process.argv[3];

if (func === "fibs") {
    fibs(param);
} else if (func === "fibsRec") {
    console.log(fibsRec(param));
} else {
    console.log("Function not defined");
}