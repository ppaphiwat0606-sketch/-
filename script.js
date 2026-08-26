// ========================================
// PIPI GRILLED CHICKEN
// Shopping Cart System
// ========================================


let cart = [];


// ========================================
// ADD TO CART
// ========================================

function addToCart(name, price) {

    const existingItem = cart.find(
        item => item.name === name
    );


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            name: name,

            price: price,

            quantity: 1

        });

    }


    updateCart();


    // เปิดตะกร้าอัตโนมัติ

    openCart();


    // Animation ปุ่มตะกร้า

    const cartButton =
        document.querySelector(".cart-button");

    cartButton.classList.add("cart-animation");


    setTimeout(() => {

        cartButton.classList.remove(
            "cart-animation"
        );

    }, 400);

}


// ========================================
// UPDATE CART
// ========================================

function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const cartTotal =
        document.getElementById("cart-total");


    let totalItems = 0;

    let totalPrice = 0;


    cart.forEach(item => {

        totalItems += item.quantity;

        totalPrice +=
            item.price * item.quantity;

    });


    cartCount.textContent = totalItems;

    cartTotal.textContent =
        totalPrice.toLocaleString("th-TH");


    // ถ้าไม่มีสินค้า

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty">
                🛒 ยังไม่มีสินค้าในตะกร้า
            </p>
        `;

        return;
    }


    cartItems.innerHTML = "";


    // แสดงสินค้า

    cart.forEach((item, index) => {

        const cartItem =
            document.createElement("div");

        cartItem.className = "cart-item";


        const subtotal =
            item.price * item.quantity;


        cartItem.innerHTML = `

            <div>

                <strong>
                    ${item.name}
                </strong>

                <br>

                <small>
                    ฿${item.price}
                    ×
                    ${item.quantity}
                </small>

            </div>


            <div>

                <strong>
                    ฿${subtotal}
                </strong>

                <button
                    onclick="removeItem(${index})"
                    title="ลบสินค้า"
                >
                    ×
                </button>

            </div>

        `;


        cartItems.appendChild(cartItem);

    });

}


// ========================================
// REMOVE ITEM
// ========================================

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// ========================================
// OPEN CART
// ========================================

function openCart() {

    document
        .getElementById("cart-overlay")
        .classList.add("active");

}


// ========================================
// CLOSE CART
// ========================================

function closeCart() {

    document
        .getElementById("cart-overlay")
        .classList.remove("active");

}


// ========================================
// CLOSE CART BY CLICKING OUTSIDE
// ========================================

function closeCartOutside(event) {

    if (
        event.target.id === "cart-overlay"
    ) {

        closeCart();

    }

}


// ========================================
// ORDER NOW
// ========================================

function orderNow() {

    document
        .getElementById("menu")
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ========================================
// CHECKOUT
// ========================================

function checkout() {

    if (cart.length === 0) {

        alert(
            "🛒 ยังไม่มีสินค้าในตะกร้า!"
        );

        return;

    }


    let total = 0;

    let orderText = "";


    cart.forEach(item => {

        const subtotal =
            item.price * item.quantity;

        total += subtotal;


        orderText +=
            `${item.name} x${item.quantity}\n`;

    });


    alert(

        "🔥 ขอบคุณที่สั่งซื้อจากร้านปิปิ!\n\n" +

        orderText +

        "\n💰 ยอดรวม ฿" +
        total.toLocaleString("th-TH") +

        "\n\n🍗 กำลังเตรียมไก่ย่างให้คุณ!"

    );


    // ล้างตะกร้า

    cart = [];

    updateCart();

    closeCart();

}


// ========================================
// ESC TO CLOSE CART
// ========================================

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            closeCart();

        }

    }
);


// ========================================
// START
// ========================================

updateCart();