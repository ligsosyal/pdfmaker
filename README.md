# Maarif Modeli OYSS Çalışma Kitapçığı Üreticisi (Vercel'e Hazır)

Ders kitabı PDF'lerinden sorumlu olunan sayfa aralığını tarayıcıda kesip **Türkiye Yüzyılı Maarif Modeli** ve **MEB OYSS (Ortak Yazılı Sınav Sistemi)** açık uçlu soru mantığına uygun, motive edici **A4 PDF çalışma kitapçığı** üreten Next.js uygulamasıdır.

## Önemli Bilgi: Gemini Pro Üyeliği mi, Gemini API Anahtarı mı?

- **Google AI Pro (Gemini Pro) bireysel üyeliği** yalnızca `gemini.google.com` sohbet arayüzü içindir; Vercel üzerinde çalışan web uygulamalarına doğrudan bağlanmaz.
- Bu uygulamanın Vercel üzerinde çalışması için **Google AI Studio** üzerinden alınan bir **`GEMINI_API_KEY`** gerekir:
  1. [Google AI Studio (aistudio.google.com/apikey)](https://aistudio.google.com/apikey) adresine Google hesabınızla girin.
  2. **"Create API Key"** butonuna tıklayarak ücretsiz katmanda (veya yüksek yoğunluk için Faturalandırma / Pay-as-you-go açarak) bir API anahtarı oluşturun.

## Vercel'e 3 Adımda Deploy Etme

### Yöntem 1: GitHub + Vercel (Önerilen)
1. Bu `vercel.zip` dosyasını bir klasöre çıkarın ve yeni bir GitHub reposuna yükleyin.
2. [vercel.com](https://vercel.com) panelinden **Add New → Project** diyerek reponuzu seçin.
3. **Environment Variables** bölümüne şu değişkeni ekleyin ve **Deploy** butonuna basın:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** Google AI Studio'dan aldığınız anahtar
   - *(İsteğe bağlı)* **Name:** `GEMINI_MODEL` — **Value:** `gemini-3.8-flash` (veya hızlı/ekonomik için `gemini-3.5-flash-lite`)

### Yöntem 2: Vercel CLI ile Doğrudan Deploy
```bash
npm install
npx vercel
```
Deploy sonrası Vercel proje ayarlarından `GEMINI_API_KEY` ortam değişkenini ekleyip yeniden deploy edin (`npx vercel --prod`).

## Yerel Bilgisayarda Çalıştırma
```bash
cp .env.example .env.local
# .env.local içine GEMINI_API_KEY değerinizi yazın
npm install
npm run dev
```
Tarayıcıda `http://localhost:3000` adresini açın.

## Özellikler
- **Tarayıcıda PDF Sayfa Kesme (`pdf-lib`):** 100 MB'lık MEB ders kitaplarını bile yükleyebilirsiniz; yalnızca sorumlu olunan sayfa aralığı kesilir ve gerekirse otomatik parçalara bölünerek Vercel'in 4.5 MB istek sınırına takılmadan işlenir.
- **Maarif Modeli & OYSS Uyumlu İçerik:** Motivasyon mesajı, 3 adımlık çalışma planı, öğrenme çıktıları kontrol listesi, hap bilgi özetleri, günlük yaşam bağlantıları, kritik kavramlar tablosu, açık uçlu tam puan stratejisi, puanlama anahtarlı çözümlü örnekler ve 100 puanlık Mini OYSS Yazılı Provası + Cevap Anahtarı.
- **Çift PDF Çıktı Seçeneği:** Tek tıkla doğrudan `.pdf` indirme (`html2pdf.js`) ve seçilebilir metinli yüksek çözünürlüklü A4 Vektör PDF yazdırma (`@media print`).
