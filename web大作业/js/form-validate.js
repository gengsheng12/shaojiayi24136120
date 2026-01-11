// 注册表单验证
document.addEventListener('DOMContentLoaded', function() {
    const regForm = document.getElementById('regForm');
    const username = document.getElementById('username');
    const phone = document.getElementById('phone');
    const password = document.getElementById('password');
    const confirmPwd = document.getElementById('confirmPwd');
    const getCodeBtn = document.getElementById('getCodeBtn');

    // 用户名验证
    function validateUsername() {
        const reg = /^[a-zA-Z0-9]{3,10}$/;
        const error = document.getElementById('usernameError');
        if (!reg.test(username.value)) {
            username.classList.add('is-invalid');
            error.innerText = '用户名必须是3-10位字母或数字';
            error.classList.add('show');
            return false;
        } else {
            username.classList.remove('is-invalid');
            error.classList.remove('show');
            return true;
        }
    }

    // 手机号验证
    function validatePhone() {
        const reg = /^1[3-9]\d{9}$/;
        const error = document.getElementById('phoneError');
        if (!reg.test(phone.value)) {
            phone.classList.add('is-invalid');
            error.innerText = '请输入有效的11位手机号码';
            error.classList.add('show');
            return false;
        } else {
            phone.classList.remove('is-invalid');
            error.classList.remove('show');
            return true;
        }
    }

    // 密码验证
    function validatePassword() {
        const reg = /^.{6,16}$/;
        const error = document.getElementById('passwordError');
        if (!reg.test(password.value)) {
            password.classList.add('is-invalid');
            error.innerText = '密码长度必须是6-16位';
            error.classList.add('show');
            return false;
        } else {
            password.classList.remove('is-invalid');
            error.classList.remove('show');
            return true;
        }
    }

    // 确认密码验证
    function validateConfirmPwd() {
        const error = document.getElementById('confirmPwdError');
        if (confirmPwd.value !== password.value) {
            confirmPwd.classList.add('is-invalid');
            error.innerText = '两次输入的密码不一致';
            error.classList.add('show');
            return false;
        } else {
            confirmPwd.classList.remove('is-invalid');
            error.classList.remove('show');
            return true;
        }
    }

    // 验证码按钮倒计时
    getCodeBtn.addEventListener('click', function() {
        if (!validatePhone()) return;
        let count = 60;
        getCodeBtn.disabled = true;
        getCodeBtn.innerText = `重新获取(${count}s)`;
        const timer = setInterval(() => {
            count--;
            getCodeBtn.innerText = `重新获取(${count}s)`;
            if (count === 0) {
                clearInterval(timer);
                getCodeBtn.disabled = false;
                getCodeBtn.innerText = '获取验证码';
            }
        }, 1000);
        alert('验证码已发送，请注意查收！');
    });

    // 表单提交验证
    regForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const isUsernameValid = validateUsername();
        const isPhoneValid = validatePhone();
        const isPwdValid = validatePassword();
        const isConfirmPwdValid = validateConfirmPwd();

        if (isUsernameValid && isPhoneValid && isPwdValid && isConfirmPwdValid) {
            alert('注册成功！即将跳转到登录页');
            window.location.href = 'login.html';
        }
    });

    // 实时验证
    username.addEventListener('blur', validateUsername);
    phone.addEventListener('blur', validatePhone);
    password.addEventListener('blur', validatePassword);
    confirmPwd.addEventListener('blur', validateConfirmPwd);
});