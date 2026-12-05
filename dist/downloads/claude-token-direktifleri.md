# Claude'un Kendi Mühendislerinden Direktifler

Claude’da daha az token harcamak için hiçbir araç veya eklenti kurmadan uygulayabileceğin 10 yöntem.

> **Kaynaklar:** Claude Code’un yaratıcısı Boris Cherny’nin Anthropic yazısı [Claude Code Best Practices](https://www.anthropic.com/research/claude-code-best-practices) (Nisan 2025) ve Anthropic’in resmî Claude Code maliyet dokümantasyonu ([Manage costs effectively](https://code.claude.com/docs/en/costs)). Türkçe örnekler bu rehber için hazırlandı.

---

## 01. Konu değişince temiz sayfa aç
*Claude Code (web’de “Yeni sohbet”) · Bağlam · Yüksek etki*

- **Neden kazandırır:** Eski konuşma her yeni mesajda yeniden işlenir. `/clear` ücretsizdir.
- **Not:** Önce `/rename` ile oturumu adlandır, gerekirse `/resume` ile geri dön.

```text
/rename sozlesme-inceleme
/clear
```

- Kaynak: https://code.claude.com/docs/en/costs

---

## 02. Özetlerken neyin kalacağını söyle; yanlış turu geri al
*Claude Code · Bağlam · Yüksek etki*

- **Neden kazandırır:** `/compact` konuşmanın tamamını okur, yani büyük bağlamda kendisi de büyük bir istektir.
- **Not:** Ne korunacağını yaz. Claude yanlış yöne gittiyse düzeltmeye çalışma: Esc’ye bas, `/rewind` (ya da iki kez Esc) ile önceki noktaya dön.

```text
/compact Seçtiğimiz çözümü, elediğimiz seçenekleri ve kalan hatayı koru.
```

- Kaynaklar: https://code.claude.com/docs/en/costs · https://code.claude.com/docs/en/checkpointing

---

## 03. Planla, dosyaya yaz, temizle, uygula
*Claude Code · İş akışı · Yüksek etki*

- **Neden kazandırır:** Keşif sırasında okunan dosyalar uygulama aşamasında yük olur. Plan dosyada kalır, karmaşa gider.
- **Not:** Plan modu `Shift+Tab` ile açılır. Boris Cherny planı bir dosyaya yazdırıp oraya geri dönülebilmesini öneriyor.

```text
Henüz kod yazma. Planı plan.md dosyasına yaz.
/clear
plan.md’yi oku ve 1. adımı uygula.
```

- Kaynaklar: https://www.anthropic.com/research/claude-code-best-practices · https://code.claude.com/docs/en/costs

---

## 04. CLAUDE.md’yi 200 satırın altında tut
*Claude Code · Bağlam · Yüksek etki*

- **Neden kazandırır:** `CLAUDE.md` her oturumda bağlama yüklenir. Özel iş akışlarını skill’lere taşıyınca bunlar yalnız gerektiğinde yüklenir.

```text
# CLAUDE.md’de: Testleri npm test ile çalıştır.
# Görev mesajında: Bugün yalnızca kayıt formunu incele.
```

- Kaynaklar: https://code.claude.com/docs/en/costs · https://code.claude.com/docs/en/memory

---

## 05. Bağlamı ölç, kullanmadığın MCP’yi kapat
*Claude Code · Bağlam · Orta etki*

- **Neden kazandırır:** Bağlı sunucuların araç adları ve talimatları bağlama girer. `gh` gibi CLI araçları MCP’den daha az yer kaplar.

```text
/context
/mcp
```

- Kaynaklar: https://code.claude.com/docs/en/costs · https://code.claude.com/docs/en/mcp

---

## 06. Hedefi tek mesajda net ver
*Claude sohbeti ve Claude Code · İş akışı · Yüksek etki*

- **Neden kazandırır:** “Kodu iyileştir” gibi belirsiz bir istek geniş dosya taramasına yol açar. Dosya, sınır ve kabul ölçütü verince az dosya okunur ve ilk cevap kullanılabilir olur.
- **Not:** Log paylaşıyorsan yalnız ilk hatayı ve öncesini ver.

```text
@src/auth.ts içindeki login fonksiyonuna e-posta doğrulaması ekle. Mevcut testler geçmeli.
```

- Kaynak: https://code.claude.com/docs/en/costs

---

## 07. Gürültülü işi subagent’a ver
*Claude Code · Bağlam · Orta etki*

- **Neden kazandırır:** Test çıktıları, dokümanlar ve log dosyaları subagent’ın kendi bağlamında kalır. Ana konuşmaya yalnızca özet döner.

```text
Testleri bir subagent ile çalıştır, bana yalnızca başarısız testlerin özetini getir.
```

- Kaynaklar: https://code.claude.com/docs/en/costs · https://code.claude.com/docs/en/sub-agents

---

## 08. Cevabın uzunluğunu ve biçimini baştan sınırla
*Claude sohbeti ve Claude Code · Çıktı · Orta etki*

- **Neden kazandırır:** Kendi testimizde (174 çalıştırma) tek satırlık bu talimat çıktıyı %34,8, maliyeti %10,2 düşürdü ve caveman’den daha iyi sonuç verdi.

```text
Kısa ve öz cevap ver.
İki seçeneği bir tabloda karşılaştır; her biri için bir avantaj, bir sakınca yaz.
```

- Kaynak: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices

---

## 09. İşe göre model ve düşünme düzeyi seç
*Claude Code · İş akışı · Orta etki*

- **Neden kazandırır:** Rutin işlerde güçlü model ve yüksek düşünme düzeyi gereksiz token harcar. Basit subagent işlerinde daha küçük bir model yeter.

```text
/model sonnet
/effort low
# subagent ayarında: model: haiku
```

- Kaynaklar: https://code.claude.com/docs/en/costs · https://code.claude.com/docs/en/model-config

---

## 10. Soruları birleştir, gereksiz tur açma
*Claude sohbeti ve Claude Code · İş akışı · Orta etki*

- **Neden kazandırır:** Her yeni mesaj, giderek uzayan konuşmayı yeniden işletir. Anthropic benzer istekleri tek mesajda toplamayı öneriyor. Sadece “teşekkürler” demek için mesaj atmak da bütün geçmişi bir kez daha okutur.

```text
Bu dökümde alınan her kararı, sorumlusunu ve son tarihi tek tabloda göster. Eksik alanı boş bırak.
```

- Kaynak: https://support.claude.com/en/articles/9797557-usage-limit-best-practices
