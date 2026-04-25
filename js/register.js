
/* 
  ========================================
  REGISTER.JS - Kayıt Ol Sayfası İşlemleri
  Login'den farkı: Şifre tekrar kontrolü ve 
  kullanıcı adı uzunluk kontrolü eklenmiştir.
  ========================================
*/

// Sayfa tamamen yüklenince çalış
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== ELEMENTLERİ YAKALA ==========
    const registerForm = document.getElementById('registerForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    // ========== FORM GÖNDERİLİNCE ==========
    registerForm.addEventListener('submit', function(e) {
        
        // 1. Sayfanın yenilenmesini engelle (yoksa tüm kontroller boşa gider)
        e.preventDefault();
        
        // 2. Önceki hataları temizle
        clearAllErrors();
        
        // 3. Input değerlerini al (trim ile baştaki/sondaki boşlukları sil)
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();
        
        // 4. Kontrolleri yap
        let hasError = false; 
        
        // --- Kontrol 1: Kullanıcı adı boş mu? ---
        if (username === '') {
            showError(usernameInput, '⚠️ Kullanıcı adı boş bırakılamaz!');
            hasError = true;
        }  else if (username.length < 3) {
            showError(usernameInput, '⚠️ Kullanıcı adı en az 3 karakter olmalı!');
            hasError = true;
        }
        
        // --- Kontrol 3: Şifre boş mu? ---
        if (password === '') {
            showError(passwordInput, '⚠️ Şifre boş bırakılamaz!');
            hasError = true;
        }
        // --- Kontrol 4: Şifre 4 karakterden az mı? ---
        else if (password.length < 4) {
            showError(passwordInput, '⚠️ Şifre en az 4 karakter olmalı!');
            hasError = true;
        }
        
        // --- Kontrol 5: Şifre tekrar boş mu? ---
        if (confirmPassword === '') {
            showError(confirmPasswordInput, '⚠️ Şifre tekrar boş bırakılamaz!');
            hasError = true;
        }
        // --- Kontrol 6: Şifreler eşleşiyor mu? ---
        else if (confirmPassword !== '' && password !== confirmPassword) {
            showError(confirmPasswordInput, '⚠️ Şifreler eşleşmiyor!');
            hasError = true;
        }
        
        // 5. Hata yoksa başarılı kayıt
        if (!hasError) {
            // Butonu bul
            const registerBtn = document.querySelector('.register-btn');
            
            // Loading durumuna geç
            registerBtn.classList.add('loading');
            registerBtn.textContent = '⏳ Kayıt yapılıyor...';
            
            // 2 saniye bekle, login sayfasına yönlendir
            // 
            //  setTimeout: Belirtilen süre sonra içindeki fonksiyonu çalıştırır.
            //  2000 = 2000 milisaniye = 2 saniye
            //
            setTimeout(function() {
                alert('✅ Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz.');
                window.location.href = 'index.html';
            }, 2000);
        }
        
    });
    
    // ========== YARDIMCI FONKSİYONLAR ==========
    
    /**
     * Tüm hata mesajlarını ve kırmızı border'ları temizler
    
     */
    function clearAllErrors() {
        // Tüm input'lardan 'error' class'ını kaldır
        usernameInput.classList.remove('error');
        passwordInput.classList.remove('error');
        confirmPasswordInput.classList.remove('error');
        
        // Tüm hata mesajı div'lerini sayfadan sil
        const oldErrors = document.querySelectorAll('.error-message');
        oldErrors.forEach(function(error) {
            error.remove();
        });
    }
    
    /**
     * Belirli bir input için hata mesajı gösterir
     
     */
    function showError(inputElement, message) {
        // Input'un border'ını kırmızı yap
        inputElement.classList.add('error');
        
        // Yeni bir <div> elementi oluştur
        const errorDiv = document.createElement('div');
        // Bu div'e 'error-message' class'ını ekle (CSS'teki kırmızı stil için)
        errorDiv.classList.add('error-message');
        // Div'in içine hata mesajı metnini koy
        errorDiv.textContent = message;
        
        // Bu div'i, input'un parent'ına (yani input-group div'ine) ekle
        // parentElement: Bir elementin bir üst kapsayıcısı
        // appendChild: Bir elementin içine başka bir element ekle
        inputElement.parentElement.appendChild(errorDiv);
    }
    
});