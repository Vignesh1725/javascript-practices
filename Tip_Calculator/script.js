const tip_result    = document.getElementById("tip_result");
const total_result  = document.getElementById("total_result");
const people_result = document.getElementById("people_result");
const submit        = document.querySelector(".submit");

submit.addEventListener("click", () => { 
    const amount        = parseFloat(document.getElementById("amount").value);
    const tip_percent   = parseFloat(document.getElementById("tip_percent").value);
    const no_people     = parseFloat(document.getElementById("no_people").value);

    const tip_amount = (amount * tip_percent) / 100;
    const total_amount = amount + tip_amount;
    const per_person = tip_amount / no_people;

    tip_result.innerText = `Tip Amount :  $ ${tip_amount}`;
    total_result.innerText = `Total Amount :  $ ${total_amount}`;
    people_result.innerText = `Per People :  $ ${per_person}`;

})
