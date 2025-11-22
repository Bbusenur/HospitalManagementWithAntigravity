describe('Hospital Management System - Complete Demo Flow', () => {
    beforeEach(() => {
        // Her testten önce login sayfasına git
        cy.visit('/');
    });

    it('Complete System Demo: Patient → Doctor → Admin Flow', () => {
        // ============================================
        // PART 1: PATIENT FLOW
        // ============================================
        cy.log('=== PATIENT FLOW BAŞLIYOR ===');

        // Login sayfasını kontrol et
        cy.contains('Giriş Yap').should('be.visible');
        cy.contains('Kayıt Ol').should('be.visible');

        // Patient Login
        cy.get('input[type="email"]').clear().type('hasta@test.com');
        cy.get('input[type="password"]').clear().type('123456');
        cy.get('button[type="submit"]').contains('Giriş Yap').click();

        // Patient Dashboard'a yönlendirme kontrolü
        cy.url().should('include', '/patient');
        cy.contains('Hasta Paneli').should('be.visible');
        cy.contains('Hoş geldiniz, Elif Kaya').should('be.visible');
        cy.wait(2000); // Toast mesajının görünmesi için bekle

        // Doktor listesini kontrol et
        cy.contains('Randevu Al').should('be.visible');
        cy.get('select').should('be.visible');
        cy.wait(2000);

        // Randevu oluştur
        cy.get('select').select(1); // İlk doktoru seç
        cy.wait(1500);

        // Gelecek bir tarih seç (bugünden 7 gün sonra, rastgele bir saat)
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + 7);
        futureDate.setHours(10 + Math.floor(Math.random() * 5), Math.floor(Math.random() * 60), 0, 0);
        // Adjust for timezone offset to ensure local time is correct in input
        const offset = futureDate.getTimezoneOffset() * 60000;
        const localISOTime = (new Date(futureDate.getTime() - offset)).toISOString().slice(0, 16);

        cy.get('input[type="datetime-local"]').clear().type(localISOTime);
        cy.wait(1500);
        cy.contains('button', 'Randevu Oluştur').click();

        // Başarı mesajını kontrol et
        cy.contains('Randevu başarıyla oluşturuldu!', { timeout: 5000 }).should('be.visible');
        cy.wait(3000);

        // Randevu listesinde göründüğünü kontrol et
        cy.contains('Randevularım').should('be.visible');
        cy.contains('Dr.').should('be.visible');
        cy.wait(2000);

        // Logout
        cy.contains('button', 'Çıkış Yap').click();
        cy.url().should('include', '/login');
        cy.wait(1500);

        // ============================================
        // PART 2: DOCTOR FLOW
        // ============================================
        cy.log('=== DOCTOR FLOW BAŞLIYOR ===');

        // Doctor Login
        cy.get('input[type="email"]').clear().type('doktor@test.com');
        cy.get('input[type="password"]').clear().type('123456');
        cy.get('button[type="submit"]').contains('Giriş Yap').click();

        // Doctor Dashboard'a yönlendirme kontrolü
        cy.url().should('include', '/doctor');
        cy.contains('Doktor Paneli').should('be.visible');
        cy.contains('Hoş geldiniz, Dr. Ahmet Yılmaz').should('be.visible');
        cy.wait(2000);

        // Müsaitlik Ekle
        cy.contains('Müsaitlik Ekle').should('be.visible');
        cy.wait(2000);
        const availDate = new Date();
        availDate.setDate(availDate.getDate() + 3);
        const availDateString = availDate.toISOString().split('T')[0];

        cy.get('input[name="date"]').type(availDateString);
        cy.wait(1000);
        cy.get('input[name="start"]').type('09:00');
        cy.wait(1000);
        cy.get('input[name="end"]').type('12:00');
        cy.wait(1000);
        cy.contains('button', 'Ekle').click();
        cy.contains('Müsaitlik eklendi').should('be.visible');
        cy.wait(2000);

        // Randevuları görüntüle
        cy.contains('Randevularım').should('be.visible');
        cy.contains('Çalışma Saatleri').should('be.visible');

        // Bekleyen randevuyu kontrol et ve onayla
        cy.get('body').then(($body) => {
            if ($body.text().includes('Beklemede')) {
                cy.contains('button', 'Onayla').first().click();
                cy.contains('Randevu onaylandı', { timeout: 5000 }).should('be.visible');
                cy.wait(2000);
            }
        });

        // Müsaitlik durumunu kontrol et
        cy.contains('Çalışma Saatleri').should('be.visible');

        // Logout
        cy.contains('button', 'Çıkış Yap').click();
        cy.url().should('include', '/login');
        cy.wait(1500);

        // ============================================
        // PART 3: ADMIN FLOW
        // ============================================
        cy.log('=== ADMIN FLOW BAŞLIYOR ===');

        // Admin Login
        cy.get('input[type="email"]').clear().type('admin@test.com');
        cy.get('input[type="password"]').clear().type('123456');
        cy.get('button[type="submit"]').contains('Giriş Yap').click();

        // Admin Dashboard'a yönlendirme kontrolü
        cy.url().should('include', '/admin');
        cy.contains('Yönetici Paneli').should('be.visible');
        cy.contains('Hoş geldiniz, Admin User').should('be.visible');
        cy.wait(2000);

        // Raporları görüntüle
        cy.contains('Sistem Özeti').should('be.visible');
        cy.contains('Toplam Randevu').should('be.visible');
        cy.contains('Toplam Doktor').should('be.visible');
        cy.contains('Toplam Hasta').should('be.visible');

        // İstatistiklerin sayısal değerler içerdiğini kontrol et
        // cy.get('.stat-card').should('have.length.at.least', 3);
        cy.log('Admin dashboard visible, waiting for video capture');
        cy.wait(5000); // Admin panelinin daha uzun süre görünmesi için bekleme artırıldı

        // Logout
        cy.contains('button', 'Çıkış Yap').click();
        cy.url().should('include', '/login');
        cy.wait(2000);

        cy.log('=== DEMO FLOW TAMAMLANDI ===');
    });
});
