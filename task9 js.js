const productsContainer = document.querySelector(".products");
const stats = document.querySelector(".stats");
const errorDiv = document.querySelector(".error");
const finalDiv = document.querySelector(".final");

fetch("https://fakestoreapi.com/products")
.then((response) => response.json())
.then((products) => {

    stats.textContent = `Total Products: ${products.length}`;

    products.forEach((product) => {

        const card = document.createElement("div");
        card.setAttribute("class", "card");

        const image = document.createElement("img");
        image.setAttribute("src", product.image);

        const title = document.createElement("h3");
        title.textContent =
            product.title.length > 30
            ? product.title.slice(0, 30) + "..."
            : product.title;

        const price = document.createElement("p");
        price.textContent = `Price: $${product.price}`;

        const category = document.createElement("p");
        category.textContent = `Category: ${product.category}`;

        const description = document.createElement("p");
        description.textContent =
            product.description.length > 50
            ? product.description.slice(0, 50) + "..."
            : product.description;

        const tag = document.createElement("span");
        tag.setAttribute(
            "class",
            product.price > 100 ? "tag expensive" : "tag budget"
        );

        tag.textContent =
            product.price > 100
            ? "Expensive Product"
            : "Budget Product";

        const priceBtn = document.createElement("button");
        priceBtn.textContent = "Show Price";

        priceBtn.addEventListener("click", () => {
            alert(product.price);
        });

        const categoryBtn = document.createElement("button");
        categoryBtn.textContent = "Show Category";

        categoryBtn.addEventListener("click", () => {
            alert(product.category);
        });

        const detailsBtn = document.createElement("button");
        detailsBtn.textContent = "View Details";

        detailsBtn.addEventListener("click", () => {
            alert(
                `Title: ${product.title}\nPrice: $${product.price}\nCategory: ${product.category}`
            );
        });

        card.append(
            image,
            title,
            price,
            category,
            description,
            tag,
            priceBtn,
            categoryBtn,
            detailsBtn
        );

        productsContainer.append(card);
    });
})
.catch((error) => {

    errorDiv.textContent = "Something Went Wrong";

    errorDiv.style.backgroundColor = "red";
    errorDiv.style.color = "white";
    errorDiv.style.textAlign = "center";
    errorDiv.style.padding = "10px";
})
.finally(() => {
    finalDiv.textContent = "API Request Completed Successfully";
});