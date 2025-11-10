// phần cũ: đổi tab
const buttons = document.querySelectorAll(".card-buttons button");
const sections = document.querySelectorAll(".card-section");
const card = document.querySelector(".card");

const handleButtonClick = (e) => {
  const targetSection = e.target.getAttribute("data-section");
  const section = document.querySelector(targetSection);

  // hiệu ứng thu nhỏ header như code gốc
  targetSection !== "#about"
    ? card.classList.add("is-active")
    : card.classList.remove("is-active");

  card.setAttribute("data-state", targetSection);

  sections.forEach((s) => s.classList.remove("is-active"));
  buttons.forEach((b) => b.classList.remove("is-active"));

  e.target.classList.add("is-active");
  section.classList.add("is-active");
};

buttons.forEach((btn) => {
  btn.addEventListener("click", handleButtonClick);
});

// thêm mới: hiệu ứng 3D nghiêng theo chuột
const cardWrap = document.querySelector(".card-wrap");
const card3d = document.getElementById("card3d");

if (cardWrap && card3d) {
  cardWrap.addEventListener("mousemove", (e) => {
    const rect = cardWrap.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // chỉnh góc cho dịu mắt
    const rotateX = -(y - centerY) / 20;
    const rotateY = (x - centerX) / 20;

    card3d.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card3d.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2}px 30px rgba(0,0,0,.25)`;
  });

  cardWrap.addEventListener("mouseleave", () => {
    card3d.style.transform = "rotateX(0deg) rotateY(0deg)";
    card3d.style.boxShadow = "0 0 0 8px rgba(255, 255, 255, 0.2)";
  });
}
