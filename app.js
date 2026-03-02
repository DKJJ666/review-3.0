// navigation toggle (from navbar site)
const navToggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.links');

navToggle.addEventListener('click', function () {
  links.classList.toggle('show-links');
});

// when nav name links are clicked, display the corresponding review below
const igorLink = document.getElementById('link-igor');
const sthefanyLink = document.getElementById('link-sthefany');
const robertoLink = document.getElementById('link-roberto');

function linkHandler(index) {
  currentItem = index;
  showPerson(currentItem);
  // scroll review into view for visibility
  document.querySelector('.review').scrollIntoView({ behavior: 'smooth' });
}
igorLink.addEventListener('click', function (e) {
  e.preventDefault();
  linkHandler(0);
});
sthefanyLink.addEventListener('click', function (e) {
  e.preventDefault();
  linkHandler(2);
});
robertoLink.addEventListener('click', function (e) {
  e.preventDefault();
  linkHandler(1);
});

// local reviews data
const reviews = [
  {
    id: 1,
    name: 'igor augusto',
    job: 'backend developer',
    img: './images/igor.png',
    text: "Sou um Desenvolvedor Back-End movido pela mesma energia elétrica que define um verdadeiro herói da velocidade. Enquanto muitos veem apenas o que está na superfície, é nos bastidores que a verdadeira força acontece — e é exatamente ali que eu atuo.",
  },
  {
    id: 2,
    name: 'roberto dourado',
    job: 'web designer',
    img: './images/beto.png',
    text: 'Sou um Web Designer inspirado na energia e velocidade do Flash. Assim como o herói mais rápido do mundo, acredito que a agilidade faz toda a diferença — tanto na ação quanto na criação digital. Meu trabalho é transformar ideias em experiências rápidas, modernas e impactantes, criando sites que carregam com velocidade, têm design marcante e oferecem navegação fluida.',
  },
  {
    id: 3,
    name: 'sthefany da cruz',
    job: 'Front-end Developer',
    img: './images/tete.png',
    text: 'Sou Desenvolvedora Front-End e acredito que cada interface deve ser tão poderosa quanto uma heroína em pleno voo. Meu trabalho é transformar ideias em experiências visuais envolventes, modernas e funcionais, criando aplicações que não apenas funcionam — mas encantam.',
  },
];
// select items
const img = document.getElementById('person-img');
const author = document.getElementById('author');
const job = document.getElementById('job');
const info = document.getElementById('info');

const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const randomBtn = document.querySelector('.random-btn');

// set starting item
let currentItem = 0;

// load initial item
window.addEventListener('DOMContentLoaded', function () {
  const item = reviews[currentItem];
  img.src = item.img;
  author.textContent = item.name;
  job.textContent = item.job;
  info.textContent = item.text;
});

// show person based on item
function showPerson(person) {
  const item = reviews[person];
  img.src = item.img;
  author.textContent = item.name;
  job.textContent = item.job;
  info.textContent = item.text;
}
// show next person
nextBtn.addEventListener('click', function () {
  currentItem++;
  if (currentItem > reviews.length - 1) {
    currentItem = 0;
  }
  showPerson(currentItem);
});
// show prev person
prevBtn.addEventListener('click', function () {
  currentItem--;
  if (currentItem < 0) {
    currentItem = reviews.length - 1;
  }
  showPerson(currentItem);
});
// show random person
randomBtn.addEventListener('click', function () {
  console.log('hello');

  currentItem = Math.floor(Math.random() * reviews.length);
  showPerson(currentItem);
});
