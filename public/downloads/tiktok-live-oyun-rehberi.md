# TikTok LIVE Oyun Yapım Rehberi

Canlı yayın etkileşimlerini (yorum, beğeni, hediye) gerçek zamanlı oyuna dönüştürmek için başlangıç notları:

## Mimari Özeti
1. **Event Listener**: TikTok LIVE akışından gelen olayları dinleyen WebSocket katmanı.
2. **Oyun Motoru**: Olayları sahnedeki aksiyonlara (zıplama, skor, efekt) çeviren döngü.
3. **Overlay / OBS**: Tarayıcı kaynağı (Browser Source) olarak şeffaf arka planlı yayın çıktısı.

## Yayın Öncesi Kontrol
- [ ] WebSocket bağlantı testi
- [ ] Rate-limit / spam koruması
- [ ] OBS 1080x1920 dikey sahne ayarı
