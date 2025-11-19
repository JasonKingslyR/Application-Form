document.getElementById("submt").addEventListener("click" , function(event){
    event.preventDefault();
    let fname=document.getElementById("txt").value;
    let lname=document.getElementById("txt1").value;
    let phone=document.getElementById("tele").value;
    let mail=document.getElementById("addr").value;
    let gend=document.getElementById("gender").value;
    let txtarea=document.getElementById("symbs").value;
    let terms=document.getElementById("att").value;
    let mednum=document.getElementById("num").value;
    let dob = document.getElementById("dob").value;
    let selectedDate = new Date(dob);
    let today = new Date();

    if(fname===""){
        alert("Enter First Name");
        return;
    }
     if(lname===""){
        alert("Enter Last Name");
        return;
    }
     if(phone===""){
        alert("Enter Mobile Number");
        return;
    }
    if(phone.length !== 10 || isNaN(phone)){
        alert("Enter only numbers and 10 digits only!");
        return;
    }
     if(mail===""){
        alert("Enter Mail Id");
        return;
    }
    if(!mail.includes("@") || !mail.includes(".")){
        alert("Invalid E-Mail!");
        return;
    }
     if(gend===""){
        alert("Enter your Gender");
        return;
    }
     if(txtarea===""){
        alert("Enter Symptoms");
        return;
    }
     if(terms===""){
        alert("Select the Terms");
        return;
    }
     if(mednum===""){
        alert("Enter Medical Number");
        return;
    }
    if(dob===""){
        alert("Enter Date of birth");
        return;
    }
    if(selectedDate > today){
    alert("Date of Birth cannot be a future date!");
    return;
}

    alert("Submitted Successfully!");

});
