

// Login sayfası JavaScript işlemleri
document.addEventListener('DOMContentLoaded', function() {
    
    // Elementleri yakala
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    // Form gönderilince...
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); // ⚠️ EN BAŞTA sayfa yenilenmesini engelle!
        
        // ========== 1. ÖNCEKİ HATALARI TEMİZLE ==========
        // Tüm kırmızı border'ları kaldır
        usernameInput.classList.remove('error');
        passwordInput.classList.remove('error');
        
        // Tüm hata mesajlarını sil
        const oldErrors = document.querySelectorAll('.error-message');
        oldErrors.forEach(error => { // Her bir hata mesajına error de
            error.remove();
        });
        
        // ========== 2. DEĞERLERİ AL ==========
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        // ========== 3. KONTROLLER ==========
        let hasError = false; // Hata var mı? Başlangıçta yok.
        
        // Kullanıcı adı boş mu?
        if (username === '') {
            showError(usernameInput, '⚠️ Kullanıcı adı boş bırakılamaz!');
            hasError = true;
        }
        
        // Şifre boş mu?
        if (password === '') {
            showError(passwordInput, '⚠️ Şifre boş bırakılamaz!');
            hasError = true;
        }
        
        // Şifre 4 karakterden kısa mı? (SADECE boş değilse kontrol et)
        if (password !== '' && password.length < 4) {
            showError(passwordInput, '⚠️ Şifre en az 4 karakter olmalı!');
            hasError = true;
        }
        
        // ========== 4. HATA YOKSA BAŞARILI GİRİŞ ==========
        if (!hasError) {
            // Butonu bul
            const loginBtn = document.querySelector('.login-btn');
            
            // Loading durumuna geç
            loginBtn.classList.add('loading');
            loginBtn.textContent = '⏳ Giriş yapılıyor...';
            
            // 2 saniye bekle, sonra yönlendir
            setTimeout(function() {
                window.location.href = 'home.html';
            }, 2000);
        }
        
    });
    
    // ========== YARDIMCI FONKSİYON: Hata Gösterme ==========
    function showError(inputElement, message) {
        // Input'a kırmızı border ekle
        inputElement.classList.add('error');
        
        // Hata mesajı div'i oluştur
        const errorDiv = document.createElement('div');
        errorDiv.classList.add('error-message');
        errorDiv.textContent = message;
        
        // Input'un hemen sonrasına ekle (input-group div'inin içine)
        inputElement.parentElement.appendChild(errorDiv);
    }
    
});