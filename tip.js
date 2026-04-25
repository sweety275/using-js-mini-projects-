const calculate = document.getElementById("calculate");
const billamount = document.querySelector("#bill-amount");
const tippercentage = document.querySelector("#tip-percentage");
const persons = document.querySelector("#persons");

const totalBillOutput = document.getElementById("total-bill");
const perPersonOutput = document.getElementById("perpersonAmount");

calculate.addEventListener("click", () => {
    if (billamount.value === "" || tippercentage.value === "" || !persons.value) {
        alert("Please enter all values");
        return;
    }

    if (billamount.value < 0 || tippercentage.value < 0 || persons.value <= 0) {
        alert("Please enter positive values");
        return;
    }

    const billAmountValue = parseFloat(billamount.value);
    const tipPercentageValue = parseFloat(tippercentage.value);
    const numberOfPersons = parseInt(persons.value);

    const tipAmount = billAmountValue * (tipPercentageValue / 100);
    const totalBill = billAmountValue + tipAmount;
    const perPersonAmount = totalBill / numberOfPersons;

    totalBillOutput.innerText = totalBill.toFixed(2);
    perPersonOutput.innerText = perPersonAmount.toFixed(2);
});








