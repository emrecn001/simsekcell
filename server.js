const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Serve static frontend files (HTML, CSS, JS) from the current directory
// so that when you go to http://localhost:3000, it loads index.html
app.use(express.static(path.join(__dirname)));

// MOCK DATABASE
const campaigns = [
    {
        id: 1,
        title: 'Ev İnternetine Özel %50 İndirim!',
        description: 'İlk 3 ay geçerli efsane fırsatı kaçırmayın. Hemen başvurun, Fiber hıza geçin.',
        longDescription: 'Ev internetinizi SimsekCell\'a taşıyın veya yeni abonelik başlatın, Fiber hızın keyfini ilk 3 ay %50 indirimli çıkarın. Kampanya kapsamında modem kullanım ücreti fiyata dâhildir.',
        price: '149,90 ₺ / Ay',
        icon: 'ph-wifi-high',
        color: 'bg-blue-light',
        bgImage: 'img/camp_internet_bg.png',
        validity: '31 Aralık 2026',
        benefits: [
            'Sınırsız Kotasız Tamamen Fiber Hız',
            'Aktivasyon ve Kurulum Ücretsiz',
            'İlk aya özel Muud Premium Hediye'
        ],
        terms: 'Kampanyadan sadece yeni aboneler 24 ay taahhüt vererek faydalanabilir. Fiyatlara KDV ve ÖİV dahildir.'
    },
    {
        id: 2,
        title: 'Yeni Gelenlere Özden 20GB Hediye',
        description: 'Hemen numaranızı taşıyın, anında 20GB internet kazanın. Üstelik sosyal medya bedava!',
        longDescription: 'Numarasını SimsekCell faturalı hatlarına taşıyan yeni müşterilerimize özel, ilk ay geçerli 20 GB cepten internet hediye! Ayrıca WhatsApp, Facebook ve Instagram kullanımları kotanızdan düşmez.',
        price: 'Ücretsiz',
        icon: 'ph-gift',
        color: 'bg-orange-light',
        bgImage: 'img/camp_mobile_bg.png',
        validity: '30 Kasım 2026',
        benefits: [
            '30 Gün Boyunca Geçerli 20GB Saf İnternet',
            'Sosyal Medyada Kotadan Düşmeme Ayrıcalığı',
            'Sürpriz Sil Süpür Hediyeleri'
        ],
        terms: 'Hediye internet sadece yurt içi kullanımlarda geçerlidir. Tüketilmediğinde bir sonraki aya devretmez.'
    },
    {
        id: 3,
        title: 'SimsekCell Prime ile Kahve Keyfi',
        description: 'Prime ayrıcalıklarıyla her hafta seçili kahvecilerde 1 kahve hediye.',
        longDescription: 'SimsekCell Prime müşterilerine özel, anlaşmalı Kahve Dünyası, Caffe Nero ve BiKahve şubelerinde her hafta geçerli 1 adet orta boy filtre kahve veya çay hediye. Şifrenizi uygulamadan alın, keyfini çıkarın.',
        price: 'Prime Özel',
        icon: 'ph-coffee',
        color: 'bg-green-light',
        bgImage: 'img/coffee_bg.png',
        validity: 'Devam Ediyor',
        benefits: [
            'Her hafta 1 adet Orta Boy Filtre Kahve/Çay',
            'Şubede sıra beklemeden kod ile anında teslim',
            'Sürpriz doğum günü tatlısı hediye'
        ],
        terms: 'Kodlar her pazartesi yenilenir. Tüm havaalanı şubeleri kampanya dışındadır. Sadece Prime faturalı hatlarla geçerlidir.'
    },
    {
        id: 4,
        title: 'Cihaz Alımında 1000₺ İndirim',
        description: 'Seçili Samsung, Apple ve Xiaomi akıllı telefonlarında geçerli net 1000₺ indirim fırsatı.',
        longDescription: 'SimsekCell mağazalarından veya online kanallardan yapacağınız seçili akıllı telefon alışverişlerinde anında 1000₺ indirim. Kampanya stoklarla sınırlıdır ve faturanıza ek taksit seçenekleriyle sunulmaktadır.',
        price: '1.000 ₺ İndirim',
        icon: 'ph-device-mobile-camera',
        color: 'bg-blue-light',
        bgImage: 'img/camp_device_bg.png',
        validity: 'Stoklarla Sınırlı',
        benefits: [
            'Faturaya ek farksız 12 aya varan taksit imkanı',
            'Eski cihazınızı getirene ekstra takas desteği',
            '1 Yıllık SC Kasko hediye'
        ],
        terms: 'Cihaz indirimleri sadece faturalı hat sahipleri veya en az 6 aylık ön ödemeli aboneler için geçerlidir.'
    },
    {
        id: 5,
        title: 'Tivibu Go Süper Paket Ücretsiz!',
        description: 'İnternet aboneliğinize ek Tivibu Go Süper Paket ilk 6 ay tamamen ücretsiz.',
        longDescription: 'Evine SimsekCell interneti alan herkese yüzlerce canlı kanal, Seç İzle film ve dizilerden oluşan Tivibu Go Süper Paket ilk 6 ay bizden! Her yerden sorunsuz TV keyfini yaşayın.',
        price: 'İlk 6 Ay Ücretsiz',
        icon: 'ph-television',
        color: 'bg-orange-light',
        bgImage: 'img/camp_tv_bg.png',
        validity: 'Yıl Sonuna Kadar',
        benefits: [
            'Avrupa Kupaları ve Şampiyonlar Ligi Maçları',
            'Binlerce Seç İzle Film, Dizi ve Belgesel',
            'Smart TV, Web, Cep ve Tabletten İzleme İmkanı'
        ],
        terms: '6 ay kullanım sonrası standart paket ücreti üzerinden faturalandırılır. Kampanya iptalinde cayma bedeli alınmaz.'
    },
    {
        id: 6,
        title: 'Pokus Kart ile Alışverişte %10 İade',
        description: 'Pokus fiziki kartınızla yapacağınız tüm online e-ticaret harcamalarınızda anında nakit iade.',
        longDescription: 'SC Ödeme güvencesiyle Pokus Kartınızı kullanarak Trendyol, Hepsiburada, Amazon ve Yemeksepeti üzerinden yapacağınız harcamaların %10\'u anında Pokus hesabınıza iade edilir. Ayda maksimum 200 TL iade kazanabilirsiniz.',
        price: 'Max 200 TL İade',
        icon: 'ph-credit-card',
        color: 'bg-green-light',
        bgImage: 'img/camp_card_bg.png',
        validity: '31 Ekim 2026',
        benefits: [
            'Kart aidatı ve işlem ücreti yok',
            'Kazanılan bakiyeler direkt ATM’den çekilebilir',
            'Oyunculara özel Steam/Epic Games ekstra idirimleri'
        ],
        terms: 'İadeler alışveriş yapıldıktan 24 saat sonra hesaba yansıtılır. Fiziki veya sanal Pokus kart ikisinde de geçerlidir.'
    },
    {
        id: 7,
        title: 'Selfy\'lilere Ekstra 5GB Katlama',
        description: '25 yaş altı gençlere özel Selfy dünyasında her yüklemeye GB\'lar anında ikiye katlanıyor.',
        longDescription: 'Selfy dünyasına adım at, özgürlüğün tadını çıkar! Haftalık veya aylık her paket alımında mevcut GB hakkın anında ikiye katlansın. Üstelik Spotify ve YouTube Müzik uygulamalarında kotadan düşmez.',
        price: 'Selfy\'e Özel',
        icon: 'ph-student',
        color: 'bg-blue-light',
        bgImage: 'img/camp_youth_bg.png',
        validity: 'Devam Ediyor',
        benefits: [
            'Müzik uygulamalarında tamamen sınırsız kullanım',
            'Sinema ve yemek indirimleriyle dolu Selfy dünyası',
            'Her yüklemede garanti sil süpür hakkı'
        ],
        terms: 'Kampanyaya katılmak için 25 yaş ve altında olmak veya 25 yaş altı bir kullanıcıyı referans göstermek gerekmektedir.'
    },
    {
        id: 8,
        title: 'Yurt Dışında 1GB Pasaport',
        description: 'Avrupa ve Amerika dahil 60 ülkede kendi tarifenizi dert etmeden günlük 1GB kullanın.',
        longDescription: 'Yurt dışı seyahatlerinizde sürpriz faturaya son! Her şey dahil Yurt Dışı Pasaport paketi ile günlük sadece 199 TL\'ye bulunduğunuz ülkede 1GB internet ve 100 dakika konuşma hakkı.',
        price: '199,00 ₺ / Gün',
        icon: 'ph-airplane-tilt',
        color: 'bg-orange-light',
        bgImage: 'img/camp_roaming_bg.png',
        validity: 'Yaz Boyu Geçerli',
        benefits: [
            '60\'tan fazla ülkede anında otomatik aktivasyon',
            'Kullanmadığınız gün kesinlikle ücret yansımaz',
            'WhatsApp sınırsız mesajlaşma garantisi'
        ],
        terms: 'Paket Türkiye saatiyle gün sonunda (23:59) otomatik yenilenir. Aşım durumunda yurt dışı standart tarifesi uygulanır.'
    }
];

// ---------------------------------------------------------
// REST API ENDPOINTS

// GET all campaigns
app.get('/api/campaigns', (req, res) => {
    res.json(campaigns);
});

// GET a specific campaign by ID
app.get('/api/campaigns/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const campaign = campaigns.find(c => c.id === id);

    if (campaign) {
        res.json(campaign);
    } else {
        res.status(404).json({ error: 'Kampanya bulunamadı' });
    }
});

// POST to join a campaign
app.post('/api/campaigns/:id/join', (req, res) => {
    const id = parseInt(req.params.id);
    const campaign = campaigns.find(c => c.id === id);

    if (campaign) {
        res.json({ success: true, message: 'Kampanyaya başarıyla katıldınız!', campaignId: id });
    } else {
        res.status(404).json({ error: 'Kampanya bulunamadı' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`🚀 SimsekCell Server çalışıyor!`);
    console.log(`👉 Tarayıcınızda açın: http://localhost:${PORT}`);
    console.log(`===============================================`);
});
