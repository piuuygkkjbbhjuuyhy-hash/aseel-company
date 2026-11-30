import { auth, db } from "./firebase-config.js";

import {
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
    collection,
    getDocs,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");
const ordersList = document.getElementById("ordersList");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        loginMessage.textContent = "";
    } catch (error) {
        loginMessage.textContent = "الإيميل أو كلمة المرور غير صحيحة";
    }
});

onAuthStateChanged(auth, async (user) => {
    if (user) {
        loginSection.hidden = true;
        dashboard.hidden = false;
        await loadOrders();
    } else {
        loginSection.hidden = false;
        dashboard.hidden = true;
    }
});

async function loadOrders() {
    ordersList.textContent = "جاري تحميل الطلبات...";

    try {
        const ordersQuery = query(
            collection(db, "orders"),
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(ordersQuery);

        ordersList.replaceChildren();

        if (snapshot.empty) {
            ordersList.textContent = "لا توجد طلبات حتى الآن";
            return;
        }

        snapshot.forEach((doc) => {
            const order = doc.data();

            const card = document.createElement("div");
            card.className = "order-card";

            const title = document.createElement("h3");
            title.textContent = "طلب رقم: " + doc.id;

            const details = document.createElement("pre");
            details.textContent = `
العميل: ${order.customerName}
الموبايل: ${order.phone}
نوع الشنطة: ${order.bagType}
نوع اليد: ${order.handle}
الكسرة: ${order.fold}
اللون: ${order.color}
الطباعة: ${order.printing}
الطول: ${order.length} سم
العرض: ${order.width} سم
الكمية: ${order.quantity}
ملاحظات: ${order.notes || "لا يوجد"}
            `;

            const whatsapp = document.createElement("button");
            whatsapp.textContent = "التواصل مع العميل واتساب";

            whatsapp.addEventListener("click", () => {
                const phone = String(order.phone).replace(/\D/g, "");
                window.open(
                    `https://wa.me/${phone}`,
                    "_blank"
                );
            });

            card.append(title, details, whatsapp);
            ordersList.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        ordersList.textContent = "تعذر تحميل الطلبات. راجع صلاحيات Firebase.";
    }
}

document.getElementById("logoutBtn").addEventListener("click", async () => {
    await signOut(auth);
});