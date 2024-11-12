
let username = JSON.parse(localStorage.getItem("username")) || [];
let password = JSON.parse(localStorage.getItem("password")) || [];

function SignUp(){
    let newUser = document.getElementById('Sign-up-username').value;
    let newPass = document.getElementById('Sign-up-password').value;
    let isExist = false;
    
    for(let i = 0; i < username.length; i++){
        if(newUser === username[i]){
            isExist = true;
            break;
        }
    }

    if(isExist){
        document.getElementById(`message`).innerHTML = `Username Already Exist`;
        document.getElementById(`message`).style.color = "red";
        document.getElementById('Sign-up-username').style.border = "3px solid red";
        return false;
    }

    if(newUser.length < 8){
        document.getElementById(`message`).innerHTML = `Username is Too Short`;
        document.getElementById(`message`).style.color = "red";
        document.getElementById('Sign-up-username').style.border = "3px solid red";
        return false;
    }
    if(newPass.length < 8){
        document.getElementById(`message`).innerHTML = `Password Too Short`;
        document.getElementById(`message`).style.color = "red";
        document.getElementById('Sign-up-password').style.border = "3px solid red";
        return false;
    }else{
        document.getElementById(`message`).innerHTML = `Sign Up Successful`;
        document.getElementById(`message`).style.color = "green";
        document.getElementById('Sign-up-username').style.border = '1px solid green';
        document.getElementById('Sign-up-password').style.border = '1px solid green';

        username.push(newUser);
        password.push(newPass);

        localStorage.setItem("username", JSON.stringify(username));
        localStorage.setItem("password", JSON.stringify(password));
        return false;
    }

}


function LogIn(){

    let ExistUsername = document.getElementById(`log-input-user`).value;
    let ExistPassword = document.getElementById(`log-input-password`).value;
    let Exist = false;

    username = JSON.parse(localStorage.getItem("username")) || [];
    password = JSON.parse(localStorage.getItem("password")) || [];

    for(let i = 0; i < username.length; i++){
        if(ExistUsername === username[i] && ExistPassword === password[i]){
            Exist = true;
            break;
        }
    }

    if(Exist){
        document.getElementById(`log-greetings`).innerHTML = `Log in Successful`;
        document.getElementById(`log-greetings`).style.color = "green";
        document.getElementById('log-input-user').style.border = "3px solid green";
        document.getElementById('log-input-password').style.border = "3px solid green";
    }else{
        document.getElementById(`log-greetings`).innerHTML = `Log in UnSuccessful`;
        document.getElementById(`log-greetings`).style.color = "red";
        document.getElementById('log-input-user').style.border = "3px solid red";
        document.getElementById('log-input-password').style.border = "3px solid red";
    }

    return false;
}