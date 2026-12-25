// node tarayici/cilt.test.mjs — başlıktan cilt numarası çıkarma kontrolü
import assert from "node:assert/strict";
import { ciltNo, yabanci, turkceCilt, kesinCilt, urunSayfasi } from "./cilt.mjs";
assert.equal(ciltNo("Berserk Cilt 19", "Berserk"), 19);
assert.equal(ciltNo("Berserk 20", "Berserk"), 20);
assert.equal(ciltNo("Dandadan 8. Cilt", "Dandadan"), 8);
assert.equal(ciltNo("Mob Psycho 100 - 4", "Mob Psycho 100"), 4);
assert.equal(ciltNo("Mob Psycho 100 (3. Cilt)", "Mob Psycho 100"), 3);
assert.equal(ciltNo("Hikaru'nun Veda Ettiği Yaz 8", "Hikaru'nun Veda Ettiği Yaz"), 8);
assert.equal(ciltNo("Rooster Fighter Cilt 2 - Horoz Savaşçı", "Rooster Fighter"), 2);
assert.equal(ciltNo("Titana Saldırı 5", "Titana Saldırı Çöküşten Önce"), null);
assert.equal(ciltNo("Berserk Ayraç", "Berserk"), null);
// yanlış pozitifler (07.10.2026 denetimi)
// dergi: "Kaiju No.8" sayısı Sakamoto Days 8. cilt sanılıyordu
assert.equal(ciltNo("Saikyo Jump October 2025 Issue [Cover] Sakamoto Holidays w Sakamoto Days & Kaiju No.8 B3 Poster and More", "Sakamoto Days"), null);
// seri adıyla sayı arasında başka kelime: farklı seri / alt başlık
assert.equal(ciltNo("Berserk of Gluttony 3. Cilt", "Berserk"), null);
assert.equal(ciltNo("Titana Saldırı - Kayıp Kızlar Cilt 1", "Titana Saldırı"), null);
assert.equal(ciltNo("Sakamoto Days - Sakamoto Günleri 6", "Sakamoto Günleri"), 6);
assert.equal(ciltNo("Vinland Saga - Vinland Destanı 10. Cilt", "Vinland Destanı"), 10);
// novel ve kutu seti cilt değil (Titana Saldırı: Çöküşten Önce)
assert.equal(ciltNo("Titana Saldırı - Çöküşten Önce Cilt 1 Novel", "Titana Saldırı: Çöküşten Önce"), null);
assert.equal(ciltNo("Titana Saldırı / Çöküşten Önce Cilt 2 - Novel", "Titana Saldırı Çöküşten Önce"), null);
assert.equal(ciltNo("Titana Saldırı - Çöküşten Önce 1 - 5 - Poster Hediyeli Manga Set", "Titana Saldırı: Çöküşten Önce"), null);
// çift cilt baskı: son cilt; sadece adet yazan "2 Cilt Bir Arada" belirsiz
assert.equal(ciltNo("Teogonia 1. Cilt - 2. Cilt (İki Cilt Bir Arada)", "Teogonia"), 2);
assert.equal(ciltNo("Teogonia (3. Cilt - 4. Cilt)", "Teogonia"), 4);
assert.equal(ciltNo("Teogonia - Cilt 3 - Cilt 4 - 2 Kitap Bir Arada", "Teogonia"), 4);
assert.equal(ciltNo("Teogonia (2. Cilt Birarada)", "Teogonia"), null);
assert.equal(ciltNo("Teogonia - 2 Cilt Bir Arada", "Teogonia"), null);
assert.ok(yabanci("Berserk Volume 42"));
assert.ok(yabanci("Sakamoto Days, Vol. 20"));
assert.ok(yabanci("Dandadan 20 (Jump Comics PLUS)"));
assert.ok(!yabanci("Dandadan 7. Cilt"));
assert.ok(!yabanci("Rooster Fighter 2 / Horoz Savaşçı"));
// düz başlıklı ithal baskı: yayınevi / dil / kategori alanından yakalanır
assert.ok(yabanci("Gachiakuta 10", { yayinci: "Kodansha" }));
assert.ok(yabanci("Vinland Saga 11", { yayinci: "Kodansha" }));
assert.ok(!yabanci("Gachiakuta Cilt 10", { yayinci: "Athica Yayınları" }));
assert.ok(yabanci("Dandadan 3", { dil: "İngilizce" }));
assert.ok(!yabanci("Hikaru'nun Veda Ettiği Yaz Cilt 8", { dil: "Türkçe" }));
assert.ok(yabanci("Titana Saldırı - Çöküşten Önce 1", { kategori: "Edebiyat Kitapları, Bilim Kurgu Romanları" }));
assert.ok(!yabanci("Titana Saldırı - Çöküşten Önce 1", { kategori: "Edebiyat Kitapları, Çizgi Roman Kitapları" }));
assert.ok(turkceCilt([{magaza:"a",baslik:"Gachiakuta Cilt 10"}]));
assert.ok(turkceCilt([{magaza:"a",baslik:"Berserk 20"},{magaza:"b",baslik:"Berserk 20"}]));
assert.ok(!turkceCilt([{magaza:"gerekliseyler",baslik:"Vinland Saga 14"}]));
// tek mağazada ön siparişe açılan yeni cilt: aynı mağazadaki önceki cildin devamı
assert.ok(turkceCilt([{magaza:"destekdukkan",baslik:"Hikaru’nun Veda Ettiği Yaz 9"}], [{magaza:"destekdukkan",baslik:"Hikaru’nun Veda Ettiği Yaz 8"}]));
// ithal baskı, aynı mağazanın Türkçe "Cilt N" kalıbına uymaz
assert.ok(!turkceCilt([{magaza:"gerekliseyler",baslik:"Vinland Saga 14"}], [{magaza:"gerekliseyler",baslik:"Vinland Saga Cilt 13"}]));
// yeni cilt için iki mağazada stok şart: tek mağaza ya da stoksuz ilan "Yeni: 20. cilt" yaratamaz
assert.ok(kesinCilt([{magaza:"dr",baslik:"Berserk 20",stok:true}]));
assert.ok(kesinCilt([{magaza:"dr",baslik:"Berserk 20",stok:false,on:true}]));
assert.ok(!kesinCilt([{magaza:"dr",baslik:"Berserk 20",stok:false},{magaza:"bkm",baslik:"Berserk 20",stok:false}]));
// ana sayfa / arama linki ürün değil (önizleme verisindeki "Berserk 20" → https://www.dr.com.tr/)
assert.ok(!urunSayfasi("https://www.dr.com.tr/"));
assert.ok(!urunSayfasi("https://www.dr.com.tr"));
assert.ok(!urunSayfasi("https://www.dr.com.tr/search?q=Berserk"));
assert.ok(!urunSayfasi("https://www.gerekliseyler.com.tr/arama/Berserk"));
assert.ok(urunSayfasi("https://www.dr.com.tr/kitap/berserk-19/kentaro-miura/manga/urunno=0002242314001"));
console.log("cilt testleri geçti");
// yayınevi başlıkta / linkte
assert.ok(yabanci("Viz Media Dandadan 17"));
assert.ok(yabanci("Dandadan 17", { url: "https://www.trendyol.com/viz-media/dandadan-17-p-1144554401" }));
assert.ok(!yabanci("Dandadan 8", { url: "https://www.trendyol.com/gerekli-seyler/dandadan-8-p-1" }));
// ürün sayfası doğrulaması (ağsız): Hepsiburada tarayıcı başlıklarıyla, Trendyol curl ile açılır
const { urunKontrol } = await import("./magazalar.mjs");
const sayfa = '<title>Berserk 21</title>"availability":"https://schema.org/InStock"';
const asilFetch = globalThis.fetch;
let gidenBasliklar;
globalThis.fetch = async (url, { headers }) => { gidenBasliklar = headers; return { ok: true, url, text: async () => sayfa }; };
assert.equal((await urunKontrol("https://www.hepsiburada.com/berserk-21-pm-1")).stok, true);
assert.equal(gidenBasliklar["sec-fetch-mode"], "navigate");
await urunKontrol("https://www.dr.com.tr/kitap/berserk-21");
assert.equal(gidenBasliklar["sec-fetch-mode"], undefined);
globalThis.fetch = async (url) => ({ ok: true, url, text: async () => "<title>HBBlockandCaptcha</title>" });
assert.equal(await urunKontrol("https://www.hepsiburada.com/berserk-21-pm-1"), null);
globalThis.fetch = async () => { throw new Error("Trendyol fetch ile açılmamalı"); };
const trendyolUrl = "https://www.trendyol.com/athica/berserk-21-p-1";
assert.equal((await urunKontrol(trendyolUrl, async (url) => ({ url, html: sayfa }))).stok, true);
assert.equal(await urunKontrol(trendyolUrl, async () => { throw new Error("403"); }), null);
globalThis.fetch = asilFetch;
console.log("ürün kontrol testleri geçti");
// kesme işareti (ağsız): düz ' araması boş dönmese de ’ yazımı aranır, ortak ürün bir kez gelir
const { MAGAZALAR } = await import("./magazalar.mjs");
const kart = (yol) => `<div class="product-item effect-wrapper"><a href="/${yol}" class="product-title">${yol}</a>`;
globalThis.fetch = async (url) => ({ ok: true, text: async () => (new URL(url).searchParams.get("q").includes("’") ? kart("yaz-8") + kart("yaz-9") : kart("yaz-8")) });
const bulunan = await MAGAZALAR.find((m) => m.id === "kitapsepeti").ara("Hikaru'nun Veda Ettiği Yaz");
assert.deepEqual(bulunan.map((u) => u.baslik), ["yaz-8", "yaz-9"]);
globalThis.fetch = asilFetch;
console.log("kesme işareti testi geçti");
