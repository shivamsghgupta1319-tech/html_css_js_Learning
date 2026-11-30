/*
  Student Name : Shivam Gupta
  Roll Number  : 2510303486
  Subject      : JavaScript Programming Lab (BCS354)
  Assignment   : 15 - Question 2 (Promise Reject 120)
*/

function checkMarks(marks) {
  return new Promise((resolve, reject) => {
    if (marks >= 0 && marks <= 100) {
      resolve(marks);
    } else {
      reject(new Error("Marks out of range"));
    }
  });
}
checkMarks(120).catch((err) => console.log(err.message));
