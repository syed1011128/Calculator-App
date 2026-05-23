const display=document.getElementById("display");

const buttons=document.querySelectorAll("button");

let currentInput="";
buttons.forEach((button)=>{
    button.addEventListener("click",()=>{
        const value=button.textContent;
        handleButton(value);
    });
});

function handleButton(value){
    if(value==="C"){
        currentInput="";
        display.value="";
    }else if(value==="="){
        const result=eval(currentInput);
        display.value=result;
        currentInput=result.toString();
    }else{
        currentInput+=value;
        display.value=currentInput;
    }
}