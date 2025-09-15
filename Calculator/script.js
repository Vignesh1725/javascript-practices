const display = document.getElementById("display");
const display2 = document.getElementById("display2");
const buttons = document.querySelectorAll(".btn");

let expressions = "";
let value = ""

buttons.forEach(button => {
    button.addEventListener("click", () => {
        value = button.getAttribute("data-value");

        if (value === "C"){
            expressions = "";
            display.value = "";
            display2.value = "";
        }
        else if(value === "="){
            try{
                display2.value = expressions;
                expressions = eval(expressions).toString();
                display.value = expressions;
            }
            catch{
                display.value = "Error";
                expressions = "";
            }
        }
        else{
            expressions += value;
            display.value = expressions;
        }

    })
});

