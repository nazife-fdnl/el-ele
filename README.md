# El Ele 🤝

> **English:** El Ele is a disaster-response web app for earthquakes in Türkiye that matches people who need help with nearby volunteers, shows live earthquake data and offers offline-friendly emergency tools.

🌐 **Canlı site:** https://el-ele.vercel.app
📱 **Google Play:** https://play.google.com/store/apps/details?id=com.elele.deprem

## Ne işe yarar?

El Ele, deprem sonrasında **yardıma ihtiyacı olanlarla yardım edebilecek kişileri** konuma göre buluşturan bir uygulamadır. Bu depo, uygulamanın **web sürümünü** (Next.js) içerir. Web sitesi mobil uygulamayla **aynı Supabase veritabanını** kullanır: sitede açılan bir talep uygulamada, uygulamada açılan bir talep sitede görünür.

Hesap açmak gerekmez. Konum izni verilmezse konum IP adresinden tahmin edilmez; kullanıcı ilini listeden seçer ve il merkezi yaklaşık konum olarak kullanılır.

## Özellikler

- **Yardıma İhtiyacım Var / Yardım Edebilirim** (`/ihtiyacim-var`, `/yardim-edebilirim`): ihtiyaç türü seçimi (enkaz, su, yiyecek, ilaç, ilk yardım, barınak, kan vb.), konum, not ve telefon; sonunda en yakın eşleşmeler listelenir. Kan ihtiyacında kan grubu da sorulur.
- **Aciliyet değerlendirmesi (isteğe bağlı):** Kullanıcı açıkça izin verirse, "ihtiyacım var" talebindeki not arka planda bir Supabase Edge Function'a (`analyze-urgency`) gönderilir ve aciliyet seviyesi bir yapay zekâ hizmetiyle (Anthropic) belirlenir. Telefon ve konum gönderilmez. Analiz başarısız olursa talep "normal" aciliyetle kalır. *(Edge Function kodu bu depoda değildir.)*
- **Canlı harita** (`/harita`): yardım talepleri (kırmızı, kritik olanlar koyu kırmızı) ve yardım teklifleri (yeşil); Leaflet + OpenStreetMap, Supabase Realtime ile anlık güncellenir.
- **Yardımcı paneli** (`/yardimci-paneli`): bekleyen talepler önce aciliyete, sonra uzaklığa göre sıralanır.
- **Telefon gizliliği:** Telefon numaraları talep tablosunda tutulmaz; ayrı, kilitli bir tablodadır ve yalnızca "Ara" düğmesine basıldığında tek tek açılır.
- **Son depremler** (`/depremler`): AFAD verisi (sunucu fonksiyonu → doğrudan AFAD → yedek olarak Kandilli), liste veya harita görünümü, 3.0+ filtresi.
- **Afet modu** (`/afet-modu`): sadece hayati düğmelerin olduğu sade, koyu ekran. Son 3 saatte kullanıcının 150 km yakınında 5.0+ bir deprem olduysa bir kez otomatik açılır.
- **Acil buton** (`/acil`): 3 saniye basılı tut → 5 saniye iptal süresi → kritik öncelikli yardım talebi, kayıtlı acil kişilere konumlu SMS taslağı ve 112'yi arama düğmesi.
- **Fener / SOS** (`/fener`): ekran ışığı (destekleyen Android tarayıcılarda flaş) ile sürekli ışık veya mors SOS; düdük sesi (Web Audio).
- **Yakındakiler** (`/yakindakiler`): yakındaki market, bakkal, fırın ve eczaneler (sunucu fonksiyonu üzerinden Google Places, yedek olarak OpenStreetMap/Overpass); kullanıcılar "açık / kapalı / stok yok" bildirebilir.
- **Deprem çantası** (`/canta`): AFAD önerilerine göre kontrol listesi, işaretler tarayıcıda saklanır.
- **"Depremde Ne Yaparsın?" oyunu** (`/oyun`): deprem öncesi, anı ve sonrası için AFAD önerilerine dayalı bölümler.
- **Konuşalım** (`/konusalim`): anahtar kelimeye dayalı, psikolojik ilk yardım ilkelerine göre yazılmış otomatik destek sohbeti. Yapay zekâ kullanmaz, mesajlar tarayıcıdan çıkmaz.
- **Bildir / gizle / engelle:** uygunsuz ilanlar şikâyet edilebilir.

## Ekran görüntüleri

Aşağıdaki görüntüler **mobil uygulamadan** alınmıştır; web sürümü aynı tasarımı kullanır.

<p align="center">
  <img src="docs/ana-sayfa.png" width="250" alt="Ana sayfa" />
  <img src="docs/harita.png" width="250" alt="Canlı harita" />
  <img src="docs/afet-modu.png" width="250" alt="Afet modu" />
</p>

## Teknolojiler

| Alan | Kullanılan |
|---|---|
| Çatı | Next.js 16.2.6 (App Router), React 19.2.4, TypeScript 5 |
| Stil | Tailwind CSS 4 |
| Veritabanı / gerçek zamanlı | Supabase (`@supabase/supabase-js` 2.x): Postgres, Realtime, Edge Functions |
| Harita | Leaflet 1.9 + react-leaflet 5, OpenStreetMap |
| İkonlar | lucide-react |
| Veri kaynakları | AFAD, Kandilli, Google Places (sunucu tarafında), OpenStreetMap Overpass |
| Yayın | Vercel |

## Yerelde çalıştırma

Gereksinim: Node.js 20+ ve npm.

```bash
git clone https://github.com/nazife-fdnl/el-ele.git
cd el-ele
npm install
cp .env.example .env.local   # Supabase bilgilerini doldurun
npm run dev
```

Ardından http://localhost:3000 adresini açın. Diğer komutlar: `npm run build`, `npm start`, `npm run lint`.

Supabase bilgileri girilmezse site açılır ancak talep oluşturma, canlı harita gibi veritabanına bağlı özellikler çalışmaz.

## Ortam değişkenleri

| Değişken | Açıklama |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase proje adresi |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon (herkese açık) anahtarı |

Örnek için `.env.example` dosyasına bakın. Gerçek anahtarlar depoya eklenmez (`.env*` dosyaları `.gitignore` içindedir).

## Proje yapısı

```
src/
├── app/            # Sayfalar (App Router): /, /harita, /depremler, /acil, /afet-modu,
│                   # /fener, /yakindakiler, /canta, /oyun, /konusalim, /ogren,
│                   # /araclar, /hakkinda, /ihtiyacim-var, /yardim-edebilirim, /yardimci-paneli
├── components/     # Ortak bileşenler: RequestFlow, RequestCard, LeafletMap,
│                   # LocationPicker, NeedGrid, ReportDialog, Whistle, Header, BottomNav
└── lib/            # İş mantığı: supabase, store (talepler), earthquakes, places,
                    # afetModu, moderation, destekBot, oyun, canta, morse, sounds ...
public/             # Logo, sesler, destek.html, gizlilik.html
docs/               # README ekran görüntüleri
```

## Geliştirici

**Nazife Fidanol** · [Portfolyo](https://nazife-fdnl.github.io/) · [GitHub](https://github.com/nazife-fdnl)

## Lisans

MIT. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.
