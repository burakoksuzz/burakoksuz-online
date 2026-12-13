# Colibri: Hangi RAM ve Hangi SSD'de Hangi Model Çalışır?

Bu tablo, **Colibri (`JustVugg/colibri`)** projesinin kendi resmi katalog dosyasından (`c/setup_catalog.py`), hız tahmin motorundan (`c/model_fit.py`), `README.md` ve `docs/benchmarks.md` ölçümlerinden çıkarılmış, tahmin veya uydurma içermeyen net uyum rehberidir.

- **Resmi GitHub Deposu:** https://github.com/JustVugg/colibri
- **Lisans:** Apache-2.0 (motor ücretsiz ve açık kaynak; her model kendi ağırlık lisansını korur)
- **Not:** Colibri kurulumda (`START-HERE.bat --list` veya `./start-here.sh --list`) senin RAM hızını, ekran kartını ve disk türünü (NVMe / SATA SSD / HDD) ölçüp en uygun modeli otomatik hesaplar.

---

## 1. Önce Temel Kural: SSD Türü Neyi Değiştirir?

Colibri bir modeli donanımına göre 4 seviyeden birinde çalıştırır:
1. **GPU (VRAM):** Tüm ağırlıklar ekran kartındaysa en yüksek hız alınır.
2. **Hibrit (GPU + RAM):** Yoğun katmanlar ve sıcak uzmanlar GPU'da, kalan uzmanlar RAM'de çalışır.
3. **RAM (CPU):** Küçük ve orta boy modellerin tamamı RAM'e sığar. **Bu grupta SSD türü yalnızca ilk açılış süresini etkiler; cevap üretme hızı RAM bant genişliğine ve işlemciye bağlıdır.**
4. **SSD Akışı (Streaming):** Büyük ve dev MoE modellerinde çekirdek katmanlar RAM'de kalır, sığmayan uzmanlar her kelimede diskten okunur. **Bu grupta cevap hızını doğrudan SSD türü ve hızı belirler.**

Colibri'nin hız tahmin motoru (`c/model_fit.py`) rastgele okuma hızını disk türüne göre şöyle hesaplar:

| Disk Türü | Colibri Varsayılan Rastgele Okuma Hızı | Hangi Modeller İçin Uygun? | Kritik Not |
| --- | ---: | --- | --- |
| **HDD (Mekanik Disk)** | ~0,12 GB/sn | Yalnızca tamamı RAM'e sığan küçük modeller (`bonsai-4b/9b`, `inkling2-mini-iq2`, `qwen3-coder-q3`) | SSD akışlı dev modellerde kullanılamayacak kadar yavaş kalır (NVMe'ye göre ~16 kat yavaş). |
| **SATA SSD (2.5 inç / M.2 SATA)** | ~0,45 GB/sn | RAM'e sığan tüm modeller + düşük beklentili 80-170 GB arası denemeler | NVMe'ye göre ~4,4 kat yavaştır. 16 GB+ modellerde belirgin bekleme olur. |
| **NVMe SSD (PCIe 3.0 / 4.0)** | ~2,0 GB/sn (iyi PCIe 4.0 disklerde 3-5 GB/sn) | Hem RAM modelleri hem 80-560 GB arası SSD akışlı büyük modeller | Büyük MoE modeller için gerçekçi başlangıç noktasıdır. |
| **PCIe 5.0 NVMe veya Çift Bağımsız NVMe** | ~6-12 GB/sn (`COLI_MODEL_MIRROR` ile) | 167 GB - 1,56 TB dev modeller (`DeepSeek V4 Flash`, `GLM-5.2`, `Kimi K3`) | İki bağımsız NVMe arasında model aynalama (`COLI_MODEL_MIRROR`) gerçek testte **+%37,5 hız artışı** vermiştir. |

### Boş Disk Alanı ve SSD Ömrü Gerçeği
- **Boş alan formülü:** Colibri kurulumu, indirme boyutunun **%2 fazlası + 2 GB tampon alan** ister (örneğin 17,7 GB'lık bir model için ~20 GB boş alan gerekir).
- **SSD ömrü uyarısı (Resmi benchmark belgesinden):** Colibri'nin disk akışı **salt-okunurdur (read-only)**. Okuma işlemi SSD'yi anlamlı düzeyde aşındırmaz. Dikkat etmen gereken iki gerçek risk vardır:
  1. **RAM taşması (Swap):** RAM sınırını zorlayıp işletim sistemini diske yazmaya (swap) düşürmemek gerekir. Colibri otomatik bütçeleme ile toplam RAM'in `%90 - 2 GB` kısmını kullanır.
  2. **Isınma (Thermal Throttling):** Uzun saatler boyunca kesintisiz disk akışı soğutmasız NVMe diskleri ısıtıp hızını düşürebilir.

---

## 2. RAM + Disk Türüne Göre Hızlı Karar Matrisi

Kendi bilgisayarının satırına bakıp doğrudan en mantıklı seçimi görebilirsin:

| Bilgisayarının RAM'i | HDD veya SATA SSD Varsa | Tek NVMe SSD Varsa | NVMe + Harici Ekran Kartı (8-24 GB VRAM) Varsa |
| --- | --- | --- | --- |
| **4 - 6 GB RAM** | `bonsai-4b` (1,2 GB) veya `bonsai-9b` (2,6 GB) | `bonsai-9b` (2,6 GB) veya `inkling2-mini-iq2` (9,1 GB) | Aynı modeller Vulkan/CUDA ile çok yüksek hızda (50-180 tok/sn) |
| **8 GB RAM** | `bonsai-9b` (2,6 GB), `inkling2-mini-iq2` (9,1 GB), `qwen3-coder-q3` (13,8 GB) | **En iyi başlangıç:** `qwen3-coder-q3` (13,8 GB) veya `qwen3-coder` (17,7 GB), `flint-q3` (18,5 GB) | 8-12 GB VRAM varsa `bonsai-27b` veya `qwen38-27b-iq2` çok verimli çalışır |
| **12 - 16 GB RAM** | RAM'den hızlı çalışanlar: `qwen3-coder-q3` (13,8 GB), `bonsai-27b` (7,9 GB), `qwen36-35b` (23,1 GB) | Hızlı günlük kullanım: `qwen3-coder` (17,7 GB) veya `qwen36-35b` (23,1 GB). Dev model denemesi için: `qwen38-flash-next-iq2xs` (80 GB) veya `deepseek-v4-flash-reap` (85 GB) | 16-24 GB VRAM ile `qwen3-coder` / `flint` 80-125 tok/sn; `qwen38-flash-next-iq2xs` 36-56 tok/sn |
| **24 - 32 GB RAM** | RAM'den hızlı: `qwen36-35b` (23,1 GB), `qwen38-27b` (17,7 GB), `flint` (25,1 GB), `qwen4-35b` (37,1 GB) | Günlük güçlü kullanım: `qwen36-35b` / `qwen4-35b`. Büyük SSD akışı: `deepseek-v4-flash` (167 GB), `qwen38-flash-next` (186 GB), `glm-5.2` (429 GB - yavaş) | 24 GB VRAM + NVMe: `qwen4-35b` 61-106 tok/sn, `deepseek-v4-flash` IQ1_S 6-11 tok/sn |
| **64 GB+ RAM** | Tüm küçük/orta modeller + 30-50 GB RAM önbellekli büyük modeller | `mimo-v2.6-flash` (172 GB), `mimo-v2.6-pro` (564 GB), 2 TB boş alan varsa `kimi-k3` (1,56 TB - çok yavaş) | Çift NVMe + 24 GB+ VRAM ile büyük MoE modellerde 2-11+ tok/sn aralığı |

---

## 3. Tüm Modeller: Detaylı Teknik Uyum Tablosu

> **RAM sütunu nasıl okunur?** İlk sayı modelin **açılabileceği en düşük RAM**, ikinci sayı ise **ölçüldüğü gibi rahat çalıştığı RAM** değeridir.
> **Test makineleri (resmi README referansı):** **(A)** Ryzen 7 PRO 8700GE, 64 GB DDR5, NVMe, entegre Radeon 780M · **(C)** RTX 3070 8 GB · **(D)** i5-13500, 62 GB RAM, RTX PRO 4000 24 GB, çift NVMe.

### A. RAM'den Çalışan Hızlı Modeller (Günlük Kullanıma Uygun)

Bu modellerde ağırlıklar (veya çoğu uzman) RAM'e sığar. Günlük sohbet ve kodlama için asıl önerilen grup budur.

| Model Adı | Kurulum ID (`--model`) | İndirme Boyutu | Önerilen Boş Disk | RAM (Min / Rahat) | Önerilen Disk Türü | Resmi Ölçülen Hız (tok/sn) | Ne İçin En İyi? |
| --- | --- | ---: | ---: | --- | --- | --- | --- |
| **Ternary-Bonsai-2-4B** | `bonsai-4b` | 1,2 GB | 4 GB | 3 / 4 GB | Herhangi (HDD/SSD) | CPU 34,8-39,2 · Vulkan 109-111 · CUDA 176-183 (A/D) | Çok eski/düşük RAM'li PC'de hızlı test |
| **Ternary-Bonsai-2-9B** | `bonsai-9b` | 2,6 GB | 5 GB | 4 / 6 GB | Herhangi (HDD/SSD) | CPU 21,6-23,3 · Vulkan 56,8-60,5 · CUDA 101-105 (A/D) | 4-8 GB RAM'li hafif laptoplar |
| **Inkling-2-Mini (2-bit)** | `inkling2-mini-iq2` | 9,1 GB | 12 GB | 4 / 12 GB | SATA SSD / NVMe | CPU 8,4 · Vulkan 47,1-47,7 · CUDA 47,7-49,3 (D) | 8 GB RAM'de sohbet + görsel okuma + araçlar |
| **Qwen3-Coder-30B (3-bit)** | `qwen3-coder-q3` | 13,8 GB | 17 GB | 7 / 15 GB | SATA SSD / NVMe | CPU 28,9-30,4 (A) | **8-16 GB RAM için en iyi kodlama modeli** |
| **Qwen3-Coder-30B (4-bit)** | `qwen3-coder` | 17,7 GB | 21 GB | 8 / 18 GB | SATA SSD / NVMe | CPU 26,1-27,5 (A) · Vulkan 107,5-109 · CUDA 124 (D) | 16-24 GB RAM'de yüksek kalite kodlama |
| **Flint 40B MoE (3-bit)** | `flint-q3` | 18,5 GB | 21 GB | 7 / 21 GB | SATA SSD / NVMe | CPU 16,6-24,3 (A) · Vulkan 102-107 · CUDA 116-119 (D) | 16 GB RAM'de hafif genel metin ve araçlar |
| **Inkling-2-Mini (4-bit)** | `inkling2-mini` | 18,3 GB | 21 GB | 6 / 21 GB | SATA SSD / NVMe | CPU 8,0-8,1 · Vulkan 40,1-41,1 · CUDA 42,5-43,2 (D) | 16-24 GB RAM'de metin + görsel okuma |
| **Flint 40B MoE (4-bit)** | `flint` | 25,1 GB | 28 GB | 8 / 28 GB | NVMe önerilir (8 GB'da) | CPU 9,9-18,8 (A) · Vulkan 69,4-82,3 · CUDA 87,6-90,6 (D) | 24-32 GB RAM'de genel amaçlı metin |
| **Ternary-Bonsai-2.5-27B** | `bonsai-27b` | 7,9 GB | 11 GB | 10 / 12 GB | Herhangi SSD | CPU 9,2-14,8 (MTP) · Vulkan 17,6-30,6 · CUDA 44,3-74,7 | 12-16 GB RAM'de yoğun (dense) düşünme modeli |
| **Qwen3.8-27B (2-bit)** | `qwen38-27b-iq2` | 8,6 GB | 11 GB | 10 / 12 GB | Herhangi SSD | CPU 7,3-10,3 (A) · Vulkan 15,8-18,6 · CUDA 46,4-71,9 (D) | 8-12 GB VRAM'li ekran kartları |
| **Qwen3.6-35B-A3B** | `qwen36-35b` | 23,1 GB | 26 GB | 10 / 20 GB | NVMe önerilir | CPU 6,0 · iGPU Vulkan 9,9 (A) · CUDA 30,0 (C) / 104,8 (D) | **16-24 GB RAM'de genel sohbet + düşünme** |
| **Qwen4-35B-A3B (IQ3)** | `qwen4-35b-iq3` | 38,2 GB | 41 GB | 8 / 18 GB | NVMe | Vulkan 79-80 · CUDA 105-132 (D) | 16-24 GB RAM'de görsel + düşünme + araçlar |
| **Qwen4-35B-A3B (Q4)** | `qwen4-35b` | 37,1 GB | 40 GB | 10 / 28 GB | NVMe | CPU 9,6-13 · Vulkan 61-65 · CUDA 78-106 (D) | 32 GB RAM'de en dengeli yeni nesil MoE |
| **Qwen3.8-27B (4-bit)** | `qwen38-27b` | 17,7 GB | 21 GB | 20 / 24 GB | Herhangi SSD | CPU 5,3-7,8 (A) · Vulkan 18,5-26,9 · CUDA 39,4-57,5 (D) | 24-32 GB RAM'de yoğun (dense) akıl yürütme |

*(Not: Manuel kurulumla gelen `OLMoE 7B` modeli 8 GB RAM ve 7 GB disk ister, CPU'da 22-23 tok/sn hız verir.)*

### B. SSD'den Akan Dev Modeller (NVMe Şart, Hız Diskin Hızına Bağlı)

Bu modeller yüzlerce milyar veya trilyon parametreye sahiptir. Cevap kalitesi düşmez, ama uzmanlar diskten aktığı için **hız belirgin şekilde düşüktür**; günlük hızlı sohbetten çok yerel deneme, araştırma ve gizlilik odaklıdır.

| Model Adı | Kurulum ID (`--model`) | İndirme Boyutu | Önerilen Boş Disk | RAM (Min / Rahat) | Gereken Disk Türü | Resmi Ölçülen Hız (tok/sn) | Gerçekçi Kullanım Notu |
| --- | --- | ---: | ---: | --- | --- | --- | --- |
| **Qwen3.8-Flash-Next (2-bit)** | `qwen38-flash-next-iq2xs` | 80,0 GB | 84 GB | 16 / 54 GB | **NVMe SSD** | CPU 7,5-8,2 · Vulkan 36,3-36,7 · CUDA 55,8-56,6 (D, hibrit) | 16-32 GB RAM'de dev modele en yumuşak geçiş |
| **Qwen3.8-Flash-Next (3-bit)** | `qwen38-flash-next-iq3` | 87,8 GB | 92 GB | 16 / 62 GB | **NVMe SSD** | Vulkan 33,0-33,4 · CUDA 41,5-41,6 (D, hibrit) | 24 GB VRAM + 64 GB RAM sistemlerde çok güçlü |
| **DeepSeek V4 Flash REAP 150B** | `deepseek-v4-flash-reap` | 84,7 GB | 89 GB | 16 / 32 GB | **NVMe SSD** | Resmi tabloda henüz ölçüm yok | 256 uzmanın 132'si ile hafifletilmiş sürüm |
| **DeepSeek V4 Flash (284B)** | `deepseek-v4-flash` | 166,9 GB | 173 GB | 16 / 32 GB | **Hızlı NVMe SSD** | 32 GB CPU: **0,93** · 63 GB CPU: **1,24** · RTX 5080 + 2 NVMe: **1,5-1,6** | Saniyede ~1 kelime; yerel derin analiz için |
| **Qwen3.8-Flash-Next FP8 (125B)** | `qwen38-flash-next` | 185,6 GB | 192 GB | 24 / 32 GB | **Hızlı NVMe SSD** | CPU 1,91-2,56 (int4 uzmanla 3,99) (A) | 32 GB+ RAM'de görsel ve araç desteği |
| **MiMo-V2.6 Flash (309B)** | `mimo-v2.6-flash` | 171,8 GB | 178 GB | 32 / 52 GB | **Hızlı NVMe SSD** | CPU 2,34-3,37 (A) | 32-64 GB RAM'de görsel + araç destekli büyük MoE |
| **GLM-5.2 (744B, int4 + MTP)** | `glm-5.2` | 429,3 GB | 440 GB | 16 / 24 GB | **Hızlı PCIe 4/5 NVMe** | 25 GB laptop soğuk: **0,05-0,1** · 128 GB CPU: **1,83** · 6x RTX 5090: **9,0-9,2** | Referans dev model; normal PC'de çok yavaş (deneysel) |
| **GLM-5.3 (744B, MTP yok)** | `glm-5.3` | 419,3 GB | 430 GB | 16 / 24 GB | **Hızlı PCIe 4/5 NVMe** | Resmi tabloda henüz ölçüm yok | Spekülatif hızlandırma (MTP) olmadan saf 744B |
| **MiMo-V2.6 Pro (1,02T)** | `mimo-v2.6-pro` | 563,6 GB | 577 GB | 54 / 64 GB | **Hızlı PCIe 4/5 NVMe** | CPU 0,66-0,79 (A) | 64 GB RAM iş istasyonları için |
| **Inkling (975B)** | `inkling` | 514,1 GB | 527 GB | 120 / 128 GB (dönüşümle 25 GB) | **Hızlı PCIe 4/5 NVMe** | 0,25 (187 GB RAM + RTX A6000) | İndirildiği haliyle 128 GB RAM ister |
| **Kimi K3 / K3.1 Pro (2,8T)** | `kimi-k3` / `kimi-k3.1-pro` | 1.561 GB (1,56 TB) | 1,60 TB | 32 / 64 GB | **2 TB+ Hızlı / Çift NVMe** | Token başına **~9,4 saniye** (6,3 GB/sn okumada) | En büyük açık model; tamamen araştırma / deneysel |

### C. Görsel Üretim ve Karar Modelleri (Ek Seçenekler)

| Model Adı | Kurulum ID (`--model`) | Tür | İndirme Boyutu | RAM (Min / Rahat) | Ölçülen Hız | Lisans / Not |
| --- | --- | --- | ---: | --- | --- | --- |
| **Qwen-Image-2.1** | `qwen-image-2.1` | Metinden Görsel | 33,1 GB | 12 / 18 GB | 8 çekirdek CPU'da 768x512 = 2 dk 40 sn | Sadece ticari olmayan kullanım |
| **Qwen-Image-2.1-Turbo** | `qwen-image-2.1-turbo` | Metinden Görsel (8 adım) | 32,5 GB | 12 / 18 GB | 1024x1024: CUDA 24 sn · Vulkan 47 sn (D) | Sadece ticari olmayan kullanım |
| **Laya** | Manuel kurulum | Karar (System One) | 0,85 GB | 1,7 GB | Tek soru 219 ms (i7-1355U) | Sohbet etmez, olasılıklı karar verir |
| **GLiNER2.5-Decide** | Manuel kurulum | Karar (System One) | 1,95 GB | 1,9 GB | Tek soru 294 ms (i7-1355U) | Sohbet etmez, sınıflandırma/karar verir |

---

## 4. Hangi İşletim Sistemi ve GPU Ne Sağlar?

- **Ekran kartı yok (Sadece CPU):** Tüm modeller çalışır. 2013 sonrası AVX2 destekli bir işlemci gerekir (daha eski işlemciler için `ARCH=x86-64-v2` ile derleme gerekir ve yaklaşık 2,4 kat yavaş çalışır).
- **Entegre GPU (AMD Radeon 780M, Intel Iris Xe vb.):** RAM'i CPU ile paylaşır. Colibri entegre GPU'da Vulkan'ı yalnızca gerçekten hızlandırdığı ölçülen modellerde (`qwen36`, `qwen3-coder`, `qwen38-flash-next`) otomatik açar; örneğin Radeon 780M'de `Qwen3.6` 6,0 tok/sn'den 9,9 tok/sn'ye çıkar.
- **Harici AMD / Intel / NVIDIA GPU (Vulkan 1.2):** Derleyici gerekmeden hazır Windows/Linux sürümüyle çalışır. RTX PRO 4000 (24 GB) üzerinde `Qwen3.6-35B` CPU'da 13,9 tok/sn iken Vulkan ile **92,9 tok/sn** verir.
- **NVIDIA RTX 30 / 40 / 50 Serisi (CUDA):** En hızlı seçenektir. Aynı kartta `Qwen3.6-35B` CUDA ile **104,8 tok/sn**, `Qwen3-Coder-30B` **124 tok/sn** verir. Windows'ta CUDA Toolkit kurmadan yalnızca resmi `windows-x86_64-cuda.zip` paketini aynı klasöre açmak yeterlidir.
- **Apple Silicon (M1 / M2 / M3 / M4 / M5):** Birleşik bellek (Unified Memory) ve dahili hızlı NVMe sayesinde özellikle 32-128 GB Mac'lerde çok verimlidir. Hazır macOS sürümünde `COLI_METAL=1` ile Metal hızlandırması açılabilir.

---

*Kaynaklar: `JustVugg/colibri` (`README.md`, `c/setup_catalog.py`, `c/model_fit.py`, `docs/benchmarks.md`, `docs/multidisk.md`) · Hazırlayan: Burak Öksüz (`@burakoksuz.tech`)*
