# Blender'dan Gerçek Yüze: Kafa Performans Videosu Rehberi

Üstte Blender'da müziğe göre mimik yapan çıplak bir 3B kafa, altta aynı ifadeleri aynı saniyede yapan gerçekçi bir insan yüzü. Bu rehber o videoyu baştan sona nasıl kuracağını anlatıyor. Blender'ı bilmen gerekmiyor: animasyonu yazıyla tarif ediyorsun, bir betik Blender'ı arka planda çalıştırıp videoyu kendisi çıkarıyor.

## Mantık: önce Blender, sonra yapay zekâ

Video modeline sadece yazıyla "gülsün, sonra kaşını kaldırsın, sonra dilini çıkarsın" dersen zamanlamayı model seçer. İfadeler müziğe oturmaz, sırası karışır, bazılarını hiç yapmaz.

Bu yöntemde sıra şöyle:

1. **Kuklayı Blender'da oynatırsın.** Hangi ifade hangi saniyede, ışık ne zaman hangi renge dönecek, hepsini sen belirlersin.
2. **O videoyu video modeline hareket referansı olarak verirsin.** Yanına bir de karakterin yüz fotoğrafını koyarsın.
3. **Model kuklayı gerçek bir insana çevirir.** Zamanlama, ifadeler ve ışık Blender'dan gelir; modelin işi sadece yüzü gerçekçi yapmak.

Yani yönetmen sensin, yapay zekâ oyuncu.

## Neler lazım

| Ne | Neden | Not |
|---|---|---|
| Blender | Kuklayı oynatıp videosunu almak için | Ücretsiz, blender.org. Arayüzünü açman gerekmiyor. Betik Blender 5.3 ile denendi. |
| ARKit uyumlu bir kafa rig'i (`.blend`) | Oynatılacak kukla | Hazır rig'i (`kafa.blend`) sayfadan indirebilirsin. Kendi rig'ini kullanacaksan "Rig seçimi" bölümüne bak. |
| `kafa_oynat.py` | Blender'ı arka planda çalıştırıp animasyonu kuran betik | Bu rehberin sonunda tam metni var. |
| Bir yapay zekâ sohbet aracı | Tarifini koreografi dosyasına çevirmek için | ChatGPT, Claude, Gemini fark etmez. |
| Görsel üretim modeli | Karakterin yüz fotoğrafı için | Fotoğraf düzenleme yapabilen herhangi bir model. |
| Reference to Video modeli | Kuklayı gerçek yüze çevirmek için | Bu rehberdeki prompt Meta Muse Video 2 Reference to Video ile denendi. |
| Telifsiz bir müzik | Videonun temposu | Tempoyu (BPM) bilmen işini kolaylaştırır. |
| FFmpeg ya da CapCut | İki videoyu üst üste koyup müziği eklemek için | İkisi de ücretsiz. |

## Rig seçimi

**En kolayı hazır rig:** Sayfadaki `kafa.blend` dosyasını indir. ARKit uyumlu, dişli ve dilli bir kafa; bu rehberdeki komutlar onunla doğrudan çalışır, hiçbir ayar gerekmez. İçinde üç kafa var, betik ortadakini oynatır.

Kendi rig'ini kullanmak istersen:

Betik, yüz ifadeleri **ARKit adlarıyla** tanımlanmış rig'lerle çalışır. ARKit, Apple'ın yüz takibinde kullandığı 52 ifadelik standart listedir: `jawOpen`, `mouthSmileLeft`, `eyeBlinkRight`, `browInnerUp`, `tongueOut` gibi. Rig'ler bu adları farklı yazabilir (`mouthSmile_L`, `MouthSmile.L`). Betik hepsini tanır.

İnternette "ARKit 52 blendshapes head blend" diye aratınca ücretsiz ve ücretli birçok kafa modeli çıkar. Seçerken şunlara bak:

- **İfadeler ARKit adlı olsun.** Ya mesh üzerinde shape key olarak ya da bir kemikte özel özellik (custom property) olarak dururlar. Betik ikisini de bulur.
- **Diş ve dil olsun.** Dil çıkarma, dişli gülümseme gibi ifadeler bunlarsız boş kalır.
- **Saçsız, tek renk (beyaz ya da gri) bir yüz seç.** Üstünde tel kafes çizgileri ve kontrol noktaları varsa daha iyi. Video modeli bunun bir kukla olduğunu, kopyalaması gerekenin sadece hareket olduğunu daha net anlar.
- **Yüz Blender'ın ön görünüşüne (-Y yönüne) baksın.** Çoğu model böyledir. Betik kamerayı buna göre kendisi kurar.
- **Lisansını oku.** Rig'i paylaşan kişi kredi istiyorsa açıklamada adını geç. Ticari kullanım izni olup olmadığına bak.

## Adım 1: Koreografiyi yazıyla tarif et

Koreografi, hangi saniyede hangi ifadenin ve hangi ışığın olacağını söyleyen küçük bir JSON dosyası. Elle yazmana gerek yok. Aşağıdaki promptu bir yapay zekâ sohbet aracına yapıştır, en alttaki "Tarifim" kısmını kendi isteğinle değiştir. Çıkan JSON'u `koreografi.json` adıyla kaydet.

### Koreografi promptu

```text
Aşağıdaki tarifi, kafa_oynat.py adlı Blender betiğinin okuduğu koreografi JSON'una çevir. Sadece JSON ver, açıklama yazma.

Biçim:
{
  "sure": <toplam saniye>,
  "bpm": <şarkının temposu, bilinmiyorsa bu alanı hiç yazma>,
  "ilk_vurus": <seçilen müzik parçasında ilk vuruşun saniyesi, bilinmiyorsa 0>,
  "bolumler": [
    {"t": <başlangıç saniyesi>, "ifade": "<ifade adı>", "isik": "<ışık adı>"}
  ]
}
bpm varsa "t" yerine "olcu" da kullanılabilir (1'den başlar, 4/4 ölçü). O zaman her ifade müzikte bir ölçü başına oturur.

Hazır ifadeler:
notr, gulumseme, disli_gulumseme, kahkaha, kas_oynat (kaşlar sırayla oynar), dil_cikar (dil sallanır, göz kırpar),
goz_kirp_dil, opucuk, saskin, sinsi, burun_kivir, dusunceli, sarki, kizgin (burun kıvırıp diş gösterir)

Hazır ışıklar:
beyaz, kobalt, mor_cyan, magenta_yesil, turkuaz_pembe, kirmizi_mor, sari, turuncu_mavi

Kurallar:
- İlk bölüm her zaman {"t": 0, "ifade": "notr", "isik": "beyaz"} olsun ve en az 1.5 saniye sürsün. Video modeli ilk kareyi yüz fotoğrafıyla eşleştirir.
- Her ifade en az 1.5 saniye sürsün. 20 saniyelik bir videoya 4-6 ifade yeter.
- Ağız ifadelerini (dil_cikar, disli_gulumseme, kahkaha, kizgin) arka arkaya koyma. Araya ağzı kapalı bir ifade (kas_oynat, sinsi, gulumseme) koy, yoksa video modeli ikisini birbirine karıştırabilir.
- Işığı ifadeyle birlikte değiştir. Aynı ışığı arka arkaya iki bölümde kullanma.
- Listede olmayan bir ifade istenirse "ifadeler" anahtarı altında yenisini tanımla:
  "ifadeler": {"yeni_ad": {"ifade": {"<ARKit adı>": 0-1 arası değer, ...}, "kafa": [eğilme, dönme, yatma derece cinsinden, -15 ile 15 arası]}}
  İstersen "alterne": {...} ekle: bölüm içinde her vuruşta bu değerlerle ana ifade arasında gidip gelir (kaş oynatma, dil sallama gibi).
  Gözler kapalı bir ifadeyse "goz_kapali": true yaz.
  ARKit adları: browDownLeft/Right, browInnerUp, browOuterUpLeft/Right, cheekPuff, cheekSquintLeft/Right,
  eyeBlinkLeft/Right, eyeLookDown/In/Out/Up + Left/Right, eyeSquintLeft/Right, eyeWideLeft/Right, jawForward,
  jawLeft, jawRight, jawOpen, mouthClose, mouthDimpleLeft/Right, mouthFrownLeft/Right, mouthFunnel, mouthLeft,
  mouthRight, mouthLowerDownLeft/Right, mouthPressLeft/Right, mouthPucker, mouthRollLower, mouthRollUpper,
  mouthShrugLower, mouthShrugUpper, mouthSmileLeft/Right, mouthStretchLeft/Right, mouthUpperUpLeft/Right,
  noseSneerLeft/Right, tongueOut
- Yeni bir renk istenirse "paletler" altında tanımla:
  "paletler": {"yeni_renk": {"fon": [r, g, b], "sol": [r, g, b], "sag": [r, g, b], "on": 0-1}}
  fon arka plan, sol ve sag yüzün iki yanındaki renkli ışık, on beyaz ön ışığın gücü. Renkler 0-1 arası.

Tarifim:
20 saniye, tempo 104 BPM. Nötr başlasın, sonra dişlerini göstererek gülsün, sonra kaşlarını sırayla oynatsın,
sonra dilini çıkarsın, en sonda kızsın ve gülümseyerek bitirsin. Renkler canlı olsun.
```

### Örnek çıktı

```json
{
  "sure": 20,
  "bpm": 104,
  "ilk_vurus": 0,
  "bolumler": [
    {"olcu": 1, "ifade": "notr", "isik": "beyaz"},
    {"olcu": 2, "ifade": "disli_gulumseme", "isik": "kobalt"},
    {"olcu": 4, "ifade": "kas_oynat", "isik": "mor_cyan"},
    {"olcu": 5, "ifade": "dil_cikar", "isik": "turkuaz_pembe"},
    {"olcu": 6, "ifade": "sinsi", "isik": "magenta_yesil"},
    {"olcu": 7, "ifade": "kizgin", "isik": "kirmizi_mor"},
    {"olcu": 8, "ifade": "gulumseme", "isik": "sari"}
  ]
}
```

### Betiğin kendiliğinden eklediği hareketler

Koreografide yazmasan da betik şunları ekler, kukla canlı durur:

- 2-4 saniyede bir göz kırpma (gözleri kapalı ifadelerde yapılmaz)
- `bpm` verdiysen her vuruşta hafif baş sallama
- İfade geçişlerinde yumuşak geçiş, ışıkta ise vuruşa denk gelen keskin renk değişimi
- `alterne` tanımlı ifadelerde vuruştan vuruşa gidip gelme (kaş oynatma, dil sallama)

### Rig'e özel ayarlar (gerekirse)

Çoğu rig'de gerekmez. Betik rig'i bulamazsa ya da kadraj kötü çıkarsa koreografiye bir `rig` anahtarı ekle:

```json
"rig": {
  "armatur": "HeadRig",
  "kemik": "Face",
  "kafa_kemigi": "head",
  "kadraj": 2.0,
  "kamera": "otomatik",
  "isik": "renkli",
  "gizle": ["Stage_", "Grid"]
}
```

| Anahtar | Ne işe yarar |
|---|---|
| `armatur`, `kemik` | Sahnede birden çok kafa varsa hangisinin oynatılacağı. İfadeler bir kemikteyse o kemiğin adı. |
| `kafa_kemigi` | Kafayı çeviren kemik. Verilmezse adında "head" geçen kemik aranır. |
| `kadraj` | Kafa boyunun kaç katı görünsün. 2.0 baş ve omuz, 1.5 daha yakın. |
| `kamera` | `otomatik` betik önden yakın plan kurar, `sahne` dosyadaki kendi kameranı kullanır. |
| `isik` | `renkli` betik kendi fonunu ve renkli ışıklarını kurar, `sahne` dosyadaki ışıklara dokunmaz. |
| `gizle` | Adı bu kelimelerle başlayan nesneler render'da görünmez. |

## Adım 2: Blender videosunu tek komutla al

`kafa.blend` (rig dosyan), `kafa_oynat.py` ve `koreografi.json` aynı klasörde olsun. O klasörde bir terminal aç.

**Windows (PowerShell):**

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b -Y kafa.blend --python kafa_oynat.py -- koreografi.json cikti
```

**macOS (Terminal):**

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b -Y kafa.blend --python kafa_oynat.py -- koreografi.json cikti
```

Blender sürüm numarası sende farklıysa yolu ona göre düzelt.

- `-b`: Blender pencere açmadan arka planda çalışır.
- `-Y`: İndirdiğin `.blend` dosyasının içindeki gömülü betikler çalışmaz, güvenlik için açık tut. Yüz hiç oynamıyorsa rig'in driver'ları betiğe muhtaç olabilir. O zaman ve sadece dosyaya güveniyorsan `-Y`'yi kaldır.

**Önce birkaç kareye bak.** Tam render dakikalar sürer. Önce şu komutla 5 kareyi resim olarak al, ifadeler ve kadraj doğru mu kontrol et:

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b -Y kafa.blend --python kafa_oynat.py -- koreografi.json cikti --kareler 1,60,150,300,450
```

Kare numarası = saniye x 24 + 1. Örneğin 6. saniye 145. kare.

`cikti` klasöründe şunlar oluşur:

| Dosya | Ne için |
|---|---|
| `rig_ilk_kare.png` | Adım 3'te yüz fotoğrafını üretirken kullanacaksın |
| `rig.mp4` | Adım 4'te video modeline vereceğin hareket videosu. 720x720, 24 fps, sessiz. |
| `sahne.blend` | Oluşan sahne. Merak edersen Blender'da açıp bakabilirsin, şart değil. |

Render süresi bilgisayara göre değişir. Kart grafiği olmayan bir dizüstünde 720 piksel kare başına birkaç saniye sürer. 20 saniyelik video 480 kare olduğu için arkada çalışırken başka işine bakabilirsin. Hızlı bir deneme için komutun sonuna `--onizleme` ekle: yarı çözünürlükte çabuk çıkar. Video modeline göndereceğin son sürümü `--onizleme` olmadan al.

## Adım 3: Karakterin yüz fotoğrafını üret

Video modeli iki şey ister: hareket (Blender videosu) ve kimlik (yüz fotoğrafı). Yüz fotoğrafının duruşu kuklanın ilk karesiyle aynı olmalı. Bu yüzden `rig_ilk_kare.png` dosyasını, fotoğraf düzenleyebilen bir görsel modele ver ve şu promptu kullan:

```text
Use the image only as a composition and pose reference: a 3D head, front-facing, centered, head and upper
shoulders, neutral closed-mouth expression, eyes looking straight into the lens. Replace the 3D head with a
photoreal fictional {KİŞİ} in exactly the same pose, framing, head size, eye line and camera distance.
Look: {GÖRÜNÜŞ}.
Photoreal skin with natural pores and creasing, natural human eyes, 85mm lens look, plain dark backdrop,
soft white light from above. Square 1:1, no text, no watermark, no wireframe, no clay, no 3D render look.
```

`{KİŞİ}` yerine `woman`, `man`, `elderly man` gibi; `{GÖRÜNÜŞ}` yerine saç, göz, ten, kıyafet tarifini yaz. Örnek:

```text
long wavy honey-blonde hair, light blue eyes, soft natural makeup, a few light freckles, small gold stud
earrings, white ribbed tank top
```

İki üç seçenek üret, en doğal olanı seç. **Karakter kurgusal olsun.** Gerçek bir kişinin (ünlü, tanıdık, kendin dahil) fotoğrafını kullanma.

## Adım 4: Video modeline gönder

Reference to Video modeline iki girdi ver:

- **Görsel 1 (`@Image1`):** Adım 3'teki yüz fotoğrafı
- **Video 1 (`@Video1`):** Adım 2'deki `rig.mp4`

Ayarlar:

| Ayar | Değer |
|---|---|
| En boy oranı | 1:1 |
| Çözünürlük | 720p |
| Süre | Blender videosunun süresiyle aynı |
| Ses | Kapalı. Müziği son adımda kendin ekleyeceksin. |

### Ana prompt (kopyala, yapıştır)

```text
Use @Image1 as the first frame and as the person's identity and entire look.
Treat @Video1 as a motion capture reference only. Copy every facial expression exactly, frame for frame:
eyebrows, eyelids, blinks, eye direction, cheeks, mouth shape, teeth, tongue, jaw and head rotation,
with the same timing, the same intensity and the same order. Do not add, skip, soften or reorder any expression.
Also copy the lighting from @Video1: the background colour and the coloured light on the face change
at exactly the same moments and to the same colours.
Never copy the 3D head itself: no white or clay skin, no wireframe lines, no control dots, no bald scalp,
no grid floor.
1:1, single continuous take, locked camera, same framing as @Image1. Photoreal skin with natural creasing,
real teeth and tongue, natural human eyes, hair moving naturally with the head. No text, no subtitles,
no other people.
```

Modelin kullandığı adlar farklı olabilir. Bazı modeller `@Image1` yerine `Image 1`, `@Video1` yerine `Video 1` ya da "reference video" der. Promptu modelin kendi adlandırmasına göre düzelt. Hareket referansı alan başka modeller de bu promptla denenebilir: motion control, animate ya da character animation diye geçen modeller.

**Video modelleri saniye başına ücretlidir ve çoğu, girdi videonun saniyesini de sayar.** İlk denemeyi 5-8 saniyelik kısa bir koreografiyle yap, sonuç hoşuna giderse tam süreyi üret.

## Adım 5: Üst üste koy, müziği ekle

Üstte Blender kafası, altta gerçek yüz, arkada müzik. Dikey (9:16) video için FFmpeg komutu:

```bash
ffmpeg -i rig.mp4 -i ai.mp4 -ss 0 -i muzik.mp3 -filter_complex "[0:v]scale=960:960,setsar=1[ust];[1:v]scale=960:960,setsar=1[alt];[ust][alt]vstack=inputs=2,pad=1080:1920:60:0:black[v]" -map "[v]" -map 2:a -shortest -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k final.mp4
```

- `ai.mp4`: video modelinden inen dosya.
- `-ss 0`: müziğin kaçıncı saniyesinden başlayacağı. Koreografiyi şarkının 45. saniyesinden itibaren kurduysan `-ss 45` yaz.

FFmpeg kullanmak istemiyorsan CapCut'ta dikey bir proje aç. İki videoyu üst üste yerleştir, müziği ekle, ikisini de 0. saniyeden başlat.

## Daha iyi sonuç için

- **İfadeleri abart.** Kuklada hafif duran bir gülümseme gerçek yüzde neredeyse görünmez. Hazır ifadeler bu yüzden güçlü ayarlı.
- **Işığı sade ve doygun tut.** Video modeli renkleri bazen kendi yorumlar. Tek renk fon ve iki yanda net renkler en iyi aktarılır.
- **Ağız ifadelerini ayır.** Dil çıkarma hemen ardından dişli kızgınlık gelirse model ikisini tek ifadede birleştirebilir.
- **İlk saniyeyi nötr ve beyaz ışıkta tut.** Model ilk kareyi yüz fotoğrafıyla eşleştirir. Kukla da o anda düz bakıyorsa geçiş temiz olur.
- **20 saniyeyi geçme.** Uzadıkça model ifadeleri kaçırmaya başlar, maliyet de artar.
- **Önce önizleme kareleri, sonra tam render.** Yanlış koreografiyle 20 dakikalık render beklemek yerine 5 kareye bakmak bir dakika sürer.

## Sık karşılaşılan sorunlar

| Sorun | Çözüm |
|---|---|
| "ARKit adlı ifade kanalı bulunamadı" | Rig'in ifadeleri ARKit adlı değil. Başka bir rig seç. |
| Yüz hiç oynamıyor | Rig'in driver'ları gömülü betiğe ihtiyaç duyuyor olabilir. Dosyaya güveniyorsan komuttan `-Y`'yi kaldır. |
| Kadrajda yanlış kafa var | Sahnede birden çok kafa var. `rig` ayarına `armatur` yaz. |
| Kafa kadrajda çok küçük ya da kesik | `kadraj` değerini değiştir ya da `"kamera": "sahne"` ile kendi kameranı kullan. |
| Arka planda istemediğin nesneler var | Adlarını `gizle` listesine ekle. |
| Gerçek yüz ifadeleri kaçırıyor | İfadeleri uzat (en az 1.5 sn), değerleri yükselt, ağız ifadelerini ayır. |
| Gerçek yüzde renkler farklı | Daha doygun, birbirinden çok farklı renkler seç. |

## Kurallar

- **Yüz kurgusal olsun.** Gerçek bir kişinin yüzünü izni olmadan kullanmak hem platform kurallarına hem kişilik haklarına aykırı.
- **Yapay zekâ etiketini aç.** Instagram'da "Yapay zekâ ile oluşturuldu" etiketini, TikTok'ta "Yapay zekâ ile üretilen içerik" anahtarını aç.
- **Rig'in lisansına uy.** Paylaşan kişi kredi istiyorsa açıklamada adını geç.
- **Müzik telifsiz olsun.** Ya kendi ürettiğin ya da kullanım izni olan bir parça.

## Ek: kafa_oynat.py

Aşağıdaki metni `kafa_oynat.py` adıyla kaydet. Betik orijinal `.blend` dosyana yazmaz; her şeyi `cikti` klasörüne koyar.

```python
"""kafa_oynat.py - Blender arayüzünü açmadan ARKit uyumlu bir kafa rig'ini koreografiye göre oynatır.

Kullanım (Blender arka planda çalışır, pencere açılmaz):
  blender -b -Y kafa.blend --python kafa_oynat.py -- koreografi.json cikti_klasoru [--onizleme] [--kareler 1,60,120]

  --onizleme  yarı çözünürlük, hızlı deneme
  --kareler   video yerine yalnız bu kareleri PNG olarak alır (kontrol için)

Çıktılar (cikti_klasoru içinde):
  rig_ilk_kare.png   yüz fotoğrafını üretirken kullanılacak ilk kare
  rig.mp4            video modeline verilecek sessiz hareket videosu (720x720, 24 fps)
  sahne.blend        oluşan sahne; istersen Blender'da açıp bakabilirsin

Rig'de ARKit adlı (jawOpen, mouthSmileLeft, eyeBlink_L ...) ifade kanalları olmalı. Betik iki tür rig'i tanır:
  1) Bir kemikte özel özellik (custom property) olarak duran ifade değerleri (driver'lı rig'ler)
  2) Mesh üzerindeki shape key'ler
Orijinal .blend dosyasına yazmaz.
"""
import json
import math
import os
import random
import sys

import bpy
from mathutils import Matrix, Vector

FPS = 24
BOYUT = 720

# ---------------------------------------------------------------- hazır ifadeler
# Değerler 0..1. "kafa": derece [eğil (+ öne), dön (+ sola), yat (+ sola)].
# "alterne": bölüm içinde her vuruşta bu değerlerle ana ifade arasında gidip gelir.
# "goz_kapali": true ise o bölümde otomatik göz kırpma yapılmaz.
IFADELER = {
    "notr": {"ifade": {}, "kafa": [0, 0, 0]},
    "gulumseme": {
        "ifade": {"mouthSmileLeft": 0.7, "mouthSmileRight": 0.7, "cheekSquintLeft": 0.4, "cheekSquintRight": 0.4,
                  "eyeSquintLeft": 0.2, "eyeSquintRight": 0.2, "mouthDimpleLeft": 0.2, "mouthDimpleRight": 0.2},
        "kafa": [2, 3, 2]},
    "disli_gulumseme": {
        "ifade": {"mouthSmileLeft": 1.0, "mouthSmileRight": 1.0, "mouthUpperUpLeft": 0.45, "mouthUpperUpRight": 0.45,
                  "mouthLowerDownLeft": 0.35, "mouthLowerDownRight": 0.35, "jawOpen": 0.08,
                  "cheekSquintLeft": 0.7, "cheekSquintRight": 0.7, "eyeSquintLeft": 0.35, "eyeSquintRight": 0.35,
                  "mouthDimpleLeft": 0.3, "mouthDimpleRight": 0.3, "browInnerUp": 0.15},
        "kafa": [0, 3, 3]},
    "kahkaha": {
        "ifade": {"jawOpen": 0.35, "mouthSmileLeft": 1.0, "mouthSmileRight": 1.0, "cheekSquintLeft": 0.8,
                  "cheekSquintRight": 0.8, "eyeSquintLeft": 0.5, "eyeSquintRight": 0.5, "mouthUpperUpLeft": 0.4,
                  "mouthUpperUpRight": 0.4, "mouthLowerDownLeft": 0.5, "mouthLowerDownRight": 0.5, "browInnerUp": 0.3},
        "kafa": [-6, -2, 3]},
    "kas_oynat": {
        "ifade": {"mouthSmileLeft": 0.85, "mouthSmileRight": 0.25, "cheekSquintLeft": 0.9, "cheekSquintRight": 0.2,
                  "browOuterUpLeft": 1.0, "browInnerUpLeft": 0.8, "eyeWideLeft": 0.6, "browDownRight": 0.8,
                  "eyeSquintRight": 0.6, "mouthDimpleLeft": 0.5, "mouthLeft": 0.3},
        "alterne": {"browOuterUpLeft": 0.0, "browInnerUpLeft": 0.0, "eyeWideLeft": 0.0, "browDownRight": 0.0,
                    "eyeSquintRight": 0.0, "browOuterUpRight": 1.0, "browInnerUpRight": 0.8, "eyeWideRight": 0.6,
                    "browDownLeft": 0.8, "eyeSquintLeft": 0.6, "mouthSmileRight": 0.85, "mouthSmileLeft": 0.25,
                    "cheekSquintRight": 0.9, "cheekSquintLeft": 0.2, "mouthDimpleLeft": 0.0,
                    "mouthDimpleRight": 0.5, "mouthLeft": 0.0, "mouthRight": 0.3},
        "kafa": [2, 5, -5]},
    "dil_cikar": {
        "ifade": {"jawOpen": 0.3, "tongueOut": 0.8, "mouthSmileLeft": 0.55, "mouthSmileRight": 0.55,
                  "eyeSquintLeft": 0.35, "eyeSquintRight": 0.35, "cheekSquintLeft": 0.45, "cheekSquintRight": 0.45,
                  "browInnerUp": 0.4},
        "alterne": {"tongueOut": 0.5, "jawOpen": 0.22, "eyeBlinkRight": 1.0},
        "kafa": [-2, -3, 6]},
    "goz_kirp_dil": {
        "ifade": {"eyeBlinkLeft": 1.0, "mouthSmileLeft": 0.8, "mouthSmileRight": 0.5, "jawOpen": 0.25,
                  "tongueOut": 0.7, "cheekSquintLeft": 0.8, "browDownLeft": 0.3, "browOuterUpRight": 0.5},
        "kafa": [1, 5, -6], "goz_kapali": True},
    "opucuk": {
        "ifade": {"mouthPucker": 1.0, "mouthFunnel": 0.3, "eyeBlinkRight": 1.0, "cheekSquintRight": 0.5,
                  "browOuterUpLeft": 0.5},
        "kafa": [2, -3, 5], "goz_kapali": True},
    "saskin": {
        "ifade": {"jawOpen": 0.3, "eyeWideLeft": 0.9, "eyeWideRight": 0.9, "browInnerUp": 0.8,
                  "browOuterUpLeft": 0.8, "browOuterUpRight": 0.8, "mouthFunnel": 0.4},
        "kafa": [-3, 0, 0]},
    "sinsi": {
        "ifade": {"mouthSmileLeft": 0.8, "mouthSmileRight": 0.15, "browDownRight": 0.6, "browOuterUpLeft": 0.4,
                  "eyeSquintLeft": 0.4, "eyeSquintRight": 0.5, "mouthDimpleLeft": 0.3, "eyeLookOutRight": 0.4,
                  "eyeLookInLeft": 0.4},
        "kafa": [3, 7, -5]},
    "burun_kivir": {
        "ifade": {"noseSneerLeft": 0.9, "noseSneerRight": 0.9, "mouthUpperUpLeft": 0.6, "mouthUpperUpRight": 0.6,
                  "browDownLeft": 0.6, "browDownRight": 0.6, "eyeSquintLeft": 0.5, "eyeSquintRight": 0.5,
                  "mouthShrugUpper": 0.3},
        "kafa": [3, -5, 0]},
    "dusunceli": {
        "ifade": {"mouthPressLeft": 0.4, "mouthPressRight": 0.4, "mouthRight": 0.3, "browInnerUp": 0.5,
                  "eyeLookUpLeft": 0.6, "eyeLookUpRight": 0.6, "eyeLookOutLeft": 0.3, "eyeLookInRight": 0.3},
        "kafa": [-5, 6, 3]},
    "sarki": {
        "ifade": {"jawOpen": 0.3, "mouthFunnel": 0.4, "browInnerUp": 0.5, "eyeBlinkLeft": 0.6,
                  "eyeBlinkRight": 0.6},
        "kafa": [-7, 0, -3], "goz_kapali": True},
    "kizgin": {
        "ifade": {"browDownLeft": 1.0, "browDownRight": 1.0, "noseSneerLeft": 0.7, "noseSneerRight": 0.7,
                  "mouthFrownLeft": 0.9, "mouthFrownRight": 0.9, "mouthPressLeft": 0.6, "mouthPressRight": 0.6,
                  "eyeSquintLeft": 0.6, "eyeSquintRight": 0.6, "mouthShrugUpper": 0.5, "mouthShrugLower": 0.6,
                  "cheekSquintLeft": 0.4, "cheekSquintRight": 0.4},
        "alterne": {"noseSneerLeft": 1.0, "noseSneerRight": 1.0, "mouthUpperUpLeft": 0.6, "mouthUpperUpRight": 0.6,
                    "mouthPressLeft": 0.0, "mouthPressRight": 0.0, "jawOpen": 0.1, "mouthStretchLeft": 0.5,
                    "mouthStretchRight": 0.5},
        "kafa": [8, -3, 0]},
}

# ---------------------------------------------------------------- ışık paletleri
# fon: arka plan, sol/sag: yüzün iki yanındaki renkli ışık, on: beyaz ön ışığın gücü (0..1)
PALETLER = {
    "beyaz":         {"fon": [0.03, 0.03, 0.035], "sol": [0.3, 0.3, 0.3],  "sag": [0.3, 0.3, 0.3],  "on": 1.0},
    "kobalt":        {"fon": [0.06, 0.12, 1.0],   "sol": [0.6, 0.37, 0.23], "sag": [0.6, 0.37, 0.23], "on": 0.4},
    "mor_cyan":      {"fon": [0.45, 0.08, 1.0],   "sol": [0.0, 0.9, 1.0],  "sag": [1.0, 0.1, 0.8],  "on": 0.2},
    "magenta_yesil": {"fon": [1.0, 0.04, 0.7],    "sol": [0.35, 1.0, 0.1], "sag": [0.35, 1.0, 0.1], "on": 0.2},
    "turkuaz_pembe": {"fon": [0.0, 0.65, 0.7],    "sol": [1.0, 0.2, 0.75], "sag": [1.0, 0.2, 0.75], "on": 0.2},
    "kirmizi_mor":   {"fon": [1.0, 0.03, 0.05],   "sol": [0.4, 0.2, 1.0],  "sag": [0.4, 0.2, 1.0],  "on": 0.2},
    "sari":          {"fon": [1.0, 0.78, 0.05],   "sol": [0.45, 0.5, 1.0], "sag": [1.0, 0.85, 0.7], "on": 0.3},
    "turuncu_mavi":  {"fon": [0.04, 0.55, 0.35],  "sol": [1.0, 0.4, 0.05], "sag": [0.1, 0.2, 1.0],  "on": 0.2},
}

ARKIT = ["browDownLeft", "browDownRight", "browInnerUp", "browOuterUpLeft", "browOuterUpRight", "cheekPuff",
         "cheekSquintLeft", "cheekSquintRight", "eyeBlinkLeft", "eyeBlinkRight", "eyeLookDownLeft",
         "eyeLookDownRight", "eyeLookInLeft", "eyeLookInRight", "eyeLookOutLeft", "eyeLookOutRight",
         "eyeLookUpLeft", "eyeLookUpRight", "eyeSquintLeft", "eyeSquintRight", "eyeWideLeft", "eyeWideRight",
         "jawForward", "jawLeft", "jawOpen", "jawRight", "mouthClose", "mouthDimpleLeft", "mouthDimpleRight",
         "mouthFrownLeft", "mouthFrownRight", "mouthFunnel", "mouthLeft", "mouthLowerDownLeft",
         "mouthLowerDownRight", "mouthPressLeft", "mouthPressRight", "mouthPucker", "mouthRight",
         "mouthRollLower", "mouthRollUpper", "mouthShrugLower", "mouthShrugUpper", "mouthSmileLeft",
         "mouthSmileRight", "mouthStretchLeft", "mouthStretchRight", "mouthUpperUpLeft", "mouthUpperUpRight",
         "noseSneerLeft", "noseSneerRight", "tongueOut"]
YONSUZ = {"mouthleft", "mouthright", "jawleft", "jawright"}  # "Left/Right" adın parçası, yön değil


def norm(ad):
    """jawOpen, eyeBlinkLeft, eyeBlink_L, EyeBlink.L ... -> ('eyeblink', 'l')"""
    s = ad.replace(".", "_").replace(" ", "").lower()
    if s.replace("_", "") in YONSUZ:
        return s.replace("_", ""), ""
    for ek, yon in (("_left", "l"), ("_l", "l"), ("left", "l"), ("_right", "r"), ("_r", "r"), ("right", "r")):
        if s.endswith(ek):
            return s[:-len(ek)].replace("_", ""), yon
    return s.replace("_", ""), ""


ARKIT_KOK = {norm(a)[0] for a in ARKIT}


def hata(msg):
    print("\n[kafa_oynat] HATA: " + msg + "\n")
    sys.exit(1)


# ---------------------------------------------------------------- rig'i bul
class Kanal:
    """Bir ARKit değerinin rig'de yazıldığı yer(ler)."""

    def __init__(self):
        self.hedefler = []  # (id_block, data_path)

    def yaz(self, v, f):
        for blok, yol in self.hedefler:
            blok.path_resolve(yol)  # yol geçerli mi
            if yol.startswith('["'):
                blok[yol[2:-2]] = float(v)
            else:
                setattr(blok, yol, float(v))
            blok.keyframe_insert(data_path=yol, frame=f)


def rig_bul(ayar):
    """(kanallar {(kok, yon): Kanal}, armatur, ana_mesh) döner."""
    def puan(adlar):
        return len({norm(a)[0] for a in adlar} & ARKIT_KOK)

    adaylar = []  # (puan, -ad_uzunlugu, tur, nesne, kemik)
    for o in bpy.data.objects:
        if ayar.get("armatur") and o.name != ayar["armatur"] and o.type == "ARMATURE":
            continue
        if o.type == "ARMATURE":
            for pb in o.pose.bones:
                if ayar.get("kemik") and pb.name != ayar["kemik"]:
                    continue
                p = puan(pb.keys())
                if p >= 15:
                    adaylar.append((p, -len(o.name), "kemik", o, pb))
        elif o.type == "MESH" and o.data.shape_keys and not ayar.get("kemik"):
            p = puan(k.name for k in o.data.shape_keys.key_blocks)
            if p >= 15:
                adaylar.append((p, -len(o.name), "shape", o, None))
    if not adaylar:
        hata("Rig'de ARKit adlı ifade kanalı bulunamadı (jawOpen, mouthSmileLeft, eyeBlink_L gibi). "
             "Bu betik ARKit uyumlu yüz rig'leriyle çalışır.")
    # kemikteki özellikler genelde shape key'leri driver ile sürer: önce onları seç
    adaylar.sort(key=lambda a: (a[2] == "kemik", a[0], a[1]), reverse=True)
    _, _, tur, nesne, kemik = adaylar[0]
    kanallar = {}
    if tur == "kemik":
        arm = nesne
        for ad in kemik.keys():
            n = norm(ad)
            if n[0] in ARKIT_KOK:
                kanallar.setdefault(n, Kanal()).hedefler.append((kemik, '["%s"]' % ad))
        ana_mesh = None
        for o in bpy.data.objects:
            if o.type == "MESH" and any(m.type == "ARMATURE" and m.object == arm for m in o.modifiers):
                if ana_mesh is None or len(o.data.vertices) > len(ana_mesh.data.vertices):
                    ana_mesh = o
        print(f"[kafa_oynat] Rig: {arm.name} / kemik {kemik.name}, {len(kanallar)} ifade kanalı")
    else:
        ana_mesh = nesne
        arm = next((m.object for m in nesne.modifiers if m.type == "ARMATURE" and m.object), None)
        meshler = [nesne]
        if arm:
            meshler = [o for o in bpy.data.objects if o.type == "MESH" and o.data.shape_keys and
                       any(m.type == "ARMATURE" and m.object == arm for m in o.modifiers)]
        for o in meshler:
            for kb in o.data.shape_keys.key_blocks:
                n = norm(kb.name)
                if n[0] in ARKIT_KOK:
                    kanallar.setdefault(n, Kanal()).hedefler.append((kb, "value"))
        print(f"[kafa_oynat] Rig: {len(meshler)} mesh üzerinde shape key, {len(kanallar)} ifade kanalı")
    return kanallar, arm, ana_mesh


def cozumle(ifade, kanallar):
    """{'mouthSmileLeft': .8, 'browInnerUp': .3} -> {(kok, yon): deger}, rig'in adlandırmasına göre."""
    out = {}
    for ad, v in ifade.items():
        kok, yon = norm(ad)
        if (kok, yon) in kanallar:
            hedef = [(kok, yon)]
        elif yon and (kok, "") in kanallar:          # rig'de tek kanal var (ARKit browInnerUp gibi)
            hedef = [(kok, "")]
        elif not yon and (kok, "l") in kanallar:     # rig'de sol/sağ ayrı
            hedef = [(kok, "l"), (kok, "r")]
        else:
            continue
        for h in hedef:
            out[h] = max(out.get(h, 0.0), float(v))
    return out


# ---------------------------------------------------------------- zaman çizelgesi
def kare(t):
    return 1 + round(t * FPS)


def bolumler_kur(kor, ifadeler, paletler):
    sure = float(kor["sure"])
    bpm = float(kor.get("bpm") or 0)
    ilk = float(kor.get("ilk_vurus", 0))
    olcu_sn = 4 * 60 / bpm if bpm else None
    out = []
    for b in kor["bolumler"]:
        if "t" in b:
            t = float(b["t"])
        elif "olcu" in b:
            if not olcu_sn:
                hata("'olcu' kullanmak için koreografiye 'bpm' yaz.")
            t = ilk + (b["olcu"] - 1) * olcu_sn
        else:
            hata("Her bölümde 't' (saniye) ya da 'olcu' olmalı.")
        if t >= sure:
            break
        if b["ifade"] not in ifadeler:
            hata(f"Bilinmeyen ifade: {b['ifade']}. Var olanlar: {', '.join(sorted(ifadeler))}")
        isik = b.get("isik", "beyaz")
        if isinstance(isik, str) and isik not in paletler:
            hata(f"Bilinmeyen ışık: {isik}. Var olanlar: {', '.join(sorted(paletler))}")
        out.append({**b, "t": 0.0 if not out else t, "isik": isik})
    if not out:
        hata("Koreografide bölüm yok.")
    for j, b in enumerate(out):
        b["bit"] = out[j + 1]["t"] if j + 1 < len(out) else sure
    vuruslar = []
    if bpm:
        t = ilk
        while t < sure:
            if t >= 0:
                vuruslar.append(t)
            t += 60 / bpm
    return out, vuruslar, sure


# ---------------------------------------------------------------- sahne
def animasyonlari_temizle():
    """Rig'in içinde hazır gelen animasyonları durdurur (driver'lara dokunmaz)."""
    bloklar = list(bpy.data.objects) + list(bpy.data.lights) + list(bpy.data.materials) + \
        list(bpy.data.shape_keys) + list(bpy.data.cameras) + list(bpy.data.worlds)
    for b in bloklar:
        ad = getattr(b, "animation_data", None)
        if ad and ad.action:
            ad.action = None
    sc = bpy.context.scene
    if sc.sequence_editor:
        sc.sequence_editor_clear()


def kafa_kemigi(arm, ayar):
    if not arm:
        return None
    ad = ayar.get("kafa_kemigi")
    if ad:
        return arm.pose.bones.get(ad)
    for pb in arm.pose.bones:
        if pb.name.lower() in ("head", "head_m", "def-head", "head_jnt", "mixamorig:head"):
            return pb
    for pb in arm.pose.bones:
        n = pb.name.lower()
        if "head" in n and not any(x in n for x in ("end", "top", "tip")):
            return pb
    return None


def kafa_eksenleri(arm, pb):
    """Kemiğin hangi yerel ekseni dünyada yukarı (dön), sağ-sol (eğil), ön-arka (yat): {'egil': (i, isaret)...}"""
    m = (arm.matrix_world @ arm.data.bones[pb.name].matrix_local).to_3x3().normalized()
    eks = [m.col[i] for i in range(3)]
    sonuc, kullanilan = {}, set()
    for ad, dunya in (("don", Vector((0, 0, 1))), ("egil", Vector((1, 0, 0))), ("yat", Vector((0, -1, 0)))):
        i = max((i for i in range(3) if i not in kullanilan), key=lambda i: abs(eks[i].dot(dunya)))
        kullanilan.add(i)
        sonuc[ad] = (i, 1 if eks[i].dot(dunya) >= 0 else -1)
    return sonuc


def kamera_kur(arm, pb, mesh, ayar):
    sc = bpy.context.scene
    if ayar.get("kamera") == "sahne" and sc.camera:
        return
    if mesh is None:
        hata("Kadraj için yüz mesh'i bulunamadı; koreografide \"rig\": {\"kamera\": \"sahne\"} yazıp kendi kameranı kullan.")
    kose = [mesh.matrix_world @ Vector(c) for c in mesh.bound_box]
    tepe = max(c.z for c in kose)
    cx = sum(c.x for c in kose) / 8
    cy = sum(c.y for c in kose) / 8
    if pb:
        boyun = (arm.matrix_world @ arm.data.bones[pb.name].head_local).z
        kafa_boyu = max(tepe - boyun, 0.05)
    else:
        kafa_boyu = (tepe - min(c.z for c in kose)) * 0.6
    H = kafa_boyu * float(ayar.get("kadraj", 2.0))     # görünen yükseklik
    cz = tepe + kafa_boyu * 0.12 - H / 2
    lens = 85
    d = H / (2 * math.tan(math.atan(18 / lens)))
    cam_data = bpy.data.cameras.new("KP_Kamera")
    cam_data.lens = lens
    cam = bpy.data.objects.new("KP_Kamera", cam_data)
    sc.collection.objects.link(cam)
    cam.location = (cx, cy - d, cz)
    cam.rotation_euler = (math.radians(90), 0, 0)
    sc.camera = cam
    return {"merkez": Vector((cx, cy, cz)), "H": H, "d": d}


def isiklari_kur(kadraj, ayar):
    """Kendi fonunu ve 3 ışığını kurar, sahnedeki diğer ışıkları kapatır."""
    sc = bpy.context.scene
    for o in bpy.data.objects:
        if o.type == "LIGHT":
            o.hide_render = True
    for ad in ayar.get("gizle", []):
        for o in bpy.data.objects:
            if o.name.startswith(ad):
                o.hide_render = True
    if sc.world:
        if not sc.world.node_tree:
            sc.world.use_nodes = True
        bg = next((n for n in sc.world.node_tree.nodes if n.type == "BACKGROUND"), None)
        if bg:
            bg.inputs["Color"].default_value = (0.0, 0.0, 0.0, 1)
            bg.inputs["Strength"].default_value = 0.0
    m, H, d = kadraj["merkez"], kadraj["H"], kadraj["d"]
    # fon: kafanın arkasında kadrajı dolduran ışık yayan düzlem
    geri = H * 2.5
    bpy.ops.mesh.primitive_plane_add(size=1, location=(m.x, m.y + geri, m.z), rotation=(math.radians(90), 0, 0))
    fon = bpy.context.active_object
    fon.name = "KP_Fon"
    fon.scale = (H * 8, H * 8, 1)
    mat = bpy.data.materials.new("KP_Fon")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    em = nt.nodes.new("ShaderNodeEmission")
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(em.outputs[0], out.inputs[0])
    fon.data.materials.append(mat)

    def lamba(ad, konum, guc, boy):
        ld = bpy.data.lights.new(ad, "AREA")
        ld.energy = guc
        ld.size = boy
        lo = bpy.data.objects.new(ad, ld)
        sc.collection.objects.link(lo)
        lo.location = konum
        yon = (m - Vector(konum)).normalized()
        lo.rotation_euler = yon.to_track_quat("-Z", "Y").to_euler()
        return ld

    r = H * 1.6
    olcek = r * r  # ışık gücü mesafenin karesiyle
    on = lamba("KP_On", (m.x, m.y - r, m.z + r * 0.5), 15 * olcek, H * 0.8)
    sol = lamba("KP_Sol", (m.x - r, m.y - r * 0.3, m.z + r * 0.1), 120 * olcek, H * 0.6)
    sag = lamba("KP_Sag", (m.x + r, m.y - r * 0.3, m.z + r * 0.1), 120 * olcek, H * 0.6)
    return {"fon": em, "on": on, "sol": sol, "sag": sag, "on_guc": on.energy}


def fcurveler(idb):
    """Bir veri bloğunun animasyon eğrileri (Blender 4.x ve 5.x)."""
    ad = getattr(idb, "animation_data", None)
    if not ad or not ad.action:
        return []
    act = ad.action
    out = []
    for ly in getattr(act, "layers", []):
        for st in ly.strips:
            cb = st.channelbag(ad.action_slot) if getattr(ad, "action_slot", None) else None
            if cb:
                out.extend(cb.fcurves)
    if not out and hasattr(act, "fcurves"):
        out = list(act.fcurves)
    return out


def isik_anahtarla(isiklar, bolumler, paletler):
    for b in bolumler:
        p = b["isik"] if isinstance(b["isik"], dict) else paletler[b["isik"]]
        f = kare(b["t"])
        fon = isiklar["fon"]
        fon.inputs["Color"].default_value = (*p["fon"], 1)
        fon.inputs["Color"].keyframe_insert("default_value", frame=f)
        for ad in ("sol", "sag"):
            isiklar[ad].color = p[ad]
            isiklar[ad].keyframe_insert("color", frame=f)
        isiklar["on"].energy = isiklar["on_guc"] * p.get("on", 0.3)
        isiklar["on"].keyframe_insert("energy", frame=f)
    # renkler geçişte kaymasın, vuruşta keskin değişsin
    for idb in (isiklar["fon"].id_data, isiklar["on"], isiklar["sol"], isiklar["sag"]):
        for fc in fcurveler(idb):
            for k in fc.keyframe_points:
                k.interpolation = "CONSTANT"


def sifirla(kanallar, arm):
    """Rig'in kayıtlı son pozunu temizler: tüm ifadeler 0, kemikler dinlenme pozunda."""
    for kanal in kanallar.values():
        for blok, yol in kanal.hedefler:
            if yol.startswith('["'):
                blok[yol[2:-2]] = 0.0
            else:
                setattr(blok, yol, 0.0)
    if arm:
        for pb in arm.pose.bones:
            pb.location = (0, 0, 0)
            pb.rotation_quaternion = (1, 0, 0, 0)
            pb.rotation_euler = (0, 0, 0)
            pb.scale = (1, 1, 1)


def yuz_anahtarla(kanallar, bolumler, ifadeler, vuruslar, son_kare, rnd):
    def deger(b, k):
        return b["_ifade"].get(k, 0.0)

    for b in bolumler:
        tanim = ifadeler[b["ifade"]]
        b["_ifade"] = cozumle(tanim.get("ifade", {}), kanallar)
        b["_alterne"] = cozumle(tanim.get("alterne", {}), kanallar)
    kullanilan = set()
    for b in bolumler:
        kullanilan |= set(b["_ifade"]) | set(b["_alterne"])
    goz = [k for k in kanallar if k[0] == "eyeblink"]
    kullanilan |= set(goz)

    # 1) bölüm geçişleri: vuruştan 4 kare önce eski ifade, 2 kare sonra yeni ifade
    for j, b in enumerate(bolumler):
        f = kare(b["t"])
        for k in kullanilan:
            if j == 0:
                kanallar[k].yaz(deger(b, k), 1)
            else:
                kanallar[k].yaz(deger(bolumler[j - 1], k), max(1, f - 4))
                kanallar[k].yaz(deger(b, k), f + 2)
    gecis = [kare(b["t"]) for b in bolumler]

    # 2) alterne: bölüm içinde her vuruşta iki poz arasında gidip gelme (kaş oynatma, dil sallama)
    for b in bolumler:
        if not b["_alterne"]:
            continue
        ic = [v for v in vuruslar if b["t"] + 0.05 < v < b["bit"] - 0.15]
        if not ic:  # bpm yoksa yarım saniyede bir
            t = b["t"] + 0.5
            while t < b["bit"] - 0.15:
                ic.append(t)
                t += 0.5
        for n, v in enumerate(ic):
            f = kare(v)
            for k, a in b["_alterne"].items():
                hedef, onceki = (a, deger(b, k)) if n % 2 == 0 else (deger(b, k), a)
                kanallar[k].yaz(onceki, f - 2)
                kanallar[k].yaz(hedef, f)
        son = kare(b["bit"]) - 4
        for k in b["_alterne"]:
            kanallar[k].yaz(deger(b, k), son)

    # 3) otomatik göz kırpma (2-4 saniyede bir, geçişlerden uzakta)
    if goz:
        t = rnd.uniform(1.2, 2.2)
        while t < bolumler[-1]["bit"] - 0.4:
            b = next(x for x in bolumler if x["t"] <= t < x["bit"])
            f = kare(t)
            tanim = ifadeler[b["ifade"]]
            goz_ifadede = any(k in b["_ifade"] or k in b["_alterne"] for k in goz)
            if not tanim.get("goz_kapali") and not goz_ifadede and all(abs(f - g) > 6 for g in gecis):
                for k in goz:
                    kanallar[k].yaz(0.0, f - 2)
                    kanallar[k].yaz(1.0, f)
                    kanallar[k].yaz(0.0, f + 3)
            t += rnd.uniform(2.0, 4.0)


def kafa_anahtarla(arm, pb, bolumler, ifadeler, vuruslar):
    if not pb:
        print("[kafa_oynat] Kafa kemiği bulunamadı, kafa dönüşü atlandı.")
        return
    eks = kafa_eksenleri(arm, pb)
    pb.rotation_mode = "XYZ"

    def poz(derece, ek_egil=0.0):
        r = [0.0, 0.0, 0.0]
        for i, ad in enumerate(("egil", "don", "yat")):
            eksen, isaret = eks[ad]
            aci = derece[i] + (ek_egil if ad == "egil" else 0.0)
            r[eksen] += math.radians(aci) * isaret
        return r

    def koy(r, f):
        pb.rotation_euler = r
        pb.keyframe_insert("rotation_euler", frame=f)

    for j, b in enumerate(bolumler):
        d = ifadeler[b["ifade"]].get("kafa", [0, 0, 0])
        f = kare(b["t"])
        if j == 0:
            koy(poz(d), 1)
        else:
            koy(poz(ifadeler[bolumler[j - 1]["ifade"]].get("kafa", [0, 0, 0])), max(1, f - 4))
            koy(poz(d), f + 3)
        # vuruşta hafif baş sallama
        for v in vuruslar:
            if b["t"] + 0.2 < v < b["bit"] - 0.2:
                koy(poz(d, 2.5), kare(v))
                koy(poz(d), kare(v) + 5)


# ---------------------------------------------------------------- render
def render_ayarla(onizleme):
    sc = bpy.context.scene
    sc.render.fps = FPS
    sc.render.resolution_x = sc.render.resolution_y = BOYUT
    sc.render.resolution_percentage = 50 if onizleme else 100
    try:
        sc.eevee.taa_render_samples = 8 if onizleme else 16
    except AttributeError:
        pass
    if sc.render.engine == "CYCLES":
        sc.cycles.samples = 16 if onizleme else 48
        sc.cycles.use_denoising = True


def video_cikisi(yol):
    sc = bpy.context.scene
    s = sc.render.image_settings
    if hasattr(s, "media_type"):        # Blender 5 ve sonrası
        s.media_type = "VIDEO"
    s.file_format = "FFMPEG"
    sc.render.ffmpeg.format = "MPEG4"
    sc.render.ffmpeg.codec = "H264"
    sc.render.ffmpeg.constant_rate_factor = "HIGH"
    sc.render.ffmpeg.audio_codec = "NONE"
    sc.render.filepath = yol


def resim_cikisi():
    s = bpy.context.scene.render.image_settings
    if hasattr(s, "media_type"):
        s.media_type = "IMAGE"
    s.file_format = "PNG"


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if len(argv) < 2:
        hata("Kullanım: blender -b -Y kafa.blend --python kafa_oynat.py -- koreografi.json cikti_klasoru [--onizleme]")
    kor_yol, cikti = argv[0], os.path.abspath(argv[1])
    onizleme = "--onizleme" in argv
    kareler = None
    if "--kareler" in argv:  # yalnız bu kareleri PNG olarak al: --kareler 1,48,96
        kareler = [int(x) for x in argv[argv.index("--kareler") + 1].split(",")]
    os.makedirs(cikti, exist_ok=True)
    with open(kor_yol, encoding="utf-8") as fh:
        kor = json.load(fh)
    ifadeler = {**IFADELER, **kor.get("ifadeler", {})}
    paletler = {**PALETLER, **kor.get("paletler", {})}
    ayar = kor.get("rig", {})
    rnd = random.Random(kor.get("tohum", 7))

    animasyonlari_temizle()
    kanallar, arm, mesh = rig_bul(ayar)
    sifirla(kanallar, arm)
    bolumler, vuruslar, sure = bolumler_kur(kor, ifadeler, paletler)
    son_kare = kare(sure) - 1
    sc = bpy.context.scene
    sc.frame_start, sc.frame_end = 1, son_kare

    pb = kafa_kemigi(arm, ayar)
    kadraj = kamera_kur(arm, pb, mesh, ayar)
    if ayar.get("isik", "renkli") == "renkli":
        if not kadraj:
            hata("Renkli ışık için betiğin kendi kamerası gerekir; \"kamera\": \"sahne\" ile \"isik\": \"sahne\" kullan.")
        isik_anahtarla(isiklari_kur(kadraj, ayar), bolumler, paletler)
    yuz_anahtarla(kanallar, bolumler, ifadeler, vuruslar, son_kare, rnd)
    kafa_anahtarla(arm, pb, bolumler, ifadeler, vuruslar)

    render_ayarla(onizleme)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(cikti, "sahne.blend"), copy=True)

    resim_cikisi()
    if kareler:
        for f in kareler:
            sc.frame_set(f)
            sc.render.filepath = os.path.join(cikti, f"kare_{f:04d}.png")
            bpy.ops.render.render(write_still=True)
        print(f"[kafa_oynat] Önizleme kareleri hazır: {cikti}")
        return
    sc.frame_set(1)
    sc.render.filepath = os.path.join(cikti, "rig_ilk_kare.png")
    bpy.ops.render.render(write_still=True)

    video_cikisi(os.path.join(cikti, "rig.mp4"))
    print(f"[kafa_oynat] {son_kare} kare render ediliyor ({sure:.1f} sn)...")
    bpy.ops.render.render(animation=True)
    print(f"[kafa_oynat] Bitti: {cikti}")


main()
```
