const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        alert("Sản phẩm đã được thêm vào giỏ hàng của bạn.");
    });
});