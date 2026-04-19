let a = Number(prompt("Nhập số a:"));
let b = Number(prompt("Nhập số b:"));
let c = Number(prompt("Nhập số c:"));

let demAm = 0;

if (a < 0) demAm++;
if (b < 0) demAm++;
if (c < 0) demAm++;

if (demAm % 2 == 0) {
    alert("Dấu là +");
} else {
    alert("Dấu là -");
}