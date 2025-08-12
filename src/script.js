let showHiden = document.getElementById("button-show-hide");

showHiden.addEventListener("click",() => {
    let wrapper = document.querySelector(".wrapper");
    wrapper.classList.toggle("hidden")
});

let api = `'https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD';`;

let fromDropDown = document.getElementById("from-currency-select");
let toDropDown = document.getElementById("to-currency-select");

function populateDropdown(dropdownElement, currencies) {
    currencies.forEach((currency) => {
        const option = document.createElement("option");
        option.value = currency;
        option.textContent = currency;
        dropdownElement.appendChild(option);
    });
}
populateDropdown(fromDropDown, currencies);
populateDropdown(toDropDown, currencies);

fromDropDown.value = "IRR";
toDropDown.value = "USD";

let convertCurrency = () => {
  //Create References
  const amount = document.querySelector("#amount").value;
  const fromCurrency = fromDropDown.value;
  const toCurrency = toDropDown.value;

  //If amount input field is not empty
  if (amount.length != 0) {
    fetch(api)
      .then((resp) => resp.json())
      .then((data) => {
        let fromExchangeRate = data.conversion_rates[fromCurrency];
        let toExchangeRate = data.conversion_rates[toCurrency];
        const convertedAmount = (amount / fromExchangeRate) * toExchangeRate;
        result.innerHTML = `${amount} ${fromCurrency} = ${convertedAmount.toFixed(
          2
        )} ${toCurrency}`;
      });
  } else {
    alert("Please fill in the amount");
  }
};

document
  .querySelector("#convert-button")
  .addEventListener("click", convertCurrency);
window.addEventListener("load", convertCurrency);