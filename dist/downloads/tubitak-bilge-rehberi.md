# TÜBİTAK BİLGE — Model Ailesi, Kıyaslamalar ve Teknik Özet

> **Kaynaklar:** `https://bilge.gov.tr` (Ana Sayfa, `/acik-modellerimiz/`, `/lisans/`, `/sss/`) ve `https://huggingface.co/BILGEM-AI`  
> **Hazırlayan:** Burak Öksüz (`@burakoksuz.tech` / `@burakoksuz.ai`) · **Etiket:** `#BİLGE`

---

## 1. BİLGE Nedir? (Yerli ChatGPT mi?)

**Kısa cevap: Hayır — bir sohbet sitesi değil, açık ağırlıklı (open-weight) model altyapısıdır.**

TÜBİTAK BİLGEM tarafından geliştirilen **BİLGE**, son kullanıcıların girip sohbet edeceği bir web/mobil uygulama olarak değil; geliştiricilerin, araştırmacıların ve kurumların **kendi sunucularına indirip çalıştırabileceği** temel (foundation) dil modelleri ailesi olarak yayınlandı.

- **Kapalı devre / kurum içi (on-premise) çalışma:** İnternet bağlantısı olmadan yerel sunucuda çalışabilir; girilen metinler ve belgeler TÜBİTAK'a veya üçüncü taraflara gitmez.
- **Ücretsiz erişim:** Abonelik veya API kullanım ücreti yoktur; `bilge.gov.tr` indirme formu ve `huggingface.co/BILGEM-AI` üzerinden erişilir.
- **Kültürel ve dilsel odak:** Türkçenin sondan eklemeli yapısı ve kültürel bağlamı merkeze alınarak geliştirildi.

---

## 2. Öne Çıkan Sayılar

| Metrik | Değer | Açıklama |
|---|---|---|
| Ham Türkçe veri havuzu | **~1 trilyon kelime** | Web içerikleri, kitaplar, gazeteler, resmî belgeler ve alan veri setleri |
| Seçilmiş eğitim verisi | **250 milyar token** | Tekrar temizliği, dil kalitesi ve güvenilirlik filtrelerinden geçen veri |
| Türkçe tokenizer verimliliği | **1,4 token / kelime** | `tiktoken (cl100k_base)`'in kelime başına ~3 token kullanımına kıyasla (~%53 daha az token) |
| Model ailesi | **5 model** | 1B, 9B, 27B (2 sürüm) ve 1.3B Embedding — şu an **3'ü indirilebilir**, **2'si yakında** |
| Kültürel çeviri (M-ETA) | **43,93** | EN→TR özel isim ve kültürel bağlam duyarlı çeviri puanı |

---

## 3. Model Ailesi (5 Model)

| Model | Parametre | Eğitim Yöntemi | Durum | BF16 GPU VRAM (Min / Önerilen) | Lisans |
|---|---|---|---|---|---|
| **Bilge-9B-base** | ~9B | **Sıfırdan** (açık kaynak Transformer + özel Türkçe tokenizer) | **İndirilebilir** | 24 GB / 48 GB | `bilge-community-1.0` (Apache 2.0 + Bilge Ek Hükümleri) |
| **Bilge-gemma3-27B-translate** | 27B | **Gemma 3 27B devam eğitimi** (CPT + çeviri uzmanlaşması, EN↔TR) | **İndirilebilir** | 80 GB / 96+ GB | Gemma Terms of Use + Bilge Ek Şartları |
| **Bilge-embedding-1B** | 1,3B | **Bilge-1B üzerine karşıtsal öğrenme** (RAG, arama, sınıflandırma) | **İndirilebilir** | 4 GB / 8 GB | `bilge-community-1.0` |
| **Bilge-1B-base** | ~1B | **Sıfırdan** (açık kaynak Transformer + özel Türkçe tokenizer) | **Takipte kalın** | Belirtilmedi | `bilge-community-1.0` |
| **Bilge-gemma3-27B-it** | 27B | **Gemma 3 27B devam eğitimi** (CPT + SFT + RLHF, komut takibi) | **Takipte kalın** | Belirtilmedi | Gemma Terms of Use + Bilge Ek Şartları |

---

## 4. Kıyaslama Sonuçları (TÜBİTAK'ın Kendi Test Verileri)

> **Önemli not:** Aşağıdaki tüm skorlar TÜBİTAK BİLGEM'in `bilge.gov.tr` üzerinde paylaştığı kendi değerlendirme tablolarıdır. Test veri setleri (ARC/GSM8K/HellaSwag/PIQA-TR) tekrarlanabilirlik için Hugging Face'te paylaşılmıştır; ancak bağımsız üçüncü taraf test sonuçları henüz yaygınlaşmamıştır.

### A. `Bilge-9B-base` (9B Sınıfı · Türkçe Kıyaslamalar)
- **Genel Ortalama:** **Bilge-9B-base 59,29** · gemma-2-9b 58,91 · Qwen3-8B-Base 58,45 · glm-4-9b-hf 56,63
- **ARC-Challenge-TR:** gemma-2-9b 57,00 · **Bilge-9B-base 54,35** · Qwen3-8B-Base 52,90 · glm-4-9b-hf 49,57 *(Bilge 2. sırada)*
- **GSM8K-TR:** Qwen3-8B-Base 66,34 · glm-4-9b-hf 56,56 · **Bilge-9B-base 51,48** · gemma-2-9b 51,02 *(Bilge 3. sırada)*
- **HellaSwag-TR:** **Bilge-9B-base 58,40** · gemma-2-9b 58,04 · glm-4-9b-hf 54,27 · Qwen3-8B-Base 50,51
- **PIQA-TR:** **Bilge-9B-base 72,91** · gemma-2-9b 69,59 · glm-4-9b-hf 66,10 · Qwen3-8B-Base 64,04

### B. `Bilge-gemma3-27B-translate` (EN→TR Çeviri)
- **COMET-DA (WMT18):** **Bilge 0,9018** · translategemma-27b-it 0,9015 · gemma-3-27b-it 0,8967 · qwen3.5-27b-it 0,8964
- **M-ETA (Özel İsim / Kültürel Duyarlılık):** **Bilge 43,93** · translategemma-27b-it 36,44 · gemma-3-27b-it 33,89 · qwen3.5-27b-it 31,35
- *Kültürel örnekler:* `"egg whites"` → **Yumurta akı** (rakip: *Yumurta beyazı*); `"Umayyad Mosque"` → **Emevi Camii** (rakip: *Umayyad Camii*).

### C. `Bilge-embedding-1B` (1,3B · TR-TEB Kıyaslamaları)
- **Genel Ortalama (TR-TEB):** **Bilge-embedding-1B 68,22** · F2LLM-v2-14B 67,92 · Llama-Embed-Nemotron-8B 65,45 · Jina-v5-small 65,44
- **Sınıflandırma (≤3B):** **Bilge 81,05** · Jina-v3 80,17 · BGE-m3 80,15
- **Kümeleme (≤3B):** **Bilge 45,52** · Jina-v5-small 42,46 · EmbeddingGemma-2 38,27
- **Anlamsal Benzerlik / STS (≤3B):** Jina-v5-small 80,33 · **Bilge 80,15** · BGE-m3 77,08
- **Veri Getirme / Retrieval (≤3B):** **Bilge 60,86** · Jina-v5-nano 60,05 · BGE-m3 59,30
- **Metin Çifti Sınıflandırma (≤3B):** Jina-ColBERT-v2 74,24 · **Bilge 73,55** · BGE-m3 72,04

### D. `Bilge-1B-base` (≤3B Sınıfı · Türkçe Kıyaslamalar)
- **Genel Ortalama:** **Bilge-1B-base 46,40** · Qwen3.5-2B-Base 43,06 · Llama-3.2-3B 38,58 · gemma-3-1b-pt 33,70
- **ARC-Challenge-TR:** **Bilge 43,34** · Qwen3.5-2B 41,64 · Llama-3.2-3B 36,60 · gemma-3-1b 32,34
- **GSM8K-TR:** Qwen3.5-2B 30,25 · **Bilge 28,89** · Llama-3.2-3B 13,72 · gemma-3-1b 0,30
- **HellaSwag-TR:** **Bilge 45,97** · Llama-3.2-3B 43,15 · Qwen3.5-2B 40,37 · gemma-3-1b 39,66
- **PIQA-TR:** **Bilge 67,41** · gemma-3-1b 62,51 · Llama-3.2-3B 60,83 · Qwen3.5-2B 59,96

### E. `Bilge-gemma3-27B-it` (10 Metrik · gemma-3-27b-it ile Kıyaslama)
- **10 Metrik Ortalaması:** **Bilge-gemma3-27B-it 71,54** vs gemma-3-27b-it 65,22
- **Öne geçtiği alanlar:** IFEVAL-TR (80,16 vs 76,52), MMLU-PRO-TR (62,64 vs 50,61), GPQA-DIAMOND-TR (46,46 vs 30,30), BFCL-TR (37,81 vs 25,85), COCONOT-TR Güvenlik (90,17 vs 77,34), GSM8K-TR (92,04 vs 91,64), PROVERBS-TR (82,45 vs 76,63), GEOGRAPHY-TR (60,35 vs 50,95).
- **Geride kaldığı alanlar:** MATH-500-TR (79,00 vs 86,94) ve DOCEVAL-TR (84,31 vs 85,39).

---

## 5. Dürüst Değerlendirme (Dikkat Edilmesi Gereken 5 Nokta)

1. **Sıfırdan eğitim ayrımı:** Yalnızca `Bilge-1B-base` ve `Bilge-9B-base` (ve 1B tabanlı `embedding`) sıfırdan eğitildi; `27B-it` ve `27B-translate` modelleri Google'ın **Gemma 3 27B** modeli üzerine Türkçe devam eğitimiyle geliştirildi.
2. **İndirilebilirlik durumu:** Sayfada 5 model listeleniyor; ancak şu an Hugging Face üzerinden **3 model** (`9B-base`, `27B-translate`, `embedding-1B`) indirilebiliyor. `1B-base` ve `27B-it` için "Takipte kalın" ibaresi yer alıyor.
3. **Kıyaslama farkları dar ve kendi testleri:** `Bilge-9B-base` genel ortalamada birinci (59,29 vs gemma-2-9b 58,91), ancak ARC-Challenge-TR'de 2. ve GSM8K-TR'de 3. sırada. Bağımsız topluluk testleri geldikçe gerçek tablo netleşecek.
4. **Kodlama & otonom ajanlar:** TÜBİTAK'ın kendi SSS'sinde de belirttiği üzere mevcut sürüm Türkçe özetleme, soru-cevap, sınıflandırma, çeviri ve RAG işlerinde güçlü; kod yazma, çok adımlı akıl yürütme ve otonom görevler sonraki sürümlere bırakılmış durumda.
5. **Lisans & atıf kuralı:** `bilge-community-1.0` (Apache 2.0 + Bilge Ek Hükümleri) ücretsizdir; ancak türev ürün ve hizmetlerde `https://bilge.gov.tr/license` bağlantısı ile **"Built with Bilge"** / **"Bilge ile geliştirilmiştir"** ibaresi zorunludur ve türev modeller `"Bilge-"` ön ekiyle adlandırılamaz.

---

## 6. Resmi Bağlantılar

- **Resmi Portal:** https://bilge.gov.tr
- **Açık Modeller ve Kıyaslamalar:** https://bilge.gov.tr/acik-modellerimiz/
- **Hugging Face Organizasyonu:** https://huggingface.co/BILGEM-AI
- **Lisans Metni:** https://bilge.gov.tr/lisans/
- **Sıkça Sorulan Sorular:** https://bilge.gov.tr/sss/
