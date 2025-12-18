var password1 = document.getElementById("password1");
var password2 = document.getElementById("password2");
var pwarning = document.getElementById("password-warning");

function checkPassword() {
  // Retrieving the value of an input element
  var a = password1.value;
  var b = password2.value;

  if (a != b) {
    pwarning.innerText = "Password doesn't matched!";
    pwarning.style.color = "red";
    password1.value = "";
    password2.value = "";
    password1.focus();
  }

  console.log(a, b);
}

function seePassword() {
  if (password1.type == "password") {
    password1.type = "text";
    password2.type = "text";
  } else {
    password1.type = "password";
    password2.type = "password";
  }
}

var a = 0;
// Increment += ++
a++;
a += 2;
// Decrement -= --
a--;
a -= 2;

// Multiplication
a *= 2;

// Division
a /= 2;

// Modulus
a %= 2;