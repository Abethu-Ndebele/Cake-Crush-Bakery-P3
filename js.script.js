// ==================================================
// PART 3 – COMPLETE JAVASCRIPT FILE
// Project: Cake Crush Bakery Website
// Includes: Accordion, Lightbox, Products Search, 
// Form Validation, Google Maps, Shopping Cart
// ==================================================

document.addEventListener('DOMContentLoaded', function () {

  // ==================================================
  // 1. ACCORDION (FAQ SECTION – about.html)
  // ==================================================
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', function () {
      this.nextElementSibling.classList.toggle('active');
    });
  });


  
  const galleryImages = document.querySelectorAll('.gallery-img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.close-lightbox');

  if (galleryImages.length > 0 && lightbox) {
    galleryImages.forEach(img => {
      img.addEventListener('click', function () {
        lightbox.style.display = 'block';
        lightboxImg.src = this.dataset.full;
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        lightbox.style.display = 'none';
      });
    }

    // Close when clicking outside image
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        lightbox.style.display = 'none';
      }
    });
  }


 
  const productList = [
    {
      name: "Chocolate Delight",
      price: 250,
      desc: "Rich chocolate cake with smooth ganache filling",
      image: "images/cake1.jpg"
    },
    {
      name: "Vanilla Dream",
      price: 220,
      desc: "Light vanilla sponge with creamy buttercream",
      image: "images/cake2.jpg"
    },
    {
      name: "Red Velvet Classic",
      price: 280,
      desc: "Soft red velvet with cream cheese frosting",
      image: "images/cake3.jpg"
    },
    {
      name: "Wedding Elegance",
      price: 850,
      desc: "3-tier white cake with sugar flowers",
      image: "images/cake4.jpg"
    },
    {
      name: "Birthday Fun",
      price: 190,
      desc: "Colourful sponge with sprinkles and candles",
      image: "images/cake5.jpg"
    }
  ];

  const productsContainer = document.getElementById('products-container');
  const searchInput = document.getElementById('search');

  function displayProducts(filterText = "") {
    if (!productsContainer) return;

    productsContainer.innerHTML = "";
    const filtered = productList.filter(item =>
      item.name.toLowerCase().includes(filterText.toLowerCase()) ||
      item.desc.toLowerCase().includes(filterText.toLowerCase())
    );

    filtered.forEach(product => {
      const productCard = document.createElement('div');
      productCard.className = 'product-card fade-in';
      productCard.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <p class="price">R${product.price.toFixed(2)}</p>
        <button class="add-to-cart-btn" data-name="${product.name}" data-price="${product.price}">
          Add to Cart 🛒
        </button>
      `;
      productsContainer.appendChild(productCard);
    });

    
    bindAddToCartButtons();
  }

 
  if (productsContainer) displayProducts();

 
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      displayProducts(this.value);
    });
  }


  // ==================================================
  // 4. SHOPPING CART FUNCTIONALITY
  // ==================================================
  let cart = [];
  const cartCountEl = document.getElementById('cart-count');
  const cartItemsEl = document.getElementById('cart-items');
  const cartTotalEl = document.getElementById('cart-total');

  function bindAddToCartButtons() {
    const addButtons = document.querySelectorAll('.add-to-cart-btn');
    addButtons.forEach(btn => {
      btn.addEventListener('click', function () {
        const name = this.getAttribute('data-name');
        const price = parseFloat(this.getAttribute('data-price'));
        addToCart(name, price);
      });
    });
  }

  function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    updateCartDisplay();
    alert(`${name} added to cart!`);
  }

  function updateCartDisplay() {
    if (!cartCountEl || !cartItemsEl || !cartTotalEl) return;

    // Update total items count
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = totalItems;

    // Update items list
    cartItemsEl.innerHTML = "";
    let totalPrice = 0;
    cart.forEach((item, index) => {
      totalPrice += item.price * item.qty;
      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <span>${item.qty}x ${item.name}</span>
        <span>R${(item.price * item.qty).toFixed(2)} 
        <button class="remove-item" data-index="${index}">×</button></span>
      `;
      cartItemsEl.appendChild(itemEl);
    });

    // Update total price
    cartTotalEl.textContent = `Total: R${totalPrice.toFixed(2)}`;

    // Remove item buttons
    document.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', function () {
        const idx = parseInt(this.getAttribute('data-index'));
        cart.splice(idx, 1);
        updateCartDisplay();
      });
    });
  }


  // ==================================================
  // 5. FORM VALIDATION
  // ==================================================

  // --- Enquiry Form ---
  const enquiryForm = document.getElementById('enquiryForm');
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', function (e) {
      const phoneInput = this.phone.value.trim();
      const phoneRegex = /^[0-9]{10}$/; // 10-digit South African number

      if (!phoneRegex.test(phoneInput)) {
        alert("❌ Please enter a valid 10-digit phone number (e.g. 0821234567)");
        e.preventDefault();
        return false;
      }

      alert("✅ Thank you! Your enquiry has been sent. We will reply within 24 hours.");
    });
  }

  // --- Contact Form ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      const emailInput = this.email.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(emailInput)) {
        alert("❌ Please enter a valid email address");
        e.preventDefault();
        return false;
      }

      alert("✅ Message sent successfully! We’ll get back to you soon.");
    });
  }

}); // --- END OF DOMContentLoaded ---


// ==================================================
// 6. GOOGLE MAPS (contact.html)
// ==================================================
function initMap() {
  const mapElement = document.getElementById('map');
  if (!mapElement) return;

  // Cake Crush Bakery location (Johannesburg)
  const bakeryLocation = { lat: -26.2041, lng: 28.0473 };

  const map = new google.maps.Map(mapElement, {
    zoom: 15,
    center: bakeryLocation
  });

  new google.maps.Marker({
    position: bakeryLocation,
    map: map,
    title: 'Cake Crush Bakery'
  });
}