document.addEventListener('DOMContentLoaded', function() {
    // 全选/取消全选
    const selectAll = document.getElementById('selectAll');
    const itemChecks = document.querySelectorAll('.itemCheck');
    
    selectAll.addEventListener('change', function() {
        itemChecks.forEach(check => {
            check.checked = selectAll.checked;
        });
        calculateTotal();
    });

    // 单个商品选择
    itemChecks.forEach(check => {
        check.addEventListener('change', calculateTotal);
    });

    // 数量增减
    const minusBtns = document.querySelectorAll('.minus-item');
    const plusBtns = document.querySelectorAll('.plus-item');
    
    minusBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            const countInput = this.nextElementSibling;
            if (countInput.value > 1) {
                countInput.value = parseInt(countInput.value) - 1;
                updateSubtotal(index);
                calculateTotal();
            }
        });
    });

    plusBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            const countInput = this.previousElementSibling;
            countInput.value = parseInt(countInput.value) + 1;
            updateSubtotal(index);
            calculateTotal();
        });
    });

    // 更新小计
    function updateSubtotal(index) {
        const cartItems = document.querySelectorAll('.cart-item');
        const item = cartItems[index];
        const price = parseFloat(item.cells[2].innerText.replace('¥', ''));
        const count = parseInt(item.querySelector('.item-count').value);
        const subtotal = price * count;
        item.querySelector('.item-subtotal').innerText = `¥${subtotal.toFixed(2)}`;
    }

    // 计算总计
    function calculateTotal() {
        let total = 0;
        const cartItems = document.querySelectorAll('.cart-item');
        cartItems.forEach((item, index) => {
            if (item.querySelector('.itemCheck').checked) {
                const subtotal = parseFloat(item.querySelector('.item-subtotal').innerText.replace('¥', ''));
                total += subtotal;
            }
        });
        document.getElementById('totalPrice').innerText = `¥${total.toFixed(2)}`;
    }

    // 删除单个商品
    const deleteBtns = document.querySelectorAll('.delete-item');
    deleteBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            if (confirm('确定要删除该商品吗？')) {
                const cartItems = document.querySelectorAll('.cart-item');
                cartItems[index].remove();
                calculateTotal();
            }
        });
    });

    // 删除选中商品
    document.getElementById('deleteSelected').addEventListener('click', function() {
        if (confirm('确定要删除选中的商品吗？')) {
            const cartItems = document.querySelectorAll('.cart-item');
            cartItems.forEach(item => {
                if (item.querySelector('.itemCheck').checked) {
                    item.remove();
                }
            });
            selectAll.checked = false;
            calculateTotal();
        }
    });
});