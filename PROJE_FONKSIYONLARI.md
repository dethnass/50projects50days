# 🎯 50 Projects - Detaylı Fonksiyon Analizi ve Keşif Raporu

Bu dokümantasyon, projede yer alan tüm mini uygulamaların fonksiyonlarını, kullanılan teknikleri ve öğrenme hedeflerini detaylı bir şekilde açıklar.

---

## 📚 İçindekiler

1. [UI/UX Animasyon Projeleri](#1-uiux-animasyon-projeleri)
2. [API Entegrasyon Projeleri](#2-api-entegrasyon-projeleri)
3. [Veri Yönetimi ve Storage Projeleri](#3-veri-yönetimi-ve-storage-projeleri)
4. [Canvas ve Çizim Projeleri](#4-canvas-ve-çizim-projeleri)
5. [Oyun Projeleri](#5-oyun-projeleri)
6. [Form ve Input Projeleri](#6-form-ve-input-projeleri)
7. [Zamanlayıcı ve Sayaç Projeleri](#7-zamanlayıcı-ve-sayaç-projeleri)

---

## 1. UI/UX Animasyon Projeleri

### 1.1 **Expanding Cards** (Genişleyen Kartlar)
📁 Klasör: `expanding-cards`

**Fonksiyonlar:**
- `removeActiveClasses()` - Tüm kartlardan 'active' sınıfını kaldırır

**Kullanılan Teknikler:**
- Event delegation ile click handling
- CSS transition ile smooth animasyon
- classList API kullanımı
- forEach ile DOM traversal

**Öğrenilen Beceriler:**
- CSS flexbox ile dinamik genişlik
- Transform ve transition özellikleri
- Event listener yönetimi

---

### 1.2 **Progress Steps** (İlerleme Adımları)
📁 Klasör: `progress-steps`

**Fonksiyonlar:**
- `update()` - Progress bar ve buton durumlarını günceller
  - Circle (daire) elementlerini aktifleştirir/deaktive eder
  - Progress bar genişliğini hesaplar: `(actives.length - 1) / (circles.length - 1) * 100`
  - Butonları disable/enable eder (sınır kontrolü)

**Kullanılan Teknikler:**
- Durum yönetimi (state management) - `currentActive` değişkeni
- Dinamik CSS width hesaplama
- Button disabled attribute kontrolü
- Oransal hesaplama (percentage calculation)

**Öğrenilen Beceriler:**
- Multi-step form UI paterni
- Conditional rendering
- Button state management

---

### 1.3 **Rotating Navigation Animation** (Dönen Navigasyon)
📁 Klasör: `rotating-nav-animation`

**Fonksiyonlar:**
- Event listener'lar ile açma/kapama toggle

**Kullanılan Teknikler:**
- CSS transform: rotate() ve origin kontrolü
- classList.add/remove ile state değişimi
- Fixed positioning ve z-index yönetimi

**Öğrenilen Beceriler:**
- Advanced CSS transforms
- Circular navigation pattern
- Overlay ve modal benzeri UI

---

## 2. API Entegrasyon Projeleri

### 2.1 **Movie App** (Film Uygulaması)
📁 Klasör: `movie-app`

**Fonksiyonlar:**
- `getMovies(url)` - TMDB API'den film verilerini çeker (async)
- `showMovies(movies)` - Film kartlarını DOM'a render eder
- `getClassByRate(vote)` - Oy ortalamasına göre renk sınıfı döner
  - 8+: 'green'
  - 5-7.9: 'orange'
  - 0-4.9: 'red'

**Kullanılan Teknikler:**
- Async/await ile API çağrıları
- Template literals ile dinamik HTML
- Destructuring: `{ title, poster_path, vote_average, overview }`
- Form submit event preventDefault
- Image path concatenation

**API Endpoint:**
```javascript
API_URL = 'https://api.themoviedb.org/3/discover/movie'
SEARCH_API = 'https://api.themoviedb.org/3/search/movie'
```

**Öğrenilen Beceriler:**
- RESTful API tüketimi
- Conditional styling
- Search functionality
- Image optimization

---

### 2.2 **Dad Jokes** (Baba Şakaları)
📁 Klasör: `dad-jokes`

**Fonksiyonlar:**
- `generateJoke()` - icanhazdadjoke.com API'den şaka çeker (async/await)

**Kullanılan Teknikler:**
- Fetch API ile GET request
- Custom headers: `Accept: 'application/json'`
- innerHTML ile içerik güncelleme
- Button click event

**API Endpoint:**
```javascript
'https://icanhazdadjoke.com'
```

**Alternatif Yaklaşım:**
Kod içinde `.then()` chain yaklaşımı da yorum satırı olarak gösterilmiş

**Öğrenilen Beceriler:**
- Simple API integration
- JSON parsing
- Async/await vs Promises karşılaştırması

---

### 2.3 **GitHub Profiles** (GitHub Profilleri)
📁 Klasör: `github-profiles`

**Fonksiyonlar:**
- `getUser(username)` - Kullanıcı bilgilerini çeker
  - Try-catch ile hata yönetimi
  - 404 kontrolü
- `getRepos(username)` - Kullanıcının repolarını çeker
- `createUserCard(user)` - Kullanıcı kartı oluşturur
- `createErrorCard(msg)` - Hata mesajı gösterir
- `addReposToCard(repos)` - İlk 5 repo'yu listeler
  - `.slice(0, 5)` ile limit
  - `.forEach()` ile döngü

**Kullanılan Teknikler:**
- Axios kütüphanesi kullanımı
- Multiple API calls (user + repos)
- Error handling ve user feedback
- Dynamic link creation (target="_blank")
- Array methods: slice, forEach

**API Endpoint:**
```javascript
'https://api.github.com/users/'
'https://api.github.com/users/[username]/repos'
```

**Öğrenilen Beceriler:**
- External library usage (axios)
- Error boundary pattern
- Nested API calls
- Sort parameter (?sort=created)

---

### 2.4 **Pokedex** (Pokédex)
📁 Klasör: `pokedex`

**Fonksiyonlar:**
- `fetchPokemons()` - 150 Pokemon'u sırayla çeker (async loop)
- `getPokemon(id)` - Tek Pokemon verisi çeker
- `createPokemonCard(pokemon)` - Pokemon kartı oluşturur
  - Type'a göre renk ataması
  - ID formatlaması: `padStart(3, '0')` (001, 002, ...)
  - İsim kapitalizasyonu

**Kullanılan Teknikler:**
- For loop ile sequential API calls
- Color mapping object (type → color)
- String manipulation: toUpperCase, slice, padStart
- Array methods: map, find, indexOf
- Dynamic background color

**Veri Yapısı:**
```javascript
colors = {
    fire: '#FDDFDF',
    grass: '#DEFDE0',
    water: '#DEF3FD',
    // ... diğer tipler
}
```

**API Endpoint:**
```javascript
'https://pokeapi.co/api/v2/pokemon/[id]'
```

**Öğrenilen Beceriler:**
- Loop içinde async calls
- Data transformation
- Color theming
- String formatting

---

## 3. Veri Yönetimi ve Storage Projeleri

### 3.1 **Notes App** (Not Uygulaması)
📁 Klasör: `notes-app`

**Fonksiyonlar:**
- `addNewNote(text = '')` - Yeni not oluşturur
  - Markdown desteği: `marked(text)` kütüphanesi
  - Edit/Delete butonları
  - Textarea ve preview toggle
- `updateLS()` - LocalStorage'ı günceller
  - Tüm textarea değerlerini toplar
  - JSON.stringify ile serialize eder

**Kullanılan Teknikler:**
- LocalStorage API
  - `localStorage.getItem('notes')`
  - `localStorage.setItem('notes', JSON.stringify(notes))`
- JSON.parse/stringify
- Markdown rendering (marked.js kütüphanesi)
- Toggle class pattern
- Input event listener
- querySelector ile nested element selection

**Veri Yapısı:**
```javascript
notes = [
    "# Not başlığı\nİçerik...",
    "**Kalın** metin örneği"
]
```

**Öğrenilen Beceriler:**
- Persistent data storage
- Markdown syntax
- CRUD operations (Create, Read, Delete)
- Toggle UI pattern

---

### 3.2 **Todo List** (Yapılacaklar Listesi)
📁 Klasör: `todo-list`

**Fonksiyonlar:**
- `addTodo(todo)` - Yeni todo ekler
  - Completed state kontrolü
  - Click ile toggle
  - Right-click (contextmenu) ile silme
- `updateLS()` - LocalStorage'ı günceller
  - Todo text + completed state'i kaydeder

**Kullanılan Teknikler:**
- LocalStorage persistence
- Right-click event: `contextmenu`
- `preventDefault()` ile default context menu engelleme
- classList.toggle kullanımı
- Object state management:
```javascript
{
    text: "Todo metni",
    completed: true/false
}
```

**Event Types:**
- `submit` - Form gönderme
- `click` - Todo tamamlama
- `contextmenu` - Sağ tık ile silme

**Öğrenilen Beceriler:**
- Context menu customization
- State persistence
- Toggle patterns
- Object-based data storage

---

## 4. Canvas ve Çizim Projeleri

### 4.1 **Drawing App** (Çizim Uygulaması)
📁 Klasör: `drawing-app`

**Fonksiyonlar:**
- `drawCircle(x, y)` - Fırça ucu için daire çizer
  - `ctx.arc()` API kullanımı
  - `Math.PI * 2` ile tam daire (360°)
- `drawLine(x1, y1, x2, y2)` - İki nokta arası çizgi
  - `ctx.moveTo()` ve `ctx.lineTo()`
  - Smooth line rendering
- `updateSizeOnScreen()` - Ekranda fırça boyutunu gösterir

**Canvas Events:**
- `mousedown` - Çizmeye başla (isPressed = true)
- `mouseup` - Çizmeyi durdur (isPressed = false)
- `mousemove` - Fare hareket ederken çiz (isPressed ise)

**Canvas Context API:**
```javascript
ctx.beginPath()
ctx.arc(x, y, radius, startAngle, endAngle)
ctx.fillStyle = color
ctx.fill()
ctx.strokeStyle = color
ctx.lineWidth = size
ctx.stroke()
ctx.clearRect(x, y, width, height)
```

**Öğrenilen Beceriler:**
- HTML5 Canvas API mastery
- Mouse event coordinates (offsetX, offsetY)
- Drawing algorithms
- Color picker integration
- Clear canvas functionality

---

## 5. Oyun Projeleri

### 5.1 **Insect Catch Game** (Böcek Yakalama Oyunu)
📁 Klasör: `insect-catch-game`

**Fonksiyonlar:**
- `startGame()` - Zamanlayıcıyı başlatır (setInterval)
- `increaseTime()` - Süreyi artırır ve formatlar (mm:ss)
  - Matematiksel hesaplamalar: `Math.floor(seconds / 60)`
  - Zero-padding: `m < 10 ? '0${m}' : m`
- `createInsect()` - Rastgele konumda böcek oluşturur
  - Rastgele rotasyon: `Math.random() * 360`
- `getRandomLocation()` - Ekranda rastgele x,y koordinatı döner
  - Screen bounds kontrolü (100px margin)
- `catchInsect()` - Böcek yakalandığında
  - Animasyon ekle (.caught class)
  - 2 saniye sonra DOM'dan kaldır
  - 2 yeni böcek ekle (exponential growth)
- `addInsects()` - Delay ile yeni böcekler ekler (1000ms, 1500ms)
- `increaseScore()` - Skoru artırır
  - 20+ skor için easter egg mesajı gösterir

**Game Mechanics:**
- Multi-screen navigation (screens[0].classList.add('up'))
- Exponential difficulty (her yakalamada +2 böcek)
- Time tracking
- Score tracking
- Image selection phase

**Matematik ve Algoritmalar:**
```javascript
// Zaman formatı
m = Math.floor(seconds / 60)  // Dakika
s = seconds % 60              // Saniye
// Rastgele konum
x = Math.random() * (width - 200) + 100
```

**Öğrenilen Beceriler:**
- Game loop patterns
- Random positioning
- Exponential difficulty curves
- Time formatting
- Multi-stage game flow

---

### 5.2 **Random Choice Picker** (Rastgele Seçim Yapıcı)
📁 Klasör: `random-choice-picker`

**Fonksiyonlar:**
- `createTags(input)` - Virgülle ayrılmış metni tag'lere çevirir
  - `.split(',')` ile ayırma
  - `.filter()` ile boşları temizleme
  - `.map(tag => tag.trim())` ile whitespace temizleme
- `randomSelect()` - Rastgele seçim animasyonu
  - 30 iterasyon (3 saniye @ 100ms intervals)
  - Her iterasyonda rastgele tag vurgula
  - 100ms highlight + 100ms remove döngüsü
  - Final: Bir tag'i vurgulu bırak
- `pickRandomTag()` - Rastgele tag elementi döner
  - `Math.floor(Math.random() * tags.length)`
- `highlightTag(tag)` / `unHighlightTag(tag)` - Vurgulama toggle

**Animasyon Mantığı:**
```javascript
setInterval(() => {
    highlight random tag
    setTimeout(() => unhighlight, 100)
}, 100)
// 30 iterasyon sonra dur
// Final seçimi göster
```

**Öğrenilen Beceriler:**
- String manipulation (split, filter, map, trim)
- setInterval ve setTimeout kombinasyonu
- Animation timing
- Random selection algorithm
- Keyboard event (Enter key)

---

## 6. Form ve Input Projeleri

### 6.1 **Password Generator** (Şifre Üretici)
📁 Klasör: `password-generator`

**Temel HTML Yapısı:**
- Password length input (4-20)
- Checkbox'lar:
  - Uppercase letters
  - Lowercase letters
  - Numbers
  - Symbols
- Generate button
- Copy to clipboard button

**Beklenen Fonksiyonlar (script.js'de):**
- Character set oluşturma
- Rastgele karakter seçimi
- Clipboard API kullanımı
- Form validation

**Öğrenilen Beceriler:**
- Random string generation
- Clipboard API
- Form checkbox handling
- Character sets

---

## 7. Zamanlayıcı ve Sayaç Projeleri

### 7.1 **Incrementing Counter** (Artan Sayaç)
📁 Klasör: `incrementing-counter`

**Fonksiyonlar:**
- `updateCounter()` - Sayacı kademeli olarak artırır
  - Data attribute'tan hedef değer okur: `data-target`
  - Artış miktarı: `target / 200` (smooth animation için)
  - `Math.ceil()` ile yukarı yuvarlama
  - `setTimeout(updateCounter, 1)` ile recursive call (1ms delay)

**Algoritma:**
```javascript
// Her adımda:
increment = target / 200
if (current < target) {
    current += increment
    setTimeout(updateCounter, 1) // Recursive
} else {
    current = target // Final değer
}
```

**Öğrenilen Beceriler:**
- Data attributes (data-*)
- Recursive setTimeout pattern
- Progressive animation
- Math.ceil() usage
- Dynamic number formatting

---

### 7.2 **Auto Text Effect** (Otomatik Metin Efekti)
📁 Klasör: `auto-text-effect`

**Fonksiyonlar:**
- `writeText()` - Metni harf harf yazar (typewriter effect)
  - `text.slice(0, idx)` ile substring
  - `idx++` ile sıradaki harf
  - Loop: `idx > text.length` ise sıfırla
  - `setTimeout(writeText, speed)` ile recursive

**Dinamik Hız Kontrolü:**
```javascript
speed = 300 / speedEl.value
// speedEl.value = 1 → 300ms delay
// speedEl.value = 3 → 100ms delay
// speedEl.value = 10 → 30ms delay
```

**Öğrenilen Beceriler:**
- Typewriter animation pattern
- String slicing
- Recursive setTimeout
- Input range ile speed control
- Infinite loop pattern

---

## 8. Drag & Drop Projeleri

### 8.1 **Drag N Drop** (Sürükle Bırak)
📁 Klasör: `drag-n-drop`

**Drag Events:**
- `dragstart` - Sürükleme başladı
  - Class ekle: 'hold'
  - setTimeout ile 'invisible' yap (original'i gizle)
- `dragend` - Sürükleme bitti
  - Class'ı reset et
- `dragover` - Element üzerinde gezinme
  - `preventDefault()` gerekli (drop'a izin vermek için)
- `dragenter` - Element içine girildi
  - 'hovered' class ekle (visual feedback)
- `dragleave` - Element dışına çıkıldı
  - 'hovered' class kaldır
- `drop` - Element bırakıldı
  - `append(fill)` ile elementi ekle
  - Class'ı temizle

**Drag & Drop API Akışı:**
```
1. dragstart → Element başla (hold class)
2. dragenter → Hedef vurgula (hovered)
3. dragover  → İzin ver (preventDefault)
4. drop      → Elementi ekle (append)
5. dragend   → Temizlik
```

**Öğrenilen Beceriler:**
- HTML5 Drag & Drop API
- Event.preventDefault() necessity
- this.className manipulation
- DOM append() method
- Multi-event coordination

---

### 8.2 **Double Click Heart** (Çift Tık Kalp)
📁 Klasör: `double-click-heart`

**Fonksiyonlar:**
- Double-click detection (manual)
  - İlk tıklama: Zamanı kaydet
  - İkinci tıklama: Zaman farkı < 800ms ise double-click
- `createHeart(e)` - Kalp ikonu oluşturur
  - Mouse coordinates: `e.clientX`, `e.clientY`
  - Offset hesaplama: `x - e.target.offsetLeft`
  - Position: absolute (top, left)
  - 1 saniye sonra remove

**Double-Click Algoritması:**
```javascript
if (clickTime === 0) {
    clickTime = Date.now()
} else {
    if ((Date.now() - clickTime) < 800) {
        // DOUBLE CLICK!
        createHeart()
        clickTime = 0
    } else {
        // Timeout, reset
        clickTime = Date.now()
    }
}
```

**Öğrenilen Beceriler:**
- Manual double-click detection
- Date.now() usage
- Mouse coordinate calculations
- Offset positioning
- Temporary element creation

---

## 🎓 Genel Öğrenme Hedefleri

### JavaScript Temel Becerileri:
✅ DOM Manipulation (createElement, appendChild, innerHTML)
✅ Event Handling (click, input, submit, mousedown, etc.)
✅ Array Methods (forEach, map, filter, slice, find)
✅ String Methods (split, trim, slice, toUpperCase)
✅ Math Operations (random, floor, ceil)
✅ Async Programming (async/await, Promises)

### CSS Becerileri:
✅ Flexbox & Grid
✅ Transitions & Animations
✅ Transform (rotate, scale, translate)
✅ Positioning (absolute, relative, fixed)
✅ CSS Variables

### API ve Kütüphaneler:
✅ Fetch API
✅ LocalStorage API
✅ Canvas API
✅ Drag & Drop API
✅ Clipboard API
✅ External APIs (TMDB, GitHub, PokeAPI, icanhazdadjoke)

### Tasarım Paternleri:
✅ State Management
✅ Event Delegation
✅ Observer Pattern (timers, intervals)
✅ Recursive Functions
✅ Toggle Patterns
✅ CRUD Operations

---

## 🚀 Nasıl Kullanılır?

Her proje bağımsız çalışır:

```bash
# Tarayıcıda açmak için:
cd expanding-cards
# index.html'i tarayıcıda aç
```

**Gereksinimler:**
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet bağlantısı (API'ler ve CDN'ler için)
- LocalStorage support

**Build Tool Gerekmez:**
- ❌ npm install yok
- ❌ webpack yok
- ❌ babel yok
- ✅ Sadece HTML dosyasını aç!

---

## 📊 Proje İstatistikleri

- **Toplam Proje:** 50
- **Toplam Kod Satırı:** ~5000+ (JavaScript)
- **Kullanılan API:** 5+ (TMDB, GitHub, PokeAPI, icanhazdadjoke, RandomUser)
- **Kullanılan External Library:** 3 (Axios, Marked.js, Font Awesome)
- **Zorluk Seviyesi:** Başlangıç → Orta

---

## 🎯 Sonuç

Bu proje koleksiyonu, modern web geliştirme becerilerini pratik yaparak öğrenmek için mükemmel bir kaynaktır. Her proje, belirli bir konsepti veya tekniği öğretmeye odaklanır ve gerçek dünya uygulamalarında kullanılabilecek patternler içerir.

**Hedef Kitle:**
- Web geliştirme öğrenen başlangıç seviyesi geliştiriciler
- JavaScript becerilerini geliştirmek isteyenler
- Portfolio projeleri arayan geliştiriciler
- Interview hazırlığı yapanlar

**Süre:**
- Her proje: ~1-2 saat
- Toplam: ~50-100 saat (öğrenme süresi dahil)

---

**Son Güncelleme:** 2025
**Lisans:** MIT
**Kaynak:** 50 Projects in 50 Days - Udemy Course
