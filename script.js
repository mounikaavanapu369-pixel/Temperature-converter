function convertTemperature() {
  const input = document.getElementById("temperatureInput").value;
  const unit = document.getElementById("unitSelect").value;
  const result = document.getElementById("result");

  const temp = parseFloat(input);

  if (isNaN(temp)) {
    result.innerHTML = "❌ Please enter a valid number!";
    return;
  }

  let celsius, fahrenheit, kelvin;

  if (unit === "celsius") {
    celsius = temp;
    fahrenheit = (temp * 9/5) + 32;
    kelvin = temp + 273.15;
  } else if (unit === "fahrenheit") {
    celsius = (temp - 32) * 5/9;
    fahrenheit = temp;
    kelvin = (temp - 32) * 5/9 + 273.15;
  } else if (unit === "kelvin") {
    celsius = temp - 273.15;
    fahrenheit = (temp - 273.15) * 9/5 + 32;
    kelvin = temp;
  }

  result.innerHTML = `
    🌡 Converted Temperatures:<br>
    Celsius: ${celsius.toFixed(2)} °C<br>
    Fahrenheit: ${fahrenheit.toFixed(2)} °F<br>
    Kelvin: ${kelvin.toFixed(2)} K
  `;
}