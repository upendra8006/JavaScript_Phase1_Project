const h3 = document.querySelector('h3');
const p = document.querySelector('p');
const container = document.querySelector('.container');
const button = document.querySelector('.New-quote');

const quotes = [
  { quote: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
  { quote: "Two things are infinite: the universe and human stupidity.", author: "Albert Einstein" },
  { quote: "So many books, so little time.", author: "Frank Zappa" },
  { quote: "A room without books is like a body without a soul.", author: "Marcus Tullius Cicero" },
  { quote: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost" },
  { quote: "If you tell the truth, you don't have to remember anything.", author: "Mark Twain" },
  { quote: "Without music, life would be a mistake.", author: "Friedrich Nietzsche" },
  { quote: "We accept the love we think we deserve.", author: "Stephen Chbosky" },
  { quote: "To live is the rarest thing in the world.", author: "Oscar Wilde" },
  { quote: "That which does not kill us makes us stronger.", author: "Friedrich Nietzsche" },
  { quote: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { quote: "Get busy living or get busy dying.", author: "Stephen King" },
  { quote: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
  { quote: "Many of life’s failures are people who did not realize how close they were to success.", author: "Thomas Edison" },
  { quote: "If life were predictable it would cease to be life.", author: "Eleanor Roosevelt" },
  { quote: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { quote: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { quote: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
  { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { quote: "Dream big and dare to fail.", author: "Norman Vaughan" }
];

const backgroundColors = [
  "#FF5733",
  "#33FF57",
  "#3357FF",
  "#FF33A8",
  "#A833FF",
  "#33FFF3",
  "#F3FF33",
  "#FF8C33",
  "#8C33FF",
  "#33FF8C",
  "#FF3333",
  "#33FFBD",
  "#BD33FF",
  "#FFD133",
  "#33D1FF",
  "#FF6F61",
  "#6BFF33",
  "#FF33F6",
  "#33FF57",
  "#FFC300"
];


button.addEventListener('click', () =>{

const randomIndex = Math.floor(Math.random() * quotes.length);
const selectedQuote = quotes[randomIndex];
h3.innerText = selectedQuote.quote;
p.innerText =`- ${selectedQuote.author}`;

const colorIndex = Math.floor(Math.random() * backgroundColors.length);
const selectColor = backgroundColors[colorIndex];
container.style.backgroundColor = selectColor;


})