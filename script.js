let saved = localStorage.getItem("flashcards.cards");
let cards;
if(saved){
    cards = JSON.parse(saved)
}else{
    cards = [
        {question: "What does HTML stand for?", answer: "HyperText Markup Language"},
        {question: "What is the purpose of CSS?", answer: "To style and design web pages"},
        {question: "What does JS stand for?", answer: "JavaScript"},
        {question: "What is a DOM?", answer: "Document Object Model – the structure of the webpage that JS can access"},
        {question: "How do you select an element by ID in JavaScript?", answer: "document.getElementById('id')"},
        {question: "How do you print something to the console?", answer: "console.log('message')"},
        {question: "What is a function?", answer: "A reusable block of code that performs a task"},
        {question: "What is an array?", answer: "A list that can store multiple values"},
        {question: "What is a boolean?", answer: "A value that is true or false"},
        {question: "What does CSS flexbox do?", answer: "Helps position and align elements easily"},
        {question: "What is an API?", answer: "A way for applications to communicate with each other"},
        {question: "What is JSON?", answer: "A data format that uses key-value pairs, like {'name':'John'}"},
        {question: "What does fetch() do?", answer: "Sends a request to a server and returns a promise"},
        {question: "What is async/await?", answer: "A cleaner way to handle promises in JavaScript"},
        {question: "What does event listener mean?", answer: "A function that runs when an event happens (like a click)"},
        {question: "What is innerHTML?", answer: "A property that sets or gets HTML inside an element"},
        {question: "What is the difference between == and ===?", answer: "=== checks value and type, == only checks value"},
        {question: "What is a variable?", answer: "A container used to store values"},
        {question: "What is the purpose of <head> in HTML?", answer: "Includes metadata, links, CSS, and scripts"},
        {question: "What is responsive design?", answer: "Design that adapts to different screen sizes"},
      ];
      
}

let savedIndex = localStorage.getItem("flashcards.index");
let currentIndex;
if(savedIndex){
    currentIndex = Number(savedIndex)
}else{
    currentIndex = 0;
}



const front = document.querySelector(".front");
const back = document.querySelector(".back");
const card = document.querySelector(".card");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const progress = document.querySelector(".progress");

progress.textContent = `${currentIndex + 1} / ${cards.length}`;


// render cards 
let rend = () =>{
    front.textContent = cards[currentIndex].question;
    back.textContent = cards[currentIndex].answer;
    card.classList.remove("flipped");
    localStorage.setItem("flashcards.cards",JSON.stringify(cards));
    localStorage.setItem("flashcards.index",currentIndex);

}

rend();

// next button function
next.addEventListener("click",()=>{
    currentIndex = (currentIndex + 1) % cards.length;
    progress.textContent = `${currentIndex + 1} / ${cards.length}`
    rend()
})

// prev button function
prev.addEventListener("click",()=>{
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    progress.textContent = `${currentIndex + 1} / ${cards.length}`
    rend()
})

// flipp card function
card.addEventListener("click",() => {
    card.classList.toggle("flipped");
})