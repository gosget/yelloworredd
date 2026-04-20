// 1. Veriyi çekeceğimiz adres (Şimdilik yerel veriyi simüle ediyoruz)
// Gerçek bir API kullanırken buraya 'https://api.football-data.org/v4/competitions/PD/standings' gibi bir adres gelir.
async function veriGetir() {
    try {
        // Normalde burası 'fetch(url)' olur. 
        // Şimdilik gerçekçi bir gecikme ekleyip veriyi simüle edelim:
        const hamVeri = [
            { takim: "Sevilla", sari: 62, kirmizi: 4 },
            { takim: "Getafe", sari: 58, kirmizi: 7 },
            { takim: "Rayo Vallecano", sari: 55, kirmizi: 5 },
            { takim: "Atletico Madrid", sari: 52, kirmizi: 3 },
            { takim: "Valencia", sari: 48, kirmizi: 6 },
            { takim: "Real Madrid", sari: 34, kirmizi: 2 },
            { takim: "Barcelona", sari: 31, kirmizi: 1 }
        ];

        // Veriyi başarıyla aldığımızı varsayıp işlemleri başlatıyoruz
        tabloyuDoldur(hamVeri);
        grafikOlustur(hamVeri);

    } catch (hata) {
        console.error("Veri çekilirken bir hata oluştu:", hata);
    }
}

// 2. Tabloyu Doldurma
function tabloyuDoldur(veriler) {
    const govde = document.getElementById('takimGovde');
    govde.innerHTML = ""; // Önce temizle
    
    veriler.forEach(v => {
        const satir = `<tr>
            <td>${v.takim}</td>
            <td style="color: #ffcc00; font-weight: bold;">${v.sari}</td>
            <td style="color: #ee1e2e; font-weight: bold;">${v.kirmizi}</td>
        </tr>`;
        govde.innerHTML += satir;
    });
}

// 3. Grafik Çizme (Chart.js)
let myChart; // Grafiği bir değişkende tutalım ki güncellenebilsin
function grafikOlustur(veriler) {
    const ctx = document.getElementById('kartGrafik').getContext('2d');
    
    if (myChart) { myChart.destroy(); } // Varsa eski grafiği sil

    myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: veriler.map(v => v.takim),
            datasets: [{
                label: 'Sarı Kart',
                data: veriler.map(v => v.sari),
                backgroundColor: 'rgba(255, 204, 0, 0.7)',
                borderColor: '#ffcc00',
                borderWidth: 1
            }, {
                label: 'Kırmızı Kart',
                data: veriler.map(v => v.kirmizi),
                backgroundColor: 'rgba(238, 30, 46, 0.7)',
                borderColor: '#ee1e2e',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { labels: { color: 'white' } } },
            scales: {
                y: { beginAtZero: true, grid: { color: '#444' }, ticks: { color: 'white' } },
                x: { ticks: { color: 'white' } }
            }
        }
    });
}

// 4. Arama Fonksiyonu
function tabloFiltrele() {
    let arama = document.getElementById("takimAra").value.toLowerCase();
    let satirlar = document.querySelectorAll("#takimGovde tr");

    satirlar.forEach(satir => {
        let takimAdi = satir.querySelector("td").textContent.toLowerCase();
        satir.style.display = takimAdi.includes(arama) ? "" : "none";
    });
}

// Sayfa açıldığında fonksiyonu çalıştır
window.onload = veriGetir;