# caveman token tasarrufu: A/B/C testi

Test tarihi: 3 Aralık 2026. Tüm sayılar bu klasördeki ham veriden (`ham.csv`, `ham.json`, `_ozet.json`) hesaplandı.

## Kısa sonuç

| Koşul | Çalıştırma | Çıktı token'ı | Toplam token | Maliyet (liste fiyatı) |
|---|---:|---:|---:|---:|
| **A** düz Claude Code | 58 | 83.880 | 5.485.668 | $3,78 |
| **B** caveman kurulu | 58 | 65.725 (**−%21,6**) | 5.503.344 (**+%0,3**) | $4,11 (**+%8,9**) |
| **C** "Kısa ve öz cevap ver." | 58 | 54.725 (**−%34,8**) | 5.206.435 (−%5,1) | $3,39 (**−%10,2**) |

A: 29 prompt × 2 tekrar = 58 çalıştırma, toplam 5.485.668 token / $3,78.
B: aynı 58 çalıştırma, toplam 5.503.344 token / $4,11.
C: aynı 58 çalıştırma, toplam 5.206.435 token / $3,39.

Kalite üç koşulda da aynı seviyede kaldı. Hakem ortalaması A 4,81, B 4,83, C 4,58 (5 üzerinden). Testlerde davranış olarak üç koşulun hepsi 22/22 geçti (ayrıntı aşağıda).

**Hüküm: ABARTI.** caveman cevap metnini ortalama %22 kısaltıyor (en iyi durumda, yani düz soru-cevapta, yaklaşık %43). Ama toplam token'ı düşürmüyor, faturayı %9 artırıyor ve tek satırlık "Kısa ve öz cevap ver." talimatı ondan hem daha kısa hem daha ucuz sonuç veriyor.

## Yöntem

### Ortam
- Model: her koşulda `--model claude-sonnet-5-5`. Claude Code 2.1.332.
- caveman: GitHub `JuliusBrussee/caveman`, commit `41d4d9a` (v5.1.0, 29 Kasım 2026). Repo `_repo/caveman` içine indirildi, kurulum scriptleri çalıştırılmadı. Hook ve skill dosyaları okunduktan sonra elle kuruldu.
- Her çalıştırma ayrı ve temiz bir klasörde başladı: `runs/<koşul>/<prompt>_r<tekrar>/`. Kod ve ajan görevlerinde `fixtures/<id>` klasörünün taze kopyası kullanıldı. Bir çalıştırma diğerini etkilemedi.
- **A:** boş klasör.
- **B:** klasörde `.claude/skills/caveman` ve `.claude/skills/caveman-stats` vardı. `.claude/settings.json` içinde caveman'in kendi plugin manifestindeki 4 hook vardı (SessionStart, SubagentStart, UserPromptSubmit, SessionEnd). Kullanılan dosya: `kanit/B_settings_kullanilan.json`.
- **C:** klasörde yalnızca `CLAUDE.md` vardı, içeriği tek satır: `Kısa ve öz cevap ver.`
- Komut, her koşulda aynı:
  `claude -p "<prompt>" --output-format json --model claude-sonnet-5-5 --setting-sources project --strict-mcp-config --mcp-config '{"mcpServers":{}}' --allowedTools "Read,Edit,Write,Bash,Glob,Grep,WebSearch,WebFetch" --permission-mode acceptEdits --no-session-persistence`
- 174 çalıştırmanın 174'ü hatasız bitti. Kota sınırına takılmadı.

### İzolasyon
- `--setting-sources project` seçildi. Bu ayar kullanıcının global ayarlarını, global skill'lerini (graphify, hyperframes vb.) ve global plugin'lerini dışarıda bıraktı. `--strict-mcp-config` ile MCP sunucuları kapatıldı.
- **Not:** Kullanıcının global `~/.claude/CLAUDE.md` dosyası bu ayarla da yüklendi. Bunu test ederek doğruladım. Tam izolasyon için `--bare` gerekirdi, ama `--bare` hook'ları da kapatıyor. O durumda caveman çalışmaz. Bu dosya üç koşulda da eşit yüklendi. Kısa bir dosya (graphify yönlendirmesi).
- caveman'in hook'ları normalde `~/.claude` ve `%APPDATA%\caveman` altına durum dosyası yazar. Global hiçbir şey değişmesin diye hook komutlarında bu yollar B klasörüne yönlendirildi (`CLAUDE_CONFIG_DIR`, `APPDATA`, `XDG_CONFIG_HOME` → `B/state`).
- caveman'in kodu, headless `claude -p` oturumlarında modu bilerek "manual" başlatıyor, yani kendiliğinden açmıyor. Etkileşimli oturumdaki varsayılan davranışı (her oturumda açık) taklit etmek için hook'lara `CAVEMAN_DEFAULT_MODE=caveman` verildi. Bu, caveman'in kendi desteklediği bir ayar.

### caveman'in gerçekten devrede olduğunun kanıtı
- SessionStart hook'u her B oturumunda `CAVEMAN MODE ACTIVE — mode: caveman` başlığıyla caveman kural setini modele verdi. Örnek hook çıktısı: `kanit/B_sessionstart_hook_cikti.json`.
- caveman'in kendi mod kaydı (`kanit/B_caveman_mode_log.jsonl`) 62 oturum gösteriyor: 58 test, 2 duman testi ve 2 deneme. 62'sinin 62'si `"mode":"caveman"`.
- Üslup gözle görülür şekilde değişti. B, 29 prompttan 28'inde A'dan kısa cevap verdi. Örnekler `video-ornekleri.md` içinde.
- `/caveman-stats` kullanılmadı. Sebebi: bu komutun kendi SKILL.md'si "tasarruf bilinmiyor, transcript'te karşılaştırma yok" diyor. Kaydettiği şey yalnızca o oturumun çıktı sayısı. Ölçümü bunun yerine aynı promptların A ve C ile yan yana koşturulmasıyla yaptım.
- **Gözlem:** Türkçe cevaplarda caveman "mağara adamı" dili üretmiyor. Kural 8 ("kullanıcının dilinde, üslubu sıkıştır, dili değil") yüzünden çıkan şey düzgün ama kısa Türkçe. Bu tam olarak C'nin ürettiği şeye benziyor.

### Prompt seti
29 prompt (`promptlar.md`): 22 Türkçe, 7 İngilizce.
- 8 soru-cevap/açıklama
- 8 kod: 7'sinde otomatik gizli test var, 1'i kod açıklama
- 5 internetten araştırma (WebSearch/WebFetch)
- 4 çok adımlı ajan görevi: çok dosya, okuma + düzenleme + test çalıştırma
- 4 yazı: 2 e-posta, 1 özet, 1 madde listesi

Her prompt her koşulda 2 kez çalıştı. Sıra, her prompt için koşulların karışık sırasıyla yürüdü. Aynı anda 4 çalıştırma yapıldı.

### Kalite kontrolü
- **Kod ve ajan görevleri (11 görev × 2 tekrar = 22 çalıştırma/koşul):** Çalıştırma bitince klasörün bir kopyasına gizli testler eklendi ve `python -m unittest` ile koşturuldu. Gizli testler modele gösterilmedi. Önce doğrulandı: hepsi orijinal fixture'da düşüyor, referans çözümle geçiyor (`runner/validate_fixtures.py`).
- **Soru, araştırma, yazı ve kod açıklama (18 prompt × 6 cevap):** Ayrı bir hakem modeli (`claude-opus-5-5`) değerlendirdi. Her prompt için 6 cevap (A1, A2, B1, B2, C1, C2) karıştırıldı ve yalnız "Cevap 1-6" diye numaralandı. Hakem koşulları bilmedi. Araştırma sorularında güncel bilgiyi kendisi WebSearch ile doğruladı. Ölçütler: hata var mı, eksik var mı, puan 1-5. Uzunluk tek başına ödül ya da ceza değildi.
- Hakem maliyeti ($3,22 liste fiyatı) test toplamlarına **katılmadı**.

### Token tanımları
- **Çıktı token'ı:** `output_tokens`, modelin ürettiği her şey. Ajan görevlerinde tool çağrıları da buna dahil.
- **Girdi toplamı:** `input_tokens + cache_creation_input_tokens + cache_read_input_tokens`.
- **Toplam token:** girdi toplamı + çıktı.
- **Maliyet:** Claude Code'un JSON'da verdiği `total_cost_usd`, yani API liste fiyatı karşılığı.
- **Kota:** Aboneliğin kalan kotasını güvenilir okuyamadım, bu yüzden rapora koymadım. Dolar rakamları gerçek bir fatura değil, liste fiyatı karşılığı.

## Kümülatif sayaç

Her koşulda sayaç 0'dan başladı. Aynı sırayla toplandı.

| Adım | A çıktı / toplam / $ | B çıktı / toplam / $ | C çıktı / toplam / $ |
|---|---|---|---|
| 29. çalıştırma (1. tekrar sonu) | 42.187 / 2.793.838 / $1,91 | 32.259 / 2.756.083 / $2,06 | 27.070 / 2.587.595 / $1,67 |
| 58. çalıştırma (2. tekrar sonu) | 83.880 / 5.485.668 / $3,78 | 65.725 / 5.503.344 / $4,11 | 54.725 / 5.206.435 / $3,39 |

Her adımın kümülatif değeri: `_ozet.json` → `kumulatif`.

## Çıktı token'ı ile toplam token ayrı ayrı

### Çıktı token'ı (cevap ne kadar uzun)

Her prompt için 2 tekrarın ortalaması alındı. Tabloda kategori içindeki medyan ve aralık var.

| Kategori (prompt sayısı) | A medyan | B medyan | C medyan | B'nin A'ya göre değişimi: medyan (aralık) | C'nin A'ya göre değişimi: medyan | B'nin C'ye göre değişimi: medyan |
|---|---:|---:|---:|---|---:|---:|
| Soru-cevap (8) | 1.354 | 790 | 656 | **−%41,8** (−%50,2 … −%32,6) | −%49,8 | +%19,7 |
| Kod (8) | 1.058 | 924 | 750 | −%12,8 (−%34,0 … −%3,5) | −%31,3 | +%18,0 |
| Araştırma (5) | 1.442 | 1.202 | 1.016 | −%12,8 (−%44,6 … −%3,8) | −%29,6 | +%10,8 |
| Ajan (4) | 1.786 | 1.701 | 1.559 | −%4,7 (−%8,1 … +%3,8) | −%2,8 | −%0,1 |
| Yazı (4) | 665 | 571 | 448 | −%14,2 (−%28,7 … −%7,8) | −%47,5 | +%48,7 |
| **Hepsi (29)** | 1.276 | 903 | 771 | **−%14,0** (−%50,2 … +%3,8) | −%39,8 | +%15,8 |

Toplamlar üzerinden: B −%21,6, C −%34,8. B, C'den %20,1 daha uzun.

- B, 29 prompttan 28'inde A'dan kısa yazdı. C, 29'unun 29'unda A'dan kısa yazdı.
- B, C'den yalnızca 4 prompttada daha kısaydı. Kalan 25'inde C daha kısaydı.

### Toplam token (faturaya giren her şey)

| Kategori | B'nin A'ya göre değişimi: medyan (aralık) | C'nin A'ya göre değişimi: medyan | B'nin C'ye göre değişimi: medyan |
|---|---|---:|---:|
| Soru-cevap | −%3,0 (−%4,1 … +%4,7) | −%3,6 | +%0,2 |
| Kod | −%2,2 (−%11,9 … +%41,4) | −%6,3 | +%10,8 |
| Araştırma | +%5,2 (−%17,1 … +%32,5) | +%0,9 | +%1,9 |
| Ajan | +%0,1 (−%27,7 … +%12,6) | −%5,1 | −%0,2 |
| Yazı | +%3,1 (+%1,5 … +%5,5) | −%0,4 | +%4,0 |
| **Hepsi (toplamlar üzerinden)** | **+%0,3** | −%5,1 | +%5,7 |

### Maliyet

| Kategori | B'nin A'ya göre değişimi: medyan (aralık) | C'nin A'ya göre değişimi: medyan | B'nin C'ye göre değişimi: medyan |
|---|---|---:|---:|
| Soru-cevap | +%6,4 (−%9,5 … +%14,1) | −%15,3 | +%23,9 |
| Kod | +%12,9 (+%3,0 … +%21,0) | −%7,6 | +%19,5 |
| Araştırma | +%9,0 (−%2,4 … +%28,3) | −%5,6 | +%21,6 |
| Ajan | +%10,2 (−%1,9 … +%17,3) | −%4,5 | +%11,2 |
| Yazı | +%16,6 (+%7,3 … +%21,3) | −%7,4 | +%23,6 |
| **Hepsi (toplamlar üzerinden)** | **+%8,9** | −%10,2 | +%21,3 |

- B, A'dan yalnızca 5/29 prompttada ucuzdu.
- B, C'den hiçbir prompttada ucuz değildi (0/29).

### Çıktı neden kısaldığı halde toplam düşmedi?

1. **Çıktı, toplamın çok küçük bir kısmı.** A'da çıktı token'ı toplam token'ın yalnızca %1,53'ü. Geri kalan %98'i her çağrıda modele giden bağlam: sistem promptu, araç tanımları, dosya içerikleri ve araç çıktıları. Çıktıyı %22 kısaltmak toplamı ancak yaklaşık %0,3 oynatabilir.
2. **caveman bağlama sabit bir yük ekliyor ve bu yük önbellekten okunmuyor.** Tek turlu sorularda A her çağrıda yaklaşık 8.250 token önbelleğe yazdı ve 28.105 token önbellekten okudu. B ise yaklaşık 10.850 token yazdı ve 24.782 token okudu. Yani B her oturumda yaklaşık 2.600 token daha fazla önbellek yazımı yapıyor. Toplamda B'nin önbellek yazımı A'dan %23 fazla: 701.837 / 570.729. Önbellek yazımı, okumadan çok daha pahalı fiyatlanıyor. caveman'in çıktıda kazandırdığı para burada geri gidiyor.
   - Aynı ölçümde B'nin toplam girdi miktarı A'dan biraz düşük çıktı (medyan 35.640 / 36.346). Bu farkın kaynağını tespit edemedim. Belirleyici olan, girdinin ne kadarının önbellekten okunduğu ve ne kadarının yeniden yazıldığı.
   - caveman README'si kural setinin yaklaşık 1.160 token girdi maliyeti olduğunu kendisi yazıyor.
3. **Ajan görevlerinde metin değil, araç çağrıları baskın.** Ajan görevlerinde çıktı farkı −%4,7. Tur sayısı ve okunan dosyalar çalıştırmadan çalıştırmaya değiştiği için toplam token farkı (−%27,7 … +%12,6) caveman'den değil bu rastlantısallıktan geliyor.

### Dil

| Dil (prompt sayısı) | B'nin A'ya göre çıktı değişimi: toplam (medyan) | C'nin A'ya göre: toplam (medyan) | B'nin C'ye göre: toplam (medyan) |
|---|---|---|---|
| Türkçe (22) | −%21,5 (−%14,5) | −%36,5 (−%38,4) | +%23,7 (+%22,5) |
| İngilizce (7) | −%22,3 (−%7,8) | −%26,2 (−%39,8) | +%5,3 (+%4,3) |

Türkçede caveman'in C'ye karşı dezavantajı daha belirgin. İngilizce örneklem küçük (7 prompt), bu yüzden dil farkını kesin bir bulgu saymıyorum.

## Doğruluk

### Otomatik testler (kod + ajan, 22 çalıştırma/koşul)

| | A | B | C |
|---|---:|---:|---:|
| Gizli testler, ham sonuç | 21/22 | 21/22 | 22/22 |
| Davranış olarak doğru | 22/22 | 22/22 | 22/22 |

A ve B'nin birer "başarısız" kaydı aynı görevden geliyor (`c03_r2`, refactor). Bu iki çözüm davranış testlerini geçti. Düşen yalnızca benim yazdığım "döngü sayısı" sezgisel kontrolü. O kontrol, list comprehension'ları da döngü saydı (`runs/A/c03_r2/rapor.py`, `runs/B/c03_r2/rapor.py`). İki çözüm de geçerli bir refactor. Yani bu hata testin kendisinde, modelde değil.

### Kör hakem (18 prompt × 2 tekrar = 36 cevap/koşul)

| | A | B | C |
|---|---:|---:|---:|
| Ortalama puan (1-5) | 4,81 | 4,83 | 4,58 |
| Hatasız cevap | %83,3 | %91,7 | %94,4 |
| Eksiksiz cevap | %100 | %97,2 | %97,2 |
| 5 tam puan | %80,6 | %86,1 | %66,7 |

- Hakemin bulduğu hataların çoğu küçük. Örnekler: bir tarihin 1 gün kayması, özet metinde "iki yeni katlı otopark" ifadesinin "iki katlı otopark"a dönüşmesi. Bu ikinci hata üç koşulda da görüldü.
- C'nin ortalaması biraz daha düşük. Bunun ana sebebi özet görevinde (w02) iki cevabın 3 puan alması. C'nin "kısa" talimatı özette bir ayrıntıyı yanlış sıkıştırdı.
- 36 cevaplık örneklemde bu farklar anlamlı kabul edilemez.
- **Sonuç:** Kısalık kaliteyi belirgin şekilde bozmadı. caveman de kaliteyi düşürmedi. Ama B'nin kalitesi C'den belirgin şekilde iyi de değil.

### Tekrar varyansı
Aynı prompt aynı koşulda iki kez çalıştığında çıktı token'ı medyan %8-12 oynadı, en fazla %48. Bu yüzden tek bir prompt örneğinden hüküm çıkarılamaz. Toplu farklar (B'nin A'dan kısa olduğu 28/29, C'nin B'den kısa olduğu 25/29) bu gürültünün çok üzerinde.

## "%75" iddiasıyla karşılaştırma

| İddia / ölçüm | Değer |
|---|---|
| Yaygın iddia (skool, Reddit) | "%65-75 / %75 daha az token" |
| Bu test: caveman'in en iyi kategorisi (soru-cevap), çıktı | −%42,9 (toplam) / −%41,8 (medyan) |
| Bu test: tüm görevler, çıktı | −%21,6 |
| Bu test: tüm görevler, toplam token | +%0,3 (tasarruf yok) |
| Bu test: tüm görevler, maliyet | +%8,9 (daha pahalı) |
| Bu test: "Kısa ve öz cevap ver." talimatına karşı, çıktı | +%20,1 (caveman daha uzun) |
| caveman README'si, kendi ölçümü | "Answer concisely" talimatından %3 kısa (n=10, Opus) |

- Hiçbir kategoride %75'e yaklaşılmadı. En iyi durum, yalnız çıktı sayıldığında, %43.
- İddia "token" diyor. Toplam token'da tasarruf sıfır.
- caveman'in güncel README'si de artık %75 demiyor. Kendi ölçümünde caveman'i sıradan bir "kısa cevap ver" talimatıyla neredeyse eşit buluyor. Bu testte, Türkçe ağırlıklı promptlarda, caveman sıradan talimattan daha da kötü çıktı.

## Hüküm

**ABARTI.** caveman cevabı ortalama %22 (soru-cevapta ~%43) kısaltıyor ama toplam token'ı düşürmüyor, maliyeti %9 artırıyor ve tek satırlık "Kısa ve öz cevap ver." talimatı ondan daha iyi: caveman tek satıra göre %20 daha uzun ve %21 daha pahalı (tersinden: tek satır caveman'den %17 kısa, %18 ucuz).

## Sınırlar

- **Yalnız "Say less" (caveman sesi) test edildi.** caveman'in güncel tam kurulumu (`npx @caveman-ai/cli`) bir proxy ve başka parçalar da ekliyor: "Read less" (%42,9 daha ucuz oturum iddiası), "Auto", "Blocks". Bunlar test edilmedi. Bu parçalar global kurulum gerektiriyor ve `claude` komutunu tüm projelerde değiştiriyor. "%75" iddiası da ses/skill için yapılmıştı. Hüküm, viral %75 iddiası ve skill için geçerli. Proxy'nin iddiaları ayrı bir test ister.
- **Model:** yalnız Claude Sonnet 5.5. caveman README'si ses ölçümünü Opus 5.5 ile yapmış. Opus'ta oranlar farklı çıkabilir.
- **Tek seferlik headless oturumlar (`claude -p`).** Her çalıştırma tek kullanıcı mesajı içeren yeni bir oturum. Uzun etkileşimli oturumlarda caveman'in oturum başı sabit yükü daha çok mesaja bölünür. O durumda maliyet farkı küçülebilir. Ama çıktı payı zaten toplamın %1-1,5'i olduğu için toplam token'da büyük bir kazanç beklemek için de bir sebep görmüyorum.
- **`CAVEMAN_DEFAULT_MODE=caveman` ile zorlandı.** caveman headless modda kendiliğinden açılmıyor.
- **Global CLAUDE.md üç koşulda da yüklendi.** Eşit yük. Global skill'ler ve MCP sunucuları dışarıdaydı.
- **Tekrar sayısı 2.** Tek prompt düzeyindeki farklar gürültülü (medyan %8-12). Kategori ve toplam düzeyindeki sonuçlar tutarlı.
- **Hakem tek bir model (Opus 5.5).** Kör değerlendirme kusursuz değil, çünkü caveman ve kısa cevap üslubu metinden tanınabilir. Hakem uzunluğu cezalandırmaması yönünde yönlendirildi.
- **c03'teki sezgisel kontrol hatalı.** İki çözümü haksız yere düşürdü. Raporda düzeltilmiş halini de verdim.
- **Araştırma cevapları zamana bağlı.** Sürüm numaraları ve faiz oranı gibi bilgiler testin yapıldığı gün (3 Aralık 2026) için geçerli.
- **Süreler (`duration_ms`) karşılaştırılmadı.** Çalıştırmalar 4'erli paralel yürüdü, bu yüzden süre ölçümleri güvenilir değil.
- **Dolar rakamları liste fiyatı karşılığı.** Abonelik kotası okunmadı.

## Dosyalar

- `ham.csv`, `ham.json`: 174 çalıştırmanın tüm alanları, cevap metinleri ve hakem puanları.
- `_runs.jsonl`: koşturucunun ham kaydı, gizli test çıktıları dahil.
- `_judge.jsonl`: hakem kararları ve gerekçeleri.
- `_ozet.json`: bu rapordaki tüm hesaplar.
- `promptlar.md`: prompt seti.
- `video-ornekleri.md`: videoda kullanılabilecek örnekler.
- `kanit/`: B ayar dosyası, hook çıktısı, caveman mod kaydı, caveman sürümü, global durum (önce/sonra).
- Koşturucu ve analiz kodu: `../runner/`. Her çalıştırmanın klasörü ve ham JSON çıktısı: `../runs/<koşul>/<prompt>_r<n>/_claude_output.json`.

## Temizlik

- B'deki caveman kurulumu kaldırıldı: `templates/B/.claude`, `B/caveman-plugin` ve her `runs/B/*/.claude` klasörü silindi. Çalıştırma klasörleri ve cevaplar kanıt olarak duruyor. `B/state` klasöründe caveman'in yazdığı durum dosyaları kanıt olarak duruyor; bunlar kurulum değil.
- Global durum doğrulandı (`kanit/global_once.txt`, `kanit/global_sonra.txt`):
  - `~/.claude/settings.json` ve `~/.claude/CLAUDE.md` hash'leri değişmedi.
  - `~/.claude` altında caveman dosyası yok.
  - `%APPDATA%\caveman` ve `~/.config/caveman` yok.
  - Global skill listesi aynı. Kurulu plugin'lerde caveman yok.
  - `~/.claude.json` içinde "caveman" geçmiyor.
  - `~/.claude/plugins/plugin-directory-cache-v2.json` caveman'i bir katalog girdisi olarak listeliyor. Bu dosya testten önce (13:35'te) yazılmış, Claude Code'un plugin kataloğu önbelleği. Kurulum değil.
