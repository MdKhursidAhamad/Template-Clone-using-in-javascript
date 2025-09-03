let productitem = [
    {
        "id": 1,
        "name": "Laptop",
        "category": "Computers",
        "price": 999.99,
        "actualprice": 2999.99,
        "stock": 60,
        "description": "md khursid shaikg",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQykzoZeCE0p7LeuyHnLYCdPP2jju9d5PaMeA&s"

    },
    {
        "id": 2,
        "name": "Laptop",
        "category": "Computers",
        "price": 999.99,
        "stock": 60,
        "description": "md khursid shaikg",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQykzoZeCE0p7LeuyHnLYCdPP2jju9d5PaMeA&s"

    },
    {
        "id": 3,
        "name": "Laptop",
        "category": "Computers",
        "price": 999.99,
        "stock": 60,
        "description": "md khursid shaikg",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQykzoZeCE0p7LeuyHnLYCdPP2jju9d5PaMeA&s"

    },
    {
        "id": 4,
        "name": "Laptop",
        "category": "Computers",
        "price": 999.99,
        "stock": 60,
        "description": "md khursid shaikg",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQykzoZeCE0p7LeuyHnLYCdPP2jju9d5PaMeA&s"

    },
    {
        "id": 5,
        "name": "Laptop",
        "category": "Computers",
        "price": 999.99,
        "stock": 60,
        "description": "md khursid shaikg",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQykzoZeCE0p7LeuyHnLYCdPP2jju9d5PaMeA&s"

    },
    {
        "id": 6,
        "name": "Laptop",
        "category": "Computers",
        "price": 999.99,
        "stock": 60,
        "description": "md khursid shaikg",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQykzoZeCE0p7LeuyHnLYCdPP2jju9d5PaMeA&s"

    }
]
console.log(productitem);
const template = document.getElementById("product-template");
const container = document.querySelector(".product-container");

// 2. Array ke through loop chalao
productitem.forEach((product) => {
    // Template clone karo
    const clone = template.content.cloneNode(true);

    // Data insert karo
    clone.querySelector(".span-category").textContent = product.category;
    clone.querySelector(".productimage").src = product.image;
    clone.querySelector(".productimage").alt = product.name;
    clone.querySelector(".product-name").textContent = product.name;
    clone.querySelector(".description").textContent = product.description;
    clone.querySelector(".product-price").textContent = `₹${product.price}`;
    clone.querySelector(".product-stock").textContent = product.stock;
    clone.querySelector(".product-actual-price").textContent = product.actualprice;

    // Clone ko container me append karo
    container.appendChild(clone);
});