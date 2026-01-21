document.addEventListener("DOMContentLoaded", function () {
  // Xử lý sự kiện Scroll cho Header
  const header = document.getElementById("main-header");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      // Khi cuộn xuống, thêm bóng đổ đậm hơn
      header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
    } else {
      // Khi ở đầu trang, bóng đổ nhẹ
      header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
    }
  });

  // Tại đây bạn có thể thêm các code JS khác (ví dụ: click vào nút chat, slide banner...)
  const chatBtn = document.querySelector(".fab-chat");
  chatBtn.addEventListener("click", function () {
    alert("Chức năng chat đang được phát triển!");
  });
});

// Hiệu ứng đếm ngược đơn giản
function startCountdown() {
  const timeBoxes = document.querySelectorAll(".time-box");
  let seconds = 29,
    minutes = 28,
    hours = 3;

  setInterval(() => {
    seconds--;
    if (seconds < 0) {
      seconds = 59;
      minutes--;
    }
    if (minutes < 0) {
      minutes = 59;
      hours--;
    }

    timeBoxes[0].innerText = hours.toString().padStart(2, "0");
    timeBoxes[1].innerText = minutes.toString().padStart(2, "0");
    timeBoxes[2].innerText = seconds.toString().padStart(2, "0");
  }, 1000);
}

// Chạy khi trang web tải xong
document.addEventListener("DOMContentLoaded", () => {
  startCountdown();

  // Xử lý nút cuộn lên đầu trang
  const scrollTop = document.querySelector(".scroll-to-top");
  scrollTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
