let input = document.querySelector("#input");
let add = document.querySelector("#submit");
let tasks= document.querySelector("#tasks");

 add.addEventListener("click",function(){
    let userInput = input.value;
 
    if(userInput===""){
        alert("Please enter task...");
    }else{
            let li = document.createElement("li");
     tasks.appendChild(li);
     li.innerHTML= `${userInput}  <i class="ri-delete-bin-6-line"></i>`;
     input.value = "";
    
     let deleteBtn = li.querySelector("i");
     deleteBtn.addEventListener("click",()=>{
        li.remove();
     });
    }
        
     });
 
 
 

