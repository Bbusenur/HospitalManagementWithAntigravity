import fs from 'fs';

const API_KEY = process.env.ELEVENLABS_API_KEY || 'YOUR_API_KEY_HERE';
const VOICE_ID = 'pNInz6obpgDQGcFmaJgB';

const narrationText = `Hastane Yönetim Sistemi demo videosuna hoş geldiniz. İlk olarak hasta girişi yapıyoruz. Elif Kaya kullanıcısı ile sisteme bağlanıyoruz. Hasta panelinde doktor listesini görüntülüyoruz. Uygun bir doktor seçip randevu oluşturma adımına geçiyoruz. Randevu tarihini ve saatini seçerek randevumuzu başarıyla oluşturuyoruz. Randevularım sayfasında oluşturduğumuz randevuyu kontrol ediyoruz ve çıkış yapıyoruz. Şimdi doktor girişi yapıyoruz. Doktor Ahmet Yılmaz ile sisteme giriyoruz. Doktor panelinde çalışma saatlerimizi ekliyoruz. Tarih ve saat aralığını belirleyip kaydediyoruz. Gelen randevu talebini görüntülüyor ve onaylıyoruz. Ardından çıkış yapıyoruz. Son olarak yönetici girişi yapıyoruz. Sistem özetini ve istatistikleri inceliyoruz. Demo tamamlandı.`;

console.log('Generating narration with ElevenLabs...');

try {
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
            'Accept': 'audio/mpeg',
            'Content-Type': 'application/json',
            'xi-api-key': API_KEY
        },
        body: JSON.stringify({
            text: narrationText,
            model_id: "eleven_multilingual_v2",
            voice_settings: {
                stability: 0.5,
                similarity_boost: 0.75,
                style: 0.0,
                use_speaker_boost: true
            }
        })
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error(`Error: ${response.status} ${response.statusText}`);
        console.error(errorText);
        process.exit(1);
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    fs.writeFileSync('demo_narration.mp3', buffer);
    console.log('✅ Narration saved to demo_narration.mp3');

} catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
}
