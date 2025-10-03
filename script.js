let api = `https://v6.exchangerate-api.com/v6/${apikey}/latest/USD`; /*FENTCHES THE api from API key from the api-key.js file*/
// get reference to elements in <select> to use later...
const fromDropDown = document.getElementById("from-currency");
const toDropDown = document.getElementById("to-currency");
const result = document.querySelector("#result");

//  will apply loop through the array created in currency-code.js file
currencies.forEach((currency) => {
  const option = document.createElement("option");
  option.value = currency;
  option.text = currency;
  fromDropDown.add(option);
  
  // through this loop,i have taken each currency as an element in option in dropdown display
});

// repeating the same thing for another dropdown.
currencies.forEach((currency) => {
  const option = document.createElement("option");
  option.value = currency;
  option.text = currency;
  toDropDown.add(option);
});
// setting default values
fromDropDown.value = "USD";
toDropDown.value = "INR";

let convertCurrency = () => {
  // create reference
  // calling the input values of amount id
  const amount = document.querySelector("#amount").value;
  const fromCurrency = fromDropDown.value;
  const toCurrency = toDropDown.value;

  // if amount input field is not empty
  if (amount.length != 0) {
    fetch(
      api
    ) /*'ll fetch the url that we created in api var(to exchange rate)*/
      // when we request the api it 'll return data in JSON format, will have to convert the response into JS object.
      .then((resp) => resp.json())
      .then((data) => {
        // access the exchange rates from- 'fromCurrency' and 'toCurrency'
        let fromExchangeRate = data.conversion_rates[fromCurrency];
        let toExchangeRate = data.conversion_rates[toCurrency];
        // conversion calculation:
        const convertedAmount = (amount / fromExchangeRate) * toExchangeRate;
        result.innerHTML = `${amount} ${fromCurrency}= ${convertedAmount.toFixed(
          2
        )} ${toCurrency}`;
      });
  } else {
    alert("Please fill in the amount:)");
  }
};
// the convert Currency fn should be called automatically aftr loading the pg:
document
  .querySelector("#convert-button")
  .addEventListener("click", convertCurrency);
window.addEventListener("load", convertCurrency);
