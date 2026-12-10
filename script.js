let products= [
  // Декор для ёлки и комнаты
  {
    id:1,
    name:"Стеклянные ёлочные игрушки",
    price:2000,
    category:"Декор для ёлки и комнаты",
    rating:4,
    inStock:true
  },
  {
    id:2,
    name:"Верхушки и наконечники",
    price:850,
    category:"Декор для ёлки и комнаты",
    rating:3,
    inStock:true
  },
  {
    id:3,
    name:"Хвойные ветки и веники",
    price:1400,
    category:"Декор для ёлки и комнаты",
    rating:5,
    inStock:true
  },
  {
    id:4,
    name:"Подсвечники и фонарики",
    price:1100,
    category:"Декор для ёлки и комнаты",
    rating:2,
    inStock:true
  },
  // Зимний стол
  {
    id:5,
    name:"Праздичные скатерти и дорожки ",
    price:1600,
    category:"Зимний стол",
    rating:3,
    inStock:true
  },
  {
    id:6,
    name:"Сервиз ",
    price:16000,
    category:"Зимний стол",
    rating:5,
    inStock:false
  },
  {
    id:7,
    name:"Тарелки со снеговиком",
    price:10000,
    category:"Зимний стол",
    rating:5,
    inStock:false
  },
  {
    id:8,
    name:"Салфетки в зимней тематике",
    price:600,
    category:"Зимний стол",
    rating:3,
    inStock:true
  },
  // Вкусные подарки
  {
    id:9,
    name:"Имбирные пряники и печенья",
    price:900,
    category:"Вкусные подарки",
    rating:5,
    inStock:true
  },
   {
    id:10,
    name:"Зимнии чаи и какао",
    price:1700,
    category:"Вкусные подарки",
    rating:5,
    inStock:true
  },
   {
    id:11,
    name:"Мед,варенье,орехи в банках",
    price:5000,
    category:"Вкусные подарки",
    rating:5,
    inStock:true
  },
   {
    id:12,
    name:"Шоколадные наборы ручной работы",
    price:3000,
    category:"Вкусные подарки",
    rating:4,
    inStock:true
  },
  // Уют и атмосфера 
  {
    id:13,
    name:"Шерстяные пледы",
    price:3600,
    category:"Уют и атмосфера",
    rating:4,
    inStock:true
  },
  {
    id:14,
    name:"Аромотические свечи с хвоей",
    price:850,
    category:"Уют и атмосфера",
    rating:5,
    inStock:false
  },
  {
    id:15,
    name:"Вязанные носки и варежки",
    price:1660,
    category:"Уют и атмосфера",
    rating:3,
    inStock:true
  },
  {
    id:16,
    name:"Бумага,ленты,бирки для упаковки",
    price:7000,
    category:"Уют и атмосфера",
    rating:5,
    inStock:true
  },
];
// function showProducts(){
//   products.forEach(function(product){
//     console.log(`${product.name} — ${product.price}`);
//   })
// }
// showProducts();
function chowProductsWithFor1(){
  for(let i = 0; i< products.length; i++){
    let product = products[i];
    console.log(`${product.name} — ${product.price} — ${product.category}`)
  }
}
chowProductsWithFor1();

// function showCheapProducts(){
//   let cheapProducts = products.filter(function(product){
//     return product.price < 2000;
//   });
//   console.log(cheapProducts);
// }
// showCheapProducts();

// function getProductNames(){
//   let names = products.map(function(product){
// return product.name;
// });
// console.log(names);
// }
// getProductNames();

// function getDiscountPrices(){
//   let discountPrices = products.map(function(product){
//     return Math.round(product.price * 0.9);
//   });
//   console.log(discountPrices);
// }
// getDiscountPrices();

// function sortProductByPrice(){
//   let sortedProducts =[...products].sort(function(a,b){
//     return a.price - b.price;
//   });
//   console.log(sortedProducts);
// }
// sortProductByPrice();

// function sortProductDescending(){
//   let sortedProducts =[...products].sort(function(a,b){
//     return b.price - a.price;
//   });
//   console.log(sortedProducts);
// }
// sortProductDescending();

// function getTotalPrice(){
//   let total = products.reduce(function(sum,product){
//     return sum + product.price;
//   }, 0);
//   console.log(total);
// }
// getTotalPrice();

// function countAvailablProduct(){
//   let availableProducts = products.filter(function(product){
// return product.inStock === true;
//   });
//   console.log(availableProducts.length); 
// }
// countAvailablProduct();

function countProducts(){
  let total = 0;
  let available = 0;
  for (let i = 0;i < products.length; i++){
    total++;
    if(products[i].inStock === true){
      available++;
    }
  }
  console.log("Всего товаров:",total)
  console.log("В наличии:", available);
}
countProducts();

function findProductById(id){
  for(let i = 0;i < products.length; i++){
    if(products[i].id === id){
      console.log(products[i])
      return;
    }
  }
  console.log("Товар не найден");
}
findProductById(7);

function findMinMaxPrice()
{
  let min = products[0];
  let max = products[0];
  for (let i = 1; i < products.length; i++)
  {
    if(products[i].price < min.price)
    {
      min = products[i];
    }
    if(products[i].price > max.price)
    {
      max = products[i];
    }
  }
  console.log("Самый дешевый товар:",min)
  console.log("Самый дорогой товар:",max)
}
findMinMaxPrice();

function getRating(rating){
  switch (rating) {
    case 1:
      return "Очень плохой";
    case 2:
      return "Плохой";
    case 3:
      return "Средний";
    case 4:
      return "Хороший";
    case 5:
      return "Отличный";
  }
}
console.log(getRating(5));

function showCategory(categoryName) {
  const foundProducts = [];

  for (let i = 0; i < products.length; i++) {
    if (products[i].category === categoryName) {
      foundProducts.push(products[i]);
    }
  }

  console.log("Товары с нужной категорией:", foundProducts);
  return foundProducts;
}

showCategory("Зимний стол");

function filterByPrice(minPrice, maxPrice){
  let result = products.filter(function(product){
    return product.price >= minPrice && product.price <= maxPrice;
  });
  console.log(result);
}
filterByPrice(500, 1000);

function showAvailableProducts() {
  const availableProducts = [];

  for (let i = 0; i < products.length; i++) {
    if (products[i].inStock === true) {
      availableProducts.push(products[i]);
    }
  }

  console.log(availableProducts);
  return availableProducts;
}

showAvailableProducts();

function poisckPoName(searchText){
  let result = products.filter(function(product){
    return product.name.toLowerCase().includes(searchText.toLowerCase());
});
  console.log(result);
}
poisckPoName("свечи");

function poiskRating(minRaiting){
  let result = products.find(function(product){
return product.rating > minRaiting;
  });
  console.log(result);
}
poiskRating(3);

function sortirovkaPrace(direction){
  let sortedProducts = [...products].sort(function(a,b){
    if (direction === "asc"){
    return a.price - b.price;
    }else{
      return b.price - a.price;
    }
  });
  console.log(sortedProducts);
}
sortirovkaPrace("asc");

function sortAlhavit(){
  let sortedProducts =[...products].sort(function(a,b){
    return a.name.localeCompare(b.name);
  });
  console.log(sortedProducts);
}
 sortAlhavit();

 function massivStrok(){
  let result = products.map(function(product){
    return `${product.name} — ${product.price} руб.`;
  });
  console.log(result);
 }
 massivStrok();

 function scidca(percent){
  let discountProducts = products.map(function(product){
    return{
    ...product,
    price: Math.round(product.price *(1-percent / 100))
  };
  });
  console.log(discountProducts);
 }
 scidca(10);

 function obhaiStoimost(){
  let total = products.reduce(function(sum,product){
    return sum + product.price;
  },0);
  console.log ("Общая стоимость:",total,"руб.");
 }
 obhaiStoimost();

 function getAveragePriceAndRating(){
  let totalPrice = products.reduce(function(sum, product){
    return sum + product.price;
  }, 0);

  let totalRating = products.reduce(function(sum, product){
    return sum + product.rating;
  }, 0);

  let averagePrice = totalPrice / products.length;
  let averageRating = totalRating / products.length;

  console.log("Средняя цена:", averagePrice);
  console.log("Средний рейтинг:", averageRating);
}

getAveragePriceAndRating();

function groupByCategory(){
  let result = products.reduce(function(groups, product){
    let category = product.category;

    if(!groups[category]){
      groups[category] = [];
    }

    groups[category].push(product);

    return groups;
  }, {});

  console.log(result);
}

groupByCategory();

function getAvailableByCategory(categoryName){
  let result = products
    .filter(function(product){
      return product.category === categoryName;
    })
    .filter(function(product){
      return product.inStock === true;
    })
    .sort(function(a, b){
      return a.price - b.price;
    });

  console.log(result);
}

getAvailableByCategory("Зимний стол");

function createShowcase(categoryName, count){
  let result = products
    .filter(function(product){
      return product.category === categoryName;
    })
    .sort(function(a, b){
      return b.rating - a.rating;
    })
    .slice(0, count)
    .map(function(product){
      return `${product.name} — ${product.price} руб. — ★${product.rating}`;
    });

  console.log(result);
}

createShowcase("Зимний стол", 3);

function getCatalogStatistics(){
  let total = products.length;

  let available = products.filter(function(product){
    return product.inStock === true;
  }).length;

  let totalPrice = products.reduce(function(sum, product){
    return sum + product.price;
  }, 0);

  let averagePrice = totalPrice / total;

  let prices = [...products].sort(function(a, b){
    return a.price - b.price;
  });

  let categories = [...new Set(products.map(function(product){
    return product.category;
  }))];

  let statistics = {
    totalProducts: total,
    availableProducts: available,
    totalCost: totalPrice,
    averagePrice: averagePrice,
    cheapestProduct: prices[0],
    mostExpensiveProduct: prices[prices.length - 1],
    categoryCount: categories.length
  };

  console.log(statistics);
}

getCatalogStatistics(); 


// Отображение и фильтрация каталога

function renderCatalog() {
    let container = document.getElementById("products-container");

    let searchText = document.getElementById("search-input").value.toLowerCase().trim();
    let category = document.getElementById("category-filter").value;
    let minPrice = document.getElementById("min-price").value;
    let maxPrice = document.getElementById("max-price").value;
    let rating = Number(document.getElementById("rating-filter").value);
    let stock = document.getElementById("stock-filter").value;
    let sort = document.getElementById("sort-filter").value;

    let result = products.filter(function(product) {
        let matchesName = product.name.toLowerCase().includes(searchText);

        let matchesCategory =
            category === "all" || product.category === category;

        let matchesMinPrice =
            minPrice === "" || product.price >= Number(minPrice);

        let matchesMaxPrice =
            maxPrice === "" || product.price <= Number(maxPrice);

        let matchesRating = product.rating >= rating;

        let matchesStock =
            stock === "all" ||
            product.inStock === (stock === "true");

        return matchesName &&
            matchesCategory &&
            matchesMinPrice &&
            matchesMaxPrice &&
            matchesRating &&
            matchesStock;
    });

    // Сортировка
    if (sort === "name-asc") {
        result.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    } else if (sort === "name-desc") {
        result.sort((a, b) => b.name.localeCompare(a.name, "ru"));
    } else if (sort === "cheap") {
        result.sort((a, b) => a.price - b.price);
    } else if (sort === "expensive") {
        result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
        result.sort((a, b) => b.rating - a.rating);
    }

    // Счётчик
    document.getElementById("products-count").textContent =
        "Найдено товаров: " + result.length + " из " + products.length;

    // Очистка каталога
    container.innerHTML = "";

    if (result.length === 0) {
        container.innerHTML =
            '<p class="empty-message">По вашему запросу ничего не найдено ❄</p>';
        return;
    }

    // Создание карточек
    result.forEach(function(product) {
        let icon = "🎄";

        if (product.category === "Зимний стол") {
            icon = "🍽️";
        } else if (product.category === "Вкусные подарки") {
            icon = "🎁";
        } else if (product.category === "Уют и атмосфера") {
            icon = "🕯️";
        }

        let stockText = product.inStock
            ? "В наличии"
            : "Нет в наличии";

        let card = `
            <div class="product-card">
                <div class="product-icon">${icon}</div>
                <h3>${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <p class="product-rating">⭐ ${product.rating} / 5</p>
                <div class="price">
                    ${product.price.toLocaleString("ru-RU")} ₽
                </div>
                <p class="stock ${product.inStock ? "available" : "unavailable"}">
                    ${stockText}
                </p>
            </div>
        `;

        container.innerHTML += card;
    });
}

// Настройки фильтров и сортировки

let onlyAvailable = false;
let nameDirection = "default";
let ratingDirection = false;

// Отображение каталога

function renderCatalog() {

    let container = document.getElementById("products-container");

    let searchText = document.getElementById("search-input").value.toLowerCase().trim();
    let category = document.getElementById("category-filter").value;
    let minPrice = document.getElementById("min-price").value;
    let maxPrice = document.getElementById("max-price").value;
    let rating = Number(document.getElementById("rating-filter").value);
    let priceSort = document.getElementById("price-sort").value;
    let discount = Number(document.getElementById("discount-input").value) || 0;

    // Фильтрация товаров

    let result = products.filter(function(product) {

        let matchesName = product.name.toLowerCase().includes(searchText);

        let matchesCategory =
            category === "all" || product.category === category;

        let matchesMinPrice =
            minPrice === "" || product.price >= Number(minPrice);

        let matchesMaxPrice =
            maxPrice === "" || product.price <= Number(maxPrice);

        let matchesRating = product.rating >= rating;

        let matchesStock =
            !onlyAvailable || product.inStock === true;

        return matchesName &&
            matchesCategory &&
            matchesMinPrice &&
            matchesMaxPrice &&
            matchesRating &&
            matchesStock;
    });



    result.sort(function(a, b) {

        // По рейтингу
        if (ratingDirection && a.rating !== b.rating) {
            return b.rating - a.rating;
        }

        // По названию
        if (nameDirection === "asc") {
            let comparison = a.name.localeCompare(b.name, "ru");

            if (comparison !== 0) {
                return comparison;
            }
        }

        if (nameDirection === "desc") {
            let comparison = b.name.localeCompare(a.name, "ru");

            if (comparison !== 0) {
                return comparison;
            }
        }

        // По цене
        if (priceSort === "cheap") {
            return a.price - b.price;
        }

        if (priceSort === "expensive") {
            return b.price - a.price;
        }

        return 0;
    });


    document.getElementById("products-count").textContent =
        "Найдено товаров: " + result.length + " из " + products.length;



    container.innerHTML = "";

    if (result.length === 0) {
        container.innerHTML =
            '<p class="empty-message">По вашему запросу ничего не найдено ❄</p>';

        return;
    }



    result.forEach(function(product) {

        let icon = "🎄︎";

        if (product.category === "Зимний стол") {
            icon = "🍽︎";
        } else if (product.category === "Вкусные подарки") {
            icon = "🎁︎";
        } else if (product.category === "Уют и атмосфера") {
            icon = "🕯";
        }

        let stockText = product.inStock
            ? "В наличии"
            : "Нет в наличии";

        let card = `
            <div class="product-card">

                <div class="product-icon">${icon}</div>

                <h3>${product.name}</h3>

                <p class="product-category">
                    ${product.category}
                </p>

                <p class="product-rating">
                    ⭐ ${product.rating}/5
                </p>

                <div class="price">
                      ${discount > 0 ? `
                          <span class="old-price">${product.price.toLocaleString("ru-RU")} ₽</span>
                          <span class="new-price">
                              ${Math.round(product.price * (1 - discount / 100)).toLocaleString("ru-RU")} ₽
                          </span>
                          <span class="discount-badge">−${discount}%</span>
                      ` : `${product.price.toLocaleString("ru-RU")} ₽`}
                </div>


                <p class="stock ${product.inStock ? "available" : "unavailable"}">
                    ${stockText}
                </p>

            </div>
        `;

        container.innerHTML += card;
    });
}



function updateButtons() {

    let nameButton = document.getElementById("name-sort");

    if (nameDirection === "asc") {
        nameButton.textContent = "А → Я ✓";
    } else if (nameDirection === "desc") {nameButton.textContent = "Я → А ✓";
    } else {
        nameButton.textContent = "А → Я";
    }

    document.getElementById("rating-sort").textContent =
        ratingDirection ? "✓ По рейтингу" : "По рейтингу";

    document.getElementById("stock-button").textContent =
        onlyAvailable ? "✓ Только в наличии" : "Только в наличии";
}

// Подключение фильтров

function connectFilters() {

    let filterIds = [
        "search-input",
        "category-filter",
        "min-price",
        "max-price",
        "rating-filter",
        "price-sort",
        "discount-input"
    ];

    filterIds.forEach(function(id) {

        let element = document.getElementById(id);

        element.addEventListener("input", renderCatalog);
        element.addEventListener("change", renderCatalog);

    });

    // Только товары в наличии

    document.getElementById("stock-button").addEventListener("click", function() {

        onlyAvailable = !onlyAvailable;

        updateButtons();
        renderCatalog();

    });

    // Сортировка по названию

    document.getElementById("name-sort").addEventListener("click", function() {

        if (nameDirection === "default") {
            nameDirection = "asc";
        } else if (nameDirection === "asc") {
            nameDirection = "desc";
        } else {
            nameDirection = "default";
        }

        updateButtons();
        renderCatalog();

    });

    // Сортировка по рейтингу

    document.getElementById("rating-sort").addEventListener("click", function() {

        ratingDirection = !ratingDirection;

        updateButtons();
        renderCatalog();

    });

    // Сброс всех фильтров

    document.getElementById("reset-filters").addEventListener("click", function() {

        document.getElementById("search-input").value = "";
        document.getElementById("category-filter").value = "all";
        document.getElementById("min-price").value = "";
        document.getElementById("max-price").value = "";
        document.getElementById("rating-filter").value = "0";
        document.getElementById("price-sort").value = "default";

        onlyAvailable = false;
        nameDirection = "default";
        ratingDirection = false;

        updateButtons();
        renderCatalog();

    });

    updateButtons();
    renderCatalog();
}

// Запуск каталога

connectFilters();

function updateStatistics() {
    // Всего товаров
    let total = products.length;

    // В наличии
    let available = products.filter(function(product) {
        return product.inStock === true;
    }).length;

    // Уникальные категории
    let categories = new Set(products.map(function(product) {
        return product.category;
    })).size;

    // Средний рейтинг
    let totalRating = products.reduce(function(sum, product) {
        return sum + product.rating;
    }, 0);

    let averageRating = total > 0
        ? (totalRating / total).toFixed(1)
        : "0.0";

    // Вывод в карточки
    document.getElementById("stat-total").textContent = total;
    document.getElementById("stat-available").textContent = available;
    document.getElementById("stat-categories").textContent = categories;
    document.getElementById("stat-rating").textContent = averageRating;
}

updateStatistics();
connectFilters();