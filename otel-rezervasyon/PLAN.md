# Otel Rezervasyon: plan ve durum

> **Okuyucu:** Bu projede İlkay'a ders veren Claude oturumu (ve İlkay).
> Yeni bir oturumda önce bu dosyayı oku, sonra **"Şu an"** bölümünden devam et.
> Son güncelleme: 2026-12-18 (commit `6602f91` üzerine).

## Nasıl çalışıyoruz (değişmez kurallar)

- **Kodu İlkay yazar.** Claude kodu chat'te gösterir, açıklar; İlkay yazıp "tamam" deyince
  Claude dosyayı okuyup review eder. Claude dosyaya kod yazmaz. İstisna: İlkay açıkça
  "sen yap" derse (örn. data.js değişiklikleri).
- **Mesaj başına tek edit.** Her "tamam"dan sonra dosyayı yeniden oku, satır numaralarını
  güncel dosyaya göre ver. Değişiklikler `diff` bloğu + üst/alt anchor satırıyla, birden
  fazla yer varsa **aşağıdan yukarıya**.
- **Bug bulunca önce ipucu**, düzeltilmiş kodu verme. İkinci denemede de bulamazsa yerini
  net söyle. Kendi hatasını kendisi düzeltsin (minimal, satır satır).
- **Top-down + UI-first:** stub → parent'ta prop'larla kullan → ekranda gör → doldur.
  Yeni component/bölümden önce **ASCII mockup** göster, onay al.
- **Inline style yok.** Her component'in kendi CSS dosyası, **BEM** (`hotel-card__title`).
  Tek istisna: carousel'de `translateX` için CSS değişkeni (`--slide-index`), nedenini açıkla.
- **Derived değerler state'e girmez** (en yakın highlight, gece sayısı, toplam, min fiyat,
  sayaç…). Her fırsatta hatırlat.
- **Reducer'ı tek seferde verme:** action ekle → bağla → test et → sonraki.
- **Açıklama formatı:** numaralı, kalın başlıklı adımlar, her birinde sadece o adımın kodu
  + "Ne yapıyor?" + "Neden?", sonda **"Özetle İlkay:"** + gündelik bir benzetme.
  Yeni kavramlardan önce kısa bir "📦 Kavram kutusu".
- Çıplak **"tamam" = adımın onayı**, aynı mesajdaki bir yan teklife "evet" değildir.
  Yan teklifleri ayrı ve açık sor. İlkay'ın VS Code ayarlarına istemeden dokunma.
- Her adımın sonunda **neyi test edeceğini** yaz. Sessiz hatalar için **bilinen cevaplı
  testler** kullan (Node'da `import()` ile util'leri çalıştırmak işe yarıyor).

## Teknik kararlar

- Vite + React (JS). **Tek ek paket: `react-router-dom`.** `date-fns` yok, ikon kütüphanesi
  yok (ikonlar inline SVG).
- Route'lar: `/` → `HotelResultsPage`, `/hotels/:slug` → `HotelDetailPage`.
- **Tema** (`src/index.css` `:root`): `--color-bg #faf7f2`, `--color-surface #fff`,
  `--color-text #1c2b4a`, `--color-muted #6b7280`, `--color-accent #0f7a7a`
  (kontrast için `#138a8a`'dan koyulaştırıldı), `--color-price #c2562d`,
  `--color-border #e7e1d8`, `--radius 12px`. İsimler göreve göre verilir, renge göre değil.
- **HotelCard = Trip.com tarzı yatay kart:** resim alanı solda ⅓ (`grid 1fr 2fr`),
  `min-height: 240px`. Sağda: isim + yıldız (`role="img"`), `9.1/10` rozet + `getScoreLabel`
  + yorum sayısı, nearby, öne çıkan amenity, rozet (`badge`), fiyat bloğu (sağ alt,
  `margin-top: auto`): "from €95 / night", "Includes taxes and fees", "Earn N points".
  Kartta açıklama ve amenity listesi **yok**.
- Kart tıklama: `article` + `onClick` + `useNavigate` (`goToDetail`), `role="link"`,
  `tabIndex={0}`, Enter tuşu, `:focus-visible` halkası. Hover = sadece gölge; **turkuaz
  border Adım 5b'deki "aktif kart" için ayrıldı.**
- `src/utils/`: `formatPrice` (para birimi data'daki `currency`'den, `Intl.NumberFormat`),
  `getScoreLabel` (≥9 Wonderful, ≥8 Very Good, ≥7 Good, else Pleasant),
  `getFeaturedAmenity` (öncelik listesi + `find`), `geo.js` (`getDistanceInMeters`
  haversine, `getNearestHighlight` → `{ highlight, meters }`, `formatNearby` →
  `<300 m "in X"`, `<1000 m` 10 m'ye `floor`, üstü `x.x km`).
- **Data değişiklikleri:** Airport Gateway'in "Day Use Room" odası silindi (gecelik değildi).
  `badge` alanı: Pera (`Recently renovated`), Nişantaşı (`Great for long stays`),
  Karaköy (`#5 Instagrammable hotels in Istanbul`). Hesaplanabilen bilgi data'ya yazılmaz.
- Oda `id`'leri oteller arasında benzersiz değil (`'std'` 9 otelde) → seçili oda
  `{ hotelSlug, roomId }` olarak tutulmalı (Adım 9).

### Booking state mimarisi (Adım 6–7)

```
DateSearchBar  ── TASLAK: lokal useReducer ─────────────┐
  SELECT_DAY (1. tık check-in, 2. check-out, 3. baştan)  │  yarım olabilir,
  adults ± (≥1), children ± (≥0)                         │  sadece çubuğu ilgilendirir
  openPanel: null | 'dates' | 'guests'  (lokal useState) │
          [ Search ] ── APPLY_SEARCH ──┐                 │
                                       ▼
BookingProvider (global Context + useReducer) ── ARAMA: her zaman tam
  { checkIn, checkOut, guests: { adults, children } }   (+ ileride seçili oda, booking)
  okuyanlar: HotelCard'lar, HotelDetailPage, DateSearchBar (taslağın başlangıcı)
```

- İki ayrı bilgi: "misafir şu an ne seçiyor" (taslak) ve "neyi arıyoruz" (global).
  Fiyatların tek kaynağı global state. Panel açılınca taslak global'den kopyalanır.
- Tarihler state'te **ISO string `'YYYY-MM-DD'`** (string `<` karşılaştırması doğru çalışır),
  ekranda **`dd.mm.yyyy`** (`formatDate`). ISO'yu **yerel** saat parçalarından kur;
  `toISOString()` UTC'dir (İstanbul'da 00:00–03:00 arası bir gün geride kalır).
  `new Date('YYYY-MM-DD')` da UTC parse eder; parse için `new Date(y, m - 1, d)` kullan.
- `initialState`: checkIn = bugün + 1, checkOut = bugün + 2, guests `{ adults: 2, children: 0 }`.
- Kendi takvimimiz (Lumière / Trip gibi): iki ay yan yana (mobilde alt alta), Pazartesi
  başlangıçlı, geçmiş günler pasif, aralık boyalı, uçlar yuvarlak. "Check-out > check-in"
  kuralı taslak reducer'da; Search iki tarih seçilmeden pasif.
- Context state'i sayfa yenilenince sıfırlanır. Lumière/Bulton'da state URL'de tutuluyor
  (`lumiere-hotel/src/hooks/useBookingState.js`, `_hotel-kit` §1). Adım 7 sonunda İlkay'a
  yenileyerek göster.
- Adım 7 fiyatı: "from" = **kapasitesi yeten** (adults + children) en ucuz oda; hiç yoksa
  "No rooms for N guests" (veya listeden düşür, sayaç filtrelenmiş listeden). Kartta
  "2 nights, 2 adults" + "€190 / 2 nights"; puanlar toplamdan.
- Lokal state'ler: carousel index (kart içinde), açıklama toggle'ı (detay sayfasında).

## İlkay'ın kendi tercihleri (düzeltme, olduğu gibi bırak)

`hotels.map((x) => …)`, `<strong> {formatPrice(...)}` içindeki boşluk, strong `1.225rem`,
taxes `0.65rem`, label/amenity `0.8rem`, nearby `0.7rem`, `POINT_PER_EURO = 0.7` +
`Math.round`, `'Very Good'` yazımı, HotelCard'da CSS import'unun bir util import'undan önce
olması, <300 m için "in X" (sayı yok).

## Adımlar

| # | İçerik | Durum |
| --- | --- | --- |
| 1 | Routing iskeleti | ✅ |
| 2 | HotelCard statik + CSS + tıklama + klavye | ✅ |
| 2b | Etiket, öne çıkan amenity, puanlar, rozet | ✅ |
| 3 | Haversine + en yakın highlight + nearby satırı | ✅ |
| — | Results başlığı: `h1` "Hotels in Istanbul" + derived sayaç | ✅ |
| 4 | Açıklama toggle'ı → **Adım 8'e taşındı**: `ExpandableText` (children, aria-expanded, CSS rotate) | — |
| 5 | Carousel: 6 slide, `translateX` + transition, pill dot'lar, `stopPropagation`; rozet/kalp şeridin **kardeşi**; sonra stretched-link ile karşılaştır | ⏳ (Adım 7'den sonra) |
| 5b | Aktif kart: ekran ortasındaki kart (IntersectionObserver, `rootMargin: '-50% 0px -50% 0px'`, custom hook) → `hotel-card--active` + carousel autoplay | ⏳ |
| **6a** | **Tarih yardımcıları (`toISODate`, `addDays`, `formatDate`) + global `initialState`** | **🔵 şu an** |
| 6b | Global reducer iskeleti + `BookingProvider` + `useBooking` hook + App'i sarmak | |
| 6c | DateSearchBar statik: global state'ten okunan tarih ve misafirler | |
| 6d | Panel aç/kapa (lokal `openPanel`) | |
| 7a | `MonthGrid`: bir ayın statik takvimi (ayın günleri, Pazartesi ofseti) | |
| 7b | İki ay + ‹ › gezinme | |
| 7c | Taslak reducer + `SELECT_DAY` + aralık boyama | |
| 7d | Geçmiş günler pasif + "kural nerede yaşamalı" tartışması | |
| 7e | Misafir paneli ± (nested state) | |
| 7f | Search → `APPLY_SEARCH` (ilk global action) | |
| 7g | Gece sayısı + kartlarda "N nights, X adults · €toplam" | |
| 7h | Instagram tarzı yüzen menü, sadece mobil (Bulton `MobileActionBar.jsx/.css` gibi): Explore, Saved, yükseltilmiş Search, Booking; inline SVG | |
| 8 | HotelDetailPage: `useParams` ile otel (bulunamazsa "Otel bulunamadı"), aynı DateSearchBar, bilgiler, `ExpandableText`, amenity'ler (otel ve oda ayrımı istenirse data'ya oda amenity'leri eklenir), bütün odalar + toplam fiyat, kapasite yetersiz odalar pasif | |
| 9 | `SELECT_ROOM` + rezervasyon özeti + `CONFIRM_BOOKING`; tarih değişince seçim doğru güncellenmeli | |
| 10 | Bonus: favoriler (kalp, `TOGGLE_FAVORITE`, global) | |

Opsiyonel alıştırma (önerildi): `getTopRatedInDistrict(hotel, hotels)` (derived rozet).

## Şu an: Edit 21 (verildi, henüz yazılmadı)

Yeni dosya `src/utils/date.js`, ilk fonksiyon:

```js
export function toISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
```

Anlatılanlar: aylar 0'dan başlar, `toISOString` UTC tuzağı, `padStart` (string
karşılaştırma için zorunlu), saf fonksiyon (`new Date()` içeride çağrılmıyor → test
edilebilir). Console testi:

```js
const lateNight = new Date(2026, 11, 18, 1, 30);
lateNight.toISOString().slice(0, 10)   // '2026-12-17' ❌
toISODate(lateNight)                   // '2026-12-18' ✅
toISODate(new Date(2026, 0, 5))        // '2026-01-05'
```

Sonra sırayla: `addDays(iso, days)` (ISO'yu `new Date(y, m - 1, d)` ile yerel parse et,
`setDate(getDate() + days)`, `toISODate`) → `formatDate(iso)` → `'dd.mm.yyyy'` →
global `initialState` (Adım 6b'nin context dosyasında).

## İlkay'da sık görülen hatalar (review'da özellikle bak)

- VS Code auto-complete'in yanlış öneri seçmesi: eksik import'lar, `HotelResultsPage.map`,
  `a.lat2ng`. Öneri: öneri listesi açılınca `Esc`.
- BEM block adında eksik `s` (`hotel-result__…`), class yazım hataları (`__starts`, `__review`).
- CSS: `var()` unutmak, bir özelliğe başka bir özelliğin değerini vermek.
- Kaydetmemek / console'daki kopyayı düzeltip dosyayı unutmak.
- `l` / `I` karışıklığı (`lng` yerine `Ing`).
