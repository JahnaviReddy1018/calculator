 const display = document.getElementById("display");
 function appendValue(value){
    display.value+=value;
 }
 function clearDisplay(){
    display.value="";
 }
 function calculateResult(){
    try{
        if(display.value===""){
            return;
        }
        let result = eval(display.value);
        if(!Number.isInteger(result)){
            result=result.toFixed(2);
        }
        display.value=result;
    }catch(error){
        alert("invalid input");
        display.value="";
    }
    }
 