const pwd = document.getElementById('create-password');
const confromPwd = document.getElementById('conform-pwd');
const eyeShow = document.getElementById('eye-show');
const eyeCross = document.getElementById('eye-cross');
const eye = document.getElementById('eye');
const eyeslash = document.getElementById('eye-slash');

// function togglePassword(){
//     if(createPwd.type === "password"){
//         createPwd.type = "text";
//         eyeCross.style.display = "none";
//         eyeShow.style.display = "block";
//     }else{
//         createPwd.type = "password";
//         eyeCross.style.display = "block";
//         eyeShow.style.display = "none";
//     }
// }

// eyeShow.addEventListener("clicl",togglePassword);
// eyeCross.addEventListener("click",togglePassword);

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




