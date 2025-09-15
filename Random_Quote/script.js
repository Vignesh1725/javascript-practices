const quotes = [{
    quote: "To live is the rarest thing in the world. Most people exist, that is all.",
    author: "Oscar Wilde"
},{
    quote: "That it will never come again is what makes life so sweet.",
    author: "Emily Dickinson"
}, {
    quote: "It is never too late to be what you might have been.",
    author: "George Eliot"
}];
const innerQuote = document.getElementById("quote");
const innerAuthor = document.getElementById("author");
const submit = document.getElementById("submit");

innerQuote.innerText = quotes[0].quote;
innerAuthor.innerText = `- ` + quotes[0].author;

 submit.addEventListener("click", () => {
    const index = Math.floor(Math.random() * quotes.length);
    innerQuote.innerText = quotes[index].quote;
    innerAuthor.innerText = `- ` + quotes[index].author;
 })