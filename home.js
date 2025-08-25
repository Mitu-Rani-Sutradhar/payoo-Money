// console.log("hoise")

const validPin = 1234
transactionData = []

// function to get input value
function getInputValueNumber(id){
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value
    const inputFieldValueNumber = parseInt(inputFieldValue)
    // console.log(inputFieldValueNumber)
    return inputFieldValueNumber
}
function getInputValue(id){
    const inputField = document.getElementById(id)
    const inputFieldValue = inputField.value

    return inputFieldValue
}


// fuction to get innertext
function getInnerText(id){
    const element = document.getElementById(id)
    const elementValue = element.innerText
    const elementValueNumber =parseInt(elementValue)

    // console.log(elementValueNumber)
    return elementValueNumber
}


// function to set inner
function setInnerText(value){
const availableBalanceElement =document.
getElementById("available-balance")
availableBalanceElement.innerText =value
}

// function to toggle
function handleToggle(id){
    const forms = document.getElementsByClassName("form")
   for(const form of forms){
    form.style.display = "none"
   }

   document.getElementById(id).style.display ="block"
}


// function to toggle buttons
function handleButtonToggle(id){
  const formBtns = document.getElementsByClassName("form-btns")
    // console.log(formBtns)

for(const btn of formBtns){
    //  console.log(btn)
    btn.classList.remove("border-[#0874F2]", "bg-[#A9C8EC]")
btn.classList.add
("border-gray-300")

}
document.getElementById(id).classList.remove
("border-gray-300")
document.getElementById(id).classList.add
("border-[#0874F2]", "bg-[#A9C8EC]")



}


// add money featured

document.getElementById("add-money-btn").addEventListener("click", function(e){
    e.preventDefault()
    // console.log("add money button clicked")

const bank = document.getElementById("bank").value
const accountNumber = getInputValue("account-number")
const amount = getInputValueNumber("add-amount")

if(amount<=0){
    alert("Invalid amount")
    return;
}


const pin = getInputValueNumber("add-pin")

// console.log(bank,accountNumber,amount,pin)
const availableBalance = getInnerText("available-balance")
console.log(availableBalance)
// main
if(accountNumber.length < 11){
    alert("Please provide a valid account number")
    return;
}
if(pin !==validPin){
    alert("please provide valid pin number")
    return;
}
const totalNewAvailableBalance = amount + availableBalance
console.log(totalNewAvailableBalance)
setInnerText(totalNewAvailableBalance)


const data = {
    name: "Add Money",
    date: new Date().toLocaleTimeString()
}
transactionData.push(data)
console.log(transactionData)

})




// cashout money featured
// login button a click kora
document.getElementById("withdraw-btn").addEventListener("click", function(e){
       e.preventDefault()
    //    console.log("withdraw button clicked")

  const withdrawAccount =document.getElementById("withdraw-account").value
  const withdrawAmount = parseInt(document.getElementById("withdraw-amount").value)




  const withdrawPin =parseInt(document.getElementById("withdraw-pin").value)
//   const availableBalance = parseInt(document.getElementById("available-balance").innerText )
//    console.log(withdrawAccount,withdrawPin,withdrawAmount,availableBalance)


const availableBalance = parseInt(document.getElementById("available-balance").innerText)
console.log(availableBalance)

if(withdrawAmount <=0 || withdrawAmount > availableBalance){
    alert("Invalid")
    return;
}


// // // sorto
// // // main
if(withdrawAccount.length < 11){
    alert("Please provide a valid account number")
    return;
}

if(withdrawPin!==validPin){
    alert("please provide valid pin number")
    return;
}


const totalNewAvailableBalance =  availableBalance - withdrawAmount
console.log(totalNewAvailableBalance)


document.getElementById("available-balance").innerText = totalNewAvailableBalance


const data = {
    name: "Cash out",
    date: new Date().toLocaleTimeString()
}
transactionData.push(data)
console.log(transactionData)

})


document.getElementById("transactions-button").addEventListener("click",function(){
const transactionContainer = document.getElementById("transaction-container")
 transactionContainer.innerText = ""
for(const data of transactionData){
    const div = document.createElement("div")
    div.innerHTML=`
    <div class=" bg-white rounded-xl p-3 flex justify-between items-center">
            <div class="flex items-center">
                <div class="p-3 rounded-full bg-[#D9D9D9]">
                    <img src="./assets/wallet1.png" alt="">
                </div>
                <div class="ml-3">
                    <h1>${data.name}</h1>
                    <p>${data.date}</p>
                </div>
            </div>
            <i class="fa-solid fa-ellipsis-vertical"></i>
           </div>
           `
     transactionContainer.appendChild(div)
    
}

})




// toggling feature

// document.getElementById("add-button").addEventListener("click", function(){
//     document.getElementById("cash-out-parent").style.display ="none"
//     document.getElementById("add-money-parent").style.display = "block"

// })

// document.getElementById("cash-out").addEventListener("click", function(){
//     document.getElementById("cash-out-parent").style.display ="block"
//     document.getElementById("add-money-parent").style.display = "none"

// })

// document.getElementById("transfer-button").addEventListener("click", function(){
//      document.getElementById("add-money-parent").style.display = "none"
//      document.getElementById("cash-out-parent").style.display ="none"
//      document.getElementById("transfer-money-parent").style.display = "block"
     
// })


document.getElementById("add-button").addEventListener("click", function(e){
    handleToggle("add-money-parent")

    handleButtonToggle("add-button")

})


document.getElementById("cash-out").addEventListener("click", function(){
handleToggle("cash-out-parent")
    handleButtonToggle("cash-out")

})

document.getElementById("transfer-button").addEventListener("click", function(){
handleToggle("transfer-money-parent")
 handleButtonToggle("transfer-button")
})

document.getElementById("bill-button").addEventListener("click", function(){
handleToggle("pay-bill-parent")
 handleButtonToggle("bill-button")
})

document.getElementById("get-bonus-button").addEventListener("click", function(){
handleToggle("get-bonus-parent")
 handleButtonToggle("get-bonus-button")
})

document.getElementById("transactions-button").addEventListener("click", function(){
handleToggle("transactions-parent")
 handleButtonToggle("transactions-button")
})