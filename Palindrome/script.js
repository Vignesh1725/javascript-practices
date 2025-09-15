const submit = document.getElementById("submit");
const result = document.getElementById("result");

submit.addEventListener("click", () => {
    const input = document.getElementById("input").value.toLowerCase();
    const reversed = input.split('').reverse().join('');

    if(input === reversed){
        result.innerText = "Result : Palindrome";
    }
    else{
        result.innerText = "Result : Not a Palindrome";
    }
})