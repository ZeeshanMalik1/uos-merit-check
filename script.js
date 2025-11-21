const matricPr = document.querySelector("#matricPr");
const interPr = document.querySelector("#interPr");
const calbtn = document.querySelector("#calbtn");
const resultNumber = document.querySelector("#resultedNo");
const resultPercent = document.querySelector("#resultedPr");
const resultCard = document.querySelector(".result-box");
const msg = document.querySelector('#msg');
let calculatedResultNo = 0;
let calculatedResultPr = 0;

calbtn.addEventListener("click", () => {
  const prOne = Number(matricPr.value);
  const prTwo = Number(interPr.value);

  if (!prOne || !prTwo) {
    alert("Please enter both Matric and Inter numbers!");
    return;
  }

  const matricCalPr = () => (prOne / 1100) * 100 * 0.4;
  const interCalPr = () => (prTwo / 1200) * 100 * 0.6;
  const totalNumber = () => (interCalPr() / 100) * 1200 + (matricCalPr() / 100) * 1100;
  const totalPercentage = () => interCalPr() + matricCalPr();

  calculatedResultNo = totalNumber();
  calculatedResultPr = totalPercentage();

  // Show GIFs instead of emoji
  let gifHTML = "";
  if (calculatedResultPr >= 85) {
    gifHTML = '<img src="gif/3.gif" alt="Outstanding" width="100">';
  } else if (calculatedResultPr >= 70) {
    gifHTML = '<img src="gif/4.gif" width="100">';
  } else if (calculatedResultPr >= 60) {
    gifHTML = '<img src="gif/5.gif" alt="Good Effort" width="100">';
  } else if (calculatedResultPr >= 50) {
    gifHTML = '<img src="gif/2.gif" alt="Average" width="100">';
  } else {
    gifHTML = '<img src="gif/1.gif" alt="Needs Improvement" width="100">';
  }

  msg.innerHTML = gifHTML;

  resultNumber.textContent = calculatedResultNo.toFixed(2);
  resultPercent.textContent = calculatedResultPr.toFixed(2) + " %";
  resultCard.style.display = "block";
});
