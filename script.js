function generate() {
const school = document.getElementById("schoolName").value;
const course = document.getElementById("courseName").value;
const tutors = document.getElementById("tutors").value;
const exceed = document.getElementById("rateExceed").value;
const meet = document.getElementById("rateMeet").value;
const approach = document.getElementById("rateApproach").value;
const below = document.getElementById("rateBelow").value;
const file = document.getElementById("scoreSheet").files[0];

if (!file) {
alert("Upload score sheet");
return;
}

alert("Report generation will start here. Backend needed for Excel reading and PDF creation.");

}