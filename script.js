// Variable Declaration
var a = 10;
var b = "Hello";
var c = true;

// function declaration
function sayHi(a, b) {
  console.log("Hi, ", a, b);
}

sayHi("John", "Peter"); // function invocation
sayHi("Luke", "Matthew"); // function invocation

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b; 
}

function mul(a, b) {
  return a * b;
}

function div(a, b) {
  return a / b;
}

var result = div(200, 20);
console.log("Result: ", result);

var PI = 3.14159;

function getCircumference(diameter) {
  return diameter * PI;
}

var circ0 = getCircumference(310);
console.log(circ0);

var input = document.getElementById("diameter");
var calcBtn = document.getElementById("calculate");
var output = document.getElementById("result");

calcBtn.onclick = function() {
  var diameter = input.value;
  var result = getCircumference(diameter);
  output.value = result;
}