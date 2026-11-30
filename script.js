import { db } from "./firebase-config.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = orderForm.querySelector("button[type='submit']");
    button.disabled = true;
    button.textContent = "جاري إرسال الطلب...";

    const order = {
        customerName: document.getElementById("customerName").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        bagType: document.getElementById("bagType").value,
        handle: document.getElementById("handle").value,
        fold: document.getElementById("fold").value,
        color: document.getElementById("color").value,
        printing: document.getElementById("printing").value,
        length: Number(document.getElementById("length").value),
        width: Number(document.getElementById("width").value),
        quantity: Number(document.getElementById("quantity").value),
        notes: document.getElementById("notes").value.trim(),
        createdAt: serverTimestamp()
    };

    try {
        await addDoc(collection(db, "orders"), order);

        document.getElementById("result").style.display = "block";
        document.getElementById("result").textContent =
            "تم استلام طلبك بنجاح، شكراً لاختيار شركة أصيل.";

        orderForm.reset();

    } catch (error) {
        console.error(error);
        alert("حصل خطأ أثناء إرسال الطلب. حاول مرة أخرى.");
    } finally {
        button.disabled = false;
        button.textContent = "إرسال الطلب";
    }
});