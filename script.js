/*
  Student Name : Shivam Gupta
  Roll Number  : 2510303486
  Subject      : JavaScript Programming Lab (BCS354)
  Assignment   : 09 - Question 4 (Math Quiz Application)
*/

document.getElementById("checkBtn").addEventListener("click", function() {
  const selected = document.querySelector('input[name="ans"]:checked');
  const resultDiv = document.getElementById("result");
  if (selected && selected.value === "5") {
    resultDiv.textContent = "Correct";
    console.log("Quiz check evaluated 'Correct'");
  } else {
    resultDiv.textContent = "Try again";
  }
});
