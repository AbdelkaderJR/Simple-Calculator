let exp = "";

function update(val) {
  if (val === "C") exp = "";
  else if (val === "=") {
    try {
      exp = eval(exp).toString();
    } catch {
      exp = "Error";
    }
  } else {
    exp += val;
  }
  $("#display").text(exp || "0");
}

$("button").click(function () {
  update($(this).text());
});
