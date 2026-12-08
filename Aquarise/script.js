console.log("Aquarise Website loaded!");
let joinButton = document.getElementById("joinButton");
let darkModeButton=document.getElementById("darkModeButton");
darkModeButton.addEventListener("click",function(){
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        darkModeButton.textContent="Light Mode";
        localStorage.setItem("darkMode","on");
    } else{
        darkModeButton.textContent="Dark Mode";
        localStorage.setItem("darkMode", "off");
    }
});
let savedMode=localStorage.getItem("darkMode");
if(savedMode==="on"){
    document.body.classList.add("dark-mode");
    darkModeButton.textContent="Light Mode";
}
joinButton.addEventListener("click", function() {
 document.getElementById("registration").scrollIntoView();   
});
let nameInput=document.getElementById("fullName");
let ageInput=document.getElementById("age");
let emailInput=document.getElementById("email");
let phoneInput=document.getElementById("phone");
let registrationForm = document.getElementById("registrationForm");
let message=document.getElementById("message");
let levelInput=document.getElementById("level");
let batchInput=document.getElementById("batch");
registrationForm.addEventListener("submit",function(event){
    event.preventDefault();
    let name=nameInput.value;
    let age=ageInput.value;
    let email=emailInput.value;
    let phone=phoneInput.value;
    let level=levelInput.value;
    let batch=batchInput.value;
    if(name === "") {
        alert("Please enter your name.");
    } else if(age === ""){
        alert("Please enter your age,");
    } else if(age<5){
        alert("Minimum age is 5 years.");
    } else if(email===""){
        alert("Please enter your email");
    } else if(phone===""){
        alert("Please enter your phone number.")
    } else {
    message.innerHTML="<strong>Registration Succesful!</strong><br>Welcome, "+ name +"! <br>Level: "+level+"<br>Batch: "+batch+" batch";
    registrationForm.reset();
    }
});
