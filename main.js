//inputs
const Name = document.getElementById("name")
const LastName = document.getElementById("lastname")
const Age = document.getElementById("age")
const Email = document.getElementById("email")
const Hobby = document.getElementById("hobby")
const DateBirth = document.getElementById("date")

//Information
const InfoName = document.getElementById("info_name")
const InfoLastName = document.getElementById("info_lastname")
const InfoAge = document.getElementById("info_age")
const InfoEmail = document.getElementById("info_email")
const InfoHobby = document.getElementById("info_hobby")
const InfoDate = document.getElementById("info_date")


//Buttons
const Sumbit = document.querySelector(".sumbit")
const Clear = document.querySelector(".clear")

Sumbit.addEventListener("click", () => {

    Name.value = Name.value.charAt(0).toUpperCase() + Name.value.slice(1)
    LastName.value = LastName.value.charAt(0).toUpperCase() + LastName.value.slice(1)
    Email.value = Email.value.toLowerCase()

    Sumbit.textContent = "Saved"
    Clear.textContent = "Clear"

    InfoName.textContent += Name.value
    InfoLastName.textContent += LastName.value
    InfoAge.textContent += Age.value
    InfoEmail.textContent += Email.value
    InfoHobby.textContent += Hobby.value
    InfoDate.textContent += DateBirth.value

    InfoName.style.color = "green"
    InfoLastName.style.color = "green"
    InfoAge.style.color = "green"
    InfoEmail.style.color = "green"
    InfoHobby.style.color = "green"
    InfoDate.style.color = "green"
})

Clear.addEventListener("click", () => {

    Sumbit.textContent = "Save"
    Clear.textContent = "Cleaned"

    InfoName.textContent =  "Name:"
    InfoLastName.textContent =  "Lastname:"
    InfoAge.textContent =  "Age:"
    InfoEmail.textContent =  "Email:"
    InfoHobby.textContent =  "Hobby:"
    InfoDate.textContent =  "Data Birth:"

    
    InfoName.style.color = "red"
    InfoLastName.style.color = "red"
    InfoAge.style.color = "red"
    InfoEmail.style.color = "red"
    InfoHobby.style.color = "red"
    InfoDate.style.color = "red"
})
