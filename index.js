const form = document.getElementById("contact-us")
const firstName = document.getElementById("first-name")
const lastName = document.getElementById("last-name")
const email = document.getElementById("email-address")
const generalEnquiry = document.getElementById("general-enquiry")
const supportRequest = document.getElementById("support-request")
const message = document.getElementById("message")
const consent = document.getElementById("consent")
const alert = document.querySelector(".alert")

form.addEventListener("submit",function(e){
    e.preventDefault()

    const isRequiredValid = checkRequired([firstName,lastName,email,message],generalEnquiry,supportRequest,consent)
    let isEmailValid

    if(isRequiredValid){
        
        isEmailValid = checkEmail(email)
    }

    
    


    

    if(isRequiredValid && isEmailValid){
         showSuccessMsg()
         form.reset()

        document.querySelectorAll(".success").forEach(group => {
        group.classList.remove("success")
    })

    }
   
})
let successTimer
function showSuccessMsg(){
            alert.hidden=false

            clearTimeout((successTimer))

            successTimer = setTimeout(() =>{
                alert.hidden =true
            },5000)
        }

function checkEmail(email){
     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
     if(emailRegex.test(email.value.trim())){
        showSucess(email.parentElement)
        return true
     }
     else{
        showError(email.parentElement,"Please enter a valid email address")
        return false
     }

}

function checkRequired(inputArray,generalEnquiry,supportRequest,consent){
    let isValid = true

    document.querySelectorAll(".error").forEach(group => {
        group.classList.remove("error")
        const small = group.querySelector("small")
        if (small) small.innerText = ""
    })


    inputArray.forEach(element => {
        if(element.value.trim()==="")
        {
            showError(element.parentElement)
            isValid = false
        }
        else{
            showSucess(element.parentElement)
        }
    });
    if(!generalEnquiry.checked && !supportRequest.checked){
        showError(generalEnquiry.closest("fieldset"),"Please select a query type")
        isValid = false
    }
    if(!consent.checked){
        showError(consent.parentElement,"To submit this form, please consent to being contracted")
        isValid = false
    }
    return isValid
}

function showError(formgroup,msg = "This field is required"){
    
    formgroup.classList.add("error")
    const small = formgroup.querySelector("small")
    small.innerText = msg

}

function showSucess(formgroup)
{
    formgroup.classList.add("success")
}