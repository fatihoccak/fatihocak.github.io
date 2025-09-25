// Sayfa üzerindeki tüm navigasyon linklerini seçiyoruz.
const navLinks = document.querySelectorAll('nav a');

// Her bir link için bir olay dinleyici (event listener) ekliyoruz.
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Linkin varsayılan davranışını (direkt atlama) engelliyoruz.
        e.preventDefault();

        // Tıklanan linkin href özelliğinden hedef bölümün ID'sini alıyoruz.
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        // Hedef bölüm varsa, oraya yumuşak bir şekilde kaydırıyoruz.
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 60, // Üstten 60px boşluk bırakarak kaydır. Bu boşluk, sabit navigasyon çubuğu içindir.
                behavior: 'smooth' // Yumuşak kaydırma efektini etkinleştiriyoruz.
            });
        }
    });
});
// Sayfa yüklendiğinde başlığın belirmesi
document.addEventListener('DOMContentLoaded', function() {
    const mainHeading = document.querySelector('h1');
    if (mainHeading) {
        mainHeading.style.opacity = '0';
        mainHeading.style.transform = 'translateY(20px)';
        setTimeout(() => {
            mainHeading.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            mainHeading.style.opacity = '1';
            mainHeading.style.transform = 'translateY(0)';
        }, 500); // 500ms sonra animasyonu başlat
    }
});
// Sayfa kaydırma ile bölümlerin görünür hale gelmesi
const sections = document.querySelectorAll('section');

const options = {
    threshold: 0.2 // Bölümün %20'si görünür olduğunda animasyonu tetikle
};

const observer = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target); // Animasyon tetiklendikten sonra gözlemlemeyi bırak
        }
    });
}, options);

sections.forEach(section => {
    observer.observe(section);
});

// Her slider için ayrı bir index tutmak için bir obje kullanıyoruz
let sliderIndeksleri = {
    'slider1': 1, // İlk slider'ın ID'si ve başlangıç indeksi
    'slider2': 1  // İkinci slider'ın ID'si ve başlangıç indeksi
};

// Sayfa yüklendiğinde tüm slider'ları başlat
document.addEventListener('DOMContentLoaded', function() {
    // İlk slider'ı (varsayılan) başlat
    slaytlariGoster('slider1', sliderIndeksleri['slider1']); 
    // İkinci slider'ı başlat
    slaytlariGoster('slider2', sliderIndeksleri['slider2']);
});

// İleri/Geri Butonuna tıklandığında çalışan ana fonksiyon
function slaytGecis(sliderId, n) {
    sliderIndeksleri[sliderId] += n; // İlgili slider'ın indeksini güncelle
    slaytlariGoster(sliderId, sliderIndeksleri[sliderId]);
}

// Görseli gösteren ana mantık (İki Slider'ı Yöneten Animasyonlu Versiyon)
function slaytlariGoster(sliderId, n) {
    let i;
    // İlgili slider kapsayıcısını ID ile bul
    let sliderKapsayici = document.getElementById(sliderId);
    if (!sliderKapsayici) return; // Slider bulunamazsa fonksiyondan çık

    let slaytlar = sliderKapsayici.getElementsByClassName("slaytlar");
    
    // Sınır kontrolü (Sona gelince başa, başa gelince sona dön)
    if (n > slaytlar.length) {
        sliderIndeksleri[sliderId] = 1;
        n = 1;
    }
    if (n < 1) {
        sliderIndeksleri[sliderId] = slaytlar.length;
        n = slaytlar.length;
    }
    
    // Tüm slaytları gizle ve animasyon sınıfını kaldır
    for (i = 0; i < slaytlar.length; i++) {
        slaytlar[i].style.display = "none";
        slaytlar[i].classList.remove('slayt-goster');
        slaytlar[i].classList.add('slayt-gizle'); 
    }
    
    // Şu anki slaytı göster
    if (slaytlar[n-1]) {
        slaytlar[n-1].style.display = "block";
        
        setTimeout(() => {
            slaytlar[n-1].classList.remove('slayt-gizle');
            slaytlar[n-1].classList.add('slayt-goster');
        }, 10);
    }
}