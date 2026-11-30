const API_URL = "https://script.google.com/macros/s/AKfycbzoMgTwrBtd6WyKI1r7tYn7A_Ga7TQw5nL_ZLVE8a8qgdRZ0EL0KP8wdyiVi_Ay8b2B/exec";

document.addEventListener("DOMContentLoaded", () => {
    fetchProducts();
    setupChatbot();
});

async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        const products = await response.json();
        
        // Populate Featured on Homepage
        const featuredContainer = document.getElementById("featured-products");
        if (featuredContainer) {
            featuredContainer.innerHTML = products.slice(0, 3).map(p => createProductCard(p)).join('');
        }

        // Populate Products page
        const productListContainer = document.getElementById("product-list");
        if (productListContainer) {
            productListContainer.innerHTML = products.map(p => createProductCard(p)).join('');
        }
    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

function createProductCard(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <strong>${product.price}</strong><br><br>
            <button class="btn" onclick="checkout('${product.name}', '${product.price}')">Buy Now</button>
        </div>
    `;
}

// Secure Payment Simulation (Redirect / Gateway Hook)
function checkout(name, price) {
    alert(`Redirecting securely to payment gateway for ${name} (${price})...`);
    // Here you can integrate Stripe/GitHub Sponsors or redirect to a checkout link
}

// Simple Embedded AI Chatbot Simulator
function setupChatbot() {
    const input = document.getElementById("chat-input");
    if(!input) return;
    
    input.addEventListener("keypress", function(e) {
        if (e.key === 'Enter') {
            const query = input.value.toLowerCase();
            let reply = "I recommend our classic Midnight Velvet!";
            if(query.includes("fresh") || query.includes("citrus")) {
                reply = "Try Solaris Bloom! It features crisp citrus and jasmine notes.";
            } else if(query.includes("sweet") || query.includes("floral")) {
                reply = "Our Velvet Orchid scent has a rich, sweet floral profile.";
            }
            alert("AI Advisor: " + reply);
            input.value = "";
        }
    });
}
