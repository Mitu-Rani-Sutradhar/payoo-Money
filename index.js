// console.log("script connected")


// login button functionality

document.getElementById("loginButton").addEventListener('click', function(e){
    e.preventDefault()
//     console.log("login button clicked")
//     console.log(e)

const mobileNumber = 12345678910
const pinNumber = 1234

const mobileNumberValue = document.getElementById("mobile-number").value
console.log(mobileNumberValue)
const mobileNumberValueConverted = parseInt(mobileNumberValue)

const pinNumberValue = document.getElementById("pin-number").value
const pinNumberValueConberted = parseInt(pinNumberValue)

// console.log(mobileNumberValueConverted,pinNumberValueConberted)

if(mobileNumberValueConverted === mobileNumber && pinNumberValueConberted === pinNumber){
    // console.log("all value matched")
window.location.href ="./home.html"
}
else{
    console.log("Invalid credentials")
}


})