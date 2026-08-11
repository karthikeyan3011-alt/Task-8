// TASK 1 — Product Cards

fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {

        let container = document.querySelector(".api");

        data.forEach(c => {

            let card = document.createElement("div");

            card.innerHTML = `
                <h2>${c.title}</h2>
                <img src="${c.image}" width="150">
                <p>Price: $${c.price}</p>
                <p>Category: ${c.category}</p>
                <p>Rating: ${c.rating.rate}</p>
            `;

            container.append(card);
        });

    });

  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {

        let container = document.querySelector(".api");

        data.forEach(c => {

            let product = document.createElement("div");

            product.innerHTML = `
                <h3>Title: ${c.title}</h3>
                <p>Description: ${c.description.slice(0, 50)}</p>
                <p>Price: $${c.price}</p>
            `;

            container.append(product);
        });

    });  


//  TASK 3 — Product List


fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {

        let container = document.querySelector(".api");

        data.forEach(c => {

            let product = document.createElement("div");

            product.innerHTML = `
                <p>Product: ${c.title}</p>
                <p>Price: $${c.price}</p>
                <p>Category: ${c.category}</p>
                <img src="${c.image}" width="150">
            `;

            container.append(product);
        });

    });


// TASK 4 — Product Image Gallery

fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {

        let container = document.querySelector(".api");

        data.forEach(c => {

            let image = document.createElement("img");

            image.src = c.image;
            image.width = 150;

            container.append(image);
        });

    });

// TASK 5 — Category Display

fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {

        let container = document.querySelector(".api");

        data.forEach(c => {

            let product = document.createElement("div");

            product.innerHTML = `
                <p>Title: ${c.title}</p>
                <p>Category: ${c.category}</p>
                <p>Price: $${c.price}</p>
            `;

            container.append(product);
        });

    });


// TASK 6 — Product Details Card


fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {

        let container = document.querySelector(".api");

        data.forEach(c => {

            let card = document.createElement("div");

            card.innerHTML = `
                <hr>

                <h2>${c.title}</h2>

                <img src="${c.image}" width="150">

                <p>Description: ${c.description}</p>

                <p>Category: ${c.category}</p>

                <p>Price: $${c.price}</p>

                <p>Rating: ${c.rating.rate}</p>

                <hr>
            `;

            container.append(card);
        });

    });

    // Task 7 — Rating Details

    fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {

        let container = document.querySelector(".api");

        data.forEach(c => {

            let product = document.createElement("div");

            product.innerHTML = `
                <p>Product: ${c.title}</p>
                <p>Rating: ${c.rating.rate}</p>
                <p>Reviews: ${c.rating.count}</p>
            `;

            container.append(product);
        });

    });


// TASK 8 — First 20 Characters

fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {

        let container = document.querySelector(".api");

        data.forEach(c => {

            let product = document.createElement("div");

            product.innerHTML = `
                <p>Title: ${c.title}</p>
                <p>Description: ${c.description.slice(0, 20)}</p>
            `;

            container.append(product);
        });

    });


// Task 9 — Change Button Content

fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {

        let container = document.querySelector(".api");

        data.forEach(c => {

            let card = document.createElement("div");

            card.innerHTML = `
                <h2>${c.title}</h2>
                <img src="${c.image}" width="150">
                <button>Buy for $${c.price}</button>
            `;

            container.append(card);
        });

    });



//  Task 10 — Complete Product Card 

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {

        let container = document.querySelector(".api");

        data.forEach(c => {

            let card = document.createElement("div");

            card.innerHTML = `
                <hr>

                <img src="${c.image}" width="200">

                <h2>Title: ${c.title}</h2>

                <p>Category: ${c.category}</p>

                <p>
                    Description:
                    ${c.description}
                </p>

                <p>Price: $${c.price}</p>

                <p>Rating: ${c.rating.rate}</p>

                <p>Reviews: ${c.rating.count}</p>

                <button>BUY NOW</button>

                <hr>
            `;

            container.append(card);
        });

    });