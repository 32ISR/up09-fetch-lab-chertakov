//alert(123);

const BASE_URL="https://strapi.kitek-pg.ru";
const API_URL= `${BASE_URL}/api/shayrma-yas?populate=*`;
const API_TOKEN = "0b85c36de04bad0a170a92210b0c506312d26e38261281f1a5ea3fb4c1a0852720d0d016cd48e0ee49630cbfaafa1c000c0ee4c868a5ab29568717a56165ee0e34992be53ec1bcd61d3dbeb89e9aad159ac616e4fc6463e590fe1889548f13ac3f99fec6beddd6915cd501a640da1728dc525fe0a010fac195a13d7d9837b933";

const statusEl = document.querySelector("#status");
const cardsEl = document.querySelector("#cards");

async function loadDishes()
{
    try {
        statusEl.textContent = "Загрузка...";

        const res = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`
            }
        });

        if (!res.ok) {
            throw new Error(`Ошибка запроса: ${res.status}`)
        }

        const data = await res.json();
        console.log(data);

        cardsEl.innerHTML = data.data.map(createCard).join('');
        statusEl.textContent = "";
    } catch (error) {
        console.error(error);
        statusEl.textContent = `Не удалось загрузить данные: ${error.message}`;
        statusEl.classList.add(`status--error`);
    }
}

loadDishes();

//funcs

function createCard(item)
{
    return `<article class="card">
                    <img class="card__image" src="${BASE_URL}/uploads/${item.image}" alt="${item.title}" />
                    <div class="card__body">
                        <h2 class="card__title">${item.title}</h2>
                        <p class="card__text">${item.desc}</p>
                        <span class="card__source">Состав:
                        ${item.withMeat ? 'С мясом' : 'Без мяса'},
                        ${item.withVegetables ? 'c овощами' : 'без овощей'} и 
                        ${item.withSauce ? 'с соусом' : 'без соуса'}</span>
                        <div class="card__footer">
                            <span class="card__price">${item.price} ₽</span>
                        </div>
                    </div>
                </article>
            `;
}