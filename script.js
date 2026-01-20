/* script.js - Güncellenmiş Backend Bağlantılı */

document.addEventListener('DOMContentLoaded', () => {

    // 1. HEADER EFEKTİ (Burası aynı kalıyor)
    const header = document.querySelector('.app-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(2, 6, 23, 0.95)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
        } else {
            if(window.innerWidth > 1024) {
                header.style.background = 'transparent';
                header.style.boxShadow = 'none';
            } else {
                header.style.background = 'rgba(2, 6, 23, 0.7)';
            }
        }
    });

    // 2. İLETİŞİM FORMU (Backend Bağlantılı)
    const contactForm = document.querySelector('form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            
            const btn = contactForm.querySelector('.btn-primary');
            const originalText = btn.innerHTML;
            
            // Kullanıcıya bilgi ver
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Gönderiliyor...';
            btn.style.opacity = '0.7';

            // Form verilerini al
            const formData = {
                name: contactForm.querySelector('input[name="name"]').value, // HTML'de name="name" eklemeyi unutma
                email: contactForm.querySelector('input[name="email"]').value, // HTML'de name="email" eklemeyi unutma
                message: contactForm.querySelector('textarea[name="message"]').value // HTML'de name="message" eklemeyi unutma
            };

            try {
                // Backend'e İSTEK AT
                const response = await fetch('http://localhost:3000/send-email', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (response.ok) {
                    // BAŞARILI
                    btn.innerHTML = '<i class="fa-solid fa-check"></i> Mesaj İletildi!';
                    btn.style.backgroundColor = '#25D366';
                    contactForm.reset();
                } else {
                    // SUNUCU HATASI
                    throw new Error(result.message);
                }

            } catch (error) {
                // HATA
                console.error('Hata:', error);
                btn.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Hata Oluştu';
                btn.style.backgroundColor = '#ef4444'; // Kırmızı
            }

            // 3 saniye sonra butonu eski haline getir
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = ''; 
                btn.style.opacity = '1';
            }, 3000);
        });
    }
    
    // 3. FADE IN (Aynı kalıyor)
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => { document.body.style.opacity = '1'; }, 100);
});