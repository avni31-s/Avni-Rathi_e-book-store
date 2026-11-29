// List of books available in the shop
var books = [
  { id: 1, name: "Introduction to Algorithms", price: 850 },
  { id: 2, name: "Clean Code", price: 600 },
  { id: 3, name: "Database System Concepts", price: 720 },
  { id: 4, name: "Computer Networks", price: 680 },
  { id: 5, name: "Let Us C", price: 350 },
  { id: 6, name: "Operating System Concepts", price: 790 },
  { id: 7, name: "Data Structures Through C", price: 420 },
  { id: 8, name: "Python Crash Course", price: 550 }
];

// The cart starts empty. Each item is { id, name, price, quantity }
var cart = [];

// Add a book to the cart
function addToCart(bookId) {
  // If the book is already in the cart, increase its quantity
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === bookId) {
      cart[i].quantity = cart[i].quantity + 1;
      updateCart();
      showMessage(cart[i].name + " quantity increased");
      return;
    }
  }

  // Otherwise add it as a new item
  for (var j = 0; j < books.length; j++) {
    if (books[j].id === bookId) {
      cart.push({ id: books[j].id, name: books[j].name, price: books[j].price, quantity: 1 });
      updateCart();
      showMessage(books[j].name + " added to cart");
      return;
    }
  }
}

// Increase or decrease the quantity of a book (change is +1 or -1)
function changeQuantity(bookId, change) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === bookId) {
      cart[i].quantity = cart[i].quantity + change;

      // If quantity reaches 0, remove the book
      if (cart[i].quantity <= 0) {
        cart.splice(i, 1);
      }
      break;
    }
  }
  updateCart();
}

// Remove a book completely from the cart
function removeFromCart(bookId) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === bookId) {
      cart.splice(i, 1);
      break;
    }
  }
  updateCart();
}

// Remove all books from the cart
function clearCart() {
  cart = [];
  updateCart();
}

// Redraw the cart and recalculate the total
function updateCart() {
  var list = document.getElementById("cart-items");
  var emptyMessage = document.getElementById("empty-message");

  list.innerHTML = "";
  var total = 0;
  var itemCount = 0;

  for (var i = 0; i < cart.length; i++) {
    var lineTotal = cart[i].price * cart[i].quantity;
    total = total + lineTotal;
    itemCount = itemCount + cart[i].quantity;

    var item = document.createElement("li");
    item.innerHTML =
      "<div class='cart-name'>" + cart[i].name + "</div>" +
      "<div class='cart-row'>" +
        "<span class='qty-box'>" +
          "<button class='qty-btn' onclick='changeQuantity(" + cart[i].id + ", -1)'>-</button>" +
          "<span class='qty'>" + cart[i].quantity + "</span>" +
          "<button class='qty-btn' onclick='changeQuantity(" + cart[i].id + ", 1)'>+</button>" +
        "</span>" +
        "<span class='line-total'>₹" + lineTotal + "</span>" +
        "<button class='remove-btn' onclick='removeFromCart(" + cart[i].id + ")'>Remove</button>" +
      "</div>";
    list.appendChild(item);
  }

  document.getElementById("total-price").textContent = total;
  document.getElementById("items-total").textContent = itemCount;
  document.getElementById("cart-count").textContent = itemCount;

  // Show the empty message only when the cart has no books
  if (cart.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }
}

// Search books by name or author
function searchBooks() {
  var text = document.getElementById("search-box").value.toLowerCase();
  var cards = document.getElementsByClassName("book");
  var found = 0;

  for (var i = 0; i < cards.length; i++) {
    var cardText = cards[i].textContent.toLowerCase();
    if (cardText.indexOf(text) !== -1) {
      cards[i].style.display = "block";
      found = found + 1;
    } else {
      cards[i].style.display = "none";
    }
  }

  var noResults = document.getElementById("no-results");
  if (found === 0) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }
}

// Show a small message at the bottom of the screen for 2 seconds
var toastTimer;
function showMessage(text) {
  var toast = document.getElementById("toast");
  toast.textContent = text;
  toast.style.opacity = "1";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.style.opacity = "0";
  }, 2000);
}

// Show the correct state when the page first loads
updateCart();
