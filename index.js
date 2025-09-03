const usersHTML = document.querySelector(".users");

const PizzaHtml = document.querySelector(".Pizzas");

const usersArray = [
  {
    id: 1,
    name: "Nazbyike",
  },
  {
    id: 2,
    name: "Umar",
  },
  {
    id: 3,
    name: "Akmat",
  },
  {
    id: 4,
    name: "Amir",
  },
  {
    id: 5,
    name: "Artur",
  },
  {
    id: 6,
    name: "Nurel",
  },
];

//console.log(usersArray);

function renderUsers(users) {
  return users.map((user) => {
    const checkCIsEvenUsers = user.id % 2 === 0 ? "even" : "odd";
    return `
            <li class="user ${checkCIsEvenUsers}">${user.name}</li>
        `;
  });
}

let renderHTML = renderUsers(usersArray);

usersHTML.innerHTML = renderHTML.join("");

let pizzasArray = [
    {
        id: 1,
        title: "Песто и Креветка",
        ing: "30 см, традиционное тесто, 630 г Креветки, моцарелла, томаты , шампиьоны , соус песто, итальянские травы , томатный соус",
        image:"https://media.dodostatic.net/image/r:584x584/0196fc98404e73e6b8c1d543e86705f9.avif",
        price: 595,
    },
    {
        id: 2,
        title: "Креветки со сладким чили",
        ing: "30 см, традиционное тесто, 630 г Креветки , ананасы , соус сладкий чили, перец сладкий , моцарелла, соус альфредо",
        image:"https://media.dodostatic.net/image/r:584x584/0197310b1f9d7211a4311ec36dc54d19.avif",
        price: 595,
    },
    {
        id: 3,
        title: "Пикантные колбаски",
        ing: "30 см, традиционное тесто, 530 г Классические колбаски, лук красный, моцарелла, фирменный томатный соус",
        image:"https://media.dodostatic.net/image/r:584x584/0198cc26b1c776668f088e071d002fa3.avif",
        price: 415,
    },
    {
        id: 4,
        title: "Чесночный цыпленок",
        ing: "30 см, традиционное тесто, 510 г Цыпленок, чеснок, томаты, моцарелла, фирменный соус альфредо",
        image:"https://media.dodostatic.net/image/r:584x584/0198cc26b1c776668f088e071d002fa3.avif",
        price: 415,
    },
];

function renderPizza(pizzas) {
  return pizzas.map((pizza) => {
    return `
            <li class="pizza">
              <img class="img" src="${pizza.image}" alt="pizza image" />
              <h2 class=title>${pizza.title}</h2>
              <p class="ipn">${pizza.ing}</p>
              <div class="pizza-bottom">
                <span class="price">от${pizza.price} сом</span>
                <button class"button">Выбрать</button>
              </div>
            </li>
        `;
  });
};

let renderPizzaHTML = renderPizza(pizzasArray);

usersHTML.innerHTML = renderPizzaHTML.join("");