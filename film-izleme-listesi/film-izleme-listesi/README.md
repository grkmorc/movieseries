# 🎬 Film İzleme Listesi

İzlemek istediğin, şu an izlediğin ve bitirdiğin film ve dizileri takip edebileceğin bir web uygulaması. Film ve diziler TMDB API ile aranır, posterleri otomatik gelir. Liste tarayıcının LocalStorage'ında saklanır, yani sayfa yenilense de kaybolmaz.

🔗 **Canlı demo**: https://filmizlemesitesi.netlify.app/

![Ekran görüntüsü](./screenshot.png)

## Özellikler

- 🔍 TMDB üzerinden film ve dizi arama (poster, yıl, TMDB puanı)
- 📌 Üç liste: **İzlenecek**, **İzleniyor**, **İzlendi**
- 🔄 Tek tıkla listeler arasında taşıma
- ⭐ İzlenenlere 1-5 yıldız puan verme
- 📝 Her içeriğe kısa not ekleme
- 🎞️ Film / Dizi filtresi
- ✍️ TMDB'de bulunamayan içerikler için elle ekleme
- 💾 LocalStorage ile kalıcı kayıt
- 📱 Mobil uyumlu tasarım

## Kullanılan Teknolojiler

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [TMDB API](https://developer.themoviedb.org)
- LocalStorage
- Netlify (yayınlama)

## Kurulum

```bash
# 1. Depoyu klonla
git clone https://github.com/grkmorc/movieseries.git
cd movieseries/film-izleme-listesi/film-izleme-listesi

# 2. Paketleri yükle
npm install

# 3. .env dosyasını oluştur
# Proje klasöründe .env dosyası oluşturup içine şunu yaz:
# VITE_TMDB_API_KEY=senin_anahtarin

# 4. Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

> TMDB API anahtarı almak için: themoviedb.org → Hesap Ayarları → API

## Proje Yapısı

```
src/
├── api/tmdb.js              # TMDB API istekleri
├── hooks/useLocalStorage.js # LocalStorage'a kaydeden özel hook
├── components/
│   ├── SearchBar.jsx        # Arama kutusu
│   ├── SearchResults.jsx    # Arama sonuçları
│   ├── MediaCard.jsx        # Listedeki film/dizi kartı
│   ├── StarRating.jsx       # Yıldız puanlama
│   ├── ManualAddForm.jsx    # Elle ekleme formu
│   └── Poster.jsx           # Poster / yer tutucu
├── constants.js             # Liste durumları
└── App.jsx                  # Ana bileşen
```

## Yapay Zekanın Kullanımı

Bu projede yapay zeka asistanı olarak **Claude** kullanıldı.

| Aşama | Yapay zekanın katkısı |
|---|---|
| Fikir seçimi | Yönergeye uygun proje fikirleri önerildi, zorluk ve süre karşılaştırıldı. |
| Planlama | Ekranlar ve film/dizi veri modeli (id, başlık, tür, yıl, poster, durum, puan, not) birlikte planlandı. |
| Kurulum | Vite + React + Tailwind kurulumu ve `.env` ile API anahtarı yönetimi. |
| Bileşen üretimi | Arama, sonuç listesi, kart ve puanlama bileşenlerinin ilk sürümleri üretildi. |
| LocalStorage | `useLocalStorage` özel hook'u yazıldı ve nasıl çalıştığı açıklandı. |
| Hata ayıklama | Node.js kurulu olmadığı için npm tanınmadı, kurup terminali yeniden açarak çözdüm. PowerShell script izni hatasını cmd'ye geçerek aştım. Netlify, iç içe klasör yüzünden package.json'ı bulamadı; Base directory ayarıyla düzelttim. |
| Dokümantasyon | README taslağı yapay zeka ile hazırlandı, sonra düzenlendi. |

**Öğrendiklerim:** 
- API anahtarlarını `.env` dosyasında tutmayı ve GitHub'a yüklememeyi öğrendim. Anahtarı yanlışlıkla yükleyince repoyu silip anahtarı yenilemem gerektiğini deneyimledim.
- Vite projesinin Netlify'da nasıl build alındığını, Base directory ve environment variable ayarlarının ne işe yaradığını öğrendim.

## Notlar

- API anahtarı `.env` dosyasında tutulur ve `.gitignore` sayesinde GitHub'a yüklenmez. Ancak frontend uygulamalarında anahtar tarayıcıda görünür hale gelir; gerçek bir üründe istekler bir backend üzerinden yapılmalıdır.
- Film verileri [TMDB](https://www.themoviedb.org) tarafından sağlanır. Bu ürün TMDB API'sini kullanır ancak TMDB tarafından onaylanmamıştır.
