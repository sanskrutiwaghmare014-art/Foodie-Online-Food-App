
function checkLoginDetails() {

    let emailId = document.getElementById("emailId").value;
    let password = document.getElementById("password").value;

    if (emailId == "sanskruti@gmail.com" && password == "1910") {

        alert("Login Successful");

        sessionStorage.setItem("emailId", emailId);

        return true;

    } else {

        alert("Login Failed");

        return false;
    }
}
