// Fotoğraf verilerini localStorage'da sakla
let photos = JSON.parse(localStorage.getItem('sadikPhotos')) || [];

// Kar yağışı efekti oluştur
function createSnowfall() {
    const snowContainer = document.createElement('div');
    snowContainer.className = 'snow-container';
    document.body.appendChild(snowContainer);
    
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = ['❄️', '⭐', '✨', '🌟'][Math.floor(Math.random() * 4)];
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
        snowContainer.appendChild(snowflake);
    }
}

// Sayfa yüklendiğinde galeriye fotoğrafları ekle
window.addEventListener('DOMContentLoaded', () => {
    displayPhotos();
    createSnowfall();
});

// Fotoğraf seçildiğinde
document.getElementById('photoInput').addEventListener('change', function (e) {
    const files = e.target.files;

    if (files.length === 0) return;

    handleFiles(files);
    
    // Input'u temizle (aynı dosyayı tekrar seçebilmek için)
    e.target.value = '';
});

// Dosyaları işle
function handleFiles(files) {
    // Her dosya için
    Array.from(files).forEach(file => {
        // Sadece resim dosyalarını kabul et
        if (!file.type.startsWith('image/')) {
            alert(`${file.name} bir resim dosyası değil!`);
            return;
        }

        // Dosyayı oku
        const reader = new FileReader();

        reader.onload = function (event) {
            // Fotoğrafı diziye ekle
            photos.push({
                id: Date.now() + Math.random(), // Benzersiz ID
                src: event.target.result,
                name: file.name,
                date: new Date().toLocaleDateString('tr-TR')
            });

            // localStorage'a kaydet
            savePhotos();

            // Galeriyi güncelle
            displayPhotos();
        };

        reader.readAsDataURL(file);
    });
}

// Sürükle-bırak özelliği
const uploadArea = document.getElementById('uploadArea');

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFiles(files);
    }
});

// Fotoğrafları localStorage'a kaydet
function savePhotos() {
    try {
        localStorage.setItem('sadikPhotos', JSON.stringify(photos));
    } catch (e) {
        if (e.name === 'QuotaExceededError') {
            alert('Depolama alanı doldu! Bazı fotoğrafları silmeniz gerekebilir.');
        }
    }
}

// Fotoğrafları göster
function displayPhotos() {
    const gallery = document.getElementById('photoGallery');

    // Eğer fotoğraf yoksa
    if (photos.length === 0) {
        gallery.innerHTML = `
            <div class="empty-gallery">
                <span class="empty-icon">📸</span>
                <p>Henüz fotoğraf eklenmedi</p>
                <p class="empty-hint">Yukarıdaki butonu kullanarak fotoğraf ekleyin!</p>
            </div>
        `;
        return;
    }

    // Fotoğrafları göster (en yeni önce)
    gallery.innerHTML = photos.reverse().map(photo => `
        <div class="photo-item">
            <img src="${photo.src}" alt="${photo.name}">
            <button class="photo-delete" onclick="deletePhoto(${photo.id})" title="Sil">
                ✕
            </button>
        </div>
    `).join('');

    // Diziyi tekrar ters çevir (orijinal sıraya döndür)
    photos.reverse();
}

// Fotoğraf sil
function deletePhoto(photoId) {
    if (confirm('Bu fotoğrafı silmek istediğinize emin misiniz?')) {
        photos = photos.filter(photo => photo.id !== photoId);
        savePhotos();
        displayPhotos();
    }
}

// Donut fotoğrafları
const donutPhotos = [
    'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400',
    'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400',
    'https://images.unsplash.com/photo-1623246123320-0d6636755796?w=400',
    'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400',
    'https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=400',
    'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400'
];

// Komik fotoğraflar (hayvanlar, komik yüzler vb.)
const funnyPhotos = [
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400', // Komik kedi
    'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400', // Komik köpek
    'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400', // Komik maymun
    'https://images.unsplash.com/photo-1615789591457-74a63395c990?w=400', // Gülümseyen köpek
    'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400', // Komik kedi
    'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400'  // Komik hayvan
];

// Çikolata fotoğrafları
const chocolatePhotos = [
    'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400',
    'https://images.unsplash.com/photo-1550963295-019d8a8a61c5?w=400',
    'https://images.unsplash.com/photo-1606312619070-d48b4cac5bf9?w=400',
    'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400',
    'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400',
    'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400'
];

// Şeker fotoğrafları
const candyPhotos = [
    'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400',
    'https://images.unsplash.com/photo-1499195333224-3ce974eecb47?w=400',
    'https://images.unsplash.com/photo-1514517220017-8ce97a34a7b6?w=400',
    'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400',
    'https://images.unsplash.com/photo-1575219626843-0bc99cd17d17?w=400',
    'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400'
];

// Lolipop fotoğrafları
const lollipopPhotos = [
    'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
    'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400',
    'https://images.unsplash.com/photo-1514517220017-8ce97a34a7b6?w=400',
    'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400',
    'https://images.unsplash.com/photo-1575219626843-0bc99cd17d17?w=400',
    'https://images.unsplash.com/photo-1499195333224-3ce974eecb47?w=400'
];

// Cupcake fotoğrafları
const cupcakePhotos = [
    'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=400',
    'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400',
    'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400',
    'https://images.unsplash.com/photo-1426869884541-df7117556757?w=400',
    'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=400',
    'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400'
];

// Modal oluştur
function createDonutModal() {
    const modal = document.createElement('div');
    modal.className = 'donut-modal';
    modal.id = 'donutModal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close" onclick="closeDonutModal()">&times;</span>
            <h2>🍩 Donut Galerisi 🍩</h2>
            <div class="donut-gallery">
                ${donutPhotos.map(photo => `
                    <img src="${photo}" alt="Donut" class="donut-photo">
                `).join('')}
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Komik fotoğraf modal oluştur
function createFunnyModal() {
    const modal = document.createElement('div');
    modal.className = 'donut-modal';
    modal.id = 'funnyModal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close" onclick="closeFunnyModal()">&times;</span>
            <h2>😂 Komik Fotoğraflar 🤣</h2>
            <div class="donut-gallery">
                ${funnyPhotos.map(photo => `
                    <img src="${photo}" alt="Komik Fotoğraf" class="donut-photo">
                `).join('')}
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Modal'ı aç
function openDonutModal() {
    let modal = document.getElementById('donutModal');
    if (!modal) {
        createDonutModal();
        modal = document.getElementById('donutModal');
    }
    modal.style.display = 'flex';
}

// Modal'ı kapat
function closeDonutModal() {
    const modal = document.getElementById('donutModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Komik modal'ı aç
function openFunnyModal() {
    let modal = document.getElementById('funnyModal');
    if (!modal) {
        createFunnyModal();
        modal = document.getElementById('funnyModal');
    }
    modal.style.display = 'flex';
}

// Komik modal'ı kapat
function closeFunnyModal() {
    const modal = document.getElementById('funnyModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Genel modal oluştur
function createGeneralModal(id, title, photos) {
    const modal = document.createElement('div');
    modal.className = 'donut-modal';
    modal.id = id;
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close" onclick="closeModal('${id}')">&times;</span>
            <h2>${title}</h2>
            <div class="donut-gallery">
                ${photos.map(photo => `
                    <img src="${photo}" alt="${title}" class="donut-photo">
                `).join('')}
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Modal aç
function openModal(id) {
    let modal = document.getElementById(id);
    if (!modal) {
        return;
    }
    modal.style.display = 'flex';
}

// Modal kapat
function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Ses çal
function playSound() {
    // Basit bir beep sesi için Audio API kullan
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Şeker kartlarına tıklama efekti
document.addEventListener('DOMContentLoaded', () => {
    const candyCards = document.querySelectorAll('.candy-card');
    
    // Modalları önceden oluştur
    createGeneralModal('chocolateModal', '🍫 Çikolata Dünyası 🍫', chocolatePhotos);
    createGeneralModal('candyModal', '🍬 Şeker Cenneti 🍬', candyPhotos);
    createGeneralModal('lollipopModal', '🍭 Lolipop Köyü 🍭', lollipopPhotos);
    createGeneralModal('cupcakeModal', '🧁 Cupcake Bahçesi 🧁', cupcakePhotos);

    candyCards.forEach((card, index) => {
        card.addEventListener('click', function () {
            // Ses çal
            playSound();
            
            // Tıklama animasyonu
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);

            // Hangi karta tıklandığına göre modal aç
            switch(index) {
                case 0: // Çikolata
                    openModal('chocolateModal');
                    break;
                case 1: // Şeker
                    openModal('candyModal');
                    break;
                case 2: // Lolipop
                    openModal('lollipopModal');
                    break;
                case 3: // Donut
                    openDonutModal();
                    break;
                case 4: // Cupcake
                    openModal('cupcakeModal');
                    break;
                case 5: // Pasta
                    openFunnyModal();
                    break;
            }
        });
    });
});

// Hoş geldiniz mesajı (ilk ziyarette)
if (!localStorage.getItem('visitedBefore')) {
    setTimeout(() => {
        alert('🍬 Sadık Efe\'nin Odasına Hoş Geldiniz! 🍫\n\nBurada çikolatalar, şekerler ve güzel fotoğraflar bulabilirsiniz!');
        localStorage.setItem('visitedBefore', 'true');
    }, 1000);
}
