let loan = parseInt(prompt("Please enter inital loan amount, with no commas"));
let downPayment = parseFloat(prompt("Please enter your down payment as a percentage"));
let years = Number(prompt("Enter loan term in years"));

//annual interest rate
let annualInterestRate = 5.75; 
//monthly interest rate
let monthlyInterestRate = 5.75/12;


//calculations 
let principalLoanAmount = (loan - downPayment).toFixed(2);
let totalMonths = (15*12) || (30*12);
let monthlyPayment = ((monthlyInterestRate * principalLoanAmount) / (1-Math.pow(1+monthlyInterestRate, -totalMonths))).toFixed(2);
let totalInterest = ((monthlyPayment*totalMonths) - principalLoanAmount).toFixed(2); 
let totalLoan = (principalLoanAmount + totalInterest).toFixed(2);
let interestPaid = (loanBalance * monthlyInterestRate);
let principalPaid = (monthlyPayment - interestPaid);

//amortization calculator 
function calc() {
    document.getElementById("payment").innerHTML = "Payment" + monthlyPayment;
    document.getElementById("interest").innerHTML ="Interest" + totalInterest;
    document.getElementById("principal").innerHTML ="Principal" + principalPaid;
}

//interating through months 
for (let i=1; <= totalMonths; i++) { //i is month 1 and we keep going until the end
    let p = document.createElement("p");
    results.innerHTML(p);

}

//error handling
if years == 15 || years == 30 {
    //accept input
} else{
    alert("Must be either 15 or 30 years.");
}

//formatting
let money = loan.toLocaleString("en-US",{
    style:"currency",
    currency:"USD"
})


//display results
textContent.loan;
textContent.annualInterestRate;
textContent.monthlyInterestRate;
textContent.principalLoanAmount;
textContent.totalInterest;
textContent.totalLoan;
textContent.monthlyPayment;
calc();
