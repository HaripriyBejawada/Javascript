const pwd = document.getElementById('password');
const eyeShow = document.getElementById('eye-show');
const eyeCross = document.getElementById('eye-cross');



function togglePassword() {
    if (pwd.type === "password") {
        pwd.type = "text";
        eyeCross.style.display = "none";
        eyeShow.style.display = "block";
    } else {
        pwd.type = "password";
        eyeCross.style.display = "block";
        eyeShow.style.display = "none";
    }
}

eyeCross.addEventListener("click", togglePassword);
eyeShow.addEventListener("click", togglePassword);



// eyeShow.addEventListener("click",()=>{
//     if(pwd.type === "password"){
//         pwd.type = "text";
//         eyeCross.style.display = "none";
//         eyeShow.style.display = "block";
//     }else{
//         pwd.type ="password";
//         eyeCross.style.display = "block";
//         eyeShow.style.display = "none";
       
//     }
// })