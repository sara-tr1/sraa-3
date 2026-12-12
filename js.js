const form = document.getElementById("contact-form");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {
        result.textContent = "رجاءً املأ كل الحقول.";
        result.className = "error";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        result.textContent = "البريد الإلكتروني غير صحيح.";
        result.className = "error";
        return;
    }

    result.textContent = "تم التحقق من البيانات بنجاح.";
    result.className = "success";
    form.reset();
});