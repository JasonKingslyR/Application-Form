document.getElementById("submt").addEventListener("click" , function(event){
    event.preventDefault();
    let fname=document.getElementById("txt").value;
    let lname=document.getElementById("txt1").value;
    let phone=document.getElementById("tele").value;
    let mail=document.getElementById("addr").value;
    let gend=document.getElementById("gender").value;
    let txtarea=document.getElementById("symbs").value;
    let terms=document.getElementById("addr").value;
    let mednum=document.getElementById("num").value;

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
     if(mail===""){
        alert("Enter Mail Id");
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

    alert("Submitted Successfully!");

});
