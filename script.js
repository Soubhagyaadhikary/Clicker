const body = document.querySelector('body')
body.addEventListener('click', (e)=>{
    console.log(e.clientX, e.clientY);

    const circleElement = document.createElement('div');
    circleElement.classList.add('circle');

    const text = [
  "Hello!",
  "Hi there!",
  "Hey!",
  "Yo!",
  "What's up?",
  "Hola!",
  "Howdy!",
  "Heya!",
  "Namaste!",
  "Sup!"
];

    circleElement.textContent = text[Math.floor(Math.random()*10)]

    const colors = [
  "#FF6B6B",  // soft red
  "#FFD93D",  // sunny yellow
  "#6BCB77",  // mint green
  "#4D96FF",  // bright blue
  "#FF8C42",  // orange
  "#C77DFF",  // violet
  "#00B8A9",  // teal
  "#F6416C",  // pink-red
  "#F9ED69",  // lemon yellow
  "#3EC1D3",  // aqua blue
  "#9C27B0",  // deep purple
  "#E91E63",  // hot pink
  "#03A9F4",  // sky blue
  "#8BC34A",  // lime green
  "#FFC107",  // amber
  "#FF5722",  // deep orange
  "#009688",  // jade
  "#673AB7",  // indigo violet
  "#B2EBF2",  // soft cyan
  "#E0F7FA"   // pastel aqua
];


    circleElement.style.backgroundColor = colors[Math.floor(Math.random()*20)];

    circleElement.style.top = `${e.clientY-25}px`
    circleElement.style.left = `${e.clientX-25}px`

    body.append(circleElement);
    console.log(body);

    setTimeout(() => {
        circleElement.remove();
    }, 5000);

})

// console.log("hello");