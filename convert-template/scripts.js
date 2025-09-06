const input = document.querySelector("input")
const form = document.querySelector("form")

let amount = 0
let currency = document.querySelector("select")

form.onsubmit = (event) => {
    event.preventDefault()

    const value = input.value
    const currencyValue = currency.value
    console.log(value)
    console.log(currencyValue)

    if (isNaN(value) || value < 0) {
        alert("Valor inválido, digite valores válidos ou acima de 0!")
    } else {

        const footer = document.querySelector("footer")
        const description = document.getElementById("description")
        const result = document.getElementById("result")

        if (currencyValue == "EUR") {
            const conversion = value * 0.16

            description.innerHTML = currencyValue
            result.innerHTML = `€ ${conversion.toFixed(2)}`

            console.log(conversion)
        } else if (currencyValue == "USD") {
            const conversion = (value * 5.42)

            description.innerHTML = currencyValue
            result.innerHTML = `$ ${conversion.toFixed(2)}`

        } else {
            const conversion = value * 7.27

            description.innerHTML = currencyValue
            result.innerHTML = `£ ${conversion.toFixed(2)}`
        }

        footer.style.display = "flex"
        footer.style.flexDirection = "column"
    }
}



