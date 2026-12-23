// ==========================================================
// main script
// ==========================================================

// 1. Find the element in the HTML that has id="year".
//    document.querySelector uses the same selectors as CSS ("#" = id).
const yearElement = document.querySelector("#year");

// 2. Ask JavaScript for today's date and take just the year (e.g. 2026).
const currentYear = new Date().getFullYear();

// 3. Put that year inside the element as text.
yearElement.textContent = currentYear;


// ------------------ Gallery -------------------------

const paintings = [
    { title: "Cottage on the Hill", image: "images/sample-painting.jpg", alt: "Cottage in a meadow", story: "A quiet home at the end of a summer path.", forSale: true,  price: 120 },
    { title: "Painting Two",        image: "images/sample-painting.jpg", alt: "Cottage in a meadow", story: "Story coming soon.",                         forSale: false, price: 0 },
    { title: "Painting Three",      image: "images/sample-painting.jpg", alt: "Cottage in a meadow", story: "Story coming soon.",                         forSale: true,  price: 95 },
];

// 2. find the empty gallery box.
const gallery = document.querySelector(".gallery-grid");

// for each painting, build a card and add it to the box
paintings.forEach(function(painting) {
    gallery.innerHTML += `
        <article class="art-card">
            <img src="${painting.image}" alt="${painting.alt}">
            <h3>${painting.title}</h3>
            <p>${painting.story}</p>
        </article>
    `;
});


// ------------------ Popup ------------------------- 

const modal = document.querySelector("#painting-modal");
const cards = document.querySelectorAll("#gallery .art-card");

// 1. Click a card → fill the popup with that painting → open it
cards.forEach(function (card, index) {
    card.addEventListener("click", function () {
        const painting = paintings[index];
        document.querySelector("#modal-img").src = painting.image;
        document.querySelector("#modal-img").alt = painting.alt;
        document.querySelector("#modal-title").textContent = painting.title;
        document.querySelector("#modal-story").textContent = painting.story;
        modal.showModal();
    });
});

// 2. Click ✕ → close
document.querySelector("#modal-close").addEventListener("click", function () {
    modal.close();
});

// 3. Click the dark area outside → close
modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.close();
    }
});

// ------------------ Shop -------------------------
const shop = document.querySelector("#shop-grid");
const myEmail = "itsheli.art@gmail.com";   // 👈 put your email here

paintings.forEach(function (painting) {
    if (painting.forSale) {
        const subject = encodeURIComponent("I'd like to buy: " + painting.title);
        shop.innerHTML += `
            <article class="art-card">
                <img src="${painting.image}" alt="${painting.alt}">
                <h3>${painting.title}</h3>
                <p class="price">$${painting.price}</p>
                <a class="button" href="mailto:${myEmail}?subject=${subject}">Request to buy</a>
            </article>
        `;
    }
});