let n;

do {
    n = Number(prompt("Nhập số n:"));

    if (n > 0) {
        alert("Bạn nhập số âm ❌. Nhập lại!");
    }

} while (n < 0);

alert("n là số dương ✅");