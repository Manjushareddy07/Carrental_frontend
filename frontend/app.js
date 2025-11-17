
const cars = [
    { id: 1, name: "Honda City", price: 2000 },
    { id: 2, name: "Maruti Swift", price: 1500 },
    { id: 3, name: "Hyundai Creta", price: 2500 },
];

const listContainer = document.getElementById("car-list");

cars.forEach(car => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <h3>${car.name}</h3>
        <p>Price per day: ₹${car.price}</p>
        <button class="button">Book Now</button>
    `;
    listContainer.appendChild(card);
});
