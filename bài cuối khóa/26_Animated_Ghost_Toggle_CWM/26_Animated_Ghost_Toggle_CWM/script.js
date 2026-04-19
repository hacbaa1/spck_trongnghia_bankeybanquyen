document.getElementById("toggle").addEventListener("click", changeColor);

const toggle = document.getElementById("toggle");

toggle.addEventListener("change", (e) => {
  document.body.classList.toggle("light-mode");
  
  // Xử lý hiệu ứng chữ Boo (giữ nguyên nếu bạn thích)
  const boo = document.getElementById("boo");
  if (e.target.checked) {
    boo.classList.remove("hide");
    boo.textContent = "Sáng!"; // Đổi chữ cho vui
  } else {
    boo.classList.add("hide");
  }
});