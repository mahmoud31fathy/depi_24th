function convertDollar() {
  var dollar = document.getElementById("dollar").value;
  var result = document.getElementById("result");

  if (dollar == "") {
    result.innerHTML = "Enter a Value";
    return false;
  } else if (isNaN(dollar)) {
    result.innerHTML = "Enter Number not Text";
    return false;
  } else if (dollar < 0) {
    result.innerHTML = "Enter Positive Number";
    return false;
  } else if (dollar == 0) {
    result.innerHTML = "Enter Number Rather Than Zero";
    return false;
  } else {
    result.innerHTML = dollar * 50 + " EGP";
    return false;
  }
}
