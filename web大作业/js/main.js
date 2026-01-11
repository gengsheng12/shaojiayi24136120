// 加入购物车提示
document.addEventListener('DOMContentLoaded', function() {
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const productName = this.closest('.card-body').querySelector('.card-title').innerText;
            alert(`已将${productName}加入购物车！`);
        });
    });
});