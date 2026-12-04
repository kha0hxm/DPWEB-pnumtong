const cookiesData = [
    {
        id: 1,
        name: "ซอฟต์คุกกี้ดาร์กช็อกโกแลตชิป",
        category: "chocolate",
        price: 55,
        desc: "คุกกี้เนื้อนุ่มหนึบ สอดไส้ดาร์กช็อกโกแลตแท้ 70% ละลายในปาก",
        img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "คุกกี้แมคคาเดเมียไวท์ช็อก",
        category: "nut",
        price: 65,
        desc: "หอมเนยสดแท้ ผสานความกรุบกรอบของถั่วแมคคาเดเมียอบและไวท์ช็อกโกแลต",
        img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "คุกกี้มัทฉะเกียวโตอัลมอนด์",
        category: "special",
        price: 60,
        desc: "ผงมัทฉะแท้จากญี่ปุ่น เข้มข้น หอมกลิ่นชาเขียว ท็อปด้วยอัลมอนด์สไลซ์",
        img: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "ดับเบิ้ลช็อกโกแลตบราวนี่คุกกี้",
        category: "chocolate",
        price: 60,
        desc: "เนื้อสัมผัสแบบบราวนี่หน้าฟิล์ม เข้มข้นด้วยผงโกโก้และช็อกโกแลตชิป",
        img: "https://images.unsplash.com/photo-1618923850107-d1a234d7a73a?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "คุกกี้ข้าวโอ๊ตลูกเกดอบเชย",
        category: "nut",
        price: 50,
        desc: "ข้าวโอ๊ตเต็มเมล็ดอบกรอบพร้อมลูกเกดและกลิ่นซินนามอนอ่อนๆ",
        img: "https://images.unsplash.com/photo-1590080874088-eec64895b423?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "เรดเวลเวทครีมชีสคุกกี้",
        category: "special",
        price: 70,
        desc: "คุกกี้สีแดงกำมะหยี่ สอดไส้ครีมชีสเยิ้มๆ รสชาติหวานอมเปรี้ยวลงตัว",
        img: "https://images.unsplash.com/photo-1619149651177-b09092806f1a?auto=format&fit=crop&w=500&q=80"
    }
];

let cart = [];

function renderCookies(items) {
    const container = document.getElementById("cookie-container");
    container.innerHTML = "";

    items.forEach(cookie => {
        const card = document.createElement("div");
        card.className = "cookie-card";
        card.innerHTML = `
            <img src="${cookie.img}" alt="${cookie.name}" class="cookie-img">
            <div class="cookie-info">
                <div>
                    <h3>${cookie.name}</h3>
                    <p>${cookie.desc}</p>
                </div>
                <div class="cookie-footer">
                    <span class="price">${cookie.price} ฿</span>
                    <button class="add-btn" onclick="addToCart(${cookie.id})">+ ใส่ตะกร้า</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function filterCookies(category, btnElement) {
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    btnElement.classList.add("active");

    if (category === "all") {
        renderCookies(cookiesData);
    } else {
        const filtered = cookiesData.filter(item => item.category === category);
        renderCookies(filtered);
    }
}

function addToCart(id) {
    const product = cookiesData.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
}

function updateCartUI() {
    const countSpan = document.getElementById("cart-count");
    const itemsContainer = document.getElementById("cart-items-container");
    const totalSpan = document.getElementById("cart-total");

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    countSpan.innerText = totalItems;

    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-msg">ยังไม่มีสินค้าในตะกร้า</p>';
        totalSpan.innerText = "0";
        return;
    }

    itemsContainer.innerHTML = "";
    let totalPrice = 0;

    cart.forEach(item => {
        totalPrice += item.price * item.qty;
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <div>
                <strong>${item.name}</strong><br>
                <small>${item.price} ฿ / ชิ้น</small>
            </div>
            <div class="qty-controls">
                <button onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
        `;
        itemsContainer.appendChild(row);
    });

    totalSpan.innerText = totalPrice;
}

function changeQty(id, delta) {
    const itemIndex = cart.findIndex(item => item.id === id);
    if (itemIndex > -1) {
        cart[itemIndex].qty += delta;
        if (cart[itemIndex].qty <= 0) {
            cart.splice(itemIndex, 1);
        }
        updateCartUI();
    }
}

function toggleCart() {
    const modal = document.getElementById("cart-modal");
    modal.style.display = (modal.style.display === "flex") ? "none" : "flex";
}

function checkout() {
    if (cart.length === 0) {
        alert("กรุณาเลือกขนมคุกกี้ใส่ตะกร้าก่อนสั่งซื้อครับ");
        return;
    }
    alert("ขอบคุณสำหรับคำสั่งซื้อ! ระบบได้รับออเดอร์ขนมคุกกี้ของคุณเรียบร้อยแล้ว 🍪");
    cart = [];
    updateCartUI();
    toggleCart();
}

renderCookies(cookiesData);
