let firstElement=document.getElementById("num1");
let secondElement=document.getElementById("num2");
let para=document.getElementById("final");
let input=document.getElementById("user-input");
let success="Congratulations!you got answer";
let Try="please try again";
function restart(){
let first=Math.random()*100;
let second=Math.random()*100;
firstElement.textContent=Math.ceil(first);
secondElement.textContent=Math.ceil(second);
para.textContent="";
input.value="";

}
function check(){
    let number1=parseInt(firstElement.textContent);
    let number2=parseInt(secondElement.textContent);
    let sum=number1+number2;
    let final=input.value;
    if(sum==final)
    {
      para.textContent=success;
     para.style.color="green";
    }
    else{
        para.textContent=Try;
        para.style.color="red";
    }

}