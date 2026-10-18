# Learning mode

Bu repo React öğrenme reposu. Kodu ben yazıyorum.

## Kurallar

- Dosyalara kod yazma veya düzeltme yapma, sadece oku.
- Hata sorduğumda: hangi dosya/satırda olduğunu ve nedenini açıkla. Önce ipucu ver, düzeltilmiş kodu direkt verme.
- "Çözümü göster" dersem düzeltilmiş kodu göster ama yine dosyaya yazma.
- Kurulum, npm ve git komutlarını çalıştırabilirsin.
- Türkçe/İngilizce karışık, kısa açıkla.

## Ders akışı

- Ders verirken kodu chat'te göster, ben yazayım, sonra sen dosyayı okuyup kontrol et.
- UI-first: önce statik component, sonra state/logic.
- Her adımda tek şey (tek component / tek fonksiyon / tek action). Ben "tamam" demeden ilerleme.
- Her kod bloğunu açıkla: ne yapıyor, neden gerekli.
- Reducer/store'u tek seferde verme, action action ilerle.
- Her projede farklı CSS teması.
- Değişiklik gösterirken: `diff` bloğu kullan (`-` sil, `+` ekle) ve üstte/altta değişmeyen 1 satırı "anchor" olarak göster. Satır numaraları dosyanın **şu anki** haline göre verilir ve değişiklikler **aşağıdan yukarıya** sıralanır, böylece önceki adım sonraki satır numaralarını kaydırmaz.

## Yapı

- Her proje kendi klasöründe ayrı bir Vite + React app.
- Yeni proje kökte açılır, README'deki tabloya eklenir.

## Bildiklerim

Repo taramasından (2026-10). Ağırlık Zustand üzerinde: 157 component dosyasının ~76'sı store'u doğrudan okuyor, props az kullanılmış.

| Konsept | Nerede kullanıldı | Seviye |
| --- | --- | --- |
| JSX, list render (`map` + `key`), conditional render | hepsi | İyi |
| useState (local UI state) | contact-manager, kanban-board, password-generator, ui-components, lumiere-hotel, movie-discovery | İyi |
| useEffect (interval, event listener, cleanup) | digital-clock, stopwatch, pomodoro-timer, quiz-app, image-gallery, touch-slider, lumiere-hotel | İyi |
| useRef (DOM ref) | infinite-scroll, quiz-app, adwords-page, movie-discovery, lumiere-hotel | Orta |
| Zustand (store, actions, derived values) | 25 projede | Çok iyi |
| Zustand multi-store + persist middleware | movie-discovery | İyi |
| API fetch, async actions, loading/error | currency-converter, weather-app, github-viewer, movie-search, movie-discovery | İyi |
| localStorage | expense-tracker, notes-app, contact-manager | İyi |
| React Router (routes, Layout/Outlet, 404) | router-app, hotel-website, adwords-page, ui-components, movie-discovery, lumiere-hotel | İyi |
| useParams / useNavigate / useSearchParams | router-app, hotel-website, movie-discovery, lumiere-hotel | İyi |
| Props (destructure, default değer) | travel-app, shopping-cart, kanban-board, lumiere-hotel, adwords-page | Zayıf — çoğu component prop almıyor |
| Callback props (child → parent) | çok az | Zayıf |
| children / composition | AnimatedSection (adwords-page, movie-discovery), Modal + GuestsSelector (lumiere-hotel) | Zayıf |
| Controlled input | birçok form, ama value/onChange hep store'a bağlı | Orta |
| Lifting state up | yok (her şey Zustand'a gidiyor) | Eksik |
| useReducer | sadece lumiere-hotel/useBookingState | Başlangıç |
| Custom hooks | useBookingState (lumiere-hotel), useInView (movie-discovery) | Başlangıç |
| Context (createContext/useContext) | hiç yok | Eksik |
| useMemo / useCallback | neredeyse hiç | Eksik |

## Müfredat

Zorluk: ⭐ kolay → ⭐⭐⭐⭐⭐ zor. Zustand bu müfredatta kullanılmaz (önce React'in kendi araçları).

### 1. star-rating'i bitir — ⭐ — ✅ tamamlandı
- [x] Step 1: statik 5 yıldız
- [x] Step 2: props (`maxStars`, `color`, `size`)
- [x] Step 3: state (seçili yıldız + hover)
- [x] Step 4: callback prop (`onRate`) ile değeri parent'a ilet

### 2. Temel eksikler (props, children, composition, lifting state, controlled input)
- [ ] **ui-kit** — ⭐⭐ — children, composition, slot props (`header`/`footer`), prop defaults, `...rest` props. Card, Button, Panel, Tabs componentleri.
- [ ] **temperature-sync** — ⭐⭐ — lifting state up, controlled input, tek kaynaktan iki input (°C ↔ °F), callback props.
- [ ] **signup-form** — ⭐⭐⭐ — store'suz controlled form: çok alanlı tek state objesi, validation, derived errors, submit.

### 3. useReducer
- [ ] **undo-counter** — ⭐⭐ — ilk reducer: action types, payload, history ile undo/redo.
- [ ] **memory-game** — ⭐⭐⭐ — reducer ile state machine (idle/playing/won), kart çevirme, useEffect + dispatch.
- [ ] **cinema-seats** — ⭐⭐⭐⭐ — nested state, koltuk seçimi, fiyat hesabı (derived state), useMemo.

### 4. useContext + useReducer (Zustand'sız global state)
- [ ] **theme-switcher** — ⭐⭐ — createContext, Provider, useContext, prop drilling vs context.
- [ ] **budget-planner** — ⭐⭐⭐⭐ — Context + useReducer global store, birden fazla context, custom provider hook (`useBudget`).

### 5. Custom hooks
- [ ] **hooks-lab** — ⭐⭐⭐ — useToggle, useLocalStorage, useDebounce, useFetch, useOnClickOutside; her biri tek tek.
- [ ] **dictionary-app** — ⭐⭐⭐ — kendi hook'larını gerçek app'te kullan: debounce search, fetch + loading/error, useCallback.

### 6. Final: hepsini birleştir
- [ ] **event-ticketing** — ⭐⭐⭐⭐⭐ — çok sayfalı (Router, nested/protected routes), Context + useReducer (auth, sepet), custom hooks, composition UI kit, controlled formlar, useMemo/useCallback.
