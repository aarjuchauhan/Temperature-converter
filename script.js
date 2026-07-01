const inputTemp = document.getElementById("inputTemp");
const outputTemp = document.getElementById("outputTemp");

const fromUnit = document.getElementById("from");
const toUnit = document.getElementById("to");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swap");

const resultText = document.getElementById("resultText");



function convertTemperature() {

    const value = parseFloat(inputTemp.value);

    if (isNaN(value)) {

        outputTemp.value = "";
        resultText.innerHTML = "⚠️ Please enter a valid temperature.";
        return;

    }

    let result = value;

 
    if (fromUnit.value === "celsius") {

        if (toUnit.value === "fahrenheit") {

            result = (value * 9 / 5) + 32;

        }

        else if (toUnit.value === "kelvin") {

            result = value + 273.15;

        }

    }


    else if (fromUnit.value === "fahrenheit") {

        if (toUnit.value === "celsius") {

            result = (value - 32) * 5 / 9;

        }

        else if (toUnit.value === "kelvin") {

            result = ((value - 32) * 5 / 9) + 273.15;

        }

    }


    else if (fromUnit.value === "kelvin") {

        if (toUnit.value === "celsius") {

            result = value - 273.15;

        }

        else if (toUnit.value === "fahrenheit") {

            result = ((value - 273.15) * 9 / 5) + 32;

        }

    }

    outputTemp.value = result.toFixed(2);

    resultText.innerHTML =
        `${value} ${getUnit(fromUnit.value)} = <strong>${result.toFixed(2)} ${getUnit(toUnit.value)}</strong>`;

}



function getUnit(unit) {

    switch (unit) {

        case "celsius":
            return "°C";

        case "fahrenheit":
            return "°F";

        case "kelvin":
            return "K";

    }

}



convertBtn.addEventListener("click", convertTemperature);



inputTemp.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        convertTemperature();

    }

});



swapBtn.addEventListener("click", function () {

    const tempUnit = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = tempUnit;

    const tempValue = inputTemp.value;
    inputTemp.value = outputTemp.value;
    outputTemp.value = tempValue;

    if (inputTemp.value !== "") {

        convertTemperature();

    }

});