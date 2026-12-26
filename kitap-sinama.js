// Kitap Fiyat — Site sınaması / Sistem kontrolü (Scriptable) · sürüm 23.6
// BU DOSYA OTOMATİK BİRLEŞTİRİLDİ: kaynak/kurallar.json + kaynak/motor.js + kaynak/scriptable-kabuk.js
// Sürüm 23.6 · Ana 113 · büyük temizlik: 16 kitaplık liste, 12 tek arama, Google karşılaştırması ve gerçek sayfa denetiminden çıkan 46 madde + iki bağımsız denetçinin bulguları · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN SIRASI, «EN UCUZ» VE BAZI FİYATLAR DEĞİŞİR; hiçbir ilan gizlenmez. (1) Fiyat: Hepsiburada'da yalnız Premium üyesinin fiyatı ilanın fiyatı sayılmaz (herkesin ödediği yazılır, üye fiyatı not olur); bitişik yazılmış indirim oranı fiyatı bozmaz (422,01 → 22,01 hatası); Amazon'un «ödeme esnasında» indirim tutarı fiyat sanılmaz; ürün sayfasında başka fiyat görülürse «fiyatı sitede kontrol edin» yazılır. (2) Doğru kitap: adı sayıyla da yazılan kitap («Bin Dokuz Yüz Seksen Dört - 1984»), yazar adının yazım farkı (Edip/Edib), alt başlık, ISBN, «Tavsiye Yazısıyla», «cep boy» gibi ekler doğru ve ucuz ilanı aşağı indirmez; yazarı kartta yazmayan böyle ilanın yazarı ürün sayfasından doğrulanır (site başına en çok 2 sayfa). Başlığında başka yazarın adı geçen aynı adlı kitap («Şeyh Bedreddin Destanı – Zeki Büyüktanır»), «Gece Kitabı» gibi ayrı kitap ve yazarı başka olan kitaplar «başka kitap olabilir»e ayrılır ya da uyarıyla gösterilir; kitabın tam adıyla yazılmış ilan tanınır. Yabancı dilde baskı «başka dil» notuyla aşağıda durur. (3) Kısa baskı: «sadeleştirilmiş / kısaltılmış» sözü yalnız ürünün KENDİ açıklamasından okunur (sayfadaki başka kitaplardan değil); kitabın uzunluk ölçüsüne başka kitaplar ve pahalı pazar yeri ilanları karışmaz; aynı baskı başka sitede kısa çıkınca uyarı taşınır (yayınevi adı tek başına kanıt değildir); «Dünya Çocuk Klasikleri» gibi dizi adı kısa kitapta ilanı aşağı indirmez (Fatih'in kararı, 26.12.2026); eşit fiyatlı ilanların hepsi denetlenir (en çok 3). (4) Takım ve cilt: sayfa sayısı bilinmeyen takıma «tam metin» denmez; eksik ciltli takım «takım» sayılmaz; sitenin en ucuzu tek bir ciltse «yalnız N. cilt» yazılır; aynı aramada birden çok yıl aralığı görülürse («Tek Adam 1881-1919») bunlar cilt sayılır; çok ciltli eserde (Çankaya) Nadir ve Kitantik'te kitabın tamamı görülene kadar en çok 4 ek sayfa okunur (60 sn sınırı; tek ciltlik kitapta ek istek yok). (5) Kapsam ve rapor: «TAM / EKSİK OLABİLİR» hükmü düzeltildi (Hepsiburada'nın fazladan gösterdiği boş sayfa, n11 Sahaflar, SahafPazar, Amazon; Trendyol'da «sitenin gösterdiği kadar»); liste raporuna site kapsamı, uzun rapora «okunan en pahalı ve son ilan» eklendi; Kitapseç'e şapkalı harf (â, î, û) doğru gider. YAPILMADI (kayıtlı sayfa yok, tahminle kural konmadı): Trendyol «en az 2 adet», Akakçe'nin iki kitabı tek sayfada birleştirmesi.
// Sürüm 23.5 · Ana 111 · Önce takımın stoğu (K10), adresteki sayfa sayısı (K5 açık) · iPad'de GÖRÜLMEDİ · Android'de denenmedi · «EN UCUZ» DEĞİŞİR (yalnız Sefiller gibi tam metni iki–üç cilt olan eserler); ilan listesi ve sırası değişmez. (K10) Böyle eserde her sitenin en ucuz tam metin takımının ürün sayfası, kısa tek ciltlerden önce açılır; stokta görülürse sitenin önerisi o olur (stoğu görülmüş, sayfası tam metin kadar olan daha ucuz tek cilt varsa o). Sayfa sayısı bilinmeyen tek ciltler fiyatıyla listede kalır, yanında «sayfa sayısı bilinmiyor» yazar, en çok 4'ü açılır. Neden: iPad 23.4 Sefiller'de kısa baskılar tek tek açılınca üç sitede en ucuzun stoğu doğrulanamadı, arama 175 sn sürdü. Takım doğrulanamazsa 23.4'teki yol sürer. Letgo ve sahaflara dokunulmaz. (K5) Adresinde «343 sayfa» gibi yazan kısa baskı işaretlenir; Nutuk'ta bilinen tek etkisi Trendyol 194,45 TL «Anonim … 343 Sayfa». İkisi de motorun başındaki KARAR satırından kapatılır. İşaretli ilan satırı 60 yerine 400 ilana kadar yazar.
// Sürüm 23.4 · Ana 110 · K1–K8 kararları ve bekleyen düzeltmeler · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN SIRASI DEĞİŞİR (Sefiller gibi iki–üç ciltlik eserler, çocuk dizileri, n11 kodlu başlıklar). Her karar motorun başındaki KARAR satırından tek başına kapatılır. (K1) İki–üç ciltlik eserde sayfası tam metnin çok altında kalan tek ciltler «kısaltılmış olabilir» olur; sitede yalnız kısa baskı varsa tam metin takım ya da «TAM METİN BULUNAMADI» yazar. Ciltleri ayrı satılan eserde (İnce Memed) ve Nutuk'ta çalışmaz. (K2) Ürün sayfası açılamayan ilan bir kez daha denenir; yine açılmazsa «baskısı denetlenemedi» yazar, sayfası görülmüş eş ilan varsa en ucuz o olur. (K3) Son adımda bulunan kısaltma işareti öteki sitelere de taşınır. (K4) Başlığın başındaki «Çocuk Klasikleri» dizi adı çocuk baskısı izidir; Küçük Prens gibi kısa kitapta kalkar. (K5) Adresteki «N sayfa»: yazıldı, KAPALI. (K6) «Yayın Dağıtım» yayınevi eki sayılır, n11'in «N11.sayı» kodu başlıktan atılır. (K7) Baskısı yazmayan ikinci el ilana «baskısı belirsiz». (K8) Yarım kalan en çok 2 site arama sonunda bir kez yeniden denenir; eski ilanlar kaybolmaz. Ayrıca: yanıt vermeyen sekme 25 sn'de bırakılır; engellenen ya da yarım inen geniş arama TAM saydırmaz; «Bütün Eserleri 20. Cilt» Nutuk'un cildi sayılmaz; yalnız cilt satan sitede bu yazar.
// Sürüm 23.3 · Ana 108 · Pandora döngüsü, yavaş internet uyarısı · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞEBİLİR (yalnız Pandora, yanıtı geç geldiğinde). (1) Pandora'nın yanıtı 0,7 sn'yi aşınca aynı boş okuma site kesilene kadar yineleniyordu (iPad 23.2 Nutuk: 27.543 kez, 90 sn, 80 yerine 15 ilgili ilan); artık yanıt beklenir ve liste bir kez okunur. Yanıt 8–20 sn'de (sitenin kalan süresine göre) gelmezse sayfa sayfa okuyan eski yola dönülür. (2) İnternet yavaşsa raporun başında ve sonuç sayfasında uyarı çıkar: «İnternet yavaş, bazı siteler eksik okundu; sonra yeniden arayın.» Süre sınırında kesilen site yoksa «eksik okunmuş olabilir» yazar. Ölçü: en az 2 sitede, toplam en az 3 arama sayfası 20 sn'de açılamadı. Arama uzamaz, ek istek yok. (3) Sapma denetiminde D&R'ın normalleri yeni okuma yoluna göre yenilendi. (4) Üç durumda TAM yerine BİLİNMİYOR yazılır: «yalnız ad» sayfası yüklenmediyse, ilk arama sayfası yarım inmişken okunduysa, sitenin gösterdiği bir sayfa boş yanıt verdiyse. İlanlar ve sıraları aynı. Kanıtsız TAM yazan bilinen öteki durumlar sonraki sürümde. (5) «Takım: en ucuz» satırı stoğun doğrulanmadığını yazar. (6) Sonuç sayfasında sitenin tek ilanı kısaltılmış görünüyorsa nedeni yanında yazar.
// Sürüm 23.2 · Ana 106 · D&R okuması, ISBN ile işaret taşıma · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞİR (D&R). (1) D&R'ın listesi sitenin «En Düşük Fiyat» sırasıyla, metin olarak okunur; sayfalar kayınca ilan kaçmaz, ürün sayısı farklı yazan sayfa bir kez yeniden istenir. Olmazsa eski yol. (2) D&R'ın ilk sayfasında aranan kitap yoksa 1 sayfa daha bakılır, sonra durulur. (3) Kısaltma işareti, başlıkta yayınevi yazmasa da ISBN'i aynı olan ilana taşınır; aynı baskının tam olduğu sonradan görülürse geri alınır. (4) Kitantik'te «Kargo Alıcı Öder · Fiyat» satırındaki satış fiyatı artık kargo tutarı sanılmaz. (5) «Öğrenciler için hazırlanan» sözünden sonra rehber, müfredat, program ya da sınav geliyorsa işaret konmaz.
// Sürüm 23.1 · Ana 104 · sürüm kapanışı (22.97–23.0) denetçi düzeltmeleri · iPad'de GÖRÜLMEDİ · Android'de denenmedi. (1) Akakçe'de satıcı «Kısaltılmamış» yazınca ilan artık kısaltılmış sayılmaz. (2) Akakçe'de başka baskı satan satıcıdan gelen işaret öteki sitelere taşınmaz. (3) «Öğrenciler için» sözü yalnız baskının öğrenciler için hazırlandığını doğrudan söyleyen cümlede sayılır; övgü, okuma listesi, fakülte cümleleri sayılmaz. (4) Halk Kitabevi'nde dolu ilk sayfanın sayfalaması okunamazsa TAM değil BİLİNMİYOR yazılır. (5) Karttaki «Yazar:» etiketi ve «Yaşam Yayınları», «Yaşar» sanılmaz.
// Sürüm 23.0 · Ana 102 · 22.99 iPad turunda görülen üç eksik · iPad'de GÖRÜLMEDİ · Android'de denenmedi. (1) Aranan adda kesme işaretli ek («Carina'nın Günlüğü») artık ayrı sözcük sayılmaz; «Tanrı'nın Günlüğü» gibi başka kitaplar listeye girmez. (2) Açıklamasında öğrenciler için düzenlendiği yazan baskı «kısaltılmış olabilir» sayılır. (3) Yazar adında tek harf hatası («Hugou») dereceyi ve kısaltma işaretini bozmaz; rapor yazımın yanlış olabileceğini söyler. Rapora işaretli ilanların tamamı yazılır. Başlatma düğmesinin adı «Tüm sitelerle başlat» oldu.
// Sürüm 22.99 · Ana 102 · 22.98 iPad turunun sekiz düzeltmesi · iPad'de GÖRÜLMEDİ · Android'de denenmedi. (1) D&R'ın dar ekranda kapalı kalan açıklama sekmesindeki sayfa sayısı ve kısaltma sözü okunur. (2) ISBN'i aynı olan baskıya kısaltma işareti fiyat farkına bakılmadan taşınır. (3) Sahaf sitelerinde «şahıs cildi» başka kitap sayılmaz, ilanda not olarak yazar. (4) Hepsiburada'da dolu sayfadan sonra boş gelen sayfa bir kez yeniden istenir; yine boşsa BİLİNMİYOR yazılır. (5) Kitapseç «0 sonuç» dediğinde artık ana sayfaya yönlenen ikinci adres açılmaz; yanlış oturum uyarısı kalkar. (6) İlanlarının hepsi okunmuş ve en ucuzunun stoğu görülmüş site 1–2 ilanla da ÇALIŞTI yazılır; Kitantik'in «tam uyan sonuç bulamadık» yazısı SONUÇ YOK sayılır; liste raporunda ilansız KISMEN'in nedeni yazar. (7) Site daha çok sayfa gösterirken sonraki sayfanın bağlantısı bulunamazsa TAM yazılmaz. (8) Site «sonuç yok» diyorsa öneri sayfaları gezilmez.
// Sürüm 22.98 · Ana 100 · 22.97 iPad turunun düzeltmeleri · iPad'de GÖRÜLMEDİ · Android'de denenmedi. (1) Kısaltma işareti, pazar yerindeki pahalı satıcılar yüzünden takılmıyor: kaynağın 2 katına kadar olan aynı baskı işaretlenir. (2) Akakçe kartının fiyatını veren satıcı kısaltılmış baskı satıyorsa kart en ucuz sayılmaz, sıradaki okunur. (3) Akakçe'de en ucuz ilanın stoğu doğrulanamadıysa site ÇALIŞTI değil KISMEN yazılır. (4) Site yazdığından az ürün gösteriyorsa rapor söyler. (5) Sapma denetiminin normal değerleri 22.97 turundan yenilendi. (6) Amazon'da 4. sayfa da okunur (ek sayfa sınırı 2 → 3).
// Sürüm 22.97 · Ana 100 · açık sorunlar · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞİR. (1) Letgo'nun yeni sayfa düzeni okunur. (2) D&R sitenin son sayfasına kadar okunur, sonrası istenmez ve sayılmaz. (3) Akakçe'de sayfadaki bütün kartlar okunur (eskiden 32 karttan 1–12'si); sitenin yazdığı sayıyla karşılaştırılır; yeni ilan vermeyen sayfa atlanır. (4) Halk Kitabevi'nin sonraki sayfaları okunur, «Çok Satanlar» şeridi okunmaz. (5) Kitapseç'te bin TL ve üstü fiyatlar okunur. (6) n11 Sahaflar'ın sonuç sayısı ve sonraki sayfaları okunur. (7) Pandora'da stok işareti bulunamazsa sayfa bir kez yeniden açılır. (8) Bir sitede kısaltılmış çıkan baskının işareti, aynı baskının öteki sitelerdeki ilanına taşınır; kuşkuda taşınmaz, ilan gizlenmez. (9) Toplu okuma satırı, ilan olmayan kartların nedenini yazar.
// Sürüm 22.96 · Ana 98 · 22.95 kapanış düzeltmeleri · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞEBİLİR. (1) Adresinde "cart", "basket", "karsilastirma" gibi parça geçen kitap artık listeden düşmez. (2) Okunamayan kart, kartsız yanıt ya da iki kez sayılan fiyatsız kart yüzünden yanlış TAM yazılmaz; yerine BİLİNMİYOR. (3) n11 ve Trendyol'da fiyat kutusu olmayan kart okunmaz, raporda sayısı yazar; öteki sitelerde addaki sayı fiyata yapışmaz. (4) Kitapyurdu'nda sayfadan sayfaya değişen adres eki yüzünden aynı ilan iki kez sayılmaz.
// icon-color: orange; icon-glyph: magic;
// Kitap Fiyat — Site sınaması / Sistem kontrolü (Scriptable) · sürüm 22.95
// Sürüm 22.95 · Ana 96 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞİR (Kitapyurdu, Pandora, n11, Trendyol). (1) Kitapyurdu: 100'lük sayfa, sitenin yazdığı toplamla karşılaştırma. (2) Pandora: bütün liste tek istekle. (3) n11: kart kuralı, toplam sayı, sayfalar metin olarak. (4) Trendyol: yalnız kitap kategorisi, sayfalar metin olarak sonuna kadar; ilk engelde durur. Olmazsa eski yol; raporda «toplu okuma (22.95)» satırı. (5) Akakçe satıcı sayfası ve ürün sayfası boş kalırsa yeni sekmede bir kez daha açılır, neden rapora yazılır.
// Sürüm 22.94 · Ana 95 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞEBİLİR (yalnız Dost). (1) Dost hafif yol: arama sayfası metin olarak alınır, ≈%95'i oluşturan gizli yazar listesi atılıp kalan kurulur; olmazsa eski yol, sonra ana sayfa kutusu. Raporda «hafif yol (22.94)» satırı süreleri yazar. (2) Sayfa ekiyle okunan sitede (Kitapyurdu, Trendyol, n11, Pandora, BKM) süre bütçesi ya da istek sınırı durdurduysa ve sitenin yazdığı sayıya varılmadıysa TAM yazılmaz.
// Sürüm 22.93 · Ana 94 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞİR (Dost ve Letgo). (1) Dost: ilk arama sayfası takılınca ana sayfadaki kutuyla ikinci arama yeniden açıldı (22.91 kapatmıştı; iPad 22.92 iki aramada 0 ilan). (2) Letgo: site kart düzenini değiştirdi, fiyat ve şehir kuralı uyduruldu. (3) Rapor: sonucu arama kutusu getirdiyse kapsam satırında yazar.
// Sürüm 22.92 · Ana 94 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞEBİLİR (yalnız Dost). Dost arama adresine sitenin kendi "sayfada 90 ürün" seçeneği eklendi (&pagesize=90); motor kodu aynı (yalnız sürüm numarası). Neden [KANITLI Mac curl 21.12]: her sayfa 2,6 MB ve ≈%95'i gizli yazar listesi; Nutuk'un 67 ürünü 3 sayfa yerine tek sayfada, aynı ürün ve fiyatlarla geliyor.
// Sürüm 22.91 · Ana 93 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞEBİLİR (yalnız Dost ve D&R, yalnız sorun anında). (1) Dost: arama sayfası bekleme bitince hâlâ yükleniyorsa (kart yok, sayfa complete değil) aynı sekme en çok 40 sn daha beklenir (sayfa yeniden açılmaz); yine yüklenmezse ana sayfa yolu atlanır. Neden [KANITLI iPad 22.90 Nutuk 1. tur: 13. sn'de gelmeye başlayan 2,6 MB sayfa 38 sn'de hâlâ yükleniyordu → 0 ilan; 2. tur 63 ilan]. (2) D&R: bir sayfanın ürünlerinin ≥%30'u (≥5) önceki bir sayfanın tekrarıysa, tekrarların ilk görüldüğü sayfa bir kez yeniden istenir. Neden [KANITLI Mac curl 21.12 Nutuk iki okuma: sayfa 2 bir okumada sayfa 3'ün 16 ürününü gösterdi, 143/159; iPad 22.90 1. tur 274/297]. (3) Dost açılış ölçümü 3 → 8 sn bekler (iPad 22.90 1. turda «ölçüm yok»). (4) Sapma denetimine Nutuk ve Sefiller normalleri (iPad 22.90).
// Sürüm 22.90 · Ana 91 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞİR (yalnız Dost: 3 sayfa okunması beklenir) + rapor yazısı. (1) D&R «sayfalar arası tekrar» satırı: site aynı ilanı birkaç sayfada veriyor [KANITLI Mac 21.12: 133 yazıyor, 113 tekil, 20 tekrar]; fark yalnız ölçülen kadarı açıklanır, kalanı BİLİNMİYOR. (2) Kısaltma satırına «ÖLÇÜ AZ BASKIYA DAYANIYOR» (5'ten az baskı; karar değişmez). (3) Dost: sayfa bütçesi 40→65 sn, site süre sınırı 90→110 sn (yalnız Dost; sunucu sayfa başına 8-12 sn, iPad 22.89 Nutuk'ta 2.-3. sayfa hiç açılmıyordu, 26 ürün); iPad'de görülmedi. (4) Y1′ (b): kod değişmedi (iki sitede ortak cilt numarası 22.86'dan beri kodda).
// Sürüm 22.89 · Ana 89 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞİR (yalnız Hepsiburada: en çok 7 sayfa). (1) Hepsiburada ek sayfa sınırı 12→6 (toplam 7 sayfa; 22.85'te 9 sayfaya çıkmıştı). Neden [TAHMİN, rapor tablosundan]: 9 sayfalık gezi sonrası ara 0–8 dk'da ikinci aramada «Hepsiburada | Güvenlik» (captcha) çıkıyordu; 7 sayfalık geziler hiç hata vermemişti. (2) 22.88'in 15 sn beklemesi kuraldan çıktı (iPad'de işe yaramadı); motorda opt-in olarak duruyor. (3) Güvenlik sayfasında rapor: «yaklaşık 10-12 dk sonra yeniden deneyin». İLERİDE: 8–9 sayfaya dönüş yolları aranacak.
// Sürüm 22.88 · Ana 89 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞMEZ (yalnız Hepsiburada «Güvenlik» sayfası). (1) Güvenlik sayfası gelince raporda TANI satırı: belge durumu, gövde yazısı, iframe/betik sayısı, sayfa kodu uzunluğu, koruma sistemi izi (captcha, akamai, perimeterx…). (2) Hepsiburada'da ilk ve ikinci deneme arası 3 → 15 sn (site kuralında hataTekrarMs; kalan süre azsa kısalır; öteki siteler 3 sn). Neden [KANITLI iPad 22.85/22.87 Nutuk]: «Hepsiburada | Güvenlik» sayfasının nedeni BİLİNMİYOR; yakın zamanda yapılmış ağır geziden +3 ve +10 dk sonra çıkıp +13 dk sonra geçmiş gibi [TAHMİN]. Bekleme sorunu çözmeyebilir; tanı satırı asıl kanıt. Sınama [KANITLI bulut]: ana96 (5 kip; mutasyonda 2 ✗), güvenlik-sayfasi, ana85/91/95, cilt, ana92 3 kip, tam kayıt 11/11 (ilan satırları 22.87 ile aynı).
// Sürüm 22.87 · Ana 89 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · ÇOK CİLTLİ ESERDE ÖLÇÜ YALNIZ İŞARET İÇİN (Fatih kararı 19.12). Neden [KANITLI iPad 22.85 Sefiller]: 22.85'te ölçü tümden kapanınca doğru «kısaltılmış olabilir» işaretleri de gitti (17 → 1). Artık çok ciltli eserde de sayfa ölçüsü kurulur ve yalnız işaret koyar; çocuk/gençlik izi kaldırma ve açıklama sözü muafiyeti bu eserlerde kapalıdır; işaretli ilan site listesinde yeniden sıralanır; rapor «ÇOK CİLTLİ ESER» yazar.
// Sürüm 22.86 · Ana 89 · çok ciltli sayılma ölçüsü daraltıldı: en az iki ayrı sitede aynı cilt numarası (≥2) ya da arama cilt/takım aramasıdır. Neden [KANITLI iPad 22.85 Nutuk]: yalnız Sahafta'da cilt ilanı varken ölçü gereksiz kapanıp «kısaltılmış olabilir» 26 → 4 düşmüştü.
// Sürüm 22.85 · Ana 89 · Hepsiburada sayfa bütçesi 40 → 50 sn (tavan 55) ve çok ciltli eserde ölçü kapatma (22.87'de değişti).
// Sürüm 22.84 · Ana 89 · bağımsız denetçi düzeltmeleri: yüzde soneki yalnız «-NN%»; boş cevap yeniden denemesi yalnız ≥45 sn kala ve ayrı hak; bosCevapMi kart kabı varsa boş saymaz.
// Sürüm 22.83 · Ana 88 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · BOŞ CEVAP YENİDEN DENEMESİ (bütün siteler). Neden [KANITLI iPad 22.82 Dost + Mac ölçümü]: Dost'un sunucusu 9-12 sn'de cevap veriyor; iPad'de «yalnız ad» aramasında sayfa «tamamlandı ama metin 0» kalıp 20 sn boşa gitti. Artık sayfa tamamlandı + metin yok + sitenin «sonuç yok/engel/hata» yazısı da yoksa AYNI adres bir kez yeniden denenir; hâlâ boşsa «sayfa yine boş» yazılır, ilan uydurulmaz; gerçek «sonuç yok» sayfası yeniden denenmez. Raporda «YENİDEN DENEME (22.83)» satırı çıkar.
// Sürüm 22.82 · Ana 88 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · FİYAT OKUMA DÜZELTMESİ (bütün siteler). Neden [KANITLI iPad 22.80/22.81 + Fatih'in 18.12 10:57 ekran kaydı]: Trendyol kartında «-14% 628,32 TL» 8,32 TL, «-11% 640 TL» 40 TL okunuyordu (kart fiyatı yüzde işaretinin hemen ardından gelince fiyatın ilk hanesi «yapışık indirim oranı» sanılıp atılıyordu). Artık rakamdan sonra gelen «%» (sonda duran yüzde) fiyatın başını yemez; öndeki «% 20 250 TL» ve «%201.599,92 TL» biçimleri eskisi gibi okunur.
// Sürüm 22.81 · Ana 88 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞMEZ (yalnız «Takım» satırı). Neden: iPad 22.80 «Sefiller» raporunda «Takım: en ucuz 8,32 TL Trendyol» yazıyordu (tek cilt en az 60 TL; kart metni raporda yoktu). (1) En ucuz takımın kart metni rapora yazılır. (2) Takım fiyatı sitelerde görülen en ucuz tek ciltten yarıdan fazla düşükse «fiyatı şüpheli» sayılır, en ucuz takım sayılmaz (gizlenmez, ayrı satırda).
// Sürüm 22.80 · Ana 88 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞMEZ (yalnız sekme ve rapor). (1) «Daha ucuz ama fiyatı doğrulanamadı» denetiminde (site başına en çok 10 sayfa) her ilan sayfasından sonra yalnız o sekme kapanır (eskiden hepsi işin sonunda). (2) «STOK SIRASI ÜST SINIR DOLDU» notu yalnız sınırın gerçek neden olduğu durumda yazılır (3 deneme sınırı dolduysa yazılmaz); uzun raporda önceki bölümden boş satırla ayrılır. (3) «sayfalar:» satırında ek not da 2400 harf sınırının içinde kalır; tek uzun kayıt da kesilir.
// Sürüm 22.79 · Ana 88 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞMEZ (yalnız sekme ve rapor). (1) Sıralama sonrası stok denetiminde her ürün sayfasından sonra yalnız o sayfanın sekmesi kapanır (eskiden hepsi işin sonunda; BKM'de 12 sekme birlikte açık kalabiliyordu, kuramsal en çok 72). (2) Sayfa üst sınırı (12) dolup stoğu sınanmamış ilan kaldıysa rapora «STOK SIRASI ÜST SINIR DOLDU» satırı. (3) «sayfalar:» satırı artık 900 harfte ortadan kesilmez; yaklaşık 2400 harf (sığmayan kayıtlar «+N sayfa kaydı daha» diye sayılır; ek not sınırın üstüne biner; iPad 22.78 Hepsiburada s5'ten sonra kesilmişti). (4) Kompakt raporda «Dikkat» satırı da girintili. Denetçi bulguları 1, 2, 3, 6 (22.78 denetimi).
// Sürüm 22.78 · Ana 85 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · (1) Sıralama sonrası stok denetiminde toplam sayfa sınırı 7 → 12 (30 sn aynı). Neden: iPad 22.77 «Nutuk» BKM: 7 sayfanın hepsi kısa baskı çıktı, işaretsiz ilk ilan doğrulanamadı. (2) Ölçü kısa baskılardan çıkmışsa rapora «Dikkat» notu (davranış değişmez). (3) Başlığı resim kodu gelen kartlar sayfa gezisi satırında sayılır (yalnız ölçüm).
// Sürüm 22.77 · Ana 84 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · Tek değişiklik: sıralama sonrası stok denetiminde kısaltılmış baskı çıkan ürün sayfası stok hakkını (3) yemez; en çok 4 ek sayfa açılır (toplam 7). Neden: iPad 22.76 «Nutuk»: BKM, Kitapseç, Pandora «en ucuz STOĞU DOĞRULANMADI» (KISMEN) görünüyordu; işaretlenen 3 ilan hakkı bitirmiş, yeni en üstteki ilan hiç sınanmamıştı.
// Sürüm 22.76 · Ana 84 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · Tek değişiklik: kısaltma ölçüsü (öteki baskıların sayfa sayısı) ilk turda kurulamazsa ikinci bir tur 6 ek ürün sayfası daha açılır (yanıt vermeyen sayfa yeniden denenmez). Neden: iPad 22.75 normal «Nutuk» aramasında ölçü BİLİNMİYOR çıktı (liste modunda ≈588 bilinmişti), 244 sayfalık Kitapseç ilanı işaretsiz kaldı.
// Sürüm 22.75 · Ana 84 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · Tek değişiklik: açıklamada «kısaltılmış/özetlenmiş» geçen ilan, sayfa sayısı öteki baskılarla uyumlu olsa da "kısaltılmış olabilir" diye işaretlenir (gerçek Sefiller'de öteki baskılar kısa çıktığı için 400 sayfalık «kısaltılmış» ilan işaretsiz kalıyordu). «sadeleştirilmiş/uyarlanmış» sayfa uyumluysa yine işaretsiz.
// Sürüm 22.74 · Ana 84 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN SIRASI DEĞİŞİR. (1) İş 29 (Fatih'in kararı 11.12): kısaltılmış/çocuk baskısı ürün sayfasından da tanınır — sayfa sayısı aynı kitabın öteki baskılarından çok azsa (< yarısı) ya da açıklamada kısaltma sözü varsa ilan "kısaltılmış olabilir" satırına iner, gizlenmez; yayınevindeki "Çocuk" (Can Çocuk, İthaki Çocuk…) tek başına iz değil; sayfa sayısı uyumluysa başlıktaki çocuk/gençlik izi kalkar; raporda KISALTMA DENETİMİ satırı (ölçü için ≤6 ek ürün sayfası, ≤20 sn). (2) İş 28: BKM'nin arama betiği çalışmadıysa "sonuç yok" denmez (BİLİNMİYOR). (3) İş 30: başlık sonundaki "Tarihi İnceleme / Araştırma İnceleme" kategori adı elemez. (4) İş 31: rapor kesmeleri sözcük sınırında. (5) İş 32/10: takım/set satırı stokta yok ve eksik takımı saymaz. (6) İş 33: karışık paket yayınevi öneki. (7) İş 34: "… Önsözü İle", Türkmence/Osmanlıca vb. (8) İş 35: Kitapyurdu "Ürünü İncele" kartı satış dışı. (9) İş 17: "2. El", "1. Hamur", yaş, ölçü kısmi cilt değil; Roma rakamlı takım; "eksik" yazan takım. (10) İş 38: boyama/etkinlik kitabı en ucuz sayılmaz. (11) İş 6: Hepsiburada kart içi şüpheli ucuz ilan doğrulanır. (12) İş 18, 19, 37: rapor ve küçük düzeltmeler.
// Sürüm 22.73 · Ana 82 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN SIRASI DEĞİŞİR. (1) Takım satırı: başka eserle paket, hediyeli ya da uyarlama takım "Takım en ucuz" sayılmaz, ayrı satırda fiyatıyla görünür; "6 Kitap Yayınevi" takım değil. (2) Kısaltılmış, çocuk, gençlik, özet baskı "en ucuz" sayılmaz (Fatih A); "daha ucuz ama kısaltılmış ya da çocuk/gençlik baskısı olabilir" satırında görünür. (3) Hepsiburada "Güvenlik" sayfası SİTE HATA VERDİ sayılır, bir kez yeniden denenir. (4) Boş ve yüklenmemiş görünen sonraki sayfa bir kez daha beklenir; yine boşsa "sayfa yüklenmedi" (son sayfa sayılmaz). (5) "geç yanıt geldi" ölçümü (sonuç değişmez). (6) Daha ucuz ilan doğrulaması en çok 10 ilan (eskiden 3), açılmayanın nedeni yazılır. (7) Yanıtsız sekme geç yanıt gelince kapanır; "YANIT VERMEDİ (N sn beklendi)".
// Sürüm 22.72 · Ana 81 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ yalnız yanıt vermeyen sayfada değişir. Arama sayfası betiğe hiç yanıt vermezse motor artık 90 sn beklemez: yoklama en az 20 sn (ya da beklemenin kalan süresi + 5 sn) içinde dönmezse o sayfa bırakılır (sayfanın önceki "sonuç yok" okuması karar sayılmaz; sayfa gezisinde yanıtsız sayfa "son sayfa" sayılmaz, kapsam BİLİNMİYOR), öteki aramanın sonucu korunur, rapor "NUMARASIZ ARAMA SAYFASI YANIT VERMEDİ · BİLİNMİYOR" yazar. Neden: iPad 22.71 Dost «İnce Memed 1» numarasız sayfası yanıt vermedi, site 90 sn'de kesildi, 0 ürün. Kanıt: araclar/dost-yanitsiz-sinama.js (gerçek Dost kayıtları, Mac 8.12): eski motor 90 sn KESİLDİ, yeni 41 sn; yanıt veren ve 4 sn geciken sayfada eski/yeni sonuç aynı; araclar/yanitsiz-sahte-sinama.js A/B/C (denetçi): eski 90 sn kesiliyor, yeni BİLİNMİYOR; 15 sn geciken sayfa eskisiyle aynı. 20 sn'den sonra yanıt veren sayfa artık bırakılır (bilinen fark). Denetçi (Opus yüksek) 2 YÜKSEK + 2 ORTA bulgusu düzeltildi.
// Sürüm 22.71 · Ana 81 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞİR (az sayıda ilan). (1) Motor işi 3: aranan adda ve başlıkta "nutuk" varsa "söylev" fazla söz sayılmaz ("Söylev (Nutuk)" yazarlı aramada artık "başka kitap olabilir"e düşmez). (2) Motor işi 8: Amazon'da /clk/ ya da /sspa/ reklam yollu kart, aynı başlık ve aynı fiyatla reklamsız bir kartın kopyasıysa atılır; rapor "N tanesi reklam kopyası" yazar.
// Sürüm 22.70 · Ana 80 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN SIRASI DEĞİŞİR (yalnız takım araması). (1) Motor işi 15: yazarlı takım aramasında ("İnce Memed 1234 | Yaşar Kemal", sözle "İnce Memed takım" dahil) takım ilanının takımı anlatan sözleri (ilanın kendi dizisi 1..N, "1234", Set/Seti/Takım/Tam Takım, "N Kitap/Cilt") derecede fazla söz sayılmaz; eskiden bütün gerçek takımlar [C] +2 alıyor, yalnız "İnce Memed 1234" yazılı ilan [A] kalıp daha pahalıyken en üste çıkıyordu (gerçek başlıklarla: 1.599,32 TL üstte, 1.174 TL aşağıda). Aranan takımdan kısa dizi ("Seti 1-2") eksik takımdır, numaraları fazla söz kalır. Yazar oylaması eski katı ölçüyle kalır. (2) "İnce Memed 1-2-3-4 (4 Kitap Set)" ve "İnce Memed Seti 1-2-3-4", "İnce Memed Tam Takım" takım dizisi/takım sözü olarak tanınır (eskiden "takım sözü adın yanında değil" ile başka kitap; "Seti 1-2" eksik takım kuralından kaçıyordu). (3) Motor işi 9: dizi N ama ilan daha çok kitap diyorsa ("1-2-3-4-Yılanı Öldürseler 8 Kitap", Akakçe 450 TL) başka kitap olabilir (karışık olabilir); "+1 Kitap Hediye" takım sayısı sayılmaz. (4) Rapor: zayıf önek satırında boş "derece:" yerine "derece verilmedi (yazar girilmedi)". Bağımsız denetçi (Opus yüksek): 2 YÜKSEK + 2 ORTA düzeltildi.
// Sürüm 22.69 · Ana 80 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN SIRASI DEĞİŞİR (yalnız takım araması ve Dost numaralı arama). (1) Takım aramasında ("İnce Memed 1234") tam takım ilanının "1-2-3-4" / "Set 4" sayıları kısmi cilt sayılmaz; ilan 1 puan cezasız kalır (iPad 22.68: Hepsiburada 42.000 TL ve Trendyol 1.599,32 TL, 1.690 TL / 1.174 TL'lik takımların üstündeydi). Başlıkta açık kısmi cilt sözü ("2. Cilt", "Kısım 2") varsa işaret kalır. Raporda "ek ceza puanı N" yerine puanın parçaları yazılır. (2) Dost Kitabevi: sitenin kendi araması "İnce Memed 2" için "ürün bulunamadı" diyor, "İnce Memed" aramasında 2. cilt var; numaralı arama ilgili ilan vermezse numarasız ad bir kez daha aranır, yalnız aranan cilt numaralı ilanlar asıl sonuç sayılır; numarasız sayfa yüklenmez ya da engel/hata verirse SONUÇ YOK değil BİLİNMİYOR.
// Sürüm 22.68 · Ana 79 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞİR. (7) Başlıkta aranan ad ile yazar "ve/ile/&" ile bağlıysa ("Tutunamayanlar ve Oğuz Atay": Murat Belge'nin inceleme kitabı) başlıktaki yazar adı kanıt sayılmaz; ilan "başka kitap olabilir"e taşınır, en ucuz sayılmaz. (6) Çok ciltli kitap (Fatih kararı 6.12 02:06): her ilanın cilt numarası okunur; "1-2-3-4", "1234" takım sayılır; cilt numarası derece için fazla söz sayılmaz; numaralı aramada ("İnce Memed 2") yalnız o cilt: öteki ciltler "başka kitap olabilir", numarasız ilan sitede 2+ cilt varsa taşınır, yoksa [cilt yazmıyor] işaretiyle numaralının altında kalır (Fatih'e soruldu); takım aramasında ("İnce Memed 1234" / "… takım") yalnız tam takım asıl sonuç (eksik ve başka eserlerle karışık setler "başka kitap olabilir"; sözle "takım" araması takım ilanı yoksa normal arama); FİYAT ŞÜPHELİ aynı cilt içinde karşılaştırılır; raporda CİLT GRUPLARI satırı. (8) En ucuzdan ucuz [FİYAT ŞÜPHELİ] ilanların en çok 3'ünün ürün sayfası açılır; stok var ve fiyat aynıysa şüphe kalkar. (2) Amazon adres doğrulamasında stok aynı sayfadan okunur (sayfa bir kez açılır). (3) Adres süzgecinde â/î/û ve ayrışık harfler. (5) Liste raporunda ilan bağlantısı.
// Sürüm 22.67 · Ana 77 · iPad'de GÖRÜLMEDİ · Android'de denenmedi · İLAN LİSTESİ DEĞİŞEBİLİR (yalnız Amazon). Karar 3 = B: Amazon'da adresinde aranan adın bir sözcüğü tek harf yanlış olduğu için "kanıtsız" elenen kartın ürün sayfası açılır (arama başına en çok 2, en ucuz önce, aynı ürün numarası bir kez); sayfadaki ürün başlığı aranan sözcüklerin hepsini taşıyorsa ve yazar girildiyse "Eser Sahibi" satırı girilen yazarı taşıyorsa ilan kanıtlı sayılır ve listeye SAYFADAKİ adla girer (örnek: ASIN 6257310024, 98,00 TL, adres "Hayvan-Çifliği"). Tek harf farkı tek başına kabul edilmez (Gündeste/Güldeste: sayfa başka ad yazarsa "başka ürün"). Engelde ısrar yok; site süresine 35 sn'den az kalınca açılmaz. Raporda yeni satır: aday · açılan · doğrulandı · başka ürün · doğrulanamadı · açılmadı (nedeni). Doğrulanamayan ya da açılmayan aday varken KAPSAM "TAM" yazmaz (Kural 27). Ayrıca: araclar/duzenek.js sözdizimi onarıldı.
// Sürüm 22.66 · Ana 73 · iPad'de GÖRÜLMEDİ · İlan listesi ve fiyatlar değişmez. (1) Sahafta: rozetsiz satırda (Yeni) kondisyon yalnız etiket. (2) Kanıtsız elenen kart için raporda teşhis satırı (tam bağlantı, okunan fiyatlar, aynı başlıkta kanıtlı kart sayısı, kart yazısı).
// Sürüm 22.65 · Ana 72 · iPad'de GÖRÜLMEDİ · İLAN LİSTESİ DEĞİŞİR (yalnız Pandora: sonraki sayfalar okunur). (1) Pandora: site toplam sonuç sayısını yazıyorsa ve görülen kart (fiyatlı + fiyatsız) o sayıya varmadıysa, yalnız fiyatsız kartı olan sayfa "ilgisiz sayfa" sayılmaz; gezme sürer (iPad 22.64 Kürk 4–5. sayfalarda durup 100/104'te kalmıştı; gerçek sitede 6. sayfada ilan var). Denetçi önerisiyle: sayfa en az yarı dolu olmalı, daha önce görülen fiyatsız kart yeniden sayılmaz. Mac gerçek Pandora (iPad kimliği): 104/104 TAM. (2) Sapma denetimi: yazarlı Kürk normali eklendi, Hayvan normali iPad 22.64 ile yenilendi; yazarlı arama yazarsız normalle karşılaştırılırsa "yarısından az" denetlenmez (iPad 22.64 Akakçe yanlış alarmı). (3) Normal anahtarı Unicode NFC ile.
// Sürüm 22.64 · Ana 71 · iPad'de GÖRÜLMEDİ · İLAN LİSTESİ DEĞİŞİR (n11 tekrar, Kitapyurdu sayfaları). (1) Aynı ilanın tekrarı: bağlantısı ve fiyatı aynı iki ilandan biri çıkar, sayısı rapora yazılır (n11 Hayvan Çiftliği 104,00 TL ×2). (2) Sapma denetimi: yazarlı aramada yalnız yazarsız normal kayıtlıysa o kullanılır ve rapor bunu söyler. (3) Hepsiburada/Trendyol: ucuz uç okumasının süresi sayfa gezme bütçesine eklenir (en çok 20 sn). (4) Ürün sayfası ENGEL sayfasıysa (Pandora Cloudflare 1015) rapor 'ENGEL' yazar, 6 sn sonra bir kez yeniden açılır. (5) Kitapyurdu: sayfa numaraları kalktı; &page=N sayfa ekiyle sonraki sayfalar okunur.
// Sürüm 22.63 · Ana 69 · iPad'de GÖRÜLMEDİ · İLAN LİSTESİ DEĞİŞİR (Hepsiburada ve Letgo): TAM OKUMA (Fatih: 'çözmen şart'). (1) Hepsiburada: ucuzdan sıralı sayfa artık yalnız teşhis değil, Trendyol gibi ana listeye eklenir; adres Kitap kategorisi adresi (/kitaplar-c-2147483645?q=…&siralama=artanfiyat). Neden: arama adresindeki 'ucuzdan sırala' iki ayrı artan blok veriyor, en ucuz ilanlar ikinci blokta kalıyordu (Kürk: 49→841 TL, sonra 58,75 Yade / 65,25 Akçağ; Hayvan Çiftliği: en ucuz 55,25 4. sayfada); kategori adresi tek artan liste veriyor (toplam aynı). (2) Letgo: 'Daha Fazla Yükle' düğmesine düğme kaybolana kadar basılır (eskiden yalnız ilk 24 ilan); bu sitede kart sınırı 120 → 360. D&R ve SahafPazar: kod değişmedi; ölçümde ilgili ilanların hepsi ilk sayfalarda, kalan sayfalar ilgisiz (D&R 80/287 ve SahafPazar 24/155 bu kitapta eksik değil). Kanıt: Mac yerleşik tarayıcı 4.12.2026, gerçek çizilen sayfalarda motorun kendi okuyucusu (belgeler/ana69-olcum.md). Android'de denenmedi.
// Sürüm 22.62 · Ana 68 · iPad'de GÖRÜLMEDİ · İLAN LİSTESİ DEĞİŞİR (az sayıda ilan): 22.61'in eksiği. 'Teslimat bilgisi: Yarın kargoda' etiketi, fiyattan önceki 120 harflik pencerenin ORTASINDAN başlıyorsa (fiyattan önce ≈120–150 harf metin olan kartlar) silinemiyor, 'kargoda' kalıp fiyatı atlatıyordu; iPad 22.61 turunda Hepsiburada'da Akçağ Kürk Mantolu Madonna 65,25 TL böyle 'fiyatı şüpheli' kaldı. Artık önce 200 harf alınır, etiket AYNI UZUNLUKTA BOŞLUKLA silinir, sonra son 120 harf kesilir (bütün siteler). Bağımsız denetçi (Opus yüksek) ilk taslakta (etiket yerine tek boşluk) bir yan etki buldu: silinen etiket pencereyi geriye uzatıp 120 harfin dışındaki 'taksit/sesli/dijital' sözlerini içeri sokuyor, doğru fiyat 'şüpheli' ya da 'e-kitap' oluyordu (sahte kartlarda; kayıtlı gerçek sayfalarda görülmedi); önerisi uygulandı, sahte (g) sınaması eklendi. Kanıt (Mac yerleşik tarayıcı, gerçek canlı kart, motorun kendi okuyucusu): 22.60 ve 22.61 ŞÜPHELİ, 22.62 65,25 TL okur. Sınamalar aşağıdaki Ana 68 notunda.
// Sürüm 22.61 · Ana 68 · iPad'de GÖRÜLMEDİ · İLAN LİSTESİ DEĞİŞİR (fiyatı şüpheli sayılan ilanlar görünür olur): Hepsiburada her kartın başına ekranda görünmeyen (ekran okuyucu) 'Teslimat bilgisi: Yarın kargoda' yazısı koyuyor; başlığı kısa kartta bu yazı fiyatın önündeki 120 harfe düşüyor, 'teslimat' sözü fiyatı kargo sayıp atlatıyor, ilan 'fiyatı şüpheli' oluyordu (22.54'ten beri iPad'de 8 ilan). Artık 'Teslimat bilgisi: Bugün/Yarın/<gün ay> kargoda' etiketi silinir; etiketten sonra başka bir şey (ör. '29,90 TL') gelirse silinmez, 'kargo'/'teslimat' kuralı sürer (bütün siteler; bağımsız denetçi önerisiyle daraltıldı, '23 Kas kargoda' biçimi de kapsandı). Kanıt (Mac yerleşik tarayıcı, gerçek çizilen sayfa, motorun kendi okuyucusu): Kürk Mantolu Madonna ucuzdan sıralı şüpheli 5→0 (Sıfır6 71,95 · İstek 90,63 · Milenyum 90,75 · Mavi Nefes 91,25 · Fark 96,45), sırasız 3→0, Hayvan Çiftliği ucuzdan sıralı 15→0 (en ucuz 72,85 ve 73 TL dahil; fiyatlar kart ekranındakiyle aynı); öteki ilanlar değişmedi. Sınama: yeni teslimat-etiketi-sinama (5 gerçek kart + 4 sahte; 22.60'ta 4 KALDI, ilk geniş 22.61 taslağında 2 KALDI), tum-kayitlar 22.60↔22.61 11 kayıt ilan listesi AYNI (yalnız süre gürültüsü), kampanya-fiyat, uyum 77, urun-adresi 17, taksit-x 28, baska-kitap, onek (22.60 ile aynı), fiyat-denetle, stok-tamamla, sayfa-kurali 26, derece-nedeni 5, rapor-satir, sayfa-fiyat 21, satis-disi geçti.
// Sürüm 22.60 · Ana 67 · iPad'de GÖRÜLMEDİ · İLAN LİSTESİ DEĞİŞİR (yalnız Trendyol): Fatih'in kararı C. Trendyol'da ana okumadan sonra ucuzdan sıralı sayfa (&sst=PRICE_BY_ASC) okunur, yeni ilanlar ana listeye eklenir; ilgili ilan 5'ten azsa 2. sayfa. Rapor 'ucuz uç' satırı: hangi fiyata kadar okundu, kaç yeni/ilgili ilan; fiyatlar artan değilse 'SIRALAMA DOĞRULANAMADI'; süre sınırına 30 sn'den az kaldıysa okunmaz ve bu yazılır. Hepsiburada: ucuzdan sıralı sayfa (&siralama=artanfiyat) YALNIZ TEŞHİS (ana listeye eklenmez; ilk 12 kart ana listede mi). Trendyol ve Hepsiburada'da Sırala tıklaması ve 22.57 sıralama teşhisi KAPATILDI (rapor kısaldı, +5–25 sn arka plan işi kalktı). BİLİNMİYOR: tam okuma (bütün sayfalar) bu değildir; Android'de denenmedi.
// Sürüm 22.59 · Ana 66 · iPad'de GÖRÜLMEDİ · YALNIZ TEŞHİS (ilan listesi, stok, renk, sayaç, site süresi DEĞİŞMEZ): iPad 22.58 turunun açıkları. (1) Sırala'ya basmadan önce/sonra görünür kısa metinler karşılaştırılır; YENİ görünen öğeler rapora yazılır ve seçim önce onlarda aranır (Hepsiburada 'Artan Fiyat' menü kabının dışındaydı; Trendyol'da 'açılan seçenekler' filtre şeridini yazmıştı). Öncesi/sonrası AYNI görünürlük denetimi (gizli ya da saydam menü dahil), öğe sınırı 30000; ters yön ve rozet yazıları ('En yüksek fiyat', 'Fiyat garantisi', 'Fiyatı artanlar') seçilmez. (2) Sıralı sayfanın ilk 12 kartı rapora yazılır: kısa ad, fiyatlar, bağlantı yolu, ana listede mi / derecesi / neden elendi; aynı adres farklı fiyat ayrı işaretlenir. Ana liste yalnız OKUNUR. Bağımsız denetçi (Opus yüksek) bulguları düzeltildi. BİLİNMİYOR: gerçek Trendyol/Hepsiburada menüsü bulutta sınanamadı; Android'de denenmedi. 22.60: Dost 64 sn ve Hepsiburada sıralama ölçütü, iPad kanıtı gelince.
// Sürüm 22.58 · Ana 65 · iPad'de GÖRÜLMEDİ · YALNIZ TEŞHİS (ilan listesi, stok, renk, sayaç ve site süresi DEĞİŞMEZ): 21.9'dan beri motorda olan "siralaTikla" özelliği Hepsiburada ve Trendyol'da açıldı (Sırala düğmesine bas → açılan seçenekleri yaz → "en düşük fiyat"ı seç → yeni adres ve ilk fiyatların artan olup olmadığı). Tıklama artık sitenin asıl işi, stok kontrolü ve süre ölçümü BİTTİKTEN SONRA, kendi 25 sn sınırıyla (kurallar.json ayarlar.siralaTiklaSure, varsayılan 25) çalışır; sonuç kaydına dokunmaz (geçici kayıt). Site süre sınırında kesilmişse tıklama yapılmaz. 'SIRALA TIKLA' satırları ÇALIŞANLAR bölümünde de yazılır (eskiden yalnız SORUNLU'da yazılıyordu). Risk: site başına +5–25 sn (toplam süreye girer, site süresine girmez). BİLİNMİYOR: tıklama oturumda sıralama tercihi bırakıp sonraki aramayı etkiler mi (iPad'de ikinci aramada ilan listesi karşılaştırılacak). | Sürüm 22.57 · Ana 64 · iPad'de GÖRÜLMEDİ · YALNIZ TEŞHİS (davranış değişmez): Hepsiburada ve Trendyol arama sayfasında sitenin kendi sıralama seçenekleri/bağlantıları rapora yazılır (tahmini adres yok); en ucuz 5 ilanda aynı fiyat 2+ kez varsa her birinin bağlantı yolu yazılır (Amazon 52,00 ×3, n11 Sahaflar 960,30 ×3). | Sürüm 22.56 · Ana 64 · iPad'de GÖRÜLMEDİ · YALNIZ ÖLÇÜM (davranış değişmez): arama sayfası yüklemesi 6 sn'den uzun sürerse, yükleme sürerken sayfa ≈1 sn arayla yoklanır; rapora 'yükleme ölçümü' satırı yazılır (sayfa yanıt veriyor mu, kaç kart var, readyState). Amaç: Kitapyurdu 20 sn yükleme beklemesi (kartlar 2,5 sn'de hazırdı) ve Dost'un kaç saniyede okunabildiğini görmek. Hızlı sayfada hiçbir şey çalışmaz. 22.55 notu: · Ana 64 · iPad'de GÖRÜLMEDİ · Tek değişiklik: başlıkta '176 Sayfa' (1–4 haneli sayı + sayfa) fazla söz sayılmaz (iPad 22.54: Hepsiburada 45,39 TL 'The Roman … 176 Sayfa' yalnız bu yüzden [C] almıştı). 'The', 'iplik dikişli', '14 punto' DEĞİŞMEDİ. Hepsiburada'da kayıtlı sayfa yok: etkisi iPad turunda görülür. 22.54 notu: · Ana 64 · iPad'de GÖRÜLMEDİ · (1) Hepsiburada ürün sayfasından yazar: yalnız script#reduxStore içindeki 'Yazar' özelliğinden; sayfada TAM 1 özellik varsa karar verilir (0: okunamadı + ipucu; 2+: [B] kalır). İlk sayfada okunamazsa kalan sayfalar açılmaz; hiçbir sayfa okunamazsa eski tanı çalışır. KALAN RİSK: ürünün kendi özelliği yokken öneri ürününün tek özelliği [A] verebilir (gerçek sayfa kaydı yok; iPad'de her Hepsiburada [A] tek tek denetlenecek). (2) Rapor: en ucuz ilanın bağlantı yolu; süre dökümünde arama sayfası yükleme/sonuç beklemesi ve ilk kartın görülme anı; en ucuz 5'te [C] nedeni; ürün sayfası yazarı tam ad değilse 'fazla/eksik sözcük' notu (derece değişmez). Davranış değişikliği yalnız (1). Sürüm 22.53 · Ana 63 · iPad'de GÖRÜLMEDİ · (1) Kitapseç ('Yazar : X ISBN') ve n11 ('Yazar X Sayfa Sayısı') ürün sayfasından yazar: düz metin kalıbı (urunYazarDuz); eşleşirse [A], yüksek güvenle başka yazarsa [başka yazar] + 3 puan (elenmez). (2) Bağlantısı arama sayfasına giden kart ilan sayılmaz, 'ilgisiz kalem' olarak sayılır (n11 87,27 TL '/arama?q=…' kartı). (3) 'en ucuz 5' satırında başka yazar işareti; sorunlu satırda da ürün sayfası yazar özeti. (4) Hepsiburada tanısı: yazar adının sayfa kodundaki yeri, daha uzun bekleme, kaydırma. (5) 30 sn üstü sitelerde 'süre dökümü' satırı.
// Sürüm 22.52 · Ana 63 · iPad'de GÖRÜLMEDİ · (1) Trendyol: ürün sayfasındaki 'Yazar:' satırından yazar (urunYazarKalip): eşleşirse [A], yüksek güvenle başka yazarsa [başka yazar] + 3 puan (elenmez), Anonim/Kolektif [B]. (2) Ürün sayfaları ikişer ikişer aynı anda açılır (Kitapyurdu dahil). (3) Tanı: n11, Hepsiburada, Kitapseç (derece değişmez). (4) Kitapyurdu'da sayfadaki yazar başkasıysa da [başka yazar] işareti.
// Sürüm 22.51 · Ana 63 · iPad'de GÖRÜLMEDİ · (1) Trendyol ürün sayfası TANISI (urunYazarTani): en ucuz 4 [B] ilanın sayfasından h1, JSON-LD yazar/marka, yazar sınıfları ve 'Yazar' sözü rapora; derece değişmez. (2) 22.50: Kitapyurdu ürün sayfasından yazar (iPad'de 4/4 [KANITLI]).
// Sürüm 22.46 · Ana 63 · iPad'de GÖRÜLMEDİ · GÖRÜNMEYEN KART DÜZELTMESİ: iPad 22.45 ilk raporunda Letgo (kap 24) ve Sahafta (kap 4) kartları sayfada VARDI, yapı dökümünde fiyatları görünüyordu, ama sayfanın görünen metni (innerText) kartları içermiyordu → fiyat 0 → 0 ilan okundu (Ana 62'deki "SAYFADA KAP BULUNAMADI" da bundan: kap hiç sayılmıyordu). Kart kuralı olan sitede kap varsa ve görünen metinde hiç fiyat yoksa fiyat sayfa kodundan (textContent) sayılır; görünen metinde fiyat varsa davranış aynı. Rapor tanısına "fiyat sayfa kodundan okundu" eklenir. Başka kural DEĞİŞMEDİ.
// Sürüm 22.45 · Ana 63 · iPad'de GÖRÜLMEDİ (bulutta sahte sayfalarla sınandı) · (1) Liste modunda "Nadir ve Kitantik hariç başlat" (ilk sırada) ve "Tüm sitelerle başlat". (2) Oturum bozulması teşhisi (Ana 62: Scriptable'da üst üste aramalarda Letgo, Sahafta, Dost 0 okuyordu; kapat-aç düzeltti; neden BİLİNMİYOR): rapora okuma anı tanısı (kap sayısı, fiyat sayısı, metin uzunluğu, sayfa durumu; kap artık fiyatsız sayfada da sayılır), site açılıp okunamadıysa "OTURUM UYARISI" (Scriptable'ı kapat-aç, yeniden ara), "OTURUM" satırı (açılan sekme sayısı), liste raporunda uyarılı kitap numaraları. (2b) Liste modunda İLERLEME KAYDI: her kitaptan sonra kitap-liste-ilerleme.json; betik yeniden çalışınca yarım liste varsa "Kaldığı yerden devam"; OTURUM UYARISI çıkan kitapta liste durdurulur (Scriptable'ı kapat-aç, devam; uyarılı kitap yeniden aranır; devamdaki ilk kitap yine uyarı verirse durdurulmaz). (3) Sekme kapanırken boş sayfaya geçirilir (eski sayfanın betikleri çalışmasın; etkisi iPad'de DENENMEDİ). (4) Yeni normaller (iPad 22.44 turu, Letgo hariç) gömülü kurallarda. Arama sonuçları, derece, puan, sıralama, eleme kuralları DEĞİŞMEDİ.
// Sürüm 22.44 · Ana 61 · iPad'de GÖRÜLMEDİ (Mac Chromium + sahte sınandı) · (1) BKM: sayfa eki &ai_page={n} (sitenin yapay zekâ araması), 2. sayfa yeni ilan vermezse yedek &ps={n}; sayfalama kutusundaki son sayfa numarası okunur ve numaralar görünene kadar beklenir; okunan sayfa azsa TAM yazılmaz. (2) Dost ve Pandora: yazar girilse de yalnız kitap adı aranır (yazarAramaYok). (3) Dar arama "yok" deyip geniş arama sayfası yüklenmediyse SONUÇ YOK değil BİLİNMİYOR. (4) İki aramada ilgili sayısı eşitse daha çok ilan okunan sayfa tutulur (Letgo). (5) Raporda "Açılış" satırı (site başına ilk bayt / yüklenme). (6) Rapor sonunda SAPMA DENETİMİ: üç sabit kitapta kurallar.json "normaller"inden sapan siteler.
// Sürüm 22.43 · Ana 57 · SINANMADI (iPad'de görülmedi) · PAZARAMA KAPATILDI (Fatih kararı 26.11.2026, Ana 56): kurallar.json'da Pazarama "acik": false; silinmedi, geri açmak için acik: true yazılır. Motor (siteleriSina) ve iPad kabuğu artık "acik": false siteyi varsayılan listede aramaz (daha önce bayrak yalnız etiket yazıyordu, uygulanmıyordu); siteye istek gitmez. Raporda "KAPALI KAYNAK (aranmadı, istek 0)" satırı yazılır. secenek.siteler açıkça verilirse kapalı site yine sınanabilir (sınama düzenekleri için). Kabuktaki "N site denenecek" sayısı açık siteleri sayar. Başka okuyucu/kural DEĞİŞMEDİ; Amazon A3 yapılmadı (Fatih: şimdilik hayır). Bulutta taklit sayfalarla ve kayıtlı sayfalarla sınandı; iPad'de ve Android'de denenmedi.
// Sürüm 22.42 · Ana 54 · SINANMADI (tam sınama Adım 2b'de; iPad'de görülmedi) · iPad 22.41 Hayvan Çiftliği/Kefaret raporlarının açıkları. (1) Pazarama ürün sayfası: dar ekranda sabit çubuk 'ile 57,19 TL Şimdi Plus'lı Ol 60,20 TL Sepete Ekle'; 'Plus'lı Ol' daveti üyelik satırı sanılıyordu (60,20 'öneri bölümünde') → davet bağlamdan silinir; 'X TL ile Y TL'de Y (Plus) doğrulama sayılmaz. (2) Pazarama arama kartı: 'Ücretsiz Teslimat' etiketi fiyatı kargo saydırıp 2 ilanı şüpheli yapıyordu (ilgili 9) → etiket silinir; ÇALIŞTI satırına 'fiyatı şüpheli N' yazılır. (3) Pandora: fiyatlı ilanı 0, fiyatsız kartı olan sayfa 'boş: son sayfa' sanılıyordu (dar ekranda 20'lik sayfa; 80/107'de durdu) → böyle sayfa ilgisiz sayfa gibi işlenir, fiyatsız kartlar sayılır. (4) 'Yayınevi / Ad' (tek sözcük + /) başka başlık sayılmaz: sitede yayınevi ekiyle geçiyorsa güçlü, pazar yerinde zayıf önek (Hepsiburada Fom, Koridor). (5) 'kanıtsız elenen' nedeni ve örneği ÇALIŞTI satırında; kapsamdaki yanlış 'ürün bağlantısı olmayan' yazısı düzeltildi. (6) Halk kapsamında 'BİLİNMİYOR' tek kez. (7) Bütün sitelerde SATIŞ DIŞI SAYIMI (yalnız sayı): fiyatlı ama kartta stokta yok N · adı uyan fiyatsız kart M; göster/gizle kararı arayüz aşamasında. Bulutta sahte/kayıtlı sayfalarla ve Mac canlı sayfada (Pazarama, Pandora) denendi.
// Sürüm 22.41 · Ana 52 · iPad 22.40 Kefaret turunun açıkları. (1) Pandora: kart özetine rozet SVG'sinin stil yazısı ('.cls-1 { font-family … }') doluyordu, yazar adı özete giremiyor, McEwan 304 TL [B] çıkıyordu; kart metninde <style>/<script>/<noscript> artık sayılmaz (Halk'ta boş 'en ucuzun kartı' satırı da bundan). (2) Pandora kapsamı: site 35 yazıyor, 35 kartın 18'i fiyatsız; fiyatsız kartlar sayılıp karşılaştırmaya katılır (ilan sayılmaz). (3) n11 Sahaflar: site 'Aradığını bulamadık' derken öneri kartı yüzünden 'EKSİK OLABİLİR' yazıyordu; artık okunan sayılmaz. (4) Dost: 'Öngürü Serisi 5. Kitap' gibi sıra sayısı takım sayılmaz. (5) Pazarama: telefon/dar ekranda satın alma kutusu sayfanın en altında ekrana sabit çubukta duruyor; fiyat orada doğrulanır ('öneri bölümünde' yerine 'aynı'). (6) Amazon 'Öne çıkan teklif yok': ürün sayfasında stok yazısı yok; sitenin kendi teklif listesi okunur, Sepete Ekle düğmeli teklif varsa stokta, en düşük teklif kart fiyatıyla aynıysa fiyat doğrulanmış. (7) Sahafta: arama servisi hata vermeyi sürdürürse ve yazar girildiyse sitenin yazar sayfası (/yazar/<ad>) okunur, eser sayfalarından ilanlar alınır; kapsam her zaman EKSİK OLABİLİR (yalnız bu yazım). Mac tarayıcısında canlı sayfalarla ve bulutta sahte/kayıtlı sayfalarla sınandı; iPad'de ve Android'de denenmedi.
// Sürüm 22.40 · Ana 51 · Kefaret raporundaki dört küçük sorun (iPad 22.38). (1) Hepsiburada: indirim rozeti fiyata yapışık ('%2426,30 TL') yazıldığında 426,30 TL 26,30 okunuyordu; artık önündeki eski fiyatla hesap tutan bölme seçilir (426,30 ve 562,90 doğru). 'Cilt Durumu / Kapak Türü' başlık etiketi kısmi cilt sayılmaz: 308,55 TL McEwan ilanı [C]'den [A]'ya çıktı, Hepsiburada'nın en ucuzu 521,90 → 308,55 (Akakçe ile aynı). (2) Halk: 'hiçbir kayıt bulunamadı' yazan sayfa artık SONUÇ YOK (önce GÖRÜNMÜYOR). (3) Pandora: adı aranan adın aynısı olan kartlar kısa ürün adresi yüzünden 'kanıtsız' diye atılıyordu (aralarında McEwan'ın 304,00 TL ilanı); adres parçası aranan adın tıpatıp aynısıysa kanıt sayılır; yazar+yayınevi bitişik kartta yazar ayrılır (Leigh Rivers vb. 'başka kitap olabilir'e gider). (4) Rapor: sitenin en ucuzundan daha ucuz ama derecesi düşük ilanlar tam başlık + derece + nedenle yazılır; önek satırındaki sabit '[C] kalır' yerine gerçek dereceler. Pazarama 312,17 TL bugün ürün sayfasında doğrulanıyor (kod değişmedi). Gerçek sayfa kayıtlarıyla bulutta sınandı; iPad'de ve Android'de denenmedi.
// Sürüm 22.39 · Ana 50 · SİTE HATA VERDİ (Öğrenilen Kural 13). Sahafta'nın arama servisi hata verince sayfa '0 sonuç' + 'Arama servisi geçici olarak kullanılamıyor · Birkaç saniye sonra tekrar deneyin.' yazıyor; motor bunu SONUÇ YOK sanıyordu (iPad 22.38 Kefaret, 21.11 13:56). Artık sayfada sitenin hata metni varsa (geçici olarak kullanılamıyor / servis kullanılamıyor / birkaç saniye-dakika, biraz, daha sonra tekrar deneyin) 'sonuç yok' kararı verilmez; aynı adres 3 sn sonra yeni sekmede BİR KEZ yeniden denenir; hata sürerse o sitede başka arama ve ana sayfa yolu denenmez, sonuç 'SİTE HATA VERDİ' (kitabın sitede olup olmadığı BİLİNMİYOR). Raporda sitenin yazısı ve iki denemenin sonucu yazılır; Özet satırına yalnız varsa 'N site hata verdi' eklenir. Bu kitabın ilanı okunan sayfada (altbilgideki 'daha sonra tekrar deneyin' gibi) hata sayılmaz. Bütün siteler için geçerli; kayıtlı 23 gerçek sayfada bu sözler hiç geçmiyor. Android'de denenmedi. EK (2. iş): Kitapyurdu süzgecindeki '0 ve 100 TL arası' yazısı fiyatsız 'Kefaret (Ian McEwan)' kartına 100 TL diye yapışıyordu → fiyat aralığı yazısı fiyat sayılmaz; 'satış yok' ve 'satış dışı' stok yok sayılır (ürün sayfası eskiden öneri bölümündeki düğmeden 'var' okuyordu).
// Sürüm 22.38 · Ana 48 · [FİYAT ŞÜPHELİ] düzeltmesi (Fatih: seçenek A). Kitapyurdu 24,90 TL gerçek ilan (Kapra, stok 10+; iPad 21.11 12:51) siteler arası denetimde şüpheli sayılıp 'en ucuz' gösterilmiyordu. Stok için açılan ürün sayfasında kart fiyatı artık ARANIR (fiyat sayfadan alınmaz): öneri bölümünden ('benzer ürünler' vb.) önce, stok işaretinin yanında ve taksit/üyelik (Plus, Platin)/kargo/eşik satırı dışında görülürse 'aynı'. Stoğu 'var' ve sayfada 'aynı' olan ilan şüpheli sayılmaz ('[düşük fiyat ürün sayfasında doğrulandı]'). Doğrulanamazsa eski davranış (şüpheli, aşağıda) sürer ve kısa satırda 'DAHA UCUZ AMA FİYATI DOĞRULANAMADI N: ... (neden)' yazılır. Stok satırında her açılan sayfa için 'sayfada kart fiyatı: aynı/görülmedi/...' yazılır (Kural 11: iPad turunda ilk denetlenecek). Ek istek yok. Sınama: sayfa-fiyat 15 senaryo (gerçek D&R ve Halk ürün sayfası dahil), fiyat-denetle 10, tum-kayitlar 22.37↔22.38 AYNI, eski setler geçti.
// Sürüm 22.37 · Ana 47 · (1) Halk Kitabevi kart kuralı: indirimsiz liste fiyatı yerine satış fiyatı okunur (bulut ham sayfa: 65,00 → 48,75 TL; 95 → 90,25; 160 → 139,20; 170 → 109,56); ayrı yazar kutusu okunur. Kartın ayrı yazar alanı girilen yazarı taşıyorsa yazar kanıtıdır (bütün siteler). (2) Önek: marka + yazar adı ('Yapı Kredi Yayınları Sabahattin Ali Kürk …') ve dizi adıyla biten önek ('Bilir Kitap Klasik Seri: …') yayınevi sayılır; '&' ve '+' ayraç sayılır. (3) Pazarama 'Plus ile N TL' üyelik fiyatı fiyat sayılmaz. Android'de denenmedi.
// Sürüm 22.36 · Ana 47 · (1) 'Başka kitap olabilir' kuralı başlığın başındaki yayınevi/marka adını başka başlık sanıyordu (iPad 22.35: Trendyol'da 40–50, Hepsiburada'da 8 gerçek basım alta indi). Önek artık ad listesinden değil yapıdan tanınır: Trendyol kartının ayrı marka kutusu, '… Kitap/Yayınları/Kitabevi' ekiyle biten önek, başlıkta yayınevi olarak yinelenen ad, yazarın adı ('Sabahattin Ali'nin …'). Hepsiburada, Trendyol ve n11'de bağlaçsız 1–2 sözcüklük önek başka başlık kanıtı sayılmaz ama [C] kalır. 've/ile' bağlaçlı başka adlar (Kir ve Kefaret, Yemin Adak ve Keffaret) eskisi gibi taşınır/elenir. 'hırka' kitap dışı. (2) Amazon 'Seçenekleri gör' düğmesi ürün adı sanılmaz (Kefaret McEwan teklif kartı). (3) Raporda site başına 'en ucuz 5' satırı ve 'ÖNEK yayınevi/marka sayıldı N' sayısı. Android'de denenmedi.
// Sürüm 22.35 · Ana 45 · (1) Sahafta: her eser kartının sayfası açılır, satan her sahaf ayrı ilan (ad, kondisyon, kargo, fiyat); 'sonuç yok' kod devreye girdikten ≥3 sn sonra; sayfa hiç hazır olmazsa ikinci arama yok. (2) Başka yazar/başka ad: güçlü kanıt (ayrı yazar alanı + başlık farkı) elenir, tek kanıt 'BAŞKA KİTAP OLABİLİR' bölümüne (en ucuz sayılmaz); adresteki yazar ve ISBN yazar kanıtıdır. (3) Sayfa: Trendyol &pi, n11 &pg, Pandora &page, BKM &ps; iki ardışık ilgisiz sayfada durulur; adres denemeleri kaldırıldı; aynı anda 6 site. (4) Okuyucu: Amazon 'öne çıkan teklif yok' kartı, n11 mağaza adlı ürün adresi, Trendyol/Pazarama sayı kalıbı, Pazarama kaydırma, Halk BİLİNMİYOR. Android'de denenmedi.
// Sürüm 22.34 · Ana 43 · (1) SAHAFTA yanlış 'SONUÇ YOK': site sayfayı önce boş hâliyle ('0 sonuç · Sonuç bulunamadı') gönderip ilanları sonra kendi koduyla yüklüyor; motor ilk 4,5 sn'de boş hâli görüp duruyordu (iPad 21.11 Kefaret). Artık 'yok' yalnız sayfanın kodu devreye girince (React işareti) ve 'Aranıyor' kalkınca kabul edilir; sayfa hiç hazır olmazsa 'SAYFA HAZIR OLMADI · BİLİNMİYOR' yazılır ve ana sayfa yolu denenmez. Sitenin yazdığı sayı (.e-ara-meta) ve kart yazarı (.author) okunur. (2) SAYFA KURALLARI (iPad teşhisindeki gerçek bağlantılarla): Kitapyurdu, Hepsiburada, Akakçe, Amazon (en çok 2 ek sayfa); sayı kalıbı Letgo, Hepsiburada. (3) ÖLÇÜM (yalnız rapor): Trendyol, Pazarama, n11, Pandora, BKM için aday sayfa adresi bir kez denenir (21.8 adresDene; taban artık 1. sayfanın gerçek adresi). (4) HIZ: ağır siteler kuyruğa önce girer (onceSiteler); sonraki sayfalar ikişer açılır (gerçek bağlantı ya da kanıtlı sayfa eki, sitenin gösterdiği son sayfayı aşmadan; Amazon tek). (5) RAPOR: 'N ek sayfa okundu' yalnız yeni ilan getiren sayfaları sayar; site 0 sonuç yazarken öneri kartı okunan sayılmaz. Nadir ve Kitantik DEĞİŞMEDİ. Derece, puan, eleme kuralları aynı.
// BU DOSYA OTOMATİK BİRLEŞTİRİLDİ: kaynak/kurallar.json + kaynak/motor.js + kaynak/scriptable-kabuk.js
// Sürüm 22.33 · Ana 42 · SONUNA KADAR OKUMA ve KAPSAM SATIRI. (1) Sayfa kuralı olan sitelerde (D&R, SahafPazar, Kitapseç, Dost Kitabevi; kurallar.json 'sayfaBag') aranan kitap ilk sayfada görünse de sonraki sayfalar okunur; sonraki sayfanın adresi sayfadaki gerçek bağlantıdan alınır. Durma: son sayfa, yeni ilan yok, ilk ENGEL (ısrar yok), en çok 12 ek sayfa, sitenin başından 40 sn süre bütçesi (site 90 sn sınırına çarpıp 'yavaş' sayılmasın); sayfalar arası yavaş başlayan aralık 2 → 1,5 → 1 → 0,8 sn; okunan sayfanın sekmesi hemen kapatılır. Sahafta ('sayfaTikla') tıklamayla aynı sınırlarla. Nadir ve Kitantik DEĞİŞMEDİ. (2) Raporda her site için KAPSAM satırı: okunan ilan / sitenin yazdığı · sayfa / son sayfa · durma nedeni · TAM ya da EKSİK OLABİLİR. Sayfa kuralı olmayan sitede yalnız rapor için teşhis: sonuç yazıları, sayfalama adayları ve sitenin kendi 2. sayfa bağlantısı varsa bir kez açılıp kaç yeni ilan verdiği (sonuçlara karışmaz; site başına en çok 1 ek istek). (3) D&R kart kuralı: öneri şeridi (ütü, tava vb.) okunmaz; ilk kartın fiyatı süzgeçteki '0 TL - 200 TL' yazısından alınmaz (kayıt: okunan 32→17 = sitenin yazdığı 17; ilgili ilanlar 22.32 ile aynı). (4) Dost Kitabevi eklendi (kart kuralı; kayıtlı sayfada 16/16, 'Stokta yok' 4 ilan gizlenir). Derece, puan, sıralama, eleme kuralları aynı.
// Sürüm 22.32 · Ana 39 · (1) D&R «Kefaret»: en ucuz ilan (N. İpek Gökdel, DEX, 75,14 TL) 'fiyatı şüpheli' diye gizleniyordu: fiyattan önceki metnin 'x' ile bitmesi taksit ('3 x 533 TL') sayılıyordu, yayınevi 'DEX' de x ile bitiyor. Artık 'x' yalnız rakamdan sonra ('3 x', '3x') taksit sayılır; 'DEX', 'Karl Marx', 'Malcolm X', 'Redux' fiyatı atlatmaz (bütün siteler). Kayıtlı D&R sayfasında Gökdel ilanı ilgililere girdi (10→11); yazarsız aramada en ucuz o. (2) Kitapyurdu ve BKM: 'en ucuz' ilanın stoğu doğrulanmıyor, stok sırasında daha ucuz ilan 'var' çıkıyordu. Neden: stok sırası her sitede o anki sıraya göre yapılır; siteler bitince siteler arası fiyat denetimi ([FİYAT ŞÜPHELİ] +5) ve yazarsız [C] (+2) listeyi yeniden sıralar; stoğu doğrulanan ucuz ilan aşağı iner, sınanmamış ilan başa geçer. Artık yeniden sıralama sonrası en üstteki ilan sınanmamışsa ya da doğrulanan ilanın üstüne sınanmamış ilan çıktıysa stok sırası kaldığı yerden sürdürülür (sınanmış ilan yeniden açılmaz, en çok 3 sayfa, site başına en çok 30 sn, en çok 4 site birlikte). Akakçe'de satıcı satırları yeni en üstteki ilan için yeniden okunur; Letgo'da yeni en üstteki ilan 'ilan yayında' sayılır. Raporda 'sıralama sonrası' ve süreye '(+N sn sıralama sonrası)' yazılır. Sıralama değişmediyse sayfa açılmaz. Bağımsız denetim (Opus yüksek): YAYINLANABİLİR; gösterdiği 5 küçük madde kapatıldı. Derece, puan, sıralama ve eleme kuralları aynı.
// Sürüm 22.31 · Ana 38 · Kitapseç'te sayfadaki 20 kartın 4'ü atlanıyordu (Dorlion, Kırmızı Kedi, Koridor, İskele): ürün adresinde yayınevi adı geçtiği için ('...-dorlion-yayinevi_urn...', '...-iskele-yayincilik_urn...') genel okuyucu bu bağlantıyı yayınevi sayfası sanıyordu. Artık adresin son parçası aranan kitabın adını taşıyorsa ve 'yazar/yayınevi/marka' sözcüğü klasör adında ya da sorgu kısmında değilse bağlantı ürün sayılır; /yazar/…, /yayinevi/…, ?publisher=…, kategori ve Amazon yazar bağlantısı yine atlanır; eşleşme tam sözcükle yapılır (bağımsız denetim: 'Ana' araması 'kanat-yayinevi' adresini ürün saymasın). Kayıtlı sayfada 16/20 → 20/20; D&R aynı. Derece, puan, sıralama, eleme aynı. (Sürüm 22.27–22.30: ana sayfa yolu kararı; ayrıntı surumler/ ve arsiv/.)
// Sürüm 22.26 · Ana 18 · iPad'in Türkçe çevrimdışı hata yazısı ('İnternet bağlantısı çevrimdışı gözüküyor.', kod numarasız) artık tanınır; 22.24 yalnız 'görünüyor' biçimini arıyordu. Asıl kanıt yoklama olduğu için 22.24 sonucu etkilenmemişti. (Sürüm 22.25 · Ana 18 · iPad 22.24 testinde Wi-Fi kapalıyken arama 1 dakikadan uzun sürdü, ekranda bir şey çıkmadı. Artık bağlantı sitelerden ÖNCE yoklanır; iki adres de iki kez (3 sn arayla) açılmazsa siteler hiç açılmaz, hepsi ÇALIŞMADI [BAĞLANTI] döner ve raporda 'ÇEVRİMDIŞI (22.25)' satırı çıkar (birkaç saniye). Aynı satırda tek bir site adresiyle teşhis: iPad'de sayfa açılışı internetsizken reddediyor mu, askıda mı kalıyor. iPad kabuğunda yoklama, adreslerden biri 'var' deyince öteki beklenmeden döner. Yalnız 'yok' (iki adres de hata) bu yola girer; internet varken davranış 22.24 ile aynı. (Sürüm 22.24 · Ana 18 · İnternet kesintisi site sorunundan ayrılır ve site düzeni değişikliği işaretlenir (yalnız rapor bilgisi). (1) Çalışmayan ya da süre sınırında kesilen sitede motor bağlantıyı yoklar (iki bağımsız adres: Google generate_204 ve Apple hotspot-detect); ikisi de açılmıyorsa ya da sayfa hatası 'cihaz çevrimdışı' diyorsa site [BAĞLANTI] alır ve raporun başına 'BAĞLANTI SORUNU' satırı yazılır; arama başında da bir yoklama yapılır. (2) Sayfa 'cihaz çevrimdışı' hatasıyla hiç açılmadıysa 15 sn bekleme atlanır (internetsiz arama ~100 sn yerine ~10 sn). (3) Sayfa açıldı, site sonuç olduğunu yazıyor ya da sayfada fiyat var ama hiç ilan ayrılamadıysa [YAPI?] işareti: site düzeni değişmiş olabilir (tek arama kanıt değildir). Renk/etiket, sayaç, derece, puan, sıralama, eleme aynı. (Sürüm 22.23 · Ana 17 · Letgo'nun asıl nedeni bulundu (iPad 22.22 teşhisi): yazarlı aramada motor önce 'ad + yazar' sayfasını tutuyordu; Letgo bu sayfada '6 ilan bulundu' deyip kart göstermedi, daha geniş 'yalnız ad' sayfası ise '0 ilan bulundu' dedi ama dikkate alınmadı. Artık tutulan sayfada hiç ürün yoksa ve 'yalnız ad' sayfası kendisi 'sonuç yok' diyorsa SONUÇ YOK yazılır (bütün siteler; okunan ürün varsa etiket değişmez; 0 ürün tek başına 'yok' sayılmaz). Derece, puan, sıralama, eleme aynı. (Sürüm 22.22 · Ana 17 · Letgo teşhisi ve olası düzeltme: Letgo'da ürün yoksa ve 'yok' yazısı da yoksa sayfa sonuna kaydırılır, 3 sn sonra yeniden okunur (boş sonuç iletisi ancak görünür olunca çiziliyor olabilir); yazı çıkarsa SONUÇ YOK. Liste raporunda Letgo ÇALIŞMADI ise 'TEŞHİS (22.22)' satırları: tarayıcı genişliği ve kimliği (UA), sayfa kodunda (HTML) 'yok' izleri, sayfanın görünen metninin tamamı. Neden: Fatih'in Safari ekranı (masaüstü görünüm) 'aramanızda 0 ilan bulundu' ve 'İlan bulunamadı' gösteriyor; motorun sayfası 'Uygulamada Aç' ile başlıyor (telefon görünümü olabilir) ve 2603 harflik metinde bu yazılar yok. Derece, puan, sıralama, eleme aynı. (Sürüm 22.21 · Ana 17 · Letgo'da ilan olmayan kitap ÇALIŞMADI yerine SONUÇ YOK çıkar: sayfa hiç ürün vermediyse ve sitenin kendi "sonuç bulunamadı" yazısı ilk 15.000 harfte değil de sayfanın devamında geçiyorsa (kurallar.json "yokTumMetin", yalnız Letgo). Ürün yoksa ve yazı da yoksa ÇALIŞMADI kalır (0 ürün tek başına "yok" sayılmaz). Liste raporunda ÇALIŞMADI satırına sayfanın tamamındaki 'yok' yazısı ve ipuçları da yazılır (teşhis). Derece, puan, sıralama ve eleme aynı. (Sürüm 22.20 · Ana 16 · Rapordaki 'ilan yok' satırında ÇALIŞMADI olan sitenin nedeni artık kısa yazılır (ENGEL, sayfada görünen ilk metin, hata, yol, ürün sayısı). Letgo Şeyh Bedreddin Destanı'nda iki iPad raporunda nedensiz ÇALIŞMADI çıkmıştı; bulutta Letgo bot korumasına (Access Denied) takıldığı için neden ancak iPad'de görülebilir. Yalnız rapor metni; derece, puan, sıralama ve eleme aynı. (Sürüm 22.19 · Ana 16 · (1) 'EK YAZAR ADAYLARI' satırında ana listede karşılığı olan adayın yazımı kullanılır ("Ian Mcewan" yerine "Ian McEwan"). (2) 'Yazar adayı başına en ucuz ilan' bölümü ilk 10 adayla sınırlıydı; 10'un dışında kalan ama EK listede en az 2 siteyle desteklenen aday da artık en ucuz ilan satırı alır (22.18 iPad raporunda Ian McEwan 12. sıradaydı ve 80 TL'lik ilanı görünmedi). Yalnız rapor metni değişti; derece, puan, sıralama ve eleme aynı. (Sürüm 22.18 · Ana 16 · Yazarsız aramada Hepsiburada/Kitapseç/Trendyol/n11/Akakçe başlığındaki "Başlık - Yazar" deseni (örnek: "Yapı Kredi Yayınları Kefaret - Ian McEwan", ayraçsız Kitapseç: "Kefaret Ian McEwan Yapı Kredi Yayınları") rapora "EK YAZAR ADAYLARI (yalnız bilgi)" satırı olarak yazılır. Bu oylar AYRI alanda tutulur; derece, puan, sıralama, eleme ve "YAZAR SEÇİMİ GEREK" kararı değişmedi. Sayı, dizi adı, yayınevi ve baskı sözcüğü taşıyan parçalar aday sayılmaz. (Sürüm 22.17 · Ana 15 · Yazarsız aramada 'yazar adayı başına en ucuz ilan' bölümü artık 1 oylu adayları da kapsar (Ian McEwan gibi); yazar sanılan seri adı 'Solomon Creed' adayın yanında '(seri adı olabilir)' etiketi alır (aday silinmez, gerçek yazar tahmin edilmez). Sıralama ve elemeler değişmedi. (Sürüm 22.16 · Ana 15 · '+N aday daha' notunun yanına kalan yazar adaylarının adları ve oyları yazılır (22.15 iPad raporunda McEwan görünen 10 adayın içinde değildi; gizli 4 adayın içinde olup olmadığı bilinemiyordu). Sıralama ve elemeler değişmedi. (Sürüm 22.15 · Ana 15 · Yazarsız aramada yazar adayı satırı 6 yerine en çok 10 aday gösterir; fazlası "+N aday daha" notuyla bildirilir (adaya göre en ucuz ilan satırlarında da aynı). Sıralama ve elemeler değişmedi. (Sürüm 22.14 · Ana 14 · Yazarsız aramada aynı adla birden çok yazar varsa her yazar adayının en ucuz ilanı ayrı satırda (en çok 6 aday); gizlenen [ad eksik] ilanların başlıkları denetim satırı olarak; Hepsiburada kartı raporda 200 karaktere kadar; 'haber sayfası' kitap dışı. Sıralama ve elemeler değişmedi (yazarlı akış 22.11 ile aynı). (Sürüm 22.13 · Ana 14 · iPad 22.12 raporundan: Nadir/Kitantik'te 'Film Kartı/Sinema Kartı' kitap dışı elenir; Hepsiburada'da 'üzeri/kupon/indirim/kazanç/puan' sayıları fiyat sayılmaz (450 TL üzeri eşiği fiyat sanılıyordu); kart metnindeki yarım HTML etiketi de temizlenir; aynı yazarın farklı yazımları (H. R. Lenormand, Ian Mc Ewan) tek adayda birleşir; BKM ve Amazon kartından da yazar adayı oylanır. Yazarlı akış 22.11 ile aynı (48 akış, fark 0). (Sürüm 22.12 · Ana 14 · Yazarsız aramada yazar adayları: Nadir/Kitantik/yazar alanından yazar okunur, ilan satırına [yazar: …] yazılır, başlığı aynen uyan ilanlardan oylanıp raporda "YAZAR ADAYLARI" (+ "YAZAR SEÇİMİ GEREK") satırı çıkar; yazar ASLA tahminle uygulanmaz. Aranan addan ÖNCE gelen ve hiçbir yazar adayı/yayınevi ile açıklanmayan sözcüğü olan ilan [C] olur (+2, elenmez). Site başına bir örnek kart yazılır. (Sürüm 22.11 · Ana 14 · Yazar girilmediğinde ilan satırlarına kart metni de yazılır (otomatik yazar bulma için hangi sitede yazar nasıl görünüyor incelemesi); başka davranış değişmedi. (Sürüm 22.10 · Ana 14 · Hepsiburada kartında en küçük sayı en büyüğün %15'inden azsa (indirim/kampanya tutarı fiyat sanılıyordu) ilan elenmez, [kart içi fiyat şüpheli] işareti + 5 puan; kart metnindeki <img> etiketi temizlenir. (Sürüm 22.9 · Ana 14 · Bağımsız denetim düzeltmesi: [başka yazar] işareti yalnız yüksek güvenle (≥2 kişi-adı sözcüğü, yayınevi/rozet/Kolektif atılır, girilen yazarın hiçbir sözcüğü bitişik yazımda ya da yazım farkıyla bile yoksa); baş harf, Mc/De, Edip/Edib sorunları giderildi; bitişik yazarlı BKM kartı A olur; [CD/ses] yalnız başlık sonunda/+ ile/sesli kitap. (Sürüm 22.8 · Ana 14 · BKM ve Pandora kartında yazar metni yedeği ([başka yazar] iPad'de de çalışsın), "kanıtı zayıf" listesinde [ad eksik] ilanlar gösterilmez. (22.7: BKM yazar alanı okunur, girilen yazarla uyuşmuyorsa [başka yazar: …] (3 puan, elenmez), ilk 5'te yazar kanıtı yoksa UYARI, "kanıtı zayıf" için en ucuz 3 ilan + kart metni. (22.6: BKM kart kuralı (güncel fiyat), [CD/ses] işareti (2 puan), ham fiyat bağlamı 60 karakter, kompakt raporda "KİTAP YOK" nedeni. (22.5: 22.4'ün yanlış elemeleri düzeltildi (sadece kapak durum notu, üzerinde, sayı N yayın numarası, satıcı notu), inceleme/kılavuz/analiz süzgeci, fiyat denetimi yalnız yazarlı aramada ve A dereceli referansla, yazar kanıtında yazım toleransı, çevirmen/yayınevi/tarih/cilt biçimleri, [başka dil] işareti, ham fiyat tanısı. (22.4: uyum derecesi; 22.3: liste modu; 22.2: yazar ayrı alan.))))))))))))))))))))

const GOMULU_KURALLAR = {
  "surum": "23.6",
  "tarih": "2026-12-25",
  "aciklama": "Kitap Fiyat site kuralları. tur: yeni|sahaf|ikinciel|karsilastirma · acik: asıl uygulamada aranır mı · durum: calisan|duzeltiliyor|aday · url içinde {q} normal, {q5} eski Türkçe kodlama (ISO-8859-9), {qa} Türkçe harfsiz · sayfaGez: sonuç birden çok sayfaysa en çok bu sayfaya kadar okunur · sure: site süre sınırı (sn) · detay: özel ürün sayfası okuyucusu · aday siteler sınamada her zaman denenir ve teşhis dökümü yazar; acik:false olanlar asıl uygulamada aranmaz · kart: siteye özel kart kuralı (CSS seçicileri: kap, ad, fiyat, link, kondisyon, satici); kap bulunamazsa genel okuyucu · teshis: true ise kart yapısı, HTML parçası ve ham kart her sınamada yazılır (teshisSecici: ham kart seçicisi) · stokSayfasi: false ise ilan sayfası açılmaz, yayındaki ilan var sayılır (kişiden satış siteleri) · kart.sehir: satıcının şehri · kondisyonKartta: false ise arama kartında kondisyon yazmadığı bilinir, rapor uyarısı yazılmaz · stokVar: (21.7) ürün sayfasında bu düzenli ifade geçerse ürün stokta sayılır (siteye özel; ör. Sahafta takip düğmesi \"Gelince Haber Ver\" her sayfada yazar)",
  "ayarlar": {
    "ayniAnda": 6,
    "siteSureSiniri": 90,
    "yavasEsik": 45,
    "stokDeneme": 3,
    "sayfaUst": 12,
    "sayfaSure": 40,
    "sayfaAralik": [
      2000,
      1500,
      1000,
      800
    ],
    "sayfaParalel": 2,
    "onceSiteler": [
      "dostkitabevi",
      "dr",
      "kitapyurdu",
      "hepsiburada",
      "akakce",
      "pandora",
      "amazon",
      "letgo",
      "halk"
    ],
    "yokHazirMs": 3000,
    "ayniAndaNot": "22.35 (Ana 45, YÖN KARARI 1 4. yol): 4 → 6. Eski iPad'de bellek/çökme görülürse 4'e dönülür (tek sayı)."
  },
  "kitapDisi": [
    "kupur",
    "reklam",
    "fotograf",
    "afis",
    "kartpostal",
    "dergi",
    "gazete",
    "plak",
    "kaset",
    "dvd",
    "vcd",
    "poster",
    "brosur",
    "bilet",
    "davetiye",
    "efemera",
    "kartvizit",
    "takvim",
    "kitap ayraci",
    "ayrac",
    "magnet",
    "rozet",
    "kitap kilifi",
    "sticker",
    "cikartma",
    "defter",
    "ajanda",
    "kupa",
    "bardak",
    "tisort",
    "canta",
    "kalem",
    "yapboz",
    "puzzle",
    "anahtarlik",
    "bileklik",
    "kolye",
    "mousepad",
    "mouse pad",
    "yastik",
    "maske",
    "kanvas",
    "muzikal",
    "film karti",
    "haber sayfasi",
    "sinema karti",
    "hirka"
  ],
  "siteler": [
    {
      "id": "kitapyurdu",
      "kartSayTam": true,
      "kartSay": {
        "sec": "div.ky-product",
        "link": "a.ky-product-title"
      },
      "sonucIz": {
        "sec": "[data-load-more-counter]",
        "kalip": "/\\s*([\\d.]+)"
      },
      "not95": "22.95 (Ana 96): sitenin kendi 100'lük sayfası (&limit=100) ve sayfa kodundaki 'Toplam 100 / 281 ürün' sayısı. Kanıt [KANITLI Mac curl 23.12.2026, Nutuk]: 100+100+81 = 281 kart (148 fiyatlı, 133 fiyatsız), 4. sayfa boş. 22.34'te sayı kullanılmamıştı, çünkü fiyatsız kartlar sayılmıyordu; artık kartSay ile sayılıyor. iPad'de görülmedi.",
      "kartSatisDisi": "ürünü incele",
      "not74": "22.74 (Ana 84, iş 35): fiyatlı kartta yalnız \"Ürünü İncele\" (Sepete Ekle yok) → satış dışı, stokta yok sayılır. Kanıt: Mac 11.12 «Nutuk» 6 ilanın ürün sayfası SATIŞ YOK; Ana 81 fiyatsız 100 kart aynı.",
      "ad": "Kitapyurdu",
      "tur": "yeni",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.kitapyurdu.com/index.php?route=product/search&filter_name={q}&limit=100"
      ],
      "ana": "https://www.kitapyurdu.com/",
      "kart": {
        "kap": "div.ky-product",
        "ad": "a.ky-product-title",
        "fiyat": ".ky-product-sell-price",
        "yazar": ".ky-product-author"
      },
      "urunYazar": ".ky-pd-heading__author[href*='/yazar/']",
      "not48": "22.48 (Ana 63): Kitapyurdu kartında yazar (.ky-product-author) ve yayınevi alanı var; iPad 22.47 raporlarında Hayvan Çiftliği ve Kürk için 24,90 TL ilanlar yazar kanıtı alamadığından [B] kalıyordu (kart yazısı yalnız başlık+fiyat+Sepete Ekle). Kart kuralı yazarı kartın kendi alanından okur, fiyatı satış fiyatından (liste fiyatı değil) alır. Kanıt: yalnız Mac kaydı (Kefaret, 21.11): 20 kart, fiyat ve ilgili ilan aynı, \"Ürünü İncele\" düğmesi artık ilan sayılmıyor. iPad'de DENENMEDİ; iPad kartında yazar alanı yoksa [B] sürer.",
      "sayfaBag": "route=product/list(?=(?:[^#]*&)?filter_name=)(?:[^#]*&)?page=(\\d+)",
      "not": " 22.34 (Ana 43): sayfaBag (route=product/list…&page=N; arama adresi bu adrese yönlenir). Sitenin yazdığı sayı ('205 ürün', '33 ürün') okunan ilanla çelişti → KULLANILMAZ. Kanıt: iPad 22.33 kapsam teşhisi 21.11.2026 06:34/06:36 (2. sayfa bağlantısı gerçek sayfada görüldü ve yeni ilan verdi).",
      "sayfaEk": "&page={n}",
      "sayfaEkSurekli": true,
      "sayfaSure": 30,
      "ekBosBilinmez": true,
      "notEkBos64": "22.64 (Ana 71, denetçi 4, Kural 27): şablonla (&page=2) açılan 2. sayfa boş gelirse ve 1. sayfa dolu ise (≥10 ilan) kapsam 'son sayfa / TAM' değil 'BİLİNMİYOR' yazılır; sayfa eki sessizce çalışmıyor olabilir. Sınır (denetçi v2): sonucu gerçekten tek sayfalık (≤20) bir aramada da BİLİNMİYOR yazılır (güvenli yönde yanlış alarm).",
      "not64": "22.64 (Ana 71, B5; sayfaSure 30: Mac'te 40 sn bütçeyle site 73 sn sürdü — sayfa gezme 47,6 + stok sırası 25,3 —, iPad'de 90 sn sınırına yaklaşmasın diye bu sitede 30 sn): site sayfa numaralarını kaldırdı; arama sayfasında artık 'Daha fazla ürün göster' düğmesi ve kaydırma tetikleyicisi (#list-scroll-sentinel) var, sayfaBag bağlantısı bulunmuyor (iPad 22.61 ve 22.63 Hayvan Çiftliği 'ilgili 5'; Mac 4.12: 'tek sayfa (sayfa bağlantısı yok)', 20 / 205). Adrese &page=N eklemek sunucuda çalışıyor [KANITLI Mac Chromium 4.12.2026, «Hayvan Çiftliği George Orwell»: &page=2 → 20 kart 'Toplam 40 / 205 ürün', &page=11 → 5 kart '205 / 205'; route=product/search adresi &page=2 ile route=product/list…&page=2'ye yönleniyor]. sayfaBag kalır (bağlantı geri gelirse önce o kullanılır)."
    },
    {
      "id": "bkm",
      "ad": "BKM Kitap",
      "tur": "yeni",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.bkmkitap.com/arama?q={q}"
      ],
      "ana": "https://www.bkmkitap.com/",
      "yazarKartMetni": true,
      "not": "21.7 bulut: sayfa boş görünüyor çünkü yardımcı dosyaları bkmcdn03.witcdn.net adresinden geliyor ve bulut izin listesinde yok; motor hatası değil (iPad çalışıyor). 22.6 (14.11.2026): *.witcdn.net izin listesine eklendi, bulutta okunuyor. iPad raporunda 3 kitapta tam 100,00 TL çıkmıştı (okunan fiyatlar 100;200;300;400;500;500, önünde \"0 - \"): kart kuralı olmadan genel okuyucu büyük bir kabı okuyordu; bulutta aynı hata üretilemedi. Kart kuralı gerçek sayfadan: kart div.product-item, ad a.product-title, güncel fiyat .current-price (üstü çizili eski fiyat .product-price-not-discounted okunmaz). 22.34 (Ana 43): adresDene yalnız ölçüm (sayfada 2. sayfa bağlantısı yok; iPad 22.33 teşhisi); sonuç kural değildir.",
      "kart": {
        "kap": "div.product-item",
        "ad": "a.product-title",
        "fiyat": ".current-price",
        "yazar": ".model-title"
      },
      "sayfaEk": "&ai_page={n}",
      "sayfaEkSurekli": true,
      "not45": "22.35 (Ana 45, K8): bulut gerçek site 21.11: sayfa aşağı kaydırılınca adres &ps=2, &ps=3 oluyor; doğrudan &ps=2..4 → 32+32+32+26 = 122 farklı ilan = sitenin yazdığı \"Toplam 122 ürün bulunmaktadır\" [KANITLI bulut]; &ps=5 boş. iPad'de sayfa 20'lik ve javascript:void(0) numaralı görünüyor; &ps iPad'de DENENMEDİ (çalışmazsa 2. sayfa yeni ilan vermez, durur). &pg/&page iPad'de 1. sayfayı veriyordu.",
      "sayfaEkYedek": "&ps={n}",
      "sonSayfaSec": "div.pagination a",
      "not61": "22.44 (Ana 61): BKM listesi yapay zekâ aramasından (aisearch.sendheap.com) çiziliyor: sayfa 20 kart, sayfa eki &ai_page={n}; sayfalama kutusu div.pagination \"1 2 … 7\" (bağlantılar javascript:void). Hizmet yanıt vermezse site &ai_search_result=0 ile eski 32 kartlık listeye döner; orada &ai_page yok sayılır, &ps={n} çalışır → sayfaEkYedek. [KANITLI Mac Chromium 27.11.2026: «Hayvan Çiftliği» 128 ürün; &ai_page=2 ve 7 farklı kartlar, 8 boş; hizmet engellenince 126 ürün, 32 kart, &ps=2 yeni 32]. iPad'de görülmedi.",
      "hazirDegilSec": "[v-else-if=\"LOADED\"]",
      "listeSayfaLd": true,
      "not234": "23.4 (Ana 110, K1): arama sayfasının kodundaki ürün listesinde (ld+json ItemList) her ürünün sayfa sayısı ve ISBN'i var; ek istek gerekmez. Kanıt: mac-ana82-bkm/bkm-sefiller-betiksiz.html (32/32). iPad'de çizilen sayfada durup durmadığı BİLİNMİYOR; yoksa eski davranış.",
      "not74": "22.74 (Ana 84, iş 28): hazirDegilSec — sonuçları çizen Vue şablonu derlenmemişse (öğede v-else-if=\"LOADED\" özniteliği duruyorsa) sitenin arama betiği çalışmamıştır; sayfadaki hazır \"ürün bulunamadı\" yazısı SONUÇ YOK sayılmaz (BİLİNMİYOR). Kanıt: Mac Chromium 10.12.2026 (ana82 bkm-sef.html, betik dosyaları yüklenemedi). Derlenmiş sayfada bu öznitelik kalmaz [TAHMİN: Vue davranışı; iPad'de denetlenecek]. 'Arama şu anda kullanılamıyor.' (şablonun hata yazısı) SİTE HATA VERDİ sayılır (Kural 13)."
    },
    {
      "id": "dr",
      "tekrarSayfaYenile": true,
      "not91": "22.91 (Ana 93): tekrarSayfaYenile — sayfa ürünlerinin ≥%30'u (≥5) önceki bir sayfanın tekrarıysa, tekrarların ilk görüldüğü sayfa bir kez yeniden istenir ve yeni ilanları eklenir. Kanıt: Mac curl 21.12 Nutuk 4 sayfa iki kez: 2. okumada sayfa 2, sayfa 3'ün 16 ürününü gösterdi, sayfa 3 aynı kaldı (143/159) [KANITLI]; iPad 22.90 Nutuk 1. tur sayfa 3'te 16 tekrar, 274/297 EKSİK. iPad'de görülmedi.",
      "ad": "D&R",
      "tur": "yeni",
      "acik": true,
      "durum": "duzeltiliyor",
      "url": [
        "https://www.dr.com.tr/search?q={q}"
      ],
      "ana": "https://www.dr.com.tr/",
      "kart": {
        "kap": ".js-prd-item",
        "ad": ".prd-infos h3 a",
        "link": ".prd-infos h3 a",
        "fiyat": ".prd-actions",
        "yazar": ".prd-infos a.who"
      },
      "sayfaBag": "/search/?\\?[^#]*\\bPage=(\\d+)",
      "sayfaEk": "&Page={n}",
      "not42": "22.33 (Ana 42): kart kuralı kayıtlı gerçek sayfadan (Kefaret 17/17, roman 40/40 kart); sayfanın altındaki öneri şeridi (sgf-dr-card: Tefal, ütü vb.) artık okunmaz; ilk kartın fiyatı süzgeçteki '0 TL - 200 TL' yazısından alınıyordu (Günahların Kefaretine… 200 TL), artık kartın kendi fiyat alanından. Sayfa: ?Page=N [KANITLI Ölçüm 6], sayfa bağlantısı sayfadan okunur.",
      "sonSayfayaKadar": true,
      "yeniYokAtla": true,
      "sayfaSure": 55,
      "sayfaUst": 20,
      "not97": "22.97 (KARAR Fatih 23.12.2026 06:05: son sayfasına kadar okut): iki ilgisiz sayfa durdurmaz; sitenin gösterdiği son sayfadan sonrası istenmez (orada site ilgisiz ürün gösteriyor). Süre bütçesi 55 sn (tavan).",
      "urunGizliSec": ".js-product-detail",
      "not99": "22.99 (Ana 102): dar ekranda açıklama sekmesi kapalı kalıyor, sayfa sayısı ve kısaltma sözü görünen metinde yok; ürünün kendi açıklama bölümü sayfa kodundan okunur. Kanıt [KANITLI Mac 24.12.2026]: Evrensel Nutuk 52,43 TL (152 sayfa) 1180 px'te okunuyor, 375 px'te okunmuyor; kapsayıcı 12 kayıtlı D&R ürün sayfasında tam 1 kez. iPad'de görülmedi.",
      "toplu": {
        "boy": 40,
        "ust": 20,
        "esz": 2,
        "aralik": 500,
        "parti": 30,
        "sayiSart": true,
        "toplam": "([\\d.]+)\\s(?:&#252;|ü)r(?:&#252;|ü)n listelenmektedir",
        "ekSirali": "&SortOrder=0&SortType=2&Page={n}",
        "yinele": 3
      },
      "ilgiliYokDur": 1,
      "not106": "23.2 (Ana 106; KARAR Fatih 24.12.2026, kartta seçti, Claude'un önerisi): liste sitenin «En Düşük Fiyat» sırasıyla ve toplu okumayla (Trendyol, n11 gibi) okunur; olmazsa eski yol. Neden [KANITLI Mac 24.12]: «Önerilen» sırada sayfalar kayıyor (Nutuk ilgili 74 → 58), fiyat sırasında 74/74. 1. sayfada ilgili ilan yoksa 1 sayfa daha bakılır, sonra durulur. robots.txt arama ve sıralama sayfalarının otomatik taranmasını istemiyor; Fatih'e söylendi, biliyor. iPad'de GÖRÜLMEDİ."
    },
    {
      "id": "amazon",
      "ad": "Amazon",
      "tur": "yeni",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.amazon.com.tr/s?k={q}&i=stripbooks"
      ],
      "ana": "https://www.amazon.com.tr/",
      "sayfaBag": "/s\\?(?=(?:[^#]*&)?k=)(?:[^#]*&)?page=(\\d+)",
      "sayfaUst": 3,
      "not": " 22.34 (Ana 43): sayfaBag &page=N, en çok 2 ek sayfa (Fatih 21.11 05:39: 'Genelde 4-5 tane çıkıyor', küçük sınır). Sitenin yazdığı sayı ('20 sonuç' ↔ 14+19 okunan) çelişti → KULLANILMAZ. Kanıt: iPad 22.33 kapsam teşhisi 21.11.2026 06:34/06:36 (2. sayfa bağlantısı gerçek sayfada görüldü ve yeni ilan verdi).",
      "sayfaParalel": 1,
      "adresYazimDogrula": {
        "adet": 2,
        "baslik": "#productTitle",
        "yazar": "#bylineInfo .author",
        "rol": ".contribution",
        "yazarRol": "Eser Sahibi|Yazar|Author",
        "not": "22.67 (Ana 77, Karar 3 = B, Fatih 5.12.2026): adresinde aranan adın bir sözcüğü tek harf yanlış olan kanıtsız kartın ürün sayfası açılır; başlık ve yazar doğruysa kanıtlı sayılır. Seçiciler gerçek kayıtlı ürün sayfasından (Ana 74, ASIN 6257310024): #productTitle, #bylineInfo .author, .contribution."
      },
      "not98": "22.98 (Ana 100; Fatih 24.12.2026 03:15 Claude'un önerisini onayladı): ek sayfa sınırı 2 → 3, sitenin gösterdiği 4 sayfanın hepsi okunur. Neden: 22.97 dahil iPad raporlarında hep '3 / 4 · istek sınırı' yazıyor, engel görülmedi. Engel çıkarsa ısrar edilmez (eski kural)."
    },
    {
      "id": "nadir",
      "cokCiltEk": 4,
      "ad": "Nadir Kitap",
      "tur": "sahaf",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.nadirkitap.com/kitapara_sonuc.php?kelime={q}"
      ],
      "ana": "https://www.nadirkitap.com/",
      "sayfaGez": 4,
      "sure": 120
    },
    {
      "id": "kitantik",
      "cokCiltEk": 4,
      "ad": "Kitantik",
      "tur": "sahaf",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.kitantik.com/search/ps?st={q}&sort=salePrice;asc;L"
      ],
      "ana": "https://www.kitantik.com/",
      "kondisyonKartta": false,
      "not": "Arama kartında kondisyon yok (yalnız ürün sayfasında); satıcı kartta \"İkinci El - <satıcı>\" diye yazıyor (21.6). 21.8 [KANITLI, iPad]: sayfa adresi &page=N çalışıyor (page=2 ilk sayfadan tamamen farklı 20 ilan); sıralama adresi tahmini boşa gitti. 21.9 [KANITLI, iPad]: Sırala düğmesi + \"Fiyat Artan\" tıklanınca adres şuna döndü: &sort=salePrice;asc;L (ilk fiyatlar 20 / 19,99 / 20 TL: varsayılan sıralamada en ucuz 27-50 TL çıkıyordu). 22.0 [KANITLI, iPad, Kürk Mantolu Madonna]: arama adresine sıralama yazıldı, sonraki sayfalar adresle (&page=N) okunur (en çok 3 sayfa): 60 ilan, 58 ilgili, en ucuz 14,64 TL (sıralamasız okumada 27-50 TL çıkıyordu). 22.1: teşhis kapatıldı. Bulut buradan engelli (Cloudflare), yalnız iPad.",
      "sayfaGez": 3,
      "teshis": false,
      "sure": 120,
      "sayfaUrl": "&page={n}"
    },
    {
      "id": "hepsiburada",
      "sayfaUst": 6,
      "notUst89": "22.89 (Ana 89, Fatih 19.12 08:56 «önerini deneyelim»): ek sayfa sınırı 12→6 (toplam 7 sayfa). Neden [TAHMİN, 8 gözlem]: 22.85'te sayfa bütçesi 40→50 sn olunca gezi 9 sayfaya çıktı; sonra art arda aramada (ara 0–8 dk) ikinci aramanın 1. sayfası «Hepsiburada | Güvenlik» (captcha) verdi, 11–13 dk sonra kalktı. 7 sayfalık geziler (22.35–22.82) hiç hata vermedi. 22.88'deki 15 sn bekleme (hataTekrarMs) işe yaramadı, kuraldan çıkarıldı (motorda opt-in olarak duruyor). İLERİDE: 8–9 sayfaya dönüş yolları aranacak (durum.md ZAMANI GELİNCE).",
      "ucuzUcEk": "&siralama=artanfiyat",
      "ucuzUcTeshis": false,
      "ucuzUcKalip": "https://www.hepsiburada.com/kitaplar-c-2147483645?q={q}&siralama=artanfiyat",
      "ucuzUcSayfa": 2,
      "ucuzUcEnAzIlgili": 5,
      "sayfaSure": 50,
      "notSure85": "22.85 (Ana 89, Fatih 19.12 02:36 «en iyisi neyse»): sayfa gezme bütçesi 40→50 sn (ucuz uç kredisiyle tavan 55 sn). Neden [KANITLI iPad 22.78–22.82]: toplam süre 62–83 sn (sınır 90), sayfa başına ≈6–7 sn, Nutuk 7/8 sayfada kesiliyordu; toplamla sınır arasında ≈20 sn pay vardı.",
      "notUcuzUc63": "22.63 (Ana 69, Fatih: tam okuma, 'çözmen şart'): ucuz uç TEŞHİSTEN ÇIKTI, Trendyol gibi ana listeye eklenir; sıralı sayfa Kitap kategorisi adresinden (ucuzUcKalip). Kanıt [KANITLI Mac yerleşik tarayıcı 4.12.2026]: /ara?…&siralama=artanfiyat iki ayrı artan blok (Kürk 49→841 TL sonra 58,75/65,25; Hayvan Çiftliği 1. blok 4 sayfa, en ucuz 55,25 2. blokta); kategori adresi tek artan liste (Kürk 49 · 58,75 · 65,25 · 65,34 · 69; Hayvan 55,25 ile başlıyor, 5 sayfada geri dönüş 0), toplam aynı 1252; motorun kendi okuyucusu çizilen kategori sayfasında 36 kart, aynı sıra. iPad'de görülmedi.",
      "notUcuzUc": "ESKİ (22.60–22.62; 22.63 için notUcuzUc63'e bak): siralaTikla ve siralamaTesh KAPATILDI (22.57–22.59 teşhisi bitti; tıklama iPad 22.59'da adresi değiştirmedi). Yerine ucuzdan sıralı sayfa adresle açılır, YALNIZ TEŞHİS (ana listeye eklenmez). Kanıt: Mac yerleşik tarayıcı 3.12.2026 'hayvan çiftliği george orwell' &siralama=artanfiyat çizilen sayfada 36 kart artan, 72,85 TL'den; yalnız adla ilk kartlar oyuncak. iPad 22.59'daki 50,00/58,75 TL ilanların sıralı sayfada neden olmadığı BİLİNMİYOR.",
      "urunYazarKod": "\"name\"\\s*:\\s*\"Yazar\"\\s*,\\s*\"property\"\\s*:\\s*\"((?:[^\"\\\\]|\\\\.){2,60})\"",
      "urunYazarTani": true,
      "notKod54": "22.54 (Ana 64): iPad 22.53 tanısı (4/4 sayfa): yazar sayfa kodunda reduxStore içindeki ürün özelliği {\"name\":\"Yazar\",\"property\":\"…\"}; görünen metinde her zaman yok; JSON-LD author = maskeli yorumcu adı (kullanılmaz); h1'de yazar yok. Kayıtlı Hepsiburada sayfası yok: etkisi iPad'de sayılır. Tanı (12 sn) yalnız kod modu HİÇBİR sayfada yazar okuyamazsa çalışır; okunamayan sayfada sonuç satırına 'ipucu' yazılır.",
      "notTani52": "22.52 (Ana 63): yazar kartta eksik (iPad 22.51: n11 90/221, Hepsiburada 166/174, Kitapseç 33/49); ürün sayfasında yazarın yeri görülmedi → önce yalnız tanı, derece değişmez.",
      "ad": "Hepsiburada",
      "tur": "yeni",
      "acik": true,
      "durum": "duzeltiliyor",
      "url": [
        "https://www.hepsiburada.com/ara?q={q}"
      ],
      "ana": "https://www.hepsiburada.com/",
      "sayfaBag": "/ara\\?(?=(?:[^#]*&)?q=)(?:[^#]*&)?sayfa=(\\d+)",
      "sayfaEk": "&sayfa={n}",
      "sonucKalip": "ile ilgili\\s*(\\d[\\d.]*)\\s*ürün bulduk",
      "not": " 22.34 (Ana 43): sayfaBag &sayfa=N (sayfa=0 bağlantısı da var; motor 0'ı atlar), sonucKalip 'ile ilgili N ürün bulduk' (Kefaret 18 = okunan 18). Kanıt: iPad 22.33 kapsam teşhisi 21.11.2026 06:34/06:36 (2. sayfa bağlantısı gerçek sayfada görüldü ve yeni ilan verdi).",
      "markaOnde": true,
      "notMarka": "22.36 (Ana 47): başlık 'marka/yayınevi + kitap adı' biçiminde gelir [KANITLI: iPad 22.34/22.35 raporlarındaki ilan adları, örn. 'Yediveren Hayvan Çiftliği', 'Genel Markalar Hayvan Çiftliği', 'Sipariskitap Kürk Mantolu Madonna']. Bağlaçsız 1–2 sözcüklük önek 'başka başlık' kanıtı sayılmaz (motor onekSinifla, zayıf sınıf).",
      "notTani53": "22.53 (Ana 63): iPad 22.52 tanısı: yazar adı görünen metinde 0, sayfa kodunda 1 (4/4); JSON-LD 'author' değerleri yorum yazarları (maskeli, kitap yazarı değil). Metin 451–836 harfte okunmuştu: tanı artık 1500 harfi ya da yazar adını bekler, sayfayı kaydırır ve adın koddaki yerini yazar. Derece değişmez.",
      "bosSayfaYinele": true,
      "not99": "22.99 (Ana 102): dolu sayfadan sonra gelen boş sayfa yeni sekmede bir kez yeniden istenir; yine boşsa BİLİNMİYOR (TAM yazılmaz). Kanıt [KANITLI]: iPad 22.98 Nutuk 6. sayfa boş, aynı sayfa Mac'te 36 kart (24.12.2026). iPad'de neden boş geldiği BİLİNMİYOR."
    },
    {
      "id": "halk",
      "ad": "Halk Kitabevi",
      "tur": "yeni",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.halkkitabevi.com/arama?q={q}"
      ],
      "ana": "https://www.halkkitabevi.com/",
      "not": "21.7: açıldı (Fatih onayı, 13.11.2026). Gerçek sitede bulutta sınandı (Kürk Mantolu Madonna): 6 ilan, en ucuz 65 TL, stokta; iPad 21.6 ile aynı. Önceki sorun: ürün yerine \"oy ver\" bağlantısı (/p/Votes) seçiliyordu, 21.6 düzeltti.",
      "kart": {
        "kap": ".prd_list div.home_item_prd",
        "ad": ".prd_info .name a",
        "fiyat": ".price_sale",
        "yazar": ".writer"
      },
      "notKart": "22.37 (Ana 47): kart kuralı [KANITLI, bulut ham sayfa 21.11 12:25, Kürk Mantolu Madonna]: div.home_item_prd > .prd_info > .name a (ad); .price_box içinde span.price_list (üstü çizili liste fiyatı) + span.price_sale (satış fiyatı). Eski genel okuyucu liste fiyatını alıyordu (65,00 ↔ satış 48,75 TL; 95→90,25; 160→139,20; 170→109,56). price_sale yoksa kartın bütün fiyatları okunur, en küçüğü alınır. Yazar: .writer (kartın ayrı yazar kutusu). Kart yazısının ilk 200 harfini <noscript> içindeki görsel kodu dolduruyor, yazar oraya sığmıyordu (yazar kartta 6 → 1).",
      "sayfaBag": "/p/Products\\?(?=(?:[^#]*&)?q=)(?:[^#]*&)?page=(\\d+)",
      "ilkSayfaDolu": 20,
      "not104": "23.1 (Ana 104): ilk sayfada 20 kart var, ama 'N Kayıt bulundu' yazısı da sayfa bağlantısı da okunamıyorsa kapsam BİLİNMİYOR yazılır (22.97'de kaldırılan kapsamBilinmez güvencesinin yerine).",
      "sonucKalip": "(\\d[\\d.]*)\\s*Kayıt bulundu",
      "not97": "22.97 (Ana 100): 20'den çok sonuçta site 'N Kayıt bulundu Toplam M Sayfa' ve /p/Products?...&page=N bağlantıları gösteriyor; az sonuçta sayfalama yok, liste tektir. Üstteki 'Çok Satanlar' şeridi (.box_prd) sonuç değildir, artık okunmaz. Kanıt [KANITLI Mac curl 23.12.2026]: nutuk 20+2=22; Nutuk + yazar 10; Sefiller + yazar 2. iPad'de görülmedi."
    },
    {
      "id": "akakce",
      "ad": "Akakçe",
      "tur": "karsilastirma",
      "acik": true,
      "durum": "duzeltiliyor",
      "url": [
        "https://www.akakce.com/arama/?q={q}"
      ],
      "ana": "https://www.akakce.com/",
      "detay": "akakce",
      "teshis": false,
      "teshisSecici": "ul.pl_v9 > li",
      "not": "Ham kart alındı (21.5 iPad): li[data-pr] > a.pw_v8 (href, title) > h3.pn_v8 ad, span.pt_v9 fiyat, '+N FİYAT', yayınevi listesi. Arama kartındaki 'En Ucuz' (53,20) ürün sayfasının ilk satırından (41,73 + kargo) farklı çıktı; nedeni bilinmiyor. 21.6: satıcı satırı 'Stokta' diyorsa stok var sayılır. 22.34 (Ana 43): sayfaBag &p=N (Hayvan Çiftliği son sayfa 6). Kanıt: iPad 22.33 kapsam teşhisi 21.11.2026 06:34/06:36 (2. sayfa bağlantısı gerçek sayfada görüldü ve yeni ilan verdi).",
      "sayfaBag": "/arama/\\?(?=(?:[^#]*&)?q=)(?:[^#]*&)?p=(\\d+)",
      "kart": {
        "kap": "ul.pl_v9 > li[data-pr]",
        "ad": ".pn_v8",
        "fiyat": ".pt_v9",
        "link": "a[href*='-fiyati,']",
        "linkSart": true,
        "kimlik": "data-pr"
      },
      "kartSay": {
        "sec": "ul.pl_v9 > li[data-pr]",
        "kimlik": "data-pr"
      },
      "kartSayTam": true,
      "sonucKod": {
        "kalip": "Ürünleri Gör\\s*\\((\\d[\\d.]*)\\)"
      },
      "yeniYokAtla": true,
      "not97": "22.97 (Ana 100): sayfada 32 kart var, genel okuyucu 1–12'sini okuyordu (bağlantısı olmayan TEK FİYAT kartları). Kart kuralı + data-pr kimliği. Sayı: süzgeç düğmesi 'Ürünleri Gör (181)' = 5×32+21. Kanıt [KANITLI Mac curl ve yerleşik tarayıcı 23.12.2026, Nutuk 6 sayfa]. iPad'de görülmedi."
    },
    {
      "id": "trendyol",
      "toplu": {
        "boy": 36,
        "ust": 60,
        "son404": true,
        "toplam": "\"roughTotal\":\"([\\d.]+)\""
      },
      "not95": "22.95 (Ana 96): &wc=91 = Kitap kategorisi; reklam kartlarını (her sayfada yinelenen 6–11 ürün) ve tablo/hediyelikleri kaldırır. Sonraki sayfalar toplu okunur. Kanıt [KANITLI Mac yerleşik tarayıcı 23.12.2026]: Nutuk 47. sayfa 26 kart = 1682, 49. sayfa 404; Sefiller 1029. Sayı sayfa kodundan (roughTotal). İlk 403/429'da durur, ısrar yok. iPad'de görülmedi.",
      "ucuzUcEk": "&sst=PRICE_BY_ASC",
      "ucuzUcSayfa": 2,
      "ucuzUcEnAzIlgili": 5,
      "notUcuzUc": "22.60 (Ana 67, Fatih kararı C): ana okumadan sonra ucuzdan sıralı 1. sayfa ana listeye eklenir; ilgili ilan 5'ten azsa 2. sayfa (&sst=PRICE_BY_ASC&pi=2). Kanıt: iPad 22.58/22.59 sıralı sayfa artan ve okunmayan ucuz [B] ilanlar (52,40/55,85/65,71); Mac yerleşik tarayıcı 3.12.2026: 1. sayfa 36 kart 49 → ~100 TL, 2. sayfa 92 → 107 TL. siralaTikla ve siralamaTesh KAPATILDI (teşhis bitti).",
      "ad": "Trendyol",
      "tur": "yeni",
      "acik": true,
      "durum": "duzeltiliyor",
      "url": [
        "https://www.trendyol.com/sr?q={q}&wc=91"
      ],
      "ana": "https://www.trendyol.com/",
      "teshis": false,
      "teshisSecici": "a:has(.info-wrapper), .info-wrapper .product-card-price",
      "not": "21.7: kart kuralı gerçek kart yapısından yazıldı [KANITLI, iPad 21.6 ham kartı]: a.product-card > .info-wrapper > h2.title (yayınevi + ad); fiyat .product-card-price içinde (.single-price > .price-section). Rozet şeridi (badges-wrapper: \"Çok Al Az Öde\", kupon) fiyat kutusunun dışında kalır. Vitrin şeridi (a.seller-store-product-card) okunmaz. Teşhis bir sınama daha açık kalır. Önceki: 21.5 iPad kupon tutarı 10,00 TL fiyat sanılmıştı; 21.6 bunu şüpheli sayıyordu ama 42,05 ve 106,23 TL ilanları da şüpheli kalıyordu. 22.34 (Ana 43): adresDene yalnız ölçüm (sayfada 2. sayfa bağlantısı yok; iPad 22.33 teşhisi); sonuç kural değildir.",
      "kart": {
        "kap": "a.product-card",
        "ad": ".info-wrapper .title",
        "fiyat": ".product-card-price .single-price, .product-card-price .price-section, .product-card-price .discounted-price",
        "fiyatYedek": ".product-card-price .basket-promo-price-wrapper, .product-card-price .discounted-price-wrapper",
        "fiyatSart": true,
        "marka": ".product-brand"
      },
      "urunYazarKalip": "(?:^|[\\s,(])(?:Yazar|YAZAR)\\s*:\\s*([^,\\n:]{2,60}?)\\s*(?=,|\\n|$|\\s(?:Basım|Sayfa|Kağıt|Kapak|Boyut|Dil|Çevirmen|Yayın|Roman|Hamur|Cilt|Ebat|Yaş)[\\s:])",
      "notKalip52": "22.52 (Ana 63): iPad 22.51 tanısı: Trendyol ürün sayfasının 'Ürün Özellikleri' satırında 'Yazar: Sabahattin Ali, Basım Dili: …' (4/4 sayfa; Akçağ 57,53 TL 'Yazar: Zühtü Arslan', İş Bankası 58,95 TL 'Yazar: Anonymous Anonymous'). JSON-LD yazarı maskeli (****).",
      "notTani51": "22.51 (Ana 63): iPad 22.50'de Trendyol yazar kanıtı 158/318, en ucuz 5'in dördü [B]. Ürün sayfasında yazarın yeri görülmediği için önce yalnız tanı: en ucuz 4 [B] ilanın sayfasından h1, JSON-LD, yazar sınıfları ve 'Yazar' sözü rapora yazılır; derece değişmez.",
      "sayfaEk": "&pi={n}",
      "sayfaEkSurekli": true,
      "sonucKalip": "(\\d[\\d.]*)\\+\\s*Ürün|(?:^|\\n)\\s*(\\d[\\d.]*)\\s*Ürün\\s*(?:\\n|$)",
      "not45": "22.35 (Ana 45, K5/K12): iPad 22.34 adres denemesi &pi=2 → Hayvan Çiftliği 36 ürün, 36'sı ilk sayfadan farklı; Kefaret 0 ürün (son sayfa). Sayfa sonsuz kaydırmalı, bağlantı yok → sayfaEkSurekli. \"1032+ Ürün\" / \"3+ Ürün\" alt sınırdır (sonucEnAz).",
      "markaOnde": true,
      "notMarka": "22.36 (Ana 47): başlık 'marka/yayınevi + kitap adı' biçiminde gelir [KANITLI: iPad 22.34/22.35 raporlarındaki ilan adları, örn. 'Yediveren Hayvan Çiftliği', 'Genel Markalar Hayvan Çiftliği', 'Sipariskitap Kürk Mantolu Madonna']. Bağlaçsız 1–2 sözcüklük önek 'başka başlık' kanıtı sayılmaz (motor onekSinifla, zayıf sınıf)."
    },
    {
      "id": "pandora",
      "toplu": {
        "tur": "liste",
        "liste": "/api/arama/detayli"
      },
      "not95": "22.95 (Ana 96): site her sayfada bütün listeyi tek istekle (POST /api/arama/detayli) indirip dilimliyor; motor aynı isteği bir kez yapar. Fiyat yalnız aktif 4 ve 5'te görünür (sitenin kendi kuralı). Liste 1. sayfadaki ilanların en az %90'ını aynı adres ve fiyatla vermezse kullanılmaz. Kanıt [KANITLI Mac 23.12.2026]: Nutuk 294 ürün, 122 fiyatlı (iPad 60 okuyordu). iPad'de görülmedi.",
      "ad": "Pandora",
      "tur": "yeni",
      "acik": true,
      "durum": "duzeltiliyor",
      "url": [
        "https://www.pandora.com.tr/Arama?type=9&kitapadi={q}"
      ],
      "ana": "https://www.pandora.com.tr/",
      "yazarKartMetni": true,
      "not": "21.7 bulut: başsız tarayıcıyı Cloudflare engelliyor (\"Attention Required\"); sonuçlar sayfa açıldıktan sonra JavaScript ile yükleniyor (Next.js). Yalnız iPad teşhisi. 22.34 (Ana 43): adresDene yalnız ölçüm (sayfada 2. sayfa bağlantısı yok; iPad 22.33 teşhisi); sonuç kural değildir.",
      "sayfaEk": "&page={n}",
      "sayfaEkSurekli": true,
      "not45": "22.35 (Ana 45, K6): iPad 22.34 &page=2 → Hayvan Çiftliği 20 yeni, Kefaret 7 yeni; &sayfa=2 1. sayfanın aynısı (yok sayılıyor). Kefaret 10+7=17 ↔ sitenin yazdığı 35: neden BİLİNMİYOR (fiyatsız/stoksuz kart olabilir [TAHMİN]); 3. sayfa iPad'de görülecek.",
      "kartSay": {
        "sec": "a[href^=\"/kitap/\"]",
        "ic": "h3"
      },
      "not52": "22.41 (Ana 52): kartSay — sitenin yazdığı sayı (35) fiyatsız kartları da sayar (Mac: 35 kart, 17 fiyatlı, 18 fiyatsız); kapsam karşılaştırmasında fiyatsız kart eklenir, ilan sayılmaz.",
      "yazarAramaYok": true,
      "not61": "22.44 (Ana 61): yazar girilse de yalnız kitap adı aranır (yazarAramaYok). Yazarlı arama bu sitede sonuç vermiyor: iPad 22.41 ve Mac 27.11 raporlarında Hayvan Çiftliği ve Kefaret için her seferinde \"yalnız ad\" sayfası tutuldu; Mac Kürk (yazarsız) raporunda ad araması ilgili ilanları buldu (Dost 7, Pandora 57). Yazar denetimi kart yazısından sürer.",
      "stokYeniden": true,
      "not97": "22.97: stok işareti hiç görünmezse ürün sayfası yeni sekmede bir kez açılır (iPad 22.96 Sefiller 51,00 TL; neden BİLİNMİYOR)."
    },
    {
      "id": "kitapsec",
      "ad": "Kitapseç",
      "tur": "yeni",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.kitapsec.com/mobil/arama/?a={q5}",
        "https://www.kitapsec.com/Arama/index.php?a={q5}"
      ],
      "ana": "https://www.kitapsec.com/",
      "sayfaBag": "/arama/[^#]*[?&]arama=(\\d+)-6-0a0-0-0-0-0-0",
      "urunYazarKalip": "(?:^| )Yazar *: *([^:]{2,60}?)(?= (?:ISBN|Barkod|Yayınevi|Yayın|Çevirmen|Sayfa|Basım|Stok|Kategori|Dil|Kapak|Boyut|Hamur|Cilt|Ebat|Sepete)(?: |:|$)| Kazan| [^ :]{2,20} *:|$)",
      "urunYazarDuz": true,
      "notKalip53": "22.53 (Ana 63): iPad 22.52 tanısı: Kitapseç ürün sayfasında düz yazı 'Yazar : Sabahattin Ali ISBN : 978…' (4/4 sayfa; görünen metinde tek 'Yazar' sözü). Tanı metni düzleştirilmiş gösterdiği için kalıp düz metne uygulanır (urunYazarDuz). iPad'de görülmedi.",
      "kart": {
        "kap": "div.urunSatirBlok",
        "ad": ".baslik",
        "link": "a[href*='_urn']",
        "fiyat": ".dty_urunFiyati_Blok",
        "binliksiz": true
      },
      "not97": "22.97 (Ana 100): kart kuralı. Site bin TL ve üstünü nokta koymadan yazıyor ('1463.00 TL'); genel kalıp bunu fiyat saymıyordu, ilan düşüyordu (Nutuk 71/72: E-Kitap Yayıncılık). Ayrıca yayınevi adındaki 'E-Kitap' ilanı e-kitap saydırmaz. Kanıt [KANITLI Mac curl 23.12.2026]: Nutuk 72/72, Sefiller 41/41. iPad'de görülmedi.",
      "anaYol": "^/(mobil/?)?$",
      "not99": "22.99 (Ana 102): ikinci arama adresi (/Arama/index.php) artık ana sayfaya yönleniyor [KANITLI Mac curl 24.12.2026]. Birinci adres sonuç yok dediyse ikincisi açılmaz; ana sayfaya yönlenen adres sonuç sayılmaz. İkinci adres 90 kayıtlı raporda hiç sonuç vermedi (Kural 39); yedek olarak duruyor."
    },
    {
      "id": "pazarama",
      "ad": "Pazarama",
      "tur": "yeni",
      "acik": false,
      "kapatma": "22.43 (Ana 57): Fatih kararı 26.11.2026 (Ana 56): Pazarama şimdilik kaynaklardan çıkarıldı; SİLİNMEDİ, KAPATILDI (acik: false). Geri açmak için yalnız acik: true yazılır; yeni kaynak konuşmasında yeniden ele alınır. Gerekçe: büyük katkı beklenmiyor, satıcıları çoğunlukla öteki kitapçılar (bkmkitap, kitapkesesi).",
      "durum": "duzeltiliyor",
      "url": [
        "https://www.pazarama.com/arama?q={q}"
      ],
      "ana": "https://www.pazarama.com/",
      "not": "Kürk Mantolu Madonna (13.11.2026, 21.4): 7 sn, doğru sonuç; Gündeste'deki yanlış ilanı kanıt kuralı eliyor. Yeniden açıldı (21.5). 22.34 (Ana 43): adresDene yalnız ölçüm (sayfada 2. sayfa bağlantısı yok; iPad 22.33 teşhisi); sonuç kural değildir.",
      "sonucKalip": "Toplam\\s*\\d[\\d.]*\\s*/\\s*(\\d[\\d.]*)\\s*ürün|(?:^|\\n)\\s*(\\d[\\d.]*)\\s*Ürün\\s*(?:\\n|$)",
      "kaydirOku": 3,
      "not45": "22.35 (Ana 45, K9/K12): adres denemesi kaldırıldı (&page=2 ana sayfaya yönleniyor, iPad 22.34). Sayı kalıbı \"Toplam 2 / 2 ürün\", \"137 Ürün\". Sonraki sayfa yolu KANITLANMADI; aynı sayfa en çok 3 kez aşağı kaydırılır, yeni kart gelirse okunur, sonuç kapsam satırında (kaydırma: a → b ürün). Buluttan 403."
    },
    {
      "id": "letgo",
      "ad": "Letgo",
      "tur": "ikinciel",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.letgo.com/arama?query_text={q}"
      ],
      "ana": "https://www.letgo.com/",
      "stokSayfasi": false,
      "yokTumMetin": true,
      "sayfaTikla": true,
      "dahaFazla": "Daha Fazla Yükle",
      "kartEnCok": 360,
      "not93": "22.93 (Ana 94): site kart düzenini değiştirdi; kartın ilk <p>'si artık başlık, fiyat en altta (.mt-auto p), şehir p.text-secondary-600 içinde. .mt-auto p olmayan (eski düzen) kartta eskisi gibi ilk p okunur; yoksa başlığın sonundaki sayı fiyata yapışıyordu (daha-fazla-sinama). Kanıt [KANITLI Mac canlı sayfa 22.12.2026]: eski kural 0/24, yeni 37/37. iPad'de görülmedi.",
      "notTikla63": "22.63 (Ana 69): sonuçlar 24'er ilanla 'Daha Fazla Yükle' düğmesiyle aynı sayfaya ekleniyor; motor düğme kaybolana kadar basar (sayfaTikla döngüsü: süre bütçesi 40 sn, sayfaUst). Kanıt [KANITLI Mac yerleşik tarayıcı 4.12.2026, Kürk Mantolu Madonna]: 24 → 48 → 50 ilan, sonra düğme yok; motorun 22.62 okuyucusu genişletilmiş sayfada 50/50 okudu, en ucuzlar sitenin ucuzdan sıralı verisiyle aynı (20 · 30 · 30 · 50 · 50 TL). iPad'de görülmedi.",
      "kart": {
        "kap": "[data-item-card], .search-result-card, .search-result-wrapper .grid > div.relative:not([data-item-card]):not(.search-result-card):not(:has([data-item-card], .search-result-card))",
        "ad": "a[href*='/item/'] .sr-only",
        "link": "a[href*='/item/']",
        "fiyat": ".mt-auto p, :scope:not(:has(.mt-auto p)) p",
        "sehir": "p.text-secondary-600, .text-secondary-600 span"
      },
      "not": "Kişiden ikinci el ilan. 21.5 iPad (Kürk Mantolu Madonna): 24 kart, 24 ilgili, şehir okundu, 5 sn. Fatih'in kararıyla açıldı (21.6). Bilinenler: ilan sayfasında stok bilgisi yok (yayındaki ilan var sayılır; satılmış ilan listede kalıyor mu bilinmiyor); kargo/elden kartta yazmıyor; adında iki kitap adı geçen ilan takım sayılmıyor. Arayüzde 'kişiden ilan · şehir' etiketiyle ayrı gösterilecek. 22.21: yokTumMetin — boş sonuç sayfasında 'sonuç bulunamadı' yazısı ilk 15.000 harfte bulunamadı (Şeyh Bedreddin Destanı, 22.15/22.18/22.20 ÇALIŞMADI); ürün hiç yoksa sayfanın tamamına bakılır. 22.34 (Ana 43): sonucKalip 'aramanızda N ilan bulundu' (23 = okunan 23, 11 = 11; sayfalama yok). Kanıt: iPad 22.33 kapsam teşhisi 21.11.2026 06:34/06:36 (2. sayfa bağlantısı gerçek sayfada görüldü ve yeni ilan verdi).",
      "sonucKalip": "aramanızda\\s*(\\d[\\d.]*)\\s*ilan bulundu",
      "not97": "22.97 (Ana 100): site .search-result-wrapper kabını kaldırdı; yeni kap [data-item-card], .search-result-card. Eski kap yedek: yalnız içinde ya da kendisinde yeni işaret olmayan kutu sayılır. Kanıt [KANITLI Mac yerleşik tarayıcı 23.12.2026]: Sefiller 40/40, Nutuk 24/24 ilk sayfa. iPad'de görülmedi."
    },
    {
      "id": "n11",
      "kart": {
        "kap": "a.product-item",
        "ad": ".product-item-title",
        "fiyat": ".price-currency",
        "fiyatSart": true
      },
      "toplu": {
        "boy": 20,
        "ust": 40,
        "toplam": "totalCount\"\\s*:\\s*(\\d+)",
        "varYazi": "için sonuçları listeledik"
      },
      "not95": "22.95 (Ana 96): kart kuralı (genel okuyucu 20 karttan 2'sini kaçırıyordu); fiyat .price-currency = kartın ödenen fiyatı (SEPETTE varsa sepet fiyatı, .old-price okunmaz). Sayı sayfa kodundaki ilk totalCount. Liste bitince site başka aramanın ürünlerini gösterir ve 'için sonuçları listeledik' yazmaz. Kanıt [KANITLI Mac yerleşik tarayıcı 23.12.2026]: Nutuk 163 = 8×20+3, Sefiller 81 = 4×20+1. iPad'de görülmedi.",
      "ad": "n11 (mağazalar)",
      "tur": "yeni",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.n11.com/arama?q={q}"
      ],
      "ana": "https://www.n11.com/",
      "teshis": false,
      "not": "21.7 aday (Fatih sordu, Ana 8): n11 ana sitesinde mağazaların yeni kitap ilanları. 21.8: Fatih onayıyla AÇILDI (n11 Sahaflar Çarşısı da açık kalır; aynı ilan iki yerden gelirse tekrar ayıklanacak). Kart yapısı henüz kuralda yok; teşhis bir tur daha açık kalır, ham kart rapordan alınıp kart kuralı yazılacak. Bulut buradan engelli (Cloudflare), yalnız iPad. 22.34 (Ana 43): adresDene yalnız ölçüm (sayfada 2. sayfa bağlantısı yok; iPad 22.33 teşhisi); sonuç kural değildir.",
      "sayfaEk": "&pg={n}",
      "sayfaEkSurekli": true,
      "not45": "22.35 (Ana 45, K7): iPad 22.34 &pg=2 → Hayvan Çiftliği 20 ürün, 20'si farklı; Kefaret 1 ilgisiz ürün (son sayfadan sonra; artık okunan sayılmaz). Mağaza adı adreste geçen ürün (\"/urun/kitapstore-…\") artık okunur.",
      "markaOnde": true,
      "notMarka": "22.36 (Ana 47): başlık 'marka/yayınevi + kitap adı' biçiminde gelir [KANITLI: iPad 22.34/22.35 raporlarındaki ilan adları, örn. 'Yediveren Hayvan Çiftliği', 'Genel Markalar Hayvan Çiftliği', 'Sipariskitap Kürk Mantolu Madonna']. Bağlaçsız 1–2 sözcüklük önek 'başka başlık' kanıtı sayılmaz (motor onekSinifla, zayıf sınıf).",
      "urunYazarKalip": "(?:^| )Yazar(?= |:)(?! Hakk) *:? *([^:]{2,60}?)(?= (?:Sayfa Sayısı|Yayın Tarihi|Yayın Yılı|Yayın Dili|Yayınevi|Kitap Türü|Basım|Çevirmen|Dil|Kapak|Boyut|Ebat|Barkod|ISBN|Marka|Hamur|Cilt|Kağıt|Orijinal Dil|Garanti|Stok|Kategori)(?: |:|$)|$)",
      "urunYazarDuz": true,
      "notKalip53": "22.53 (Ana 63): iPad 22.52 tanısı: n11 ürün sayfasının özellik satırında 'Yayın Tarihi 2020 Yazar Sabahattin Ali Sayfa Sayısı 220' (3/3 ürün sayfası; iki nokta yok). Kalıp düz metne uygulanır; 'Yazar Hakkında' ve 'Yazarın' alınmaz. iPad'de görülmedi."
    },
    {
      "id": "n11sahaf",
      "ad": "n11 Sahaflar Çarşısı",
      "tur": "sahaf",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.n11.com/kitap/sahaflar-carsisi?q={q}"
      ],
      "ana": "https://www.n11.com/",
      "not": "Fatih şans verilsin dedi; 21.6'da açıldı. 21.5 iPad (Kürk Mantolu Madonna): 3 ilan, 7 sn, fiyat okundu, stok kontrolü çalıştı. Kanıtlanmayan: üç ilan da tam 990 TL ve yorumsuz (gerçek fiyat mı, yer tutucu mu?). Asıl değeri başka yerde olmayan kitapta sınanacak.",
      "kondisyonKartta": false,
      "kart": {
        "kap": "a.product-item",
        "ad": ".product-item-title",
        "fiyat": ".price-currency",
        "fiyatSart": true
      },
      "toplu": {
        "boy": 20,
        "ust": 20,
        "toplam": "totalCount\"\\s*:\\s*(\\d+)",
        "varYazi": "için sonuçları listeledik"
      },
      "sonucKod": {
        "kalip": "totalCount\\\\?\"\\s*:\\s*(\\d+)",
        "sart": "için sonuçları listeledik"
      },
      "sayfaEk": "&pg={n}",
      "sayfaEkSurekli": true,
      "not97": "22.97 (Ana 100): n11 ile aynı yapı; sayı sayfa kodunda (Nutuk totalCount 11 = 11 kart), &pg=2 yeni sayfa veriyor (tarih: 115 ürün, 2. sayfa 20 kart). Kanıt [KANITLI Mac yerleşik tarayıcı 23.12.2026]. iPad'de görülmedi."
    },
    {
      "id": "sahafpazar",
      "yazarKartMetni": true,
      "ad": "SahafPazar",
      "tur": "sahaf",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.sahafpazar.com/arama?q={q}"
      ],
      "ana": "https://www.sahafpazar.com/",
      "not": "Kart kuralı gerçek sayfada doğrulandı (Kürk Mantolu Madonna, 21.4). Açıldı (21.5). Sonuçlar birden çok sayfa: 22.33'ten itibaren sayfa bağlantısıyla sonuna kadar okunur (istek ve süre sınırıyla).",
      "kart": {
        "kap": "article.sp-pcard",
        "ad": ".sp-pcard__title",
        "fiyat": ".sp-pcard__price",
        "kondisyon": ".sp-pcard__cond",
        "satici": ".sp-pcard__vendor"
      },
      "teshis": false,
      "sayfaBag": "/arama\\?[^#]*\\bpage=(\\d+)",
      "sayfaEk": "&page={n}"
    },
    {
      "id": "sahafta",
      "ad": "Sahafta",
      "tur": "sahaf",
      "acik": true,
      "durum": "calisan",
      "url": [
        "https://www.sahafta.com/ara?q={q}"
      ],
      "ana": "https://www.sahafta.com/",
      "not": "Kart kuralı gerçek sayfada doğrulandı (Kürk Mantolu Madonna, 21.4: 3 ilan, kondisyon okundu). Açıldı (21.5). 21.7: ürün sayfasında takip düğmesi \"Gelince Haber Ver\" her zaman \"Sepete Ekle\"den önce yazıyor; motor satıştaki ilanları stokta yok sanıp gizliyordu (bulut, gerçek site, 13.11.2026: 3 ilanın 3ü). stokVar kuralı eklendi. Site sahafta.com adresine yönlendiriyor. 22.34 (Ana 43): sayfa önce boş hâliyle (\"0 sonuç · Sonuç bulunamadı\") gelir, ilanlar sitenin koduyla yüklenir; \"sonuç yok\" yalnız sayfanın kodu devreye girince (React işareti, hazirReact) ve \"Aranıyor\" kalkınca kabul edilir. Sitenin yazdığı sayı üst kutudan (.e-ara-meta b; yalnız sonuç varken görünür). Kanıt: gerçek sayfa ve sitenin kendi kodu, bulut Chrome, 21.11.2026. Kart yazarı .author (sitenin kodunda ayrı alan; 22.34).",
      "kart": {
        "kap": "a.e-book",
        "ad": ".title",
        "fiyat": ".price",
        "kondisyon": ".e-badge-cond",
        "yazar": ".author"
      },
      "stokVar": "[1-9]\\d* sahafta var|son \\d+ adet",
      "sayfaTikla": true,
      "hazirReact": "input[name=q]",
      "yukleniyor": "Aranıyor",
      "yukleniyorSec": ".e-ara-toolbar .left",
      "sonucSec": ".e-ara-meta b",
      "eserSayfasi": true,
      "eserParalel": 2,
      "not45": "22.35 (Ana 45, S-d, YÖN KARARI 3 A): her eser kartının sayfası açılır, \"Satan sahaflar\" tablosunun her satırı ayrı ilan (sahaf, kondisyon, kargo, fiyat, ?v= ilan bağlantısı). Bulut 21.11 Hayvan Çiftliği: 4 kart → 2 eser sayfası → 3 ilan. Typesense KULLANILMAZ.",
      "yazarYedek": "https://sahafta.com/yazar/{yazar}",
      "not52": "22.41 (Ana 52): arama servisi (arama.sahafta.com) 21.11 14:50'den 22.11 12:30'a kadar yanıt vermedi [KANITLI Mac]; hata sürerse ve yazar girildiyse yazar sayfası /yazar/<ad> okunur (sunucudan gelir, servisten bağımsız). Kapsam EKSİK OLABİLİR (yalnız bu yazım)."
    },
    {
      "id": "dostkitabevi",
      "hafifYol": {
        "bos": "https://dostkitabevi.com/robots.txt",
        "iz": "footer-powered",
        "sureMs": 25000
      },
      "not94": "22.94 (Ana 95): hafifYol — sekmede robots.txt açılır, arama sayfası oradan metin olarak istenir, gizli yazar listesi/betik/resim/stil bağlantısı atılıp aynı sekmede kurulur (2,78 → 0,21 milyon harf). iz: sayfa altındaki sınıf adı; metinde yoksa sayfa yarım inmiştir, kullanılmaz (9/9 kayıtlı sayfada son karttan sonra). Olmazsa eski yol, o da olmazsa ana sayfa kutusu. Neden: iPad'de 30 turun 14'ünde ilk sayfa takıldı; Mac'te 6/6 kesintisiz. iPad'de görülmedi.",
      "not92": "22.92 (Ana 94): arama adresine &pagesize=90 (sitenin kendi seçeneği: 30/60/90). Neden: her sayfa 2,6 MB, ≈%95'i gizli yazar listesi; Nutuk 3 sayfa yerine 1 sayfada. Kanıt: Mac curl 21.12.2026, 67/67 aynı ürün ve fiyat; roman 90+90, örtüşme 0 (sinama-kayitlari/mac-ana94). iPad'de görülmedi.",
      "not93": "22.93 (Ana 94): yuklenmeTekrar KALDIRILDI. O kural takılan ilk sayfayı bekletip ana sayfa kutusu yolunu kapatıyordu: iPad 22.92 iki aramada 0 ilan. Eski yolla 11 takılmanın 10'unda ilan gelmişti (iPad 22.78–22.90). iPad'de görülmedi.",
      "acilisOlcMs": 8000,
      "not91": "22.91 (Ana 93): yuklenmeTekrar — arama sayfası bekleme bitince hâlâ yükleniyorsa (durum complete değil, kap 0, ürün 0) aynı sekme en çok 40 sn daha beklenir (süre sınırına 45 sn kalana kadar; sayfa yeniden açılmaz); yine yüklenmezse ana sayfa yolu atlanır. acilisOlcMs 8000 — açılış ölçümü 3 sn içinde gelmeyince «ölçüm yok» yazılıyordu (iPad 22.90 1. tur, iki aramada). Kanıt: iPad 22.90 Nutuk 1. tur 0 ilan (loading, metin 2434) ↔ 2. tur 63 ilan; Mac curl 21.12 ilk bayt 9–15 sn. iPad'de görülmedi.",
      "sayfaSure": 65,
      "sure": 120,
      "not90": "22.90 (Ana 91): sayfa bütçesi 40→65 sn, site süre sınırı 90→120 sn (yalnız Dost; denetçi: yanıtsız sayfa çifti ≈45 sn ister, sınır ile bütçe farkı ≥55 olmalı). Neden: Dost sunucusu her sayfada 8–12 sn bekliyor, sayfalar 2,6 MB [KANITLI Mac curl 21.12.2026: sıralı 12,2 / 8,7 / 8,7 sn; üçü birden ≈14–15 sn]; iPad 22.89 Nutuk'ta ilk sayfa ≈45 sn sürüp 40 sn'lik bütçeyi bitiriyor, 2.–3. sayfa hiç açılmıyor (26 ürün, EKSİK) [KANITLI iPad iki tur]. Etkisi 22.87 Nutuk iPad'de Dost 2. sayfası 20+10 sn sonra hâlâ yükleniyordu: sayfalar 30 sn içinde yüklenmezse 3 sayfa okunmaz. iPad'de görülmedi; beklenen: 3 sayfa, toplam ≈70–85 sn [TAHMİN].",
      "ad": "Dost Kitabevi",
      "tur": "yeni",
      "acik": true,
      "durum": "duzeltiliyor",
      "url": [
        "https://dostkitabevi.com/search?q={q}&pagesize=90"
      ],
      "ana": "https://dostkitabevi.com/",
      "kart": {
        "kap": "article.product-item",
        "ad": "h2.product-title a",
        "link": "h2.product-title a",
        "fiyat": ".prices",
        "yazar": ".product-box-authors"
      },
      "sayfaBag": "/search\\?[^#]*\\bpagenumber=(\\d+)",
      "sayfaEk": "&pagenumber={n}",
      "not": "22.33 (Ana 42): eklendi (Fatih 21.11 05:37: 'o da artık bu uygulamada çalışacak bir kaynak site olacak'). Kart kuralı kayıtlı gerçek sayfadan (Hayvan Çiftliği: 16 kart, 16 okunur; 4'ü 'Stokta yok'). Ölçüm 6'daki çift sayım ölçüm betiğinin kendi okuyucusundaydı (aynı kartta görsel ve başlık bağlantısı). Yavaş site: sayfa başına ≈9 sn, ≈2,7 MB [KANITLI iPad Ölçüm 6]. Açık: aynı sonuçta 'Can Dükkan' bez çanta ilanları kitap gibi görünebilir (başlıkta 'çanta' yok, yalnız açıklamada).",
      "yazarAramaYok": true,
      "ciltNumarasizAra": true,
      "not69": "22.69 (Ana 80): numaralı aramada (\"İnce Memed 2\") site \"Kriterlerinize uyan ürün bulunamadı.\" diyor, \"İnce Memed\" aramasında \"İnce Memed - 2\" var [KANITLI Mac curl 6.12.2026]; ilgili ilan yoksa numarasız ad bir kez daha aranır.",
      "not61": "22.44 (Ana 61): yazar girilse de yalnız kitap adı aranır (yazarAramaYok). Yazarlı arama bu sitede sonuç vermiyor: iPad 22.41 ve Mac 27.11 raporlarında Hayvan Çiftliği ve Kefaret için her seferinde \"yalnız ad\" sayfası tutuldu; Mac Kürk (yazarsız) raporunda ad araması ilgili ilanları buldu (Dost 7, Pandora 57). Yazar denetimi kart yazısından sürer. Dost sunucusu her aramada ≈10–11 sn bekliyor; bir arama eksilince o kadar kısalır [TAHMİN, ölçülecek]."
    }
  ],
  "cikarilanlar": [
    {
      "id": "sahafcom",
      "ad": "sahaf.com",
      "tarih": "2026-11-13",
      "neden": "iPad sınamasında 500 Internal Server Error; arama adresi tahmindi; site otomatik okumaya kapalı (robots). Doğru arama adresi bulunamadı."
    },
    {
      "id": "kolekton",
      "ad": "Kolekton",
      "tarih": "2026-11-13",
      "neden": "Yeni açılmış ('ilk rafları diziliyor'); Gündeste için 0 kitap. Birkaç ay sonra yeniden bakılır. Adres: kolekton.com/search?q="
    }
  ],
  "normaller": {
    "not": "22.44 (Ana 61): üç sabit kitapta site başına normal sonuç (durum listesi, ilgili ilan sayısı, en uzun süre). Rapor sonunda yalnız bunlardan sapan siteler listelenir (ilgili normalin yarısından az / iki katından çok, durum listede yok, süre normalin iki katını ve +25 sn yi aşıyor). Normal kanıt değildir; yalnız sapmayı göstermek için ölçüdür. Son güncelleme: iPad 22.44 turu (27.11.2026, Ana 62); Letgo normali iPad ÇALIŞMADI dediği için güncellenmedi. 22.65 (Ana 72): yazarlı Kürk normali eklendi ve Hayvan ilgili sayıları iPad 22.64 turundan yenilendi (Kitapyurdu &page, Hepsiburada/Trendyol ucuz uç davranışı değişmişti; iPad 22.64 Kürk'te Akakçe yanlış alarmı: yazarsız normalle karşılaştırma). 22.91 (Ana 93): Nutuk ve Sefiller normalleri eklendi (iPad 22.90; Nutuk yalnız 2. turdan: 1. turda Dost ÇALIŞMADI ve D&R EKSİK idi, hata normal sayılmasın). 22.99 (Ana 102): 1–2 ilanlı sitelerde ÇALIŞTI da normal (kapsamı TAM ve en ucuzunun stoğu görülmüş site artık KISMEN yazılmıyor). 23.3 (Ana 108): D&R'ın yeni okuma yolu (23.2, fiyat sırasıyla) için normaller iPad 23.2 turundan: Nutuk ilgili 74 (süre yazılmadı: 49 sn eski yolun ve yavaş bağlantının süresiydi), Sefiller ilgili 24, süre 13 sn.",
    "kitaplar": {
      "nutuk|mustafa kemal atatürk": {
        "kaynak": "iPad 22.97 (24.12.2026, Ana 100) · D&R: ilgili iPad 23.2 (25.12.2026, Ana 107), süre 22 sn iPad 23.3 (25.12.2026, Ana 109; tek ölçüm, hızlı bağlantı)",
        "siteler": {
          "kitapyurdu": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 61,
            "sure": 19
          },
          "bkm": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 171,
            "sure": 46
          },
          "dr": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 74,
            "sure": 22
          },
          "amazon": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 29,
            "sure": 19
          },
          "hepsiburada": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 208,
            "sure": 66
          },
          "halk": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 9,
            "sure": 7
          },
          "akakce": {
            "renk": [
              "ÇALIŞTI",
              "KISMEN"
            ],
            "ilgili": 136,
            "sure": 20
          },
          "trendyol": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 1043,
            "sure": 33
          },
          "pandora": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 80,
            "sure": 7
          },
          "kitapsec": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 61,
            "sure": 18
          },
          "letgo": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 30,
            "sure": 26
          },
          "n11": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 136,
            "sure": 33
          },
          "n11sahaf": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 11,
            "sure": 12
          },
          "sahafpazar": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 19,
            "sure": 20
          },
          "sahafta": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 11,
            "sure": 21
          },
          "dostkitabevi": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 26,
            "sure": 17
          }
        }
      },
      "sefiller|victor hugo": {
        "kaynak": "iPad 22.97 (24.12.2026, Ana 100) · D&R: iPad 23.2 (25.12.2026, Ana 107)",
        "siteler": {
          "kitapyurdu": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 27,
            "sure": 19
          },
          "bkm": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 63,
            "sure": 24
          },
          "dr": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 24,
            "sure": 13
          },
          "amazon": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 22,
            "sure": 21
          },
          "hepsiburada": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 194,
            "sure": 61
          },
          "akakce": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 46,
            "sure": 13
          },
          "trendyol": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 190,
            "sure": 39
          },
          "pandora": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 21,
            "sure": 12
          },
          "kitapsec": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 35,
            "sure": 19
          },
          "letgo": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 26,
            "sure": 8
          },
          "n11": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 46,
            "sure": 21
          },
          "sahafta": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 13,
            "sure": 21
          },
          "dostkitabevi": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 7,
            "sure": 17
          },
          "halk": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 7
          },
          "n11sahaf": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 2,
            "sure": 9
          },
          "sahafpazar": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 2,
            "sure": 17
          }
        }
      },
      "hayvan çiftliği|george orwell": {
        "kaynak": "iPad 22.64 (5.12.2026 01:15, iPadOS 27.2.1; Ana 72) ilgili sayıları · durum ve süre: 22.64 ile önceki iPad 22.44 (27.11) / 22.41 (22.11) ve Mac Chromium 22.43–22.44 birleşik (süre en uzunu)",
        "siteler": {
          "kitapyurdu": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 22,
            "sure": 46
          },
          "bkm": {
            "renk": [
              "ÇALIŞTI",
              "KISMEN"
            ],
            "ilgili": 117,
            "sure": 48
          },
          "dr": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 46,
            "sure": 38
          },
          "amazon": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 37,
            "sure": 22
          },
          "hepsiburada": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 220,
            "sure": 62
          },
          "halk": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 4,
            "sure": 7
          },
          "akakce": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 30,
            "sure": 41
          },
          "trendyol": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 210,
            "sure": 48
          },
          "pandora": {
            "renk": [
              "ÇALIŞTI",
              "KISMEN"
            ],
            "ilgili": 61,
            "sure": 41
          },
          "kitapsec": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 62,
            "sure": 21
          },
          "letgo": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 18,
            "sure": 9
          },
          "n11": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 86,
            "sure": 43
          },
          "sahafta": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 3,
            "sure": 26
          },
          "dostkitabevi": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 16,
            "sure": 68
          },
          "n11sahaf": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 9
          },
          "sahafpazar": {
            "renk": [
              "GÖRÜNMÜYOR"
            ],
            "ilgili": 0,
            "sure": 19
          }
        }
      },
      "kefaret|ian mcewan": {
        "kaynak": "iPad 22.44 (27.11.2026 19:28–19:35, iPadOS 27.2.1) + önceki: iPad 22.41 (22.11) + Mac Chromium 22.43 ve 22.44 (27.11) · Letgo normali değişmedi (iPad 22.44'te ÇALIŞMADI, normal sayılmadı)",
        "siteler": {
          "hepsiburada": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 18,
            "sure": 9
          },
          "n11": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 3,
            "sure": 16
          },
          "kitapyurdu": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 18
          },
          "bkm": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 26
          },
          "dr": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 10
          },
          "amazon": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 23
          },
          "halk": {
            "renk": [
              "SONUÇ YOK"
            ],
            "ilgili": 0,
            "sure": 11
          },
          "akakce": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 12
          },
          "trendyol": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 2,
            "sure": 18
          },
          "pandora": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 36
          },
          "kitapsec": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 6
          },
          "letgo": {
            "renk": [
              "GÖRÜNMÜYOR"
            ],
            "ilgili": 0,
            "sure": 23
          },
          "n11sahaf": {
            "renk": [
              "SONUÇ YOK"
            ],
            "ilgili": 0,
            "sure": 14
          },
          "sahafpazar": {
            "renk": [
              "SONUÇ YOK"
            ],
            "ilgili": 0,
            "sure": 15
          },
          "sahafta": {
            "renk": [
              "GÖRÜNMÜYOR"
            ],
            "ilgili": 0,
            "sure": 23
          },
          "dostkitabevi": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 34
          }
        }
      },
      "kürk mantolu madonna|": {
        "kaynak": "iPad 22.44 (27.11.2026 19:28–19:35, iPadOS 27.2.1) + önceki: Mac Chromium 22.43 ve 22.44 (27.11); iPad değeri yok · Letgo normali değişmedi (iPad 22.44'te ÇALIŞMADI, normal sayılmadı)",
        "siteler": {
          "kitapyurdu": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 25,
            "sure": 19
          },
          "dr": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 43,
            "sure": 19
          },
          "amazon": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 35,
            "sure": 19
          },
          "hepsiburada": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 198,
            "sure": 45
          },
          "halk": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 6,
            "sure": 7
          },
          "akakce": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 115,
            "sure": 50
          },
          "trendyol": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 422,
            "sure": 34
          },
          "kitapsec": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 51,
            "sure": 11
          },
          "letgo": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 23,
            "sure": 4
          },
          "n11": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 239,
            "sure": 44
          },
          "n11sahaf": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 3,
            "sure": 8
          },
          "sahafta": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 3,
            "sure": 12
          },
          "dostkitabevi": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 7,
            "sure": 23
          },
          "bkm": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 120,
            "sure": 48
          },
          "pandora": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 56,
            "sure": 24
          },
          "sahafpazar": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 17
          }
        }
      },
      "kürk mantolu madonna|sabahattin ali": {
        "kaynak": "iPad 22.64 (5.12.2026 01:12, iPadOS 27.2.1, yazarlı arama; Ana 72). Yazarsız normal ('kürk mantolu madonna|') yazarsız aramalar için kalır",
        "siteler": {
          "kitapyurdu": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 20,
            "sure": 66
          },
          "bkm": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 119,
            "sure": 45
          },
          "dr": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 42,
            "sure": 33
          },
          "amazon": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 31,
            "sure": 19
          },
          "hepsiburada": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 201,
            "sure": 56
          },
          "halk": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 6,
            "sure": 7
          },
          "akakce": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 41,
            "sure": 56
          },
          "trendyol": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 371,
            "sure": 43
          },
          "pandora": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 57,
            "sure": 24
          },
          "kitapsec": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 49,
            "sure": 14
          },
          "letgo": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 37,
            "sure": 11
          },
          "n11": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 216,
            "sure": 53
          },
          "n11sahaf": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 3,
            "sure": 11
          },
          "sahafpazar": {
            "renk": [
              "KISMEN",
              "ÇALIŞTI"
            ],
            "ilgili": 1,
            "sure": 17
          },
          "sahafta": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 3,
            "sure": 20
          },
          "dostkitabevi": {
            "renk": [
              "ÇALIŞTI"
            ],
            "ilgili": 8,
            "sure": 20
          }
        }
      }
    }
  }
};

// =====================================================================
// Kitap Fiyat — ARAMA MOTORU · motor sürümü 21
// Kitap adını sitelerde arar; fiyatı, stoğu ve eşleşmeyi denetler; sonuçları ve sınama raporunu üretir.
// Ekrandan (arayüzden) ve cihazdan bağımsızdır: iPad'de Scriptable, Android'de uygulama kabuğu aynı motoru kullanır.
//
// KULLANIM
//   const motor = MotorKur(T, KURAL);
//   const sonuclar = await motor.siteleriSina("Gündeste", { bildir: r => { /* her site bitince */ } });
//   const metin = motor.raporMetni(sorgu, sonuclar, sureSn, cihazYazisi);
//
// KURAL: kurallar.json içeriği ({ surum, ayarlar, kitapDisi, siteler }).
//
// T — TARAYICI SÖZLEŞMESİ (her cihaz kendi kabuğunda bunu sağlar):
//   T.yeni()      → görünmez yeni bir sekme döndürür: { ac(url), calistir(jsIfadesi), kapat() }
//     ac(url)            : Promise. Sayfa yüklenince çözülür; açılamazsa hata verir (reject).
//     calistir(ifade)    : Promise. Verilen JavaScript ifadesini sayfanın içinde çalıştırır ve sonucunu
//                          (JSON'a çevrilebilir düz nesne/metin/sayı) döndürür. Sayfa değişirken hata verebilir.
//     kapat()            : Sekmeyi kapatır, belleği boşaltır. Kapalı sekmeye sonra çağrı gelmez.
//   T.bekle(ms)   → Promise; ms milisaniye sonra çözülür.
//   T.baglanti()  → (İSTEĞE BAĞLI, 22.24) Promise<{ durum, ms, ayrinti }>. Cihazın internete çıkıp çıkamadığını yoklar:
//                   iki bağımsız küçük adres (https://www.google.com/generate_204 → 204 beklenir; https://captive.apple.com/hotspot-detect.html
//                   → içinde "Success" beklenir). Biri beklendiği gibi yanıtlarsa "var"; ikisi de hata verirse "yok"; yanıt gelip
//                   beklenen gibi değilse "portal" (Wi-Fi giriş sayfası vb.). ms: yoklamanın süresi. Android'de ConnectivityManager
//                   (NET_CAPABILITY_VALIDATED) bilgisi "ayrinti"ye eklenebilir. Yoksa motor yalnız sayfa hata kodlarına bakar.
//   T.yazilar     → (İSTEĞE BAĞLI, 23.4) { kapatAc, disTarayici }: cihaza özgü iki yazı. kapatAc: oturum uyarısındaki "uygulamayı kapatıp açın" cümleleri;
//                   disTarayici: sonuç sayfasında "kutuya dokununca site tarayıcıda açılır" cümlesi. Verilmeyen için iPad (Scriptable / Safari) yazısı kalır.
//   Sayfaların cihazın KENDİ internetiyle, gerçek bir tarayıcı motoruyla (iPad: WKWebView, Android: Chrome WebView)
//   açılması şarttır; siteler sunucudan gelen istekleri engelliyor.
//
// Not: Aşağıdaki gövde sürüm 20'den taşındı; girinti bilerek değiştirilmedi (satırlar sürüm 20 ile karşılaştırılabilsin).
// =====================================================================
function MotorKur(T, KURAL) {
const MOTOR_SURUMU = "23.6";
const AYAR = KURAL.ayarlar || {};
// 23.4 (Ana 110) · KARAR ANAHTARLARI: K1–K8'i Claude önerdi, Fatih 25.12.2026'da ayrıntısını tam anlamadan onayladı ve her birinin tek başına geri alınabilmesini istedi.
// Birini kapatmak için burada true yerine false yazılır (ya da kurallar.json ayarlar.kararlar: { "K1": false }); kapalı karar 23.3'teki davranışa döner, ötekiler etkilenmez.
const KARAR = Object.assign({ K1: true, K2: true, K3: true, K4: true, K5: true, K6: true, K7: true, K8: true, K10: true }, AYAR.kararlar || {});
const yeniYazi = () => Object.keys(KARAR).some(a => KARAR[a]); // 23.6: rapora eklenen yeni bilgi yazıları bütün kararlar kapalıyken yazılmaz (23.3 raporuyla satır satır karşılaştırma bozulmasın: ana112-denetci-kapali)
const SITE_SURE_SINIRI = AYAR.siteSureSiniri || 90; // saniye; her site için en çok süre (kural kendi "sure" değerini taşıyabilir)
const YAVAS_ESIK = AYAR.yavasEsik || 45; // saniye; süre bitmese de bunu aşan site "yavaş" diye işaretlenir
const STOK_DENEME = AYAR.stokDeneme || 3; // sürüm 21: en ucuzdan başlayarak stoğu denetlenecek en çok ürün sayfası
const STOK_SIRA_UST = AYAR.stokSiraUst || 12; // 22.78: sıralama sonrası stok denetiminde açılacak en çok ürün sayfası (kısa baskı çıkanlar dahil)
const SURUM = MOTOR_SURUMU + " · kurallar " + (KURAL.surum || "?");

// Her site kaydına (r) ait açık sekmeler; site bitince ya da süre dolunca kapatılır.
const acikSekmeler = new Map();
// Süresi dolup kapatılan site kayıtları: arkada süren iş bunlar için yeni sekme açarsa sekme hemen kapatılır (bellek sızmasın).
const kapananlar = new WeakSet();
let sekmeSayac = 0; // 22.45: bu çalıştırmada açılan tarayıcı sekmesi sayısı (yalnız rapor teşhisi: oturum bozulması sekme sayısıyla ilişkili mi?)
// 23.4 (Avcı 4) · YANIT VERMEYEN SEKME: betiğe hiç yanıt vermeyen sekme siteyi süre sınırına (90/120 sn) kadar boş tutuyordu. Sınır TEK YERDE: yeniSekme'nin verdiği sekmenin calistir'ı.
// 25 sn: 22.72'nin en az 20 sn payından uzun; depodaki iPad raporlarında ilk kart en geç 14,6. sn'de, tek geç yanıt 26. sn'de 0 ürünle geldi (ipad-ana88/normal-22-88-nutuk.txt).
// Kesilen çağrı hata verir (çağıranların hepsi hatayı zaten yakalıyor); geç gelen sonucu kullanılmaz ama sekmenin düzeldiğini gösterir. Üst üste 2 kesikten sonra (ikincisi 5 sn bekler) o sekmeye
// yeniden sorulmaz; sekme herhangi bir çağrıya yanıt verirse ya da yeni sayfa açarsa sayaç sıfırlanır. Kapatılan sekmenin askıdaki çağrısı KESİLMEZ (23.3 gibi askıda kalır): bırakılmış iş arkada uyanıp yeni sayfa açmasın.
// sonucBekle kendi sınırını kullanır ("sınırsız" ister), 22.72'deki davranışı ve geç yanıt ölçümü aynen sürer. Ek istek, yeni sekme yok.
const SEKME_YANIT_MS = AYAR.sekmeYanitMs || 25000, SEKME_YANIT_TEKRAR_MS = 5000, SEKME_YANITSIZ = "sekme betiğe yanıt vermedi";
const SEKME_ISI = { urunSayfasiniOku: "ürün sayfası (stok)", kisaltmaOku: "ürün sayfası (sayfa sayısı)", teklifListesiOku: "teklif listesi", urunYazariOku: "ürün sayfası (yazar)", adresYazimOku: "ürün sayfası (adres doğrulama)", urunSayfaTani: "ürün sayfası (tanı)",
  eserSaticilari: "eser sayfası", yazarSayfasiOku: "yazar sayfası", aramaKutusunaYaz: "ana sayfa kutusu", sayfaBaglari: "sayfa bağlantıları", sonSayfaNo: "sayfa numaraları", sayfayaGec: "sonraki sayfa düğmesi", aramaSayfasiniOku: "sonraki kartlar" };
function sekmeSar(s, r) {
  const bekleyen = new Set(); let kapali = false, kesik = 0, neden = "", acilis = 0, url = "", sonYanit = -1, sira = 0, nobetAn = Infinity;
  const kes = c => {
    bekleyen.delete(c);
    const n = SEKME_YANITSIZ + " (" + Math.round((Date.now() - c.t) / 1000) + " sn)";
    if (sonYanit < c.no && acilis === c.acilis) { if (!kesik) neden = n; kesik++; } // sonraki bir çağrıya yanıt geldiyse sekme çalışıyordur: yalnız bu çağrı kaybolmuş
    const ad = (c.ifade.match(/^\(function (\w+)\(/) || [])[1];
    if (r && SEKME_ISI[ad]) { const l = r.sekmeYanitsiz = r.sekmeYanitsiz || [], z = l.find(x => x.ad === ad); if (z) z.n++; else l.push({ ad, sn: Math.round((Date.now() - c.t) / 1000), n: 1 }); if (ad === "eserSaticilari") (r.yanitsizAdres = r.yanitsizAdres || []).push(url); }
    c.red(n);
  };
  // sekme başına tek nöbet: en erken dolacak çağrının anında bakar (çağrı başına zamanlayıcı birikmesin)
  const nobet = (an, bos) => {
    const t = Date.now(); nobetAn = an;
    bekle(Math.max(0, an - t)).then(() => {
      if (nobetAn !== an) return; // daha erken bir nöbet kuruldu
      nobetAn = Infinity;
      if (kapali) return;
      const simdi = Date.now(); [...bekleyen].filter(c => c.son <= simdi + 50).forEach(kes);
      const n = simdi - t < (an - t) / 2 ? bos + 1 : 0; // hızlandırılmış saat (sınama): bekle erken döndü; süre gerçekten dolmadan kesilmez, dönüp durulmaz
      if (bekleyen.size && n <= 3) nobet(Math.min(...[...bekleyen].map(c => c.son)), n);
    });
  };
  return {
    ac(adres) { acilis++; kesik = 0; url = String(adres || ""); return s.ac(adres); },
    calistir(ifade, sinirsiz) {
      if (!kapali && !sinirsiz && kesik >= 2) return Promise.reject(neden);
      const no = ++sira, ham = Promise.resolve(s.calistir(ifade)).then(listeBilgiEkle), yanit = () => { if (no > sonYanit) sonYanit = no; kesik = 0; };
      if (kapali || sinirsiz) { ham.then(yanit, yanit); return ham; }
      return new Promise((coz, red) => {
        const t = Date.now(), c = { no, t, son: t + (kesik ? SEKME_YANIT_TEKRAR_MS : SEKME_YANIT_MS), red, acilis, ifade: String(ifade).slice(0, 60) };
        bekleyen.add(c);
        ham.then(v => { bekleyen.delete(c); yanit(); coz(v); }, e => { bekleyen.delete(c); yanit(); red(e); });
        if (c.son < nobetAn) nobet(c.son, 0);
      });
    },
    kapat() { kapali = true; bekleyen.clear(); return s.kapat(); }
  };
}
// 23.6 (H30, H1): arama sayfası kodundaki yayınevi ve dil kartlardan AYRI döner (kart alanları değişmesin); burada, bütün okuma yollarının geçtiği tek yerde, ilanlara eklenir.
function listeBilgiEkle(v) { if (v && v.listeBilgi && Array.isArray(v.items)) { for (const i in v.listeBilgi) if (v.items[i]) { v.items[i].listeMarka = v.listeBilgi[i].p; v.items[i].listeDil = v.listeBilgi[i].d; } delete v.listeBilgi; } return v; }
// Kesilen çağrılar rapora yazılır. Kesilen çağrı «sonraki sayfa var mı» sorusuysa liste sonu kanıtlanmamıştır: TAM yazılmaz (Kural 27).
function sekmeYanitsizSatir(r) { return (r.sekmeYanitsiz || []).length ? " · YANIT VERMEYEN SEKME (23.4): " + r.sekmeYanitsiz.map(x => SEKME_ISI[x.ad] + " " + x.sn + " sn" + (x.n > 1 ? ", " + x.n + " kez" : "")).join("; ") : ""; }
function sekmeListeKesik(r) { return !r.sonBos && (r.sekmeYanitsiz || []).some(x => /^(sayfaBaglari|sayfayaGec|aramaSayfasiniOku)$/.test(x.ad) || (x.ad === "sonSayfaNo" && !r.siteSonSayfa)); }
function yeniSekme(r) {
  const s = sekmeSar(T.yeni(), r);
  sekmeSayac++;
  if (r && kapananlar.has(r)) { try { s.kapat(); } catch (e) { } return s; }
  if (r) { if (!acikSekmeler.has(r)) acikSekmeler.set(r, []); acikSekmeler.get(r).push(s); }
  return s;
}
// 22.79: sahibi kapatmadan YALNIZ şu ana kadar açtığı sekmeleri kapatır (sahip «kapananlar» kümesine girmez; yeni sekme açabilir).
// stokTamamla her ürün sayfasından sonra bunu kullanır: aynı anda açık sekme sayısı sayfa sayısıyla büyümez (denetçi bulgu 1, 22.78).
function sekmeleriBosalt(r) {
  const liste = acikSekmeler.get(r) || [];
  acikSekmeler.delete(r);
  liste.forEach(s => { try { s.kapat(); } catch (e) { } });
}
function sekmeleriKapat(r) {
  kapananlar.add(r);
  const liste = acikSekmeler.get(r) || [];
  acikSekmeler.delete(r);
  liste.forEach(s => { try { s.kapat(); } catch (e) { } });
}

// ---------------------------------------------------------------
// Arama sayfasında çalışır: ürün adı, fiyat ve bağlantıları toplar.
// ---------------------------------------------------------------
function aramaSayfasiniOku(sorgu, tur, kartKural, ek) {
  try {
    function sadeYap(x) { return String(x || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    // 22.41 (Ana 52): kart metninde <style>/<script>/<noscript> yazısı sayılmaz. Pandora kartındaki rozet SVG'sinin stil yazısı
    // (".cls-1 { font-family … }") kart özetinin 200 harfini dolduruyor, yazar adı özete giremiyordu (iPad 22.40: "yazar kartta 0", 304 TL [B]);
    // Halk kartında <noscript> kodu "en ucuzun kartı" satırını boşaltıyordu. Böyle bir iç öğe yoksa eski davranış (textContent) aynen sürer.
    function kartMetni(n) {
      if (!n) return '';
      if (!n.querySelector || !n.querySelector('style,script,noscript')) return n.textContent || '';
      var c = n.cloneNode(true), r = c.querySelectorAll('style,script,noscript');
      for (var ri = 0; ri < r.length; ri++) { if (r[ri].parentNode) r[ri].parentNode.removeChild(r[ri]); }
      return c.textContent || '';
    }
    var arananlar = sadeYap(sorgu).split(/[^a-z0-9]+/).filter(function (w) { return w.length >= 3; });
    var out = { title: document.title || '', url: location.href, blocked: '', priceCount: 0, sonucYazisi: '', sonucSayisi: -1, sonucYok: false, benzerSonuc: false, items: [], tani: { rs: document.readyState || '', uz: -1, kap: -1 } };
    var body = document.body;
    if (!body) return out;
    var txt = body.innerText || '';
    // 22.45 (Ana 63) · OKUMA ANI TANISI (yalnız rapor): sayfa durumu, görünen metin uzunluğu ve kart kuralının kabı. Kap sayımı fiyat bulunmasa da yapılır
    // (eskiden fiyatsız sayfada kap hiç sayılmıyor, rapor yine de "SAYFADA KAP BULUNAMADI" yazıyordu). Okuma sonucunu DEĞİŞTİRMEZ.
    out.tani.uz = txt.length;
    if (kartKural && kartKural.kap) { try { out.tani.kap = body.querySelectorAll(kartKural.kap).length; } catch (e) { out.tani.kap = -2; } }
    var low = (out.title + ' ' + txt.slice(0, 4000)).toLowerCase();
    var marks = ['captcha', 'robot musunuz', 'not a robot', 'just a moment', 'checking your browser',
      'access denied', 'erişim engellendi', 'attention required', 'are you a human', 'unusual traffic',
      'verify you are human', 'güvenlik kontrolü',
      // Sürüm 21.7: Amazon'un otomatik erişim engeli sayfası (bulut, 13.11.2026): "Üzgünüz · İsteğinizi işlemeye çalıştığımızda bir hata oluştu"
      'steğinizi işlemeye çalıştığımızda bir hata'];
    for (var i = 0; i < marks.length; i++) { if (low.indexOf(marks[i]) >= 0) { out.blocked = marks[i]; break; } }
    var tek = /(?<![\d%.,])(\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?)\s*(?:TL|₺)|₺\s*(\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?)/i;
    var hepsi = /(?<![\d%.,])\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?\s*(?:TL|₺)|₺\s*\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?/gi;
    var genel = /^(sepete|ekle|incele|detay|satın|hemen al|favori|karşılaştır|haber ver|tümü|daha fazla|hızlı bakış|ücretsiz kargo|kargo|indirim|kampanya|yorum|kağıt kapak|karton kapak|ciltli|ciltsiz|sert kapak|kindle|sesli kitap|e-kitap|diğer formatlar|diğer seçenekler|yeni ve ikinci el|ikinci el|tüm formatlar|daha fazla seçenek|fiyatlar|teslimat|\d[\d,.]* yıldız|5 yıldız|yıldız üzerinden|out of 5|değerlendirme|puan)/i;
    // Türkçe büyük harfler (İ) için önce küçültülür: "İncele" -> "incele"
    function genelMi(x) { return genel.test(String(x).toLocaleLowerCase('tr')); }
    function temiz(x) { return String(x || '').replace(/\s+/g, ' ').trim(); }
    // Sürüm 17: arama sayfasının kendi başlığı ya da sonuç sayısı yazısı kitap adı olamaz.
    // Sürüm 20: sonu "125+ Ürün" ya da "24 ürün" ile biten sayfa başlıkları da (Trendyol) kitap adı değildir.
    function aramaBasligiMi(x) { return /arama sonu[çc]|listelenmektedir|araması|için arama|sonuç bulundu|sonuç listelendi|\d\+?\s*ürün\s*$/.test(String(x).toLocaleLowerCase('tr')); }
    // Sürüm 17: fiyata yapışık indirim oranını ayırır: "%201.599,92 TL" -> "% 1.599,92 TL", "%3645.00 TL" -> "% 45.00 TL"
    // 22.82 (Ana 88): sonda duran yüzde («-14%», «-11%» Trendyol) fiyatın ilk hanesini yemesin: yüzde işaretinden önce RAKAM varsa bu «sonek yüzde»dir, yapışık oran değildir.
    // [KANITLI iPad 22.80/22.81 + ekran kaydı 18.12 10:57]: «-14%628,32 TL» → 8,32 TL, «-11%640 TL» → 40 TL okunuyordu (kartlarda 628,32 TL ve 640 TL).
    // 22.84 (denetçi, 22.80–22.83): «sonek yüzde» yalnız eksi işaretli «-NN%» biçiminde tanınır; kitap adı/yıl/cilt rakamına yapışan «%20» (Fahrenheit 451%20250,00 TL) yapışık oran sayılır.
    var yapisik = /(?<![-−–]\d{1,2})%\s?\d{1,2}(?=[1-9]\d{0,2}(?:[.,]\d{1,3})*\s*(?:TL|₺))/g;
    // Sürüm 20: boşlukla ayrılmış indirim oranı: "% 20 250,00 TL" -> "% 250,00 TL" (aksi halde "20 250,00 TL" tek fiyat sanılırdı)
    var bosluklu = /(?<![-−–]\d{1,2})%\s*\d{1,2}\s+(?=\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?\s*(?:TL|₺))/g;
    // Sürüm 18: ayrıca görünmez/benzer karakterleri sadeleştirir (birleşik harfler, Kiril "х" ve "×" gibi x benzerleri).
    // 22.40 (Ana 51): "%2426,30 TL" iki türlü okunabilir: %24 + 26,30 ya da %2 + 426,30. Eskiden hep ilki seçiliyordu.
    // Hepsiburada kartı "435 TL %2 426,30 TL" yazıyor; yazı birleşince "435 TL%2426,30 TL" oluyor ve 426,30 TL'lik ilan 26,30 TL okunuyordu
    // [KANITLI: Mac'ten kaydedilen gerçek Hepsiburada "Kefaret Ian McEwan" sayfası, 21.11.2026; iPad 22.38'deki 26,30 ve 62,90 TL'nin nedeni].
    // Önünde eski (üstü çizili) fiyat varsa hangi bölmenin hesaba uyduğuna bakılır: eski × (1 − oran) ≈ yeni (±%2, en az 1 TL).
    // Yalnız iki haneli oranda ve yalnız kısa bölme hesaba UYMAZ, uzun bölme UYARSA değişir; eski fiyat yoksa eski davranış.
    function tlSayi(x) { x = String(x).replace(/\s/g, ''); if (x.indexOf(',') >= 0) return parseFloat(x.replace(/\./g, '').replace(',', '.')); if (/\.\d{1,2}$/.test(x)) return parseFloat(x); return parseFloat(x.replace(/\./g, '')); }
    function yuzdeAyir(x) {
      x = x.replace(/([-−–]\d{1,2})%\s*(?=\d)/g, '$1% '); // 22.82/22.84: sonek yüzdeden sonra boşluk (fiyat bütün kalır)
      return x.replace(yapisik, function (m, ofs, tum) {
        var oran = m.replace(/[^\d]/g, '');
        if (oran.length === 2) {
          var sonra = tum.slice(ofs + m.length).match(/^([1-9]\d{0,2}(?:[.,]\d{1,3})*)\s*(?:TL|₺)/);
          var once = tum.slice(Math.max(0, ofs - 40), ofs).match(/(\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?)\s*(?:TL|₺)\s*$/);
          if (sonra && once) {
            var eski = tlSayi(once[1]), kisa = tlSayi(sonra[1]), uzun = tlSayi(oran.slice(1) + sonra[1]);
            var uyar = function (o, f) { return eski > 0 && Math.abs(eski * (1 - o / 100) - f) <= Math.max(1, eski * 0.02); };
            // 23.6 (H23): iki bölme de paya sığıyorsa hesaba DAHA YAKIN olan seçilir: «463,75 TL%9422,01 TL» %94 + 22,01 (sapma 5,82) değil, %9 + 422,01'dir (sapma 0,00) [KANITLI iPad 26.12.2026 kartı + ürün sayfası 422,01]
            var sapma = function (o, f) { return Math.abs(eski * (1 - o / 100) - f); };
            if (uyar(Number(oran[0]), uzun) && (!uyar(Number(oran), kisa) || sapma(Number(oran[0]), uzun) < sapma(Number(oran), kisa))) return '% ' + oran.slice(1);
          }
        }
        return '% ';
      });
    }
    function pcn(x) { return yuzdeAyir(String(x || '').normalize('NFC').replace(/[×хХ✕✖]/g, 'x')).replace(bosluklu, '% '); }
    // Sürüm 21.6: fiyatın ardından gelen etiket sözleri ("10 TL Kupon", "150 TL İndirim", "25 TL kazanç")
    var etiketSozu = /^\s*(kupon|indirim|kazanç|kazan|puan|hediye çeki|para puan|üzeri|ve üzeri)/i;
    function etiketTutariMi(el, t, fiyatYazi) {
      var ard = t.slice(t.indexOf(fiyatYazi) + fiyatYazi.length);
      if (etiketSozu.test(ard)) return true;
      if (ard.replace(/\s/g, '') === '') {
        // Fiyat kutunun sonundaysa: bitişik kutuya (ya da en çok 2 üst elemanın bitişiğine) bak
        var x = el;
        for (var d = 0; d < 3 && x && x !== body; d++) {
          var sonraki = x.nextElementSibling;
          if (sonraki) { var sy = temiz(sonraki.textContent).slice(0, 30); if (sy) return etiketSozu.test(sy); }
          x = x.parentElement;
          if (x && temiz(x.textContent).length > 60) break;
        }
      }
      var once = t.slice(0, t.indexOf(fiyatYazi));
      if (/kupon\s*:?\s*$/i.test(once)) return true;
      if (!once.trim() && el.previousElementSibling && /^\s*kupon\s*:?\s*$/i.test(el.previousElementSibling.textContent || '')) return true;
      return false;
    }
    // Sürüm 21.6: kart kuralıyla okunan fiyat yazısından etiket tutarlarını siler
    var etiketTutari = /(?<![\d%.,])\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?\s*(?:TL|₺)\s*(?:kupon|indirim|[iİ]nd[iİ]r[iİ]m(?![lL])|kazanç|kazan|puan)|kupon\s*:?\s*\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?\s*(?:TL|₺)/gi;
    // Sürüm 17: taksit satırı ("Peşin fiyatına 3 x 533 TL") fiyat değildir.
    var taksitSatiri = /\d\s*[x×]\s*[\d.,]+\s*(?:TL|₺)|peşin fiyat/i;

    // Kartın tamamı tek bağlantıysa (bağlantı yazısında fiyat da varsa) kitap adını kartın içinden bulur:
    // başlık etiketleri, "name/title" sınıfları, title/aria-label, resim açıklaması. Aranan kelimeleri en çok içereni seçer.
    function adBul(a) {
      var adaylar = [a.getAttribute('title'), a.getAttribute('aria-label')];
      var ic = a.querySelectorAll('h1,h2,h3,h4,h5,[itemprop=name],[class*="name"],[class*="Name"],[class*="title"],[class*="Title"],[class*="baslik"],[class*="desc"]');
      for (var i = 0; i < ic.length && i < 30; i++) adaylar.push(ic[i].textContent);
      var img = a.querySelector('img[alt]');
      if (img) adaylar.push(img.getAttribute('alt'));
      // Son çare: kartın içindeki yalın yazılar (içinde başka etiket olmayan kısa metinler)
      var yapraklar = a.querySelectorAll('div,span,p,b,strong,td,li');
      for (var y = 0, n = 0; y < yapraklar.length && n < 40; y++) {
        if (yapraklar[y].children.length) continue;
        n++;
        adaylar.push(yapraklar[y].textContent);
      }
      var enIyiAd = '', enIyiPuan = -1;
      for (var j = 0; j < adaylar.length; j++) {
        var c = temiz(adaylar[j]);
        if (c.length < 4 || c.length > 220 || tek.test(c) || genelMi(c) || aramaBasligiMi(c)) continue;
        var p = Math.min(c.length, 80) / 10, sc = sadeYap(c);
        for (var w = 0; w < arananlar.length; w++) { if (sc.indexOf(arananlar[w]) >= 0) p += 100; }
        if (p > enIyiPuan) { enIyiPuan = p; enIyiAd = c; }
      }
      // Aranan kelimelerden hiçbirini içermeyen yazı (yayınevi, "90 günün en düşük fiyatı" gibi) kitap adı sayılmaz
      if (arananlar.length && enIyiPuan < 100) return '';
      return enIyiAd;
    }
    // Sürüm 17: ad kartın içinden tahmin edildiyse bağlantının kendi kimliği (adres, başlık) bu kitabı doğrulamalı.
    // Doğrulayacak bir şey yoksa (adres yalnız numara) ürün kabul edilir; adres ya da başlık BAŞKA bir kitabı söylüyorsa elenir.
    // Sürüm 21 · 3. dilim: türetilen ad aranan adın KENDİSİYSE (ör. sayfa başlığı "Gündeste") bu ad hiçbir şey kanıtlamaz;
    // o zaman bağlantının adresi ya da başlığı aranan kelimeleri OLUMLU olarak taşımalı. Kanıt yoksa ürün elenir.
    function kanitla(a, turetildi, ad) {
      if (!turetildi || !arananlar.length) return true;
      var tamAyni = sadeYap(ad).replace(/[^a-z0-9]+/g, ' ').trim() === sadeYap(sorgu).replace(/[^a-z0-9]+/g, ' ').trim();
      var kaynak = [];
      var ti = a.getAttribute('title');
      if (ti && ti.length >= 8 && !genelMi(ti)) kaynak.push(ti);
      var al = a.getAttribute('aria-label');
      if (al && al.length >= 8 && !genelMi(al)) kaynak.push(al);
      var yol = a.getAttribute('href') || '';
      yol = yol.split('?')[0].split('#')[0];
      try { yol = decodeURIComponent(yol); } catch (e) { }
      // 22.68 (motor işi 3): â/î/û ve ayrışık (NFD) harfler sözcüğü bölmesin: önce NFC, sonra sade harfe indirilir ("Nâzım" → "nazim", eskiden "N zım").
      var yolYazi = sadeYap(String(yol).normalize ? String(yol).normalize('NFC') : yol).replace(/[^a-z]+/g, ' ').trim();
      if (yolYazi.replace(/\s/g, '').length >= 15) kaynak.push(yolYazi);
      else {
        // 22.40 (Ana 51): adresin bir parçası aranan adın TIPATIP aynısıysa ("/kitap/kefaret/666563") bu, kartın o kitaba gittiğinin kanıtıdır.
        // Eskiden 15 harften kısa adres kanıt sayılmıyor, adı aranan adla aynı kart "kanıtsız" diye yazar denetimine girmeden atılıyordu
        // [KANITLI: Mac'te açılan gerçek Pandora "Kefaret" sayfası 21.11.2026: atılan 6 kartın biri "Kefaret · Ian McEwan · Yapı Kredi · 304,00 TL"; iPad 22.35 raporu].
        var parcalar = yol.split('/');
        for (var pi = 0; pi < parcalar.length; pi++) { var ps = sadeYap(parcalar[pi]).split(/[^a-z]+/).filter(function (w) { return w.length >= 3; }).join(' '); if (ps && ps === arananlar.join(' ')) { kaynak.push(ps); break; } }
      }
      if (!kaynak.length) return !tamAyni;
      var s = sadeYap(kaynak.join(' ')), tut = 0;
      for (var w = 0; w < arananlar.length; w++) { if (s.indexOf(arananlar[w]) >= 0) tut++; }
      return tut >= Math.ceil(arananlar.length * 0.6);
    }
    // Sürüm 22.31: ürün adresinin son parçasında (kitabın adlı adresinde) yayınevinin adı geçebilir:
    // Kitapseç "hayvan-ciftligi-dorlion-yayinevi_urn569342.html", "...-iskele-yayincilik_urn569345.html".
    // Eskiden "yayinevi/yayinci" sözcüğü yüzünden bu kartlar yayınevi sayfası sanılıp atlanıyordu (20 kartın 4'ü).
    // Ürün adresi sayılması için: (1) "yazar/yayınevi/marka" sözcüğü klasör adında ya da sorgu (?…) kısmında GEÇMEZ
    // (/yazar/…, /yayinevi/…, ?publisher=… yine atlanır), (2) son parça aranan kitabın adının en az %60'ını taşır.
    function urunAdresiMi(ah) {
      if (!arananlar.length) return false;
      var yol = String(ah || '').split('#')[0], sk = yol.indexOf('?'), sorguKismi = sk >= 0 ? yol.slice(sk) : '';
      if (sk >= 0) yol = yol.slice(0, sk);
      var parcalar = yol.replace(/\/+$/, '').split('/'), son = parcalar.pop() || '';
      if (/yazar|author|writer|yayinev|yayinci|publisher|marka|brand/i.test(parcalar.join('/') + sorguKismi)) return false;
      try { son = decodeURIComponent(son); } catch (e) { }
      // Tam sözcük eşleşmesi (bağımsız denetim, Ana 38): "Ana" araması "kanat-yayinevi" adresini ürün saymasın.
      var ss = ' ' + sadeYap(son).replace(/[^a-z0-9]+/g, ' ') + ' ', tut = 0;
      for (var w = 0; w < arananlar.length; w++) { if (ss.indexOf(' ' + arananlar[w] + ' ') >= 0) tut++; }
      return tut >= Math.ceil(arananlar.length * 0.6);
    }
    // 22.96 (Ana 98, denetçi 1): sepet/favori/karşılaştır/kategori elemesi sözcüğün İÇİNE de bakıyordu ("des-cart-es", "basket-bol", "karşılaştırma"
    // adlı kitap, sorguda ?filter_name=Descartes): ürün bağlantısı elenince okuyucu komşu kartın bağlantısını ve fiyatını alıyordu. Eski eleme
    // aynen durur; yalnız ürün biçimli ya da aranan kitabın adını taşıyan adres, işlem sözcüğü ayrı bir parça değilse kurtarılır.
    // Yalnız eski kurala takılan adres için çağrılır. true = elenir.
    function islemAdresiMi(ah) {
      var a = String(ah || '').split('#')[0].replace(/([?&](?:q|s|k|query|search|search_query|arama|kelime|filter_name)=)[^&]*/gi, '$1');
      var kesin = /(^|[\/?&=])(sepet|sepetim|basket|cart|add[-_]?(to[-_]?|2)?(cart|basket|wishlist)|(sepete?|favori(lere|ye)?)[-_]?ekle|favori|favoriler|favorilerim|favorilistem|favou?rites?|wishlist|karsilastir|karsilastirma|kategori|kategoriler|category|categories)(\.[a-z]{2,5})?(?=$|[\/?&=])/i;
      var yol = a.split('?')[0].replace(/^https?:\/\/[^\/]+/i, '');
      // adı tek sözcük olan kitap ("/kitap/sepet/123", "/kitap/kategoriler/9"): sözcük adres parçasının tamamı olsa da ürün adresidir (denetçi)
      if (/^\/kitap\/[^\/]+\/\d+(\.html?)?\/?$|^\/[^\/]+\/dp\/[0-9A-Z]{10}(\/|$)/i.test(yol) && !/\/(add[-_]?(to[-_]?|2)?(cart|basket|wishlist)|(sepete?|favori(lere|ye)?)[-_]?ekle)\//i.test(yol)) return false;
      if (kesin.test(a)) return true;
      var urunBicimli = /\/(kitap|urun|products?|book|dp)\/[^\/]|-pm?-[a-z]{0,8}\d|_urn\d+|[-_,](kitap)?\d{3,}(\.html?)?\/?$/i.test(yol)
        && !/katalog|\/(yardim|account|login|uye)|-[kc]-\d+(\.html?)?\/?$|-karsilastirma(\/|$)/i.test(yol);
      return !(urunBicimli || urunAdresiMi(ah));
    }
    function magazaAdresiMi(ah) {
      var MG = /sahaf\d+|magaza|mağaza|satici|satıcı|seller|store|dukkan|dükkan|\/shop\//i;
      var tamA = String(ah || '').split('#')[0], soru = tamA.indexOf('?');
      var yol = (soru >= 0 ? tamA.slice(0, soru) : tamA).replace(/^[a-z][a-z0-9+.-]*:\/\/[^\/]+/i, '').replace(/\/+$/, '');
      var i = yol.lastIndexOf('/'), klasor = i >= 0 ? yol.slice(0, i) : '', son = i >= 0 ? yol.slice(i + 1) : yol;
      if (MG.test(klasor) || (soru >= 0 && MG.test(tamA.slice(soru)))) return true;
      return MG.test(son) && !urunAdresiMi(ah);
    }
    // Sayfanın yazdığı sonuç sayısı ve "sonuç yok" yazısı
    var ilkMetin = txt.slice(0, 6000);
    var ilkKucuk = ilkMetin.toLocaleLowerCase('tr');
    var sm = ilkMetin.match(/(\d[\d.]*)\s*(?:adet\s*)?(?:sonuç|ürün)\s*(?:bulundu|listelendi|listelenmektedir|bulunmaktadır)/i) ||
      ilkMetin.match(/toplam sonuç\s*:?\s*(\d[\d.]*)/i);
    if (sm) { out.sonucYazisi = sm[0].slice(0, 60); out.sonucSayisi = parseInt(sm[1].replace(/\./g, ''), 10); }
    // Sürüm 21.4: "sonuç yok" yazısı daha geniş alanda aranır (BKM'de uzun menü ve çerez yazısı yazıyı ilk 6000 harfin dışına itiyor [TAHMİN]);
    // n11 ("Aradığını bulamadık") ve "0 kitap bulundu / kitap bulunamadı" kalıpları eklendi.
    var yokKucuk = txt.slice(0, 15000).toLocaleLowerCase('tr');
    if (/(?<![\d.,])0\s*sonuç|(?<![\d.,])0\s*ilan bulundu|(?<![\d.,])0\s*kitap bulundu|listelenecek ürün bulunamadı|sonuç bulunamadı|ürün bulunamadı|eşleşen ürün bulunamadı|ilan bulunamadı|kitap bulunamadı|aradığını bulamadık|aradığınızı bulamadık|sonuç yok|hiçbir kayıt bulunamadı|tam uyan sonuç bulamadık/.test(yokKucuk)) out.sonucYok = true;
    // 22.99 (Ana 102): Kitantik «Aramanıza tam uyan sonuç bulamadık. Benzer ürünleri listeliyoruz.» [KANITLI iPad 22.98 «Köyün Dulları»: 9/12 KISMEN yazılıyordu]. "sonuç yok" sayılır, "benzerSonuc" DEĞİL:
    // benzerSonuc listedeki her şeyi eler; benzerler arasında aranan kitap varsa (yazım farkı) ilan kaybolmasın.
    // 22.40 (Ana 51): Halk "Arama sonucunda hiçbir kayıt bulunamadı." yazıyor, üstte 5–6 "Çok Satanlar" dolgu kartı [KANITLI: bulut ham sayfa 21.11.2026, Kefaret Ian McEwan].
    // Sürüm 20: sayfa "bu arama için sonuç yok, benzer bir arama için şunlar listeleniyor" diyorsa listelenenler bu aramanın sonucu değildir (Pazarama).
    if (/araması için sonuç bulunamadı|için sonuçlar listeleniyor/.test(ilkKucuk)) out.benzerSonuc = true;
    // 22.39 (Ana 50, Öğrenilen Kural 13) · SİTENİN KENDİ HATA METNİ: sayfa hata yazıyorsa "sonuç yok" kararı VERİLMEZ (siteHata).
    // Neden [KANITLI, Sahafta'nın kendi sayfa kodu, bulut 21.11.2026]: arama servisi hata verince araç çubuğu "0 sonuç", boş kutu
    // "Arama servisi geçici olarak kullanılamıyor · Birkaç saniye sonra tekrar deneyin." yazıyor ("Sonuç bulunamadı" kutusu ÇIKMIYOR);
    // motor "0 sonuç"u görüp SONUÇ YOK diyordu (iPad 22.38 Kefaret, 21.11 13:56). Kalıp dar tutuldu (Kural 4): kayıtlı 23 gerçek sayfada
    // ve iPad 22.35/22.36 raporlarında bu sözlerin hiçbiri geçmiyor (0 sayfa etkileniyor). Tek başına "tekrar deneyin" sayılmaz.
    var hataM = yokKucuk.match(/geçici olarak (?:kullanılamıyor|hizmet veremiyor)|servis(?:i|imiz)? (?:şu an(?:da)? )?kullanılamıyor|arama şu an(?:da)? kullanılamıyor|(?:birkaç saniye|birkaç dakika|biraz|daha) sonra tekrar deneyin/);
    if (hataM) { var hT = txt.slice(0, 15000), hB = Math.max(hT.lastIndexOf('\n', hataM.index) + 1, hataM.index - 60); out.siteHata = hT.slice(hB, hataM.index + hataM[0].length + 80).replace(/\s+/g, ' ').trim().slice(0, 140); out.sonucYok = false; }
    // 22.73 (Ana 82, iş 25): Hepsiburada arama yerine "Hepsiburada | Güvenlik" sayfası verebiliyor (iPad 22.72 Sefiller: 36 sn, hiç kart yok). Bu "sonuç yok" değildir:
    // site hatası sayılır, aynı adres bir kez yeniden denenir (Kural 13 yolu). Yalnız başlığın tamamı eşleşirse (kitap adında "güvenlik" geçmesi etkilemez, Kural 4).
    if (!out.siteHata && /^\s*hepsiburada\s*\|\s*güvenlik\s*$/.test(String(out.title).toLocaleLowerCase('tr'))) { out.siteHata = 'site güvenlik sayfası gösterdi (başlık: ' + out.title.trim() + '; kısa süre önceki yoğun aramadan sonra olabilir, yaklaşık 10-12 dk sonra yeniden deneyin)'; out.sonucYok = false;
      // 22.88 (Ana 89, 19.12): güvenlik sayfasının TANISI (nedeni BİLİNMİYOR; hangi koruma sistemi olduğu raporda görülsün). Yalnız bu hata yolunda, yalnız okur; ayrı try: tanı alınamazsa hata kararı etkilenmez.
      try {
        var gH = String(document.documentElement ? document.documentElement.outerHTML : '').toLowerCase(), gK = [], gA = ['captcha', 'challenge', 'akamai', 'perimeterx', 'datadome', 'cloudflare', 'turnstile', 'recaptcha', 'hcaptcha', 'incapsula', 'imperva', 'arkose', 'bm-verify', '_abck'];
        for (var gi = 0; gi < gA.length; gi++) if (gH.indexOf(gA[gi]) >= 0) gK.push(gA[gi]);
        out.guvTani = 'belge ' + document.readyState + ' · gövde yazısı ' + String(txt || '').length + ' harf · iframe ' + document.getElementsByTagName('iframe').length + ' · betik ' + document.getElementsByTagName('script').length + ' · sayfa kodu ' + gH.length + ' harf · iz: ' + (gK.join(',') || 'yok') + ' · yol ' + String(location.pathname || '').slice(0, 30);
      } catch (gE) { out.guvTani = 'tanı alınamadı'; }
    }
    // 22.34 (Ana 43) · SAYFA HAZIR MI + SİTENİN YAZDIĞI SAYI (kurallar.json'daki site kuralından; kuralı olmayan siteye dokunmaz).
    // Neden [KANITLI, gerçek site, 21.11.2026]: Sahafta sayfayı önce boş hâliyle gönderir ("0 sonuç · Sonuç bulunamadı"), ilanları sonra
    // sayfanın kendi koduyla yükler ("Aranıyor…" → kartlar). Gerçekten sonuç yoksa son hâl ilk hâlin aynısıdır; bu yüzden "sonuç yok"
    // yalnız sayfanın kodu devreye girdikten (React işareti) ve "Aranıyor" yazısı kalktıktan sonra kabul edilir.
    // iPad 21.11 06:36: «Kefaret Ian McEwan» sayfada 2 sonuç varken motor ilk 4,5 sn'de boş hâli görüp SONUÇ YOK demişti.
    if (ek) {
      try {
        if (ek.sonucSec) {
          var se = document.querySelector(ek.sonucSec), sn = se ? String(se.innerText || se.textContent || '').replace(/[^\d]/g, '') : '';
          if (sn) { out.sonucSayisi = parseInt(sn, 10); out.sonucYazisi = String((se.parentNode && se.parentNode.innerText) || sn).replace(/\s+/g, ' ').slice(0, 60); }
        }
        if (ek.sonucKalip) {
          var km = txt.slice(0, 20000).match(new RegExp(ek.sonucKalip, 'i')); // menüsü uzun sitede yazı ilk 6000 harfin dışında kalabilir
          // 22.35 (K12): kalıpta iki seçenek olabilir (ilk dolu grup alınır); sayı "+" ile yazılmışsa ("1032+ Ürün", "3+ Ürün") yalnız ALT SINIRDIR.
          var kg = km ? (km[1] || km[2] || km[3] || '') : '';
          if (km && kg) { out.sonucSayisi = parseInt(String(kg).replace(/[^\d]/g, ''), 10); out.sonucYazisi = km[0].replace(/\s+/g, ' ').slice(0, 60); out.sonucEnAz = /\+/.test(km[0]); }
        }
        // 22.95: sayı sayfa kodunda gizli bir öğede yazıyorsa (Kitapyurdu "Toplam 100 / 281 ürün") öğenin kendi metninden okunur
        if (ek.sonucIz) { var si = document.querySelector(ek.sonucIz.sec), sk = si ? String(si.textContent || '').match(new RegExp(ek.sonucIz.kalip)) : null; if (sk) { out.sonucSayisi = parseInt(sk[1].replace(/[^\d]/g, ''), 10); out.sonucYazisi = temiz(si.textContent).slice(0, 60); out.sonucEnAz = false; } }
        // 22.97: sayı yalnız sayfa kodunda yazıyorsa (Akakçe süzgeç düğmesi "Ürünleri Gör (181)", n11 Sahaflar totalCount). "sart" yazısı sayfada yoksa sayıya güvenilmez.
        if (ek.sonucKod) { var stm = body.textContent || ''; if (!ek.sonucKod.sart || stm.indexOf(ek.sonucKod.sart) >= 0) { var skm = stm.match(new RegExp(ek.sonucKod.kalip)); if (skm && parseInt(skm[1].replace(/\D/g, ''), 10) > 0) { out.sonucSayisi = parseInt(skm[1].replace(/\D/g, ''), 10); out.sonucYazisi = 'sayfa kodunda ' + skm[1]; out.sonucEnAz = false; } } }
        if (ek.hazirReact) {
          var he = document.querySelector(ek.hazirReact), hz = false;
          if (he) { for (var hk in he) { if (hk.indexOf('__react') === 0) { hz = true; break; } } }
          out.hazir = hz;
        }
        if (ek.yukleniyor) {
          var ye = ek.yukleniyorSec ? document.querySelector(ek.yukleniyorSec) : body;
          if (ye && String(ye.innerText || '').slice(0, 15000).indexOf(ek.yukleniyor) >= 0) out.hazir = false;
        }
        // 22.74 (Ana 84, iş 28): sayfanın kendi arama betiği HİÇ çalışmadıysa (BKM: sonuçları çizen şablon derlenmemiş; içindeki hazır
        // "Arama kriterlerinize uygun ürün bulunamadı" yazısı görünür) "sonuç yok" kararı verilmez. Kanıt [KANITLI Mac Chromium 10.12.2026,
        // ana82 bkm-sef.html]: bkmkitap.tsoftcdn.com ve sendheap dosyaları yüklenemeyince sayfa bu yazıyı gösterdi, motor SONUÇ YOK dedi; iPad'de site çalışıyor.
        if (ek.hazirDegilSec) { try { if (document.querySelector(ek.hazirDegilSec)) { out.hazir = false; out.sablon = true; } out.sablonBakildi = true; } catch (e) { } }
        if (out.hazir === false) out.sonucYok = false;
        if (out.siteHata) out.sonucYok = false; // 22.39: sonucKalip/sonucSec "0" yazsa da hata sayfası "sonuç yok" değildir
      } catch (e) { out.ekHata = String(e).slice(0, 80); }
    }

    // Bazı siteler ürünleri sayfa kaydırılınca yükler: bir kez yarıya kadar kaydır.
    try { if (!window.__kaydirildi) { window.__kaydirildi = 1; window.scrollTo(0, Math.floor(document.body.scrollHeight / 2)); } } catch (e) { }
    // Sürüm 19: fiyatı arama kartında olmayan siteler (Pandora): adı bu kitapla eşleşen başlıklı bağlantıları topla.
    function fiyatsizKartlar() {
      var lis = [], gor = {};
      var hs = body.querySelectorAll('h2,h3,h4,[itemprop=name]');
      for (var hi = 0; hi < hs.length && hi < 400 && lis.length < 5; hi++) {
        var ht = temiz(hs[hi].textContent);
        if (ht.length < 3 || ht.length > 220 || genelMi(ht) || aramaBasligiMi(ht)) continue;
        var hs_ = sadeYap(ht), hut = 0;
        for (var hw = 0; hw < arananlar.length; hw++) { if (hs_.indexOf(arananlar[hw]) >= 0) hut++; }
        if (!arananlar.length || hut < Math.ceil(arananlar.length * 0.6)) continue;
        var ha = hs[hi].closest('a[href]');
        if (!ha) continue;
        var hh = ha.href;
        if (gor[hh] || /^\s*(javascript:|#)|sepet|cart|favori/i.test(ha.getAttribute('href') || '')) continue;
        gor[hh] = 1;
        lis.push({ title: ht.slice(0, 140), href: hh, extra: temiz(ha.textContent).slice(0, 160) });
      }
      return lis;
    }
    // 22.41 (Ana 52): kurallar.json "kartSay" {sec, ic} olan sitede sayfadaki kartlar ve fiyatsızları sayılır (yalnız kapsam satırı için;
    // ilan listesine ve fiyata dokunmaz). Pandora «Kefaret»: site 35 yazıyor, 35 kartın 17'si fiyatlı, 18'i fiyatsız [KANITLI Mac 22.11.2026].
    // Not: aşağıdaki kart döngüsünde "var ek" (kart özeti) aynı adı kullanıyor; kural bu yüzden burada ayrı bir adla saklanır.
    var ksKural = (ek && ek.kartSay) || null;
    // 22.42 (Ana 54) · SATIŞ DIŞI / FİYATSIZ SAYIMI (bütün siteler; yalnız SAYAR, ilan listesine ve fiyata dokunmaz; göster/gizle kararı arayüz aşamasında).
    // Adı aranan adla uyuşan (sözcüklerin en az %60'ı) ürün bağlantısının kendi kartında (başka ürün bağlantısı içermeyen en büyük kutu) hiç fiyat
    // yoksa "fiyatsız ilgili kart" sayılır; kartta "stokta yok / tükendi / satış dışı" gibi söz varsa ayrıca sayılır. Okunan ilanların bağlantıları sayılmaz.
    // Neden: Dost "stokta yok, gizlenen N" sayıyor, Kitapyurdu ve Pandora fiyatsız kartı hiç saymıyordu (iPad 22.41) → tutarsız. Siteye ek istek YOK.
    // Mevcut benzerleri (Kural 9): fiyatsizKartlar() yalnız fiyatlı ilgili ilan yokken, en çok 5 kart, kartta fiyat olup olmadığına bakmadan;
    // kartSayimi() yalnız kurallar.json "kartSay" olan sitede (Pandora) ve adı denetlemeden. Bu sayım ikisinin yerine geçmez.
    function fiyatsizSay() {
      try {
        if (!arananlar.length) return;
        var okunan = {}, fr = new RegExp(hepsi.source, 'i'), yokRe = /tükendi|tükenmiştir|stokta yok|stok yok|stokta bulunmuyor|satış dışı|satışta değil|satış yok|temin edilemiyor|tedarik edilemiyor|out of stock|currently unavailable/;
        var yalin = function (h) { return String(h || '').split('#')[0].split('?')[0]; };
        for (var oi = 0; oi < out.items.length; oi++) okunan[yalin(out.items[oi].href)] = 1;
        var adUyar = function (x) { var sx = sadeYap(x), t = 0; for (var w = 0; w < arananlar.length; w++) { if (sx.indexOf(arananlar[w]) >= 0) t++; } return t >= Math.ceil(arananlar.length * 0.6); };
        var as = body.querySelectorAll('a[href]'), gor = {}, n = 0, yok = 0, orn = [];
        for (var ai = 0; ai < as.length && ai < 1500; ai++) {
          var a = as[ai], ah = a.getAttribute('href') || '';
          if (!ah || /^\s*(javascript:|#)|\/votes?\b/i.test(ah) || (/sepet|cart|basket|favori|wishlist|karsilastir(?!mal[iı])|kategori|category/i.test(ah) && islemAdresiMi(ah))) continue;
          if (/yazar|author|writer|yayinevi|yayinci|publisher|marka|brand/i.test(ah) && !urunAdresiMi(ah)) continue;
          if (magazaAdresiMi(ah)) continue;
          var hr = yalin(a.href);
          // arama/öneri bağlantıları ürün kartı değildir (SahafPazar "/arama?q=roman", Kitapyurdu "Hızlı Bağlantı Önerileri": kayıtlı gerçek sayfalar)
          if (gor[hr] || okunan[hr] || /\/(arama|search|ara|s)(\/|$)/i.test(hr.replace(/^https?:\/\/[^\/]+/, ''))) continue;
          var at = temiz(a.textContent); if (at.length < 3) at = temiz(a.getAttribute('title') || '');
          if (at.length < 3 || at.length > 220 || genelMi(at) || aramaBasligiMi(at) || !adUyar(at)) continue;
          // kart: bu ürünün bağlantısından başka ürün (adı uyan, adresi farklı) bağlantısı içermeyen en büyük kutu
          var kk = a;
          for (var d = 0; d < 8 && kk.parentElement && kk.parentElement !== body; d++) {
            var ust = kk.parentElement, baska = false, ua = ust.querySelectorAll('a[href]');
            for (var ui = 0; ui < ua.length && ui < 60; ui++) { if (yalin(ua[ui].href) !== hr && adUyar(temiz(ua[ui].textContent))) { baska = true; break; } }
            if (baska || ua.length >= 60) break;
            kk = ust;
          }
          gor[hr] = 1;
          // ürün kartında görsel ya da başlık (h2–h4) olur; ikisi de yoksa (arama önerisi, menü, metin içi bağlantı) sayılmaz
          // (Pandora kaydında görseller silinmiş, kart bağlantısının içinde h3 var; Kitapyurdu "Hızlı Bağlantı Önerileri"nde ikisi de yok)
          if (!kk.querySelector('img,picture,h2,h3,h4')) continue;
          var km = temiz(kartMetni(kk));
          if (km.length > 1500 || fr.test(km)) continue;
          n++;
          var ky = yokRe.test(km.toLocaleLowerCase('tr'));
          if (ky) yok++;
          if (orn.length < 200) orn.push({ h: hr, ad: at.slice(0, 50), yok: ky });
        }
        out.fiyatsizIlgili = { n: n, yok: yok, liste: orn };
      } catch (e) { out.fiyatsizIlgili = { n: 0, yok: 0, ornek: [], hata: String(e).slice(0, 60) }; }
    }
    function kartSayimi() {
      try {
        if (!ksKural || !ksKural.sec) return;
        var ks = body.querySelectorAll(ksKural.sec), n = 0, fz = 0, gk = {}, fzH = []; // 22.65: fiyatsız kartların bağlantıları (sayfalar arası tekilleştirme, denetçi Ana 72)
        for (var ki = 0; ki < ks.length; ki++) {
          if (ksKural.ic && !ks[ki].querySelector(ksKural.ic)) continue;
          var kl0 = ksKural.link ? ks[ki].querySelector(ksKural.link) : ks[ki], kh = ((ksKural.kimlik && ks[ki].getAttribute(ksKural.kimlik)) || (kl0 && kl0.getAttribute('href')) || '').replace(/([?&])s_(?:token|time)=[^&#]*/g, '$1'); /* 22.97: kimlik (Akakçe data-pr): kartların çoğunda bağlantı yok */ if (gk[kh]) continue; gk[kh] = 1;
          n++;
          if (!/\d[\d.]*,\d{2}\s*(tl|₺)|₺\s*\d/i.test(kartMetni(ks[ki]))) { fz++; if (kh && fzH.length < 400) fzH.push(kh); }
        }
        out.kartSay = n; out.fiyatsizKart = fz; out.fiyatsizHref = fzH;
      } catch (e) { }
    }
    // 22.45 (Ana 63) · GÖRÜNMEYEN KART: iPad 22.45 raporunda Letgo (kap 24) ve Sahafta (kap 4) kartları sayfada VARDI ve yapı dökümünde fiyatları görünüyordu
    // ("50 TL", "60₺"), ama sayfanın görünen metni (innerText) kartları içermiyordu (fiyat 0) → motor 0 ilan okudu. Kartlar çizilmiyor/gizli olunca innerText onları atlar,
    // textContent atlamaz (Scriptable'ı kapat-aç düzeltmesi bununla uyumlu: çizim durumu). Düzeltme: kart kuralı olan sitede kap VARSA ve görünen metinde hiç fiyat yoksa
    // fiyat sayımı sayfanın textContent'ine bakar; kartlar zaten textContent'ten okunur. Görünen metinde fiyat varsa davranış AYNEN eskisi.
    var fiyatMetni = txt;
    if (kartKural && kartKural.kap && out.tani.kap > 0 && !pcn(txt).match(hepsi)) {
      var tcm = body.textContent || '';
      if (pcn(tcm).match(hepsi)) { fiyatMetni = tcm; out.tani.fiyatKaynagi = 'textContent'; }
    }
    var tum = pcn(fiyatMetni).match(hepsi);
    out.priceCount = tum ? tum.length : 0;
    if (!out.priceCount) { kartSayimi(); fiyatsizSay(); out.fiyatsiz = fiyatsizKartlar(); return out; }
    // Sürüm 22.32: taksit işareti "x" yalnız rakamdan sonra ("3 x 533 TL", "3x533 TL") sayılır; "DEX", "Marx", "Malcolm X" fiyatı atlatmaz.
    // D&R «Kefaret»: "… N. İpek Gökdel DEX 75,14 TL" kartında yayınevi "DEX" taksit sanıldı, en ucuz ilan "fiyatı şüpheli" diye gizlendi.
    // 22.60: "2. ürün" / "ikinci ürün" kampanya tutarı (aşağıdaki el döngüsündeki nota bakın)
    // 23.6 (H24): Amazon «Ödeme esnasında … 6,24 TL» ödemede düşülecek tutardır; 208,00 TL'lik kitap 6,24 TL görünüyordu (iPad 26.12.2026). Kartın öteki fiyatları okunmayı sürdürür.
    var onceYeni = /\d\s*\.\s*ürün\s*$|ikinci ürün\s*$|plus ile|plus'a özel|plus üyelere|kindle|e-kitap|e-book|ebook|dijital|sesli|audible|mp3|kargo|teslimat|taksit|aylık|ikinci el|kullanılmış|başlayan|kazanç|kazancınız|tasarruf|indirim tutarı|peşin fiyat|\d\s*x\s*$/;
    var onceSahaf = /\d\s*\.\s*ürün\s*$|ikinci ürün\s*$|plus ile|plus'a özel|plus üyelere|kindle|e-kitap|e-book|ebook|dijital|sesli|audible|mp3|kargo|teslimat|taksit|aylık|başlayan|kazanç|kazancınız|tasarruf|indirim tutarı|peşin fiyat|\d\s*x\s*$/;
    // 2. tur (denetçi 2 B8): söz yalnız kendi tutarını atlatır; arada başka fiyat, oran ya da «satıcı / seçenek» varsa sonraki fiyat başka tekliftir («Ödeme esnasında %3 indirim · Diğer satın alma seçenekleri 199,00 TL»)
    function odemeTutari(o) { var oi = o.lastIndexOf('ödeme esnasında'); if (oi < 0) return false; var or = o.slice(oi + 15).replace(/^\s*%\s*\d{1,2}\s*(?:indirim|tasarruf)?\s*\(\s*$/, ''); return !/tl|₺|%|satıcı|seçenek/.test(or); }
    // «936 TL 836 TL»: hemen ardından gelen ikinci fiyat daha düşükse (kupon/indirim tutarı değilse) true
    function ardisikUcuz(ilkF, kalan) { var s2 = /^\s*(\d{1,3}(?:[.\s]\d{3})*(?:,\d{1,2})?)\s*(?:tl|₺)(?!\s*(?:kupon|indirim|kazan|üzeri|kargo))/.exec(kalan); if (!s2) return false; var sy = function (z) { return parseFloat(String(z).replace(/[^\d,]/g, '').replace(',', '.')) || 0; }, a1 = sy(ilkF), a2 = sy(s2[1]); return a2 > 0 && a2 < a1 && a2 >= a1 * 0.4; }
    var seen = {};
    var yokListesi = ['tükendi', 'tükenmiştir', 'stokta yok', 'stok yok', 'stokta bulunmuyor',
      'stokta kalmadı', 'temin edilemiyor', 'tedarik edilemiyor', 'satışta değil', 'satışa kapalı',
      'gelince haber ver', 'stoğa girince', 'şu anda mevcut değil', 'currently unavailable',
      'out of stock', 'sold out', 'satıldı', 'tedarik bekleniyor', 'haber ver', 'temin edilemedi', 'satış yok', 'satış dışı']; // 22.39: Kitapyurdu "SATIŞ YOK (kitapyurdu.com'da SATIŞ DIŞI)"
    // Sürüm 21.4 · SİTEYE ÖZEL KART KURALI (kurallar.json'da sitenin "kart" alanı): kartın kabı, adı, fiyatı, kondisyonu ve
    // satıcısı seçicilerle (CSS) okunur. Böylece ad yerine satıcı adı ya da sayfa başlığı okunmaz. Sayfada kap hiç yoksa
    // (site görünümünü değiştirdiyse) genel okuyucuya düşülür; arama tamamen ölmez. Kural uzaktan (GitHub) güncellenebilir.
    function kartSec(kp, s) { if (!s) return null; try { return kp.querySelector(s); } catch (e) { return null; } }
    if (kartKural && kartKural.kap) {
      var kaplar = [];
      try { kaplar = body.querySelectorAll(kartKural.kap); } catch (e) { kaplar = []; }
      if (kaplar.length) out.kartKurali = kaplar.length;
      // 22.63 (Ana 69): kartlar AYNI sayfada biriken sitede ("Daha Fazla Yükle", Letgo) 120 sınırı sonrakileri hiç okutmuyordu (sahte 400 ilanlık
      // sayfada 120'de "sayfa değişmedi"); kurallar.json "kartEnCok" yalnız o sitede sınırı yükseltir. Öteki sitelerde 120 aynı.
      var kartSinir = (ek && ek.kartEnCok) || 120, dusen = out.dusen = { tekrar: 0, fiyatsiz: 0, adsiz: 0, ornek: '' }; // 22.97: okunmayan kartın nedeni rapora yazılır
      for (var kx = 0; kx < kaplar.length && out.items.length < kartSinir; kx++) {
        var kp = kaplar[kx];
        var adEl = kartSec(kp, kartKural.ad);
        var kad = temiz(adEl ? adEl.textContent : '');
        if (kad.length < 2 || kad.length > 220) { dusen.adsiz++; continue; }
        var fEl = kartSec(kp, kartKural.fiyat) || kartSec(kp, kartKural.fiyatYedek); // 22.96: fiyatYedek yalnız asıl fiyat kutusu yoksa (Trendyol'un öteki fiyat kalıpları)
        // 22.96 (Ana 98, denetçi 5): fiyat kutusu olmayan kartta kartın bütün yazısı okununca ad sonundaki sayı fiyata yapışıyordu ("… 2 102,00 TL" → 2102).
        // "fiyatSart" sitesinde (n11, Trendyol) kutusuz kart okunmaz, "okunamadı" sayılır; öteki sitelerde eski yedek durur, yalnız ad yazısı çıkarılır.
        if (!fEl && kartKural.fiyat && kartKural.fiyatSart) { if (pcn(temiz(kp.textContent)).replace(etiketTutari, ' ').match(hepsi)) { out.kutusuzFiyat = (out.kutusuzFiyat || 0) + 1; var kzA = kp.tagName === 'A' ? kp : kp.querySelector('a[href]'); (out.kutusuzHref = out.kutusuzHref || []).push((kzA && kzA.getAttribute('href')) || kad); } else dusen.fiyatsiz++; continue; }
        var fHam = (fEl || kp).textContent;
        if (!fEl && adEl) { var klon = kp.cloneNode(true), adK = kartSec(klon, kartKural.ad); if (adK) { adK.remove(); if (pcn(temiz(klon.textContent)).match(hepsi)) fHam = klon.textContent; } }
        var fYazi = pcn(temiz(fHam));
        if (taksitSatiri.test(fYazi) && fEl) fYazi = fYazi.replace(taksitSatiri, ' ');
        fYazi = fYazi.replace(etiketTutari, ' ');
        // 22.60 (denetçi B4): kart kuralı olan sitede de "2. Ürün 50 TL" kampanya tutarı fiyat yazısından silinir
        fYazi = fYazi.replace(/(?:\d\s*\.\s*[üÜ]r[üÜ]n|[iİı]kinci [üÜ]r[üÜ]n)\s*:?\s*\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?\s*(?:TL|₺)/gi, ' ');
        // 22.97: "binliksiz" sitesinde (Kitapseç) bin TL ve üstü nokta konmadan yazılır ("1463.00 TL"); genel kalıp bunu fiyat saymıyor, ilan düşüyordu. Yalnız fiyat kutusunda çevrilir.
        if (fEl && kartKural.binliksiz) fYazi = fYazi.replace(/(^|[^\d.,])(\d{1,3})(\d{3})[.,](\d{2})(?=\s*(?:TL|₺))/g, '$1$2.$3,$4');
        var kfiy = fYazi.match(hepsi) || [];
        if (!kfiy.length) { dusen.fiyatsiz++; continue; }
        var kl2 = kartSec(kp, kartKural.link) || (kartKural.linkSart ? null : (adEl && (adEl.closest('a[href]') || adEl.querySelector('a[href]'))) ||
          (kp.tagName === 'A' && kp.getAttribute('href') ? kp : null) || kp.querySelector('a[href]'));
        var kYazi = pcn(temiz(kp.textContent));
        var kKucuk = kYazi.toLocaleLowerCase('tr');
        var kStokYok = false;
        for (var ky2 = 0; ky2 < yokListesi.length; ky2++) { if (kKucuk.indexOf(yokListesi[ky2]) >= 0) { kStokYok = true; break; } }
        var kdEl = kartSec(kp, kartKural.kondisyon), stEl = kartSec(kp, kartKural.satici), seEl = kartSec(kp, kartKural.sehir), yzEl = kartSec(kp, kartKural.yazar), mkEl = kartSec(kp, kartKural.marka);
        var kKond = kdEl ? temiz(kdEl.textContent.replace(/[★☆✩✪⭐]/g, '')).toLocaleLowerCase('tr') : '';
        var kSat = stEl ? temiz(stEl.textContent) : '';
        // 22.97: bağlantısı olmayan kart (Akakçe "TEK FİYAT") kendi numarasıyla ayrı ilan sayılır; yoksa aynı fiyatlı iki kart tek ilana iniyordu (Kural 30)
        var kKim = !kl2 && kartKural.kimlik ? kp.getAttribute(kartKural.kimlik) : '';
        var kHref = kl2 ? kl2.href : (kKim ? location.href.split('#')[0].replace(/([?&])(?:p|page|pg|pi)=\d+/gi, '$1').replace(/[?&]+$/, '') + '#urun-' + kKim : location.href); // sayfa no anahtara girmez: aynı kart iki sayfada tek ilandır
        var kAnahtar = 'kural|' + kHref + '|' + kfiy[0];
        if (seen[kAnahtar]) { dusen.tekrar++; if (!dusen.ornek) dusen.ornek = kad.slice(0, 50) + ' ' + kfiy[0]; continue; }
        seen[kAnahtar] = 1;
        out.items.push({ title: kad.slice(0, 140), prices: kfiy, href: kHref, extra: kYazi.slice(0, 200), stokYok: kStokYok,
          ekitap: /e-kitap|e-book|ebook|kindle|sesli kitap|audible/.test(kKucuk.replace(/e-kitap yay[ıi]nc[ıi]l[ıi]k/g, ' ')), kanit: true, turetildi: false, linksiz: !kl2,
          supheli: false, ctx: '', kondisyon: kKond.slice(0, 30), satici: kSat.slice(0, 60), sehir: seEl ? temiz(seEl.textContent).slice(0, 60) : '', yazarAlani: yzEl ? temiz(yzEl.textContent).slice(0, 80) : '',
          // 22.36 (Ana 47): kartın AYRI marka/yayınevi kutusu (Trendyol .product-brand); başlığın başındaki marka "başka başlık" sayılmasın diye
          marka: mkEl ? temiz(mkEl.textContent).slice(0, 60) : '' });
      }
    }
    // 22.49 (Ana 63) · KART YAZAR TEŞHİSİ (yalnız rapor): kart kuralı varsa yazar alanı dolu kart sayısı; hiç dolu yoksa ilk kartın iskeleti (iPad 22.48: Kitapyurdu "yazar kartta 0/20")
    if (kartKural && kartKural.kap && out.kartKurali) {
      try {
        var ydolu = 0; for (var yi = 0; yi < out.items.length; yi++) { if (out.items[yi].yazarAlani) ydolu++; }
        out.kartYazarDolu = ydolu;
        if (kartKural.yazar && !ydolu) {
          var k0 = body.querySelectorAll(kartKural.kap)[0];
          var sayac = { n: 0 };
          var iskelet = function (el, d) {
            if (!el || el.nodeType !== 1 || sayac.n > 45 || d > 6) return '';
            var tg = el.tagName.toLowerCase(); if (tg === 'svg' || tg === 'img' || tg === 'script' || tg === 'style' || tg === 'path') return '';
            sayac.n++;
            var cl = (el.getAttribute('class') || '').trim().split(/\s+/).slice(0, 2).join('.');
            var ic = ''; for (var ci = 0; ci < el.children.length; ci++) ic += iskelet(el.children[ci], d + 1);
            return tg + (cl ? '.' + cl : '') + (ic ? '(' + ic + ')' : '') + ' ';
          };
          out.kartOrnek = { iskelet: iskelet(k0, 0).slice(0, 700), yazarAdayi: Array.prototype.slice.call(k0.querySelectorAll('[class*="author"],[class*="yazar"],[class*="writer"],[class*="publisher"]')).slice(0, 4).map(function (x) { return (x.getAttribute('class') || '').slice(0, 40) + '=' + temiz(x.textContent).slice(0, 30); }), metin: temiz(k0.textContent).slice(0, 140), uzunluk: (k0.textContent || '').length };
        }
      } catch (e) { out.kartOrnek = { hata: String(e).slice(0, 60) }; }
    }
    var els = body.querySelectorAll('span,div,p,strong,b,ins,em,small,td,li,a');
    var limit = Math.min(els.length, 15000);
    for (var j = 0; !out.kartKurali && j < limit && out.items.length < 120; j++) {
      var el = els[j];
      if (el.children.length > 3) continue;
      var t = pcn((el.textContent || '').replace(/\s+/g, ' ').trim());
      if (t.length < 3 || t.length > 45) continue;
      if (taksitSatiri.test(t)) continue;
      // 22.39 (Ana 50): FİYAT ARALIĞI yazısı ("0 ve 100 TL arası", "100 - 200 TL arası") bir ürünün fiyatı değildir. Kitapyurdu arama sayfasının
      // sol süzgecindeki "0 ve 100 TL arası" yazısı 9 kat yukarıdaki büyük kapta en iyi eşleşen bağlantıya, fiyatı OLMAYAN "Kefaret (Ian McEwan)"
      // kartına (Ürünü İncele, satış dışı) yapışıyor ve 100 TL okunuyordu [KANITLI: Mac'ten kaydedilen gerçek arama sayfası 1 ve 2, 21.11.2026].
      if (/\d[\d.,]*\s*(?:tl|₺)?\s*(?:ve|ile|-|–|—)\s*\d[\d.,]*\s*(?:tl|₺)?\s*(?:arası|aralığı)/i.test(t)) continue;
      // Sürüm 21.5: "10 TL Kupon", "40 TL kupon" gibi etiketler fiyat değildir (Trendyol'da 10,00 TL hatası).
      if (/kupon|indirim kodu|puan kazan/i.test(t)) continue;
      // 22.60 (Ana 67): "2. Ürün 50 TL" (ikinci üründe kampanya fiyatı) bu ilanın fiyatı değildir. Hepsiburada «Kürk Mantolu Madonna» kartı
      // "Kampanya: 2. Ürün 50 TL · 132,45 TL" yazıyor; motor 50 TL okuyordu (iPad 22.58/22.59 'en ucuz 50,00 ×2'). [KANITLI: motorun okuyucusu,
      // Mac'te çizilen gerçek sayfadan alınan 3 kart, sinama-kayitlari/hepsiburada-kampanya/kartlar.html: 50 → 132,45 ve 144,93]
      if (/\d\s*\.\s*ürün|ikinci ürün/.test(t.toLocaleLowerCase('tr'))) continue; // denetçi B4: "2. ÜRÜN", "İkinci Ürün" de
      var m = t.match(tek);
      if (!m) continue;
      // Sürüm 21.6: fiyatın hemen ardından (aynı kutuda ya da bitişik kutuda) "kupon/indirim" geliyorsa bu bir etiket tutarıdır, fiyat değil
      // ("10 TL" + ayrı kutuda "Kupon", "Sepette 150 TL İndirim"). Fiyattan hemen önce yalnız "Kupon" yazan kutu da aynı anlama gelir.
      if (etiketTutariMi(el, t, m[0])) continue;
      var kart = el, link = null, linkYazi = '', enIyi = -1, linkTur = false;
      for (var k = 0; k < 9 && kart && kart !== body; k++) {
        if (k > 0) kart = kart.parentElement;
        if (!kart || kart === body) break;
        var as = kart.tagName === 'A' ? [kart] : kart.querySelectorAll('a[href]');
        for (var a = 0; a < as.length; a++) {
          var at = temiz(as[a].textContent);
          if (/^<(?:img|picture|source)\b/i.test(at)) at = temiz(kartMetni(as[a])); // 23.6 (H37): Hepsiburada'nın resim bağlantısında <noscript> içindeki resim kodu yazı sayılıp kitap adı oluyordu (iPad 26.12.2026 «Düğümlü Mendil»); ad ikinci bağlantıdan ya da title'dan gelir
          if (at.length < 4) at = temiz(as[a].getAttribute('title') || at);
          var ah = as[a].getAttribute('href') || '';
          // Bağlantı yazısı kitap adı olamıyorsa (fiyat içeriyor, çok uzun, "İncele" gibi düğme yazısı ya da arama başlığı) adı kartın içinden al
          var turetildi = false;
          if (at.length < 4 || at.length > 220 || tek.test(at) || genelMi(at) || aramaBasligiMi(at)) { at = adBul(kart); turetildi = true; }
          if (at.length < 4 || at.length > 220 || tek.test(at) || genelMi(at) || aramaBasligiMi(at)) continue;
          // 22.95 (Kural 4): "karşılaştır" düğmesi elenir, adında "Karşılaştırmalı" geçen KİTAP elenmez (Pandora «Hatıratlarla Karşılaştırmalı Nutuk» 787,50 ve 1.620 TL hiç okunmuyordu) [KANITLI kayıtlı gerçek liste]
          if (/^\s*(javascript:|#)/i.test(ah) || (/sepet|cart|basket|favori|wishlist|karsilastir(?!mal[iı])/i.test(ah) && islemAdresiMi(ah))) continue;
          // 22.35 (Ana 45, K4): Amazon "Öne çıkan teklif yok · 300,00 TL (14 yeni ürün)" kartında fiyatın yanındaki tek bağlantı teklif listesidir
          // (/gp/offer-listing/…); ürün bağlantısı sanılınca adı "(14 yeni ürün)" okunuyor, McEwan'ın kitabı ilgili sayılmıyordu (iPad 22.34 Kefaret).
          if (/\/gp\/offer-listing\//i.test(ah)) continue;
          // 22.36 (Ana 47, K4 ikinci adım): aynı kartta "Seçenekleri gör" düğmesi de bir bağlantıdır; ürün adı sanılınca McEwan ilanının adı
          // "Seçenekleri gör" okunuyordu (iPad 22.35 Kefaret: okunan ilk ürün "Seçenekleri gör 300,00 TL"). Düğme yazısı ad olamaz: atlanır, kart bir üst kutuya büyür.
          if (/^(seçenekleri gör|tüm seçenekleri gör|satın alma seçenekleri|see options|see all buying options)\b/i.test(at)) continue;
          // Sürüm 21.6: "oy ver", yorum ve puan bağlantıları ürün bağlantısı değildir (Halk Kitabevi: /p/Votes?...&item_id=...)
          if (/\/votes?\b|vote_value|\/oy[-_]?ver|yorum[-_]?yaz|write[-_]?review|\/rating\b/i.test(ah)) continue;
          if (/field-author|\/e\//i.test(ah) || (/kategori|category/i.test(ah) && islemAdresiMi(ah))) continue;
          if (/yazar|author|writer|yayinevi|yayinci|publisher|marka|brand/i.test(ah) && !urunAdresiMi(ah)) continue; // 22.31: bkz. urunAdresiMi
          // 22.35 (Ana 45, K7): mağaza sözcüğü yalnız KLASÖRDE ya da kitabın adını taşımayan son parçada eler. n11'de ürün adresinin kendisi
          // "/urun/kitapstore-kefaret-ian-mcewan-17179413" ("store" mağazanın adında) diye geçiyor; eskiden bu kart hiç okunmuyordu (sepette 368,55 TL).
          if (magazaAdresiMi(ah)) continue;
          var puan = Math.min(at.length, 80) / 10;
          var sadeAt = sadeYap(at);
          for (var w = 0; w < arananlar.length; w++) { if (sadeAt.indexOf(arananlar[w]) >= 0) puan += 100; }
          if (/kitap\d+|urun|product|\/dp\/|-p-\d+|\d{5,}/i.test(ah)) puan += 10;
          if (turetildi) puan -= 5; // gerçek kitap adı bağlantısı varsa o tercih edilir
          if (puan > enIyi) { enIyi = puan; link = as[a]; linkYazi = at; linkTur = turetildi; }
        }
        if (link) break;
      }
      // Sürüm 18: bazı kartlarda (Akakçe, tek satıcılı ürün) hiç bağlantı yoktur; ad kartın başlığından alınır.
      var linksizAd = '';
      if (!link) {
        var kk = el;
        for (var lv = 0; lv < 6 && kk; lv++) {
          kk = kk.parentElement;
          if (!kk || kk === body) break;
          var kt = pcn(kk.textContent || '');
          if (kt.length > 1500 || (kt.match(hepsi) || []).length > 3) break; // listeye çıktık
          var bs = kk.querySelectorAll('h2,h3,h4,h5,[itemprop=name]');
          for (var bi = 0; bi < bs.length && bi < 5; bi++) {
            var bad = temiz(bs[bi].textContent);
            if (bad.length < 4 || bad.length > 220 || tek.test(bad) || genelMi(bad) || aramaBasligiMi(bad)) continue;
            var sb = sadeYap(bad), tutB = 0;
            for (var wb = 0; wb < arananlar.length; wb++) { if (sb.indexOf(arananlar[wb]) >= 0) tutB++; }
            if (arananlar.length && tutB < Math.ceil(arananlar.length * 0.6)) continue;
            linksizAd = bad; break;
          }
          if (linksizAd) { kart = kk; break; }
        }
        if (!linksizAd) continue;
      }
      var anahtar = link ? link.href : 'linksiz|' + linksizAd + '|' + m[0];
      var kanit = link ? kanitla(link, linkTur, linkYazi) : true;
      var fiyatlar = [m[0]], ekitap = false, supheli = false, ctx = '', uyeFiyati = '';
      var kartYazi = pcn(kartMetni(kart).replace(/\s+/g, ' '));
      if (kartYazi.length < 4000) {
        var kf = [], re = new RegExp(hepsi.source, 'gi'), mm, sonBitis = 0, kartFiyatSay = 0, ilkIdx = -1, uyelik = '', uyeSirada = false;
        var kl = kartYazi.toLocaleLowerCase('tr');
        while ((mm = re.exec(kartYazi))) {
          kartFiyatSay++;
          if (ilkIdx < 0) ilkIdx = mm.index;
          // Sürüm 21.5: "ücretsiz kargo / kargo bedava" etiketi fiyatı kargo ücreti yapmaz; önce bu sözler silinir (n11 hatası).
          // 22.42 (Ana 54): "Ücretsiz Teslimat" etiketi de (Pazarama Hayvan Çiftliği: "Anonim / Hayvan Çiftliği - George Orwell Ücretsiz Teslimat 495,00 TL"
          // ve "Hayvan Çiftliği - George Orwell Ücretsiz Teslimat Son 1 ürün 990,00 TL" kartları fiyatı şüpheli sayılıp ilgiliden düşüyordu: iPad 22.41 "ilgili 9", Mac canlı 22.11.2026).
          var once = kl.slice(Math.max(sonBitis, mm.index - 200), mm.index).replace(/ücretsiz kargo|kargo bedava|bedava kargo|kargo ücretsiz|bugün kargoda|yarın kargoda|hızlı kargo|ücretsiz teslimat|teslimat ücretsiz|teslimat bilgisi\s*:?\s*(?:bugün|yarın|\d{1,2}\s+[a-zçğıöşü]{3,7}\.?)?\s*kargoda/g, function (x) { return new Array(x.length + 1).join(' '); }).slice(-120);
          // 22.61 (Ana 68): Hepsiburada her kartın başına ekranda görünmeyen "Teslimat bilgisi: Yarın kargoda" yazısı koyuyor; başlığı kısa kartta bu etiket
          // fiyatın önündeki 120 harfe düşüp "teslimat" sözüyle fiyatı atlatıyor, ilan "fiyatı şüpheli" oluyordu (Mac yerleşik tarayıcı 3.12.2026, «Kürk Mantolu Madonna
          // Sabahattin Ali» ucuzdan sıralı: Sıfır6 71,95 · İstek 90,63 · Milenyum 90,75 · Mavi Nefes 91,25 · Fark 96,45). Etiket YALNIZ ardından
          // "bugün/yarın/<gün ay> kargoda" geliyorsa silinir (denetçi: "Teslimat bilgisi: 29,90 TL" gibi bir ücret fiyat sanılmasın); "kargo"/"teslimat" kuralı sürer.
          // 22.62 (Ana 68): pencere 22.61'de ÖNCE 120 harfe kesilip SONRA etiket siliniyordu; etiket pencerenin ortasından başlarsa (fiyattan önce ≈120–150 harf)
          // silme eşleşmiyor, "kargoda" kalıp fiyatı atlatıyordu (iPad 22.61 turu: Akçağ Kürk Mantolu Madonna 65,25 TL hâlâ şüpheli). Artık 200 harf alınır, etiket AYNI UZUNLUKTA BOŞLUKLA silinir (tek boşluk pencereyi geriye uzatıp eski tetik sözleri içeri sokuyordu: denetçi), SON 120 harf kesilir.
          var sonra = kl.slice(mm.index + mm[0].length, mm.index + mm[0].length + 20);
          sonBitis = mm.index + mm[0].length;
          // 23.6 (H28) · Hepsiburada «Premium ile 936 TL %11 836 TL»: etiketten sonraki İLK fiyat herkesin fiyatı (üstü çizili), indirimli ikinci fiyat yalnız Premium üyesinindir (Kural 12).
          // Etiketten sonra tek fiyat varsa o üyenindir; kartta başka fiyat yoksa ilan "fiyatı şüpheli" sayılır. [KANITLI: kayıtlı gerçek sayfa mac-ana51, priceLabel + originalPrice + finalPrice; 4 gerçek ürün sayfası 26.12.2026]
          // 2. tur (denetçi 2 B6): «Premium'a özel fiyat», «Premium fiyatı:», oran etiketin hemen ardında; oransız iki fiyat art arda geliyorsa («Premium ile 936 TL 836 TL») büyük olan ilki herkesindir.
          if (/prem[iı]um\s*(?:ile|['’]?\s?a özel(?: fiyat[ıi]?)?|üyeler(?:e|ine) özel(?: fiyat[ıi]?)?|fiyat[ıi])\s*:?\s*(?:%\s*\d{0,2}\s*)?$/.test(once)) { if (/^\s*%/.test(sonra) || ardisikUcuz(mm[0], kl.slice(sonBitis, sonBitis + 40))) uyeSirada = true; else { uyelik = mm[0]; continue; } }
          else if (uyeSirada) { uyeSirada = false; if (/^\s*(?:%[\s\d]*)?$/.test(once)) { uyelik = mm[0]; continue; } }
          // Sürüm 19: sahaf sitelerinde her ilanda "İkinci El" yazar; orada bu kelime fiyat atlama sebebi değildir.
          // 22.37 (Ana 47): Pazarama "56,00 TL · Plus ile 53,20 TL": üyelik (Plus) fiyatı herkesin ödeyeceği fiyat değildir (iPad ekran görüntüsü 21.11 12:39; motor 53,20 okuyordu)
          if ((tur === 'sahaf' ? onceSahaf : onceYeni).test(once) || odemeTutari(once)) continue;
          if (/^\s*(kargo|teslimat|taksit|'?den başlayan|x\s|kupon|indirim|kazanç|kazan|puan|üzeri|ve üzeri)/.test(sonra)) continue; // 22.13: "450 TL üzeri %10 indirim" kampanya eşiğidir, fiyat değil (Hepsiburada)
          kf.push(mm[0]);
        }
        // Teşhis: kartta ilk fiyatın önündeki 6 karakter ve kodları (gizli/benzer karakter var mı?)
        if (ilkIdx >= 0) { var onceki6 = kartYazi.slice(Math.max(0, ilkIdx - 60), ilkIdx); ctx = onceki6 + ' [' + Array.prototype.map.call(onceki6.slice(-6), function (ch) { return ch.charCodeAt(0).toString(16); }).join(' ') + ']'; }
        uyeFiyati = uyelik; // 23.6 (H28): yalnız rapora yazılır
        if (kf.length) fiyatlar = kf;
        // Karttaki bütün fiyatlar e-kitap/sesli kitap sayıldıysa bu ürün basılı kitap değildir
        else if (/e-kitap|e-book|ebook|kindle|dijital|sesli kitap|audible/.test(kl)) ekitap = true;
        // Sürüm 18: kartın bütün fiyatları taksit/kargo vb. sayıldıysa elimizdeki fiyat güvenilmez (Hepsiburada "3 x 533 TL" hatası):
        // ürün şüpheli işaretlenir, fiyat gösterilmez; aynı ürünün asıl fiyat alanı sonra bulunursa şüpheli kayıt onunla değişir.
        else if (kartFiyatSay > 0) supheli = true;
      } else if (link && !link.contains(el)) {
        // Sürüm 21.6: fiyat ürün bağlantısının dışında ve ortak kap çok büyük (4000+ harf): bu fiyatın bu ürüne ait olduğu
        // denetlenemez (Trendyol'da kupon tutarı böyle ürüne yapıştı). Şüpheli sayılır; aynı ürünün asıl fiyatı bulunursa onunla değişir.
        supheli = true; ctx = 'büyük kap, fiyat bağlantı dışında';
      }
      var ek = kartYazi.length < 700 ? kartYazi.trim().slice(0, 200) : '';
      var stokYok = false;
      var kartFiyatSayisi = (kartYazi.match(hepsi) || []).length;
      if (kartYazi.length < 1500 && kartFiyatSayisi <= 4) {
        var ky = kartYazi.toLocaleLowerCase('tr');
        var yokIsaret = ['tükendi', 'tükenmiştir', 'stokta yok', 'stok yok', 'stokta bulunmuyor',
          'stokta kalmadı', 'temin edilemiyor', 'tedarik edilemiyor', 'satışta değil', 'satışa kapalı',
          'gelince haber ver', 'stoğa girince', 'şu anda mevcut değil', 'currently unavailable',
          'out of stock', 'sold out', 'satıldı', 'tedarik bekleniyor', 'haber ver', 'temin edilemedi', 'satış yok', 'satış dışı']; // 22.39: Kitapyurdu "SATIŞ YOK (kitapyurdu.com'da SATIŞ DIŞI)"
        for (var y = 0; y < yokIsaret.length; y++) { if (ky.indexOf(yokIsaret[y]) >= 0) { stokYok = true; break; } }
        if (/stok aded[iı]\s*:?\s*0(?!\d)/.test(ky)) stokYok = true;
      }
      // Sürüm 21 · ilan alanları: sahaf ilanında kondisyon ("★★★★☆ Çok İyi" ya da "Kondisyon: İyi") ve satıcı adı (satıcı/mağaza bağlantısı).
      // Okunamazsa boş kalır. Şehir ve kargo henüz okunmuyor (alanları sonuç kaydında boş durur).
      var kondisyon = '', satici = '';
      if (kartYazi.length < 1500) {
        var kdl = kartYazi.toLocaleLowerCase('tr');
        // Yıldızların hemen ardından gelen söz kondisyondur (ardından boşluksuz satıcı adı gelebilir: "Çok İyiÖrnek Sahaf").
        var kdKal = '(yeni gibi|çok iyi|iyi|orta|idare eder|yıpranmış|kötü|yeni)';
        var kd = kdl.match(new RegExp('(?:[★☆✩✪⭐]\\s*){2,}' + kdKal)) || kdl.match(new RegExp('kondisyon(?:u)?\\s*:?\\s*' + kdKal + '(?![a-zçğıöşü])'));
        if (kd) kondisyon = kd[1];
        var sa = kart.querySelectorAll ? kart.querySelectorAll('a[href]') : [];
        for (var si2 = 0; si2 < sa.length && si2 < 20; si2++) {
          if (!/sahaf\d+|magaza|mağaza|satici|satıcı|seller|\/store\/|dukkan|dükkan|\/shop\//i.test(sa[si2].getAttribute('href') || '')) continue;
          var sad = temiz(sa[si2].textContent || sa[si2].getAttribute('title') || '');
          if (sad.length >= 2 && sad.length <= 60 && !tek.test(sad) && !genelMi(sad)) { satici = sad; break; }
        }
        // Sürüm 21.6: Kitantik kartı satıcıyı "İkinci El - <satıcı> <fiyat>" diye yazıyor
        // (Türkçe "İ" yüzünden eşleştirme küçük harfli yazıda yapılır, ad özgün yazıdan alınır.)
        if (!satici) {
          var ie = kdl.match(/ikinci el\s*-\s*([^\d₺|]{2,60}?)\s*(?=\d|₺|$)/);
          if (ie && kdl.length === kartYazi.length) { var ieBas = ie.index + ie[0].indexOf(ie[1]); satici = temiz(kartYazi.substr(ieBas, ie[1].length)).replace(/\s*%$/, ''); /* 22.99: ardından gelen "% 10" indirim rozetinin işareti */ }
        }
      }
      var yeni = { title: (link ? linkYazi : linksizAd).slice(0, 140), prices: fiyatlar, href: link ? link.href : location.href, extra: ek, stokYok: stokYok, ekitap: ekitap,
        kanit: kanit, turetildi: link ? linkTur : false, linksiz: !link, supheli: supheli, ctx: ctx, kondisyon: kondisyon, satici: satici, uyelik: uyeFiyati,
        // 22.35 (K4): Amazon "Öne çıkan teklif yok · N yeni ürün" kartı: fiyat sitenin kendi satışı değil, öteki satıcıların en düşük teklifidir (işaretlenir)
        teklif: kartYazi.length < 1500 && /öne çıkan teklif yok|no featured offers/i.test(kartYazi) ? (kartYazi.match(/\((\d+)\s*yeni ürün\)/i) || [])[1] || '?' : '' };
      var eski = seen[anahtar];
      if (eski) { if (eski.supheli && !yeni.supheli) { for (var an in yeni) { eski[an] = yeni[an]; } } continue; }
      seen[anahtar] = yeni;
      out.items.push(yeni);
    }
    // Sürüm 20: bu kitapla eşleşen adlı bir ürün okunamadıysa (başka kitapların fiyatlı kartları okunmuş olsa bile) fiyatsız kartlara bakılır.
    var eslesenVar = false;
    for (var ii = 0; ii < out.items.length && !eslesenVar; ii++) {
      var si = sadeYap(out.items[ii].title), tutI = 0;
      for (var wi = 0; wi < arananlar.length; wi++) { if (si.indexOf(arananlar[wi]) >= 0) tutI++; }
      if (arananlar.length && tutI >= Math.ceil(arananlar.length * 0.6)) eslesenVar = true;
    }
    if (!eslesenVar) out.fiyatsiz = fiyatsizKartlar();
    kartSayimi();
    fiyatsizSay();
    // 23.4 (Ana 110, K1): sitenin arama sayfası kodunda her ürünün sayfa sayısı ve ISBN'i yazıyorsa (kurallar.json "listeSayfaLd"; BKM ItemList) kartla ÜRÜN ADRESİNE göre eşlenir. Ek istek yok; kod yoksa ya da bozuksa sessizce eski davranış.
    if (ek && ek.listeSayfaLd) {
      try {
        var lsYol = function (u) { return String(u || '').split(/[?#]/)[0].replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, '').toLowerCase(); }, lsH = {}, lsE2 = {}, lsS = 0;
        var lsD = document.querySelectorAll('script[type="application/ld+json"]');
        for (var ls1 = 0; ls1 < lsD.length; ls1++) {
          var lsJ = null; try { lsJ = JSON.parse(lsD[ls1].textContent || ''); } catch (lsE) { continue; }
          var lsG = lsJ && lsJ['@graph'] ? lsJ['@graph'] : [lsJ];
          for (var ls2 = 0; ls2 < lsG.length; ls2++) {
            var lsL = lsG[ls2] && lsG[ls2]['@type'] === 'ItemList' ? lsG[ls2].itemListElement : null;
            for (var ls3 = 0; lsL && ls3 < lsL.length; ls3++) {
              var lsI = (lsL[ls3] && lsL[ls3].item) || {}, lsN = /^\d{2,4}$/.test(String(lsI.numberOfPages || '')) ? parseInt(lsI.numberOfPages, 10) : 0, lsU = lsYol(lsI.url);
              // 23.6 (H30, H1): aynı koddaki yayınevi adı ve baskı dili de okunur (başlıkta «Sefiller» yazıyor, yayınevi yazmıyor) [KANITLI kayıtlı gerçek sayfa mac-ana82-bkm: 32/32 üründe publisher ve inLanguage var]
              if (lsU) { var lsP = temiz((lsI.publisher && lsI.publisher.name) || (lsI.brand && lsI.brand.name) || '').slice(0, 60), lsG0 = temiz(lsI.inLanguage || '').slice(0, 20); if (lsP || lsG0) lsE2['_' + lsU] = { p: lsP, d: lsG0 }; }
              if (lsU && lsU.indexOf('/') > 0 && lsN >= 16 && lsN <= 6000) { lsH['_' + lsU] = lsH['_' + lsU] && lsH['_' + lsU].n !== lsN ? { n: 0, i: '' } : { n: lsN, i: /^97[89]\d{10}$/.test(String(lsI.isbn || '')) ? String(lsI.isbn) : '' }; lsS++; }
            }
          }
        }
        for (var ls4 = 0; ls4 < out.items.length; ls4++) { var lsX = lsH['_' + lsYol(out.items[ls4].href)]; if (lsX && lsX.n) { out.items[ls4].listeSayfa = lsX.n; out.items[ls4].listeIsbn = lsX.i; } var lsY = lsE2['_' + lsYol(out.items[ls4].href)]; if (lsY) (out.listeBilgi = out.listeBilgi || {})[ls4] = lsY; }
        out.listeSayfaVar = lsS;
      } catch (lsHata) { }
    }
    return out;
  } catch (e) { return { error: String(e) }; }
}

// ---------------------------------------------------------------
// Ürünün kendi sayfasında çalışır: satın alınabilir mi? (sürüm 13'teki ile aynı mantık)
// ---------------------------------------------------------------
// Sürüm 21.7: varKalip (kurallar.json "stokVar", siteye özel): sayfada bu kalıp geçiyorsa ürün stokta sayılır.
// Gerekçe: Sahafta'nın her ürün sayfasında bir takip düğmesi ("Gelince Haber Ver") var ve "Sepete Ekle"den önce yazıyor;
// genel kural bunu "stokta yok" sanıp satıştaki ilanları gizliyordu. Kalıp siteye özel olduğu için başka siteleri etkilemez.
// 22.38 (Ana 48): kartFiyat verilirse ürün sayfasında kart fiyatı ARANIR (fiyat buradan ALINMAZ). Sonuç fiyatDurum:
// "aynı" = kart fiyatı, ilk öneri bölümü başlığından ("benzer ürünler" vb.) ÖNCE ve stok işaretinin (Sepete Ekle / site kuralı)
// 2500 karakter öncesi ile 1000 karakter sonrası arasında, para birimiyle (TL/₺) yazıyor · "öneri bölümünde" = yalnız öneri başlığından sonra
// · "uzakta" = öneri bölümünden önce ama stok işaretinden uzakta · "görülmedi" · "" (kart fiyatı verilmedi ya da stok işareti yok).
// Neden: Kitapyurdu 24,90 TL gerçek ilan (iPad, 21.11 12:51) siteler arası denetimde [FİYAT ŞÜPHELİ] sayılıp "en ucuz" gösterilmiyordu.
// Şüpheli yönü güvenli: doğrulanamayan her durumda eski davranış (şüpheli) sürer.
function urunSayfasiniOku(varKalip, kartFiyat) {
  try {
    var PLUS_DAVET = /(şimdi\s+)?plus'?l[ıi]\s+ol(un)?\b/g;
    var body = document.body;
    if (!body) return { durum: 'bilinmiyor', neden: 'sayfa boş' };
    var t = (body.innerText || '').toLocaleLowerCase('tr').replace(/\s+/g, ' ');
    // 22.64 (Ana 71, B4): ENGEL sayfası işaretleri (aşağıda, işaret yokken ve kısa sayfada bakılır)
    // Denetçi (Ana 71): KESİN engel (1015, "rate limited", "access denied") yoklamayı hemen keser; GEÇİCİ ekranlar ("just a moment",
    // "checking your browser") birkaç saniyede kendiliğinden geçebilir, yoklama sürer. Arama dile bağlı olmayan küçük harfle yapılır
    // ("ACCESS DENIED" Türkçe küçültmede "access denıed" olurdu). "captcha" yalnız başlıkta ya da 1000 harften kısa metinde sayılır.
    var ENGEL_KESIN = ['access denied', 'rate limited', 'error 1015', 'erişim engellendi', 'attention required'];
    var ENGEL_GECICI = ['just a moment', 'checking your browser', 'are you a human', 'verify you are human', 'unusual traffic', 'robot musunuz', 'not a robot'];
    function engelBul() {
      var bas = String(document.title || '').toLowerCase(), ham = String(body.innerText || '').replace(/\s+/g, ' ');
      if (!(ham.length < 4000 || /access denied|rate limit|attention required|just a moment/.test(bas))) return null;
      var el = bas + ' ' + ham.slice(0, 4000).toLowerCase();
      for (var ei = 0; ei < ENGEL_KESIN.length; ei++) { if (el.indexOf(ENGEL_KESIN[ei]) >= 0) return { ad: ENGEL_KESIN[ei], kesin: true }; }
      for (var eg = 0; eg < ENGEL_GECICI.length; eg++) { if (el.indexOf(ENGEL_GECICI[eg]) >= 0) return { ad: ENGEL_GECICI[eg], kesin: false }; }
      if (bas.indexOf('captcha') >= 0 || (ham.length < 1000 && el.indexOf('captcha') >= 0)) return { ad: 'captcha', kesin: false };
      return null;
    }
    if (t.length < 200) { var ek0 = engelBul(); return ek0 ? { durum: 'bilinmiyor', neden: 'ENGEL: ' + ek0.ad, engel: ek0.ad, engelKesin: ek0.kesin, title: document.title || '' } : { durum: 'bilinmiyor', neden: 'sayfa çok kısa' }; }
    function fiyatBak(yer) {
      if (!(kartFiyat > 0) || yer < 0) return { fiyatDurum: '', sayfaFiyatlari: '' };
      var basliklar = ['benzer ürün', 'benzer kitap', 'bunlar da ilgini', 'ilginizi çekebilir', 'birlikte al', 'önerilen ürün', 'son incelenen',
        'son gezdiğin', 'müşteriler bunları', 'bu ürünü alanlar', 'beğenebileceğin', 'customers who', 'sponsorlu ürün'];
      var kes = -1;
      for (var b = 0; b < basliklar.length; b++) { var bi = t.indexOf(basliklar[b]); if (bi >= 0 && (kes < 0 || bi < kes)) kes = bi; }
      var re = /₺\s?(\d{1,3}(?:\.\d{3})+|\d+)(?:[.,]\s?(\d{2}))?|(\d{1,3}(?:\.\d{3})+|\d+)(?:[.,]\s?(\d{2}))?\s?(?:tl(?![a-zçğıöşü])|₺)/g;
      // Taksit ("9 x 5,96 TL"), üyelik ("Plus ile", "Platin üyelere"), kargo/puan satırı ve eşik ("150 TL üzeri") fiyatı DOĞRULAMA sayılmaz:
      // kart yanlışlıkla bu fiyatlardan birini okuduysa (Pazarama Plus, Ana 47) aynı sayı sayfada da geçer, şüphe yanlışlıkla kalkmasın.
      var ozelOnce = /(taksit|üye|plus|platin|prime|premium|kulüp|kargo|puan|kazan|kart ile|ile öde)/;
      var m, ana = [], oneri = 0, uzak = 0, ozel = 0, yakin = [], ozelIz = '';
      while ((m = re.exec(t)) !== null) {
        var tam = m[1] || m[3], kur = m[2] || m[4];
        var v = parseInt(tam.replace(/\./g, ''), 10) + (kur ? parseInt(kur, 10) / 100 : 0);
        var esit = Math.abs(v - kartFiyat) < 0.005;
        var yakinda = m.index >= yer - 2500 && m.index <= yer + 1000;
        if (kes >= 0 && m.index > kes) { if (esit) oneri++; continue; }
        if (yakinda && yakin.length < 6) yakin.push(m[0].trim());
        if (!esit) continue;
        // Bağlam yalnız bu fiyata ait kısa parça: önceki fiyatta ya da cümle sonunda kesilir (açıklamadaki "kargo" sözü 56,00 TL'yi bozmasın)
        // 22.42 (Ana 54): "Şimdi Plus'lı Ol" bir davet düğmesidir, üyelik fiyatı satırı değildir; sonrasındaki fiyat herkesin fiyatıdır (Pazarama
        // Hayvan Çiftliği 60,20 TL: dar ekranda sabit çubuk "ile 57,19 TL Şimdi Plus'lı Ol 60,20 TL Sepete Ekle" [Mac canlı 375 px, 22.11.2026]).
        // "X TL ile Y TL" biçiminde "ile"den sonra gelen fiyat üyelik (Plus) fiyatıdır: doğrulama sayılmaz.
        var once = t.slice(Math.max(0, m.index - 30), m.index).split(/[.!?·|]|tl(?![a-zçğıöşü])|₺/).pop().replace(PLUS_DAVET, ' '), sonra = t.slice(m.index + m[0].length, m.index + m[0].length + 15);
        if (/(^|\s)ile\s*$/.test(once)) { if (esit) ozel++; continue; }
        // 23.2 (Ana 106): Kitantik satırı «Kargo | Alıcı Öder | Fiyat | % 10 | 630,00 TL | 700,00 TL»: «kargo» önceki satırın adıdır, tutar «Fiyat» satırındaki satış fiyatıdır (700 üstü çizili) [KANITLI Mac 24.12.2026, gerçek sayfa].
        // Yalnız bu kalıp (… öder + fiyat + isteğe bağlı % rozeti) ayrılır; «kargo fiyatı», «kargo ücreti 140 TL», taksit ve üyelik satırları eskisi gibi doğrulama sayılmaz.
        var fiyatSatiri = /(?:alıcı|satıcı) öder\s+fiyat\s*:?\s*(?:%\s?\d{1,2}\s*)?$/.test(once);
        if (/\d\s?[x×]\s?$/.test(once) || (ozelOnce.test(once) && !fiyatSatiri) || /^\s?('?(den|dan|ten|tan)|ve üzeri|üzeri|üstü)/.test(sonra)) { ozel++; if (esit && !ozelIz) ozelIz = (once + m[0] + sonra).trim(); continue; }
        if (yakinda) ana.push(m.index); else uzak++;
      }
      var fd = ana.length ? 'aynı' : (uzak ? 'uzakta' : (ozel ? 'yalnız taksit/üyelik/kargo satırında' : (oneri ? 'öneri bölümünde' : 'görülmedi')));
      // 22.41 (Ana 52): dar ekranda (telefon) site satın alma kutusunu sayfanın EN ALTINA, ekrana sabit bir çubuk olarak koyar; yazı sırasında
      // "benzer ürünler"den sonra gelir ve "öneri bölümünde" sanılıyordu (Pazarama 312,17: iPad 22.40; Mac tarayıcısında 375 px genişlikte
      // aynısı görüldü, çubuğun kabı position:fixed [KANITLI 22.11.2026]). Ekrana sabit (fixed/sticky), kısa, içinde satın alma düğmesi olan
      // bir kutuda kart fiyatı (taksit/üyelik satırı dışında) yazıyorsa "aynı (sabit satın alma çubuğu)". Öneri kartları ekrana sabit değildir.
      if (fd.indexOf('yalnız') === 0 && ozelIz) yakin.push('kart fiyatının geçtiği yer: «' + ozelIz + '»'); // 22.99: yalnız rapor (Kitantik'te aynı fiyat görünürken bu yazıldı; neden BİLİNMİYOR, gerçek sayfa kaydı yok)
      if (fd !== 'aynı') { var cb = sabitCubuk(); if (cb) { fd = 'aynı'; yakin.push(cb + ' (sabit çubuk)'); } }
      return { fiyatDurum: fd, sayfaFiyatlari: yakin.join(' ; ') };
    }
    function sabitCubuk() {
      try {
        var els = body.querySelectorAll('div,section,aside,footer,form'), bak = 0;
        for (var i = 0; i < els.length && bak < 4000; i++) {
          var e = els[i]; bak++;
          var ps = window.getComputedStyle(e).position;
          if (ps !== 'fixed' && ps !== 'sticky') continue;
          var et = (e.innerText || '').toLocaleLowerCase('tr').replace(/\s+/g, ' ');
          if (et.length < 5 || et.length > 400 || !/sepete ekle|sepete at|hemen al|satın al|add to cart|buy now/.test(et)) continue;
          var r2 = /(\d{1,3}(?:\.\d{3})+|\d+)(?:[.,]\s?(\d{2}))?\s?(?:tl(?![a-zçğıöşü])|₺)/g, m2;
          while ((m2 = r2.exec(et)) !== null) {
            var v2 = parseInt(m2[1].replace(/\./g, ''), 10) + (m2[2] ? parseInt(m2[2], 10) / 100 : 0);
            if (Math.abs(v2 - kartFiyat) >= 0.005) continue;
            var o2 = et.slice(Math.max(0, m2.index - 30), m2.index).split(/tl(?![a-zçğıöşü])|₺/).pop().replace(PLUS_DAVET, ' ');
            if (/(^|\s)ile\s*$/.test(o2)) continue;
            if (/\d\s?[x×]\s?$/.test(o2) || /(taksit|üye|plus|platin|prime|premium|kulüp|kargo|puan|kazan|kart ile|ile öde)/.test(o2)) continue;
            return m2[0].trim();
          }
        }
      } catch (e) { }
      return '';
    }
    function don(o, yer) { var f = fiyatBak(yer); o.fiyatDurum = f.fiyatDurum; o.sayfaFiyatlari = f.sayfaFiyatlari; return o; }
    if (varKalip) {
      var vk = null;
      try { vk = t.match(new RegExp(varKalip, 'i')); } catch (e) { }
      if (vk) return don({ durum: 'var', neden: 'site kuralı: ' + vk[0], title: document.title || '' }, vk.index);
    }
    var yok = ['tükendi', 'tükenmiştir', 'stokta yok', 'stok yok', 'stokta bulunmuyor', 'stokta kalmadı',
      'temin edilemiyor', 'tedarik edilemiyor', 'tedarik bekleniyor', 'satışta değil', 'satışa kapalı',
      'haber ver', 'stoğa girince', 'şu anda mevcut değil', 'currently unavailable', 'out of stock',
      'sold out', 'satıldı', 'temin edilemedi', 'ürün satıştan kaldırıldı',
      // 22.39 (Ana 50): Kitapyurdu ürün sayfası "SATIŞ YOK (kitapyurdu.com'da SATIŞ DIŞI)" [KANITLI: Mac'ten kaydedilen gerçek sayfa 57032, 21.11.2026];
      // eskiden "işaret bulunamadı" çıkıyordu (iPad 22.38 Kefaret). Kural 4: kayıtlı 23 gerçek sayfada bu sözler 0 kez geçiyor.
      'satış yok', 'satış dışı'];
    var var_ = ['sepete ekle', 'sepete at', 'hemen al', 'add to cart', 'buy now', 'sepete git'];
    function ilk(liste) {
      var en = -1, kelime = '';
      for (var i = 0; i < liste.length; i++) {
        var k = t.indexOf(liste[i]);
        if (k >= 0 && (en < 0 || k < en)) { en = k; kelime = liste[i]; }
      }
      return { yer: en, kelime: kelime };
    }
    var yi = ilk(yok), vi = ilk(var_);
    var sifir = t.search(/stok aded[iı]\s*:?\s*0(?!\d)/);
    if (sifir >= 0 && (yi.yer < 0 || sifir < yi.yer)) yi = { yer: sifir, kelime: 'stok adedi 0' };
    var durum = 'bilinmiyor';
    if (vi.yer < 0 && yi.yer >= 0) durum = 'yok';
    else if (yi.yer < 0 && vi.yer >= 0) durum = 'var';
    else if (yi.yer >= 0 && vi.yer >= 0) durum = yi.yer < vi.yer ? 'yok' : 'var';
    var neden = durum === 'var' ? vi.kelime : (durum === 'yok' ? yi.kelime : 'işaret bulunamadı');
    // 22.64 (Ana 71, B4): stok işareti yoksa ve sayfa bir ENGEL sayfasıysa (Cloudflare "Access denied · error 1015 · you are being rate limited")
    // neden "ENGEL" yazılır; stokOku bunu görünce bekleyip bir kez yeniden açar. Kanıt: Mac Chromium 4.12.2026, Pandora «Hayvan Çiftliği» 45,00 TL:
    // sayfa gezme 4. sayfada "access denied" aldıktan hemen sonra açılan ürün sayfası başlığı "Access denied | www.pandora.com.tr used Cloudflare
    // to restrict access", metin 393 harf; aynı sayfa ayrı açılınca "Sepete Ekle" var. Yalnız işaret YOKKEN bakılır (var/yok kararı değişmez).
    var engel = durum === 'bilinmiyor' ? engelBul() : null;
    if (engel) neden = 'ENGEL: ' + engel.ad;
    var sonuc = don({ durum: durum, neden: neden, title: document.title || '' }, durum === 'var' ? vi.yer : -1);
    if (engel) { sonuc.engel = engel.ad; sonuc.engelKesin = engel.kesin; }
    // 22.41 (Ana 52): sitenin kendi satışı yok, öteki satıcıların teklifleri var (Amazon "Satın Alma Seçeneklerini Gör"): teklif listesi ayrıca okunur (stokOku)
    if (durum === 'bilinmiyor' && /satın alma seçeneklerini gör|tüm satın alma seçenekleri|see all buying options|seçeneğin başlangıç fiyatı/.test(t)) sonuc.teklifVar = true;
    return sonuc;
  } catch (e) { return { durum: 'bilinmiyor', neden: String(e) }; }
}


// ---------------------------------------------------------------
// 22.74 (Ana 84, iş 29) · KISALTILMIŞ BASKIYI ÜRÜN SAYFASINDAN TANIMA. KARAR (Fatih 11.12.2026 22:32 ve 22:42, Claude'un önerisi onaylandı):
// ürün sayfasında sayfa sayısı aynı kitabın öteki baskılarından çok azsa ya da açıklamada kısaltma sözü (sadeleştirilmiş, kısaltılmış, uyarlanmış,
// özet, "… öğrencileri için") varsa ilan "kısaltılmış olabilir" satırına iner, GİZLENMEZ. Düz "çocuk" sözü tek başına iz değildir. Sayfa sayısı öteki
// baskılarla uyumluysa başlıktaki "çocuk/gençlik" izi kalkar; "kısaltılmış/özet/sadeleştirilmiş" izi kalır. Ölçüt GÖRELİ (Küçük Prens'in bütün tam
// baskıları kısadır, kısa baskı işaretlenmez). Sayfa sayısını yazmayan sitede davranış değişmez. Okuma mevcut stok sayfası okuyucusuna eklendi (Kural 9).
// Neden [KANITLI iPad 22.73 + ekran]: Nutuk en ucuz 5'in 4'ü 112–150 sayfalık çocuk baskısıydı (BKM Evrensel 150 s., kapak "İlkokul ve Ortaokul
// Öğrencileri İçin"), başlıkta yalnız "Nutuk" yazıyordu.
// Sayfada çalışır (ürün sayfası). Dönüş: { sayfa: N | 0, kaynak: "sayfa" | "ld", aralik: "1-25" (pazar yeri aralığı: SAYI DEĞİL), soz: kısaltma sözü }.
// Gerçek sayfa kanıtı (Mac Chromium 11.12.2026, araclar/ana84-sinama.js): öneri bölümündeki başka ürün adları ("Oliver Twist-Kısaltılmış Metin")
// söz sayılmasın diye metin, ürünün kendi satın alma düğmesinden SONRAKİ ilk öneri başlığında kesilir; üst menüdeki "çok satanlar" kesmez.
// 22.99 (Ana 102): "gizliSec" (kurallar.json "urunGizliSec", yalnız D&R): dar ekranda sitenin ürün açıklaması kapalı sekmede kalır, görünen metinde (innerText) hiç yoktur.
// Sayfa sayısı ya da kısaltma sözü görünen metinde bulunamazsa ürünün KENDİ açıklama bölümünün sayfa kodundaki metni okunur (öneri bölümü o kapsayıcının dışındadır).
// Kanıt [KANITLI Mac 24.12.2026]: D&R Evrensel Nutuk 52,43 TL, 1180 px'te «Sayfa Sayısı: 152» okunuyor, 375 px'te okunmuyor; 12 kayıtlı D&R ürün sayfasında kapsayıcı tam 1 kez geçiyor.
// Kuralı olmayan sitede davranış değişmez. "isbn": ürünün kendi künyesindeki tek ISBN (kisaltmaTasi kullanır; birden çok farklı ISBN varsa boş kalır).
function kisaltmaOku(gizliSec) {
  try {
    var body = document.body; if (!body) return null;
    var t = String(body.innerText || '').toLocaleLowerCase('tr').replace(/\s+/g, ' ');
    var REC = ['ilginizi çekebil', 'benzer ürün', 'benzer kitap', 'bunlar da ilgini', 'bunlara da göz', 'birlikte al', 'önerilen ürün', 'son incelenen', 'son gezdiğin', 'son gezilen',
      'müşteriler bunları', 'bu ürünü alanlar', 'bu ürüne bakanlar', 'beğenebileceğin', 'customers who', 'sponsorlu ürün', 'yazarın diğer', 'yazarın tüm', 'yayınevinin diğer', 'son gezdikler', 'sizin için seçtik', 'öneriler'];
    var YORUM = ['yanıtla', 'yorum yaz', 'yorumunu yaz', 'değerlendirme yaz']; // yalnız söz aramasını keser (erken kesim yalnız sözü kaçırır, yanlış işaret koymaz)
    // 22.74 (Ana 84): okur yorumları da kesilir ("Yanıtla" düğmesi yalnız yorumlarda): Kitapyurdu'nda söz yorumdan geliyordu (Mac 11.12, 40,50 TL «Kısaltılmış ama…»).
    // Öneri bölümü yalnız ürünün kendi satın alma düğmesinden SONRA aranır (üst menüdeki "öneriler" gibi sözler kesmesin).
    var se = t.search(/sepete ekle|sepete at|hemen al|satın al|add to cart/), kes = t.length;
    for (var i = 0; i < REC.length; i++) { var k = t.indexOf(REC[i], se > 0 ? se : 0); if (k >= 0 && k < kes) kes = k; }
    var a = t.slice(0, kes), o = { sayfa: 0, kaynak: '', soz: '', aralik: '', isbn: '', dil: '', kodSayfa: 0 };
    function yorumsuz(y, bas) { var ks = y.length; for (var yi = 0; yi < YORUM.length; yi++) { var ky = y.indexOf(YORUM[yi], bas); if (ky >= 0 && ky < ks) ks = ky; } return y.slice(0, ks); }
    function sayfaAl(y, kaynak) {
      var m = y.match(/sayfa\s*say[ıi]s[ıi]\s*[:\-–]?\s*(\d{1,4})(\s*[-–]\s*\d{1,4})?/);
      // 22.74: SahafPazar künyesi "Sayfa 424 Dil Türkçe" (Mac 11.12): yalnız ardından künye sözü gelirse
      if (!m) m = y.match(/(?:^|\s)sayfa\s+(\d{2,4})()\s+(?:dil|cilt|ebat|isbn|basım|kağıt|kapak)/);
      if (m && m[2]) o.aralik = m[0].replace(/^.*?(\d)/, '$1');
      else if (m) { var n = parseInt(m[1], 10); if (n >= 16 && n <= 3000) { o.sayfa = n; o.kaynak = kaynak; } }
    }
    var aS = yorumsuz(a, se > 0 ? se : 0);
    // 23.6 (H16): kısaltma sözü yalnız ürünün KENDİ açıklamasında aranır. n11 «Bunlar İlgini Çekebilir» şeridi ve Kitapyurdu «En yaygın eserleri» listesindeki başka kitabın adı («Ateşten Gömlek (Sadeleştirilmiş Metin)») Sinekli Bakkal, Yaban ve
    // İnce Memed'e «kısaltılmış» işareti koyuyordu [KANITLI gerçek sayfa 26.12.2026]. Söz bir bağlantının içindeki ürün adındaysa sayılmaz (cümle içindeki tek sözcüklük bağlantı sayılır).
    // 2. tur (denetçi 2 B2): şerit başlığından sonrasını kesen liste kaldırıldı; şerit açıklamadan ÖNCE geliyorsa ürünün kendi «kısaltılmış baskıdır» sözü de okunmuyordu, açıklamadaki «ilgini çekebilir» cümlesi de kesiyordu.
    var BAG = null;
    function bagIcinde(y, bas, son, w) {
      if (!body.querySelectorAll) return false;
      if (!BAG) { BAG = []; var h1l = body.querySelectorAll('h1'), kendi = String(document.title || ''); for (var hi = 0; hi < h1l.length && hi < 4; hi++) kendi += ' | ' + String(h1l[hi].textContent || ''); kendi = kendi.toLocaleLowerCase('tr').replace(/\s+/g, ' '); /* sayfanın kendi adı bağlantı olsa da sayılır */ var bl0 = body.querySelectorAll('a[href]'); for (var bi = 0; bi < bl0.length && bi < 3000; bi++) { var bt = String(bl0[bi].textContent || ''); if (bt.length < 400 && /leştir|altıl|altar|etlen|uyarlan|özet|öğrenc|düzeyine/i.test(bt)) { bt = String(bl0[bi].innerText || bt).toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim(); if (bt.length > 8 && kendi.indexOf(bt) < 0) BAG.push(bt); } } }
      for (var bj = 0; bj < BAG.length; bj++) { var bx = BAG[bj].indexOf(w); if (bx < 0 || BAG[bj].length < w.length + 4) continue; var by = y.indexOf(BAG[bj], Math.max(0, bas - bx - 2)); if (by >= 0 && by <= bas && by + BAG[bj].length >= son) return true; }
      return false;
    }
    sayfaAl(a, 'sayfa');
    if (!o.sayfa) {
      var ld = document.querySelectorAll('script[type="application/ld+json"]');
      for (var j = 0; j < ld.length && !o.sayfa; j++) { var q = String(ld[j].textContent || '').match(/"numberOfPages"\s*:\s*"?(\d{1,4})/); if (q) { var n2 = parseInt(q[1], 10); if (n2 >= 16 && n2 <= 3000) { o.sayfa = n2; o.kaynak = 'ld'; } } }
    }
    // 23.6 (H30): künyedeki dil satırı («Basım Dili: Almanca», «Yayın Dili Türkçe», «Dil: İngilizce»). İzin verilen kalıp (Kural 41): yalnız satır adından hemen sonra gelen dil adı; «Orijinal Dili» ve düz cümle sayılmaz.
    var dlR = /(?:^|[^a-zçğıöşü] ?)(?:(orijinal|özgün|çeviri|kaynak) )?(basım dili|yayın dili|kitap dili|kitabın dili|dili|dil)(?: seçenekleri)?(\s*:\s*|\s+)(türkçe|almanca|ingilizce|fransızca|rusça|arapça|ispanyolca|italyanca|osmanlıca|farsça|kürtçe)(?![a-zçğıöşü])(?!\s*[-,\/&]\s*(?:türkçe|almanca|ingilizce|fransızca)| ve )/g, dlM;
    while (!o.dil && (dlM = dlR.exec(a)) !== null) { if (dlM[1] || (dlM[2] === 'kitabın dili' && !/:/.test(dlM[3])) || (!/ dili$/.test(dlM[2]) && (!/:/.test(dlM[3]) || !/^\s*(?:$|[\d.,;|(*]|cilt|sayfa|boyut|ebat|kağıt|kapak|ilk|baskı|basım|barkod|isbn|yayın|çevir|marka|kitap|sepete|tüm|ürün|stok|hamur|tür|orijinal|ağırlık|yazar|kategori)/.test(a.slice(dlR.lastIndex))))) continue; o.dil = dlM[4]; }
    // 23.6 (H30, H33): Hepsiburada'nın sayfa kodundaki «Sayfa Sayısı» özelliği (yazarın okunduğu listeyle aynı biçim; TAM 1 ayrı sayı varsa). Bu sayı güvenilir DEĞİL (Çankaya ve Yaban'da «100» yazıyor, kitap 720 ve ≈425 sayfa
    // [KANITLI gerçek sayfa 26.12.2026]): işaret koymaz, ölçüye girmez; yalnız «aynı yayınevi + aynı sayfa» eşleşmesinde kullanılır.
    var rsE = document.getElementById ? document.getElementById('reduxStore') : null; if (rsE) { var rsR = /"name"\s*:\s*"Sayfa Say(?:ı|\\u0131)s(?:ı|\\u0131)"\s*,\s*"property"\s*:\s*"(\d{2,4})"/g, rsM, rsL = {}, rsN = []; while ((rsM = rsR.exec(String(rsE.textContent || ''))) !== null) if (!rsL[rsM[1]]) { rsL[rsM[1]] = 1; rsN.push(+rsM[1]); } if (rsN.length === 1) o.kodSayfa = rsN[0]; }
    // 22.99: ürünün kendi açıklama bölümü görünen metinde yoksa sayfa kodundan (parçalar arasına boşluk konur: <b>Sayfa Sayısı: </b>152)
    var gz = '';
    if (gizliSec) {
      var bl = document.querySelector(gizliSec);
      if (bl) {
        var prc = [], yr = document.createTreeWalker(bl, 4, null), dg;
        while ((dg = yr.nextNode()) && prc.length < 4000) { if (!/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test((dg.parentNode || {}).nodeName || '')) prc.push(dg.nodeValue); }
        gz = prc.join(' ').toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
        if (gz.length < 20 || t.replace(/\s/g, '').indexOf(gz.replace(/\s/g, '').slice(0, 60)) >= 0) gz = ''; // bölüm zaten görünüyor
        for (var gi = 0; gi < REC.length; gi++) { var gk = gz.indexOf(REC[gi]); if (gk >= 0) gz = gz.slice(0, gk); }
        if (gz) { o.gizli = true; if (!o.sayfa && !o.aralik) sayfaAl(gz, 'gizli'); }
      }
    }
    // 22.99: künyedeki ISBN ("ISBN : 978…", "Barkod: 978…", Dost/Halk "Stok Kodu : 978…"); yalnız tek bir numara varsa alınır. Türkçe küçültmede "ISBN" → "ısbn"
    var isR = /(?:[iı]sbn(?:\s*-?\s*13)?|barkod|stok kodu)[\s:\-–\u200e\u200f]*(97[89][\d\-]{10,14})/g, isM, isL = {}, isN = [];
    while ((isM = isR.exec(a + ' ' + gz)) !== null) { var isT = isM[1].replace(/-/g, ''); if (isT.length === 13 && !isL[isT]) { isL[isT] = 1; isN.push(isT); } }
    if (isN.length === 1) o.isbn = isN[0];
    var tamRe = /(tam metin|kısaltılmamış|kısaltılmadan|sadeleştirilmemiş|sadeleştirilmeden|orijinal metin|eksiksiz metin)/;
    // Denetçi O7: "özetlenen/özetlenebilir", "300 dile uyarlanan" söz değildir; yalnız metnin kendisinin değiştiğini söyleyen biçimler sayılır.
    var re = /(sadeleştiril(?:miş|miştir|erek)|sadeleştirerek|kısaltıl(?:mış|mıştır|arak)|kısaltarak|özetlen(?:miş|miştir|erek)|basitleştiril(?:miş|miştir|erek)|uyarlan(?:mış|mıştır|arak)|özet (?:halinde|hâlinde|metin|baskı)|(?:ilkokul|ortaokul|lise|ilköğretim|ortaöğretim|ilk ve ortaokul)[a-zçğıöşü]*\s(?:ve\s(?:ortaokul|lise|ortaöğretim)[a-zçğıöşü]*\s)?öğrencileri(?:ne|nin)?\s(?:için|yönelik)|çocukların düzeyine)/g, h;
    function sozAl(aS) { re.lastIndex = 0; while ((h = re.exec(aS)) !== null) {
      var w = h[0], once = aS.slice(Math.max(0, h.index - 45), h.index);
      if (/^uyarlan/.test(w) && /(film|sinema|tiyatro|dizi|sahne|beyaz ?perde|opera|müzikal|ekran|oyun|animasyon|çizgi film|dil|dile|dilde)[a-zçğıöşü]*\s(?:\S+\s){0,3}$/.test(once)) continue;
      // "tam metin" YAKINDA (±150 harf) yazıyorsa sadeleştirme/uyarlama/okur sözü kısaltma sayılmaz (denetçi O7); sayfanın başka yerindeki başka ürün adı
      // ("Öğrenciler İçin Nutuk (Tam Metin)") sayılmaz.
      if (!/^kısalt|^özet/.test(w) && tamRe.test(aS.slice(Math.max(0, h.index - 150), h.index + w.length + 150))) continue;
      if (bagIcinde(aS, h.index, h.index + w.length, w)) continue; // 23.6 (H16)
      o.soz = w.slice(0, 50); o.sozCevre = aS.slice(Math.max(0, h.index - 40), h.index + w.length + 40).trim(); break;
    } }
    sozAl(aS); if (!o.soz && gz) sozAl(yorumsuz(gz, 0)); // 22.99
    // 23.0 (Ana 102): «… öğrenciler için … düzenlenmiştir / hazırlanmıştır»: baskının kendisi öğrenci baskısıdır. Neden [KANITLI bulut 24.12.2026]: D&R Özlem Nutuk 94,75 TL'nin açıklaması bunu yazıyor,
    // sayfa sayısı yazmıyor; "ilköğretim öğrencileri için" kalıbı tutmadığı için en ucuz sayıldı. Yalnız aynı cümlede düzenleme eylemi varsa; övgü ("öğrenciler için vazgeçilmez kaynak"), soru/etkinlik/sözlük eki,
    // üniversite ve araştırmacı baskısı söz değildir. Başka baskının adı ("Öğrenciler İçin Nutuk (2 Cilt)") eylem taşımadığı için sayılmaz.
    // 23.1 (Ana 104, denetçi 3 ve ikinci tur 1): kural TERSİNE çevrildi. Eskiden arada yasak söz yoksa sayılıyordu; övgü cümleleri başka sözcüklerle hep kaçıyordu ("okunması gereken bu klasik … hazırlanmıştır").
    // Artık yalnız doğrudan söyleyen kalıp sayılır: «öğrenciler için» + (… tarafından) + yalnız "nasıl" bildiren sözler (özel olarak, sade bir dille …) + eylem. Kuşkuda işaret KONMAZ (tam baskı aşağı inmesin).
    // «… öğrencileri için» yalnız okul düzeyiyle sayılır (fakülte, bölüm, açıköğretim, yüksekokul değil). «hazırlanan / hazırlanmış» ardından kitabın kendisi gelmelidir (100 Temel Eser listesi, ek, dizin değil).
    function ogrenciAl(y) {
      var r2 = /öğrenciler(?:i|e)?(?:ne|nin)?\s(?:için|yönelik)([^.!?]{0,130}?)(?:düzenlen|hazırlan|derlen|sadeleş|kaleme alın)(?:miş|mış|di|dı|en|an)/g, m2;
      var nasil = /^\s*(?:(?:özel|özellikle|olarak|özenle|titizlikle|sade|yalın|akıcı|kolay|kolayca|anlaşılır|anlaşılabilir|bir|dille|dilde|dil|üslupla|anlatımla|biçimde|şekilde|günümüz|türkçe'?siyle|türkçe'?sine|yeniden|baştan|seviyelerine|düzeylerine|yaşlarına|uygun|göre|ve|resimli|resimlerle|örneklerle|seçilerek|sadeleştirilerek|kısaltılarak|özetlenerek|uyarlanarak)[,;]?\s+)*$/;
      while ((m2 = r2.exec(y)) !== null) {
        var o2 = y.slice(Math.max(0, m2.index - 40), m2.index), ara = m2[1].replace(/[‘’`´]/g, "'").replace(/^\s*[;,:]/, ' '), son = y.slice(m2.index + m2[0].length, m2.index + m2[0].length + 90).split(/[.!?]/)[0];
        if (/üniversite|yüksek ?lisans|yüksek ?öğretim|yüksek ?okul|açık ?öğretim|araştırmacı|akademisyen|yabancı|öğretmenler|okurlar|yetişkin/.test(o2)) continue;
        if (/(?:soru|test|etkinlik|sözlü|dizin|ekler|notlar|önsöz|kronoloji|kılavuz|rehber|liste)[a-zçğıöşü]*,?\s$/.test(o2)) continue;
        if (/^öğrencileri/.test(m2[0]) && !/(?:sınıf|okul|lise|öğretim|eğitim|kademe|yaş)[a-zçğıöşü]*\s(?:grubu\s)?$/.test(o2)) continue;
        var tr = ara.match(/^([^;,:]{0,70}\s)tarafından(?=\s)/);
        if (tr) { if (/(?:^|\s)(?:bu|olan|olup)\s|eser|kitap|kitab|klasik|roman|baskı|çeviri|kayna[kğ]|vazgeçilmez|liste|soru|test|etkinlik|sözlük/.test(tr[1])) continue; ara = ara.slice(tr[0].length); }
        if (!nasil.test(ara)) continue;
        if (!(/m[iı]ş$/.test(m2[0]) && /^t[iı]r/.test(son)) && !(/d[iı]$/.test(m2[0]) && !/^[a-zçğıöşü]/.test(son)) &&
          (!/^\s(?:\S+\s){0,3}?(?:kitap|kitab|eser|baskı|edisyon|seri|dizi|roman|klasik|çalışma)/.test(son) || /temel eser|liste(?!len)|^\s(?:\S+\s){0,3}?(?:ek|dizin|not|önsöz|kronoloji|sözlük|soru|etkinlik|gezi|rehber|müfredat|program|sınav)/.test(son))) continue; // 23.2: «öğrenciler için hazırlanan sınav rehberinde önerilen kitap» baskıyı anlatmaz
        if (tamRe.test(y.slice(Math.max(0, m2.index - 150), m2.index + m2[0].length + 150))) continue;
        return 'öğrenciler için';
      }
      return '';
    }
    if (!o.soz) o.soz = ogrenciAl(aS) || (gz ? ogrenciAl(yorumsuz(gz, 0)) : '');
    return o;
  } catch (e) { return { hata: String(e) }; }
}

// ---------------------------------------------------------------
// Ana sayfada çalışır: sitenin kendi arama kutusunu bulur, yazar ve aratır. (sürüm 13'teki ile aynı)
// ---------------------------------------------------------------
function aramaKutusunaYaz(sorgu) {
  try {
    var kutu = null, skor = 0;
    var girdiler = document.querySelectorAll('input');
    for (var i = 0; i < girdiler.length; i++) {
      var g = girdiler[i];
      var tip = (g.getAttribute('type') || 'text').toLowerCase();
      if (['text', 'search', ''].indexOf(tip) < 0) continue;
      var bilgi = ((g.name || '') + ' ' + (g.id || '') + ' ' + (g.placeholder || '') + ' ' +
        (g.className || '') + ' ' + (g.getAttribute('aria-label') || '')).toLowerCase();
      var s = 0;
      if (tip === 'search') s += 3;
      if (/search|arama|ara|query|keyword|kelime|filter_name|field-keywords|(^|\s)q(\s|$)/.test(bilgi)) s += 2;
      if (s > skor) { skor = s; kutu = g; }
    }
    if (!kutu) return 'kutu-yok';
    var yazici = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    kutu.focus();
    yazici.call(kutu, sorgu);
    kutu.dispatchEvent(new Event('input', { bubbles: true }));
    kutu.dispatchEvent(new Event('change', { bubbles: true }));
    var form = kutu.form;
    if (form) {
      var dugme = form.querySelector('button[type=submit], input[type=submit], button');
      if (dugme) { dugme.click(); return 'dugme'; }
      if (form.requestSubmit) form.requestSubmit(); else form.submit();
      return 'form';
    }
    var ust = kutu.parentElement;
    for (var d = 0; d < 5 && ust; d++) {
      var adaylar = Array.prototype.slice.call(ust.querySelectorAll('button, input[type=submit], input[type=button], [role=button], a'))
        .concat(Array.prototype.slice.call(ust.querySelectorAll('span, div, i')));
      for (var c = 0; c < adaylar.length; c++) {
        var b = adaylar[c];
        if (b === kutu || b.contains(kutu)) continue;
        var bt = ((b.textContent || '') + ' ' + (b.getAttribute('aria-label') || '') + ' ' + (b.getAttribute('title') || '') + ' ' +
          (b.getAttribute('class') || '') + ' ' + (b.getAttribute('id') || '') + ' ' + (b.value || '')).toLowerCase().trim();
        if ((b.textContent || '').trim().length > 20) continue;
        if (/(^|\s|-)(ara|search|bul|arama)(\s|-|$)|search-?(btn|button|icon)|btn-?search|fa-search/.test(bt)) { b.click(); return 'yakin-dugme'; }
      }
      ust = ust.parentElement;
    }
    ['keydown', 'keypress', 'keyup'].forEach(function (t) {
      kutu.dispatchEvent(new KeyboardEvent(t, { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true }));
    });
    return 'enter';
  } catch (e) { return 'hata: ' + e; }
}

// ---------------------------------------------------------------
// Sonuç okunamazsa: sayfada ne göründüğünü kısaca alır (teşhis için).
// ---------------------------------------------------------------
// 22.21: sayfanın TAMAMINDA "sonuç yok" yazısı aranır (yok: arama sayfasındaki kalıp listesinin aynısı; ipucu: daha geniş sözcükler, yalnız teşhis için).
// Neden: Letgo boş sonuç sayfası "sonuç bulunamadı" diyor (Fatih Safari'de gördü) ama motor ilk 15.000 harfte bulamadı.
function sayfaOzeti() {
  try {
    var ham = (document.body && document.body.innerText) || '';
    var t = ham.replace(/\s+/g, ' ').trim();
    var k = t.toLocaleLowerCase('tr');
    function parcalar(re, en) {
      var o = [], m; re.lastIndex = 0;
      while ((m = re.exec(k)) && o.length < en) { o.push({ i: m.index, s: t.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40) }); if (!m[0].length) re.lastIndex++; }
      return o;
    }
    var yok = parcalar(/(?<![\d.,])0\s*sonuç|(?<![\d.,])0\s*ilan bulundu|(?<![\d.,])0\s*kitap bulundu|listelenecek ürün bulunamadı|sonuç bulunamadı|ürün bulunamadı|eşleşen ürün bulunamadı|ilan bulunamadı|kitap bulunamadı|aradığını bulamadık|aradığınızı bulamadık|sonuç yok/g, 2);
    var ipucu = parcalar(/bulunamad|bulamad|ilan yok|eşleşen|hiç sonuç|sonuç çıkmadı/g, 3);
    // 22.22 teşhis: sayfa kodunda (HTML; görünmeyen yazı, görsel açıklaması, sayfa verisi dahil) 'yok' izleri, tarayıcı genişliği ve kimliği.
    var html = '', hp = [];
    try { html = document.documentElement.outerHTML || ''; } catch (e) { }
    var hk = html.toLocaleLowerCase('tr'), hre = /bulunamad|ilan bulundu|aramanızda|sonuç bulun|"total[a-z_]*"\s*:\s*\d+|"count"\s*:\s*\d+|__next_data__/g, hm;
    while ((hm = hre.exec(hk)) && hp.length < 8) hp.push(hm.index + ": " + html.slice(Math.max(0, hm.index - 60), hm.index + hm[0].length + 60).replace(/\s+/g, ' '));
    return { title: document.title || '', url: location.href, metin: t.slice(0, 600), uzunluk: t.length, hamUzunluk: ham.length, yok: yok, ipucu: ipucu,
      tamMetin: t.slice(0, 4000), htmlUzunluk: html.length, htmlParca: hp, gen: window.innerWidth, ua: String(navigator.userAgent || '').slice(0, 160) };
  } catch (e) { return { hata: String(e) }; }
}

// ---------------------------------------------------------------
// Akakçe ürün sayfasında çalışır: satıcı satırlarını ve "N satıcı" yazısını okur.
// ---------------------------------------------------------------
function akakceSaticilar() {
  try {
    var fiyat = /\d{1,3}(?:[.\s]\d{3})*(?:,\d{1,2})?\s*(?:TL|₺)/;
    var satirlar = [];
    var lis = Array.prototype.slice.call(document.querySelectorAll('li')).filter(function (x) { return /satıcıya git/i.test(x.innerText || ''); });
    if (!lis.length) lis = document.querySelectorAll('li');
    for (var i = 0; i < lis.length && satirlar.length < 12; i++) {
      if (lis[i].querySelector('li')) continue;
      var t = (lis[i].innerText || '').replace(/\s+/g, ' ').trim();
      if (t.length < 10 || t.length > 300 || !fiyat.test(t)) continue;
      satirlar.push(t.slice(0, 160));
    }
    var m = ((document.body && document.body.innerText) || '').match(/(\d[\d.]*)\s*satıcı/i);
    // 23.2 (Ana 106): satıcı listesinin verisinde (yalnız "initialPgList" bölümü) resim adında geçen TEK ISBN; birden çoksa alınmaz. Kanıt [KANITLI Mac + bulut 24.12.2026]: YKY «Günümüz Türkçesiyle Nutuk» 9789750842955.
    var isb = [], adalar = document.querySelectorAll('astro-island[props*="initialPgList"]');
    for (var ai = 0; ai < adalar.length; ai++) { (String(adalar[ai].getAttribute('props') || '').match(/"imageUrl":\[0,"[^"]*"/g) || []).forEach(function (u) { (u.match(/97[89]\d{10}(?!\d)/g) || []).forEach(function (x) { if (isb.indexOf(x) < 0) isb.push(x); }); }); }
    return { satir: satirlar, isbn: isb.length === 1 ? isb[0] : '', saticiYazisi: m ? m[0] : '', title: document.title || '', url: location.href, durumS: document.readyState, uz: ((document.body && document.body.innerText) || '').length, li: document.querySelectorAll('li').length };
  } catch (e) { return { satir: [], hata: String(e) }; }
}

// ---------------------------------------------------------------
// Teşhis: ürünler ayrılamadıysa ilk 3 fiyatın çevresindeki yapıyı (etiket.sınıf) ve en yakın bağlantıyı döker.
// Siteye özel kural yazmak için kullanılır.
// ---------------------------------------------------------------
function kartYapisi() {
  try {
    var tek = /(?<![\d%.,])(\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?)\s*(?:TL|₺)|₺\s*(\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?)/i;
    var out = { kartlar: [], fiyatSinifi: [] };
    var gorulen = {};
    var els = document.body.querySelectorAll('span,div,p,strong,b,ins,em,small,td,li,a');
    for (var i = 0; i < els.length && out.kartlar.length < 3; i++) {
      var el = els[i];
      if (el.children.length > 3) continue;
      var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length < 3 || t.length > 45 || !tek.test(t)) continue;
      var yol = [], x = el;
      for (var k = 0; k < 7 && x && x !== document.body; k++) {
        var c = (x.getAttribute('class') || '').trim().split(/\s+/).slice(0, 2).join('.').slice(0, 40);
        yol.push(x.tagName.toLowerCase() + (c ? '.' + c : '') + '(' + (x.textContent || '').length + ')');
        x = x.parentElement;
      }
      var a = el.closest('a'), y = el;
      for (var m = 0; m < 7 && y && !a; m++) { y = y.parentElement; if (y) a = y.querySelector('a[href]'); }
      var bilgi = a ? ('href=' + (a.getAttribute('href') || '').slice(0, 70) + ' | yazı=' + (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90) +
        ' | title=' + (a.getAttribute('title') || '').slice(0, 50)) : 'bağlantı yok';
      if (gorulen[bilgi]) continue;
      gorulen[bilgi] = 1;
      out.kartlar.push({ fiyat: t, yol: yol.join(' < '), baglanti: bilgi });
    }
    var ps = document.querySelectorAll('[class*="price"],[class*="Price"],[class*="fiyat"],[class*="Fiyat"]');
    for (var j = 0; j < ps.length && out.fiyatSinifi.length < 4; j++) {
      var z = (ps[j].textContent || '').replace(/\s+/g, ' ').trim();
      if (z) out.fiyatSinifi.push(z.slice(0, 50));
    }
    return out;
  } catch (e) { return { hata: String(e) }; }
}

// ---------------------------------------------------------------
// Sürüm 17 teşhisi: ürünler hiç ayrılamayan sayfanın sadeleştirilmiş HTML parçası
// (yalnız class, href, title, alt, id; script/stil/üst-alt menü atılır). Siteye özel kural yazmak için.
// ---------------------------------------------------------------
function htmlDokum(sorgu) {
  try {
    function sadeY(x) { return String(x || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
    var klon = document.body.cloneNode(true);
    var cop = klon.querySelectorAll('script,style,svg,noscript,iframe,link,meta,path,picture,source');
    for (var i = 0; i < cop.length; i++) { if (cop[i].parentNode) cop[i].parentNode.removeChild(cop[i]); }
    var hepsi = klon.querySelectorAll('*');
    var tut = { 'class': 1, href: 1, title: 1, alt: 1, id: 1 };
    for (var j = 0; j < hepsi.length; j++) {
      var at = Array.prototype.slice.call(hepsi[j].attributes);
      for (var k = 0; k < at.length; k++) {
        var ad = at[k].name;
        if (!tut[ad]) hepsi[j].removeAttribute(ad);
        else if (at[k].value.length > 60) hepsi[j].setAttribute(ad, at[k].value.slice(0, 60));
      }
    }
    var parcalar = [];
    // 1) Sayfa numaraları (sonuç birden çok sayfaya bölünmüşse sonraki sayfanın adresi için)
    var sg = klon.querySelectorAll('[class*="pagina"],[class*="Pagina"],[class*="pager"],[class*="Pager"],[class*="sayfala"],[class*="paging"]');
    for (var s = 0, n = 0; s < sg.length && n < 2; s++) {
      var sh = sg[s].outerHTML.replace(/\s+/g, ' ');
      if (sh.length > 3000) continue;
      parcalar.push('SAYFA NUMARALARI: ' + sh.slice(0, 900));
      n++;
    }
    // 2) Aranan adın tam olarak yazıldığı en küçük elemanlar (ürün başlığı olabilir): ilk ve son, 3 üst elemanıyla
    var hedef = sadeY(sorgu), bulunan = [];
    var adaylar = klon.querySelectorAll('h1,h2,h3,h4,h5,a,span,p,div,b,strong');
    for (var a = 0; a < adaylar.length && bulunan.length < 40; a++) {
      if (adaylar[a].children.length <= 2 && sadeY(adaylar[a].textContent) === hedef) bulunan.push(adaylar[a]);
    }
    var secilen = bulunan.length > 1 ? [bulunan[0], bulunan[bulunan.length - 1]] : bulunan;
    for (var c = 0; c < secilen.length; c++) {
      var u = secilen[c];
      for (var y = 0; y < 3; y++) { if (u.parentElement && u.parentElement !== klon) u = u.parentElement; }
      parcalar.push('BAŞLIK ÜST ELEMANI: ' + u.outerHTML.replace(/\s+/g, ' ').slice(0, 1800));
    }
    // 3) Hiçbiri yoksa: ilk fiyat ya da sonuç yazısı çevresi
    if (!bulunan.length) {
      var h = klon.innerHTML.replace(/\s+/g, ' ');
      var yer = h.search(/\d[\d.,]*\s*(?:TL|₺)|toplam sonuç|sonuç/i);
      if (yer < 0) yer = 0;
      parcalar.push('İLK FİYAT ÇEVRESİ: ' + h.slice(Math.max(0, yer - 200), yer + 2000));
    }
    return parcalar.join(' ||| ');
  } catch (e) { return 'hata: ' + e; }
}

// ---------------------------------------------------------------
// Sürüm 19 · sayfa numarasına dokunur (sayfa bağlantıları düz adres değilse). Yalnız sayfalama bloğunun içinde arar.
// ---------------------------------------------------------------
// 22.33 · Sayfadaki sayfalama bağlantıları: kalip (kurallar.json "sayfaBag") bağlantının TAM adresine uygulanır, (\d+) sayfa numarasıdır.
// Döner: { enBuyuk: görülen en büyük sayfa no, baglar: { no: tam adres } }. Yalnız sitenin kendi bağlantıları; adres tahmini yok.
function sayfaBaglari(kalip) {
  try {
    var re = new RegExp(kalip), out = { enBuyuk: 0, baglar: {} };
    var as = document.querySelectorAll('a[href]');
    for (var i = 0; i < as.length; i++) {
      var h = as[i].href || '', m = h.match(re);
      if (!m) continue;
      var n = parseInt(m[1], 10);
      if (!(n > 0) || n > 5000) continue;
      if (!out.baglar[n]) out.baglar[n] = h;
      if (n > out.enBuyuk) out.enBuyuk = n;
    }
    return out;
  } catch (e) { return { enBuyuk: 0, baglar: {}, hata: String(e) }; }
}

// 22.44 (Ana 61) · Sayfalama kutusunda YAZILI en büyük sayfa numarası (kurallar.json "sonSayfaSec"; bağlantılar "javascript:void(0)" olsa da).
// BKM: div.pagination içinde "1 2 … 7" [KANITLI Mac Chromium 27.11.2026, «Hayvan Çiftliği» 128 ürün, 7 sayfa]. Yalnız sayı yazılı öğeler okunur.
function sonSayfaNo(sec) {
  try {
    var el = document.querySelectorAll(sec), en = 0;
    for (var i = 0; i < el.length; i++) { var t = (el[i].textContent || '').replace(/\s+/g, ''); if (/^\d{1,4}$/.test(t)) { var n = parseInt(t, 10); if (n > en) en = n; } }
    return en;
  } catch (e) { return 0; }
}

// 22.33 · Kapsam teşhisi (yalnız rapor): sayfanın "sonuç" sayı izleri ve AYNI arama yolundaki 2. sayfa bağlantısı (sitenin kendi bağlantısı; tahmin yok).
function kapsamIzleri() {
  try {
    var txt = (document.body && document.body.innerText) || '';
    var re = /[^\n]{0,25}\d[\d.,]*\+?\s*(?:'?den fazla\s*)?(?:adet\s*)?(?:sonuç|ürün|kitap|ilan)[^\n]{0,25}/gi, m, izler = [];
    while ((m = re.exec(txt)) && izler.length < 3) izler.push(m[0].replace(/\s+/g, ' ').trim().slice(0, 70));
    var yol = location.pathname, ikinci = '';
    var as = document.querySelectorAll('a[href]');
    for (var i = 0; i < as.length; i++) {
      var h = as[i].href || '';
      if (h.indexOf(location.host) < 0) continue;
      var y = h.replace(/^https?:\/\/[^\/]+/, '').split(/[?#]/)[0];
      if (y !== yol) continue;
      if (/[?&](page|p|sayfa|pg|pagenumber|pi|pn|currentPage|sf)=2(&|$)/i.test(h)) { ikinci = h; break; }
    }
    return { izler: izler, ikinci: ikinci };
  } catch (e) { return { izler: [], ikinci: '', hata: String(e) }; }
}

function sayfayaGec(no, dahaFazla) {
  try {
    // 22.63 (Ana 69): "dahaFazla" kuralı olan sitede (Letgo "Daha Fazla Yükle") sayfa numarası yerine bu yazılı düğmeye basılır; yeni kartlar
    // aynı sayfanın altına eklenir (Mac 4.12.2026: 24 → 48 → 50 ilan, sonra düğme kayboluyor). Düğme yoksa son sayfa.
    if (dahaFazla) {
      // denetçi 22.63 (3): yazı "ile başlar" (ikon başlığı vb. ek yazıya izin, en çok 15 harf); iç içe eşleşmede EN İÇTEKİ öğeye basılır
      // (dış sarmalayıcıya basınca içteki düğmenin işleyicisi çalışmayabiliyor). (2): bulunamazsa adaylar rapora yazılır.
      var aranan = String(dahaFazla).toLocaleLowerCase('tr');
      var yaz = function (e) { return (e.textContent || '').replace(/\s+/g, ' ').trim().toLocaleLowerCase('tr'); };
      var uyar = function (e) { var t = yaz(e); return t.indexOf(aranan) === 0 && t.length <= aranan.length + 15; };
      var dd = Array.prototype.slice.call(document.querySelectorAll('button,a,[role=button]')).filter(uyar);
      var ic = dd.filter(function (e) { return !dd.some(function (x) { return x !== e && e.contains(x); }); });
      if (ic.length) { ic[0].click(); return 'tıklandı: ' + ic[0].tagName.toLowerCase() + ' (' + dahaFazla + ')'; }
      var ad = [], tum = document.querySelectorAll('button,a,[role=button]');
      for (var d = 0; d < tum.length && ad.length < 3; d++) { var ty = yaz(tum[d]); if (ty.length < 40 && /daha|yükle|göster|devam/.test(ty)) ad.push(ty); }
      return '"' + dahaFazla + '" düğmesi yok' + (ad.length ? ' · benzer düğmeler: ' + ad.join(' / ') : ' · benzer düğme de yok');
    }
    var bloklar = document.querySelectorAll('[class*="pagina"],[class*="Pagina"],[class*="pager"],[class*="Pager"],[class*="sayfala"],[class*="paging"]');
    for (var i = 0; i < bloklar.length; i++) {
      var adaylar = bloklar[i].querySelectorAll('a,button,li,span,[role=button]');
      for (var j = 0; j < adaylar.length; j++) {
        var t = (adaylar[j].textContent || '').replace(/\s+/g, ' ').trim();
        if (t !== String(no)) continue;
        var tik = adaylar[j].closest('a,button') || adaylar[j].querySelector('a,button') || adaylar[j];
        tik.click();
        return 'tıklandı: ' + tik.tagName.toLowerCase();
      }
    }
    return 'sayfa ' + no + ' düğmesi yok';
  } catch (e) { return 'hata: ' + e; }
}

// Sürüm 21.4 teşhisi: ilk 2 ürün kartının TÜM nitelikleriyle (data-*, onclick dahil) ham HTML'i. Bağlantısı görünmeyen kartta
// (Akakçe) ürünün nereye gittiğini, kart yapısı bilinmeyen sitede (Trendyol) adın nerede durduğunu görmek için.
// secici verilirse onu kullanır; verilmezse içinde fiyat yazan ilk bağlantıları (kartın kendisi bağlantıysa), o da yoksa ilk fiyatın 4. üst elemanını alır.
function kartHam(secici) {
  try {
    var fiyat = /\d{1,3}(?:[.\s]\d{3})*(?:[,.]\d{1,2})?\s*(?:TL|₺)/;
    var secilen = [];
    if (secici) { try { secilen = Array.prototype.slice.call(document.querySelectorAll(secici), 0, 2); } catch (e) { } }
    if (!secilen.length) {
      var as = document.querySelectorAll('a[href]');
      for (var i = 0; i < as.length && secilen.length < 2; i++) {
        var t = as[i].textContent || '';
        if (t.length < 400 && fiyat.test(t)) secilen.push(as[i]);
      }
    }
    if (!secilen.length) {
      var els = document.body.querySelectorAll('span,div,p,strong,b');
      for (var j = 0; j < els.length; j++) {
        if (els[j].children.length > 2 || !fiyat.test(els[j].textContent || '') || (els[j].textContent || '').length > 45) continue;
        var u = els[j];
        for (var k = 0; k < 4 && u.parentElement && u.parentElement !== document.body; k++) u = u.parentElement;
        secilen.push(u);
        break;
      }
    }
    return secilen.map(function (x) {
      var h = x.outerHTML.replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, '').replace(/\s+/g, ' ');
      return h.slice(0, 1500);
    }).join(' ||| ');
  } catch (e) { return 'hata: ' + e; }
}

// Sürüm 21.7 teşhisi: sayfadaki sıralama seçenekleri (açılır listedeki seçenekler ve "sırala / fiyat / ucuz" geçen bağlantılar).
// Fiyata göre sıralı sonuç adresini bulup kurallar.json'a yazmak için (Kitantik: en ucuz her açılışta farklı çıkıyor).
function siralamaSecenekleri() {
  try {
    var out = [];
    var sel = document.querySelectorAll('select');
    for (var i = 0; i < sel.length && out.length < 12; i++) {
      var ops = Array.prototype.map.call(sel[i].options || [], function (o) { return (o.textContent || '').trim().slice(0, 30) + '=' + String(o.value).slice(0, 60); });
      var ad = (sel[i].name || sel[i].id || sel[i].className || '').toString().slice(0, 30);
      if (ops.join(' ').search(/sırala|fiyat|ucuz|artan|azalan|price|sort/i) >= 0) out.push('LİSTE ' + ad + ': ' + ops.slice(0, 8).join(' | '));
    }
    var as = document.querySelectorAll('a[href],button,[data-sort],[data-value]');
    for (var j = 0; j < as.length && out.length < 12; j++) {
      var t = (as[j].textContent || '').replace(/\s+/g, ' ').trim();
      var h = as[j].getAttribute('href') || as[j].getAttribute('data-sort') || as[j].getAttribute('data-value') || '';
      if (t.length > 40) continue;
      if (/sırala|fiyat|ucuz|artan|azalan/i.test(t) || /sort|order|sirala|siralama/i.test(h)) out.push('BAĞLANTI "' + t + '" → ' + h.slice(0, 120));
    }
    return out.join(' ;; ');
  } catch (e) { return 'hata: ' + e; }
}

// Sürüm 21.8 teşhisi: açılır "Sırala" menüsünün öğeleri (div.item gibi; JavaScript ile açılan menüler) ve "Sırala" yazan kutunun ham HTML'i.
// Neden: 21.7'de siralamaSecenekleri() yalnız select ve bağlantı arıyordu; Kitantik menüsü div.item ile yapılmış ve adres taşımıyor.
function siralamaMenusu() {
  try {
    var out = [];
    var kalip = /fiyat|ucuz|pahal|artan|azalan|sırala|yeni|eski|alfabe/i;
    var adaylar = document.querySelectorAll('.item,[class*="dropdown"] *,[class*="sort"] *,[class*="Sort"] *,[class*="siral"] *,[role=option],[role=menuitem],li');
    for (var i = 0; i < adaylar.length && out.length < 14; i++) {
      var e = adaylar[i];
      if (e.children.length > 2) continue;
      var t = (e.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length < 3 || t.length > 40 || !kalip.test(t)) continue;
      var nit = [];
      for (var k = 0; k < e.attributes.length && nit.length < 5; k++) {
        var a = e.attributes[k];
        if (a.name === 'class' || a.name === 'style') continue;
        nit.push(a.name + '=' + String(a.value).slice(0, 50));
      }
      var ust = e.closest('a[href]');
      out.push(e.tagName.toLowerCase() + '.' + String(e.getAttribute('class') || '').trim().split(/\s+/).slice(0, 2).join('.') + ' "' + t + '"' + (nit.length ? ' [' + nit.join(' ') + ']' : '') + (ust ? ' href=' + String(ust.getAttribute('href') || '').slice(0, 80) : ''));
    }
    var ham = '';
    var tum = document.querySelectorAll('div,span,button,a,label');
    for (var j = 0; j < tum.length; j++) {
      var tt = (tum[j].textContent || '').replace(/\s+/g, ' ').trim();
      if (/^sırala/i.test(tt) && tt.length < 40 && tum[j].children.length < 4) {
        var u = tum[j];
        for (var d = 0; d < 2 && u.parentElement && u.parentElement !== document.body; d++) u = u.parentElement;
        ham = u.outerHTML.replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, '').replace(/\s+/g, ' ').slice(0, 1200);
        break;
      }
    }
    return out.join(' ;; ') + (ham ? ' ;; SIRALA KUTUSU HAM: ' + ham : '');
  } catch (e) { return 'hata: ' + e; }
}

// Sürüm 21.8 teşhisi: "sonraki sayfa" mekanizmasının adayları: sayfa parametreli bağlantılar, "daha fazla / sonraki / yükle" düğmeleri,
// rakam yazan sayfa kutuları ve sayfanın kaydırma boyu (sonsuz kaydırma izi). Kitantik: 637 sonuç, 20 ilan, sayfa düğmesi bulunamadı.
function sayfalamaAdaylari() {
  try {
    var out = [];
    var as = document.querySelectorAll('a[href]');
    for (var i = 0; i < as.length && out.length < 8; i++) {
      var h = as[i].getAttribute('href') || '';
      if (/[?&](page|p|sayfa|pg|sp|start|offset|pn)=\d|\/page\/\d|\/sayfa[-\/]?\d|\/p\d+/i.test(h)) out.push('BAĞLANTI "' + (as[i].textContent || '').replace(/\s+/g, ' ').trim().slice(0, 15) + '" → ' + h.slice(0, 110));
    }
    var dugmeler = document.querySelectorAll('a,button,div,span,li');
    var n = 0;
    for (var j = 0; j < dugmeler.length && n < 8; j++) {
      var e = dugmeler[j];
      if (e.children.length > 2) continue;
      var t = (e.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 25) continue;
      if (/^(daha fazla|devam|sonraki|ileri|yükle|tümünü göster|more|next|›|»|>)/i.test(t) || (/^\d{1,2}$/.test(t) && /page|pagin|sayfa|pager|paging/i.test(String(e.className) + ' ' + String((e.parentElement && e.parentElement.className) || '')))) {
        out.push(e.tagName.toLowerCase() + '.' + String(e.getAttribute('class') || '').trim().split(/\s+/).slice(0, 2).join('.') + ' "' + t + '"' + (e.getAttribute('href') ? ' href=' + e.getAttribute('href').slice(0, 80) : '') + (e.getAttribute('onclick') ? ' onclick=' + e.getAttribute('onclick').slice(0, 60) : ''));
        n++;
      }
    }
    out.push('sayfa boyu ' + document.body.scrollHeight + ' px · bağlantı sayısı ' + as.length);
    return out.join(' ;; ');
  } catch (e) { return 'hata: ' + e; }
}

// 22.60 (Ana 67) · UCUZ UÇ OKUMA (Fatih'in kararı C, 3 Aralık 21:35: "Hedefe doğru olacaksa C diyelim ama bunu çözmen şart").
// Sorun: büyük pazar yerinde (Trendyol ~1240 ilan) ana liste sitenin ÖNERİLEN sırasıyla 444–467 ilanda süre/istek sınırına takılıyor; ucuz ilanlar
// geride kalıp kaçıyordu (iPad 22.59: 52,40 Yade, 55,85 İlksatır, 65,71 İş Bankası okunmadı). Çözüm: ilk sayfa okunduktan sonra, SAYFALAMADAN ÖNCE
// sitenin ucuzdan sıralı sayfası (kuralda "ucuzUcEk", Trendyol &sst=PRICE_BY_ASC) okunur ve ilanları KENARDA tutulur; ilk sayfada ilgili ilan
// "ucuzUcEnAzIlgili"den (5) azsa bir sayfa daha ("ucuzUcSayfa", 2). Sayfalama bittikten sonra yeni olanlar ana listeye eklenir (aynı bağlantı+fiyat
// iki kez eklenmez), derece/eleme her ilan gibi uygulanır. Neden önce: süreyi stok kontrolünden değil, önerilen sıranın son sayfalarından alsın
// (denetçi B2: sona konunca stok kontrolü site süre sınırına itilebiliyordu). Neden kenarda: sayfalama "okunan / sitenin yazdığı" hesabını ve
// "TAM" kararını ucuz uç ilanlarıyla şişirmesin (denetçi B1); kapsam satırı ucuz uç ilanlarını AYRI yazar.
// Kanıt: Mac yerleşik tarayıcı 3.12.2026, çizilen sayfa: 1. sayfa 36 kart 49 → ~100 TL, &pi=2 36 kart 92 → 107 TL (küçük sapmalar var).
// GÜVENCE: sayfadaki fiyatlar artan değilse ya da 4'ten az fiyat varsa ucuz uç kapsamı iddia edilmez. Sitenin süre sınırına 60 sn'den az kaldıysa
// okunmaz ve bu açıkça yazılır. Tam okuma (bütün sayfalar) bu değildir; rapor bunu da söyler.
// 22.60: ana listenin (sitenin önerilen sırası) okunan ilan sayısı; ucuz uç ilanları hariç
function anaOkunan(r) { return Math.max(0, (r.urunSayisi || 0) - (r.ucuzUcEkSayi || 0)); }
function siraliMi(f) {
  if (f.length < 4) return null; // denetlenemez (denetçi B5)
  let iyi = 0;
  for (let i = 1; i < f.length; i++) if (f[i] >= f[i - 1] * 0.9) iyi++;
  return iyi / (f.length - 1) >= 0.9; // Mac 3.12: Trendyol 72 kartta %10+ düşüş 0, Hepsiburada 36 kartta 0; testere dişi sayfa (her 7 kartta başa dönen) geçmez
}
// kip "topla": Trendyol ve (22.63'ten beri) Hepsiburada, sayfalamadan önce, sahip = r. kip "teshis": kuralında ucuzUcTeshis true olan site (22.63'te YOK;
// 22.60–22.62'de Hepsiburada), sonuç kesinleştikten SONRA arka işte (ucuzUcTeshisSon), sahip = geçici kayıt.
async function ucuzUcOku(k, sorgu, r, son, kip, sahip) {
  sahip = sahip || r;
  if (!k.ucuzUcEk || !r.adres || sahip.iptal || !son || !(son.items || []).length || son.benzerSonuc) return;
  const teshis = kip === "teshis";
  const enCok = teshis ? 1 : (k.ucuzUcSayfa || 2), enAz = k.ucuzUcEnAzIlgili || 5, sinir = (k.sure || SITE_SURE_SINIRI) * 1000;
  const u = { sayfa: 0, ilgili: 0, sirali: true, siraliBilinmez: false, enYuksek: 0, neden: "", teshis, items: null, sorgu, arama: r.aramaTuru || "", bekleyen: [], istek: 0 };
  r.ucuzUc = u;
  const anahtar = x => urunAnahtari(x);
  const gor = new Set();
  for (let n = 1; n <= enCok; n++) {
    if (sahip.iptal) { u.neden = "süre sınırında kesildi"; return; }
    if (!teshis && Date.now() - r.basZaman > sinir - 60000) { u.neden = "süre yetmedi: sitenin süre sınırına 60 sn'den az kaldı" + (n > 1 ? " (sayfa " + n + " okunmadı)" : ""); break; }
    // 22.63 (Ana 69): "ucuzUcKalip" varsa sıralı sayfa ayrı bir adres kalıbından kurulur (Hepsiburada Kitap kategorisi adresi), yoksa eskisi gibi
    // arama adresine ucuzUcEk eklenir (Trendyol). Neden: Hepsiburada /ara?…&siralama=artanfiyat İKİ ayrı artan blok veriyor (Kürk: 49 → 841 TL,
    // sonra 58,75 / 65,25 ile yeniden başlıyor; Hayvan Çiftliği: 1. blok 4 sayfa, en ucuz 55,25 2. blokta); /kitaplar-c-2147483645?q=…&siralama=artanfiyat
    // TEK artan liste (49 · 58,75 · 65,25 …, toplam yine 1252) [KANITLI Mac yerleşik tarayıcı 4.12.2026, çizilen sayfada motorun kendi okuyucusuyla 36 kart].
    const taban = k.ucuzUcKalip ? adresYap(k.ucuzUcKalip, r.aramaQ || sorgu) : r.adres + k.ucuzUcEk;
    const adres = taban + (n > 1 && k.sayfaEk ? k.sayfaEk.replace("{n}", n) : "");
    const wvU = yeniSekme(sahip);
    u.istek++;
    const yh = await sayfaYukle(wvU, adres, 15000);
    const b = sahip.iptal ? {} : await sonucBekle(wvU, sorgu, 8000, k.tur, sahip, k.kart);
    try { wvU.kapat(); } catch (e) { }
    if (sahip.iptal) { u.neden = "süre sınırında kesildi"; return; }
    const s = (b && b.son) || {};
    if (s.blocked) { u.neden = "ENGEL (sayfa " + n + "): " + String(s.blocked).slice(0, 50); break; }
    const it = s.items || [];
    if (!it.length) { u.neden = "sayfa " + n + " boş (0 ürün)" + (yh ? " · açılış hatası: " + String(yh).slice(0, 50) : ""); break; }
    u.sayfa = n;
    const f = it.map(x => kartMinFiyat(x, k)).filter(v => v > 0);
    const sm = siraliMi(f);
    if (sm === null) u.siraliBilinmez = true; else if (!sm) u.sirali = false;
    if (f.length) u.enYuksek = Math.max(u.enYuksek, ...f.slice(-3));
    u.ilgili += it.filter(x => x.kanit !== false && !x.supheli && ilgili(x.title + " " + (x.extra || ""), sorgu)).length;
    if (teshis) { u.items = it.slice(0, 12); u.neden = "yalnız teşhis, ana listeye eklenmedi"; break; }
    it.forEach(x => { const a = anahtar(x); if (!gor.has(a)) { gor.add(a); u.bekleyen.push(x); } });
    if (u.ilgili >= enAz) { u.neden = "yeterli ilgili ilan (" + u.ilgili + ")"; break; }
    if (n === enCok) u.neden = "sayfa sınırı (" + enCok + "), ilgili ilan " + u.ilgili;
  }
}
// Sayfalamadan sonra: kenardaki ucuz uç ilanlarından ana listede olmayanlar eklenir.
function ucuzUcBirlestir(k, sorgu, r, son) {
  const u = r.ucuzUc;
  if (!u || u.teshis || !u.bekleyen || r.iptal) return;
  const varS = new Set((son.items || []).map(x => urunAnahtari(x)));
  const ek = u.bekleyen.filter(x => !varS.has(urunAnahtari(x)));
  u.bekleyen = null;
  u.yeni = ek.length;
  u.ilgiliYeni = ek.filter(x => x.kanit !== false && !x.supheli && ilgili(x.title + " " + (x.extra || ""), sorgu)).length;
  r.ucuzUcEkSayi = ek.length; // kapsam satırı "okunan"dan düşer (denetçi B1)
  if (ek.length) { son.items = (son.items || []).concat(ek); sonucuYaz(r, son, k, sorgu); }
}
// Hepsiburada teşhisi: sonuç ve süre kesinleştikten SONRA, kendi süre sınırıyla (siralaTiklaSon gibi; denetçi B2). Sonuca dokunmaz.
async function ucuzUcTeshisSon(k, sorgu, r, son) {
  const sinir = AYAR.siralaTiklaSure || 25, gecici = { k: r.k, iptal: false, ana: r };
  let bitti = false;
  const is = ucuzUcOku(k, sorgu, r, son, "teshis", gecici).catch(e => { r.ucuzUc = { sayfa: 0, neden: "hata: " + String(e).slice(0, 60), teshis: true }; }).then(() => { bitti = true; });
  await Promise.race([is, bekle(sinir * 1000)]);
  if (!bitti) { gecici.iptal = true; if (r.ucuzUc) r.ucuzUc.neden = "ZAMAN AŞIMI: " + sinir + " sn (sonuca ve site süresine sayılmadı)"; }
  sekmeleriKapat(gecici);
}
// Rapor satırı (yalnız ucuzUcEk kuralı olan sitede)
function ucuzUcSatir(r) {
  if (!r || !r.k || !r.k.ucuzUcEk) return "";
  const u = r.ucuzUc;
  if (!u) return r.k.ucuzUcTeshis ? "" : "   ucuz uç: OKUNMADI (ana liste boş ya da arama sayfası yoktu)"; // teşhis yapılmadıysa satır yok (gürültü)
  if (!u.sayfa) return "   ucuz uç" + (u.teshis ? " TEŞHİSİ" : "") + ": OKUNMADI · " + (u.neden || "neden BİLİNMİYOR");
  const sira = u.siraliBilinmez && u.sirali ? "az kart, sıralama denetlenemedi" : u.sirali ? "artan" : "ARTAN DEĞİL";
  if (u.teshis) {
    let kartlar = [];
    try { kartlar = sayfaKartSatirlari(u.items, r, r.k, u.sorgu); } catch (e) { kartlar = ["   5) kart özeti hata: " + String(e).slice(0, 60)]; }
    return ["   ucuz uç TEŞHİSİ (ucuzdan sıralı 1. sayfa, ana listeye EKLENMEDİ; arama: " + (u.arama || "-") + "): fiyatlar " + sira +
      " · " + (u.items || []).length + " kart incelendi, ilgili " + u.ilgili + " · en yüksek " + tl(u.enYuksek) + " · " + u.neden].concat(kartlar).join("\n");
  }
  if (u.yeni === undefined) return "   ucuz uç (" + u.sayfa + " sayfa okundu): ANA LİSTEYE EKLENEMEDİ · " + (u.neden || "site süre sınırında kesildi");
  const guven = u.sirali && !u.siraliBilinmez;
  return "   ucuz uç (ucuzdan sıralı " + u.sayfa + " sayfa, " + u.istek + " istek): " + (guven ? tl(u.enYuksek) + "'ye kadar okundu" : u.sirali ? "AZ KART, sıralama denetlenemedi" : "SIRALAMA DOĞRULANAMADI (fiyatlar artan değil), ucuz uç güvencesi YOK") +
    " · ana listeye " + u.yeni + " yeni ilan eklendi (" + u.ilgiliYeni + "'i ilgili) · sıralı sayfada ilgili toplam " + u.ilgili + " · " + u.neden +
    (guven ? " · bu fiyatın üstündeki ilanlar yalnız ana listeden okundu (tam okuma DEĞİL)" : " · BİLİNMİYOR: ucuz ilan kaçmış olabilir (tam okuma DEĞİL)");
}

// 22.58 (Ana 65) · SIRALA TIKLAMA, SİTENİN ASIL İŞİ BİTTİKTEN SONRA. Yalnız rapor bilgisi: ilan listesi, stok, renk, süre ve sayaçlar buna bağlı DEĞİL.
// Asıl sonuca (r) dokunmaz: sonucBekle'ye boş bir geçici kayıt verilir. Kendi süre sınırı vardır (kurallar.json ayarlar.siralaTiklaSure, varsayılan 25 sn);
// sınır dolunca geçici kayıt iptal edilir, o ana kadarki satırlar yazılır. Hata ya da zaman aşımı sonucu bozmaz.
const SIRALA_SAYFA = new WeakMap();
const ARKA_ISLER = []; // 22.58: sitenin eşzamanlılık yuvasını TUTMAYAN, arka planda biten sırala-tıklama işleri (siteleriSina sonda bekler)
async function siralaTiklaSon(k, sorgu, r) {
  if (!k.siralaTikla || r.iptal) return;
  const wv = SIRALA_SAYFA.get(r);
  SIRALA_SAYFA.delete(r);
  if (!wv) { r.siralaTikla = ["atlandı: arama sayfası açık değildi"]; return; }
  const sinir = AYAR.siralaTiklaSure || 25, bas = Date.now(), out = [], gecici = { k: r.k, iptal: false, ana: r };
  let bitti = false;
  const is = siralamaTiklaDene(wv, k, sorgu, gecici, out).catch(e => { out.push("hata: " + e); }).then(() => { bitti = true; });
  await Promise.race([is, bekle(sinir * 1000)]);
  if (!bitti) { gecici.iptal = true; out.push("ZAMAN AŞIMI: " + sinir + " sn doldu; tıklama yarıda bırakıldı (ilan listesi ve süre etkilenmedi)"); }
  out.push("süre: " + Math.round((Date.now() - bas) / 100) / 10 + " sn (site süresine ve sonuca sayılmadı)");
  r.siralaTikla = out.slice(); // zaman aşımından sonra arka planda gelen satırlar rapora sızmasın
}

// Sürüm 21.9 · "SIRALA" DÜĞMESİNE TIKLAMA (Kitantik: menü sayfada hazır durmuyor, düğmeye basınca açılıyor; adres parametresi tahmin edilemedi).
// Üç adım, her biri sayfada ayrı çalışır: siralamaAc (düğmeye bas) → siralamaGorunen (açılan seçenekleri yaz) → siralamaSec (fiyata göre artan olanı seç).
function siralamaAc() {
  function gorunurMu(e) { var st = window.getComputedStyle(e); return st.display !== 'none' && st.visibility !== 'hidden' && e.getClientRects().length > 0; }
  try {
    var d = document.getElementById('sort-result-btn');
    if (!d) {
      var adaylar = document.querySelectorAll('button,a,div,span');
      for (var i = 0; i < adaylar.length; i++) {
        var t = (adaylar[i].textContent || '').replace(/\s+/g, ' ').trim();
        if (/^sırala$/i.test(t) && adaylar[i].children.length < 3 && gorunurMu(adaylar[i])) { d = adaylar[i]; break; }
      }
    }
    // 22.58 (Ana 65): yedek: aria-label'ında "sıralama" geçen görünür düğme (Trendyol: aria-label="Önerilen Sıralama" [KANITLI iPad 22.57])
    if (!d) {
      var al = document.querySelectorAll('button[aria-label],[role=button][aria-label],a[aria-label]');
      for (var a = 0; a < al.length; a++) {
        var lb = (al[a].getAttribute('aria-label') || '');
        if (/sıralama/i.test(lb) && lb.length < 40 && gorunurMu(al[a])) { d = al[a]; break; }
      }
    }
    if (!d) return 'düğme bulunamadı';
    d.click();
    return 'tıklandı: ' + d.tagName.toLowerCase() + (d.id ? '#' + d.id : '') + ' "' + (d.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 20) + '"';
  } catch (e) { return 'hata: ' + e; }
}
// 22.59 (Ana 66): Sırala'ya basmadan ÖNCE sayfadaki görünür kısa metinleri saklar; basıldıktan sonra siralamaFark yalnız YENİ görünenleri yazar ve işaretler.
// Neden: iPad 22.58'de Trendyol'da "açılan seçenekler" filtre şeridini yazdı, Hepsiburada'da "görünen seçenek yok" dedi ama "Artan Fiyat" kabın dışında bulundu.
function siralamaMetinleri() {
  try {
    // Denetçi O2/O3 (Ana 66): öncesi ve sonrası AYNI görünürlük denetimi (opacity ve gizli kalan menüler dahil); öğe sınırı 30000 (8000 sayfanın sonunu kesiyordu)
    var onb = new Map(); function opSifir(a, d) { if (!a || a.nodeType !== 1 || d > 10) return false; if (onb.has(a)) return onb.get(a); var r = parseFloat(window.getComputedStyle(a).opacity) === 0 || opSifir(a.parentElement, d + 1); onb.set(a, r); return r; } function gorunurMu(e) { var st = window.getComputedStyle(e); if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) === 0 || e.getClientRects().length === 0) return false; return !opSifir(e.parentElement, 1); }
    var set = {}, all = document.querySelectorAll('a,button,li,label,option,span,div,p'), n = 0;
    for (var i = 0; i < all.length && i < 30000; i++) {
      var e = all[i];
      if (e.children.length > 2) continue;
      var t = (e.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 40) continue;
      if (!gorunurMu(e)) continue;
      set[e.tagName + '|' + t] = 1; n++;
    }
    window.__sirOnce = set;
    window.__sirSinir = all.length > 30000;
    return n;
  } catch (e) { return 'hata: ' + e; }
}
function siralamaFark() {
  var onb = new Map(); function opSifir(a, d) { if (!a || a.nodeType !== 1 || d > 10) return false; if (onb.has(a)) return onb.get(a); var r = parseFloat(window.getComputedStyle(a).opacity) === 0 || opSifir(a.parentElement, d + 1); onb.set(a, r); return r; } function gorunurMu(e) { var st = window.getComputedStyle(e); if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) === 0 || e.getClientRects().length === 0) return false; return !opSifir(e.parentElement, 1); }
  try {
    var once = window.__sirOnce;
    if (!once) return 'önceki görüntü alınmamıştı';
    var all = document.querySelectorAll('a,button,li,label,option,span,div,p'), out = [], say = 0;
    for (var i = 0; i < all.length && i < 30000; i++) {
      var e = all[i];
      if (e.children.length > 2) continue;
      var t = (e.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 40) continue;
      if (once[e.tagName + '|' + t]) continue;
      if (!gorunurMu(e)) continue;
      say++;
      e.setAttribute('data-sirfark', '1');
      if (out.length < 24) out.push(e.tagName.toLowerCase() + '.' + String(e.getAttribute('class') || '').trim().split(/\s+/).slice(0, 2).join('.') + ' "' + t + '"');
    }
    var sn = (window.__sirSinir || all.length > 30000) ? 1 : 0;
    return (sn ? 'ÖĞE SINIRI DOLDU (30000): sayfanın sonu taranmadı ;; ' : '') + (say ? (say + ' yeni öğe: ' + out.join(' ;; ')) : 'yeni görünen öğe yok');
  } catch (e) { return 'hata: ' + e; }
}
function siralamaGorunen() {
  function gorunurMu(e) { var st = window.getComputedStyle(e); return st.display !== 'none' && st.visibility !== 'hidden' && e.getClientRects().length > 0; }
  try {
    var kaplar = document.querySelectorAll('.modal,[role=dialog],.ui.dimmer,.menu,.dropdown,.popup,[class*=sort],[class*=Sort],[class*=siral]');
    var out = [], ham = '';
    for (var i = 0; i < kaplar.length && out.length < 20; i++) {
      var kap = kaplar[i];
      if (!gorunurMu(kap)) continue;
      var alt = kap.querySelectorAll('a,button,li,label,option,.item,input,span,div');
      for (var j = 0; j < alt.length && out.length < 20; j++) {
        var e = alt[j];
        if (e.children.length > 2 || !gorunurMu(e)) continue;
        var t = (e.textContent || e.value || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length > 40) continue;
        var nit = [];
        for (var k = 0; k < e.attributes.length && nit.length < 5; k++) {
          var a = e.attributes[k];
          if (a.name === 'class' || a.name === 'style') continue;
          nit.push(a.name + '=' + String(a.value).slice(0, 60));
        }
        out.push(e.tagName.toLowerCase() + '.' + String(e.getAttribute('class') || '').trim().split(/\s+/).slice(0, 2).join('.') + ' "' + t + '"' + (nit.length ? ' [' + nit.join(' ') + ']' : ''));
      }
      if (!ham && out.length) ham = kap.outerHTML.replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, '').replace(/\s+/g, ' ').slice(0, 1500);
    }
    return (out.join(' ;; ') || 'görünen seçenek yok') + (ham ? ' ;; KAP HAM: ' + ham : '');
  } catch (e) { return 'hata: ' + e; }
}
function siralamaSec() {
  function gorunurMu(e) { var st = window.getComputedStyle(e); return st.display !== 'none' && st.visibility !== 'hidden' && e.getClientRects().length > 0; }
  try {
    var kalip = /fiyat.{0,14}(artan|düşükten|ucuzdan)|(en düşük|en ucuz|düşük)\s*fiyat|ucuzdan pahalıya|artan fiyat/;
    // 22.58 (Ana 65, denetçi B4/B5): önce AÇILAN SIRALAMA KAPLARININ içinde aranır (kart rozetine basılmasın); küçük harfe Türkçe kurallarıyla çevrilir ("EN DÜŞÜK FİYAT")
    // 2. denetim (Ana 66): yön sözcüklerin SIRASIYLA belirlenir: "Ucuzdan Pahalıya", "Düşük Fiyattan Yüksek Fiyata" artan; "Pahalıdan Ucuza", "Yüksek Fiyattan Düşük Fiyata", "En Yüksek Fiyat", "Azalan Fiyat" ters
    function tersYon(tk) {
      if (/azalan|artanlar|düşenler|çoktan/.test(tk)) return true;
      var y = tk.search(/yüksek|pahalı/), d = tk.search(/düşük|ucuz/);
      if (y < 0) return false;
      return d < 0 || y < d;
    }
    function tara(alt, kapDisi, yeni) {
      for (var i = 0; i < alt.length; i++) {
        var e = alt[i];
        if (e.children.length > 2 || !gorunurMu(e)) continue;
        var t = (e.textContent || '').replace(/\s+/g, ' ').trim(), tk = t.toLocaleLowerCase('tr');
        if (t.length > 40 || !kalip.test(tk)) continue;
        // Denetçi O1 (Ana 66): ters yön seçenekleri ("En yüksek fiyat", "Azalan fiyat", "Yüksek fiyattan düşük fiyata") asla seçilmez
        if (tersYon(tk)) continue;
        // kampanya/rozet yazısı seçenek DEĞİLDİR ("Kampanya: 30 günün en düşük fiyatı": Hepsiburada kartı, kayıtlı sayfada yanlışlıkla tıklanmıştı)
        if (/kampanya|günün|gün içinde|son\s*\d+\s*gün|indirim|taksit/.test(tk)) continue;
        if ((kapDisi || yeni) && /sepet|garanti|fiyatl|fırsat/.test(tk)) continue;
        var icte = false;
        for (var c = 0; c < e.children.length; c++) { if (kalip.test((e.children[c].textContent || '').toLocaleLowerCase('tr'))) icte = true; }
        if (icte) continue; // kap kutusu değil, en içteki eşleşen öğe tıklanır
        e.click();
        return 'tıklandı' + (kapDisi ? ' (KAP DIŞI)' : '') + ': ' + e.tagName.toLowerCase() + ' "' + t + '"';
      }
      return '';
    }
    // 22.59 (Ana 66): önce Sırala'ya basıldıktan SONRA yeni görünen öğelerde ara (siralamaFark işaretler); menü kabı adından tanınmasa da (Hepsiburada) seçenek bulunur
    var yeniler = document.querySelectorAll('[data-sirfark="1"]');
    if (yeniler.length) { var r0 = tara(yeniler, false, true); if (r0) return r0.replace(/^tıklandı/, 'tıklandı (YENİ AÇILAN ÖĞE)'); }
    var kaplar = document.querySelectorAll('.modal,[role=dialog],[role=listbox],[role=menu],.ui.dimmer,.menu,.dropdown,.popup,[class*=sort],[class*=Sort],[class*=siral]');
    for (var q = 0; q < kaplar.length; q++) {
      if (!gorunurMu(kaplar[q])) continue;
      var r1 = tara(kaplar[q].querySelectorAll('a,button,li,label,option,.item,span,div'), false);
      if (r1) return r1;
    }
    return tara(document.querySelectorAll('a,button,li,label,option,.item,span,div'), true) || 'eşleşen seçenek yok';
  } catch (e) { return 'hata: ' + e; }
}

// Teşhis: sayfalama bloğunun TÜM nitelikleriyle (data-*, onclick dahil) ham HTML'i.
function sayfaHam() {
  try {
    var b = document.querySelector('[class*="pagina"],[class*="Pagina"],[class*="pager"],[class*="Pager"],[class*="sayfala"],[class*="paging"]');
    if (!b) return '';
    return b.outerHTML.replace(/\s+/g, ' ').slice(0, 1800);
  } catch (e) { return 'hata: ' + e; }
}

// Kitap olmayan ilanlar (sürüm 13'teki liste) — aranan adda bu kelime yoksa elenir.
const KITAP_DISI = (KURAL.kitapDisi || []);
// Sürüm 22.2 · YAZAR AYRI ALAN: "sorgu" yalnız KİTAP ADIDIR (eşleştirme hep ad üzerinden yapılır); yazar yalnız arama adresine eklenir ve kartta görülüp görülmediği işaretlenir.
// Neden: yazar adı sorguya karışınca (22.1 iPad sınaması, "Çankaya Falih Rıfkı Atay") gerçek "Çankaya" ilanları 6 sitede "ilgili 0" sayıldı,
// yazarın başka kitapları ise "ilgili" sayılıp en ucuz diye gösterildi.
let AKTIF_YAZAR = "";
// 22.5: yazım toleransı. Apostrofsuz okuma ("Vüs'at" = "Vüsat"), iyelik eki ("Atatürk'ün"), ≥5 harfli adda tek harf farkı ("Edib"/"Edip", "Dostoyevski"/"Dostoyevskiy").
// Kural: (1) yazarın bütün adları kartta var → kanıt; (2) 2+ adlı yazarda ≥6 harfli SOYADI kartta var → kanıt ("Dostoyevski İş Bankası");
// (3) 3+ adlı yazarda adların biri hariç hepsi var → kanıt ("Gazi Mustafa Kemal Paşa" ↔ Mustafa Kemal Atatürk). Kısa soyadlar (Atay, Hugo, Ali) tek başına kanıt sayılmaz: başka yazar olabilir.
function yazarAdlari(m) { return sade(m).replace(/['’‘`´ʼ]/g, "").split(/[^a-z0-9]+/).filter(Boolean); }
// 23.0 (Ana 102) · YAZAR ADINDA TEK HARF FARKI. Neden [KANITLI iPad 22.99]: yazar "Victor Hugou" yazılınca kartlardaki "hugo" başlıkta fazla söz sayıldı ([A] → [C]), BKM'nin yazar yazısı kanıt olmadı,
// 128 sayfalık baskının işareti taşınamadı ve iki sitede en ucuz göründü. Girilen yazarın ≥5 harfli bir sözcüğü metinde AYNEN yoksa ve metinde ondan tek harf farklı (≥4 harfli) bir sözcük varsa o sözcük yazar adı sayılır.
// Aranan adın sözcükleri ve baskı/dizi sözleri ("çocuk", "takım", "klasik") hiçbir zaman yazar adı sayılmaz. Doğru yazılmış yazarda (sözcük metinde varsa) davranış değişmez.
// 23.1 (Ana 104, denetçi 6): karttaki «Yazar:» etiketi yazar adı değildir; «Yaşar» ve «Yazır» ile tek harf farkı olduğu için Orhan Kemal'in kitabı Yaşar Kemal'in sayılıyordu. Yalnız yakınlık (yazım farkı) aramasında dışarıda; aynen yazılan soyadı etkilenmez.
const YAZAR_ETIKET = new Set(["yazar", "yazari", "yazarlar", "yazarlari", "yazan", "yasam"]); // "yasam": Yaşam Yayınları
// 23.6 (H18): «Halide Edip» ↔ «Halide Edib», «Ahmed» ↔ «Ahmet»: yalnız SON harf sert/yumuşak eşi (b/p, d/t, g/k) ve en az 4 harf. Genel tek harf farkı eşiği (5 harf) düşürülmedi: «Ali», «Kemal», «Edim» karışmaz.
const SON_SES = { b: "p", p: "b", d: "t", t: "d", g: "k", k: "g" };
function sonSesEsi(a, b) { return yeniYazi() && a.length >= 4 && a.length === b.length && a !== b && a.slice(0, -1) === b.slice(0, -1) && SON_SES[a[a.length - 1]] === b[b.length - 1]; }
function yazarYakinlari(sozler, disi) {
  if (!AKTIF_YAZAR) return [];
  const s = new Set(sozler), l = [];
  yazarAdlari(AKTIF_YAZAR).forEach(x => { if (x.length === 4 && !s.has(x)) s.forEach(t => { if (sonSesEsi(x, t) && !(disi && disi.has(t)) && !TASI_BASKI.has(t) && !TASI_GENEL.has(t)) l.push(t); }); if (x.length < 5 || s.has(x)) return; s.forEach(t => { if (t.length >= 4 && !/\d/.test(t) && !(disi && disi.has(t)) && !TASI_BASKI.has(t) && !TASI_GENEL.has(t) && !YAZAR_ETIKET.has(t) && birFark(t, x)) l.push(t); }); });
  return l;
}
function yazarKartta(metin) {
  const w = yazarAdlari(AKTIF_YAZAR).filter(x => x.length >= 3);
  if (!w.length) return false;
  const tum = new Set([...kelimeler(metin), ...yazarAdlari(metin)]);
  const liste = [...tum];
  const var_ = x => tum.has(x) || liste.some(t => sonSesEsi(x, t)) || (x.length >= 5 && liste.some(t => (t.startsWith(x) && t.length <= x.length + 4) || (!YAZAR_ETIKET.has(t) && birFark(t, x))));
  const tutan = w.filter(var_).length;
  if (tutan === w.length) return true;
  const soyad = w[w.length - 1];
  if (w.length >= 2 && soyad.length >= 6 && var_(soyad)) return true;
  if (w.length >= 3 && tutan >= w.length - 1) return true;
  return false;
}
// 22.8: kartın AYRI yazar alanı yoksa (iPad'de BKM'nin .model-title sınıfı bulunamadı) ama kart metni yazarı başlığın hemen ardından yazıyorsa
// (BKM: "Şeyh Bedreddin DestanıZeki Büyüktanır260,00 TL…", Pandora: "…DestanıZeki BüyüktanırCan (…)260,00 TL"), başlık ile ilk fiyat arası metin yazar adayıdır.
// Yalnız kurallar.json'da "yazarKartMetni": true olan sitelerde kullanılır (kartında yazar yazmayan sitede yanlış işaret çıkmasın).
function yazarMetniBul(baslik, kart) {
  const duz = x => String(x || "").normalize("NFC").replace(/[\u2013\u2014\u2212]/g, "-").replace(/[“”„]/g, '"').replace(/[‘’`´]/g, "'").replace(/\s+/g, " ").trim();
  const t = duz(kart);
  const b = duz(baslik).toLocaleLowerCase("tr");
  if (b.length < 3) return "";
  const i = t.toLocaleLowerCase("tr").indexOf(b);
  if (i < 0 || i > 40) return "";
  let rest = t.slice(i + b.length);
  const f = rest.search(/₺|\d[\d.]*(?:,\d+)?\s*TL/i);
  if (f >= 0) rest = rest.slice(0, f);
  { const y = rest.search(/[★☆✩✪⭐]/); if (yeniYazi() && y >= 0) rest = rest.slice(0, y); } // 23.6 2. tur (denetçi 1 B5): SahafPazar «Kollektif ★★★★★ Yeni İlk Baskı»: yıldızdan sonrası kondisyon ve rozettir, yazar değil
  rest = rest.replace(/([a-zçğıöşü])([A-ZÇĞİÖŞÜ])/g, "$1 $2").replace(/%|sepete ekle|stokta|tükendi/gi, " ").replace(/\s+/g, " ").trim();
  return rest.length >= 5 && /[a-zçğıöşü]{3}/i.test(rest) ? rest : "";
}
// 22.9 · YAZAR İŞARETİ YÜKSEK GÜVENLE: bağımsız denetim (14 Kasım, ~1.840 sınama) gerçek baskıların ~%16'sının yanlış "[başka yazar]" sayıldığını gösterdi
// (baş harfli "O. Pamuk", bitişik "McEwan", yazım farkı "Edip/Edib", yayınevi/rozet/"Kolektif", BÜYÜK harfli ad). İlke: şüphede İŞARETLEME (yanlış işaret, yanlış eleme kadar kötüdür).
// Yalnız şu hâlde işaretlenir: aday metin ≥2 kişi-adı sözcüğü taşıyor (yayınevi/rozet sözcükleri atıldıktan sonra), yayınevi eki yok ve girilen yazarın HİÇBİR sözcüğü adayda
// (bitişik yazımda ya da yazım farkıyla bile) bulunamıyor.
const ADAY_ATILAN = new Set(["kolektif", "cok", "satan", "on", "siparis", "yeni", "indirim", "kampanya", "firsat", "kargo", "bedava", "favoriledi", "kisi", "tukendi", "stokta", "sepete", "ekle", "ozel", "baski", "basim", "ciltli", "ciltsiz", "kutulu", "set", "takim", "cilt", "urun", "gun", "teslimat", "ucretsiz", "hizli", "avantajli", "super", "kitap"]);
function adayAdSozcukleri(g) {
  let a = String(g || "").replace(/\(.*$/, " ");
  const ham = a.split(/\s+/).filter(Boolean);
  // 22.40 (Ana 51): ek adayın SONUNDAYSA ("Leigh Rivers Onyx Yayınları": Pandora kartında yazar + yayınevi bitişik) ek ve önündeki tek sözcük
  // (yayınevinin adı) ile bilinen yayın sözcükleri atılır, kalan yazar adayıdır [KANITLI: Mac'te açılan gerçek Pandora "Kefaret" sayfası 21.11.2026;
  // "kanıtsız" düzeltmesinden sonra Leigh Rivers'ın "Kefaret"i [B] ile ilgili listesine giriyordu]. Ek ortadaysa eski davranış: aday yayınevidir.
  if (ham.length >= 4 && YAYINEVI_SON.has(sade(ham[ham.length - 1])) && !ham.slice(0, -1).some(x => YAYINEVI_SON.has(sade(x)))) {
    ham.splice(ham.length - 2, 2);
    while (ham.length && YAYIN_SOZCUKLERI.has(sade(ham[ham.length - 1]))) ham.pop();
  }
  if (ham.some(x => YAYINEVI_SON.has(sade(x)))) return []; // yayınevi eki varsa aday bir yayınevi adıdır: işaretlenmez
  return ham.filter(x => /^(?:\p{Lu}[\p{L}'’.-]*|\p{Lu}\.)$/u.test(x) && !ADAY_ATILAN.has(sade(x)));
}
function adayYazarVar(g) {
  const w = yazarAdlari(AKTIF_YAZAR).filter(x => x.length >= 3);
  const j = sade(g).replace(/[^a-z0-9]/g, "");
  const tk = yazarAdlari(g).filter(y => !YAZAR_ETIKET.has(y) || w.includes(y)); // 23.1
  return w.some(x => (x.length >= 4 && j.includes(x)) || tk.includes(x) || (x.length >= 4 && tk.some(y => y.length >= 4 && birFark(y, x))) || (x.length >= 5 && tk.some(y => birFark2(y, x))));
}
function birFark2(a, b) { // en çok 2 harf farkı (Atilla/Attila, Edip/Edib+a)
  if (Math.abs(a.length - b.length) > 2) return false;
  const d = []; for (let i = 0; i <= a.length; i++) { d[i] = [i]; } for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length] <= 2;
}
// Aday metin girilen yazarla örtüşüyor mu (A derecesi için kanıt): girilen yazarın BÜTÜN sözcükleri adayda var (bitişik yazım dâhil).
function adayYazarTam(g) {
  const w = yazarAdlari(AKTIF_YAZAR).filter(x => x.length >= 3);
  if (!w.length) return false;
  const j = sade(g).replace(/[^a-z0-9]/g, ""), yk = yazarYakinlari(yazarAdlari(g)); // 23.0
  return w.every(x => j.includes(x) || yk.some(t => birFark(t, x)));
}
// null = işaret yok; metin = işaretlenecek (başka yazar adayı)
function baskaYazarKarari(g, enCok) {
  if (!g || !AKTIF_YAZAR) return "";
  if (yazarKartta(g) || adayYazarVar(g)) return "";
  if (yeniYazi() && /^(?:kolektif|kollektif|anonim|komisyon)(?![a-z])/.test(sade(g).trim())) return ""; // 23.6 2. tur (denetçi 1 B5): kişi adı değildir
  const ad = adayAdSozcukleri(g);
  if (ad.length < 2 || ad.length > (yeniYazi() && enCok || 5)) return "";
  return ad.join(" ").replace(/[₺]/g, "").trim();
}
// 22.35 (K11): ürün adresinin yol kısmındaki sözcükler (yazar kanıtı için). Sorgu ve # kısmı atılır.
function adresSozleri(href) {
  const m = String(href || "").match(/^[a-z][a-z0-9+.-]*:\/\/[^\/?#]*([^?#]*)/i);
  let y = m ? m[1] : String(href || "").split(/[?#]/)[0];
  try { y = decodeURIComponent(y); } catch (e) { }
  return y.replace(/[\/_\-.+=]+/g, " ");
}
// 22.36 (Ana 47) · ÖNEK SINIFI — iPad 22.35: "başka kitap olabilir" kuralı başlığın başındaki yayınevi/marka adını (Yediveren, Beta Kitap, Genel Markalar,
// Yade Kitap, Parodi…) başka başlık sanıyordu; Trendyol'da 40–50 gerçek basım alta indi. Kapalı ad listesi yerine öneki YAPISINDAN ve KONUMUNDAN tanır:
//  güçlü (öneki uyum hesabından düşer, derece etkilenmez): (a) kartın ayrı marka kutusu (Trendyol .product-brand); (b) önek bir yayınevi ekiyle biter
//   ("… Kitap/Yayınları/Kitabevi", bitişik "Sipariskitap"); (c) önekteki ad başlıkta ya da kartta yayınevi ekiyle yineleniyor ("Parodi … Parodi Yayınlar");
//   (d) önek girilen yazarın adı (iyelik ekiyle de: "Sabahattin Ali'nin Kürk Mantolu Madonna").
//  zayıf (yalnız kuralda "markaOnde": true olan pazar yerlerinde; başlığı "marka + ad" diye yazdıkları iPad raporlarında görüldü): bağlaçsız, ayraçsız 1–2 sözcük
//   ("Yediveren Hayvan Çiftliği"). Başka başlık kanıtı SAYILMAZ (taşınmaz) ama derece C kalır: "Büyük Kefaret" gibi gerçek başka adla ayırt edilemez.
//  Önek "ve/ile" gibi bir bağlaçla aranan ada bağlıysa ("Kir ve Kefaret", "Yemin, Adak ve Keffaret") hiçbir sınıf verilmez: başka başlıktır.
const ONEK_EKI = new Set(["nesriyat", "yayinlari", "yayinlar", "yayinevi", "yayincilik", "yayinciligi", "yayini", "basimevi", "kitabevi", "kitap", "kitaplari", "kitapligi", "kitaplik", "kitabevleri", "yayin", "books", "publishing", "press", "publications"]);
const ONEK_EKI_BITISIK = /^[a-z]{3,}(kitap|kitaplari|kitapligi|kitabevi|yayinlari|yayinevi|yayincilik)$/;
const ONEK_BAGLAC = new Set(["ve", "ile", "veya", "yahut", "ya", "and", "or", "of", "da", "de", "ki"]);
const ONEK_IYELIK = ["nin", "in", "nun", "un"];
const ONEK_DIZI = new Set(["seri", "serisi", "dizi", "dizisi", "klasikleri", "klasikler"]);
const onekEkMi = t => ONEK_EKI.has(t) || ONEK_EKI_BITISIK.test(t);
function onekSinifla(x, sorgu, k, siteEkli) {
  const bos = { tur: "", neden: "", onek: "", kalan: "" };
  const q = kelimeler(sorgu);
  if (!q.length) return bos;
  const ilkMi = t => t === q[0] || t === q[0] + (q[1] || "-") || (q[0].length >= 6 && t.length >= 6 && birFark(t, q[0]));
  const ham = sayiEsle(x.baslik, sorgu).split(/\s+/).filter(Boolean);
  let ri = -1, P = [];
  for (let i = 0; i < ham.length && ri < 0; i++) { const tk = kelimeler(ham[i]); for (let j = 0; j < tk.length; j++) { if (ilkMi(tk[j])) { ri = i; P = P.concat(tk.slice(0, j)); break; } } if (ri < 0) P = P.concat(tk); }
  if (ri < 0) return bos; // aranan adın ilk sözcüğü başlıkta yok: önek yok
  const onekYazi = ham.slice(0, ri).join(" ");
  const kalan = ham.slice(ri).join(" ");
  if (!P.length) return bos;
  if (ONEK_BAGLAC.has(P[P.length - 1])) return bos;
  const sonuc = (tur, neden) => ({ tur, neden, onek: onekYazi.slice(0, 50), kalan });
  // (d) yazar adı (iyelik ekiyle)
  const yw = kelimeler(AKTIF_YAZAR).filter(w => w.length >= 3);
  yazarYakinlari(P, new Set(kelimeler(sorgu))).forEach(t => yw.push(t)); // 23.0
  const yazarMi = L => yw.length && L.length && L.every(t => yw.includes(t) || yw.some(w => t.startsWith(w) && ONEK_IYELIK.includes(t.slice(w.length))));
  if (yazarMi(P)) return sonuc("guclu", "yazar adı");
  // (a) kartın ayrı marka kutusu
  let R = P;
  const mk = kelimeler(x.marka || "");
  if (mk.length && mk.every((t, i) => P[i] === t)) { R = P.slice(mk.length); if (!R.length || R.every(onekEkMi)) return sonuc("guclu", "marka kutusu"); }
  // 22.37: marka + yazar adı ("Yapı Kredi Yayınları Sabahattin Ali Kürk Mantolu Madonna", iPad 22.36 Trendyol)
  if (R !== P && yazarMi(R)) return sonuc("guclu", "marka kutusu + yazar adı");
  // 22.37: önek bir dizi adıyla biter ("Bilir Kitap Klasik Seri: Kürk Mantolu Madonna", iPad 22.36 Trendyol): yayınevinin dizisidir, başka başlık değil
  if (R.length <= 4 && ONEK_DIZI.has(R[R.length - 1])) return sonuc("guclu", "dizi adı");
  // (b) yayınevi ekiyle biten kısa önek ("Beta Kitap", "Otantik Kitap", "Sipariskitap"); sıra sayısı + "Kitap" ("Birinci Kitap") sayılmaz
  if (R.length <= 5 && onekEkMi(R[R.length - 1]) && !(R.length >= 2 && (ORDINAL.has(R[R.length - 2]) || /^\d+$/.test(R[R.length - 2])))) return sonuc("guclu", "yayınevi eki");
  // 23.4 (K6) · "X Yayın Dağıtım Sefiller": «Yayın Dağıtım» yayınevi ekidir. Yalnız TEK sözcüklük marka + "yayın dağıtım" (kuşkuda işaret konur, Kural 41):
  // "Sefiller Dağıtım" ("yayın"sız) ve "Suç ve Ceza Yayın Dağıtım …" (önde başka kitap adı olabilir) eskisi gibi başka başlıktır.
  if (KARAR.K6 && R.length === 3 && R[1] === "yayin" && R[2] === "dagitim" && !ONEK_BAGLAC.has(R[0]) && !UYARLAMA_KALIBI.test(" " + R[0] + " ") && !/\d/.test(R[0]) && !/[:;,\/|–—&+-]/.test(onekYazi)) return sonuc("guclu", "yayın dağıtım eki");
  // (c) önekteki ad başlıkta ya da kartta yayınevi ekiyle yineleniyor
  const tum = kelimeler(String(x.baslik || "") + " " + String(x.kart || ""));
  const ekli = new Set(); tum.forEach((t, i) => { if (i + 1 < tum.length && onekEkMi(tum[i + 1]) && !onekEkMi(t)) ekli.add(t); });
  const adlar = R.filter(t => !onekEkMi(t) && t.length > 2);
  if (adlar.length && adlar.length <= 3 && adlar.every(t => ekli.has(t))) return sonuc("guclu", "yayınevi adı yineleniyor");
  // 22.42 (Ana 54): "Yayınevi / Ad" biçimi — tek sözcük + "/" + aranan ad (iPad 22.41 Hepsiburada "Fom / Hayvan Çiftliği (Karton Kapak)" 448,80 TL,
  // "Koridor / Hayvan Çiftliği - Bez Cilt" 538,85 TL "başka kitap olabilir"e düşüyordu; FOM ve Koridor yayınevi: Kitapseç/Trendyol raporları).
  // Aynı sitenin kartlarında bu sözcük yayınevi ekiyle geçiyorsa güçlü; yoksa pazar yerinde zayıf ([C] kalır, başka kitap sayılmaz).
  // İki ve daha çok sözcüklü ayraçlı önek ("Boğulmamak İçin / Hayvan Çiftliği" = iki kitap) ve rakamlı önek ("1984 / …") eskisi gibi başka başlıktır.
  if (R.length === 1 && /\/\s*$/.test(onekYazi) && R[0].length >= 3 && !/\d/.test(R[0]) && !ONEK_BAGLAC.has(R[0])) {
    if (siteEkli && siteEkli.has(R[0])) return sonuc("guclu", "ayraçlı yayınevi adı (sitenin kartlarında yayınevi ekiyle geçiyor)");
    if (k && k.markaOnde) return sonuc("zayif", "ayraçlı tek sözcük (yayınevi / ad biçimi)");
  }
  // zayıf: pazar yerinde bağlaçsız, ayraçsız 1–2 sözcük
  if (k && k.markaOnde && R.length <= 2 && !/[:;,\/|–—&+-]\s*$/.test(onekYazi) && !R.some(t => /\d/.test(t))) return sonuc("zayif", "pazar yerinde marka konumu");
  return bos;
}
// 22.68 (Ana 79, motor işi 7) · BAĞLAÇLI YAZAR: başlıkta aranan ad ile girilen yazarın adı "ve / ile / and / &" ile bağlıysa
// ("Tutunamayanlar ve Oğuz Atay", "Oğuz Atay ve Tutunamayanlar") bu, eser ve yazarı HAKKINDA bir kitaptır; başlıktaki (ve aynı sözleri taşıyan
// ürün adresindeki) yazar adı yazar kanıtı sayılmaz. Kanıt [KANITLI]: iPad 22.67 "Tutunamayanlar | Oğuz Atay" aramasında BKM, Dost, Hepsiburada,
// Trendyol, Pandora, Kitapseç, n11'de bu başlık [A] alıp en ucuz sayıldı; BKM ürün sayfası (Mac 6.12.2026): yazar Murat Belge, 238 sayfa, "Araştırma ve İnceleme".
// Başlığın yalnız bağlaçla aranan ada yapışık yazar adı aranır: "Tutunamayanlar - Oğuz Atay", "Oğuz Atay Tutunamayanlar" (bağlaçsız) eskisi gibi kanıttır;
// "Suç ve Ceza" gibi aranan adın kendi bağlacına dokunmaz (bağlacın öbür yanında yazar adı olmalı).
const BAGLAC_YAZAR = new Set(["ve", "ile", "and", "und", "et"]);
function baglacliYazar(baslik, sorgu) {
  if (!AKTIF_YAZAR) return false;
  const yw = kelimeler(AKTIF_YAZAR).filter(w => w.length >= 3);
  if (!yw.length) return false;
  const qw = new Set(kelimeler(sorgu));
  const t = kelimeler(String(baslik || "").replace(/&/g, " ve ").replace(/['’‘`´ʼ]/g, "")); // kesme işareti ek ayırmasın ("Atay'ı" → "atayi")
  yazarYakinlari(t, qw).forEach(x => yw.push(x)); // 23.0
  // Ek hoşgörüsü yalnız 4+ harfli sözcükte ve en çok 4 harf ("Atay'ın" → "atayin", "Tutunamayanlar'ı" → "tutunamayanlari"); 3 harfli ad ("Can") tam eşleşmeli (denetçi D6: "Canavar").
  const EKLER = /^(i|u|in|un|nin|nun|yi|yu|a|e|ya|ye|da|de|ta|te|dan|den|tan|ten|la|le|yla|yle|ni|nu|nda|nde|ndan|nden)$/; // yalnız durum ekleri ("ayseler" çoğul: değil)
  const ekli = (w, a) => w === a || (a.length >= 4 && w.startsWith(a) && EKLER.test(w.slice(a.length)));
  const yazarSoz = w => yw.some(a => ekli(w, a));
  const adSoz = w => qw.has(w) || [...qw].some(a => a.length >= 4 && ekli(w, a));
  for (let i = 1; i + 1 < t.length; i++) {
    if (!BAGLAC_YAZAR.has(t[i])) continue;
    if (adSoz(t[i - 1]) && yazarSoz(t[i + 1]) && !qw.has(t[i + 1])) return true;
    if (yazarSoz(t[i - 1]) && !qw.has(t[i - 1]) && adSoz(t[i + 1])) return true;
  }
  return false;
}
// 22.35 (YÖN KARARI 2): bir ilanın "başka kitap" kanıtları. yazar: başka yazar adı (ayrı alandan ya da kart yazısından); baslik: başlığın farkı.
// Başlık farkı yalnız iki durumda: aranan addan ÖNCE yayınevi/rozet/baskı sözü olmayan sözcük var ("Hamitçe Oyunlar: Kir ve Kefaret",
// "Yemin, Adak ve Keffaret", "Simon Toyne - Kefaret…") ya da aranan adın bir sözcüğü başlıkta yok. Alt başlık, seri adı, çevirmen
// (aranan addan SONRA gelen sözler: "Hayvan Çiftliği – Bir Peri Masalı") başlık farkı SAYILMAZ (22.12 yazarsız [C] kuralıyla aynı ilke).
function baskaKitapKaniti(x, k, sorgu) {
  const out = { yazar: "", yazarAyriAlan: false, baslik: "" };
  if (x.yazarAlani) { const g = baskaYazarKarari(x.yazarAlani); if (g) { out.yazar = g; out.yazarAyriAlan = true; } }
  else {
    let g = "";
    if (k && k.yazarKartMetni) g = baskaYazarKarari(yazarMetniBul(x.baslik, x.kart), 8); // 23.6 (H26): Pandora yazar + yayınevini bitişik yazıyor («Berthe Georges Gaulis İlgi Kültür Sanat», 6 söz); sınır 5 olduğu için başka kitap ayrılmıyordu
    // Amazon kartı birden çok kişiyi "Gaetan Soucy ve Sertaç Canbolat |" diye yazar: yalnız ilk kişi alınır (yalnız burada; yazar oylamasına dokunmaz)
    if (!g) { const ad = yazarAdayiKartta(k && k.id, x.baslik, k && k.id === "amazon" ? String(x.kart || "").replace(/ ve /, " | ") : x.kart, ""); if (ad) g = baskaYazarKarari(ad); }
    if (g) out.yazar = g;
  }
  const once = (x.fazlaOnce || []).filter(w => w.length > 2 && !YAYINEVI_ADLARI.has(w) && !YAYIN_SOZCUKLERI.has(w) && !ADAY_YAYIN.has(w) && !ADAY_ATILAN.has(w) && !BASKI_NOTU.has(w) && !YAYINEVI_SON.has(w));
  if (x.baglacYazar) out.baslik = "ad ile yazar \"ve/ile\" ile bağlı: eser ve yazarı hakkında kitap olabilir"; // 22.68
  else if (once.length && !(x.onek && x.onek.tur === "zayif")) out.baslik = "addan önce \"" + once.slice(0, 4).join(" ") + "\"";
  else if (x.adEksik) out.baslik = "aranan adın sözcüğü eksik";
  return out;
}
function kitapDisi(baslik, sorgu) {
  const b = " " + kelimeler(baslik).join(" ");
  const q = " " + kelimeler(sorgu).join(" ");
  return KITAP_DISI.some(k => b.includes(" " + k) && !q.includes(" " + k));
}

// ---------------------------------------------------------------
// Sürüm 22.4 · UYUM (kanıt derecesi) ve İLGİSİZ KALEM SÜZGECİ
// Neden: 22.3 liste sınaması + Google ölçümü (14 Kasım): ilk 5 ilanda dergi sayısı, inceleme kitabı, "sadece kapak", başka "Gece"/"Ankara"
// kitapları vardı; başlıkta aranan sözcük geçince "ilgili" sayılıyor ve yalnız fiyata göre sıralanıyordu.
// DERECE: A = başlık aranan adla örtüşüyor (yayınevi/baskı notu/dizi eki sayılmaz) ve yazar kanıtı var
//         "-" = yazar girilmedi (derece verilmez, sıra eskisi gibi fiyata göre)
//         B = başlık örtüşüyor ama yazar kartta okunamadı (BKM, Hepsiburada, Sahafta, SahafPazar, n11 Sahaflar…): "yazar doğrulanmadı"
//         C = başlık "kitap adı + fazlası" (başka kitap, derleme, inceleme ya da uyarlama olabilir)
// PUAN (küçük iyi): A0 B1 C2 · +1 kısmi cilt/kısım · +30 uyarlama izi (22.73) · +5 fiyatı şüpheli. Sıra: puan, sonra fiyat.
// 22.73 (Ana 82, iş 27 · KARAR Fatih 10.12.2026 22:56, Claude'un önerisi A onaylandı): kısaltılmış, çocuk, gençlik, özet baskı "en ucuz" sayılmaz;
// bütün sitelerde aynı kural (eskiden +1: yazar kanıtlı sitede [A] ile en ucuz oluyordu, D&R/Amazon 41,93 TL "Sefiller Kısaltılmış Metin"). İlan gizlenmez:
// raporda ve arayüzde "daha ucuz ama kısaltılmış ya da çocuk/gençlik baskısı olabilir" diye fiyatıyla görünür. Aranan adda bu sözler varsa uygulanmaz.
const UYARLAMA_PUAN = 30;
// Puanla HİÇBİR ilan gizlenmez. Yalnız "ilgisiz kalem" (dergi/bülten sayısı, inceleme, sadece kapak) elenir; sayısı ve nedeni rapora yazılır.
const YAYINEVI_SON = new Set(["yayinlari", "yayinlar", "yayinevi", "yayincilik", "yayinciligi", "yayini", "basimevi", "kitabevi", "nesriyat"]); // 22.74: "Ötüken Neşriyat" (iş 33)
// Dizi/seri sonları ("Hasan Ali Yücel Klasikleri", "Çocuk Klasikleri Dizisi"): yalnız ÖNCEKİ BİLİNEN yayın/dizi sözcükleri atılır (bilinmeyen sözcük atılmaz: "Gece Masalları Serisi" başka kitap olabilir).
const SERI_SON = new Set(["klasikleri", "klasikler", "dizisi", "serisi"]);
const YAYIN_SOZCUKLERI = new Set(["yapi", "kredi", "is", "bankasi", "kultur", "turkiye", "hasan", "ali", "yucel", "milli", "egitim", "bakanligi", "turk", "tarih", "kurumu",
  "dunya", "edebiyat", "edebiyati", "genclik", "cocuk", "hikayeler", "ilkogretim", "lise", "dunyadan", "tercumeler", "fransiz", "rus", "alman", "ingiliz"]);
const DIZI_BASI = new Set(["butun", "tum", "toplu"]);
const DIZI_SONU = new Set(["eserleri", "eserler", "eser", "yapitlari", "yapitlar"]);
// Çevirmen / hazırlayan işaretleri: işaretten sonraki en çok 3 sözcük (kişi adı) fazla sayılmaz.
const KISI_ISARET = new Set(["cev", "ceviri", "ceviren", "cevirmen", "haz", "hazirlayan", "hazirlayanlar", "ed", "editor", "derleyen", "sadelestiren", "yayina", "hazirlayan", "onsoz"]); // 22.74: "Önsöz: X" (iş 34)
const BASKI_NOTU = new Set(["roman", "kitap", "baski", "baskisi", "basim", "ciltli", "ciltsiz", "karton", "cep", "boy", "aciklama", "aciklamayi", "okuyunuz", "okuyun", "bkz",
  "sararmalar", "var", "yok", "in", "nin", "un", "nun", "si", "su", "ikinci", "el", "yeni", "sifir", "ozgun", "metin", "gunumuz", "turkcesiyle", "turkcesi", "yapi", "kredi", "bankasi", "kultur",
  "ilk", "tam", "yky", "kisaltilmamis", "orijinal", "hamur", "kagit", "tek", "bez", "ozel", "kutulu", "nushasi", "ikinci"]);
const AYLAR = "ocak|subat|mart|nisan|mayis|haziran|temmuz|agustos|eylul|ekim|kasim|aralik";
// Yalnız YÜKSEK GÜVENLİ kalıplar ilanı eler. 22.5: "sayı N" (MEB/Varlık/Bakanlık yayın numarası olabilir; gerçek dergiler zaten "dergi" sözüyle kitapDisi'ye takılır),
// "üzerinde" ("üzerinde isim yazılı"), tek "ay yıl" ("Ekim 2023" baskı tarihi olabilir) ve yazar adının iyelik hâli kalıptan çıkarıldı.
// "sadece kapak" ise ardından durum sözcüğü ("hafif yıpranmış", "yırtık") geliyorsa elenmez: kitap tamdır, kapağı yıpranmıştır (SADECE_KAPAK_DURUM).
const ILGISIZ_KALIPLAR = [
  ["dergi/bülten sayısı", new RegExp(" sayi [0-9]+ | bulten | bulteni | yilligi | (" + AYLAR + ")( (" + AYLAR + "))+ (19|20)[0-9]{2} ")],
  ["inceleme/üzerine", / uzerine | hakkinda | inceleme | incelemesi | incelemeler | sempozyum | sempozyumu | sorusturma | elestiri | analiz | analizi | tahlil | tahlili | kilavuz | kilavuzu | cozumlu | cozumleme | cozumlemesi | ders notlari | konu anlatimi | soru bankasi /],
  ["sadece kapak", / (sadece|yalniz|yalnizca) (on |arka )?kapak /]
];
const SADECE_KAPAK_DURUM = new Set(["yipranmis", "yirtik", "yirtilmis", "hafif", "lekeli", "leke", "solmus", "kirik", "ezik", "hasarli", "sararmis", "kosesi", "kenari", "cizik", "bozuk", "eski", "temiz", "sorunlu", "kopuk", "kalin"]);
const TARIHLI_KALIBI = new RegExp(" (" + AYLAR + ") (19|20)[0-9]{2} ");
const UYARLAMA_KALIBI = /(^| )(ilkogretim|ogrenci|ogrenciler|ogrencileri|ilkokul|ortaokul|lise|secmeler|ozet|ozeti|kisaltilmis|uyarlama|uyarlayan|cizgi|resimli|basitlestirilmis|sadelestirilmis|genclik|cocuk|cocuklar|gencler|kolay okuma|ogretmen|calisma kitabi)( |$)|(^| )(gencler|cocuklar|cocuk|okullar) icin | temel eser /;
const ETKINLIK_KALIBI = / (boyama|mandala|labirent|sticker|cikartma|yapboz|puzzle) (?!(yayinlari|yayinevi|yayincilik|yayinlar|kitabevi) )| etkinlik (kitabi|kitabim|defteri|kitaplari) | boya kopar | cizgi calismalari /; // 22.74 (iş 38)
const UYARLAMA_SERT = /(^| )(secmeler|ozet|ozeti|kisaltilmis|uyarlama|uyarlayan|cizgi|resimli|basitlestirilmis|sadelestirilmis|kolay okuma|ogretmen|calisma kitabi)( |$)/; // 22.74 (iş 29)
// 22.6: ses/görüntü ürünü (Kitantik "…Destanı Cd" 460 TL kitap sanılmıştı). Elenmez; 2 puan düşer, raporda [CD/ses] yazar. Aranan adda varsa sayılmaz.
const SES_KALIBI = / (cd|dvd|vcd|mp3|plak|plagi|kaset|vinil|vinyl|lp|blu ray|bluray|sesli kitap|audio book|audiobook)( |$)/;
// 22.9: ses sözcüğü içerik adında geçebilir ("Kaset Endüstrisi", "Plak Kapaklı Baskı", "Bağdat Cd."). "Sesli kitap/audiobook" her yerde sayılır; öteki sözcükler yalnız başlığın SONUNDA
// (ardından yalnız "hediyeli/li/ile/set" gibi sözcükler gelebilir) ya da "+" ile eklenmişse sayılır.
const SES_GUCLU = / (sesli kitap|seslikitap|audio book|audiobook)( |$)/;
const SES_SONRA = new Set(["hediyeli", "li", "ile", "birlikte", "set", "seti", "kitap", "ekli", "rom", "si", "film", "ray"]);
function sesUrunuMu(baslik) {
  const tk = kelimeler(baslik);
  const s = " " + tk.join(" ") + " ";
  if (SES_GUCLU.test(s)) return true;
  if (/\+\s*(cd|dvd|vcd|mp3|plak|kaset|vinil|vinyl|lp)\b/i.test(String(baslik || ""))) return true;
  const SES1 = new Set(["cd", "dvd", "vcd", "mp3", "plak", "plagi", "kaset", "vinil", "vinyl", "lp", "bluray", "blu"]);
  const n = tk.length;
  for (let i = Math.max(0, n - 3); i < n; i++) {
    if (!SES1.has(tk[i])) continue;
    if (tk[i] === "cd" && /\bcd\.\s*\S/i.test(String(baslik || ""))) continue; // "Bağdat Cd. Öyküleri": cadde kısaltması
    if (tk.slice(i + 1).every(x => SES_SONRA.has(x))) return true;
  }
  return false;
}
// 22.74 (Ana 84, iş 34): Türk dilleri ve öteki diller eklendi ("Nutuk (Türkmence)" Kitapyurdu 22,50 TL [A] sayılıyordu, iPad 22.73); Osmanlıca (eski yazı) da başka dil sayılır.
const DIL_KALIBI = / (almanca|ingilizce|fransizca|rusca|arapca|ispanyolca|italyanca|bulgarca|yunanca|farsca|felemenkce|japonca|cince|portekizce|macarca|romence|sirpca|latince|turkmence|azerice|azerbaycanca|kazakca|ozbekce|kirgizca|tatarca|uygurca|kurtce|bosnakca|arnavutca|gurcuce|ermenice|lehce|cekce|hirvatca|korece|osmanlica)( |$)/;
const ORDINAL = new Set(["birinci", "ikinci", "ucuncu", "dorduncu", "besinci", "altinci", "yedinci", "sekizinci", "dokuzuncu", "onuncu"]);

// Kitap adıyla ilgisiz kalem mi? Dönüş: { neden, eslesen } (neden "" ise ilgisiz değil; eslesen = başlıkta kalıba uyan metin, rapordaki tanı için).
// Aranan adda aynı kalıp varsa (ör. kitap adında "analiz") elenmez. Çok uzun başlıkta yalnız ilk 80 sözcük okunur (hız sınırı).
function ilgisizAyrinti(baslik, sorgu) {
  const s = " " + kelimeler(baslik).slice(0, 80).join(" ") + " ";
  const q = " " + kelimeler(sorgu).join(" ") + " ";
  for (const [ad, re] of ILGISIZ_KALIPLAR) {
    const m = s.match(re);
    if (!m || re.test(q)) continue;
    if (ad === "inceleme/üzerine" && /^(hakkinda|uzerine)$/.test(m[0].trim())) { // satıcı notu ("Kitap hakkında bilgi açıklamada") inceleme değildir
      const once = s.slice(0, m.index).trim().split(" ").pop();
      const sonra = s.slice(m.index + m[0].length).trim().split(" ")[0];
      if (/^(kitap|urun|ilan|durum|baski|bilgi|not|aciklama|detay)$/.test(once) || /^(bilgi|aciklama|detay|not|detayli)$/.test(sonra)) continue;
    }
    // 22.74 (Ana 84, iş 30): pazar yeri başlığın SONUNA kategori adı ekliyor: "… Nutuk Gazi Mustafa Kemal Atatürk 504 Sayfa Tarihi İnceleme",
    // "… Ciltli Kutulu Araştırma İnceleme" (Hepsiburada, iPad 22.73; ikisi de gerçek Nutuk baskısı: Yakamoz 503 s., YKY 1197 s. [KANITLI-bulut]).
    // Başlığın son iki sözcüğü "<kategori> inceleme" ya da "inceleme araştırma" ise bu bir kategori kuyruğudur, ilan elenmez. "Bir İnceleme",
    // "… Üzerine Bir İnceleme", "İncelemesi" eskisi gibi elenir (Kural 4: kayıtlı iPad raporlarındaki elenen örneklerde yalnız bu 2 ilan değişir).
    if (ad === "inceleme/üzerine" && /^(inceleme|incelemeler)$/.test(m[0].trim())) {
      const tk = s.trim().split(" "), son2 = tk.slice(-2).join(" ");
      const on3 = tk[tk.length - 3] || ""; // denetçi O6: "Nutuk: Bir Tarihi İnceleme", "… Üzerine Tarihi İnceleme" gerçek incelemedir; yalnız pazar yeri kategori adları
      // 23.6 (H25): kategori sözü sonda «ve Hatıralar» ile de bitebilir: «Çankaya Cep Boy Falih Rıfkı Atay Tarihsel İnceleme ve Hatıralar» kitabın kendisidir (Hepsiburada ve Akakçe'de hiç görünmüyordu). Yalnız aranan ad ve girilen yazar kategoriden ÖNCE yazıyorsa.
      if (yeniYazi() && AKTIF_YAZAR) { const ku = s.trim().match(KATEGORI_KUYRUK), on = ku ? s.trim().slice(0, ku.index) : ""; if (ku && yazarKartta(on) && !/ (bir|uzerine|hakkinda|romaninda|romanindaki|eserinde|eserindeki)$/.test(" " + on) && kelimeler(sorgu).every(w => sozVar(kelimeler(on), w))) continue; }
      if (!/^(bir|uzerine|hakkinda)$/.test(on3) && (/^(tarihi|arastirma) (inceleme|incelemeler)$/.test(son2) || /^(inceleme|incelemeler) arastirma$/.test(son2))) continue;
    }
    if (ad === "dergi/bülten sayısı" && /^sayi [0-9]+$/.test(m[0].trim())) { // "Varlık Yayınları Sayı 112", "MEB … Sayı 46": yayınevi dizi numarası; yayın izi var, "yıl N"/ay-yıl yoksa dergi sayılmaz
      if (/ (yayinlari|yayinlar|yayinevi|yayincilik|yayini|basimevi|kitabevi|bakanligi|klasikleri|tercumeler) /.test(s) && !/ yil [0-9]+ /.test(s) && !TARIHLI_KALIBI.test(s)) continue;
    }
    if (ad === "sadece kapak") {
      const sonrasi = s.slice(m.index + m[0].length).trim().split(" ").slice(0, 4);
      if (sonrasi.some(w => SADECE_KAPAK_DURUM.has(w))) continue; // "(Sadece kapak hafif yıpranmış)": kitap tam, durum notu
    }
    return { neden: ad, eslesen: m[0].trim() };
  }
  return { neden: "", eslesen: "" };
}
function ilgisizNeden(baslik, sorgu) { return ilgisizAyrinti(baslik, sorgu).neden; }

// Tek hata uzaklığı (yazım): a ile b arasında en çok 1 ekleme/silme/değiştirme var mı?
function birFark(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
}

// Başlığın aranan kitap adıyla örtüşme derecesi. yazarVar: yazar kartta (ya da başlıkta) görüldü mü.
// 22.74 (Ana 84, iş 17) · ÖN TEMİZLİK: kâğıt/kondisyon, yaş, ölçü ve başlıktaki fiyat notları silinir (kısmi cilt / fazla söz sayılmasın; uyumBul ve ciltBul ortak).
// Her kalıp, aranan adda aynı kalıp geçmiyorsa uygulanır (denetçi D12: "Yaşar Kemal" aramasında "yaş" sözü temizliği kapatıyordu). Kural 33 sınamaları ana84-sinama'da.
const ON_TEMIZLE = [
  /(?<![\d.,])\d{1,2}\s*\.?\s*(el|hamur)(?![a-zçğıöşüA-ZÇĞİÖŞÜ])/gi,
  /(?<![\d.,])\d{1,2}\s*[-–]\s*\d{1,2}\s*yaş(?:ında|ından|ına|ı|lar|lık|tan|dan)?(?![a-zçğıöşü])(\s*(ve\s*)?üstü)?/gi,
  /(?<![\d.,])\d{1,2}\s*\+\s*(yaş(?:ında|ından|ına|ı|lar|lık|tan|dan)?(?![a-zçğıöşü])(\s*(ve\s*)?üstü)?)?/gi,
  /(?<![\d.,])\d{1,2}\s*yaş(?:ında|ından|ına|ı|lar|lık|tan|dan)?(?![a-zçğıöşü])(\s*(ve\s*)?üstü)?/gi,
  /(?<![\d.,])\d{1,3}(?:[.,]\d{1,2})?\s*[x×]\s*\d{1,3}(?:[.,]\d{1,2})?(\s*cm)?(?![\d])/gi,
  /(?<![\d.,])\d{1,4}[.,]\d{2}\s*(tl|₺)(?![a-zçğıöşü])/gi
];
function onTemizle(baslik, sorgu) {
  let b = String(baslik || ""); const qd = String(sorgu || "");
  for (const re of ON_TEMIZLE) { re.lastIndex = 0; if (re.test(qd)) { re.lastIndex = 0; continue; } re.lastIndex = 0; b = b.replace(re, " "); }
  // 23.4 (K6) · n11'in başlığa eklediği kendi kodu ("Sefiller N11.9611") kitabın adından bir söz değildir; yalnız «N11.rakamlar» biçimi atılır, aranan adda "n11" varsa dokunulmaz.
  if (KARAR.K6 && !/n11/i.test(qd)) b = b.replace(/(?<![\p{L}\d.,])N11\.\d+(?![\p{L}\d]|[.,]\d)/giu, " ");
  return b;
}
// 23.6 (H20, H34, H25) · EK BAŞLIK. Yazarı kanıtlı ilanda aranan addan SONRA gelen «: alt başlık», «(… Tavsiye Yazısıyla)», «… Sonsözüyle» ve sonda pazar yerinin kategori sözü; ayrıca her ilanda ISBN (978/979 …) fazla söz sayılmaz.
// Neden [KANITLI iPad 26.12.2026]: Zeytindağı Kitapyurdu 156,60 yerine 228,20 · Buzul Çağının Virüsü Akakçe 191,46 yerine 1.488,76 · Sinekli Bakkal Amazon 314,48 yerine 687,10 · Aylak Adam n11 247,50 yerine 289,00 «en ucuz» yazıyordu.
// Yalnız derece ölçülürken düşer: kısaltma, dil, ses, takım ve cilt işaretleri başlığın tamamından okunmayı sürdürür. Ek içinde «+», başka cilt/takım ya da «üzerine / hakkında» sözü varsa dokunulmaz.
const KATEGORI_KUYRUK = /(?:^|\s)((?:tarihsel|tarihi|siyasi|edebi|sosyal|biyografik|belgesel)\s+(?:inceleme|incelemeler)(?:\s+ve\s+(?:hatira|hatiralar|ani|anilar|arastirma|arastirmalar))?)\s*$/;
function ekBaslikSozleri(baslik, sorgu, yazarVar) {
  const at = new Set(); if (!yeniYazi()) return at;
  const q = kelimeler(sorgu), b = String(baslik || ""); if (!q.length) return at;
  (b.match(/(?<!\d)97[89][\d-]{10,14}(?!\d)/g) || []).forEach(m => { if (!q.includes(m)) kelimeler(m).forEach(w => at.add(w)); });
  if (!AKTIF_YAZAR || !yazarVar || /\+/.test(b)) return at;
  const dokunma = l => l.some(w => /^(uzerine|hakkinda|inceleme|incelemesi|cilt|cild|cildi|sahis|takim|takimi|set|seti|kitap|roman|romani|tiyatro|tiyatrosu|oyun|oyunu|senaryo|senaryosu|film|filmi|muzikal|muzikali|opera|cizgi|resimli)$|^(cocuk|genc|ogrenci|anlat|rehber|soru|cevap|kilavuz|sozlu[kg]|anatomi|hediye|okuma)/.test(w)), ekle = y => { const l = kelimeler(y); if (l.length && l.length <= 9 && !dokunma(l.filter(w => w !== "ve"))) l.forEach(w => { if (!q.includes(w)) at.add(w); }); };
  // adın bittiği yer: başlığın ilk sözcüklerinden başlayarak aranan adın bütün sözcükleri art arda
  const re = /[\p{L}\d]+/gu, t = []; let m; while ((m = re.exec(b)) !== null) t.push({ w: sade(m[0]), j: m.index + m[0].length });
  let son = -1; for (let i = 0; i + q.length <= t.length && son < 0; i++) if (q.every((w, k) => sozEsit(w, t[i + k].w))) son = t[i + q.length - 1].j;
  if (son < 0) return at;
  const kalan = b.slice(son);
  (kalan.match(/\([^()]{2,80}\)/g) || []).forEach(p => ekle(p));
  const iki = kalan.match(/^(?:\s*\([^()]{2,80}\))*\s*:\s*([^:|\/+]{3,90}?)(?=\s[-–—]\s|[|\/(]|$)/); if (iki && !kelimeler(iki[1]).some(w => w.length >= 4 && yazarAdlari(AKTIF_YAZAR).includes(w))) ekle(iki[1]); /* «Nutuk : Gazi Mustafa Kemal Atatürk Çocuklarımıza Kurtuluş Savaşı'nı Anlatıyor» (Pandora 171,00) başka kitaptır */
  const ss = sade(kalan).match(/((?:[a-z]+['’]?[a-z]*\s+){1,3}(?:sonsoz|onsoz|sunus|tavsiye yazisi|onsozu|sonsozu)(?:u|yla|uyle|yle|iyla)?)(?![a-z])/); if (ss) kelimeler(ss[1]).forEach(w => { if (!q.includes(w)) at.add(w); });
  const ku = sade(kalan).replace(/[^a-z0-9 ]+/g, " ").match(KATEGORI_KUYRUK); if (ku) kelimeler(ku[1]).concat("ve").forEach(w => at.add(w));
  return at;
}
function uyumBul(baslik, sorgu, yazarVar, takimArama, sahaf) {
  baslik = sayiEsle(baslik, sorgu); const ekSozler = ekBaslikSozleri(baslik, sorgu, yazarVar); // 23.6 (H17, H20)
  baslik = yayinciSayisiniAt(baslik); // 22.73
  // 22.74 (Ana 84, iş 17): kâğıt/kondisyon ve yaş notları kitabın başka olduğunu ya da kısmi cilt olduğunu göstermez: "2. El", "1. Hamur", "9+",
  // "7-12 Yaş", "10 Yaş ve Üstü". Eskiden "hamur"/"el" baskı notu olarak düşünce önündeki sayı yalnız kalıyor, [kısmi cilt] +1 alıyordu
  // ("Sefiller 2. El", "İnce Memed 4 Cilt 1. Hamur", "Matematik 9+"). Aranan adda bu yazılar varsa dokunulmaz (Kural 33).
  baslik = onTemizle(baslik, sorgu); // 22.74 (iş 17)
  let q = kelimeler(sorgu);
  const yzr = new Set(kelimeler(AKTIF_YAZAR));
  let tok = kelimeler(baslik);
  // Yazım toleransı (22.5): "Zeytin Dağı" ↔ "Zeytindağı" bitişik sözcükleri birleştirir; ≥6 harfli sözcükte tek harf farkı ("Tutunamayanlaŕ") aynı sayılır.
  { const ts0 = new Set(tok);
    const q2 = [];
    for (let i = 0; i < q.length; i++) { const j = q[i] + (q[i + 1] || ""); if (i + 1 < q.length && ts0.has(j) && !ts0.has(q[i]) && !ts0.has(q[i + 1])) { q2.push(j); i++; } else q2.push(q[i]); }
    q = q2;
    const qs = new Set(q);
    const t2 = [];
    for (let i = 0; i < tok.length; i++) { const j = tok[i] + (tok[i + 1] || ""); if (i + 1 < tok.length && qs.has(j) && !qs.has(tok[i]) && !qs.has(tok[i + 1])) { t2.push(j); i++; } else t2.push(tok[i]); }
    tok = t2.map(t => { if (qs.has(t) || t.length < 6) return t; const u = q.find(x => x.length >= 6 && birFark(t, x)); return u || t; });
  }
  // 22.99 (Ana 102): sahaf sitelerinde «şahıs cildi» (kitabın eski sahibi ciltletmiş) baskı notudur, başka kitap değildir. Yalnız bu söz öbeği ve yalnız sahaf türü sitede; not ilanda görünür.
  // Neden [KANITLI iPad 22.98]: Kitantik «Düğümlü Mendil (şahıs cildi)» 630 TL yalnız bu yüzden [C] sayıldı, en ucuz 1.443 TL yazıldı. Birden çok kitabı birlikte satan ilanda
  // ("4 KİTAP BİR ARADA", takım, set, "+ …") uygulanmaz: o ilanın fazla sözleri olduğu gibi kalır. Aranan adda "şahıs" varsa da uygulanmaz (Kural 4).
  let sahisCilt = false;
  if (sahaf && !q.includes("sahis")) {
    const si = tok.findIndex((w, i) => w === "sahis" && tok[i + 1] === "cildi");
    if (si >= 0) { sahisCilt = true; if (!/\+/.test(String(baslik)) && !tok.some((w, i) => /^(arada|birlikte|takim|takimi|set|seti)$/.test(w) || (/^\d{1,2}$/.test(w) && /^(kitap|kitaplik|eser)$/.test(tok[i + 1] || "")))) tok.splice(si, 2); }
  }
  const qSet = new Set(q);
  const tset = new Set(tok);
  yazarYakinlari(tok, qSet).forEach(t => yzr.add(t)); // 23.0: "Victor Hugou" ↔ başlıktaki "hugo"
  const out = [];
  for (let i = 0; i < tok.length; i++) {
    const t = tok[i];
    // 22.71 (Ana 81, iş 3): "Söylev", Nutuk'un resmî adıdır ("Söylev (Nutuk)", "Söylev Nutuk Kırmızı Kedi"). Aranan adda "nutuk" varsa ve başlıkta da "nutuk" geçiyorsa
    // "söylev" fazla söz sayılmaz (iPad 22.67 Kitapyurdu 7,95 / 9,72 TL ve Kitapseç 45,50 TL "başka kitap"a düşüyordu). Başlıkta "nutuk" yoksa ("Söylev ve Demeçler") dokunulmaz.
    // 22.40 (Ana 51): Hepsiburada başlığına ürün özelliği etiketi ekleniyor: "… Yapı Kredi Sanat Cilt Durumu" [KANITLI: gerçek sayfa, 308,55 TL ilan].
    // "cilt durumu / cilt türü / kapak türü / kapak tipi" kısmi cilt ("2. cilt") ya da başka başlık değildir; iki sözcük birlikte atılır.
    if ((t === "cilt" || t === "kapak") && /^(durumu|turu|tipi)$/.test(tok[i + 1] || "")) { i++; continue; }
    if (DIZI_BASI.has(t) && DIZI_SONU.has(tok[i + 1]) && !qSet.has(t)) { i++; if (/^\d{1,2}$/.test(tok[i + 1] || "")) i++; continue; } // "Bütün Eserleri 1" dizi eki
    // 22.74 (Ana 84, iş 34): "Nutuk (Erol Mütercimler'in Önsözü İle)", "İlber Ortaylı Önsözüyle", "Önsöz: Halil İnalcık" bir baskı notudur (önsözü yazan kişi).
    // Kişi adı (önündeki en çok 3 sözcük, aranan ad/yazar/sayı değilse) ve önsöz sözü fazla söz sayılmaz. Aranan adda "önsöz" varsa dokunulmaz (Kural 33: "Önsöz" adlı kitap).
    // denetçi D14: "onsozu" yalnız kişi adının iyelik ekiyle ("Mütercimler'in Önsözü") silinir; "onsozuyle/onsozlu" ("İlber Ortaylı Önsözüyle") kendisi kişiyi gösterir
    if (/^onsoz(u|uyle|lu|leri)$/.test(t) && !q.some(w => /^onsoz/.test(w)) && (t !== "onsozu" && t !== "onsozleri" || /^(in|nin|un|nun)$/.test(out[out.length - 1] || ""))) {
      if (/^(in|nin|un|nun)$/.test(out[out.length - 1] || "")) out.pop();
      for (let n = 0; n < 3; n++) { const on = out[out.length - 1]; if (on === undefined || qSet.has(on) || yzr.has(on) || /^\d+$/.test(on)) break; out.pop(); }
      if (/^(ile|ve)$/.test(tok[i + 1] || "")) i++;
      continue;
    }
    if (KISI_ISARET.has(t) && !qSet.has(t) && !yzr.has(t)) { // "Çev. Tahsin Yücel", "Haz. İ. Enginün": işaret + en çok 3 sözcük (kişi adı) sayılmaz
      let n = 0; while (n < 3 && i + 1 < tok.length && !qSet.has(tok[i + 1]) && !YAYINEVI_SON.has(tok[i + 1]) && !/^\d+$/.test(tok[i + 1])) { i++; n++; }
      continue;
    }
    // 23.4 (K6): başlığın SONUNDAKİ "Somut Yayın Dağıtım" (aranan addan sonra): ek + önündeki tek sözcük (aranan ad/yazar/sayı değilse) yayınevidir.
    // Marka yazarın adından ya da ayraçtan sonra gelmeli: "Sefiller Çocukları Yayın Dağıtım" başka kitap olabilir, dokunulmaz.
    if (KARAR.K6 && t === "yayin" && tok[i + 1] === "dagitim" && i + 2 === tok.length && out.some(w => qSet.has(w)) && (yzr.has(out[out.length - 2]) || /[-–|\/,]\s*\p{L}+\s+yay[ıi]n\s+da[ğg][ıi]t[ıi]m\s*$/iu.test(baslik))) { const on = out[out.length - 1]; if (!(qSet.has(on) || yzr.has(on) || /^\d+$/.test(on))) out.pop(); i++; continue; }
    if (YAYINEVI_SON.has(t)) { // "Everest Yayınları", "Evrensel İletişim Yayınları": yayınevi sözcüğüyle birlikte önündeki en çok 2 sözcük (aranan ad/yazar/sayı değilse) atılır
      for (let n = 0; n < 2; n++) { const on = out[out.length - 1]; if (on === undefined || qSet.has(on) || yzr.has(on) || /^\d+$/.test(on)) break; out.pop(); }
      while (out.length && YAYIN_SOZCUKLERI.has(out[out.length - 1]) && !qSet.has(out[out.length - 1]) && !yzr.has(out[out.length - 1])) out.pop(); // "Türkiye İş Bankası Kültür" gibi bilinen yayın adı sözcükleri
      continue;
    }
    if (SERI_SON.has(t)) { // "Hasan Ali Yücel Klasikleri": önündeki bilinen yayın/dizi sözcükleri atılır
      while (out.length && YAYIN_SOZCUKLERI.has(out[out.length - 1]) && !qSet.has(out[out.length - 1]) && !yzr.has(out[out.length - 1])) out.pop();
      // 22.49 (Ana 63): dizi adının bilinmeyen sözcüğü (en çok 2: "Modern", "Edebiyatı") ve dizideki sıra sayısı (1–3 hane: "164", "29") fazla söz sayılmaz.
      // Aranan ad ya da yazar sözcüğüne ve sayıya dokunmaz; "Cilt/Kitap N" gibi çok ciltli eser ifadeleri bu kurala girmez (kısmi cilt denetimi aynen sürer).
      // Neden: iPad 22.47/22.48'de "Hayvan Çiftliği - Modern Klasikler 164" (n11 95,94 TL) ve "Kürk Mantolu Madonna: Türk Edebiyatı Klasikleri - 29" (Amazon 52,00 TL)
      // gerçek baskı olduğu hâlde [C]/ek ceza alıp sıralamada aşağıya iniyordu. qSet'te olan dizi sözcüğü (aranan adın parçası) için uygulanmaz.
      // Yalnız "Klasikler/Klasikleri": oradaki sayı yayınevi katalog numarasıdır. "Serisi/Dizisi N" roman dizisinin N. kitabı olabilir (DR "Kefaret Gemisi - Keşif Uzayı Serisi 2": başka kitap) → eski davranış.
      if ((t === "klasikler" || t === "klasikleri") && !qSet.has(t)) {
        for (let n = 0; n < 2; n++) { const on = out[out.length - 1]; if (on === undefined || qSet.has(on) || yzr.has(on) || /^\d+$/.test(on) || on.length < 3) break; out.pop(); }
        if (/^\d{1,3}$/.test(tok[i + 1] || "") && !qSet.has(tok[i + 1])) i++;
      }
      continue;
    }
    if ((t === "baski" || t === "baskisi" || t === "basim") && /^\d{1,2}$/.test(out[out.length - 1] || "")) { out.pop(); continue; } // "1. Baskı"
    // 22.55 (Ana 64): "176 Sayfa" (1–4 haneli sayı + sayfa) kitabın başka olduğunu göstermez; iPad 22.54 Hepsiburada 45,39 TL "The Roman … Ciltsiz Kitap 176 Sayfa" yalnız bu yüzden [C] alıp 49,00 TL [A]'nın altına inmişti.
    // Aranan adın ya da yazarın sayısına dokunmaz; yalnız fazla söz sayısını azaltır (derece hiçbir ilanda kötüleşmez).
    if ((t === "sayfa" || t === "sayfasi") && /^\d{1,4}$/.test(out[out.length - 1] || "") && !qSet.has(out[out.length - 1])) { out.pop(); continue; }
    // Tarih (baskı yılı): "Mart 2015", "1943" sayılmaz (aranan adda geçmiyorsa)
    if (/^(19|20)\d\d$/.test(t) && !qSet.has(t)) { if (new RegExp("^(" + AYLAR + ")$").test(out[out.length - 1] || "")) out.pop(); continue; }
    out.push(t);
  }
  const fazla0 = out.filter(t => !qSet.has(t) && !yzr.has(t) && !BASKI_NOTU.has(t));
  const fazla = (qSet.has("nutuk") && tset.has("nutuk") && fazla0.length && fazla0.every(t => /^soylev(i|ler|leri)?$/.test(t))) ? [] : fazla0; // 22.74 (iş 19): "Söylevi (Nutuk)", "Söylevler" 
  // 22.68 (motor işi 6): adın ardındaki cilt numarası ("İnce Memed 2", "İnce Memed - 1") derece için fazla söz sayılmaz; aynı cilt bir sitede [C], ötekinde [A]
  // çıkmasın (iPad 22.67: "İnce Memed 2" yazar kanıtı yokken [C], varken [A]). [kısmi cilt] işareti ve 1 puanı aynen sürer.
  const cb0 = ciltBul(baslik, sorgu);
  const ciltSoz = cb0.cilt ? new Set([String(cb0.cilt), "cilt", "cild", "kisim", "bolum", "cuz"].concat(Object.keys(ROMA).filter(r => ROMA[r] === cb0.cilt), Object.keys(ORDINAL_SAYI).filter(r => ORDINAL_SAYI[r] === cb0.cilt))) : null;
  let fazlaDerece = ciltSoz ? (() => { let bir = false; return fazla.filter(t => { if (!ciltSoz.has(t)) return true; const sayiMi = t === String(cb0.cilt) || ROMA[t] || ORDINAL_SAYI[t]; if (!sayiMi) return false; if (bir) return true; bir = true; return false; }); })() : fazla;
  // 22.70 (motor işi 15, denetçi O2): TAKIM aramasında takım ilanının takımı anlatan sözleri ("1-2-3-4", "1234", "Set", "Seti", "Takım", "4 Cilt", "Tam Takım")
  // derece için fazla söz sayılmaz. Neden: yazarlı takım aramasında bütün gerçek takımlar [C] +2 alıyor, yalnız "İnce Memed 1234" yazılı ilan [A] kalıp
  // daha pahalıyken en üste çıkıyordu (gerçek başlıklarla: 1.174 TL takım puan 2, 1.599,32 TL puan 0). Yalnız ilanın kendi dizisindeki numaralar (1..N) ve
  // "N kitap/cilt" sayısı düşer; başka sayı ve sözcük (ölçü, sayfa, "Eserler Kolektif") fazla kalır. Yazar oylaması (tamEski) eski katı ölçüyle kalır.
  if ((ARANAN_TAKIM || takimArama) && cb0.takim) {
    // Dizi ciltBul'dan gelir ("Seti 1-2-3-4" dahil). Denetçi 1: aranan takımdan kısa dizi ("Seti 1-2" ↔ 1234) eksik takımdır; numaraları fazla söz kalır
    // (sonucuIsle zaten "başka kitap"a taşır; bu güvence [A] ile tepeye çıkmasını ayrıca önler).
    const nn = cb0.takimDizi || 0, eksikTakim = !!(ARANAN_TAKIM_SON && nn && nn < ARANAN_TAKIM_SON);
    const ts = new Set(["takim", "takimi", "set", "seti", "cilt", "cild", "kutulu"]);
    if (!eksikTakim) for (let i = 1; i <= nn; i++) { ts.add(String(i)); const rm = Object.keys(ROMA).find(k => ROMA[k] === i); if (rm) ts.add(rm); } // 22.74: Roma rakamlı dizi (iş 17)
    if (nn >= 2 && !eksikTakim) ts.add(Array.from({ length: nn }, (_, i) => i + 1).join(""));
    if (cb0.takimSayi) ts.add(String(cb0.takimSayi));
    fazlaDerece = fazlaDerece.filter((t, i, a) => !ts.has(t) && !(t === "tam" && /^(takim|takimi|set|seti)$/.test(a[i + 1] || "")));
  }
  if (ekSozler.size) fazlaDerece = fazlaDerece.filter(t => !ekSozler.has(t)); // 23.6 (H20)
  const eksik = q.filter(t => t.length >= 3 && !tset.has(t)).length;
  const kanitli = !!AKTIF_YAZAR && !!yazarVar;
  const izin = (q.length >= 4 ? 2 : q.length === 3 ? 1 : 0) + (kanitli ? 1 : 0);
  const tam = eksik === 0 && fazlaDerece.length <= izin;
  const tamEski = eksik === 0 && fazla.length <= izin; // 22.68: yazar oylaması (tamBaslik) eski katı ölçüyle kalır: "Kefaret 2 - Ian McEwan" oy vermez (yazar-oy-ek-sinama)
  // Yazar girilmemişse yazar kanıtı aranamaz ve başlıktaki fazla sözcük yazar adı olabilir: derece "-" (sıralamayı etkilemez; 22.1/22.3 davranışı korunur).
  const derece = !AKTIF_YAZAR ? "-" : tam ? (kanitli ? "A" : "B") : "C";
  // Kısmi cilt/kısım: tek sayı ("İnce Memed 2"), aranan adın hemen ardından roman rakamı ("Çankaya V"), "cilt/kısım" sözü, sıra sayısı + cilt/kitap ("Dördüncü Kitap").
  // "2 Cilt", "99 sayfa", "2. El", "1. Hamur", "Tek Cilt", "Bez Cilt", "Kutulu Cilt", "+ 7 yaş" kısmi değildir.
  const sadeBaslik = sade(baslik);
  let kismi = /\d{1,2}\s*\.\s*(cilt|cild|kisim|bolum|cuz|kitap)\b/.test(sadeBaslik);
  fazla.forEach((t, i) => {
    const sonra = fazla[i + 1], once = fazla[i - 1];
    if (/^\d{1,2}$/.test(t)) { if (!/^(sayfa|yas|adet|kitap|cilt|cild|el|hamur|basim|baski|sinif|sinifi|siniflar)$/.test(sonra || "")) kismi = true; } // 22.74: "4. Sınıf" (Kural 33)
    else if (/^(cilt|cild)$/.test(t)) { if (/^(tek|bez|ozel|kutulu|karton|ciltli)$/.test(once || "")) return; if (!/^\d{1,2}$/.test(once || "") || once === "1") kismi = true; }
    else if (/^(kisim|bolum|cuz)$/.test(t)) kismi = true;
    else if (ORDINAL.has(t) && /^(cilt|cild|kitap|kisim|bolum|cuz)$/.test(sonra || "")) kismi = true;
  });
  out.forEach((t, i) => { if (/^(i|ii|iii|iv|v|vi|vii|viii|ix)$/.test(t) && !qSet.has(t) && i > 0 && (qSet.has(out[i - 1]) || /^(cilt|cild|kisim|bolum|cuz)$/.test(out[i - 1]))) kismi = true; });
  const s = " " + tok.join(" ") + " ";
  const qs = " " + q.join(" ") + " ";
  // 22.73 denetçi 3: "Gençlik Yayınları", "Çizgi Kitabevi", "Öğrenci Yayınevi" yayınevi adıdır (+30 artık ağır; tam baskı dibe inmesin). "Çocuk Yayınları" kalır.
  let sU = s.replace(/ (genclik|cizgi|ogrenci) (kitabevi|yayinlari|yayinevi|yayincilik|yayinlar)(?= )/g, " $2");
  // 22.74 (iş 29, KARAR Fatih 11.12 22:32 ve 22:42): yayınevindeki "Çocuk" tek başına iz değildir. Gerçek başlıklar (Mac 11.12, Küçük Prens):
  // "Can Çocuk Yayınları", "İthaki Çocuk", "Nar Çocuk", "The Çocuk", "Ren Çocuk", "Kırmızı Kedi Çocuk" — "Çocuk" bir yayınevi/marka adının parçası.
  // "çocuk" yalnız ardından kitap/dizi sözü geliyorsa ("Çocuk Klasikleri", "Çocuk Kitabı", "Çocuk Dizisi") ya da "Dünya Çocuk", "çocuk için" ise iz kalır.
  // Denetçi Y1: "çocuk" yalnız bir MARKA adının ardındaysa silinir: önündeki sözcük aranan ad, yazar, "dünya/ilk" değil ve ardından kitap/dizi/baskı sözü gelmiyor.
  // "Nutuk Çocuk Baskı", "Nutuk Çocuk", "Sefiller (Çocuk Klasik Dizisi)", başlığın başındaki "Çocuk …" iz olarak KALIR.
  { const qa = new Set(q), ya = yzr;
    sU = sU.replace(/ cocuk(?= )(?! (?:klasikleri|klasikler|klasik|kitaplari|kitabi|kitap|edebiyati|dizisi|serisi|romanlari|romani|icin|baskisi|baski|basimi|surumu|versiyonu|edisyonu|masallari|hikayeleri|boy)(?: |$))/g, (m, i, tum) => {
      const once = tum.slice(0, i).trim().split(" ").pop() || "";
      return (!once || qa.has(once) || ya.has(once) || /^(dunya|ilk|ve|ile|icin|\d+)$/.test(once)) ? m : " "; }); }
  // 22.74 (Ana 84, iş 38): boyama/mandala/etkinlik kitabı kitabın kendisi değildir (Mac 11.12 Küçük Prens: Kitapyurdu 15 TL "Mandala Kitabı", Pandora
  // "Boyama Kitabı", "Etkinlik Kitabı"; Kural 4: 3 kitabın 22.73 listelerinde 10 başlık, hepsi boyama/etkinlik). "Etkinlikli" (metin + etkinlik) sayılmaz.
  // Gizlenmez: uyarlama gibi en ucuz sayılmaz, ayrı satırda nedeniyle görünür. Aranan adda bu sözler varsa uygulanmaz.
  const etkinlik = ETKINLIK_KALIBI.test(s) && !ETKINLIK_KALIBI.test(qs);
  const uyarlama = (UYARLAMA_KALIBI.test(sU) && !UYARLAMA_KALIBI.test(qs)) || etkinlik;
  // 22.74 (iş 29): iz türü. "yumusak" = yalnız okur kitlesi sözü (çocuk/gençlik/öğrenci/okul); ürün sayfasındaki sayfa sayısı öteki baskılarla uyumluysa
  // kalkar. "sert" = metnin kendisinin değiştiğini söyleyen söz (kısaltılmış, özet, sadeleştirilmiş, seçmeler, uyarlama, çizgi, resimli…): kalır.
  const uyarlamaTur = !uyarlama ? "" : etkinlik ? "etkinlik" : UYARLAMA_SERT.test(sU) ? "sert" : "yumusak";
  // 22.74 denetçi O9: "Osmanlıca Aslı ve Günümüz Türkçesi" iki dilli baskıdır, başka dil sayılmaz
  const dil = DIL_KALIBI.test(s) && !DIL_KALIBI.test(qs) && !(/ osmanlica /.test(s) && / (turkce|turkcesi|turkcesiyle|gunumuz) /.test(s) && !/ (almanca|ingilizce|fransizca|rusca|arapca|farsca) /.test(s));
  const ses = sesUrunuMu(baslik) && !SES_KALIBI.test(qs);
  // eksik: aranan adın bir sözcüğü başlıkta yok (yazım hatası olabilir ya da başka kitap); elenmez, en alta iner.
  // tarihli: başlıkta tek "ay yıl" var (baskı tarihi ya da dergi); elenmez, 1 puan düşer, raporda [tarihli] yazar.
  // dil: başlıkta başka dil adı ("Almanca", "Rusça") var; elenmez, 2 puan düşer, raporda [başka dil] yazar.
  const tarihli = TARIHLI_KALIBI.test(s) && !TARIHLI_KALIBI.test(qs);
  const puan = (derece === "A" || derece === "-" ? 0 : derece === "B" ? 1 : 2) + (kismi ? 1 : 0) + (uyarlama ? UYARLAMA_PUAN : 0) + (eksik ? 1 : 0) + (tarihli ? 1 : 0) + (dil ? 2 : 0) + (ses ? 2 : 0);
  return { derece, sahisCilt, kismi, uyarlama, uyarlamaTur, adEksik: eksik > 0, tarihli, baskaDil: dil, sesUrunu: ses, puan, tamBaslik: tamEski, fazlaSoz: fazla.slice(0, 8), fazlaHepsi: fazla, fazlaOnce: (() => { const iq = out.findIndex(t => qSet.has(t)); return iq > 0 ? out.slice(0, iq).filter(t => fazla.includes(t)).slice(0, 8) : []; })() };
}

// 22.68 (Ana 79, motor işi 6) · ÇOK CİLTLİ KİTAP — KARAR (Fatih 6.12.2026 02:06): numarasız aramada her cilt ayrı grup + ayrı "Takım" satırı;
// numaralı aramada ("İnce Memed 2") yalnız o cilt; "1234" / "1-2-3-4" / "takım" aramasında takım ilanları. Öteki serilere de geçerli.
// Kanıt [KANITLI]: iPad 22.67 "İnce Memed | Yaşar Kemal": sitelerde cilt numarası "İnce Memed 2", "İnce Memed - 1", "Ince Memed-1", "İnce Memed 1,yaşar Kemal",
// "Kitapstore Ince Memed 2 / Ya…" biçimlerinde; "İnce Memed 1-2-3-4 (Delta)" 1.817,48 TL ve "…1-2-3-4 : Kutulu" 2.240 TL tek kitap sayılıyordu;
// tek ciltler takım fiyatıyla karşılaştırılıp [FİYAT ŞÜPHELİ] alıyordu.
// ciltBul: { cilt: N (tek cilt numarası) | 0, takim: bool }. Yalnız aranan ADIN hemen ardındaki numara (ya da "N. cilt/kitap", "cilt N", sıra sözü, roma rakamı) cilt sayılır;
// baskı, sayfa, yaş, adet, hamur, yıl (19xx/20xx) ve 30'dan büyük sayı (dizi katalog numarası: "Modern Klasikler 164") cilt değildir.
const CILT_DEGIL_SONRA = /^(sayfa|sayfasi|yas|yasindan|adet|el|hamur|basim|baski|baskisi|tl|lira|cm|mm|gr|kg|x|sinif|sinifi|siniflar|boyutlu|boyut|numara|numarali|li|lu|lik|luk|ciltli|ay|aylik|gun|parca|renk|renkli|punto|puan|yildiz|kisilik)$/;
const ROMA = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10 };
const ORDINAL_SAYI = { birinci: 1, ikinci: 2, ucuncu: 3, dorduncu: 4, besinci: 5, altinci: 6, yedinci: 7, sekizinci: 8, dokuzuncu: 9, onuncu: 10 };
// Bir sayı belirteci cilt olabilir mi: 1–30, ardından rakamla başlayan sözcük ("13,5x21" → 13 + 5x21; "25,90" → 25 + 90) ya da ölçü/sınıf/yaş sözü gelmiyor,
// başlıkta hemen ardından "+" ("9+") yok (denetçi O3).
function ciltSayisiMi(t, j, sadeBas) {
  const w = t[j] || "", sonra = t[j + 1] || "";
  if (!/^\d{1,2}$/.test(w) || +w < 1 || +w > 30) return false;
  if (/^\d/.test(sonra) || CILT_DEGIL_SONRA.test(sonra)) return false;
  if (new RegExp("(^|[^0-9])" + w + "\\s*\\+").test(sadeBas)) return false;
  return true;
}
// Adın ardındaki ardışık cilt dizisi: "1 2 3 4" (tire/virgül/"ve" ayrımlı) ya da bitişik "1234". Dönüş: dizinin son numarası (takım kaç cilt), yoksa 0.
function ardisikDizi(t, j) {
  // 22.74 (Ana 84, iş 17): Roma rakamıyla takım dizisi "İnce Memed I-II-III-IV" (i, ii, iii… 1'den başlayıp ardışık, en az 2)
  { const r = []; let k2 = j; while (k2 < t.length && ROMA[t[k2]]) { r.push(ROMA[t[k2]]); k2++; }
    if (r.length >= 2 && r.every((v, i) => v === i + 1) && !CILT_DEGIL_SONRA.test(t[k2] || "") && !/^\d/.test(t[k2] || "")) return r.length; }
  const sy = []; let k = j;
  while (k < t.length) { if (/^\d{1,2}$/.test(t[k])) { sy.push(+t[k]); k++; } else if (t[k] === "ve" && sy.length && /^\d{1,2}$/.test(t[k + 1] || "")) k++; else break; }
  if (sy.length >= 2 && sy.every((v, i) => v === i + 1) && !CILT_DEGIL_SONRA.test(t[k] || "") && !/^\d/.test(t[k] || "")) return sy[sy.length - 1];
  // 22.70: "İnce Memed 1-2-3-4 (4 Kitap Set)": dizi 1..N'nin ardındaki tek sayı N'ye eşit ve ardından "kitap/cilt/kitaplık" geliyorsa o sayı takımın kaç kitap olduğudur
  // (dizi bozulmaz). Sayı N'den farklıysa ("1-2-3-4 8 Kitap") eski davranış: dizi sayılmaz.
  if (sy.length >= 3 && sy.slice(0, -1).every((v, i) => v === i + 1) && sy[sy.length - 1] === sy.length - 1 && /^(kitap|kitaplik|cilt|cild)$/.test(t[k] || "")) return sy.length - 1;
  if (/^1(2(3(4(5(6(7(8(9)?)?)?)?)?)?)?)$/.test(t[j] || "") && (t[j] || "").length >= 2 && !CILT_DEGIL_SONRA.test(t[j + 1] || "") && !/^\d/.test(t[j + 1] || "")) return (t[j] || "").length;
  return 0;
}
// 22.69: numaralı aramanın ("İnce Memed 2", "İnce Memed - 2") numarasız yazımı; cilt numarası rakamla ve sonda değilse "" (Roma rakamı, "1984", "Fahrenheit 451" kapsam dışı)
function numarasizSorgu(sorgu) {
  const sc = sorguCilt(sorgu); if (!sc.cilt || sc.takim) return "";
  const m = String(sorgu).match(/^(.*?\S)[\s\-–.,:#]*(\d{1,2})\.?\s*$/);
  // denetçi: kalan adda en az bir 3+ harfli sözcük olmalı ("A 2" → "A" her ilanı ilgili sayardı)
  return m && +m[2] === sc.cilt && kelimeler(m[1]).some(w => w.length >= 3 && !/^\d+$/.test(w)) ? m[1].trim() : "";
}
function sorguCilt(sorgu) {
  // Aranan adın sonundaki cilt/takım işareti: "İnce Memed 2", "İnce Memed - 2", "İnce Memed II", "İnce Memed 1234", "İnce Memed 1-2-3-4", "İnce Memed takım".
  // En az bir ad sözcüğü kalmalı ("1984" tek başına aranırsa cilt değildir). sayisal: takım sayıyla yazıldı (sözle yazılan "takım" araması sonuç yoksa normal aramaya döner).
  const t = kelimeler(sorgu);
  const bos = { cilt: 0, takim: false, takimSon: 0, sayisal: false, ad: String(sorgu || "") };
  if (!t.filter(w => !/^\d+$/.test(w)).length) return bos;
  const son = t[t.length - 1];
  const adYazi = n => t.slice(0, t.length - n).join(" ");
  if (/^(takim|takimi|set|seti)$/.test(son) && t.length >= 2) { const ad = t.slice(0, -1); let n = 0; while (n < ad.length && /^\d{1,2}$/.test(ad[ad.length - 1 - n])) n++; return { cilt: 0, takim: true, takimSon: n >= 2 ? +ad[ad.length - 1] : 0, sayisal: false, ad: ad.slice(0, ad.length - (n >= 2 ? n : 0)).join(" ") }; }
  let n = 0; while (n < t.length && /^\d{1,2}$/.test(t[t.length - 1 - n])) n++;
  if (n >= 2 && t.length - n >= 1) { const sy = t.slice(t.length - n).map(Number); if (sy.every((v, i) => v === i + 1)) return { cilt: 0, takim: true, takimSon: sy[sy.length - 1], sayisal: true, ad: adYazi(n) }; }
  if (/^1(2(3(4(5(6(7(8(9)?)?)?)?)?)?)?)$/.test(son) && son.length >= 3 && t.length >= 2) return { cilt: 0, takim: true, takimSon: son.length, sayisal: true, ad: adYazi(1) };
  if (t.length >= 2 && /^\d{1,2}$/.test(son) && +son >= 1 && +son <= 30) return { cilt: +son, takim: false, takimSon: 0, sayisal: false, ad: adYazi(1) };
  if (t.length >= 2 && ROMA[son] && !/^(i|v|x)$/.test(son)) return { cilt: ROMA[son], takim: false, takimSon: 0, sayisal: false, ad: adYazi(1) }; // tek harfli roma (i, v, x) sözcük olabilir
  return bos;
}
// ciltBul: { cilt: N | 0, takim: bool, takimSon: dizinin son numarası ya da "N kitap/cilt" sayısı (0: bilinmiyor), karisik: takım ama adın ardında TEK cilt numarası var
// ("Yaşar Kemal 5 Kitap Set İnce Memed 1 Teneke": başka eserlerle karışık set) }.
function ciltBul(baslik, sorgu) {
  const hamSade = sade(baslik); // 23.6 (H22): «Cilt:1+5» ön temizlikte («9+» yaş notu gibi) silinmeden okunur
  baslik = yayinciSayisiniAt(baslik); // 22.73 denetçi 5: "6 Kitap Yayınevi" cilt 6 sayılmasın
  baslik = onTemizle(baslik, sorgu); // 22.74 (iş 17, denetçi D12): "İnce Memed 2 2. El" cilt 2
  // takimDizi: adın ardındaki ardışık dizinin son numarası (yalnız bu "kaç cilt" ölçüsüdür); takimYakin: adın hemen ardında "takım/set/seti" ya da "N kitap/cilt";
  // takimSayi: "N kitap/cilt" sayısı (karışık set olabilir, ölçü sayılmaz). (İkinci tur denetçi Y1/O2)
  const out = { cilt: 0, takim: false, takimSon: 0, takimDizi: 0, takimYakin: false, takimSayi: 0, karisik: false, eksikYazi: false };
  // 22.74 (Ana 84, iş 17): ilan kendisi eksik olduğunu yazıyorsa ("Takım (4 Cilt) 1 Kitap Eksik", "2. cilt eksik") tam takım sayılmaz
  if (/(?<![a-zçğıöşü])(\d{1,2}\s*(kitap|cilt|cildi|kitabı)\s*eksik|eksik\s*(kitap|cilt)|cilt(?:i|leri)?\s*eksik|eksiktir|eksik\s*takım)(?![a-zçğıöşü])(?!\s*(?:yok|değil|degil|yoktur))/i.test(String(baslik || "").toLocaleLowerCase("tr"))) out.eksikYazi = true; // denetçi O8: "Eksik Kitap Yok" sayılmaz
  const sq = sorguCilt(sorgu);
  const ad = kelimeler(sq.ad).filter(w => !/^\d+$/.test(w));
  const t = kelimeler(String(baslik || "")), sb = sade(baslik);
  const takimSozu = takimMi(baslik);
  if (takimSozu) { out.takim = true; const m = (" " + t.join(" ") + " ").match(/\s([2-9]|\d{2})\s(kitap|cilt|kitaplik)\s/); if (m) out.takimSon = out.takimSayi = +m[1]; } // 22.70 (denetçi 2): "+1 Kitap Hediye" takım sayısı değil
  if (!ad.length) return out;
  const sonAd = ad[ad.length - 1];
  // 23.6 (H22): ad yinelenerek yazılan dizi: «İnce Memed 1 - İnce Memed 2 - 2 Kitap» (Hepsiburada 724,90 TL, dört ciltlik eserin yalnız ilk ikisi) → takımın kaç cilt olduğu bilinir; «Çankaya(Cilt:1+5) 2 Cilt» ardışık değildir → kendisi eksik.
  if (yeniYazi() && takimSozu) {
    const no = []; t.forEach((w, i) => { if (w === sonAd && (ad.length < 2 || t[i - 1] === ad[ad.length - 2]) && /^\d{1,2}$/.test(t[i + 1] || "") && +t[i + 1] <= 30 && !/^(kitap|kitaplik|cilt|cild|adet)$/.test(t[i + 2] || "")) no.push(+t[i + 1]); });
    const ck = hamSade.match(/cilt(?:ler)?\s*:?\s*(\d{1,2}(?:\s*[+,&]\s*\d{1,2})+)(?![\d.,x])/), l = no.length >= 2 ? no : ck ? ck[1].split(/[^\d]+/).map(Number) : [];
    if (l.length >= 2 && new Set(l).size === l.length) { if (l.every((v, i) => v === i + 1)) { out.takimSon = out.takimDizi = l.length; out.takimYakin = true; return out; } if (l.every((v, i) => !i || v > l[i - 1])) { out.eksikYazi = true; return out; } }
  }
  const yerler = [];
  t.forEach((w, i) => { if (w === sonAd || (sonAd.length >= 6 && birFark(w, sonAd)) || (sonAd.length >= 4 && w.startsWith(sonAd) && w.length <= sonAd.length + 3 && !/\d/.test(w))) yerler.push(i); });
  for (const i of yerler) {
    let j = i + 1;
    if (/^(cilt|cild|kitap|kisim|bolum|cuz)$/.test(t[j] || "") && /^\d{1,2}$/.test(t[j + 1] || "")) j++;
    let dz = ardisikDizi(t, j);
    // 22.70 (denetçi 1/4): "İnce Memed Seti 1-2-3-4", "İnce Memed Tam Takım 1-2": dizi takım sözünün ardında. Dizi bulunursa eksik takım kuralı çalışır.
    if (!dz) { let j2 = j; if (t[j2] === "tam" && /^(takim|takimi|set|seti)$/.test(t[j2 + 1] || "")) j2++; if (/^(takim|takimi|set|seti)$/.test(t[j2] || "")) dz = ardisikDizi(t, j2 + 1); }
    if (dz) { out.takim = true; out.takimSon = out.takimDizi = dz; out.takimYakin = true; out.cilt = 0; out.karisik = false; return out; }
    const w = t[j] || "", sonra = t[j + 1] || "";
    if (/^(takim|takimi|set|seti)$/.test(w) || (w === "tam" && /^(takim|takimi|set|seti)$/.test(sonra)) || (/^\d{1,2}$/.test(w) && /^(kitap|kitaplik|cilt)$/.test(sonra) && /^(takim|takimi|set|seti|kutulu)?$/.test(t[j + 2] || ""))) out.takimYakin = true;
    // "İnce Memed 2 ve 3": birden çok cilt, ardışık 1'den başlamıyor → eksik takım (kaç cilt olduğu ölçü sayılmaz)
    if (/^\d{1,2}$/.test(w) && t[j + 1] === "ve" && /^\d{1,2}$/.test(t[j + 2] || "")) { out.takim = true; out.cilt = 0; return out; }
    let n = 0;
    if (ciltSayisiMi(t, j, sb)) n = +w;
    else if (ROMA[w] && w !== "i" && ad.indexOf(w) < 0) n = ROMA[w];
    else if (ORDINAL_SAYI[w] && /^(cilt|cild|kitap|kisim|bolum|cuz)$/.test(sonra)) n = ORDINAL_SAYI[w];
    if (n && out.takim && /^(kitap|kitaplik|cilt|cild|set|seti|takim|li|lu)$/.test(sonra)) continue; // "İnce Memed 4 Kitap Set": sayı takımın kaç kitap olduğu
    if (n) { if (out.takim) { out.karisik = true; return out; } out.cilt = n; return out; }
  }
  if (out.takim) return out;
  // "2. Cilt", "3. Kitap" başlığın herhangi bir yerinde
  const m = sb.match(/(?:^|[^0-9])(\d{1,2})\s*\.\s*(cilt|cild|kisim|bolum|cuz|kitap)(?![a-z])/);
  if (m && +m[1] >= 1 && +m[1] <= 30) out.cilt = +m[1];
  // 23.4 (Doğruluk 10): "Atatürk'ün Bütün Eserleri 20.Cilt (Nutuk…" aranan kitabın değil, o dizinin 20. cildidir: numara aranan addan ÖNCE ve "… Bütün/Toplu Eserleri"ne bağlı.
  // Yalnız CİLT GRUBU kurulmaz (diziCilt); cilt alanı, derece, çok ciltlilik ölçüsü ve kısaltma denetimi aynen kalır. Numaralı/takım aramasında uygulanmaz.
  if (out.cilt && m && !sq.cilt && !sq.takim && /(?:^|[^a-z])(?:butun|tum|toplu)\s+(?:eserleri|eserler|yapitlari|yapitlar)[\s\-–—:,(]*$/.test(sb.slice(0, m.index + m[0].indexOf(m[1]))) &&
    kelimeler(sb.slice(m.index + m[0].length)).some(w => w === sonAd || (sonAd.length >= 4 && w.startsWith(sonAd) && w.length <= sonAd.length + 3))) out.diziCilt = out.cilt;
  return out;
}
// 22.68: arayüz/sınama "1234" araması: siteleriSina adı sadeleştirip bunu işaretler; sonucuIsle takım ilanlarını asıl sonuç sayar.
let ARANAN_TAKIM = false, ARANAN_TAKIM_SON = 0;

// 22.73 (Ana 82): "6 Kitap Yayınevi" yayıncı adıdır, 6 kitaplık set değil (Mac 10.12 n11: "Sefiller - Victor Hugo - Sıfır 6 Kitap Yayınevi" 240,99 TL takım sayılmıştı).
function yayinciSayisiniAt(baslik) {
  return String(baslik || "").replace(/(^|[^\d])\d{1,2}\s+k[iıİI]tap\s+yay[iıİI]n(ev[iıİI]|c[iıİI]l[iıİI]k|lar[iıİI])(?![a-zçğıöşüÇĞİÖŞÜ])/gi, "$1 "); // denetçi 6: "6 KİTAP YAYINEVİ"
}

// 22.73 (Ana 82, iş 20+26) · KARIŞIK SET: takım ilanı yalnız aranan kitabın ciltlerinden mi oluşuyor? Başlıkta aranan ad, yazar, yayınevi ve baskı/cilt sözleri
// dışında söz kalıyorsa başka eserle paket, hediyeli paket ya da uyarlama olabilir. İlan GİZLENMEZ: "Takım" en ucuz satırında sayılmaz, ayrı gösterilir.
// Gerçek örnekler (Mac 10.12): Nutuk en ucuz takım "Çocuklar İçin Atatürk'ün Hayatı / … Nutuk (2 Kitap Set)"; Sefiller "… Suç ve Ceza - Sefiller Set".
const SET_BASKI_SOZU = new Set(["takim", "takimi", "set", "seti", "cilt", "cild", "cilti", "kitap", "kitaplik", "li", "lu", "adet", "kapak", "karton", "ciltli", "iplik", "dikisli",
  "sert", "bez", "kutu", "kutulu", "sifir", "yeni", "tam", "metin", "genel", "markalar", "nesriyat", "yayin", "yayinevi", "klasik", "klasikler", "klasikleri",
  "hasan", "ali", "yucel", "dunya", "turkiye", "is", "bankasi", "kultur", "yayinlari", "eserler", "edebiyati", "edebiyat", "n11", "isbn", "sayfa", "cep", "boy", "roman", "tak", "ii", "iii", "iv", "vi", "vii", "viii", "ix",
  "otuken", "iletisim", "ithaki", "oglak", "ozel", "baski", "baskisi", "degisebilir", "ciltsiz", "kutusuz", "dr", "kitabi"]); // 22.74: "… Takım) kitabı" (iş 33) // ölçü (13,5x21) ayrıca
function setKarisikMi(baslik, sorgu, ekSozcuk, kart) {
  let b = String(baslik || "");
  // 22.74 (Ana 84, iş 33): başlığın başındaki yayınevi öneki ("Kitapaktuel-İş Bankası Yayınları Sefiller 2 Cilt", "Ötüken Neşriyat Sefiller …") başka eser
  // değildir. Kural 9: mevcut önek sınıflayıcısı (onekSinifla) kullanılır; yalnız GÜÇLÜ önek (yayınevi eki, kartta yinelenen yayınevi adı, yazar adı) düşer.
  // "Kitap/Kitaplığı" ile biten önek bir dizi adı olabilir ("Dokuz Yayınları ATATÜRK KİTAPLIĞI NUTUK - 6 KİTAP SET": Atatürk dizisinin seti) → düşmez.
  { const on = onekSinifla({ baslik: b, kart: kart || "" }, sorgu, null, null), son = kelimeler(on.onek).pop() || "";
    if (on.tur === "guclu" && on.kalan && (on.neden !== "yayınevi eki" || /^(yayinlari|yayinlar|yayinevi|yayincilik|yayinciligi|yayini|nesriyat|kitabevi|basimevi)$/.test(son))) b = on.kalan; }
  // "+ Geometri Hediye", "+ 1984"; denetçi 2: "Ciltli + Kutulu", "D&R Özel Baskı" paket işareti değildir
  const b2 = b.replace(/D\s*&\s*R/gi, " ").replace(/\+\s*(kutulu|kutu|ciltli|ciltsiz|kutusuz)(?![A-Za-zçğıöşüÇĞİÖŞÜ])/gi, " ");
  if (/[+&]\s*([A-Za-zÇĞİÖŞÜçğıöşü]|(19|20)\d\d)/.test(b2) && !/[+&]/.test(String(sorgu || ""))) return true;
  const u = uyumBul(b, sorgu, true, true);
  if (u.uyarlama || cocukDizisiMi(baslik, sorgu)) return true; // 23.4 · K4 · 22.73 denetçi 1 (YÜKSEK): "Sefiller 2 Cilt Takım Çocuk Klasikleri" takım en ucuzu olmasın
  const q = new Set(kelimeler(sorgu)), yz = new Set(kelimeler(AKTIF_YAZAR).concat(ekSozcuk ? Array.from(ekSozcuk) : [], yazarYakinlari(kelimeler(b), q))); // 23.0
  return u.adEksik || u.fazlaHepsi.some(t => t.length > 1 && !SET_BASKI_SOZU.has(t) && !/^\d+$/.test(t) && !/^\d+x\d+$/.test(t) && !yz.has(t)
    && !(t === "soylev" && q.has("nutuk")) && !(t === "gazi" && yz.has("ataturk"))); // "Nutuk - Söylev (4 Cilt Takım)", "Gazi Mustafa Kemal Atatürk"
}

// Takım / set / çok ciltli ürün mü? ("3 Kitap Set", "Takım", "5 Cilt") — tek kitap sayılmaz, ayrı gösterilir.
function takimMi(baslik) {
  baslik = yayinciSayisiniAt(baslik);
  // 22.41 (Ana 52): sıra sayısı ("Öngürü Serisi 5. Kitap", "2. Cilt") kitabın dizideki yeridir, kaç kitap olduğu değil; noktadan sonra
  // "kitap/cilt" geliyorsa takım sayılmaz (iPad 22.40 Dost Kitabevi: "Kefaret - Öngürü Serisi 5. Kitap" takım sayılmıştı). "5 Kitap Set" takım kalır.
  baslik = String(baslik || "").replace(/(^|[^\d])\d{1,3}\s*\.\s*(kitap|cilt|kitaplık|kitaplik)(?![a-zçğıöşü])/gi, "$1 ");
  if (yeniYazi()) baslik = baslik.replace(/İ/g, "i").replace(/(^|[^\d])\d{1,3}\s*\.\s*(kitap|cilt|kitaplık|kitaplik)(?![a-zçğıöşü])/gi, "$1 "); // 23.6 (H22): büyük harfli «2. KİTAP», «3. CİLT» de sıra sayısıdır (İ harfi tanınmıyordu; Trendyol 549,00 TL takım sayılmıştı)
  const s = " " + kelimeler(baslik).join(" ") + " ";
  // 23.6 (H11): «2 ADET KİTAP», «4 Adet İnce Memed Kitabı» birden çok kitaptır (Letgo; iPad 23.5 Sefiller). «Son / stok / stokta 3 adet kitap» satıcının elindeki sayıdır, takım değildir.
  if (yeniYazi()) { const m = s.match(/(?:^|\s)(\S+)?\s?([2-9]|1[0-2])\s(?:adet|tane)\s(?:\S+\s){0,6}?(kitap|kitabi|kitaplari|roman|romani)\s/); if (m && !/^(son|stok|stokta|kalan|elimde|toplam)$/.test(m[1] || "")) return true; }
  // 22.68: ardışık cilt numaraları ("1-2-3-4", "1234") burada DEĞİL, ciltBul'da ve yalnız aranan adın hemen ardında takım sayılır (denetçi: "123 Sayfa", ISBN parçası).
  return /\s(takim|takimi|set|seti)\s/.test(s) || /\s([2-9]|\d{2,})\s(kitap|cilt|kitaplik)\s/.test(s)
    // 22.28: "Üç Roman", "İki Kitap", "Üçlü" gibi yazıyla yazılmış çoklu ürünler de takımdır (SahafPazar: Kuyucaklı Yusuf İçimizdeki Şeytan Kürk Mantolu Madonna Üç Roman)
    || /\s(iki|uc|dort|bes|alti|yedi|sekiz|dokuz|on)\s(roman|kitap|oyku|hikaye|cilt|eser)(i|ler|lik)?\s/.test(s) || /\s(ikili|uclu|dortlu|beşli|besli|altili)\s/.test(s);
}

// Kartta e-kitap / sesli kitap izi var mı? (yalnız rapor için)
function ekitapIzi(metin) {
  return /e-kitap|ekitap|e-book|ebook|dijital kitap|kindle|sesli kitap|audible|pdf|epub/i.test(sade(metin).replace(/e-?kitap yayincilik/gi, " ")); // 22.97: "E-Kitap Yayıncılık" yayınevi adıdır, basılı kitabı elenmez (Kitapseç Nutuk 1.463 TL)
}

// ---------------------------------------------------------------
// Yardımcılar
// ---------------------------------------------------------------
// 22.96 (Ana 98, denetçi): Kitapyurdu ürün adresindeki s_token / s_time her sayfa yüklemesinde değişir; aynı ilan "yeni" sayılıp toplam şişiyor, yanlış TAM
// yazılabiliyordu. Yalnız KARŞILAŞTIRMA anahtarında atılır; kullanıcıya gösterilen bağlantı değişmez. 22.97: bağlantısız kartta (#urun-numara) adres değil numara karşılaştırılır.
function urunAnahtari(u) { return String(u.href).replace(/^.*(#urun-[^#]+)$/, "$1").replace(/([?&])s_(?:token|time)=[^&#]*/g, "$1") + "|" + (u.prices || [])[0]; }
function aramaJS(sorgu, tur, kart, ek) { return "(" + aramaSayfasiniOku.toString() + ")(" + JSON.stringify(sorgu) + "," + JSON.stringify(tur || "") + "," + JSON.stringify(kart || null) + "," + JSON.stringify(ek || null) + ")"; }
// 22.34: site kuralındaki "sayfa hazır mı" ve "sitenin yazdığı sayı" alanları (yoksa null; o sitede okuma eskisi gibi)
function ekKural(k) {
  if (!k) return null;
  const e = {};
  for (const a of ["hazirReact", "yukleniyor", "yukleniyorSec", "sonucSec", "sonucKalip", "kartSay", "kartEnCok", "hazirDegilSec", "sonucIz", "sonucKod"]) if (k[a]) e[a] = k[a]; // 22.74: hazirDegilSec (iş 28) // 22.63: kartEnCok
  if (KARAR.K1 && k.listeSayfaLd) e.listeSayfaLd = true; // 23.4 (K1)
  return Object.keys(e).length ? e : null;
}

function bekle(ms) {
  return T.bekle(ms);
}

// "42,00 TL", "1.234,50 TL", "157.50 TL", "1.234 TL" hepsini doğru okur:
// son ayraçtan (nokta ya da virgül) sonra 1-2 hane varsa o ayraç ondalıktır, 3 hane varsa binliktir.
function sayi(p) {
  const s = String(p).replace(/[^\d.,]/g, "").replace(/[.,]+$/, "");
  const m = s.match(/^(.*)[.,](\d{1,2})$/);
  if (m) return parseFloat(m[1].replace(/[.,]/g, "") + "." + m[2]);
  return parseFloat(s.replace(/[.,]/g, ""));
}

function sade(s) { // 22.5: NFKD (tam genişlikli/kalın matematiksel harfler ve "Ⅱ" düz harfe iner), yumuşak tire ve sıfır genişlikli karakterler atılır
  return String(s || "").replace(/[\u00AD\u200B-\u200F\u2060\uFEFF]/g, "").toLocaleLowerCase("tr").replace(/ı/g, "i")
    .normalize("NFKD").replace(/[̀-ͯ]/g, "").toLocaleLowerCase("tr");
}

// 23.6 2. tur (denetçi 1 B6): ek başlık aslında İKİNCİ KİTABIN adıysa («Tutunamayanlar: Tehlikeli Oyunlar», «Sefiller (Notre Dame'ın Kamburu)») ilan paket ya da başka kitap olabilir; [A] olup en ucuz sayılmaz. Tahmin edilmez: o ad bu aramada
// aranan adı taşımayan AYRI bir ilanın başlığı olarak görülmüş olmalı (başlıkta yazar ve yayınevinden başka söz yoksa).
function ekKitapAyir(sonuclar, sorgu) {
  if (!AKTIF_YAZAR || !yeniYazi()) return; const yz = new Set(yazarAdlari(AKTIF_YAZAR).concat(kelimeler(AKTIF_YAZAR))), q = kelimeler(sorgu), adlar = new Map();
  const sadeAd = b => kelimeler(b).filter(w => !yz.has(w)), biten = l => { const o = [l]; if (YAYINEVI_SON.has(l[l.length - 1])) for (let i = 2; i <= 4 && l.length - i >= 2; i++) o.push(l.slice(0, l.length - i)); return o; }; // «Tehlikeli Oyunlar İletişim Yayınları»: ek + önündeki 1–3 söz yayınevi olabilir
  (sonuclar || []).forEach(r => { if (r && r.k) (r.otekiAdlar || []).concat((r.ilgisizListe || []).concat(r.baskaOlabilir || []).map(x => x.baslik)).forEach(y => { const b = String(y || ""), k = kelimeler(b); if (!b || q.every(w => k.includes(w))) return; biten(sadeAd(b)).forEach(l => { if (l.length >= 2) adlar.set(l.join(" "), b); }); }); });
  if (!adlar.size) return;
  sonuclar.forEach(r => { if (!r || !r.k) return; let d = false; (r.ilgililer || []).forEach(x => {
    if (x.derece !== "A" || x.ekKitap || x.cilt) return; const m = String(x.baslik || ""), p = (m.match(/\([^()]{4,120}\)/g) || []).concat((m.match(/:\s*([^:|\/+()]{4,90})/) || [])[1] || []);
    const ad = p.flatMap(y => String(y).split(/[,;&]| ve | - /).concat(y)).map(y => sadeAd(y).join(" ")).find(y => y && adlar.has(y)); if (!ad) return;
    x.ekKitap = adlar.get(ad); x.derece = "C"; x.puan += 2; d = true; }); if (d) r.ilgililer.sort(ilanSira); });
}
// 23.6 (H17): aranan addaki sayının Türkçe yazılışı aynı addır («1984» ↔ «Bin Dokuz Yüz Seksen Dört», «Fahrenheit 451» ↔ «Dört Yüz Elli Bir»). Yalnız 100 ve üstü sayı (cilt numarası, yaş, sınıf karışmasın) ve yalnız aranan addaki sayı.
// Kitapyurdu «Bin Dokuz Yüz Seksen Dört - 1984» 24,90 TL «başka kitap»a düşüyordu (iPad 26.12.2026; gerçek sayfa: George Orwell, Kapra). Yalnız EŞLEŞTİRMEDE kullanılır; ilanın görünen adı değişmez.
const SAYI_BIR = ["", "bir", "iki", "uc", "dort", "bes", "alti", "yedi", "sekiz", "dokuz"], SAYI_ON = ["", "on", "yirmi", "otuz", "kirk", "elli", "altmis", "yetmis", "seksen", "doksan"];
function sayiYazi(n) { const l = [], bin = Math.floor(n / 1000), yuz = Math.floor(n % 1000 / 100), on = Math.floor(n % 100 / 10), bir = n % 10; if (bin) { if (bin > 1) l.push(SAYI_BIR[bin]); l.push("bin"); } if (yuz) { if (yuz > 1) l.push(SAYI_BIR[yuz]); l.push("yuz"); } if (on) l.push(SAYI_ON[on]); if (bir) l.push(SAYI_BIR[bir]); return l; }
function sayiEsle(baslik, sorgu) {
  baslik = String(baslik || ""); if (!yeniYazi()) return baslik;
  const q = kelimeler(sorgu), dene = (yazi, n) => { // başlıktaki sayı yazısını (ayrı ya da bitişik) bulur; dönüş: [baş, son] ya da null
    const re = /[\p{L}\d]+/gu, t = []; let m; while ((m = re.exec(baslik)) !== null) t.push({ w: sade(m[0]), i: m.index, j: m.index + m[0].length });
    const h = yazi.join(""); for (let i = 0; i < t.length; i++) { let b = ""; for (let j = i; j < t.length && b.length < h.length; j++) { if (!h.startsWith(b + t[j].w)) break; b += t[j].w; if (b === h) return [t[i].i, t[j].j]; } } return null; };
  for (const w of q) if (/^[1-9]\d{2,3}$/.test(w)) { const y = dene(sayiYazi(+w)); if (y) return baslik.slice(0, y[0]) + (kelimeler(baslik).includes(w) ? " " : w) + baslik.slice(y[1]).replace(/^\s*[-–—:(]\s*(?=\d)/, " "); }
  // ters yön: ad yazıyla arandı, ilan rakamla yazıyor
  const qs = " " + q.join(" ") + " "; if (/ (bin|yuz) /.test(qs)) for (const m of kelimeler(baslik)) if (/^[1-9]\d{2,3}$/.test(m)) { const y = sayiYazi(+m); if (qs.includes(" " + y.join(" ") + " ")) return dene(y) ? baslik.replace(m, " ") : baslik.replace(m, y.join(" ")); }
  return baslik;
}
function kelimeler(metin) {
  return sade(metin).split(/[^a-z0-9]+/).filter(Boolean);
}

// 22.27: YAZIM TOLERANSI + AYIRT EDİCİ SÖZCÜK.
// Neden: iPad 19 Kasım 2026 Ölçüm 3'te (1) Sahafta'da "Şeyh Bedreddin Destanı" için "Dağıstanlı Şeyh Şamil Destanı" üç kez "ilgili" sayıldı
// (3 sözcükten 2'si tuttu: şeyh, destanı; ayırt edici "bedreddin" tutmuyordu); (2) SahafPazar'da "Şeyh Bedrettin" yazımı hiç eşleşmedi.
// Sözcük eşitliği: aynı ya da yazım varyantı (çift d/t ve çift harf farkı: Bedreddin = Bedrettin). Tek harf farkı kabul edilmez (Gündeste ≠ Güldeste).
function yazimAnahtari(w) { return w.replace(/dd|tt/g, "d").replace(/(.)\1/g, "$1"); }
function sozEsit(a, b) {
  if (a === b) return true;
  const x = yazimAnahtari(a), y = yazimAnahtari(b);
  return x === y; // tek harf farkı (Gündeste/Güldeste gibi başka sözcükleri eşleştirir) bilerek KABUL EDİLMEZ: gerçek kartlarla sınandı
}
function sozVar(kartKelimeleri, w) { return kartKelimeleri.some(c => sozEsit(w, c)); }
// Aranan sözcüklerden başlıkta (yazım toleransıyla) bulunmayanlar
function eksikSozcukler(baslik, sorgu) {
  const k = kelimeler(baslik);
  return kelimeler(sorgu).filter(w => w.length >= 3 && !sozVar(k, w));
}
// 23.0 (Ana 102) · KESME İŞARETİNDEN SONRAKİ EK SÖZCÜK DEĞİLDİR. Neden [KANITLI iPad 22.99, 24.12.2026]: "Carina'nın Günlüğü" → carina · nin · gunlugu; "Tanrı'nın Günlüğü" 3'te 2 tutup ilgili sayıldı,
// D&R'de 41,94 TL ile en ucuz çıktı (50 ilan), Akakçe'de 44 ilgisiz ilan. "Sofie'nin Dünyası" gibi adlarda da aynı. Eski ölçü sürer; aranan adda ekli sözcük varsa ölçü bir kez de EKSİZ sözcüklerle aranır.
// Yalnız durum ekleri: "Kur'an", "Vüs'at", "O'Henry" ek değildir. Kök yazımı en çok 2 harf farklıysa (Sofie / Sophie: ilk ve son harf aynı, ≥5 harf) ya da kartta girilen yazar varsa eski ölçü yeter.
const KESME_EKI = /^(in|un|nin|nun|yi|yu|ni|nu|ya|ye|na|ne|da|de|ta|te|dan|den|tan|ten|nda|nde|ndan|nden|la|le|yla|yle|lar|ler|larin|lerin)$/;
function kesmeliSozler(s) { // "Carina'nın Günlüğü" → [["carina", "nin"]]
  const l = [], re = /([a-z0-9]{2,})'([a-z]{2,5})(?![a-z0-9])/g; let m; const t = sade(String(s || "").replace(/[’‘`´ʼ]/g, "'"));
  while ((m = re.exec(t)) !== null) if (KESME_EKI.test(m[2])) l.push([m[1], m[2]]);
  return l;
}
function ilgili(baslik, sorgu) {
  baslik = sayiEsle(baslik, sorgu); // 23.6 (H17)
  const ekli = kesmeliSozler(sorgu), kk = kelimeler(baslik);
  // Aynı kitabın iki yazımı ("Carinanın Günlüğü" ↔ "Carina'nın Günlüğü") tutar
  if (ekli.length) ekli.forEach(([a, e]) => { if (kk.includes(a + e)) kk.push(a, e); });
  kesmeliSozler(baslik).forEach(([a, e]) => kk.push(a + e));
  const aranan = kelimeler(sorgu).filter(w => w.length >= 2);
  if (!ilgiliOlcu(aranan, w => sozVar(kk, w))) return false;
  if (!ekli.length || (AKTIF_YAZAR && yazarKartta(baslik))) return true;
  const eksiz = aranan.slice(); ekli.forEach(([a, e]) => { const i = eksiz.findIndex((w, j) => w === e && eksiz[j - 1] === a); if (i > 0) eksiz.splice(i, 1); });
  const yakin = w => w.length >= 5 && kk.some(t => t.length >= 4 && (birFark(t, w) || (t[0] === w[0] && t[t.length - 1] === w[w.length - 1] && birFark2(t, w))));
  return ilgiliOlcu(eksiz, w => sozVar(kk, w) || yakin(w));
}
function ilgiliOlcu(aranan, tutuyor) {
  if (!aranan.length) return true;
  const tutan = aranan.filter(tutuyor).length;
  const onemli = aranan.filter(w => w.length >= 3);
  const onemliTutan = onemli.filter(tutuyor).length;
  if (!(tutan >= Math.ceil(aranan.length * 0.6) && (!onemli.length || onemliTutan >= 1))) return false;
  // Üç ya da daha çok sözcüklü aramada en uzun (en ayırt edici) sözcüklerden en az biri tutmalı.
  if (aranan.length >= 3) {
    const enUzun = Math.max.apply(null, aranan.map(w => w.length));
    if (enUzun >= 5 && !aranan.filter(w => w.length === enUzun).some(tutuyor)) return false;
  }
  return true;
}

function latin5(metin) {
  const tablo = { "ç": "%E7", "Ç": "%C7", "ğ": "%F0", "Ğ": "%D0", "ı": "%FD", "İ": "%DD", "ö": "%F6", "Ö": "%D6", "ş": "%FE", "Ş": "%DE", "ü": "%FC", "Ü": "%DC" };
  let sonuc = "";
  for (const h of String(metin).normalize("NFC")) {
    if (h === " ") sonuc += "+";
    else if (tablo[h]) sonuc += tablo[h];
    else if (/[\u00C0-\u00FF]/.test(h) && !/[ÐÝÞðýþ]/.test(h)) sonuc += "%" + h.charCodeAt(0).toString(16).toUpperCase(); // 23.6 (H43): «Nâzım», «Kâğıt», «Mâi», «Exupéry» Kitapseç'e UTF-8 gidiyor, site «nÃ¢zim» arıyordu (iPad 26.12.2026); Türkçe kodlamada (windows-1254) bu harflerin yeri aynıdır
    else sonuc += encodeURIComponent(h);
  }
  return sonuc;
}

function harfsiz(metin) {
  return encodeURIComponent(sade(metin)).replace(/%20/g, "+");
}

function adresYap(kalip, sorgu) {
  return kalip.replace("{q5}", latin5(sorgu)).replace("{qa}", harfsiz(sorgu)).replace("{q}", encodeURIComponent(sorgu));
}

function kacis(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function duzelt(s) {
  s = String(s || "").replace(/\s+/g, " ").trim();
  if (!/[a-zçğıöşü]/i.test(s) || s !== s.toLocaleUpperCase("tr")) return s;
  return s.toLocaleLowerCase("tr").replace(/(^|[\s\-\/\(\[\"“'.])([a-zçğıöşüâîû])/g, (m, a, b) => a + b.toLocaleUpperCase("tr"));
}

function tl(x) {
  return x.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " TL";
}

// Sayfadan okunan ürünleri işler: ilgili olanları, takımları, elenenleri ayırır. (Saf işlev: tarayıcı gerekmez, sınanabilir.)
// 22.53: adresin yolu bir arama sayfasıyla bitiyorsa (/arama, /ara, /search, /sr, /s; soru işaretinden önce) bu bir ürün adresi değildir.
function aramaSayfasiMi(h) {
  const yol = String(h || "").replace(/^https?:\/\/[^\/]+/, "").split("#")[0].split("?")[0];
  return /(^|\/)(arama|ara|search|sr|s)\/?$/i.test(yol);
}
// 22.64 (Ana 71, B1): sıralı ilan listesinden aynı ilanın tekrarlarını yerinde çıkarır (bağlantı # öncesi + fiyat + satıcı + kondisyon aynı;
// bağlantısız kart ve sahaf eser satırı hariç).
// Tekrarlardan biri kartta "stokta yok", öteki değilse "stokta yok" olmayan kalır (yanlış gizleme olmasın).
function tekrarAyikla(l) {
  const gor = new Map(), fiyatlar = new Map(), sil = new Set(), ornek = [];
  for (const x of l) {
    if (!x || x.linksiz || !x.href || x.eserSatiri) continue; // denetçi (Ana 71): Sahafta eser satırı bağlantısı eser sayfası olabilir (farklı sahaflar)
    const yol = String(x.href).split("#")[0];
    if (!fiyatlar.has(yol)) fiyatlar.set(yol, new Set());
    fiyatlar.get(yol).add(x.fiyat);
    const a = yol + "|" + x.fiyat + "|" + (x.satici || "") + "|" + (x.kondisyon || ""); // satıcı ya da kondisyon farklıysa ayrı ilandır (denetçi)
    const ilk = gor.get(a);
    if (!ilk) { gor.set(a, x); continue; }
    if (ilk.stokYok && !x.stokYok) { sil.add(ilk); gor.set(a, x); } else sil.add(x);
    if (ornek.length < 3) ornek.push(tl(x.fiyat) + " " + yol.replace(/^https?:\/\/[^\/]+/, "").slice(0, 90));
  }
  // 22.71 (Ana 81, iş 8): REKLAM KOPYASI. Amazon (iPad 22.69/22.70 «İnce Memed 1» 311,52 TL): aynı ürün hem /dp/<ASIN>/… hem reklam yönlendirmesi /clk/?… (ya da /sspa/…) olarak
  // listeleniyor, reklam kartının başlığı bazen ikiye katlı ("İnce Memed 1İnce Memed 1"). Yalnız reklam yönlendirmeli kart, AYNI (katlanmış) başlık VE AYNI fiyatla
  // reklamsız bir kartın kopyasıysa atılır; fiyatı ya da başlığı farklı kart (ayrı teklif / ayrı baskı) ve reklamsız ikizi olmayan reklam kartı KALIR (Kural 30).
  // 22.74 (iş 19, 22.71 denetçisi): "//www.amazon.com.tr/clk/…" (protokolsüz) ve "/gp/slredirect/…" da reklam yönlendirmesidir
  const reklamMi = h => /^(?:(?:https?:)?\/\/[^\/]+)?\/(?:clk|sspa|gp\/slredirect)\//i.test(String(h || ""));
  // 22.74 (iş 19): "Bora Bora" gibi gerçek yinelemeli ad katlanmaz: boşluksuz yapışık yineleme ("İnce Memed 1İnce Memed 1") ya da en az 8 harflik birim katlanır
  const katla = b => { const t = sade(b).replace(/\s+/g, " ").trim(); const m = /^(.{3,}?)(\s*)\1$/.exec(t); return m && (!m[2] || m[1].length >= 8) ? m[1] : t; };
  const anah = x => katla(x.baslik) + "|" + x.fiyat + "|" + (x.satici || "") + "|" + (x.kondisyon || "");
  const gercek = new Map();
  for (const x of l) if (x && !x.linksiz && x.href && !x.eserSatiri && !reklamMi(x.href) && !sil.has(x)) { const e = gercek.get(anah(x)); if (!e || (e.stokYok && !x.stokYok)) gercek.set(anah(x), x); }
  let reklamSilinen = 0;
  for (const x of l) {
    if (!x || sil.has(x) || x.linksiz || !x.href || x.eserSatiri || !reklamMi(x.href)) continue;
    const ikiz = gercek.get(anah(x));
    if (ikiz && !(ikiz.stokYok && !x.stokYok) && !(x.yazarKartta && !ikiz.yazarKartta)) { sil.add(x); reklamSilinen++; if (ornek.length < 3) ornek.push("reklam kopyası " + tl(x.fiyat) + " " + String(x.baslik || "").slice(0, 40)); }
  }
  for (let i = l.length - 1; i >= 0; i--) if (sil.has(l[i])) l.splice(i, 1);
  let farkliFiyat = 0; fiyatlar.forEach(f => { if (f.size > 1) farkliFiyat++; });
  return { silinen: sil.size, ornek, farkliFiyat, reklamSilinen };
}
// 22.66 (Ana 73): kanıtsız elenen kartın TEŞHİSİ (iPad 22.65 n11: Hayvan kartının bağlantısı önceki aramanın Kürk ürününe gidiyordu; rapordaki 60 harf yetmedi).
// Yalnız rapora yazılır; ilan listesi değişmez. Reklam yönlendirmeleri (/sspa/) sona alınır, ilginç kartın yerini doldurmasın.
function kanitsizTani(kanitsiz, eslesen, alt) {
  const reklam = u => /\/sspa\//.test(String(u.href || "")) ? 1 : 0;
  const ad = u => duzelt(String(u.title || "")).replace(/\s+/g, " ").trim().toLocaleLowerCase("tr");
  const fiyatlar = u => (u.prices || []).map(sayi).filter(x => x >= alt);
  return kanitsiz.slice().sort((a, b) => reklam(a) - reklam(b)).slice(0, 2).map(u => {
    const ayni = eslesen.filter(x => ad(x) === ad(u)).map(fiyatlar).filter(f => f.length).map(f => Math.min(...f));
    return { baslik: duzelt(String(u.title || "")).slice(0, 120), fiyat: (u.prices || []).slice(0, 4).join(" ; "), yol: String(u.href || "").replace(/^https?:\/\/[^\/]+/, "").slice(0, 220),
      kart: String(u.extra || "").replace(/<[^>]*>?/g, " ").replace(/\s+/g, " ").trim().slice(0, 240), ayniSayi: ayni.length, ayniEnUcuz: ayni.length ? Math.min(...ayni) : 0 };
  });
}
function kanitsizTaniSatir(r) {
  return ((r && r.kanitsizTani) || []).map(t => "   kanıtsız elenen (teşhis): «" + t.baslik + "» · okunan fiyatlar: " + (t.fiyat || "-") + " · aynı başlıkta kanıtlı kart (sonradan elenmiş olabilir): " +
    (t.ayniSayi ? t.ayniSayi + " (en ucuz " + tl(t.ayniEnUcuz) + ")" : "yok") + " · bağlantı: " + (t.yol || "-") + " · kart yazısı: " + (t.kart || "-")).join("\n");
}
// 22.69 (denetçi Y1): açık kısmi cilt sözü (sade başlıkta; Türkçe harf yok, sınırlar boşlukla — Kural 23)
const ACIK_KISMI = /[^a-z0-9]\d{1,2}\s*\.\s*(cilt|cild|kitap|kisim|bolum|cuz)[^a-z0-9]|[^a-z0-9](cilt|cild)\s*:?\s*\d{1,2}[^0-9]|[^a-z0-9](kisim|bolum|cuz)[^a-z0-9]/;
// 22.74 (Ana 84, iş 31) · RAPOR KESMESİ: başlık sözcük ortasında kesilmez ("Tam Meti"), kesildiyse "…" eklenir (iPad 22.73 Trendyol "… Tam Metin - 6").
// kesEslesen: elenen ilanın eşleşen sözcüğü kesimin dışında kalıyorsa (iPad 22.73 YKY "… Ciltli Kutulu Araştırma " — 'inceleme' görünmüyordu)
// başlığın başı ve eşleşen sözcüğün çevresi birlikte yazılır. Yalnız rapor metni; sıralama ve karşılaştırma bu işlevi kullanmaz.
function kes(t, n) {
  t = String(t == null ? "" : t);
  if (t.length <= n) return t;
  let i = t.lastIndexOf(" ", n);
  if (i < n * 0.6) i = n; // tek uzun sözcük: harf sınırında kesilir
  return t.slice(0, i).replace(/[\s\-–—,;:/(|]+$/, "") + "…";
}
function kesEslesen(t, n, eslesen) {
  t = String(t == null ? "" : t);
  const k = kes(t, n), ilk = String(eslesen || "").split(" ")[0];
  if (!ilk || kelimeler(k.replace(/…$/, "")).indexOf(ilk) >= 0) return k;
  const sozler = t.split(/(\s+)/);
  let poz = -1, top = 0;
  for (const w of sozler) { if (/\S/.test(w) && kelimeler(w).indexOf(ilk) >= 0) { poz = top; break; } top += w.length; }
  if (poz < 0) return k;
  const bas = Math.max(0, t.lastIndexOf(" ", Math.max(0, poz - 25)) + 1), son = t.indexOf(" ", poz + ilk.length + 20);
  return kes(t, Math.floor(n * 0.55)) + " … " + t.slice(bas, son < 0 ? t.length : son).trim() + (son < 0 ? "" : "…");
}
// 23.4 · K4 (Ana 110): başlığın başındaki «Dünya Çocuk Klasikleri Dizisi:» yayınevi öneki sayılıp atılınca çocuk dizisi izi de gidiyordu (n11 116,30 TL Sefiller işaretsiz en ucuz, iPad 22.99).
// Yalnız «Çocuk Klasik(leri)» dizi adı; "Can Çocuk Yayınları", "Nar Çocuk" gibi yayınevi adları iz değildir. Aranan adda «çocuk…» varsa uygulanmaz. Sayfa sayısı uyumluysa iz öteki yumuşak izler gibi kalkar.
function cocukDizisiMi(baslik, sorgu) {
  if (!KARAR.K4) return false;
  const q = " " + kelimeler(sorgu).join(" ") + " ";
  return / cocuk (klasik|klasikler|klasikleri) /.test(" " + kelimeler(baslik).join(" ") + " ") && !/ cocuk/.test(q) && !UYARLAMA_KALIBI.test(q);
}
function sonucuIsle(son, k, sorgu) {
  // 22.68 (denetçi D5): "İnce Memed takım" (sözle) aramasında sayfada takım ilanı varsa takım araması sayılır ve eşleştirme adla yapılır; hiç takım ilanı
  // yoksa normal arama gibi işlenir ("Futbol Takımı" bir kitap adıdır). Sayıyla yazılan takım ("1234") siteleriSina'da ARANAN_TAKIM olarak gelir.
  let takimAra = ARANAN_TAKIM, takimSon = ARANAN_TAKIM_SON;
  { const sc0 = sorguCilt(sorgu);
    if (!takimAra && sc0.takim && !sc0.sayisal) { const its = (son && son.items) || []; if (its.some(u => ciltBul(String(u.title || ""), sc0.ad).takim)) { takimAra = true; takimSon = sc0.takimSon; sorgu = sc0.ad; } }
    else if (!takimAra && sc0.takim && sc0.sayisal) { takimAra = true; takimSon = sc0.takimSon; sorgu = sc0.ad; } }
  // Sürüm 20: sayfa "bu arama için sonuç yok, benzer arama listeleniyor" diyorsa listelenen ürünlerin hiçbiri bu aramanın sonucu değildir.
  const benzer = !!(son && son.benzerSonuc);
  const items = benzer ? [] : ((son && son.items) || []);
  const benzerElenen = benzer ? ((son && son.items) || []).length : 0;
  const eslesenHepsi = items.filter(u => ilgili(u.title + " " + (u.extra || ""), sorgu));
  const kanitsiz = eslesenHepsi.filter(u => u.kanit === false);
  // Sürüm 18: fiyatı güvenilmez (kartın bütün fiyatları taksit/kargo sayıldı) ürünler gösterilmez, ayrıca sayılır
  const supheli = eslesenHepsi.filter(u => u.kanit !== false && u.supheli);
  const eslesen = eslesenHepsi.filter(u => u.kanit !== false && !u.supheli);
  const kitapDisiSayisi = eslesen.filter(u => kitapDisi(u.title, sorgu)).length;
  const ekitapElenen = eslesen.filter(u => u.ekitap && !kitapDisi(u.title, sorgu)).length;
  const alt = k.tur === "sahaf" ? 0.5 : 5; // sahafta çok ucuz ilan olabilir
  // Sürüm 22.4: ilgisiz kalemler (dergi/bülten sayısı, inceleme, sadece kapak) ayrılır; sayısı ve nedeni rapora yazılır (gizli eleme yok).
  const ilgisizler = [];
  const adaylar = eslesen.filter(u => !kitapDisi(u.title, sorgu) && !u.ekitap).filter(u => {
    // 22.53: bağlantısı sitenin ARAMA sayfasına giden kart ilan değildir (iPad 22.52 n11: 87,27 TL "kürk mantolu madonna" kartı
    // "/arama?q=kürk mantolu madonna" adresine gidiyordu; tanı o sayfada h1 olarak aramanın kendisini ve 4 ayrı yayınevini gördü). Gizli eleme yok: sayılır.
    // Denetçi bulgusu (22.53 öncesi): BAĞLANTISIZ kartın adresi okuyucuda aramanın kendi adresidir (location.href); o kart elenmez (Akakçe bağlantısız set kartı gibi gerçek ilanlar).
    if (!u.linksiz && aramaSayfasiMi(u.href)) { ilgisizler.push({ u, n: "arama sayfası bağlantısı (ürün değil)", e: String(u.href || "").replace(/^https?:\/\/[^\/]+/, "").slice(0, 50) }); return false; }
    const g = ilgisizAyrinti(u.title, sorgu);
    if (g.neden) { ilgisizler.push({ u, n: g.neden, e: g.eslesen }); return false; }
    return true;
  });
  const ilgisizOzet = {};
  ilgisizler.forEach(x => { ilgisizOzet[x.n] = (ilgisizOzet[x.n] || 0) + 1; });
  // 22.42 (Ana 54): sitenin bütün kartlarında yayınevi ekiyle geçen adlar ("koridor yayincilik" → koridor); "Yayınevi / Ad" önekinin kanıtı (onekSinifla)
  const siteEkli = new Set();
  adaylar.forEach(u => { const tw = kelimeler(String(u.title || "") + " " + String(u.extra || "")); tw.forEach((t, i) => { if (i + 1 < tw.length && onekEkMi(tw[i + 1]) && !onekEkMi(t)) siteEkli.add(t); }); });
  const hazir = adaylar
    .map(u => {
      const rak = (u.prices || []).map(sayi).filter(x => x >= alt);
      return { baslik: duzelt(String(u.title || "").replace(/^((bugün|yarın) kargoda|kargo bedava|ücretsiz kargo|hızlı teslimat|başarılı satıcı|yetkili satıcı|süper|avantajlı ürün)\s*/gi, "")), fiyat: rak.length ? Math.min(...rak) : 0, href: u.href, stokYok: !!u.stokYok,
        kart: String(u.extra || "").replace(/<[^>]*>?/g, " ").replace(/\s+/g, " ").trim(), ekitap: ekitapIzi(u.extra || ""), yazarKartta: yazarKartta(u.title + " " + (u.extra || "") + " " + (u.yazarAlani || "")) || (!!AKTIF_YAZAR && !!k.yazarKartMetni && adayYazarTam(yazarMetniBul(String(u.title || "").replace(/\s+/g, " ").trim(), String(u.extra || "")))),
        tum: (u.prices || []).slice(0, 6).join(" ; "), ctx: String(u.ctx || ""), linksiz: !!u.linksiz, eserSatiri: !!u.eserSatiri, teklif: String(u.teklif || ""), uyelik: String(u.uyelik || ""), yayinevi: String(u.listeMarka || ""), ...(u.listeDil ? { listeDil: String(u.listeDil) } : {}), ...(KARAR.K1 && u.listeSayfa ? { listeSayfa: u.listeSayfa, listeIsbn: u.listeIsbn || "" } : {}), adresYazim: !!u.adresYazim, sayfaStok: u.sayfaStok || null, // 22.64: eserSatiri tekrarAyikla için · 22.68: sayfaStok
        // 22.37 (Ana 47): kartın AYRI yazar alanı (kurallar kart.yazar) girilen yazarı taşıyorsa bu da yazar kanıtıdır (Halk: kart yazısının ilk 200 harfi <noscript> koduyla doluyordu).
        // 22.35 (K11): ürün ADRESİNDEKİ yazar adı da yazar kanıtıdır (Pazarama "Kefaret" 312,17 TL: başlıkta yazar yok, adres "/kefaret-ian-mcewan-yapi-kredi-yayinlari-p-9789750843587")
        adresYazar: !!AKTIF_YAZAR && yazarKartta(adresSozleri(u.href)),
        // Sürüm 21 · ilan alanları (arayüz bunlara göre sıralayıp süzecek). Okunamayan alan boş kalır.
        // tur: yeni | sahaf | ikinciel | karsilastirma · stok: "var" | "yok" | "bilinmiyor" | "" (denetlenmedi)
        tur: k.tur || "", yazarAlani: String(u.yazarAlani || ""), marka: String(u.marka || ""), kondisyon: String(u.kondisyon || ""), satici: String(u.satici || ""), sehir: String(u.sehir || ""), kargo: String(u.kargo || ""),
        stok: u.stokYok ? "yok" : (u.stokVar ? "var" : ""), stokNeden: u.stokYok ? "arama kartında" : (u.stokVar ? String(u.stokVar) : "") };
    })
    .filter(x => x.fiyat > 0)
    // 22.74 (Ana 84, iş 35): Kitapyurdu fiyatlı kartta "Sepete Ekle" yerine yalnız "Ürünü İncele" varsa ürün satış dışıdır (kurallar.json kartSatisDisi).
    // Kanıt [KANITLI Mac 11.12 «Nutuk»]: böyle 6 ucuz ilanın (8,44 · 8,68 · 17,50 · 17,60 · 24,38 · 40,50 TL) ürün sayfası "SATIŞ YOK"; Ana 81: fiyatsız 100 kart aynı.
    // Stok sırası artık bu sayfaları açmakla zaman harcamaz (STOK_DENEME 3 hakkı satış dışı ilanlarda bitiyordu); ilan "satış dışı sayımı"nda sayılır.
    .map(x => { if (k.kartSatisDisi && !x.stokYok && new RegExp(k.kartSatisDisi).test(String(x.kart || "").toLocaleLowerCase("tr")) && !/sepete ekle|sepete at/.test(String(x.kart || "").toLocaleLowerCase("tr"))) { x.stokYok = true; x.stok = "yok"; x.stokNeden = "arama kartında satış dışı (" + k.kartSatisDisi + "; 22.74)"; } return x; })
    // 22.68 (motor işi 2): adres doğrulamasında aynı sayfadan okunan stok ilana taşınır (stok sırası bu sayfayı yeniden açmaz)
    .map(x => { const ss = x.sayfaStok; if (ss) { x.sayfaStokVardi = true; x.stok = ss.durum; x.stokNeden = "ürün sayfasında (adres doğrulamasıyla aynı açılış): " + String(ss.neden || "").slice(0, 80); x.sayfaFiyat = ss.fiyatDurum || ""; x.sayfaFiyatlari = ss.sayfaFiyatlari || ""; urunBilgisiAl(x, ss); /* 22.74 (iş 29) */ if (ss.durum === "yok") x.stokYok = true; } delete x.sayfaStok; return x; })
    .map(x => { if (x.adresYazar && !x.yazarKartta) { x.yazarKartta = true; x.yazarKanit = "ürün adresi"; } return x; })
    // 22.68 (Ana 79): bağlaçlı yazar ("Tutunamayanlar ve Oğuz Atay"): başlık, kart yazısı ve adresteki yazar adı kanıt değildir; yalnız ayrı yazar alanı kanıt olabilir.
    .map(x => { if (baglacliYazar(x.baslik, sorgu)) { x.baglacYazar = true; if (x.yazarKartta) { x.yazarKartta = !!x.yazarAlani && yazarKartta(x.yazarAlani); if (!x.yazarKartta) x.yazarKanit = "başlıktaki yazar adı bağlaçlı (kanıt sayılmadı)"; } } return x; })
    // 22.36 (Ana 47): başlığın başındaki yayınevi/marka öneki (yapıdan ve konumdan tanınır, ad listesinden değil) uyum hesabından düşülür.
    .map(x => { x.onek = onekSinifla(x, sorgu, k, siteEkli); return Object.assign(x, uyumBul(x.onek.tur === "guclu" ? x.onek.kalan : x.baslik, sorgu, x.yazarKartta, takimAra, k.tur === "sahaf")); }) // 22.70: sözle takım araması da (denetçi 3)
    // 23.6 (H6; KARAR K3 Fatih 26.12.2026 «Kısa kitapta inmesin»): iz YALNIZ dizi adından geliyorsa («Küçük Prens - Dünya Çocuk Klasikleri»; adın sonunda da olabilir) dizi izi sayılır; kitap uzun değilse kisaltmaUygula kaldırır. Yaş, hikâye, kısaltma sözü varsa sayılmaz.
    .map(x => { if (KARAR.K4 && x.uyarlama && x.uyarlamaTur === "yumusak" && cocukDizisiMi(x.baslik, sorgu) && !/\d\s*(?:\+|ya[sş])|hik[aâ]ye|[öo]yk[üu]/i.test(x.baslik)) { const y = uyumBul(String(x.onek.tur === "guclu" ? x.onek.kalan : x.baslik).replace(/(?:d[üu]nya\s+)?[çc]ocuk\s+klasik(?:ler)?(?:i)?(?:\s+(?:dizisi|serisi))?/gi, " "), sorgu, x.yazarKartta, takimAra, k.tur === "sahaf"); if (!y.uyarlama) x.diziIzi = true; } return x; })
    .map(x => { if (!x.uyarlama && cocukDizisiMi(x.baslik, sorgu)) { x.diziIzi = true; x.uyarlama = true; x.uyarlamaTur = "yumusak"; x.puan += UYARLAMA_PUAN; } return x; }) // 23.4 · K4
    .map(x => { const d = LISTE_DILI[sade(x.listeDil)]; if (d && !x.baskaDil && !DIL_KALIBI.test(" " + kelimeler(sorgu).join(" ") + " ")) dilIsaretle(x, d, "sitenin sayfa kodunda"); return x; }) // 23.6 (H30)
    .map(x => { const cb = ciltBul(x.baslik, sorgu); x.cilt = cb.cilt; x.ciltTakim = cb.takim; x.takimSon = cb.takimSon; x.takimDizi = cb.takimDizi; x.takimYakin = cb.takimYakin; x.takimSayi = cb.takimSayi; x.takimEksikYazi = cb.eksikYazi; x.takimKarisik = cb.karisik; if (cb.diziCilt) x.diziCilt = cb.diziCilt; return x; }) // 22.68: cilt numarası / takım (arayüz cilde göre gruplar)
    // 22.7: kartın AYRI yazar alanı okunduysa ve girilen yazarla uyuşmuyorsa ilan elenmez; 3 puan düşer, raporda [başka yazar: …] yazar
    // (BKM'de "Şeyh Bedreddin Destanı" Nâzım Hikmet yerine Zeki Büyüktanır'ın kitabıydı). Yazar girilmediyse çalışmaz.
    // 22.10: Hepsiburada kartında indirim/kampanya tutarı fiyat sanılıyor (Kefaret 26,30 TL, ama aynı kartta 435 TL; Buzul Çağının Virüsü 12,90 TL). Aynı kartta okunan en küçük sayı en büyüğünün %15'inden azsa
    // ilan elenmez; [kart içi fiyat şüpheli] işareti ve 5 puan alır. Yalnız hepsiburada'da (kargo eşiği gibi büyük sayılar öteki sitelerde gözlenmedi).
    .map(x => { if (k.id === "hepsiburada") { const sy = String(x.tum || "").split(";").map(sayi).filter(v => v > 0); if (sy.length >= 2 && Math.min(...sy) < Math.max(...sy) * 0.15) { x.kartIciSuphe = Math.max(...sy); x.puan += 5; } } return x; })
    .sort(ilanSira);
  // 22.64 (Ana 71, B1) · AYNI İLANIN TEKRARI: bağlantısı (# sonrası hariç) VE fiyatı aynı iki ilan aynı ilandır; ikincisi listeden çıkar, sayısı ve
  // örneği rapora yazılır (gizli eleme yok). iPad 22.63 n11 Hayvan Çiftliği: 104,00 TL /urun/hayvan-ciftligi-george-orwell-can-yayinlari-16976854
  // en ucuz 5'te iki kez. Sayfa birleştirme anahtarı href + ilk fiyat (prices[0]); aynı ürünün iki kartında ilk fiyat farklıysa (eski fiyat
  // bir kartta var, ötekinde yok) anahtar tutmuyordu [TAHMİN; Mac'te 3 koşuda tekrar oluşmadı, kesin neden BİLİNMİYOR].
  // Bağlantısız kart (adresi aramanın kendi adresi) ve fiyatı FARKLI aynı bağlantı birleştirilmez (ayrı teklif olabilir; yalnız sayılır).
  const tekrar = tekrarAyikla(hazir);
  // 22.27: başlıkta aranan sözcük EKSİK ve motorun yüksek güvenli [başka yazar] işareti var → başka kitaptır (örn. "Şeyh Bedrettin" · Durali Yılmaz).
  // Gizli eleme değil: ilgisiz sayılır, sayısı ve nedeni rapora yazılır. Yalnız ikisi birlikte olunca; tek başına işaret yine yalnız puan düşürür.
  // 22.35 (Ana 45) · BAŞKA YAZAR / BAŞKA AD — YÖN KARARI 2, seçenek A (Fatih, 21.11 09:05). Yalnız yazar girilmişse.
  // GÜÇLÜ kanıt (kartın AYRI yazar alanı açıkça başka biri VE başlık da farklı) → ilan ELENİR, nedeni ilgisiz listesinde yazılır.
  // TEK kanıt (yalnız yazar ya da yalnız başlık) → ilan elenmez; "Başka kitap olabilir" bölümüne taşınır, asla "en ucuz" sayılmaz.
  // Girilen yazarın kanıtı varsa (kartta ya da ürün adresinde) ilan hiçbir zaman taşınmaz.
  // 22.27'deki "başlık eksik + başka yazar → ilgisiz" kuralı bunun içine alındı: yazar kanıtı ayrı alandan değilse artık elenmez, taşınır.
  const elenen = [], baskaOlabilir = [];
  if (AKTIF_YAZAR) for (const x of hazir) {
    if (takimMi(x.baslik) || (x.yazarKartta && !x.baglacYazar)) continue; // 22.68: bağlaçlı yazar her durumda "başka kitap olabilir"
    const kn = baskaKitapKaniti(x, k, sorgu);
    if (!kn.yazar && !kn.baslik) continue;
    if (kn.yazar) x.baskaYazar = kn.yazar.slice(0, 40);
    if (kn.yazarAyriAlan && kn.baslik) elenen.push(Object.assign(x, { baskaNeden: "başka yazar (ayrı alan: " + kn.yazar.slice(0, 40) + ") ve başka başlık (" + kn.baslik + ")" }));
    else baskaOlabilir.push(Object.assign(x, { baskaNeden: kn.yazar ? "başka yazar: " + kn.yazar.slice(0, 40) + (kn.yazarAyriAlan ? " (ayrı alan)" : " (kart yazısından)") : "başlık farklı: " + kn.baslik }));
  }
  // 22.68 (motor işi 6, KARAR 02:06): numaralı aramada ("İnce Memed 2") yalnız o cilt; takım aramasında ("İnce Memed 1234", "… takım") yalnız takım ilanları.
  // Öteki ciltler ve numarası yazmayan ilanlar gizlenmez: "başka kitap olabilir" bölümüne taşınır, en ucuz sayılmaz.
  { const sc = sorguCilt(sorgu);
    // Takım araması: aranan takımın bütün ciltlerini kapsamayan ("1-2" / "1 2 3" ↔ 1234) ya da başka eserlerle karışık set ("5 Kitap Set İnce Memed 1 …")
    // asıl sonuç sayılmaz (denetçi Y1). Kaç cilt olduğu yazmayan takım ("İnce Memed Takım Kutulu") kalır. Sözle aramada ölçü: bu sitedeki en uzun takım.
    // Ölçü N yalnız ardışık dizilerden (sorgudaki "1234" ya da sitedeki en uzun "1-2-3-4"); "N kitap set" sayısı ölçü değildir (karışık set olabilir).
    const N = takimAra ? (takimSon || Math.max(0, ...hazir.map(x => x.takimDizi || 0))) : 0;
    // Numaralı aramada numarasız ilan yalnız bu sitede en az 2 farklı cilt numarası görüldüyse taşınır (denetçi O4: "Harry Potter ve Ateş Kadehi 4" ↔ numarasız
    // "Harry Potter ve Ateş Kadehi" gerçek ilan). KARAR Fatih'e soruldu (Ana 79); onaya kadar bu güvenli yol.
    const nolar = new Set(hazir.filter(x => x.cilt).map(x => x.cilt));
    if (sc.cilt || takimAra) for (const x of hazir) {
      if (baskaOlabilir.indexOf(x) >= 0 || elenen.indexOf(x) >= 0) continue;
      const takim = x.ciltTakim || takimMi(x.baslik);
      let neden = "";
      if (takimAra) {
        if (!takim) neden = x.cilt ? "takım aranıyor, bu tek cilt (" + x.cilt + ")" : "takım aranıyor, ilanda takım olduğu yazmıyor";
        else if (x.takimKarisik) neden = "takım aranıyor, bu başka eserlerle karışık set";
        // 22.70 (motor işi 9): "İnce Memed 1-2-3-4-Yılanı Öldürseler 8 Kitap" (Akakçe 450 TL): dizi 4 cilt, ilan 8 kitap diyor → başka eserlerle karışık olabilir
        else if (x.takimEksikYazi) neden = "takım aranıyor, ilan kendisi eksik olduğunu yazıyor"; // 22.74 (iş 17)
        else if (x.takimDizi && x.takimSayi && x.takimSayi > x.takimDizi) neden = "takım aranıyor (" + x.takimDizi + " cilt), ilanda " + x.takimSayi + " kitap yazıyor (başka eserlerle karışık olabilir)";
        else if (x.takimDizi && N && x.takimDizi < N) neden = "takım aranıyor (" + N + " cilt), bu eksik takım (" + x.takimDizi + " cilt)";
        else if (!x.takimDizi && !x.takimYakin) neden = "takım aranıyor, takım sözü adın yanında değil (başka eserlerle karışık olabilir)";
        else if (!x.takimDizi && N && x.takimSayi && x.takimSayi !== N) neden = "takım aranıyor (" + N + " cilt), ilanda " + x.takimSayi + " kitap yazıyor";
      }
      else if (takim) neden = "cilt " + sc.cilt + " aranıyor, bu takım";
      else if (x.cilt && x.cilt !== sc.cilt) neden = "cilt " + sc.cilt + " aranıyor, bu cilt " + x.cilt;
      else if (!x.cilt && nolar.size >= 2) neden = "cilt " + sc.cilt + " aranıyor, ilanda cilt numarası yazmıyor (bu sitede " + nolar.size + " ayrı cilt var)";
      // 22.69 (denetçi Y2): sayfa numarasız aramadan geldiyse (Dost) numarası yazmayan ilan asıl sonuç sayılmaz ("Harry Potter 3" → "Harry Potter ve Felsefe Taşı" en ucuz olmasın)
      else if (!x.cilt && son && son.numarasizSayfa) neden = "cilt " + sc.cilt + " aranıyor, ilanda cilt numarası yazmıyor (numarasız aramadan geldi)";
      // Tek cilt numarası görülen sitede numarasız ilan listede kalır ama +2 puanla numaralı ilanın altına iner, [cilt yazmıyor] işareti alır (ikinci tur denetçi O3)
      else if (!x.cilt && sc.cilt && !takim) { x.ciltYazmiyor = true; x.puan += 2; } // +2: yazar kanıtlı numarasız [A] ilan, kanıtsız numaralı [B] ilanın da altına insin
      if (neden) baskaOlabilir.push(Object.assign(x, { baskaNeden: neden, baskaCilt: true }));
      // 22.69 (Ana 80, motor işi 1): takım aramasında asıl sonuç sayılan TAM takım ilanı "kısmi cilt" değildir. uyumBul "1-2-3-4" / "Set 4" sayılarını
      // kısmi cilt sanıp +1 veriyordu; iPad 22.68 "İnce Memed 1234": Hepsiburada 1.690 TL ve Trendyol 1.174 TL takımlar bu yüzden 42.000 TL / 1.599,32 TL'nin
      // altına inmişti [KANITLI: rapordaki gerçek başlıklarla uyumBul, 7/7 başlıkta +1 = kismi]. Yalnız takım aramasında ve yalnız taşınmayan takım ilanında;
      // numarasız ve numaralı aramada davranış aynen sürer.
      // Denetçi Y1: başlıkta açık kısmi cilt sözü varsa ("… Takım 2. Cilt", "Set Kısım 2", "Set Cilt 2") işaret kalır (tek cilt takım gibi görünmesin).
      else if (takimAra && takim && x.kismi && !ACIK_KISMI.test(" " + sade(x.baslik) + " ")) { x.kismi = false; x.kismiTakim = true; x.puan -= 1; }
    }
    if (sc.cilt || takimAra) hazir.sort(ilanSira);
  }
  elenen.forEach(x => { ilgisizler.push({ u: { title: x.baslik, fiyat: x.fiyat }, n: "başka yazar ve başka başlık", e: x.baskaYazar }); ilgisizOzet["başka yazar ve başka başlık"] = (ilgisizOzet["başka yazar ve başka başlık"] || 0) + 1; });
  const hazirSon = (elenen.length || baskaOlabilir.length) ? hazir.filter(x => elenen.indexOf(x) < 0 && baskaOlabilir.indexOf(x) < 0) : hazir;
  return {
    baskaOlabilir: baskaOlabilir.sort((a, b) => a.fiyat - b.fiyat),
    elenenBaska: elenen.map(x => ({ baslik: kes(x.baslik, 80), fiyat: x.fiyat, neden: x.baskaNeden })),
    ilgililer: takimAra ? hazirSon : hazirSon.filter(x => !(takimMi(x.baslik) || x.ciltTakim)), // 22.68
    // 22.73: yalnız bu kitabın takımları önde; karışık olabilecekler arkada ve işaretli (yazar girilmediyse karar özet satırında, yazar adaylarıyla)
    takimlar: takimAra ? [] : hazirSon.filter(x => takimMi(x.baslik) || x.ciltTakim)
      .map(x => { if (AKTIF_YAZAR) x.setKarisik = setKarisikMi(x.baslik, sorgu); return x; })
      .sort((a, b) => (a.setKarisik ? 1 : 0) - (b.setKarisik ? 1 : 0)),
    kitapDisiSayisi, ekitapElenen, benzerElenen,
    ilgisizSayisi: ilgisizler.length,
    ilgisizOzet: Object.keys(ilgisizOzet).map(n => n + " " + ilgisizOzet[n]).join(", "),
    ilgisizListe: ilgisizler.slice(0, 12).map(x => ({ baslik: duzelt(x.u.title).slice(0, 120), neden: x.n, eslesen: x.e })),
    ilgisizOrnek: ilgisizler.slice(0, 2).map(x => kesEslesen(duzelt(x.u.title), 80, x.e) + (yeniYazi() ? " " + ((x.u.prices || [])[0] || (x.u.fiyat ? tl(x.u.fiyat) : "")) : "") + " [" + x.n + ": '" + x.e + "']"), // 22.74 (iş 31): eşleşen sözcük kesimde kaybolmaz
    kanitsizSayisi: kanitsiz.length,
    tekrarSayisi: tekrar.silinen, tekrarOrnek: tekrar.ornek, ayniBagFarkliFiyat: tekrar.farkliFiyat, reklamKopyasi: tekrar.reklamSilinen || 0,
    otekiAdlar: yeniYazi() ? [...new Set(items.filter(u => !eslesenHepsi.includes(u)).map(u => duzelt(u.title).slice(0, 120)))].slice(0, 200) : [], // 23.6 2. tur: aranan adı taşımayan ilanların adları (ekKitapAyir)
    suphelSayisi: supheli.length, yalnizUye: yeniYazi() ? supheli.filter(u => u.uyelik).length : 0,
    suphelOrnek: supheli.slice(0, 2).map(u => duzelt(u.title).slice(0, 40) + " → fiyatlar " + (u.prices || []).slice(0, 4).join(" ; ") + " · önceki karakterler: " + String(u.ctx || "")),
    kanitsizOrnek: kanitsiz.slice(0, 3).map(u => duzelt(u.title).slice(0, 40) + " → " + String(u.href || "").replace(/^https?:\/\/[^\/]+/, "").slice(0, 60)),
    kanitsizTani: (function () { try { return kanitsizTani(kanitsiz, eslesen, alt); } catch (e) { return []; } })()
  };
}

// 22.44 (Ana 61): sayfalama kutusunda sayfa numaraları görünene kadar bekler (en çok ms); görülen en büyük numarayı döndürür (0: görünmedi).
// BKM'de liste ve numaralar sayfa açıldıktan SONRA yapay zekâ hizmetinden çiziliyor; erken okunan sayfa 1. sayfanın sunucu kartlarını
// gösterebiliyor [Mac 27.11: «Hayvan Çiftliği George Orwell» 3. sayfa "yeni ilan vermedi" (yavaş yükleme), Kürk'te 6/6 sayfa okundu].
async function sayfaNoBekle(wv, sec, ms) {
  const bitis = Date.now() + ms;
  while (true) {
    let n = 0; try { n = Number(await wv.calistir("(" + sonSayfaNo.toString() + ")(" + JSON.stringify(sec) + ")")) || 0; } catch (e) { n = 0; }
    if (n > 0 || Date.now() > bitis) return n;
    await bekle(500);
  }
}

async function sayfaYukle(wv, adres, sure) {
  let hata = null;
  const yukle = Promise.resolve().then(() => wv.ac(adres)).catch(e => { hata = String(e); });
  await Promise.race([yukle, bekle(sure)]);
  return hata;
}

// 22.56 (Ana 64) · ÖLÇÜM (davranış DEĞİŞMEZ): arama sayfasının yüklenmesi OLC_BASLA_MS'den (6 sn) uzun sürerse, yükleme sürerken sayfa her ≈1 sn
// yoklanır: sayfa betik çalıştırmaya yanıt veriyor mu, kaç ürün kartı görünüyor, readyState ne. Amaç: "yükleme bitti" beklenirken kartlar okunabilir mi?
// (iPad 22.55: Kitapyurdu ilk bayt 0,6 sn, yükleme 20,2 sn, kartlar ilk yoklamada hazırdı → 17 sn boşa beklendi; Dost ilk bayt 8,6–8,9 sn.)
// Hızlı yüklenen sayfada hiçbir şey yapılmaz. Yoklama sayfayı bozarsa bu raporda görünür (kart sayısı/yanıt satırı); hata yutulur, sonuca karışmaz.
const OLC_BASLA_MS = 6000;
async function sayfaYukleOlc(wv, adres, sure, kapSecici, r, ad) {
  const t0 = Date.now(); let bitti = false;
  const yuk = sayfaYukle(wv, adres, sure).then(h => { bitti = true; return h; });
  const ornek = []; let basladi = false;
  const yokla = (async () => {
    await bekle(OLC_BASLA_MS);
    if (bitti) return;
    basladi = true;
    const ifade = "(function(){try{var n=-1;try{n=document.querySelectorAll(" + JSON.stringify(kapSecici || "a[href]") + ").length}catch(e){}return JSON.stringify({rs:document.readyState,n:n,u:document.body?document.body.innerText.length:-1})}catch(e){return 'hata'}})()";
    while (!bitti && ornek.length < 8) {
      const t = Date.now(); let o = null;
      try { o = await Promise.race([Promise.resolve().then(() => wv.calistir(ifade)), bekle(1500).then(() => "__yanitsiz")]); } catch (e) { o = "__hata"; }
      let d = null; try { d = typeof o === "string" && o.charAt(0) === "{" ? JSON.parse(o) : null; } catch (e) { d = null; }
      ornek.push({ sn: Math.round((t - t0) / 100) / 10, durum: d ? d.rs : String(o).slice(0, 12), kart: d ? d.n : null, uzun: d ? d.u : null });
      if (bitti) break;
      await bekle(1000);
    }
  })().catch(() => { });
  const h = await yuk;
  // Yükleme bitince yoklamanın bitmesi BEKLENMEZ (ek gecikme yok); sürmekte olan son yoklama sonradan aynı diziye eklenir (rapor en sonda yazılır).
  if (basladi) { r.yukleOlc = r.yukleOlc || []; r.yukleOlc.push({ ad: ad || "", toplam: Math.round((Date.now() - t0) / 100) / 10, ornek }); }
  return h;
}
// 22.94 (Ana 95) · HAFİF YOL (kurallar.json "hafifYol"; yalnız Dost). Arama sayfası 2,6–2,9 milyon harf, ≈%95'i gizli yazar/yayınevi listesi (≈59.850 <option>);
// iPad'de sayfa hep bu listenin başında takılıyor (30 turda Nutuk 9/16, Sefiller 5/14), aynı sayfa Mac'te 6/6 kesintisiz iniyor. Bu yolda sekmede sitenin küçük bir
// adresi (bos: robots.txt) açılır, arama sayfası oradan METİN olarak istenir (aynı adres, aynı istek sayısı), liste/betik/resim/stil bağlantısı atılır, kalan
// sayfa aynı sekmede kurulur. Sonrası (kart okuma, sayfa bağlantıları, bütçe) aynıdır. Metnin sonunda "iz" yoksa sayfa yarım inmiştir: kullanılmaz (Kural 27).
// Olmazsa neden rapora yazılır ve eski yol yeni sekmede denenir. iPad'de görülmedi.
function hafifBaslat(adres, iz) {
  try {
    if (String(adres).indexOf(location.protocol + '//' + location.host + '/') !== 0) return 'boş adres açılmamış (' + String(location.href).slice(0, 60) + ')';
    var o = window.__kitapHafif = { d: 'suruyor', kod: 0, ilk: -1, indi: -1, kur: -1, inen: 0, ham: 0, hafif: 0, neden: '' }, t0 = Date.now();
    var x = new XMLHttpRequest();
    var olmadi = function (n) { if (o.d === 'suruyor') { o.d = 'olmadi'; o.neden = n; } };
    x.open('GET', adres, true);
    try { x.setRequestHeader('Accept', 'text/html,application/xhtml+xml'); } catch (e) { }
    x.onreadystatechange = function () { if (x.readyState >= 2 && o.ilk < 0) { o.ilk = Date.now() - t0; try { o.kod = x.status; } catch (e) { } } };
    x.onprogress = function (e) { o.inen = e.loaded || 0; };
    x.onerror = function () { olmadi('istek hatası'); };
    x.onabort = function () { olmadi('istek kesildi'); };
    x.onload = function () {
      try {
        o.indi = Date.now() - t0; o.kod = x.status;
        var m = String(x.responseText || ''); o.ham = m.length;
        if (x.status !== 200) return olmadi('sunucu kodu ' + x.status);
        if (iz && m.indexOf(iz) < 0) return olmadi('sayfa yarım indi ya da değişti (son iz yok, ' + m.length + ' harf)');
        var h = m.replace(/<option\b[^>]*>[^<]*(<\/option>)?/gi, '').replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<iframe\b[\s\S]*?<\/iframe>/gi, '').replace(/<(link|img)\b[^>]*>/gi, '');
        m = ''; o.hafif = h.length;
        history.replaceState(null, '', x.responseURL || adres); // motor sayfanın adresine bakıyor (yönlendirme olduysa son adres)
        document.open(); document.write(h); document.close();
        window.__kitapHafif = o; // document.open pencere değişkenlerini silebilir
        o.kur = Date.now() - t0 - o.indi; o.d = 'kuruldu';
      } catch (e) { window.__kitapHafif = o; olmadi('kurulum hatası: ' + String(e).slice(0, 60)); }
    };
    x.send();
    return 'basladi';
  } catch (e) { return 'başlatma hatası: ' + String(e).slice(0, 60); }
}
async function hafifYukle(wv, adres, h, r, ad, enCokMs) {
  const t0 = Date.now(), z = { ad: ad || "", ok: false, neden: "", o: null, sn: 0, yedek: "" };
  (r.hafif = r.hafif || []).push(z);
  const bitir = neden => { z.neden = neden || ""; z.ok = !neden; z.sn = Math.round((Date.now() - t0) / 100) / 10; return z; };
  const sor = js => Promise.race([Promise.resolve().then(() => wv.calistir(js)), bekle(4000).then(() => YANIT_YOK)]).catch(e => "hata: " + String(e).slice(0, 60));
  const yh = await sayfaYukle(wv, h.bos, 8000);
  if (yh) return bitir("boş adres açılmadı: " + yh.slice(0, 60));
  const b = await sor("(" + hafifBaslat.toString() + ")(" + JSON.stringify(adres) + "," + JSON.stringify(h.iz || "") + ")");
  if (b !== "basladi") return bitir(b === YANIT_YOK ? "boş sayfa betiğe yanıt vermedi" : String(b).slice(0, 100));
  let yanitsiz = 0;
  while (!r.iptal) {
    await bekle(700);
    const c = await sor("(function(){try{return JSON.stringify(window.__kitapHafif||null)}catch(e){return 'hata'}})()");
    let o = null; try { o = typeof c === "string" ? JSON.parse(c) : null; } catch (e) { o = null; }
    if (o) { z.o = o; yanitsiz = 0; } else yanitsiz++;
    if (o && o.d === "kuruldu") return bitir("");
    if (o && o.d === "olmadi") return bitir(o.neden || "neden yazılmadı");
    if (yanitsiz >= 3) return bitir("sayfa betiğe yanıt vermedi" + (z.o ? "" : " (hiç ölçüm yok)"));
    if (Date.now() - t0 > Math.min(h.sureMs || 25000, enCokMs || Infinity)) return bitir("süre doldu");
  }
  return bitir("site süre sınırı");
}
// 22.95 (Ana 96) · TOPLU OKUMA (kurallar.json "toplu"; Trendyol, n11, Pandora). 1. sayfa eskisi gibi açılır ve okunur. Sonraki sayfalar yeni sekmede çizilmez: AYNI sekmeden
// METİN olarak istenir (aynı adresler), yalnız ürün kartları ayrılır, kartlar o sekmenin gövdesine konur ve motorun kendi okuyucusu (aramaSayfasiniOku) okur.
// Pandora'da ("tur": "liste") site her sayfada bütün listeyi zaten tek istekle indiriyor; aynı istek bir kez yapılır, kart sitenin kart düzeniyle kurulur.
// Kanıt [KANITLI Mac 23.12.2026, belgeler/durum-ayrinti.md "Ana 96"]. iPad'de GÖRÜLMEDİ. Dost'taki hafifYukle ile farkı (Kural 9): o bir sayfayı olduğu gibi kurar; bu çok sayfanın kartlarını birleştirir.
// 23.2 (Ana 106) · D&R: kurallar.json toplu.ekSirali = listeyi sitenin «En Düşük Fiyat» sırasıyla 1. SAYFADAN okur (açılan sayfa «Önerilen» sırasındadır, onun ilanları da kalır). Neden [KANITLI Mac 24.12.2026,
// sinama-kayitlari/mac-ana106]: «Önerilen» sırada sunucular eşit ilanları farklı diziyor, sayfalar kayıyor (Nutuk 296 → 260 tekil, ilgili 74 → 58); fiyat sırasında aynı dakikalarda 296/296. Fiyat sırasında kalan küçük kayma,
// ürün sayısı ötekilerden farklı yazan sayfadan geliyor (bulut 24.12: 294 yazan 7. sayfa → 2 tekrar): "yinele" o sayfaları bir kez yeniden ister (en çok N sayfa). Yanıt vermeyen sayfa da bir kez yinelenir.
// "sayiSart": sitenin yazdığı sayı okunamazsa toplu okuma yapılmaz, eski yol sürer. Liste "ust" sayfayı aşıyorsa fiyat sırası KULLANILMAZ (ilgili ilanlar sona düşebilir); «Önerilen» sırada ilk "ust" sayfa okunur.
// Durma: sunucu 404 ya da kartsız sayfa (liste bitti) · "varYazi" sayfada yok (n11 liste bitince BAŞKA aramanın ürünlerini gösteriyor) · 403/429 → ENGEL, ısrar yok · süre · üst sınır.
function topluBaslat(c) {
  try {
    if (String(c.adres).indexOf(location.protocol + '//' + location.host + '/') !== 0) return 'sekme sitede değil (' + String(location.href).slice(0, 60) + ')';
    var o = window.__kitapToplu = { d: 'suruyor', hazir: 1, istek: 0, son: '', neden: '', engel: '', kod: 0, toplam: -1, sonNo: 0, harf: 0, sayfa: {}, kart: {}, sureler: [] };
    var kacis = function (x) { return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
    var bitir = function (d, n) { if (o.d === 'suruyor') { o.d = d; if (n) o.neden = n; } };
    if (c.tur === 'liste') {
      // Pandora: sitenin kendi sayfa kodundaki istek (POST /api/arama/detayli). Ad, yazar, fiyat ve adres yazımı sitenin kart koduyla aynı (60638, 61712, 90760, 56644 no'lu parçalar).
      var soru = new URLSearchParams(location.search), fd = new FormData();
      fd.append('kitapadi', soru.get('kitapadi') || ''); fd.append('yazaradi', soru.get('yazaradi') || ''); fd.append('yayinevi', soru.get('yayinevi') || ''); fd.append('dil', soru.get('dil') || '0');
      var y = new XMLHttpRequest(), ty = Date.now(); o.istek = 1; y.open('POST', c.liste, true);
      // 23.3 (Ana 108): yanıt hiç gelmezse 20 sn sonra (sayfa yükleme sınırıyla aynı) vazgeçilir, eski yola süre kalır; önceden bu isteğin süre sınırı yoktu
      y.timeout = Math.max(1000, Math.min(20000, c.sureMs)); y.ontimeout = function () { bitir('olmadi', Math.round(y.timeout / 1000) + ' sn yanıt yok'); };
      y.onerror = function () { bitir('olmadi', 'istek hatası'); };
      y.onload = function () {
        try {
          o.kod = y.status; o.sureler.push(Date.now() - ty); o.harf = String(y.responseText || '').length;
          if (y.status === 403 || y.status === 429) { o.engel = 'sunucu kodu ' + y.status; return bitir('bitti'); }
          if (y.status !== 200) return bitir('olmadi', 'sunucu kodu ' + y.status);
          var U = JSON.parse(y.responseText).Urunler; if (!Array.isArray(U)) return bitir('olmadi', 'liste alanı yok');
          var harfT = { 'ç': 'c', 'Ç': 'c', 'ğ': 'g', 'Ğ': 'g', 'ı': 'i', 'I': 'i', 'İ': 'i', 'ö': 'o', 'Ö': 'o', 'ş': 's', 'Ş': 's', 'ü': 'u', 'Ü': 'u' }, eksikAlan = 0;
          var adresYaz = function (ad) { return String(ad).replace(/[çÇğĞıIİöÖşŞüÜ]/g, function (h) { return harfT[h]; }).trim().toLowerCase().replace(/'/g, '').replace(/[^\p{L}\p{N}]/gu, ' ').replace(/    /g, ' ').replace(/   /g, ' ').replace(/  /g, ' ').replace(/  /g, ' ').replace(/ /g, '-').trim(); };
          var yazarYaz = function (a) { a = String(a || '').replace(/^[^\p{L}\s(]/u, '').trim(); var i = a.indexOf(', '); return i > 0 && a.slice(i + 2).trim() ? a.slice(i + 2).trim() + ' ' + a.slice(0, i) : a.replace(/,/g, ' '); };
          for (var i = 0; i < U.length; i++) {
            var u = U[i], f = Number(u.fiyat), gorunur = (Number(u.aktif) === 4 || Number(u.aktif) === 5) && f > 0;
            if (!u.id || !u.adi || u.aktif === undefined || u.fiyat === undefined) { eksikAlan++; continue; }
            var fy = gorunur ? f.toFixed(2).split('.') : null, no = 1 + Math.floor(i / 60);
            (o.kart[no] = o.kart[no] || []).push('<div class="relative h-full"><a href="/kitap/' + kacis(adresYaz(u.adi)) + '/' + kacis(u.id) + '"><div class="flex flex-col"><div class="text-center"><h3>' + kacis(u.adi) + '</h3> <span class="block">' + kacis(yazarYaz(u.yazar)) + '</span> ' + (u.yayinci ? '<p>' + kacis(u.yayinci) + '</p> ' : '') + (fy ? '<div class="font-bold"><span>' + fy[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + fy[1] + ' TL</span></div>' : '') + '</div></div></a></div>');
            o.hazir = no; o.sonNo = no;
          }
          if (eksikAlan) return bitir('olmadi', 'liste düzeni değişmiş (' + eksikAlan + '/' + U.length + ' üründe alan eksik)');
          if (!U.length) return bitir('olmadi', 'liste boş geldi');
          o.toplam = U.length; o.son = 'liste tek istekte tam geldi (' + U.length + ')'; bitir('bitti');
        } catch (e) { bitir('olmadi', 'liste okunamadı: ' + String(e).slice(0, 60)); }
      };
      y.send(fd); return 'basladi';
    }
    var ilkNo = c.bastan ? 1 : 2, denendi = {}; o.say = {}; // 23.2
    var sonuc = {}, sira = ilkNo, acilan = ilkNo - 1, bosta = c.esz || 2, bas = Date.now(), topRe = c.toplam ? new RegExp(c.toplam) : null, cp = new DOMParser();
    // 1. sayfanın kendi kodunda toplam yazıyorsa ve hepsi 1. sayfaya sığıyorsa hiç istek yapılmaz ("varYazi" 1. sayfada yoksa sayıya güvenilmez)
    var ilkKod = document.documentElement.innerHTML, ilkT = topRe && (!c.varYazi || ilkKod.indexOf(c.varYazi) >= 0) ? ilkKod.match(topRe) : null; ilkKod = '';
    if (ilkT) { o.toplam = parseInt(ilkT[1].replace(/\D/g, ''), 10) || -1; if (o.toplam > 0 && c.boy > 0 && o.toplam <= c.boy) { o.sonNo = 1; o.son = 'sitenin yazdığı ' + o.toplam + ' ürün tek sayfada'; bitir('bitti'); return 'basladi'; } }
    if (c.toplamIlk > 0) o.toplam = c.toplamIlk; // 23.2
    // 23.2: sayfaların çoğundan farklı ürün sayısı yazan sayfa başka bir sunucu kopyasından gelmiştir; bir kez yeniden istenir, çoğunlukla aynı sayıyı yazarsa yerine konur
    var yineleBasla = function (soz) {
      if (!c.yinele) return false;
      var adet = {}, enCok = 0, liste = [], p; for (p in o.say) adet[o.say[p]] = (adet[o.say[p]] || 0) + 1;
      for (p in adet) if (!enCok || adet[p] > adet[enCok] || (adet[p] === adet[enCok] && +p > enCok)) enCok = +p;
      for (p in o.say) if (o.say[p] !== enCok) liste.push(+p);
      o.yinelenen = []; if (!liste.length) return false; if (liste.length > c.yinele || Date.now() - bas > c.sureMs) { o.yineleKalan = liste.length; return false; }
      var kalan = liste.length; o.istek += kalan;
      liste.forEach(function (n) { iste(n, function (z) {
        var iyi = z.kod === 200 && z.kart.length > 0 && z.toplam === enCok; o.yinelenen.push({ n: n, eski: o.say[n], yeni: z.toplam, iyi: iyi });
        if (iyi && o.d === 'suruyor') { o.kart[n] = z.kart; o.sayfa[n] = z.kart.length; }
        if (z.kod === 403 || z.kod === 429) { o.engel = 'sayfa ' + n + ' (yineleme): sunucu kodu ' + z.kod; o.kod = z.kod; }
        if (--kalan === 0) { o.son = soz; bitir('bitti'); }
      }); });
      return true;
    };
    var isle = function () {
      while (o.d === 'suruyor' && sonuc[sira]) {
        if (c.yinele && !denendi[sira] && (sonuc[sira].kod === 0 || sonuc[sira].kod >= 500)) { denendi[sira] = 1; o.istek++; (function (n) { delete sonuc[n]; iste(n, function (z) { sonuc[n] = z; o.sureler.push(z.ms); isle(); }); })(sira); return; } // 23.2
        var z = sonuc[sira], n = sira; delete sonuc[sira]; sira++;
        if (z.kod === 403 || z.kod === 429) { o.engel = 'sayfa ' + n + ': sunucu kodu ' + z.kod; o.kod = z.kod; return bitir('bitti'); }
        if (z.kod === 404 && c.son404 && n > 2) { o.son = 'sayfa ' + n + ' yok (sunucu 404)'; return bitir('bitti'); }
        if (z.kod !== 200) { o.kod = z.kod; return bitir(n === ilkNo ? 'olmadi' : 'yarim', 'sayfa ' + n + ': ' + (z.hata || 'sunucu kodu ' + z.kod)); }
        if (z.baska || !z.kart.length) { if (n === ilkNo) return bitir('olmadi', z.baska ? 'sayfa ' + n + ' bu aramanın sayfası değil' : 'sayfa ' + n + ' metninde kart yok (' + z.harf + ' harf)');
          // 22.96 (denetçi 3): ürün kartı hiç olmayan 200 sayfası ("Bir saniye" / engel sayfası olabilir) liste sonu sayılmaz
          if (!(z.baska && z.urunVar)) return bitir('yarim', 'sayfa ' + n + ': yanıt geldi ama ürün kartı yok, liste sonu görülmedi');
          o.son = 'sayfa ' + n + (z.baska ? ' başka aramanın ürünleri' : ' boş'); return bitir('bitti'); }
        if (z.toplam > 0) { o.toplam = c.yinele ? Math.max(o.toplam, z.toplam) : z.toplam; o.say[n] = z.toplam; }
        if (n === ilkNo && c.boy > 0 && z.kart.length < c.boy && o.toplam > 2 * c.boy) c.boy = z.kart.length; // site bu cihazda daha az kartlı sayfa veriyorsa son sayfa ona göre hesaplanır
        o.sayfa[n] = z.kart.length; o.kart[n] = z.kart; o.hazir = n; o.sonNo = n; o.harf += z.harf;
        // sitenin yazdığı sayıya sayfa sayısı yettiyse sonraki sayfa (liste dışı) istenmez
        if (o.toplam > 0 && c.boy > 0 && n >= Math.ceil(o.toplam / c.boy)) { var sonSoz = 'sitenin yazdığı ' + o.toplam + ' ürünün son sayfası (' + n + ')'; if (yineleBasla(sonSoz)) return; o.son = sonSoz; return bitir('bitti'); }
        if (n >= c.ust) return bitir('ust', 'istek sınırı (' + (c.ust - 1) + ' ek sayfa)');
      }
    };
    var iste = function (n, son) { // bir sayfayı metin olarak ister, kartlarını ayırır; sonucu son({kod, kart, toplam, …}) ile verir
          var x = new XMLHttpRequest(), t = Date.now(); x.open('GET', c.adres + c.ek.replace('{n}', n), true); x.timeout = 15000;
          try { x.setRequestHeader('Accept', 'text/html,application/xhtml+xml'); } catch (e) { }
          var ver = function (z) { z.ms = Date.now() - t; if (!z.kart) z.kart = []; son(z); };
          x.onerror = function () { ver({ kod: 0, hata: 'istek hatası' }); }; x.ontimeout = function () { ver({ kod: 0, hata: '15 sn yanıt yok' }); }; x.onabort = function () { ver({ kod: 0, hata: 'istek kesildi' }); };
          x.onload = function () {
            try {
              var m = String(x.responseText || ''), z = { kod: x.status, harf: m.length, kart: [], toplam: -1, baska: false };
              if (x.status === 200) {
                if (topRe) { var tm = m.match(topRe); if (tm) z.toplam = parseInt(tm[1].replace(/\D/g, ''), 10); }
                z.baska = !!c.varYazi && m.indexOf(c.varYazi) < 0;
                var b = cp.parseFromString(m, 'text/html'), k = b.querySelectorAll(c.kart); z.urunVar = k.length > 0; if (!z.baska) { for (var i = 0; i < k.length; i++) z.kart.push(k[i].outerHTML.replace(/<svg\b[\s\S]*?<\/svg>/gi, '').replace(/<(img|source|link)\b[^>]*>/gi, '').replace(/\sstyle="[^"]*"/gi, '')); }
              }
              ver(z);
            } catch (e) { ver({ kod: 0, hata: 'metin okunamadı: ' + String(e).slice(0, 50) }); }
          };
          x.send();
    };
    var ac = function () {
      if (o.d !== 'suruyor' || o.dur) return;
      if (Date.now() - bas > c.sureMs) return bitir('sure', 'süre bütçesi');
      var enSon = o.toplam > 0 && c.boy > 0 ? Math.min(c.ust, Math.ceil(o.toplam / c.boy)) : c.ust;
      while (bosta > 0 && acilan < enSon && acilan < sira + 4) {
        bosta--; acilan++; o.istek++;
        (function (n) {
          iste(n, function (z) { sonuc[n] = z; o.sureler.push(z.ms); isle(); setTimeout(function () { bosta++; ac(); }, c.aralik || 300); });
        })(acilan);
      }
    };
    ac(); return 'basladi';
  } catch (e) { return 'başlatma hatası: ' + String(e).slice(0, 60); }
}
// Hazır sayfaların kartlarını sekmenin gövdesine koyar (okuyucu bunu okur); konan kart sayısını döndürür. Konan kartlar bellekten atılır.
function topluKur(bas, son) {
  try {
    var o = window.__kitapToplu, h = [], n = 0;
    for (var i = bas; i <= son; i++) { if (!o.kart[i]) continue; n += o.kart[i].length; h.push(o.kart[i].join('\n')); delete o.kart[i]; }
    document.body.innerHTML = '<div id="kitapToplu">' + h.join('\n') + '</div>';
    return n;
  } catch (e) { return 'hata: ' + String(e).slice(0, 60); }
}
// Döner: true = sayfa gezme bu yolla yapıldı (r.kapsam* yazıldı) · false = hiçbir şey alınamadı, eski yol (sekmeyle sayfa gezme) sürer.
async function topluOku(k, sorgu, r, son, wv, sureMs, enCokSayfa) { // enCokSayfa (23.2): yalnız ilk N sayfa, «Önerilen» sırada (kurallar.json ilgiliYokDur)
  const g = k.toplu, z = r.toplu = { ok: false, neden: "", okunan: 0, yeni: 0, parti: 0, sn: 0, o: null }, t0 = Date.now(), yazilan = son.sonucSayisi > 0 && !son.sonucEnAz ? son.sonucSayisi : 0;
  // 23.2: sayfa boyu "sayiSart" olan sitede (D&R) açılan sayfadaki kart sayısından alınır; site sayfa boyunu değiştirirse (40 → 24) sayfa sayısı yanlış hesaplanıp liste yarıda kalmasın
  const boy = g.sayiSart && son.kartKurali > 0 && yazilan > son.kartKurali ? son.kartKurali : g.boy || (son.items || []).length;
  const sirali = z.sirali = !!(g.ekSirali && !enCokSayfa && yazilan && Math.ceil(yazilan / boy) <= (g.ust || 60)); // 23.2
  const sor = (js, ms) => Promise.race([Promise.resolve().then(() => wv.calistir(js)), bekle(ms || 5000).then(() => YANIT_YOK)]).catch(e => "hata: " + String(e).slice(0, 60));
  const olmadi = n => { z.neden = n; z.sn = Math.round((Date.now() - t0) / 100) / 10; return false; };
  if (g.sayiSart && !yazilan) return olmadi("sitenin yazdığı ürün sayısı okunamadı"); // 23.2
  const c = { bastan: sirali, yinele: g.yinele || 0, toplamIlk: g.sayiSart ? yazilan : 0, adres: r.adres, ek: sirali ? g.ekSirali : k.sayfaEk, tur: g.tur || "", liste: g.liste || "", kart: (k.kart && k.kart.kap) || "", ust: enCokSayfa || g.ust || 60, esz: g.esz || 2, aralik: g.aralik || 300, boy, toplam: g.toplam || "", varYazi: g.varYazi || "", son404: !!g.son404, sureMs };
  const b = await sor("(" + topluBaslat.toString() + ")(" + JSON.stringify(c) + ")");
  if (b !== "basladi") return olmadi(b === YANIT_YOK ? "sekme betiğe yanıt vermedi" : String(b).slice(0, 100));
  const anahtar = u => urunAnahtari(u), liste = g.tur === "liste", ilkSayi = (son.items || []).length, parti = liste ? 1 : (g.parti || 10);
  const varA = new Set((son.items || []).map(anahtar)), fz = new Set(son.fiyatsizHref || []), ek = Object.assign({}, ekKural(k) || {}, { kartEnCok: 5000 });
  let alinan = liste || sirali ? 0 : 1, yanitsiz = 0, ilgisiz = 0, birikim = [], ilkGorulen = 0, okumaHata = "", o = null;
  const ilkA = new Set(varA);
  while (!r.iptal) {
    await bekle(700);
    const cv = await sor("(function(){try{var o=window.__kitapToplu;return o?JSON.stringify({d:o.d,hazir:o.hazir,istek:o.istek,son:o.son,neden:o.neden,engel:o.engel,kod:o.kod,toplam:o.toplam,sonNo:o.sonNo,harf:o.harf,sureler:o.sureler,yinelenen:o.yinelenen,yineleKalan:o.yineleKalan}):'yok'}catch(e){return 'hata'}})()");
    let y = null; try { y = typeof cv === "string" ? JSON.parse(cv) : null; } catch (e) { y = null; }
    if (!y) { if (++yanitsiz >= 4) { okumaHata = "sekme betiğe yanıt vermedi"; break; } continue; }
    yanitsiz = 0; o = z.o = y;
    if (o.d === "olmadi") return olmadi(o.neden);
    const bitti = o.d !== "suruyor";
    // 23.3 (Ana 108): "o.sonNo > alinan" her iki koşulda da aranır. Sekme hazir 1, sonNo 0 ile başlar; Pandora'da (alinan 0, parti 1) yanıt ilk yoklamaya yetişmezse
    // eski koşul (hazir - alinan >= parti) hiç kart yokken doğru oluyor, bit = sonNo = 0 olduğu için alinan artmıyor, bu döngü site kesilene kadar sürüyordu
    // [KANITLI iPad 23.2 Nutuk: 27.543 tur, 90 sn]. Artık her turda bit > alinan: döngü en çok sonNo tur sürer. sonNo = hazir iken (D&R, Trendyol, n11) davranış aynı.
    while (!r.iptal && !okumaHata && o.sonNo > alinan && (bitti || o.hazir - alinan >= parti)) {
      const bas = alinan + 1, bit = Math.min(alinan + parti, o.sonNo);
      const n = await sor("(" + topluKur.toString() + ")(" + bas + "," + bit + ")", 10000);
      if (typeof n !== "number") { okumaHata = "kartlar kurulamadı (" + (n === YANIT_YOK ? "yanıt yok" : String(n).slice(0, 60)) + ")"; break; }
      const oku = await sor(aramaJS(sorgu, k.tur, k.kart, ek), 20000);
      if (!oku || oku === YANIT_YOK || typeof oku === "string" || oku.error) { okumaHata = "kartlar okunamadı (" + (oku === YANIT_YOK ? "20 sn yanıt yok" : String((oku && oku.error) || oku).slice(0, 60)) + ")"; break; }
      alinan = bit; z.parti++;
      const it = oku.items || [], yeni = [], ilkOnce = ilkGorulen;
      it.forEach(u => { const a = anahtar(u); if (ilkA.delete(a)) ilkGorulen++; if (!varA.has(a)) { varA.add(a); yeni.push(u); } });
      (oku.fiyatsizHref || []).forEach(h => { if (!fz.has(h)) { fz.add(h); if (k.kartSay) { r.fiyatsizKartEk = (r.fiyatsizKartEk || 0) + 1; z.fzYeni = (z.fzYeni || 0) + 1; } } });
      z.okunan += n; z.yeni += yeni.length; r.kutusuzEk = (r.kutusuzEk || 0) + kutusuzSay(r, son, oku);
      if (oku.dusen) { const ds = z.dusen = z.dusen || { tekrar: 0, fiyatsiz: 0, adsiz: 0, ornek: "" }; ds.tekrar += oku.dusen.tekrar; ds.fiyatsiz += oku.dusen.fiyatsiz; ds.adsiz += oku.dusen.adsiz; ds.ornek = ds.ornek || oku.dusen.ornek; if (!liste) { r.sayfaHamEk = (r.sayfaHamEk || 0) + oku.dusen.tekrar; r.sayfaTekrarEk = (r.sayfaTekrarEk || 0) + oku.dusen.tekrar; } }
      const ilg = yeni.filter(u => u.kanit !== false && !u.supheli && ilgili(u.title + " " + (u.extra || ""), sorgu)).length;
      const satir = "sayfa " + bas + (bit > bas ? "–" + bit : "") + " (toplu): " + n + " kart, " + it.length + " ürün okundu, " + yeni.length + " yeni · ilgili " + ilg + " · ilk: " + yeni.slice(0, 3).map(u => duzelt(u.title).slice(0, 28)).join(" | ");
      if (liste) { birikim = birikim.concat(yeni); r.gezi.push(satir); fzIlgiliEkle(r, oku); continue; } // liste önce 1. sayfayla karşılaştırılır (aşağıda)
      r.gezi.push(satir); fzIlgiliEkle(r, oku); r.sayfaHamEk = (r.sayfaHamEk || 0) + it.length; r.sayfaTekrarEk = (r.sayfaTekrarEk || 0) + it.length - yeni.length - (sirali ? ilkGorulen - ilkOnce : 0); // 23.2: sıralı liste 1. sayfanın ilanlarını da içerir, bunlar "tekrar" değildir
      son.items = (son.items || []).concat(yeni); r.kapsamSayfa = bit;
      ilgisiz = ilg ? 0 : ilgisiz + (bit - bas + 1);
      sonucuYaz(r, son, k, sorgu); // site süre sınırında kesilirse o ana kadar okunan kalır
      if (ilgisiz >= parti && !bitti) { await sor("(function(){window.__kitapToplu.dur=1;return 1})()"); r.ilgisizDurdu = true; break; } // koca bir parti (10 sayfa) ilgisizse durulur
    }
    if (bitti || okumaHata || r.ilgisizDurdu) break;
    if (Date.now() - t0 > sureMs + 15000) { okumaHata = "süre doldu"; break; }
  }
  if (r.iptal) return true;
  z.sn = Math.round((Date.now() - t0) / 100) / 10;
  if (liste) {
    // güvence: 1. sayfada görülen ilanların (adres ve fiyat) en az %90'ı listede aynı biçimde bulunmalı; yoksa liste sayfayla aynı şey değildir, kullanılmaz
    if (o && o.engel) { r.kapsamNeden = "ENGEL (" + o.engel + ")"; r.gezi.push(r.kapsamNeden); r.kapsamIstek = o.istek; return true; }
    const geri = n => { r.fiyatsizKartEk = 0; r.kutusuzEk = 0; r.kutusuzGor = null; r.gezi = r.gezi.filter(x => !/\(toplu\)/.test(x)); return olmadi(n); };
    if (okumaHata) return geri(okumaHata);
    if (ilkGorulen < Math.ceil(ilkSayi * 0.9)) return geri("liste 1. sayfayla uyuşmuyor (" + ilkGorulen + "/" + ilkSayi + " ilan aynı)");
    son.items = (son.items || []).concat(birikim);
  }
  z.ok = true;
  if (!z.parti && !(o && (o.engel || (o.d === "bitti" && o.sonNo === 1)))) return olmadi(okumaHata || (o && o.neden) || "hiç sayfa okunamadı");
  if (o.toplam > 0) { son.sonucSayisi = o.toplam; son.sonucEnAz = false; son.sonucYazisi = "sayfa kodunda " + o.toplam; }
  r.kapsamIstek = o.istek;
  const tamOkundu = !okumaHata && alinan >= o.sonNo;
  if (r.ilgisizDurdu) r.kapsamNeden = "son " + ilgisiz + " sayfada ilgili ilan yok (sayfa " + r.kapsamSayfa + ")";
  else if (o.engel) { r.kapsamNeden = "ENGEL (" + o.engel + ")"; r.gezi.push(r.kapsamNeden); }
  else if (okumaHata) r.kapsamNeden = okumaHata + " · BİLİNMİYOR";
  else if (o.d === "bitti" && tamOkundu) {
    // liste sonu görüldü; OKUNAN ilan (tekrarı ve sayılan fiyatsız kartıyla) sitenin yazdığından belirgin azsa (%5 ve 3'ten çok) "son sayfa" denmez (Kural 27)
    // 22.96 (Ana 98, denetçi 2): eskiden sekmeye KONAN kart sayılıyordu; fiyatı okunamayan sayfalar ya da hep aynı sayfayı veren site "36/300 · TAM" yazdırıyordu.
    // Yalnız FARKLI ilan ve farklı fiyatsız kart sayılır; sitenin yazdığı sayı bilinmiyorsa sekmeye konan kartla karşılaştırılır.
    const gorulen = ilkSayi + (k.kartSay ? r.fiyatsizKart1 || 0 : 0) + z.yeni + (z.fzYeni || 0), beklenen = o.toplam > 0 ? o.toplam : (liste ? z.okunan : ilkSayi + z.okunan), eksik = beklenen - gorulen;
    if (sirali) r.kapsamNeden = "son sayfa (" + o.sonNo + ")"; // 23.2: D&R'ın eski hükmü (22.90, 22.97) sürer: sitenin yazdığından 1 ilan bile eksikse TAM yazılmaz; ölçülen tekrar kadarı açıklanır, kalanı BİLİNMİYOR
    else if (eksik > Math.max(3, beklenen * 0.05)) r.kapsamNeden = o.son + " ama okunan ilan " + gorulen + " / " + beklenen + " · BİLİNMİYOR";
    else { r.kapsamNeden = o.son; r.sonBos = true; }
    r.kapsamSonSayfa = r.kapsamSayfa = liste ? 1 : o.sonNo; r.siteSonSayfa = 0;
  } else r.kapsamNeden = (o.d === "sure" ? "süre bütçesi (toplu okuma " + Math.round(sureMs / 1000) + " sn)" : o.d === "ust" ? o.neden : (o.neden || "yarıda kaldı") + " · BİLİNMİYOR");
  z.ilkKart = ilkSayi; // 22.98
  z.sonuc = r.kapsamNeden; // 22.97: rapordaki hüküm denetimden SONRAKİ nedene bakar
  sonucuYaz(r, son, k, sorgu);
  return true;
}
function topluSatir(r) {
  const z = r && r.toplu; if (!z) return "";
  const o = z.o || {}, s = (o.sureler || []).slice().sort((a, b) => a - b), v = x => String(Math.round(x / 100) / 10).replace(".", ",");
  return "   toplu okuma (22.95" + (z.sirali ? "; 23.2: fiyat sırasıyla, 1. sayfadan" : "") + "): " + (z.ok ? (/BİLİNMİYOR|ENGEL|süre bütçesi|istek sınırı|yarıda/.test(z.sonuc || "") ? "KISMEN (" + z.sonuc + ")" : "YAPILDI") : "OLMADI (" + z.neden + ") → eski yol") + " · " + String(z.sn).replace(".", ",") + " sn · istek " + (o.istek || 0) + (s.length ? " · istek süresi orta " + v(s[s.length >> 1]) + ", en uzun " + v(s[s.length - 1]) + " sn" : "") +
    " · kart " + z.okunan + ", yeni ilan " + z.yeni + (ds => ds && (ds.tekrar || ds.fiyatsiz || ds.adsiz) ? " · ilan olmayan kart (22.97): " + [ds.tekrar ? "aynı ilanın tekrarı " + ds.tekrar + (ds.ornek ? " (ör. " + kes(ds.ornek, 60) + ")" : "") : "", ds.fiyatsiz ? "fiyatsız " + ds.fiyatsiz : "", ds.adsiz ? "adı okunamayan " + ds.adsiz : ""].filter(Boolean).join(", ") : "")(z.dusen) + (o.toplam > 0 ? " · site " + o.toplam + " yazıyor" : "") + ((o.yinelenen || []).length ? " · ürün sayısı ötekilerden farklı sayfa yeniden istendi: " + o.yinelenen.map(y => "sayfa " + y.n + " (" + y.eski + " → " + (y.yeni > 0 ? y.yeni : "okunamadı") + (y.iyi ? "" : "; eski kartlar kaldı") + ")").join(", ") : "") + (o.yineleKalan ? " · ürün sayısı farklı " + o.yineleKalan + " sayfa yeniden istenmedi" : "") + (o.engel ? " · ENGEL: " + o.engel : "");
}
function hafifSatir(r) {
  if (!r || !(r.hafif || []).length) return "";
  const sn = ms => ms >= 0 ? String(Math.round(ms / 100) / 10).replace(".", ",") + " sn" : "?", mn = n => String(Math.round(n / 10000) / 100).replace(".", ",");
  return "   hafif yol (22.94): " + r.hafif.map(z => { const o = z.o || {};
    return z.ad + " " + (z.ok ? "KURULDU" : "OLMADI (" + z.neden + ")") + " · toplam " + String(z.sn).replace(".", ",") + " sn" +
      (z.o ? " · ilk bayt " + sn(o.ilk) + " · iniş bitti " + sn(o.indi) + " · kurulum " + sn(o.kur) + " · " + (o.ham ? "sayfa " + mn(o.ham) + " → " + mn(o.hafif) + " milyon harf" : "inen " + mn(o.inen) + " milyon bayt") + (o.kod && o.kod !== 200 ? " · kod " + o.kod : "") : "") +
      (z.yedek ? " → " + z.yedek : ""); }).join(" ; ");
}

function yukleOlcSatir(r) {
  if (!r || !(r.yukleOlc || []).length) return "";
  const v = x => String(x).replace(".", ",");
  return "   yükleme ölçümü (22.56; davranış değişmedi): " + r.yukleOlc.map(z => z.ad + " yükleme " + v(z.toplam) + " sn · yükleme sürerken yoklama: " +
    z.ornek.map(o => v(o.sn) + " sn" + (o.sn >= z.toplam ? " (yükleme bitmişti)" : "") + " " + (o.kart == null ? "[" + o.durum + "]" : "kart " + o.kart + " (" + o.durum + ", metin " + o.uzun + ")")).join(" ; ")).join(" || ");
}

// Sayfayı yoklar; bu kitapla ilgili ürün görünene kadar (en fazla "sure" ms) bekler. "r.iptal" doğruysa (site süre sınırını aştı) hemen çıkar.
// 22.72: sonucBekle'de hiç dönmeyen yoklama için; her yoklamaya en az YANITSIZ_EN_AZ_MS tanınır (denetçi O2: 17,5 sn sonra dönen sayfa
// bırakılıyordu; kayıtlı raporlarda ilk kart en geç 3,2 sn'de görüldü). Bu süreden sonra dönen sayfada davranış eskisinden farklıdır (bırakılır).
const YANITSIZ_EK_MS = 5000, YANITSIZ_EN_AZ_MS = 20000, YANIT_YOK = { yanitYok: true };
async function sonucBekle(wv, sorgu, sure, tur, r, kart, olc54, etiket) {
  const bitis = Date.now() + sure, basla54 = Date.now();
  let son = null, hata = null, onceki = -1, sabit = 0, yokSay = 0, hazirAn = 0, hataSay = 0;
  // 22.35 (Ana 45, S-b): "hazirReact" kuralı olan sitede (Sahafta) "sonuç yok" ancak sayfanın kodu devreye girdikten EN AZ yokHazirMs (3 sn)
  // sonra kabul edilir; bekleme kodun devreye girdiği andan sayılır (kod devreye girip aramayı başlatana kadar ≈0,5 sn "0 sonuç" görünebiliyor).
  const hazirKural = !!(r && r.k && r.k.hazirReact), hazirMs = AYAR.yokHazirMs || 3000;
  await bekle(2500);
  // 22.72 (Ana 81): sayfa betiğe HİÇ yanıt vermezse bekleme sonsuza dek sürmez. iPad 22.71 Dost «İnce Memed 1»: numarasız arama sayfası
  // yüklemede hep [__yanitsiz] verdi (açılış satırında ikinci arama yok); bu yoklama dönmediği için motor 90 sn'de kesildi ve ilk aramanın
  // okuduğu ilan da kayboldu (0 ürün). Artık yoklama, beklemenin kalan süresi + YANITSIZ_EK_MS içinde dönmezse bırakılır; sayfa tutulmaz,
  // öteki aramanın sonucu korunur. Her yoklama en az 20 sn (ya da beklemenin kalan süresi + 5 sn) içinde dönerse davranış AYNI.
  let yanitsiz = false;
  while (true) {
    try {
      const yok = Promise.resolve().then(() => wv.calistir(aramaJS(sorgu, tur, kart, ekKural(r && r.k)), true)); // true (23.4): sınır burada, aşağıdaki satırda
      const o = await Promise.race([yok, bekle(Math.max(bitis - Date.now() + YANITSIZ_EK_MS, YANITSIZ_EN_AZ_MS)).then(() => YANIT_YOK)]);
      if (o === YANIT_YOK) {
        yanitsiz = true;
        // 22.73 (Ana 82, iş 22, Fatih istedi): bırakılan sayfa sonradan yanıt verirse yalnız ÖLÇÜLÜR (sonuç değişmez): rapor yazılana kadar gelirse
        // "geç yanıt geldi (sayfa, kaç sn, kaç ürün)". Amaç: 20 sn sınırının gerçekte ilan kaybettirip kaybettirmediğini görmek.
        // 22.73 (iş 21, denetçi D1): takılan sekme başka işte kullanılmaz; geç yanıt gelince hemen kapatılır, gelmezse site bitince (sekmeleriKapat).
        // Hemen kapatılmaz: Fatih'in istediği "geç yanıt" ölçümü (iş 22) ancak sekme açıkken alınabilir.
        if (r) yok.then(g => { try { wv.kapat(); } catch (e) { } (r.gecYanit = r.gecYanit || []).push((etiket || "arama sayfası") + " · " + Math.round((Date.now() - basla54) / 1000) + " sn · " + (((g && g.items) || []).length) + " ürün"); }).catch(() => { });
      } else son = o;
    } catch (e) { hata = String(e); }
    // denetçi Y1: yanıtsız kalan sayfanın önceki "sonuç yok" okuması karar sayılmaz (tek okuma; "yok" için iki okuma gerekir) → BİLİNMİYOR
    if (yanitsiz) { hata = "sayfa betiğe yanıt vermedi (" + Math.round((Date.now() - basla54) / 1000) + " sn; 22.72)";
      if (son) { son = Object.assign({}, son, { sonucYok: false, yanitsiz: true }); if (son.sonucSayisi === 0) son.sonucSayisi = -1; }
      break; }
    const ilgiliVar = son && !son.benzerSonuc && (son.items || []).some(u => u.kanit !== false && !u.supheli && ilgili(u.title + " " + (u.extra || ""), sorgu));
    const sayi_ = son && son.items ? son.items.length : 0;
    sabit = (sayi_ > 0 && sayi_ === onceki) ? sabit + 1 : 0;
    onceki = sayi_;
    // 22.54 (Ana 64): ölçüm — ilk arama sayfasında ilk ürün kartı bu bekleme döngüsünün kaçıncı saniyesinde göründü (yalnız ilk kez; süre dökümünde yazılır)
    if (r && olc54 && sayi_ > 0) { r.olc = r.olc || { yuk: 0, bek: 0, ilk: null }; if (r.olc.ilk == null) r.olc.ilk = Math.round((Date.now() - basla54) / 100) / 10; }
    // Sürüm 21.4: sayfa üst üste iki yoklamada "sonuç yok" diyor ve hiç fiyatlı ürün yoksa beklemeyi bitir (Kitapseç 55 sn bekliyordu).
    // 22.28: sayfa "sonuç yok" derken önerilen/ilgisiz kartlar da görünebilir (n11 Sahaflar: 1 öneri kartı, 32-46 sn bekleme). Bu kitapla ilgili ürün yoksa yeter.
    yokSay = (son && son.sonucYok && (sayi_ === 0 || !ilgiliVar)) ? yokSay + 1 : 0;
    if (hazirKural && son && son.hazir === true && !hazirAn) hazirAn = Date.now();
    const yokTamam = yokSay >= 2 && (!hazirKural || (hazirAn > 0 && Date.now() - hazirAn >= hazirMs));
    // 22.39 (Kural 13): sitenin hata metni üst üste iki yoklamada (≈2 sn arayla) görülürse beklemek sonuç vermez; yeniden deneme siteyiSina'da.
    hataSay = (son && son.siteHata && !ilgiliVar) ? hataSay + 1 : 0;
    if (ilgiliVar || (son && son.blocked) || (son && son.benzerSonuc) || sabit >= 3 || yokTamam || hataSay >= 2 || Date.now() > bitis || (r && r.iptal)) {
      // süre doldu ama "yok" için gereken bekleme tamamlanmadı: karar verilmez (BİLİNMİYOR)
      if (hazirKural && son && son.sonucYok && !ilgiliVar && !yokTamam) { son.sonucYok = false; son.hazir = false; }
      break;
    }
    await bekle(2000);
  }
  return { son: son || {}, hata, yanitsiz };
}

// 22.73 (iş 24): okunan sayfa boş ve yüklenmemiş görünüyor mu? (ürün yok, fiyatsız kart yok, "sonuç yok"/engel/hata yok; metin ≤300 harf ya da hâlâ yükleniyor)
// Eski paket (Ana 82): yalnız "metin ≤300" yeterli değil; kayıtlı sahte sitelerin GERÇEK son sayfası da kısa metinli → "son sayfa · TAM" BİLİNMİYOR'a dönüyordu
// (ana61, ana71, sayfa-gezme). Kısa metin ancak site bu sayfadan sonrasını gösteriyorsa (dahaSayfa) ya da adres boş/about:blank ise sayılır.
function yuklenmemisMi(s, dahaSayfa) {
  s = s || {}; const t = s.tani || {};
  const bosAdres = !s.url || /^about:/.test(String(s.url));
  if (!s.tani && !(s.items || []).length && !s.sonucYok && !s.blocked && !s.siteHata) return true; // denetçi 9: okuma hiç dönmediyse tanı yok
  return !((s.items || []).length) && !s.fiyatsizKart && !s.sonucYok && !s.blocked && !s.siteHata && (t.rs === "loading" || (t.uz >= 0 && t.uz <= 300 && (dahaSayfa || bosAdres)));
}

// 22.83 (Ana 88, Dost): sayfa "tamamlandı" ama hiç metin/kart yok ve site "sonuç yok", engel ya da hata da yazmıyor = sunucu boş cevap verdi.
// [KANITLI iPad 22.82 Dost «yalnız ad»: 20 sn boyunca "complete, metin 0"; Mac'te aynı sitenin ilk bayt süresi 9-12 sn]. Bu durumda kitabın sitede olmadığı kanıtlanmaz.
function bosCevapMi(s) {
  s = s || {}; const t = s.tani || {};
  return !!s.tani && !((s.items || []).length) && !s.fiyatsizKart && !s.sonucYok && !s.blocked && !s.siteHata && t.rs === "complete" && t.uz >= 0 && t.uz <= 50 && !(t.kap > 0) && !s.yanitsiz; // 22.84: kart kabı sayfada varsa (Kural 22) boş cevap sayılmaz
}

// 22.91 (Ana 93): arama sayfası bekleme bitince hâlâ yükleniyor mu (yalnız "yuklenmeTekrar" kurallı sitede kullanılır). Fiyatsız kart sayılmaz:
// Dost'ta "son gezilenler" kutusu önceki aramanın kartlarını gösterebiliyor (iPad 22.90 Nutuk: /sefiller-6, 3 fiyatsız kart, asıl liste yoktu).
function yuklenmediMi(s) {
  s = s || {}; const t = s.tani || {};
  return !!s.tani && !((s.items || []).length) && !s.sonucYok && !s.blocked && !s.siteHata && !s.yanitsiz && !!t.rs && t.rs !== "complete" && !(t.kap > 0);
}

// 22.97: fiyat kutusu bulunamayan kart, sayfalar arasında yinelenirse bir kez sayılır (bağlantısı bilinmiyorsa eskisi gibi sayılır)
function kutusuzSay(r, son, o) {
  if (!o || !o.kutusuzFiyat) return 0;
  if (!r.kutusuzGor) r.kutusuzGor = new Set((son && son.kutusuzHref) || []);
  if (!o.kutusuzHref) return o.kutusuzFiyat;
  let n = 0; o.kutusuzHref.forEach(h => { if (!r.kutusuzGor.has(h)) { r.kutusuzGor.add(h); n++; } });
  return n;
}
function ilgiliSayisi(sonuc, sorgu) {
  if (sonuc && sonuc.benzerSonuc) return 0;
  return ((sonuc && sonuc.items) || []).filter(u => u.kanit !== false && !u.supheli && ilgili(u.title + " " + (u.extra || ""), sorgu)).length;
}
// 22.50 (Ana 63) · ÜRÜN SAYFASINDAN YAZAR. Kitapyurdu'nun iPad'de çizilen arama kartında yazar alanı yok (iPad 22.49: "yazar alanı dolu 0/20",
// kart iskeletinde yazar/yayınevi sınıfı YOK). Ürün sayfasında ise yazar bağlantısı var (a.ky-pd-heading__author; kayıtlı sayfa Kefaret 57032).
// kurallar.json "urunYazar": seçici, ya da 22.52'den "urunYazarKalip": sayfanın görünen metninde yazarı yakalayan kalıp (Trendyol: "Ürün Özellikleri"
// tablosunda "Yazar: Sabahattin Ali," [KANITLI iPad 22.51 tanısı, 4/4 sayfa]; JSON-LD yazarı maskeli "****", kullanılamaz).
// En ucuz [B] ilanların (en çok 4) ürün sayfası açılır. Sayfadaki yazar girilen yazarı taşıyorsa ilan [A] olur.
// 22.52: sayfadaki yazar YÜKSEK GÜVENLE başkasıysa (baskaYazarKarari, 22.7/22.9 kuralı) ilan elenmez; 3 puan düşer, [başka yazar: …] işareti alır
// (Trendyol 57,53 TL Akçağ "Yazar: Zühtü Arslan", iPad 22.51). "Anonim/Anonymous/Kolektif/Çeşitli" yazarı kanıt da çürütme de değildir: [B] kalır
// (Trendyol 58,95 TL İş Bankası "Yazar: Anonymous Anonymous"). Okunamayan sayfa [B] kalır; tahmin yok.
// 22.52: sayfalar sırayla değil ikişer ikişer AYNI ANDA açılır (her biri kendi sekmesinde): 22.50'de Kitapyurdu 4 sayfa için +6 sn sürmüştü.
// 22.53: duz = true ise görünen metindeki bütün boşluklar (satır sonu, sekme) tek boşluğa indirilir; kalıp bu düz metne uygulanır.
// Kitapseç ve n11'in tanısı metni düzleştirilmiş gösterdi (iPad 22.52), satır/sekme düzeni bilinmiyor: kalıp ikisinde de tutsun.
function urunYazariOku(secici, kalip, duz, kod) {
  try {
    var out = { bulundu: 0, yazar: '' }, a = [];
    if (secici) {
      var els = document.querySelectorAll(secici);
      for (var i = 0; i < els.length && i < 6; i++) { var t = String(els[i].textContent || '').replace(/\s+/g, ' ').trim(); if (t) a.push(t); }
      out.bulundu = els.length;
    }
    if (kalip && !a.length) {
      var it = String((document.body && document.body.innerText) || '');
      if (duz) it = it.replace(/\s+/g, ' ');
      var re = new RegExp(kalip, 'g'), m, n = 0; // büyük harf duyarlı: yorumdaki "yazar: harika" alınmasın
      while ((m = re.exec(it)) !== null && n < 4) { n++; var v = String(m[1] || '').replace(/\s+/g, ' ').trim(); if (v && a.indexOf(v) < 0) a.push(v); if (m[0].length === 0) re.lastIndex++; }
      out.bulundu = n;
    }
    // 22.54 (Ana 64) · KOD MODU (Hepsiburada): yazar görünen metinde değil, sayfa kodundaki ürün özellikleri listesinde ("Yazar" özelliği; iPad 22.53 tanısı 4/4 sayfa).
    // YALNIZ script#reduxStore içinde aranır (JSON-LD "author" maskeli YORUMCU adıdır; öteki ürünlerin adları kalıba uymaz). Bağımsız denetçi (Ana 64): kalıp ürünün
    // KENDİ özelliğiyle öneri ürününün özelliğini ayıramaz; bu yüzden sayfada TAM 1 "Yazar" özelliği varsa karar verilir (0: okunamadı; 2+: [B] kalır, hangisi bu ürünün belli değil).
    if (kod && !a.length) {
      var rs = document.getElementById('reduxStore'), tx = rs ? String(rs.textContent || '') : '', re2 = new RegExp(kod, 'g'), n2 = 0, m2;
      while ((m2 = re2.exec(tx)) !== null && n2 < 50) { n2++; var v2 = String(m2[1] || '').replace(/\\u([0-9a-fA-F]{4})/g, function (_, h) { return String.fromCharCode(parseInt(h, 16)); }).replace(/\\"/g, '"').replace(/\s+/g, ' ').trim(); if (v2 && a.indexOf(v2) < 0) a.push(v2); if (m2[0].length === 0) re2.lastIndex++; }
      out.bulundu = n2; out.kod = 1; out.kodSay = n2;
      if (!a.length) { var tum = document.querySelectorAll('script'), top = 0, yz = 0; for (var si = 0; si < tum.length; si++) { var t = String(tum[si].textContent || ''); top += t.length; yz += (t.match(/Yazar/g) || []).length; } out.ipucu = 'script ' + tum.length + ' · reduxStore ' + (rs ? 'var, ' + tx.length + ' harf' : 'YOK') + ' · koddaki "Yazar" geçişi ' + yz + ' · kod ' + top + ' harf'; }
    }
    out.yazar = a.join(' ; ').slice(0, 120);
    return out;
  } catch (e) { return { bulundu: 0, yazar: '', hata: String(e) }; }
}
const URUN_YAZAR_ADET = 4;
// 22.52: ürün sayfaları en çok URUN_YAZAR_AYNI_ANDA sekmede birlikte açılır (eski iPad'de bellek: 4 site × 4 sekme birden açılmasın)
const URUN_YAZAR_AYNI_ANDA = AYAR.urunYazarAyniAnda || 2;
async function sinirliHepsi(liste, n, fn) {
  const out = new Array(liste.length); let i = 0;
  async function isci() { while (i < liste.length) { const j = i++; out[j] = await fn(liste[j], j); } }
  await Promise.all(Array.from({ length: Math.min(n, liste.length) }, isci));
  return out;
}
// 22.53 (denetçi bulgusu): JS'de \b Türkçe harfi tanımıyordu ("Çeşitli Yazarlar" eşleşmiyor, "başka yazar" sayılıyordu); sınır harf sınıfıyla yazıldı.
// Editör/heyet/kurul/derleme de kanıt da çürütme de değildir.
const ANONIM_YAZAR = /(?:^|[^a-zçğıöşüâîû])(anonim|anonymous|kolektif|kollektif|collective|çeşitli|cesitli|komisyon|bilinmiyor|bilinmeyen|various|derleme|derleyen|editör|editor|heyet|heyeti|kurul|kurulu)(?![a-zçğıöşüâîû])/i;
async function urunYazariTekSayfa(k, r, x) {
  const kayit = { baslik: String(x.baslik || "").slice(0, 28), fiyat: x.fiyat, sonuc: "", karar: "" };
  const wv = yeniSekme(r);
  try {
    const yh = await sayfaYukle(wv, x.href, 20000);
    let o = null;
    for (let i = 0; i < 5 && !r.iptal; i++) {
      await bekle(900);
      try { o = await wv.calistir("(" + urunYazariOku.toString() + ")(" + JSON.stringify(k.urunYazar || "") + "," + JSON.stringify(k.urunYazarKalip || "") + "," + JSON.stringify(!!k.urunYazarDuz) + "," + JSON.stringify(k.urunYazarKod || "") + ")"); } catch (e) { o = { bulundu: 0, yazar: "", hata: String(e) }; }
      if (o && o.bulundu > 0 && o.yazar) break;
    }
    if (!o || !o.bulundu || !o.yazar) kayit.sonuc = "yazar alanı okunamadı" + (yh ? " (sayfa: " + String(yh).slice(0, 40) + ")" : "") + (o && o.ipucu ? " (ipucu: " + String(o.ipucu).slice(0, 90) + ")" : "");
    // 22.54: kod modunda sayfada birbirinden FARKLI birden çok "Yazar" özelliği varsa hangisinin bu ürünün olduğu bilinmez (öneri kutusu olabilir): [B] kalır.
    else if (o.kod && o.kodSay > 1) kayit.sonuc = "sayfa kodunda " + o.kodSay + " Yazar özelliği «" + o.yazar.slice(0, 50) + "» (hangisi bu ürünün belli değil) → [B] kaldı";
    else if (o.yazar.split(" ; ").some(v => yazarKartta(v))) {
      // 22.54: tam ad değil de yalnız hoşgörüyle ("Dostoyevski" ↔ "Fyodor Dostoyevski", "Sabahattin Ali Tayır") tutan değer yazılır; derece değişmez, ama rapordan denetlenir.
      // birden çok yazar ("Sabahattin Ali, Ahmet Hamdi Tanpınar") parçalara ayrılır; tam ad parçalardan biriyse not yazılmaz
      const parcalar = o.yazar.split(" ; ").flatMap(v => v.split(/\s*(?:,|&| ve )\s*/)).filter(Boolean);
      const aw = new Set(yazarAdlari(AKTIF_YAZAR)), tam = parcalar.some(v => { const vw = yazarAdlari(v); return yazarKartta(v) && vw.length === aw.size && vw.every(w => aw.has(w)); });
      const fazla = tam ? [] : [...new Set(parcalar.filter(v => yazarKartta(v)).flatMap(v => yazarAdlari(v)).filter(w => !aw.has(w)))].slice(0, 4);
      const vk = new Set(parcalar.filter(v => yazarKartta(v)).flatMap(v => yazarAdlari(v))), eksik = tam ? [] : [...aw].filter(w => !vk.has(w)).slice(0, 4);
      kayit.sonuc = "yazar «" + o.yazar.slice(0, 40) + "» → [A]" + (yeniYazi() && fazla.length === 1 && eksik.length === 1 && birFark(fazla[0], eksik[0]) ? " (yazım farkı: girilen «" + eksik[0] + "», sitede «" + fazla[0] + "»)" : fazla.length || eksik.length ? " (tam ad değil" + (fazla.length ? "; fazla sözcük: " + fazla.join(" ") : "") + (eksik.length ? "; eksik sözcük: " + eksik.join(" ") : "") + ")" : ""); kayit.karar = "A";
    }
    else if (ANONIM_YAZAR.test(o.yazar)) kayit.sonuc = "sayfadaki yazar «" + o.yazar.slice(0, 40) + "» (anonim/kolektif: kanıt değil) → [B] kaldı";
    else {
      // Sayfada birden çok değer okunduysa HEPSİ yüksek güvenle başka yazar olmalı (biri belirsizse [B] kalır)
      const gs = o.yazar.split(" ; ").map(v => baskaYazarKarari(v)), g = gs.every(Boolean) ? gs[0] : "";
      if (g) { kayit.sonuc = "sayfadaki yazar «" + o.yazar.slice(0, 40) + "» BAŞKA → [başka yazar], 3 puan aşağı"; kayit.karar = "baska"; kayit.baska = g; }
      else kayit.sonuc = "sayfadaki yazar «" + o.yazar.slice(0, 40) + "» girilenle uyuşmuyor (güven düşük) → [B] kaldı";
    }
  } catch (e) { kayit.sonuc = "hata: " + String(e).slice(0, 50); }
  return kayit;
}
// 23.6 2. tur (denetçi 1 B2; H20/H34'ün gerçek kartı): yazarı kartta YAZMAYAN [C] ilanın fazla sözü yalnız ek başlıksa (alt başlık, parantez eki, «Tavsiye Yazısıyla») yazarı ayrıca aranır; yazar kanıtlanınca uyum yeniden ölçülür.
// Neden [KANITLI iPad 26.12.2026]: Zeytindağı Kitapyurdu 156,60 yerine 228,20 · Buzul Çağının Virüsü Akakçe 191,46 yerine 1.488,76 · Çankaya Kitapseç 377,00 yerine 513,50 «en ucuz» yazıyordu; urunYazariDogrula yalnız [B] ilanın sayfasını açıyor.
const EK_YAZAR_ADET = 2, EK_YAZAR_SURE = 45000; // site başına ek sayfa; site bu süreyi geçtiyse açılmaz
function adParcasi(x) { return x.onek && x.onek.tur === "guclu" ? x.onek.kalan : x.baslik; }
function ekBaslikAday(x) { return yeniYazi() && !!AKTIF_YAZAR && x.derece === "C" && !x.yazarKartta && !x.baskaYazar && !x.baglacYazar && !x.adKitabi && !x.adEksik && !x.uyarlama && !x.cilt && !x.ciltTakim && !x.stokYok; }
function yazarKanitla(x, k, sorgu, kanit, ekAyni) {
  const b = adParcasi(x), sahaf = k.tur === "sahaf", e = uyumBul(b, sorgu, false, false, sahaf), y = uyumBul(b, sorgu, true, false, sahaf);
  x.yazarKartta = true; x.yazarKanit = kanit; x.puan += y.puan - e.puan; x.derece = y.derece;
  if (ekAyni && x.derece === "C") { x.derece = "A"; x.puan = Math.max(0, x.puan - 2); } // aynı alt başlık başka sitede ek başlık olarak kanıtlı («:» yazılmamış)
}
async function ekBaslikYazari(k, r) {
  if (!AKTIF_YAZAR || !yeniYazi() || r.iptal || Date.now() - (r.basZaman || Date.now()) > EK_YAZAR_SURE) return;
  const sorgu = EK_SORGU, e = enUcuz(r), taban = e && e.derece !== "C" ? e.fiyat : Infinity;
  const l = (r.ilgililer || []).filter(x => ekBaslikAday(x) && x.href && !x.linksiz && x.fiyat < taban && ekBaslikSozleri(adParcasi(x), sorgu, true).size && uyumBul(adParcasi(x), sorgu, true, false, k.tur === "sahaf").derece === "A").sort((a, b) => a.fiyat - b.fiyat).slice(0, EK_YAZAR_ADET);
  if (!l.length) return; const kyt = await sinirliHepsi(l, URUN_YAZAR_AYNI_ANDA, x => urunYazariTekSayfa(k, r, x)); if (r.iptal) return;
  l.forEach((x, i) => { const c = kyt[i]; c.sonuc += " · ek başlıklı ilan"; r.urunYazarKayit.push(c);
    if (c.karar === "A") yazarKanitla(x, k, sorgu, "ürün sayfasındaki yazar"); else if (c.karar === "baska") { x.baskaYazar = String(c.baska).slice(0, 40); x.baskaYazarKaynak = "ürün sayfası"; x.puan += 3; } });
  r.ilgililer.sort(ilanSira);
}
// Ürün sayfasından yazar okunmayan site (Akakçe) ya da «:» koymayan başlık (Kitapseç «Çankaya Atatürk`ün Doğumundan Ölümüne Kadar»): AYNI ek sözleri taşıyan başlık başka bir sitede yazarı kanıtlı ve [A] ise kanıt sayılır. Sayfa açılmaz.
function ayniBaslikKaniti(sonuclar) {
  if (!AKTIF_YAZAR || !yeniYazi()) return 0; const sorgu = sonuclar.sorgu || EK_SORGU, soz = x => [...new Set((x.fazlaHepsi || []).filter(w => w.length > 1))], kaynak = []; let n = 0;
  // «… Kadar Pozitif Yayınları»: yayınevi ekinin önündeki en çok 2 söz atıldığı için alt başlığın son sözü eksik kalabilir; en az 3 söz tutuyorsa tek eksik söz kabul edilir
  const ayni = (a, b) => a.every(w => b.includes(w)) && (a.length === b.length || a.length >= 3 && b.length - a.length === 1);
  sonuclar.forEach(r => { if (r && r.k) (r.ilgililer || []).forEach(x => { if (x.yazarKartta && x.derece === "A" && !x.adKitabi && !x.uyarlama && !x.cilt && soz(x).length >= 2) kaynak.push({ r, x, w: soz(x) }); }); });
  if (kaynak.length) sonuclar.forEach(r => { if (!r || !r.k) return; let d = false; (r.ilgililer || []).forEach(x => { if (!ekBaslikAday(x)) return; const w = soz(x), z = w.length >= 2 ? kaynak.find(q => q.r !== r && ayni(w, q.w)) : null; if (!z) return; yazarKanitla(x, r.k, sorgu, "aynı başlık, yazarı kanıtlı: " + z.r.k.ad + " «" + kes(z.x.baslik, 50) + "»", true); d = true; n++; }); if (d) r.ilgililer.sort(ilanSira); });
  return n;
}
async function urunYazariDogrula(k, r) {
  r.urunYazarKayit = [];
  if (!AKTIF_YAZAR || !(k.urunYazar || k.urunYazarKalip || k.urunYazarKod) || r.iptal) return;
  const adaylar = (r.ilgililer || []).filter(x => !x.yazarKartta && x.derece === "B" && !x.stokYok && x.href && !x.linksiz).slice(0, URUN_YAZAR_ADET);
  if (!adaylar.length) return;
  let kayitlar;
  if (k.urunYazarKod && adaylar.length > 1) {
    // 22.54 (denetçi bulgusu): kod modu İLK sayfada yazar okuyamadıysa kalan sayfalar boşuna açılmaz (her biri ≈5 yoklama; ardından tanı zaten açar)
    const ilk = await urunYazariTekSayfa(k, r, adaylar[0]);
    if (!ilk.karar && !/^(yazar «|sayfadaki yazar|sayfa kodunda)/.test(ilk.sonuc)) kayitlar = [ilk].concat(adaylar.slice(1).map(x => ({ baslik: String(x.baslik || "").slice(0, 28), fiyat: x.fiyat, sonuc: "atlandı: ilk sayfada yazar okunamadı (süre korundu)", karar: "" })));
    else kayitlar = [ilk].concat(await sinirliHepsi(adaylar.slice(1), URUN_YAZAR_AYNI_ANDA, x => urunYazariTekSayfa(k, r, x)));
  } else kayitlar = await sinirliHepsi(adaylar, URUN_YAZAR_AYNI_ANDA, x => urunYazariTekSayfa(k, r, x));
  if (r.iptal) return;
  let degisti = false;
  adaylar.forEach((x, i) => {
    const kayit = kayitlar[i];
    if (kayit.karar === "A") { x.yazarKartta = true; x.yazarKanit = "ürün sayfasındaki yazar" + (k.urunYazar ? " bağlantısı" : k.urunYazarKod ? " özelliği (sayfa kodu)" : " satırı"); x.derece = "A"; x.puan -= 1; degisti = true; }
    else if (kayit.karar === "baska" && !x.baskaYazar) { x.baskaYazar = String(kayit.baska).slice(0, 40); x.baskaYazarKaynak = "ürün sayfası"; x.puan += 3; degisti = true; }
    r.urunYazarKayit.push(kayit);
    if (k.urunYazarKod && (kayit.karar || /^(yazar «|sayfadaki yazar|sayfa kodunda)/.test(kayit.sonuc))) r.kodOkundu = true; // 22.54: yalnız gerçekten okunan sayfa sayılır (hata/okunamadı/atlandı sayılmaz)
  });
  if (degisti) r.ilgililer.sort(ilanSira);
}

// 22.67 (Ana 77) · KARAR 3 = B (Fatih 5.12.2026 08:24 "B bence de yapılabilir"; 08:28 sıradaki motor işiyle): ADRESİ YAZIM HATALI KARTIN ÜRÜN SAYFASINDA DOĞRULANMASI.
// iPad 22.66 Hayvan Çiftliği: Amazon'da gerçek ilan (ASIN 6257310024, 98,00 TL, Orwell / çev. Emilio Hazar Emiroğlu) adresi "Hayvan-Çifliği-George-Orwell"
// (t eksik) olduğu için "kanıtsız" elendi. Adres koruması GEVŞETİLMEZ: tek harf farkı tek başına kabul edilmez (Gündeste/Güldeste). Bunun yerine:
// adresinde aranan sözcüklerden TAM BİRİ tek harf farklı olan kanıtsız kartın ürün sayfası açılır; sayfadaki ürün başlığı aranan sözcüklerin
// HEPSİNİ taşıyorsa ve yazar girildiyse sayfanın yazar satırı girilen yazarı taşıyorsa kart kanıtlı sayılır. Arama başına en çok "adet" (1–2) sayfa;
// engel sayfasında ısrar yok (kalan açılmaz, ilan eklenmez). Açılmayan/doğrulanamayan aday sayısı rapora ve KAPSAM satırına yazılır (Kural 27: TAM yazılmaz).
// Kural 9: aynı işi yapan okuma arandı; urunYazariTekSayfa yalnız yazar okur, başlık okumaz. Sekme/yükleme/sınırlı paralel altyapısı (yeniSekme, sayfaYukle,
// sinirliHepsi, yazarKartta) yeniden kullanıldı. Kanıt: Mac'te kaydedilen gerçek ürün sayfası (Ana 74, KitapIs/ana74/amz.html): #productTitle "Hayvan Çiftliği",
// #bylineInfo .author "George Orwell (Eser Sahibi)", "Emilio Hazar Emiroğlu (Çevirmen)".
// Kural 9 (denetçi notu): motorda aynı işi yapan birFark var (a === b iken de true döner); burada "tam 1 fark" gerekir.
function harfFarki1(a, b) { return a !== b && birFark(a, b); }
// Kartın adresi aranan adı kanıtlayamadıysa ve TAM BİR sözcük tek harf farkıyla tutuyorsa aday. Ölçüt aramaSayfasiniOku/kanitla ile aynı: aranan (≥3 harf)
// sözcüklerin %60'ı adres yazısında geçmeli. Yalnız ürün yolu (ilk "?"ye kadar) bakılır; reklam yönlendirmesi (/sspa/) aday olmaz (adreste ad yok).
function adresYazimAdayi(href, sorgu) {
  const yol = String(href || "").replace(/^[a-z][a-z0-9+.-]*:\/\/[^\/]+/i, "").split("?")[0].split("#")[0];
  if (!yol || /\/sspa\//.test(yol)) return null;
  let cz = yol; try { cz = decodeURIComponent(yol); } catch (e) { }
  const aranan = kelimeler(sorgu).filter(w => w.length >= 3), az = kelimeler(cz.replace(/[^A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]+/g, " "));
  if (!aranan.length) return null;
  const esik = Math.ceil(aranan.length * 0.6), duz = az.join(" ");
  const tam = aranan.filter(w => duz.indexOf(w) >= 0);
  if (tam.length >= esik) return null; // adres zaten kanıtlıyor: bu yolun işi değil
  const yanlis = aranan.filter(w => duz.indexOf(w) < 0).map(w => ({ w, c: w.length >= 5 ? az.find(c => c.length >= 4 && harfFarki1(w, c)) : null })).filter(x => x.c);
  if (yanlis.length !== 1 || tam.length + 1 < esik) return null;
  return { aranan: yanlis[0].w, adreste: yanlis[0].c };
}
// Ürün sayfasında çalışır: ürün başlığı, yazar satırı (rolüyle), engel izi. Seçiciler kurallar.json'dan gelir; tahmin yok.
function adresYazimOku(bSec, ySec, rolSec) {
  try {
    var tx = function (e) { return e ? String(e.textContent || '').replace(/\s+/g, ' ').trim() : ''; };
    var b = '', bl = bSec ? document.querySelectorAll(bSec) : [];
    for (var i = 0; i < bl.length && !b; i++) b = tx(bl[i]);
    var y = [], yl = ySec ? document.querySelectorAll(ySec) : [];
    for (var j = 0; j < yl.length && j < 8; j++) {
      var rol = rolSec ? tx(yl[j].querySelector(rolSec)) : '', ad = tx(yl[j]);
      if (rol) ad = ad.replace(rol, '').trim();
      ad = ad.replace(/[,;]+$/, '').trim();
      if (ad) y.push({ ad: ad.slice(0, 60), rol: rol.replace(/[(),\s]+/g, ' ').trim().slice(0, 30) });
    }
    var it = String((document.body && (document.body.innerText || document.body.textContent)) || '');
    var engel = !!document.querySelector('form[action*="validateCaptcha"],form[action*="Captcha"]') || /robot olmad|robot check|captcha|enter the characters you see|karakterleri girin/i.test(String(document.title || '') + ' ' + it.slice(0, 3000));
    // Denetçi bulgusu: captcha dışındaki Amazon hata sayfası ("Üzgünüz", 503) da ısrar edilmeyecek sayfadır (ürün başlığı yoksa)
    if (!engel && !b && (function (m) { return /üzgünüz|sorry! something went wrong|service unavailable|hizmet kullanılamıyor/.test(m.toLocaleLowerCase('tr') + ' ' + m.toLowerCase()); })(String(document.title || '') + ' ' + it.slice(0, 1500))) engel = true;
    return { baslik: b.slice(0, 200), yazarlar: y, engel: engel, sayfaBaslik: String(document.title || '').slice(0, 150), uz: it.length };
  } catch (e) { return { baslik: '', yazarlar: [], engel: false, hata: String(e) }; }
}
async function adresYazimTekSayfa(k, r, u, ay, sorgu, yukMs) {
  const c = k.adresYazimDogrula, kayit = { baslik: duzelt(String(u.title || "")).slice(0, 60), fiyat: (function () { const f = (u.prices || []).map(sayi).filter(x => x > 0); return f.length ? Math.min(...f) : 0; })(),
    adres: ay.adreste + " ↔ " + ay.aranan, yol: String(u.href || "").replace(/^https?:\/\/[^\/]+/, "").split("?")[0].slice(0, 90), sonuc: "", karar: "" };
  const wv = yeniSekme(r);
  try {
    const yh = await sayfaYukle(wv, u.href, yukMs || 20000);
    let o = null;
    for (let i = 0; i < 5 && !r.iptal; i++) {
      await bekle(900);
      try { o = await wv.calistir("(" + adresYazimOku.toString() + ")(" + JSON.stringify(c.baslik || "") + "," + JSON.stringify(c.yazar || "") + "," + JSON.stringify(c.rol || "") + ")"); } catch (e) { o = { baslik: "", yazarlar: [], engel: false, hata: String(e) }; }
      if (o && (o.engel || o.baslik)) break;
    }
    if (!o) kayit.sonuc = "sayfa okunamadı";
    else if (o.engel) { kayit.sonuc = "ENGEL sayfası (" + String(o.sayfaBaslik || "").slice(0, 40) + ")"; kayit.karar = "engel"; }
    else if (!o.baslik) kayit.sonuc = "ürün başlığı okunamadı" + (yh ? " (sayfa: " + String(yh).slice(0, 40) + ")" : "") + " · sayfa başlığı «" + String(o.sayfaBaslik || "").slice(0, 60) + "»";
    else {
      const bk = kelimeler(o.baslik), eksik = kelimeler(sorgu).filter(w => w.length >= 3 && !sozVar(bk, w));
      // Yazar rolü okunduysa yalnız "Eser Sahibi/Yazar/Author" rolündekiler sayılır (çevirmen, editör yazar kanıtı değildir); rol hiç okunmadıysa hepsi.
      const rolRe = new RegExp(c.yazarRol || "Eser Sahibi|Yazar|Author", "i"), rolVar = o.yazarlar.some(x => x.rol);
      const yazarlar = o.yazarlar.filter(x => !rolVar || rolRe.test(x.rol)).map(x => x.ad);
      const yazarTutar = !AKTIF_YAZAR || yazarlar.some(a => yazarKartta(a));
      const yz = o.yazarlar.map(x => x.ad + (x.rol ? " (" + x.rol + ")" : "")).join(", ").slice(0, 80) || "-";
      // "hayir": sayfa BAŞKA ad yazıyor → başka ürün olduğu kanıtlandı (kapsamı BİLİNMİYOR yapmaz). Okunamayan ya da yazarı tutmayan: doğrulanamadı.
      if (eksik.length || !ilgili(o.baslik, sorgu)) { kayit.sonuc = "sayfadaki başlık «" + kes(o.baslik, 60) + "» aranan adı taşımıyor (eksik: " + (eksik.join(" ") || "-") + ") → başka ürün, elendi kaldı"; kayit.karar = "hayir"; }
      else if (AKTIF_YAZAR && !o.yazarlar.length) kayit.sonuc = "başlık doğru «" + kes(o.baslik, 50) + "», yazar satırı okunamadı · BİLİNMİYOR → elendi kaldı"; // Kural 6 (denetçi bulgusu)
      else if (!yazarTutar) kayit.sonuc = "başlık doğru «" + kes(o.baslik, 50) + "», yazar satırı «" + yz + "» girilen yazarla tutmuyor → elendi kaldı";
      else {
        // Denetçi bulgusu: ilan listeye SAYFADAKİ adla girer (kart yazısı "… ve Emilio Hazar Emiroğlu | 1 Ocak 2021" çevirmen ve tarihle [C] alıyordu;
        // tersine kart adı temiz, sayfa adı "… Boyama Kitabı" olsa kart adıyla temiz görünürdü). Böylece derece, kitap dışı, ilgisiz ve takım
        // denetimleri sayfanın kendi adına uygulanır. Kart adı raporda kalır. Eser sahibi (rolüyle) yazar alanına yazılır.
        kayit.sonuc = "başlık «" + kes(o.baslik, 50) + "»" + (AKTIF_YAZAR ? ", yazar «" + yz + "»" : " (yazar girilmedi: yalnız başlık)") + " → DOĞRULANDI, kanıtlı sayıldı (listede sayfadaki adla)"; kayit.karar = "evet";
        kayit.sayfaBaslik = o.baslik; kayit.eserSahibi = yazarlar.join(", ").slice(0, 80);
        // 22.68 (motor işi 2): stok ve sayfa fiyatı AYNI açık sayfadan okunur; stok sırası bu ilanın sayfasını ikinci kez açmaz (durum "bilinmiyor" ise açar).
        try { kayit.stok = await stokOku(u.href, r, k.stokVar, kayit.fiyat, wv); } catch (e) { kayit.stok = { durum: "bilinmiyor", neden: "hata: " + String(e).slice(0, 50) }; }
      }
    }
  } catch (e) { kayit.sonuc = "hata: " + String(e).slice(0, 50); }
  try { wv.kapat(); } catch (e) { }
  return kayit;
}
async function adresYazimDogrula(k, r, son, sorgu) {
  const c = k.adresYazimDogrula;
  if (!c || son.benzerSonuc || r.iptal) return false;
  const adaylar = [], gorulen = new Map(), alt = k.tur === "sahaf" ? 0.5 : 5;
  for (const u of (son.items || [])) {
    if (u.kanit !== false || u.supheli || u.linksiz || !u.href || u.ekitap) continue;
    if (!ilgili(u.title + " " + (u.extra || ""), sorgu)) continue;
    // Denetçi bulgusu: sonucuIsle'de zaten elenecek kart (kitap dışı, ilgisiz, fiyatı alt sınırın altında) 1–2 sayfalık hakkı harcamasın
    if (kitapDisi(u.title, sorgu) || ilgisizNeden(u.title, sorgu)) continue;
    const f = (u.prices || []).map(sayi).filter(x => x >= alt);
    if (!f.length) continue;
    const ay = adresYazimAdayi(u.href, sorgu);
    if (!ay) continue;
    // Denetçi bulgusu: aynı ürün iki sayfada farklı "ref=" ile geçebilir; ürün numarasıyla (/dp/…) ya da yolla tekilleştirilir
    const yol = String(u.href).replace(/^[a-z][a-z0-9+.-]*:\/\/[^\/]+/i, "").split("?")[0], dp = yol.match(/\/dp\/([A-Z0-9]{10})/i), an = dp ? dp[1].toUpperCase() : yol;
    // İkinci tur denetçi bulgusu: tekilleştirme sıralamadan önce ilk kartı tutuyordu (aynı ürünün 98 TL'lik kartı kanıtsız kalabilirdi).
    // Artık aynı numaralı kartlar gruplanır; grubun en ucuz fiyatı sıraya girer; "evet" çıkınca gruptaki BÜTÜN kartlar kendi fiyatıyla kanıtlı sayılır.
    const g = gorulen.get(an);
    if (g) { g.grup.push(u); if (Math.min(...f) < g.f) { g.f = Math.min(...f); g.u = u; } continue; }
    const yeni = { u, ay, f: Math.min(...f), grup: [u] };
    gorulen.set(an, yeni); adaylar.push(yeni);
  }
  if (!adaylar.length) return false;
  adaylar.sort((a, b) => a.f - b.f); // en ucuz önce (sınır dolarsa açılmayan pahalı olanlar)
  const adet = Math.max(0, Math.min(2, Number(c.adet) || 1));
  // Ara kayıt baştan kurulur, her sayfadan sonra güncellenir: site süre sınırında kesilirse rapor yine aday sayısını görür (denetçi bulgusu)
  const a = r.adresYazim = { aday: adaylar.length, acilan: 0, dogrulanan: 0, hayir: 0, engel: false, sure: 0, acilmadi: adaylar.length, kayit: [], acilmayanOrnek: [] };
  const sinirMs = ((k.sure || SITE_SURE_SINIRI) - 35) * 1000; // stok sırasına süre kalsın (sayfa gezme bütçesindeki 35 sn payı)
  let i = 0;
  for (; i < adaylar.length && i < adet; i++) { // sırayla: ilki engel verirse ötekisi açılmaz (ısrar yok)
    if (r.iptal) { a.sure = adaylar.length - i; break; } // süre sınırında kesildi: kalanlar "süre" yüzünden açılmadı
    const kalan = sinirMs - (Date.now() - (r.basZaman || Date.now()));
    if (kalan < 8000) { a.sure = adaylar.length - i; break; } // süre yüzünden açılmadı
    const kyt = await adresYazimTekSayfa(k, r, adaylar[i].u, adaylar[i].ay, sorgu, Math.min(20000, kalan - 3000));
    a.kayit.push(kyt); a.acilan++;
    if (r.iptal) a.sure = Math.max(0, adaylar.length - a.acilan); // ara kayıt: kesilirse kopyada neden "süre" görünsün
    if (kyt.karar === "evet") { adaylar[i].grup.forEach(u => { u.kanit = true; u.adresYazim = true; u.kartBaslik = u.title; u.title = kyt.sayfaBaslik; if (kyt.eserSahibi && !u.yazarAlani) u.yazarAlani = kyt.eserSahibi; if (kyt.stok && kyt.stok.durum !== "bilinmiyor") { const fu = (u.prices || []).map(sayi).filter(v => v > 0), esit = fu.length && Math.abs(Math.min(...fu) - kyt.fiyat) < 0.005; u.sayfaStok = esit ? kyt.stok : Object.assign({}, kyt.stok, { fiyatDurum: "", sayfaFiyatlari: "" }); } }); a.dogrulanan++; }
    if (kyt.karar === "hayir") a.hayir++;
    a.acilmadi = adaylar.length - a.acilan;
    if (kyt.karar === "engel") { a.engel = true; break; }
  }
  a.acilmadi = adaylar.length - a.acilan;
  a.acilmayanOrnek = adaylar.slice(a.acilan, a.acilan + 2).map(x => duzelt(String(x.u.title || "")).slice(0, 50) + " " + tl(x.f));
  return a.dogrulanan > 0;
}
// Rapor satırı: aday yoksa yazılmaz.
function adresYazimSatir(r) {
  const a = r && r.adresYazim;
  if (a && a.hata && !a.aday) return "   adresi yazım hatalı kart (ürün sayfasında doğrulama): HATA (" + a.hata + ") · aday sayısı BİLİNMİYOR";
  if (!a || !a.aday) return "";
  const dogrulanamadi = a.acilan - a.dogrulanan - a.hayir;
  const neden = [a.engel ? "engel" : "", a.sure ? "süre" : "", (a.acilmadi - (a.sure || 0)) > 0 && !a.engel ? "sınır (arama başına en çok 2)" : ""].filter(Boolean).join("/");
  return "   adresi yazım hatalı kart (ürün sayfasında doğrulama): " + (a.hata ? "HATA (" + a.hata + ") · " : "") + "aday " + a.aday + " · açılan " + a.acilan + " · doğrulandı " + a.dogrulanan +
    (a.hayir ? " · başka ürün çıktı " + a.hayir : "") + (dogrulanamadi ? " · doğrulanamadı " + dogrulanamadi : "") +
    (a.acilmadi ? " · " + (neden || "sınır") + " yüzünden açılmadı " + a.acilmadi + (a.acilmayanOrnek.length ? " (" + a.acilmayanOrnek.join(" | ") + ")" : "") : "") +
    a.kayit.map(x => "\n     · " + tl(x.fiyat) + " «" + x.baslik + "» [adreste " + x.adres + "] " + x.yol + " → " + x.sonuc).join("");
}

// 22.51 (Ana 63) · ÜRÜN SAYFASI TANISI (kurallar.json "urunYazarTani": true; şimdilik Trendyol). Yazarın ürün sayfasında nerede yazdığı
// bilinmeyen sitede seçici tahminle yazılmaz: en ucuz [B] ilanların sayfasından başlık, h1, JSON-LD yazar/marka, adı yazar/author geçen
// sınıflar ve "Yazar" sözünün çevresi rapora yazılır. DERECE DEĞİŞMEZ; bir sonraki sürümün kuralı bu kayıttan yazılır.
function urunSayfaTani(yazar) {
  try {
    var o = { baslik: String(document.title || '').slice(0, 90), h1: '', ld: [], sinif: [], yazarSozu: [], adGorunen: 0, adKod: 0, uzunluk: 0 };
    var h = document.querySelector('h1'); if (h) o.h1 = String(h.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120);
    var sc = document.querySelectorAll('script[type="application/ld+json"]');
    function gez(x, d) {
      if (!x || d > 5 || o.ld.length >= 4) return;
      if (Array.isArray(x)) { for (var i = 0; i < x.length; i++) gez(x[i], d + 1); return; }
      if (typeof x !== 'object') return;
      ['author', 'brand', 'publisher', 'creator'].forEach(function (a) {
        if (!x[a] || o.ld.length >= 4) return;
        var v = x[a]; if (Array.isArray(v)) v = v[0];
        var n = typeof v === 'string' ? v : (v && v.name) || '';
        if (n) o.ld.push(a + '=' + String(n).slice(0, 50));
      });
      for (var k in x) if (x[k] && typeof x[k] === 'object') gez(x[k], d + 1);
    }
    for (var i = 0; i < sc.length; i++) { try { gez(JSON.parse(sc[i].textContent || ''), 0); } catch (e) { } }
    var els = document.querySelectorAll('[class*="author" i],[class*="yazar" i],[data-testid*="author" i],[class*="contributor" i]');
    for (var j = 0; j < els.length && o.sinif.length < 5; j++) {
      var t = String(els[j].textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 120) continue;
      o.sinif.push(els[j].tagName.toLowerCase() + '.' + String(els[j].className || '').trim().split(/\s+/).slice(0, 2).join('.') + ' «' + t.slice(0, 50) + '»');
    }
    var it = String((document.body && document.body.innerText) || '').replace(/\s+/g, ' ');
    var tc = String((document.body && document.body.textContent) || '').replace(/\s+/g, ' ');
    o.uzunluk = it.length;
    var re = /yazar\b/gi, m;
    while ((m = re.exec(it)) !== null && o.yazarSozu.length < 3) o.yazarSozu.push(it.slice(Math.max(0, m.index - 15), m.index + 55));
    var ad = String(yazar || '').toLocaleLowerCase('tr');
    if (ad) { o.adGorunen = it.toLocaleLowerCase('tr').split(ad).length - 1; o.adKod = tc.toLocaleLowerCase('tr').split(ad).length - 1; }
    // 22.53: yazar adı görünen metinde YOK ama sayfa kodunda varsa nerede olduğu (Hepsiburada iPad 22.52: görünen 0, kod 1 → yeri bilinmiyordu)
    o.kodYeri = [];
    if (ad && o.adKod > o.adGorunen) {
      var parca = function (t) { var tl = t.toLocaleLowerCase('tr'), j = tl.indexOf(ad); return j < 0 ? '' : t.slice(Math.max(0, j - 40), j + ad.length + 40).replace(/\s+/g, ' '); };
      var ss = document.querySelectorAll('script');
      for (var si = 0; si < ss.length && o.kodYeri.length < 2; si++) { var st = String(ss[si].textContent || ''), pp = parca(st); if (pp) o.kodYeri.push('script' + (ss[si].id ? '#' + ss[si].id : '') + (ss[si].type ? '[' + ss[si].type + ']' : '') + ' «' + pp + '»'); }
      var ms = document.querySelectorAll('meta[content],[content]');
      for (var mi = 0; mi < ms.length && o.kodYeri.length < 3; mi++) { var mp = parca(String(ms[mi].getAttribute('content') || '')); if (mp) o.kodYeri.push(ms[mi].tagName.toLowerCase() + (ms[mi].getAttribute('name') || ms[mi].getAttribute('property') ? '[' + (ms[mi].getAttribute('name') || ms[mi].getAttribute('property')) + ']' : '') + ' «' + mp + '»'); }
      if (!o.kodYeri.length) {
        var tw = document.createTreeWalker(document.body, 4), nd;
        while ((nd = tw.nextNode()) && o.kodYeri.length < 2) { var np = parca(String(nd.nodeValue || '')); if (np && nd.parentElement && nd.parentElement.tagName !== 'SCRIPT') { var pe = nd.parentElement; o.kodYeri.push('gizli ' + pe.tagName.toLowerCase() + (pe.className ? '.' + String(pe.className).trim().split(/\s+/).slice(0, 2).join('.') : '') + ' «' + np + '»'); } }
      }
    }
    // 22.53: tembel yüklenen bölümler (ürün özellikleri) için sayfa aşağı kaydırılır (Hepsiburada görünen metin yalnız ≈500 harfti)
    try { window.scrollTo(0, Math.max(document.body.scrollHeight * 0.6, 1200)); } catch (e) { }
    return o;
  } catch (e) { return { hata: String(e) }; }
}
async function urunSayfaTaniYap(k, r) {
  r.urunTani = [];
  if (!AKTIF_YAZAR || !k.urunYazarTani || k.urunYazar || k.urunYazarKalip || r.iptal) return;
  const adaylar = (r.ilgililer || []).filter(x => !x.yazarKartta && x.derece === "B" && !x.stokYok && x.href && !x.linksiz).slice(0, URUN_YAZAR_ADET);
  if (!adaylar.length) return;
  // 22.52: sayfalar ikişer ikişer aynı anda (her biri kendi sekmesinde) açılır
  const sonuc = await sinirliHepsi(adaylar, URUN_YAZAR_AYNI_ANDA, async x => {
    const wv = yeniSekme(r);
    let o = null;
    try {
      const yh = await sayfaYukle(wv, x.href, 15000);
      for (let i = 0; i < 5 && !r.iptal; i++) {
        await bekle(900);
        try { o = await wv.calistir("(" + urunSayfaTani.toString() + ")(" + JSON.stringify(AKTIF_YAZAR) + ")"); } catch (e) { o = { hata: String(e) }; }
        // 22.53: 500 harf yetmedi (Hepsiburada 451–836 harfte durdu); yazar adı görünene ya da metin 1500 harfi geçene kadar beklenir
        if (o && !o.hata && (o.adGorunen > 0 || (o.uzunluk > 1500 && (o.h1 || o.ld.length)))) break;
      }
      if (yh && o) o.yukleme = String(yh).slice(0, 40);
    } catch (e) { o = { hata: String(e) }; }
    return { fiyat: x.fiyat, baslik: String(x.baslik || "").slice(0, 28), href: String(x.href || "").replace(/^https?:\/\/[^\/]+/, "").slice(0, 70), o: o || { hata: "okunamadı" } };
  });
  if (!r.iptal) r.urunTani = sonuc;
}
// 22.53: süre dökümü satırı (yalnız 30 sn ve üstü süren sitelerde; kısa siteler raporu kalabalıklaştırmasın)
function sureDokumSatir(r) {
  const a = r && r.asama; if (!a || !(r.sure >= 30)) return "";
  const v = x => String(x).replace(".", ","), p = [];
  p.push("arama ve sayfa gezme " + v(a.sayfa) + " sn" + (r.olc && r.olc.yuk > 0 ? " (arama sayfaları: yükleme beklemesi " + v(Math.round(r.olc.yuk * 10) / 10) + " sn, sonuç beklemesi " + v(Math.round(r.olc.bek * 10) / 10) + " sn" + (r.olc.ilk != null ? (r.olc.ilk <= 2.6 ? ", ilk kart ilk yoklamada (≈2,5 sn) zaten vardı" : ", ilk kart sonuç beklemesinin " + v(r.olc.ilk) + ". sn'sinde göründü") : ", hiç kart görünmedi") + ")" : ""));
  if (a.detay != null) p.push("Akakçe ürün sayfası " + v(a.detay));
  if (a.yazar != null) p.push("ürün sayfasından yazar " + v(a.yazar) + " (" + r.urunYazarKayit.length + " sayfa)");
  if (a.tani != null) p.push("ürün sayfası tanısı " + v(a.tani) + " (" + r.urunTani.length + " sayfa)");
  if (a.stok != null) p.push("stok sırası " + v(a.stok));
  const top = (a.sayfa || 0) + (a.detay || 0) + (a.yazar || 0) + (a.tani || 0) + (a.stok || 0), kalan = Math.round((r.sure - top) * 10) / 10;
  if (kalan >= 1) p.push("ölçülmeyen kalan " + v(kalan) + " (sıralama sonrası adımlar, kapanış ya da süre sınırında yarım kalan adım)");
  return "   süre dökümü: " + p.join(" · ");
}
function urunTaniSatir(r) {
  if (!r || !(r.urunTani || []).length) return "";
  return "   ürün sayfası tanısı (derece değişmedi, yazarın sayfadaki yeri aranıyor): " + r.urunTani.map(z => {
    const o = z.o || {};
    if (o.hata) return tl(z.fiyat) + " " + z.baslik + ": hata " + String(o.hata).slice(0, 50);
    return tl(z.fiyat) + " " + z.baslik + " (" + z.href + ") · h1 «" + (o.h1 || "-") + "» · JSON-LD: " + ((o.ld || []).join(", ") || "YOK") +
      " · yazar sınıfları: " + ((o.sinif || []).join(" ; ") || "YOK") + " · \"yazar\" sözü: " + ((o.yazarSozu || []).map(t => "«" + t + "»").join(" ") || "YOK") +
      " · girilen yazar adı: görünen metinde " + o.adGorunen + ", sayfa kodunda " + o.adKod + ((o.kodYeri || []).length ? " (kodda yeri: " + o.kodYeri.join(" ; ") + ")" : "") + " · metin " + o.uzunluk + (o.yukleme ? " · yükleme: " + o.yukleme : "");
  }).join(" || ");
}

// 22.99: kısaltma okuyucusunu sitenin kuralıyla (urunGizliSec) çağıran sayfa betiği. "kural": site bitince çalışan işlerin geçici kaydında (r.k yok) sitenin kuralı.
function kisaltmaJS(k) { return "(" + kisaltmaOku.toString() + ")(" + (k && k.urunGizliSec ? JSON.stringify(k.urunGizliSec) : "") + ")"; }
async function stokOku(href, r, varKalip, kartFiyat, acikSekme) {
  // 23.4 (Avcı 4): az önce yanıt vermeyen Sahafta eser sayfası stok için ikinci kez açılmaz (ikinci açılış siteyi yine süre sınırına götürüyordu)
  if (!acikSekme && (r.yanitsizAdres || []).indexOf(String(href)) >= 0) return { durum: "bilinmiyor", neden: SEKME_YANITSIZ + "; aynı sayfa yeniden açılmadı" };
  // 22.68 (motor işi 2): acikSekme verilirse sayfa yeniden açılmaz (adresi yazım hatalı kartın doğrulama sayfası; Amazon aynı ürün sayfasını iki kez açıyordu)
  let wv = acikSekme || yeniSekme(r);
  const tK2 = Date.now(), yh = acikSekme ? "" : await sayfaYukle(wv, href, r.k2YukleMs || 20000); // 23.4 (K2): k2YukleMs yalnız stokTamamla'da (10 sn)
  const k2Yavas = !!r.k2YukleMs && Date.now() - tK2 >= r.k2YukleMs; // 23.4 (K2): sayfa sınırda inmediyse burada ikinci kez açılmaz (hak stokYenidenDene'de); hızlı ama boş gelen sekme (22.95) eskisi gibi yeniden açılır
  let s = { durum: "bilinmiyor", neden: yh ? "sayfa açılmadı: " + yh : "işaret bulunamadı" }, yenidenAcildi = false;
  for (let i = 0; i < 6; i++) {
    await bekle(1500);
    try { s = (await wv.calistir("(" + urunSayfasiniOku.toString() + ")(" + JSON.stringify(varKalip || "") + "," + JSON.stringify(Number(kartFiyat) || 0) + ")")) || s; } catch (e) { s.neden = String(e); }
    if (s.durum !== "bilinmiyor" || s.teklifVar || (s.engel && s.engelKesin)) break;
    // 22.95 (Ana 96): sekme BOŞ kaldıysa (gövde yok; iPad 22.94 BKM Sefiller 45,00 TL, aynı sayfa Mac'te 3/3 açıldı) beklemek yerine yeni sekmede BİR KEZ açılır
    if (i >= 1 && !yenidenAcildi && !acikSekme && !r.iptal && !k2Yavas && s.neden === "sayfa boş") {
      yenidenAcildi = true; try { wv.kapat(); } catch (e) { }
      wv = yeniSekme(r); const yh2 = await sayfaYukle(wv, href, 10000);
      s = { durum: "bilinmiyor", neden: yh2 ? "sayfa açılmadı: " + yh2 : "işaret bulunamadı" }; i = 1;
    }
  }
  // 22.97: "stokYeniden" sitesinde (Pandora) sayfa açıldı ama stok işareti hiç görünmediyse sayfa yeni sekmede BİR KEZ açılır (site başına 1 hak).
  // iPad 22.96 Sefiller 51,00 TL: "işaret bulunamadı"; 22.95'te aynı sayfa "var". Neden BİLİNMİYOR: ilk açılışın başlığı ve metin uzunluğu rapora yazılır.
  if ((r.stokYeniden || (r.k && r.k.stokYeniden)) && s.durum === "bilinmiyor" && !s.engel && !s.teklifVar && !acikSekme && !yenidenAcildi && !r.iptal && String(s.neden || "").indexOf(SEKME_YANITSIZ) !== 0) { // 23.4: yanıtsız sekme için ek sayfa açılmaz
    const kalanS = r.basZaman ? ((r.k && r.k.sure) || SITE_SURE_SINIRI) * 1000 - (Date.now() - r.basZaman) : Infinity;
    if (r.isaretDenendi) s.neden = (s.neden || "") + " (yeniden denenmedi: bu sitede deneme hakkı kullanıldı)";
    else if (kalanS < 14000) s.neden = (s.neden || "") + " (yeniden denenmedi: süre payı yok)";
    else {
      r.isaretDenendi = true;
      let iz = ""; try { iz = String(await Promise.race([wv.calistir("(function(){try{var b=document.body;return 'başlık «'+String(document.title||'').slice(0,40)+'», metin '+((b&&b.innerText)||'').length+', durum '+document.readyState}catch(e){return ''}})()"), bekle(3000).then(() => "sekme yanıt vermedi")]) || ""); } catch (e) { iz = "sekme okunamadı"; }
      const ilkNeden = s.neden || ""; try { wv.kapat(); } catch (e) { }
      wv = yeniSekme(r); const yh3 = await sayfaYukle(wv, href, 7000);
      s = { durum: "bilinmiyor", neden: yh3 ? "sayfa açılmadı: " + yh3 : "işaret bulunamadı" };
      for (let i = 0; i < 4 && !r.iptal; i++) { await bekle(1500); try { s = (await wv.calistir("(" + urunSayfasiniOku.toString() + ")(" + JSON.stringify(varKalip || "") + "," + JSON.stringify(Number(kartFiyat) || 0) + ")")) || s; } catch (e) { s.neden = String(e); } if (s.durum !== "bilinmiyor" || s.engel) break; }
      s.neden = (s.neden || "") + " (YENİDEN DENEME 22.97; ilk açılış: " + ilkNeden + ", " + iz + ")";
    }
  }
  if (yenidenAcildi) s.neden = (s.neden || "") + " (ilk sekme boş kaldı, yeni sekmede açıldı)";
  // 22.64 (Ana 71, B4): ürün sayfası ENGEL sayfasıysa (site çok hızlı istek sanıp geçici engel koydu) bekleyip YENİ sekmede BİR KEZ yeniden açılır
  // (Kural 13'ün ürün sayfasındaki karşılığı; ısrar yok). Engel sürerse neden "ENGEL … (bir kez yeniden denendi)" kalır, durum "bilinmiyor".
  // Denetçi (Ana 71): yeniden deneme hakkı site başına 1 (r.stokEngelDenendi); sitenin süre sınırına 35 sn'den az kaldıysa denenmez.
  const kalanMs = r.basZaman ? ((r.k && r.k.sure) || SITE_SURE_SINIRI) * 1000 - (Date.now() - r.basZaman) : Infinity;
  if (s.engel && !r.iptal && r.stokEngelDenendi) s.neden = (s.neden || "") + " (yeniden denenmedi: bu sitede deneme hakkı kullanıldı)";
  if (s.engel && !r.iptal && !r.stokEngelDenendi && kalanMs < 35000) s.neden = (s.neden || "") + " (yeniden denenmedi: kalan süre 35 sn'den az)";
  if (s.engel && !r.iptal && !r.stokEngelDenendi && kalanMs >= 35000) {
    r.stokEngelDenendi = true;
    const ilkEngel = s.engel;
    try { wv.kapat(); } catch (e) { }
    await bekle(AYAR.stokEngelBekleMs || 6000);
    if (!r.iptal) {
      const wv2 = yeniSekme(r); wv = wv2; // Amazon teklif listesi (aşağıda) yeni sekmede okunur
      const yh2 = await sayfaYukle(wv2, href, 20000);
      let s2 = { durum: "bilinmiyor", neden: yh2 ? "sayfa açılmadı: " + yh2 : "işaret bulunamadı" };
      for (let i = 0; i < 6 && !r.iptal; i++) {
        await bekle(1500);
        try { s2 = (await wv2.calistir("(" + urunSayfasiniOku.toString() + ")(" + JSON.stringify(varKalip || "") + "," + JSON.stringify(Number(kartFiyat) || 0) + ")")) || s2; } catch (e) { s2.neden = String(e); }
        if (s2.durum !== "bilinmiyor" || s2.teklifVar || (s2.engel && s2.engelKesin)) break;
      }
      s = s2;
      s.neden = (s.neden || "") + " (ilk açılışta ENGEL: " + ilkEngel + "; " + Math.round((AYAR.stokEngelBekleMs || 6000) / 1000) + " sn sonra bir kez yeniden denendi)";
    }
  }
  // 22.41 (Ana 52): Amazon "Öne çıkan teklif yok": ürün sayfasında stok yazısı ve Sepete Ekle yok, öteki satıcıların teklifleri sitenin kendi
  // teklif listesinde (aynı sitenin /gp/product/ajax/aodAjaxMain adresi; "Satın Alma Seçeneklerini Gör" düğmesinin açtığı liste). Liste o sayfanın
  // içinden okunur; "Sepete Ekle" düğmesi olan teklif varsa stokta, en düşük teklif kart fiyatıyla aynıysa fiyat doğrulanmış sayılır.
  // Kanıt: Mac tarayıcısında «Kefaret» 9750843584: 10 teklif, en düşük 300,00 TL (Yeni, Sepete Ekle) = kart fiyatı [KANITLI 22.11.2026].
  const asin = (String(href).match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/) || [])[1];
  if (s.durum === "bilinmiyor" && s.teklifVar && asin) {
    let tk = null;
    for (let i = 0; i < 8 && !r.iptal; i++) {
      try { tk = await wv.calistir("(" + teklifListesiOku.toString() + ")(" + JSON.stringify(asin) + "," + JSON.stringify(Number(kartFiyat) || 0) + ")"); } catch (e) { tk = { hata: String(e) }; }
      if (tk && !tk.bekliyor) break;
      await bekle(1000);
    }
    if (tk && tk.sepet > 0) s = { durum: "var", neden: "satıcı teklifi (" + tk.sepet + " teklifte Sepete Ekle; en düşük " + tk.enDusuk + ")", title: s.title || "", fiyatDurum: kartFiyat > 0 ? (tk.esit ? "aynı" : "görülmedi") : "", sayfaFiyatlari: (tk.fiyatlar || []).slice(0, 5).join(" ; ") + " (teklif listesi)" };
    else if (tk && tk.teklif === 0 && !tk.hata) s.neden = "teklif listesi boş";
    else s.neden = "teklif listesi okunamadı" + (tk && tk.hata ? ": " + String(tk.hata).slice(0, 60) : "");
  }
  // 22.74 (iş 29): aynı açık sayfadan sayfa sayısı ve kısaltma sözü (ek istek yok; stok kararı değişmez)
  if (!s.engel && !r.iptal) { try { const kb = await wv.calistir(kisaltmaJS(r.k || r.kural)); if (kb && !kb.hata) { s.sayfaSayisi = kb.sayfa || 0; s.sayfaKaynak = kb.kaynak || ""; s.sayfaAralik = kb.aralik || ""; s.kisaltmaSozu = kb.soz || ""; s.isbn = kb.isbn || ""; s.gizliOkundu = !!kb.gizli; s.sayfaDil = kb.dil || ""; s.kodSayfa = kb.kodSayfa || 0; s.sozCevre = kb.sozCevre || ""; } } catch (e) { } }
  return s;
}
// 22.74 (iş 29): ürün sayfasından okunan sayfa sayısı ve kısaltma sözü ilana aktarılır (yalnız bilgi; işaret kisaltmaUygula'da)
function urunBilgisiAl(x, s) {
  if (!x || !s) return;
  if (s.sayfaSayisi) { x.sayfaSayisi = s.sayfaSayisi; x.sayfaKaynak = s.sayfaKaynak || ""; }
  if (s.sayfaAralik) x.sayfaAralik = s.sayfaAralik;
  if (s.kisaltmaSozu) x.kisaltmaSozu = s.kisaltmaSozu;
  if (s.isbn) x.isbnSayfa = s.isbn; if (s.gizliOkundu) x.gizliOkundu = true; // 22.99
  if (s.sayfaDil) x.sayfaDil = s.sayfaDil; if (s.kodSayfa) x.kodSayfa = s.kodSayfa; if (s.sozCevre) x.sozCevre = s.sozCevre; // 23.6 (H30, H16)
  x.sayfaOkundu = true;
}
// 22.41 · Sayfada çalışır (Amazon ürün sayfası): teklif listesini aynı siteden ister; ilk çağrıda isteği başlatır ({bekliyor}), sonraki çağrıda sonucu verir.
function teklifListesiOku(asin, kartFiyat) {
  try {
    var w = window, a = '__kitapTeklif_' + asin;
    if (!w[a]) {
      w[a] = { bekliyor: true };
      var x = new XMLHttpRequest();
      x.open('GET', '/gp/product/ajax/aodAjaxMain/ref=auto_load_aod?asin=' + encodeURIComponent(asin) + '&pc=dp', true);
      x.onload = function () { try { w[a] = teklifCoz(x.status, x.responseText); } catch (e) { w[a] = { hata: String(e) }; } };
      x.onerror = function () { w[a] = { hata: 'istek hatası' }; };
      x.send();
      return { bekliyor: true };
    }
    return w[a];
  } catch (e) { return { hata: String(e) }; }
  function teklifCoz(st, h) {
    if (st !== 200) return { hata: 'durum ' + st };
    var d = new DOMParser().parseFromString(h, 'text/html');
    // masaüstü: #aod-offer; telefon görünümü: div#aod-offer-N.aod-other-offer-block (Mac, 375 px, Android kimliği [KANITLI 22.11.2026])
    var of = d.querySelectorAll('#aod-offer, #aod-pinned-offer, div.aod-other-offer-block'), fiyatlar = [], sepet = 0, teklif = 0, en = 0, esit = false;
    for (var i = 0; i < of.length; i++) {
      var pe = of[i].querySelector('.a-price .a-offscreen, .aok-offscreen');
      var pt = pe ? String(pe.textContent || '').replace(/\s+/g, ' ').trim() : '';
      var m = pt.match(/(\d{1,3}(?:\.\d{3})+|\d+),(\d{2})/);
      if (!m) continue;
      teklif++;
      var v = parseInt(m[1].replace(/\./g, ''), 10) + parseInt(m[2], 10) / 100;
      var btn = of[i].querySelector('input[name="submit.addToCart"], [name="submit.addToCart"]');
      var bas = of[i].querySelector('#aod-offer-heading, [id^="aod-offer-heading"]');
      var ikinci = /ikinci el|kullanılmış|used/i.test(String(bas ? bas.textContent : String(of[i].textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40)));
      fiyatlar.push(pt + (ikinci ? ' (ikinci el)' : '') + (btn ? '' : ' (düğmesiz)'));
      if (!btn) continue;
      sepet++;
      if (!ikinci && (!en || v < en)) en = v;
      if (!ikinci && Math.abs(v - kartFiyat) < 0.005) esit = true;
    }
    return { teklif: teklif, sepet: sepet, enDusuk: en ? en.toFixed(2).replace('.', ',') + ' TL' : '-', esit: esit, fiyatlar: fiyatlar };
  }
}

async function akakceDetay(href, r) {
  // 22.95 (Ana 96): iPad 22.93 ve 22.94 «Nutuk» 0 satır; aynı sayfa Mac'te aynı okuyucuyla 16 satır veriyor [KANITLI 23.12.2026] ve raporda neden yoktu. Artık açılış hatası,
  // sayfa boyu ve durumu saklanır; hiç satır okunmadıysa sayfa YENİ sekmede BİR KEZ daha açılır (ısrar yok; toplam 26 sn'yi aşmasın diye yalnız ilk deneme 17 sn'den kısa sürdüyse).
  let d = { satir: [] }; const denemeler = [], t0 = Date.now();
  for (let dn = 1; dn <= 2; dn++) {
    if (dn === 2 && ((r && r.iptal) || (d.satir || []).length || Date.now() - t0 > 17000)) break;
    const wv = yeniSekme(r), t1 = Date.now();
    const yh = await sayfaYukle(wv, href, dn === 1 ? 12000 : 8000);
    // 22.97: ilk açılış 12 sn'de bitmediyse ve satır yoksa aynı sekme 22. sn'ye kadar beklenir (17,5 sn'de inen sayfa okunmuyordu)
    for (let i = 0; i < (dn === 1 ? 3 : 2) || (dn === 1 && !(d.satir || []).length && Date.now() - t0 >= 12000 && Date.now() - t0 < 21000); i++) {
      await bekle(1500);
      if (r && r.iptal) return d;
      try { const y = await Promise.race([Promise.resolve().then(() => wv.calistir("(" + akakceSaticilar.toString() + ")()")), bekle(4000).then(() => null)]); if (y && (!(d.satir || []).length || (y.satir || []).length)) d = y; else if (!y) d.hata = "sayfa betiğe yanıt vermedi"; } catch (e) { d.hata = String(e); }
      if (d.satir && d.satir.length >= 3) break;
    }
    denemeler.push(dn + ". açılış " + Math.round((Date.now() - t1) / 1000) + " sn: " + (d.satir || []).length + " satır" + (yh ? ", açılış hatası: " + String(yh).slice(0, 60) : "") + (d.hata ? ", " + String(d.hata).slice(0, 60) : "") + " (başlık «" + String(d.title || "").slice(0, 50) + "», durum " + (d.durumS || "?") + ", metin " + (d.uz == null ? "?" : d.uz) + ", li " + (d.li == null ? "?" : d.li) + ")");
    if ((d.satir || []).length) break;
  }
  if (denemeler.length > 1 || !(d.satir || []).length) d.deneme = denemeler.join(" ; ");
  d.adres = href;
  return d;
}

// ---------------------------------------------------------------
// 22.97: Akakçe'nin tek satıcılı kartında ürün sayfası yok; satıcı satırları, sıradaki BAĞLANTILI ilk ilandan okunur, üstteki bağlantısızların stoğu BİLİNMİYOR yazılır.
// 22.98: Akakçe kartının fiyatı bir satıcının fiyatıdır; o satıcı başka baskıyı satıyor olabilir. [KANITLI Mac 24.12.2026: "Sefiller - Victor Hugo" kartı 46,55 TL; o fiyatı veren satır "Sefiller (Kısaltılmış Metin)"].
// Kart fiyatını veren satırların HEPSİNDE "kısaltılmış/özetlenmiş" yazıyorsa ilan işaretlenir; satır bulunamazsa bir şey yapılmaz.
function akakceSatirIzi(x, d) {
  if (!x || !d) return;
  if (d.isbn) x.isbnSayfa = d.isbn; // 23.2: yalnız işaret taşımada (aynı ISBN) kullanılır
  const f = String(tl(x.fiyat)).replace(/\s*TL$/, "").replace(/,00$/, ""), re = /\d{1,3}(?:\.\d{3})*(?:,\d{1,2})?(?=\s*(?:TL|₺))/;
  const l = (d.satir || []).filter(y => { const m = String(y).match(re); return m && m[0].replace(/,00$/, "") === f; });
  x.akakceSatir = l;
  // 23.1 (Ana 104, denetçi 1): «kısaltılmamış / kısaltılmadan / kısaltılmayan / özetlenmemiş / kısaltılmış değil» tam metin demektir; aşağıdaki kalıplar olumsuzunu da tuttuğu için bu sözler önce silinir.
  const ol = l.map(y => String(y).replace(/k[ıi]salt[ıi]lma\S*|[öo]zetlenme\S*|(?:k[ıi]salt[ıi]lm[ıi][şs]|[öo]zetlenmi[şs])\s+de[ğg]il\S*/gi, " "));
  const m = ol.length && ol.every(y => KISALTMA_ACIK_SOZ.test(y)) && ol[0].match(/k[ıi]salt[ıi]l\S*|özetlen\S*|ozetlen\S*/i);
  if (m) { x.kisaltmaSozu = m[0].replace(/[^\p{L}]+$/u, ""); x.kisaltmaSozYeri = "Akakçe'de bu fiyatı veren satıcının ürün adında «" + x.kisaltmaSozu + "» yazıyor"; }
}
function akakceIlk(liste) {
  for (const x of liste) { if (x.stokYok) continue; if (!x.linksiz) return x; if (!x.stok) { x.stok = "bilinmiyor"; x.stokNeden = "tek satıcılı kart: Akakçe'de ürün sayfası yok"; } }
  return null;
}
// Bir sitenin sonuç kaydı (süre sınırı dolsa bile o ana kadar doldurulan kısmı rapora girer)
// ---------------------------------------------------------------
function yeniSonuc(k) {
  return { k, yol: "", kutu: "", adres: "", sonUrl: "", baslik: "", engel: "", fiyatSayisi: 0, urunSayisi: 0,
    sonucYazisi: "", sonucSayisi: -1, sonucYok: false, benzer: false, benzerElenen: 0, okunanlar: [],
    ilgililer: [], takimlar: [], baskaOlabilir: [], elenenBaska: [], ilgisizSayisi: 0, ilgisizOzet: "", ilgisizOrnek: [], ilgisizListe: [], kitapDisiSayisi: 0, ekitapSayisi: 0, ekitapElenen: 0, kanitsizSayisi: 0, kanitsizOrnek: [], kanitsizTani: [], suphelSayisi: 0, suphelOrnek: [],
    fiyatsizGizlenen: [], fiyatsizVar: [], fiyatsizBelirsiz: [],
    stokKontrol: [], ozet: null, yapi: null, dom: "", ham: "", hata: "", akakce: null, sure: 0, gezi: [], sayfaHam: "", detayRapor: [], adresDeneme: [], siralaTikla: [], siralamaMenusu: "", sayfalama: "",
    yavas: false, iptal: false, sinir: 0, aramaTuru: "", aramaDenenen: [], acilis: [],
    siteHata: "", hataDeneme: [], hataDenendi: false, bosDenendi: false, siteHataSurdu: false, // 22.39 (Kural 13)
    basZaman: 0, kapsamNeden: "", kapsamSayfa: 1, kapsamSonSayfa: 0, kapsamIstek: 0 }; // 22.33: kapsam satırı
}

// Okunan sayfa verisini sonuç kaydına işler (sayfa gezisinde her yeni sayfadan sonra yeniden çağrılır).
// 22.29: Ana sayfadaki arama kutusu yolu yalnız "sitenin adres ile aramasının çalıştığı KANITLANMADIYSA" denenir.
// Kanıt: sayfa engel yazmıyor, ana sayfaya düşmemiş ve ya "sonuç yok" diyor ya da en az bir ürün okunmuş.
// (Ölçüm 3·7, 19 Kasım 2026: sonuç çıkmayan kitapta bu yol her sitede 11-17 sn ekliyordu.)
// 22.30: Karar işlevi artık "URL" sınıfını kullanmaz. 22.29'da `new URL(...)` vardı; iPad'de (Ölçüm 3·8) ana sayfa yine ziyaret edildi.
// Neden [TAHMİN, iPad'de doğrulanacak]: Scriptable'ın JavaScript ortamında "URL" sınıfı yok; hata yakalanıp yol "" sayıldığı için işlev hep "gerekli" diyordu.
// Bilgisayarda (Node) "URL" olduğu için sahte sayfa sınamaları bunu yakalayamadı. Yol artık düz metin işlemiyle ayrılır.
function adresYolu(u) { const m = String(u || "").match(/^[a-z][a-z0-9+.-]*:\/\/[^\/?#]*([^?#]*)/i); return m ? (m[1] || "/") : ""; } // 22.99 (Scriptable'da URL sınıfı yok)
function anaYolGerekli(son) {
  if (!son) return true;
  if (son.blocked) return true;
  const m = String(son.url || "").match(/^[a-z][a-z0-9+.-]*:\/\/[^\/?#]*([^?#]*)/i);
  const yol = m ? m[1] : "";
  if (yol === "" || yol === "/") return true;
  return !(son.sonucYok || (son.items || []).length > 0);
}
// 22.30: Kararın nedeni rapora yazılır (iPad'de atlama gerçekten çalıştı mı, kanıt olsun diye). Yalnız bilgi; kararı etkilemez.
function anaYolNedeni(son) {
  const gerekli = anaYolGerekli(son);
  if (!son) return "denendi (sayfa verisi yok)";
  const m = String(son.url || "").match(/^[a-z][a-z0-9+.-]*:\/\/[^\/?#]*([^?#]*)/i);
  const yol = m ? (m[1] || "(boş)") : "adres okunamadı: " + String(son.url || "").slice(0, 40);
  const adet = (son.items || []).length;
  const sebep = son.blocked ? "engel yazısı" : (!m || m[1] === "" || m[1] === "/") ? "ana sayfaya düşülmüş ya da adres okunamadı" : son.sonucYok ? "sayfa sonuç yok diyor" : adet ? adet + " ürün okundu" : "ne ürün ne sonuç yok yazısı";
  return (gerekli ? "denendi" : "atlandı") + " (" + sebep + "; sayfa yolu " + yol + ")";
}
function sonucuYaz(r, son, k, sorgu) {
  r.sonUrl = son.url || "";
  r.baslik = son.title || "";
  r.engel = son.blocked || "";
  r.fiyatSayisi = son.priceCount || 0;
  r.urunSayisi = (son.items || []).length;
  r.sonucYazisi = son.sonucYazisi || "";
  r.sonucSayisi = (typeof son.sonucSayisi === "number") ? son.sonucSayisi : -1;
  r.sonucEnAz = !!son.sonucEnAz; // 22.35: "1032+ Ürün" gibi alt sınır
  r.sonucYok = !!son.sonucYok;
  r.kutusuz1 = son.kutusuzFiyat || 0; // 22.96: fiyat kutusu bulunamayan (okunmayan) kart
  r.fiyatsizKart1 = son.fiyatsizKart || 0; // 22.41: ilk sayfadaki fiyatsız kart (kartSay kuralı)
  r.fiyatsizIlgili1 = son.fiyatsizIlgili || null; // 22.42: ilk sayfadaki adı uyan fiyatsız kart (bütün siteler; yalnız sayı)
  r.hazirDegil = son.hazir === false; // 22.34: sayfa bekleme süresi içinde hazır olmadı (yok kararı verilmedi)
  r.hazirSablon = !!son.sablon; r.sablonBakildi = !!son.sablonBakildi; // denetçi D11 // 22.74 (iş 28): sitenin arama betiği çalışmadı (derlenmemiş şablon); kapsam satırında teşhis olarak da yazılır (Kural 19: iPad'de derlenmiş sayfada öznitelik kalmadığı görülmeli)
  r.benzer = !!son.benzerSonuc;
  r.siteHata = (son.siteHata && !ilgiliSayisi(son, sorgu)) ? son.siteHata : ""; // 22.39 (Kural 13): sayfada sitenin hata metni (bu kitabın ilanı varsa sayılmaz: altbilgideki "daha sonra tekrar deneyin" gibi)
  r.kartKap = son.kartKurali || 0;
  r.kartYazarDolu = typeof son.kartYazarDolu === 'number' ? son.kartYazarDolu : -1; r.kartOrnek = son.kartOrnek || null; // 22.49
  r.tani = son.tani || null; // 22.45: okuma anı tanısı (sayfa durumu, metin uzunluğu, kap sayısı)
  r.okunanlar = (son.items || []).slice(0, 5).map(u => duzelt(u.title).slice(0, 45) + " " + ((u.prices || [])[0] || ""));
  if (son.error && String(r.hata).indexOf(son.error) < 0) r.hata = (r.hata ? r.hata + " · " : "") + son.error;
  const sy = sonucuIsle(son, k, sorgu);
  r.ilgililer = sy.ilgililer;
  r.takimlar = sy.takimlar;
  // 22.68 (denetçi D7): adres doğrulamasında aynı sayfadan okunan stok, stok sırası kaydına yazılır (gizlenen "yok" ilan da görünür kalsın)
  try { (r.ilgililer || []).concat(r.takimlar || []).filter(x => x.sayfaStokVardi && !(r.stokKontrol || []).some(z => z.baslik === x.baslik && z.fiyat === x.fiyat && z.durum === x.stok)).forEach(x => (r.stokKontrol = r.stokKontrol || []).push({ baslik: x.baslik, fiyat: x.fiyat, durum: x.stok, neden: x.stokNeden, sayfaFiyat: x.sayfaFiyat || "", sayfaFiyatlari: x.sayfaFiyatlari || "" })); } catch (e) { }
  r.baskaOlabilir = sy.baskaOlabilir || []; // 22.35 (YÖN 2)
  r.elenenBaska = sy.elenenBaska || [];
  r.kitapDisiSayisi = sy.kitapDisiSayisi;
  r.ilgisizSayisi = sy.ilgisizSayisi;
  r.ilgisizOzet = sy.ilgisizOzet;
  r.ilgisizOrnek = sy.ilgisizOrnek;
  r.ilgisizListe = sy.ilgisizListe;
  r.ekitapElenen = sy.ekitapElenen;
  r.benzerElenen = sy.benzerElenen;
  r.kanitsizSayisi = sy.kanitsizSayisi;
  r.tekrarSayisi = sy.tekrarSayisi || 0; r.tekrarOrnek = sy.tekrarOrnek || []; r.ayniBagFarkliFiyat = sy.ayniBagFarkliFiyat || 0; r.reklamKopyasi = sy.reklamKopyasi || 0; // 22.64 · 22.71
  r.kanitsizOrnek = sy.kanitsizOrnek;
  r.kanitsizTani = sy.kanitsizTani || []; // 22.66
  r.suphelSayisi = sy.suphelSayisi;
  r.suphelOrnek = sy.suphelOrnek;
  r.ekitapSayisi = r.ilgililer.filter(x => x.ekitap).length;
  yilGoruldu(r, k, sorgu); // 23.6 2. tur (H38, H39)
  r.sonOkunan = kartMinFiyat((son.items || [])[(son.items || []).length - 1], k); r.yalnizUye = sy.yalnizUye || 0; r.otekiAdlar = sy.otekiAdlar || []; // 23.6 2. tur (H46, H28 izleme)
}
function yilGoruldu(r, k, sorgu) { (r.ilgililer || []).forEach(x => { const y = !x.cilt && parcaYilBul(x.baslik, sorgu); if (y) { if (!YIL_GORULEN.has(y)) YIL_GORULEN.set(y, new Set()); YIL_GORULEN.get(y).add(k.id); } }); }

// ---------------------------------------------------------------
// Bir siteyi sınar (sonuçları "r" kaydına yazar)
// ---------------------------------------------------------------
async function siteyiSina(k, sorgu, r) {
  let son = {}, sonWv = null;
  r.basZaman = Date.now(); // 22.33: sayfa gezme süre bütçesi bundan sayılır
  try {
    // 1. yol: arama adresi
    // Sürüm 22.2: yazar verilmişse önce "ad + yazar" aranır (sonuçlar daralır); bu aramada kitap görünmezse yalnız "ad" aranır (Pandora gibi yazarlı aramayı reddeden siteler için).
    // 22.44 (Ana 61): kurallar.json "yazarAramaYok" olan sitede (Dost Kitabevi, Pandora) "ad + yazar" aranmaz: bu siteler yazarlı aramada
    // hiç sonuç vermiyor (iPad 22.41 ve Mac 27.11 raporlarında Hayvan ve Kefaret'te her seferinde "yalnız ad" tutuldu) ve Dost'ta her arama
    // ≈10–11 sn sunucu bekleyişi demek. Yazar denetimi kart metninden sürer (yazar kartta).
    const aramalar = AKTIF_YAZAR ? (k.yazarAramaYok ? [{ q: sorgu, tur: "yalnız ad" }] : [{ q: sorgu + " " + AKTIF_YAZAR, tur: "ad+yazar" }, { q: sorgu, tur: "yalnız ad" }]) : [{ q: sorgu, tur: "ad" }];
    // 22.69 (Ana 80, motor işi 2): kurallar.json "ciltNumarasizAra" olan sitede (yalnız Dost) numaralı aramada ("İnce Memed 2") önceki aramalar ilgili ilan
    // vermezse aynı ad numarasız ("İnce Memed") bir kez daha aranır; cilt ayıklaması sonucuIsle'de aynen yapılır (öteki ciltler "başka kitap olabilir").
    // Neden: Dost'un kendi araması "İnce Memed 2" için "Kriterlerinize uyan ürün bulunamadı." diyor, "İnce Memed" aramasında "İnce Memed - 2" var
    // [KANITLI Mac curl 6.12.2026: 0 kart ↔ 5 kart; kayıt sinama-kayitlari/dost-ana80]. iPad 22.68'de bu yüzden SONUÇ YOK yazılmıştı (sayfa "complete").
    // Yalnız sorgunun sonu rakamla yazılmış cilt numarasıysa; Roma rakamı ve takım araması kapsam dışı. Öteki siteler değişmez.
    if (k.ciltNumarasizAra && !ARANAN_TAKIM) { const q9 = numarasizSorgu(sorgu); if (q9) aramalar.push({ q: q9, tur: "numarasız ad" }); }
    for (const ar of aramalar) {
      r.aramaDenenen.push(ar.tur);
      for (const kalip of k.url) {
        if (r.iptal) return;
        let wv = yeniSekme(r);
        const adres = adresYap(kalip, ar.q);
        const tY54 = Date.now();
        // 22.94: hafif yol; olmazsa eski yol YENİ sekmede. Eski yol (≈37 sn) ile ana sayfa kutusu (≈44 sn) süre sınırına sığmıyorsa eski yol atlanır, kutuya süre kalır.
        const hz = k.hafifYol ? await hafifYukle(wv, adres, k.hafifYol, r, ar.tur) : null;
        if (r.iptal) return;
        const hzAtla = !!hz && !hz.ok && ((k.sure || SITE_SURE_SINIRI) * 1000) - (Date.now() - r.basZaman) < 82000;
        if (hz && !hz.ok) { try { wv.kapat(); } catch (e) { } hz.yedek = hzAtla ? "eski yola süre kalmadı" : "eski yol denendi"; if (!hzAtla) wv = yeniSekme(r); }
        const yh = hz && hz.ok ? null : hzAtla ? "hafif yol: " + hz.neden : await sayfaYukleOlc(wv, adres, 20000, k.kart && k.kart.kap, r, ar.tur);
        const tB54 = Date.now(); r.olc = r.olc || { yuk: 0, bek: 0, ilk: null }; r.olc.yuk += (tB54 - tY54) / 1000; // 22.54: ölçüm (davranış değişmedi)
        // 22.24: sayfa "cihaz çevrimdışı" hatasıyla açılmadıysa 15 sn beklemek sonuç vermez (sayfa hiç yüklenmedi); bekleme atlanır.
        // Yalnız bu hata türünde; başka her durumda bekleme eskisi gibi.
        let b = (hzAtla || (yh && AG_COVRIMDISI.test(String(yh)))) ? { son: {}, hata: "" } : await sonucBekle(wv, sorgu, 15000, k.tur, r, k.kart, true, "arama sayfası (" + ar.tur + ")");
        r.olc.bek += (Date.now() - tB54) / 1000;
        if (r.iptal) return;
        // 22.39 (Ana 50, Öğrenilen Kural 13): sayfa sitenin HATA metnini yazıyorsa (Sahafta: "Arama servisi geçici olarak kullanılamıyor ·
        // Birkaç saniye sonra tekrar deneyin") AYNI adres yeni sekmede BİR KEZ yeniden denenir (site başına tek yeniden deneme; ısrar yok).
        // Hata sürerse bu sitede başka arama ve ana sayfa yolu denenmez (servis kapalıyken boşa süre); sonuç "SİTE HATA VERDİ".
        // 22.91 (Ana 93) · YAVAŞ İNEN ARAMA SAYFASI: kurallar.json "yuklenmeTekrar" olan sitede (yalnız Dost) bekleme süresi bittiğinde sayfa HÂLÂ
        // YÜKLENİYORSA (belge durumu complete değil, kart kabı 0, ürün 0, "sonuç yok"/engel/hata yazısı yok) AYNI sekme süre sınırı içinde bir kez daha
        // beklenir (sayfa yeniden açılmaz: 2,6 MB'lık iniş baştan başlardı). 22.73'teki sayfa gezme "ikinci bekleme"sinin arama sayfasındaki eşi (Kural 9).
        // Kanıt: iPad 22.90 Dost «Nutuk» 1. tur: sayfa 13. sn'de gelmeye başladı (loading, metin 2434: yalnız başlık/menü), 20+18 sn sonra liste yoktu → 0 ilan;
        // ana sayfa yolu da boş döndü (toplam 80 sn); 2. turda aynı arama 63 ilan. Mac curl 21.12: ilk bayt 9–15 sn, iniş ≈0,6 sn, kartlar HTML'de hep var.
        // Pay: en çok 40 sn ve sitenin süre sınırına 45 sn kalana kadar. Yine yüklenmediyse ana sayfa yolu (aynı sunucu) denenmez. Öteki siteler eskisi gibi.
        if (k.yuklenmeTekrar && !b.yanitsiz && b.son && !b.son.siteHata && yuklenmediMi(b.son) && !r.iptal) {
          const ilkT = b.son.tani || {}, gecenSn = Math.round((Date.now() - tY54) / 1000);
          const pay = Math.min(AYAR.aramaGecMs || 40000, ((((k.sure || SITE_SURE_SINIRI) * 1000) - (Date.now() - r.basZaman)) - 45000));
          const t0 = Date.now();
          const b2 = pay >= 5000 ? await sonucBekle(wv, sorgu, pay, k.tur, r, k.kart, false, "arama sayfası (" + ar.tur + ", ikinci bekleme)") : null;
          if (r.iptal) return;
          const n2 = b2 ? ((b2.son && b2.son.items) || []).length : 0, s2 = Math.round((Date.now() - t0) / 1000);
          r.gecArama = (r.gecArama || []).concat(ar.tur + ": " + gecenSn + " sn sonra hâlâ yükleniyordu (durum " + (ilkT.rs || "?") + ", kart kabı 0, metin " + ilkT.uz + " harf); " +
            (b2 ? s2 + " sn daha beklendi → " + n2 + " ürün" + (n2 ? "" : " (durum " + (((b2.son || {}).tani || {}).rs || "?") + ")") : "süre payı kalmadı, ikinci bekleme yapılmadı"));
          if (b2) { b = b2; if (!n2 && yuklenmediMi(b2.son)) r.yukTekrarSurdu = true; } else r.yukTekrarSurdu = true;
        }
        let yukHata = yh || ""; // 23.3: tutulan sayfanın yükleme hatası (yarım inmiş olabilir)
        const bosAdayi = !!(b.son && !b.son.siteHata && bosCevapMi(b.son)); // 22.84: boş cevabın kendi yeniden deneme hakkı var (site hatası hakkını tüketmez)
        const kalanSn = (((k.sure || SITE_SURE_SINIRI) * 1000) - (Date.now() - r.basZaman)) / 1000;
        if (b.son && (b.son.siteHata || bosAdayi) && !ilgiliSayisi(b.son, sorgu) && (bosAdayi ? (!r.bosDenendi && kalanSn >= 45) : !r.hataDenendi)) {
          if (bosAdayi) r.bosDenendi = true; else r.hataDenendi = true;
          const t0 = Date.now();
          r.hataDeneme.push("1. deneme (" + ar.tur + "): " + (b.son.siteHata ? "\"" + String(b.son.siteHata).slice(0, 90) + "\"" + (b.son.guvTani ? " [tanı: " + String(b.son.guvTani).slice(0, 200) + "]" : "") : "sayfa tamamlandı ama boş (metin 0; 22.83 yeniden deneme)"));
          await bekle(k.hataTekrarMs ? Math.min(k.hataTekrarMs, Math.max(3000, (kalanSn - 40) * 1000)) : (AYAR.hataTekrarMs || 3000)); // 22.88: yalnız site kuralında hataTekrarMs olan sitede (Hepsiburada) daha uzun; kalan süre sınırı aşılmasın; öteki siteler eskisi gibi 3 sn
          if (r.iptal) return;
          const wvT = yeniSekme(r);
          const yhT = await sayfaYukle(wvT, adres, 20000);
          const bT = (yhT && AG_COVRIMDISI.test(String(yhT))) ? { son: {}, hata: yhT } : await sonucBekle(wvT, sorgu, 15000, k.tur, r, k.kart);
          if (r.iptal) return;
          const sn = Math.round((Date.now() - t0) / 1000);
          if (bT.son && (bT.son.siteHata || bosCevapMi(bT.son)) && !ilgiliSayisi(bT.son, sorgu)) {
            if (bT.son.siteHata) r.siteHataSurdu = true;
            r.hataDeneme.push("2. deneme (" + sn + " sn sonra): " + (bT.son.siteHata ? "hata sürüyor" + (bT.son.guvTani ? " [tanı: " + String(bT.son.guvTani).slice(0, 200) + "]" : "") : "sayfa yine boş"));
          } else {
            r.hataDeneme.push("2. deneme (" + sn + " sn sonra): hata kalktı · " + ((bT.son && bT.son.items) || []).length + " ürün" + (bT.son && bT.son.sonucYok ? " · sayfa sonuç yok diyor" : "") + (yhT ? " · hata: " + String(yhT).slice(0, 60) : ""));
            b = bT; wv = wvT; yukHata = yhT || "";
          }
        }
        if (KARAR.K8 && b.son && b.son.blocked) r.k8Engel = true; // 23.4 (K8): bu aramada engel görüldü (sonra süre dolsa da bilinsin; yeniden denenmez)
        if (r.k8Deneme && b.son && (b.son.blocked || b.son.siteHata || K8_ROBOT.test(String(b.son.title || "")))) { r.engel = b.son.blocked || (b.son.siteHata ? "" : "robot sayfası"); r.siteHata = b.son.siteHata || ""; return; } // 23.4 (K8): yeniden denemede engel ya da hata görülürse site hemen bırakılır; başka arama ve ana sayfa istenmez
        // 22.44 (Ana 61): sayfa açılış süresi (sitenin sunucusu mu, bağlantı mı ayrılsın diye): tarayıcının kendi ölçümü (ilk bayt, yüklenme)
        if (b.yanitsiz) r.acilis.push({ tur: ar.tur, ilkBayt: -1, yuk: -1, hata: "sayfa yanıt vermedi" }); // 22.72: yanıtsız sayfaya ölçüm sorulmaz (dönmez)
        else if (hz) r.acilis.push({ tur: ar.tur, ilkBayt: hz.o ? hz.o.ilk : -1, yuk: hz.ok ? hz.o.indi + hz.o.kur : -1, hata: hz.ok ? "" : "hafif yol olmadı" }); // 22.94: tarayıcının ölçümü boş adrese ait olurdu
        else try { const ac = await Promise.race([Promise.resolve().then(() => wv.calistir("(function(){try{var n=performance.getEntriesByType('navigation')[0];return n?{b:Math.round(n.responseStart),y:Math.round(n.loadEventEnd||n.domContentLoadedEventEnd||0)||-2}:null}catch(e){return null}})()")), bekle(k.acilisOlcMs || 3000).then(() => null)]); /* 22.91: "acilisOlcMs" (yalnız Dost 8000): 2,6 MB sayfa 3 sn içinde yanıt vermeyince ölçüm yok yazılıyordu */ if (ac) r.acilis.push({ tur: ar.tur, ilkBayt: ac.b, yuk: ac.y, hata: yh ? String(yh).slice(0, 40) : "" }); else r.acilis.push({ tur: ar.tur, ilkBayt: -1, yuk: -1, hata: yh ? String(yh).slice(0, 40) : "ölçüm yok" }); } catch (e) { r.acilis.push({ tur: ar.tur, ilkBayt: -1, yuk: -1, hata: "ölçüm hatası" }); }
        // 22.99 (Ana 102) · ANA SAYFAYA YÖNLENEN ARAMA ADRESİ sonuç sayfası değildir (kurallar.json "anaYol", yalnız Kitapseç): vitrindeki ürünler ilan, boşluğu "yüklenmedi" sayılmaz.
        // Kanıt [KANITLI Mac curl 24.12.2026]: /Arama/index.php?a=… artık /mobil/ ana sayfasına yönleniyor.
        const anaDustu = !!(k.anaYol && b.son && new RegExp(k.anaYol).test(adresYolu(b.son.url)) && !new RegExp(k.anaYol).test(adresYolu(adres)));
        if (anaDustu) { r.anaYonlenen = (r.anaYonlenen || []).concat(adresYolu(adres)); b = { son: Object.assign({}, b.son, { items: [], priceCount: 0, sonucYok: false, fiyatsiz: [] }), hata: "arama adresi ana sayfaya yönlendi", yanitsiz: false }; }
        // 22.23: GENİŞ aramada (yalnız ad) sayfanın kendisi "sonuç yok" diyorsa not edilir (aşağıda yalnız hiç ürün okunamadıysa kullanılır).
        if (ar.tur === "yalnız ad" && b.son && b.son.sonucYok && !b.son.blocked && !(b.son.sonucSayisi > 0) && !(b.son.items || []).length) r.genisYok = { tur: ar.tur, adres: adres };
        // 22.44 (Ana 61, Dost): GENİŞ arama sayfası ürün de "sonuç yok" yazısı da vermediyse (yüklenmedi / süre içinde liste gelmedi) not edilir:
        // dar aramanın "yok"u kitabın sitede olmadığını KANITLAMAZ (iPad 22.43 Dost Hayvan: dar arama "yok", geniş sayfa gelmedi → SONUÇ YOK yazılmıştı).
        // 23.4 (denetçi D2, E1): engel, site hatası, hazır olmayan ve yarım inen geniş sayfa da kanıt değildir (genisDurumu). İki adresli sitede (Kitapseç) bir adres bütünüyle yüklendiyse öteki adresin yönlenmesi sayılmaz (23.3 denetçi D1).
        if (ar.tur === "yalnız ad") {
          const gd = genisDurumu(b.son, yh || b.hata, yukHata, k);
          if (gd && !r.genisYok && !(r.genisYuklenmedi && r.genisYuklenmedi.tur === "yarim")) r.genisYuklenmedi = gd;
          if (!gd && ((b.son && b.son.items) || []).length) r.genisYuklendi = true;
        }
        // 22.69: numarasız arama sayfası ürün de "sonuç yok" yazısı da vermediyse numaralı aramanın "yok"u kanıt değildir (BİLİNMİYOR); "yok" dediyse SONUÇ YOK kalır.
        if (ar.tur === "numarasız ad") {
          if (b.son) b.son.numarasizSayfa = true;
          r.numarasizDenendi = { q: ar.q, urun: ((b.son && b.son.items) || []).length, yok: !!(b.son && b.son.sonucYok) };
          // denetçi O1: engel ya da site hatası da "yüklenmedi" gibi sayılır (numaralı sayfanın "yok"u kanıt değildir → BİLİNMİYOR; Kural 13)
          if (!((b.son && b.son.items) || []).length && !(b.son && b.son.sonucYok && !b.son.blocked && !b.son.siteHata)) r.numarasizYuklenmedi = { numarasiz: true, hata: String((b.son && b.son.blocked) ? "engel" : (b.son && b.son.siteHata) ? "site hatası: " + b.son.siteHata : (yh || b.hata || "ürün 0, 'sonuç yok' yazısı yok")).slice(0, 80) };
          // denetçi D: ilgili ilan vermeyen numarasız sayfa tutulmaz (rapor SONUÇ YOK yerine GÖRÜNMÜYOR demesin)
          if (!ilgiliSayisi(b.son, sorgu)) { if (ilgiliSayisi(son, sorgu)) break; continue; }
        }
        // 22.44 (Ana 61, P3 Letgo): iki aramada ilgili ilan sayısı EŞİTSE daha çok ilan okunan sayfa tutulur (sonuç yok diyen ya da engelli sayfa hariç).
        // Letgo «Kefaret Ian McEwan»: dar arama 1 ilan (başka kitap), geniş arama 11 ilan; motor ilk sayfayı tutup "ilan ayrılamadı / ÇALIŞMADI" yazıyordu.
        const esitDahaCok = r.adres && ilgiliSayisi(b.son, sorgu) === ilgiliSayisi(son, sorgu) && b.son && !b.son.sonucYok && !b.son.blocked && ((b.son.items || []).length > (son.items || []).length);
        if (!r.adres || ilgiliSayisi(b.son, sorgu) > ilgiliSayisi(son, sorgu) || (!son.priceCount && b.son.priceCount) || esitDahaCok) {
          son = b.son; sonWv = b.yanitsiz ? null : wv; r.yukHata = yukHata; r.adres = adres; r.yol = "adres"; r.hata = yh || b.hata || ""; r.aramaTuru = ar.tur; r.aramaQ = ar.q; // 22.63: ucuz uç kalıbı (ucuzUcKalip) aynı sözcükle kurulsun
        }
        if (ilgiliSayisi(son, sorgu)) break;
        if (r.siteHataSurdu) break; // 22.39
        // 22.99: bu aramada sitenin kendisi "sonuç yok" dediyse aynı arama ikinci adresle yinelenmez (iki adresli tek site Kitapseç; ikinci adres 90 raporun hiçbirinde sonuç vermedi, ≈42 sn bekletiyordu)
        if (b.son && b.son.sonucYok && !b.son.blocked && !b.son.siteHata && !(b.son.items || []).length) break;
      }
      if (ilgiliSayisi(son, sorgu)) break;
      if (r.siteHataSurdu) break; // 22.39: servis hata verirken "yalnız ad" araması da aynı servise gider
      // 22.35 (Ana 45, S-e): sitenin kodu hiç devreye girmediyse (Sahafta "hazırReact" kuralı) ikinci arama da aynı koda dayanır: denenmez.
      // iPad'de sayfa hiç hazır olmazsa iki arama ≈36 sn sürüyordu; sonuç yine "SAYFA HAZIR OLMADI · BİLİNMİYOR" kalır.
      if (k.hazirReact && son && son.hazir === false) { r.hazirAtlandi = true; break; }
    }
    // 22.41 (Ana 52) · YEDEK YOL: arama servisi hata vermeyi sürdürürse (Sahafta: arama.sahafta.com 21.11 14:50'den beri yanıt vermiyor) ve yazar
    // girilmişse sitenin kendi YAZAR SAYFASI okunur (kurallar.json "yazarYedek"). Yazar sayfası arama servisini kullanmaz, sunucudan gelir
    // [KANITLI Mac 22.11.2026: /yazar/george-orwell "11 kitap" 11 kart, Hayvan Çiftliği 2 eser]. Yalnız bu yazar adının sayfası okunur
    // (başka yazımlar kapsanmaz) → kapsam hep EKSİK OLABİLİR. Bu kitap yazar sayfasında yoksa ya da sayfa bulunamazsa sonuç SİTE HATA VERDİ kalır.
    if (r.siteHataSurdu && AKTIF_YAZAR && k.yazarYedek && !r.iptal) {
      const yAdres = String(k.yazarYedek).replace("{yazar}", yazarAdresSozu(AKTIF_YAZAR));
      const wvY = yeniSekme(r);
      const yhY = await sayfaYukle(wvY, yAdres, 15000);
      let y = null;
      for (let i = 0; i < 10 && !r.iptal; i++) {
        await bekle(800);
        try { y = await wvY.calistir("(" + yazarSayfasiOku.toString() + ")()"); } catch (e) { y = { hata: String(e) }; }
        if (y && (y.bulunamadi || (y.items || []).length)) break;
      }
      const yol = "yazar sayfası " + yAdres.replace(/^https?:\/\/[^\/]+/, "");
      if (y && y.bulunamadi) r.yedekYol = yol + ": sitede bu adla yazar sayfası yok";
      else if (!y || !(y.items || []).length) r.yedekYol = yol + ": okunamadı" + (yhY ? " · " + String(yhY).slice(0, 50) : "") + (y && y.hata ? " · " + String(y.hata).slice(0, 50) : "");
      else {
        const yS = { title: y.title || "", url: y.url || yAdres, blocked: "", priceCount: y.items.length, sonucYazisi: y.sayiYazi || "", sonucSayisi: typeof y.sayi === "number" ? y.sayi : -1, sonucYok: false, benzerSonuc: false, items: y.items };
        const ilgiliY = ilgiliSayisi(yS, sorgu);
        r.yedekYol = yol + " (" + (y.sayiYazi || y.items.length + " kitap") + "; arama servisi hata verdiği için)" + (ilgiliY ? "" : ": bu kitap bu yazar sayfasında yok");
        if (ilgiliY) { son = yS; sonWv = wvY; r.adres = yAdres; r.yol = "yazar sayfası (yedek)"; r.aramaTuru = "yazar sayfası"; r.aramaQ = ""; } // 22.63 denetçi (6): ucuz uç kalıbı eski sözcükle kurulmasın
      }
      r.gezi.push("yedek yol: " + r.yedekYol);
    }
    sonucuYaz(r, son, k, sorgu);
    // 2. yol: ana sayfadaki arama kutusu (adı eşleşen fiyatsız kart bulunduysa gerekmez)
    // 22.34: sayfa hiç hazır olmadıysa (sitenin kodu çalışmadı) ana sayfa yolu da aynı koda dayanır; denenmez (bulut taklidi: 58 sn → boşa).
    const anaAday = !r.iptal && !ilgiliSayisi(son, sorgu) && k.ana && !(son.fiyatsiz || []).length && son.hazir !== false && !r.siteHataSurdu && !r.yukTekrarSurdu; // 22.91: Dost arama sayfası ikinci beklemede de yüklenmediyse ana sayfa yolu (aynı sunucu) denenmez
    if (anaAday) r.anaYolKarar = anaYolNedeni(son);
    if (anaAday && anaYolGerekli(son)) {
      const wv2 = yeniSekme(r);
      await sayfaYukle(wv2, k.ana, 20000);
      await bekle(2000);
      let durum = "";
      try { durum = await wv2.calistir("(" + aramaKutusunaYaz.toString() + ")(" + JSON.stringify(sorgu) + ")"); } catch (e) { durum = "hata: " + e; }
      r.kutu = String(durum || "");
      if (!r.iptal && durum && String(durum).indexOf("hata") < 0 && durum !== "kutu-yok") {
        await bekle(1500);
        const b2 = await sonucBekle(wv2, sorgu, 16000, k.tur, r, k.kart);
        if (!r.iptal && ilgiliSayisi(b2.son, sorgu) > ilgiliSayisi(son, sorgu)) {
          son = b2.son; sonWv = b2.yanitsiz ? null : wv2; r.yukHata = ""; r.yol = "arama kutusu"; r.hata = b2.hata || ""; r.kutuKurtardi = Math.round((Date.now() - r.basZaman) / 1000); // 22.93: yalnız rapor
          sonucuYaz(r, son, k, sorgu);
        }
      }
    }
  } catch (e) { r.hata = String(e); }
  if (r.iptal) return;

  // 22.35 (Ana 45, K9) · KAYDIRARAK OKUMA (kurallar.json "kaydirOku": en çok kaç kaydırma). Aynı arama sayfası aşağı kaydırılır; sayfa yeni
  // kart yüklerse onlar da okunur (yeni ilan = aynı aramanın sonucu; başka adres açılmaz, tahmin yok). Yeni kart gelmezse durur. Sonuç rapora yazılır.
  try {
    if (k.kaydirOku && sonWv && (son.items || []).length && !son.benzerSonuc && !r.iptal) {
      const ilkSay = (son.items || []).length;
      for (let i = 0; i < k.kaydirOku; i++) {
        if (r.iptal || Date.now() - r.basZaman > (AYAR.sayfaSure || 40) * 1000) break;
        try { await sonWv.calistir("(function(){try{window.scrollTo(0,document.body.scrollHeight);}catch(e){}return 1;})()"); } catch (e) { break; }
        await bekle(2000);
        let y = null;
        try { y = await sonWv.calistir(aramaJS(sorgu, k.tur, k.kart, ekKural(k))); } catch (e) { y = null; }
        const varK = new Set((son.items || []).map(u => urunAnahtari(u)));
        const ekK = ((y && y.items) || []).filter(u => !varK.has(urunAnahtari(u)));
        r.gezi.push("kaydırma " + (i + 1) + ": " + ((y && y.items) || []).length + " ürün, " + ekK.length + " yeni");
        if (!ekK.length) break;
        son.items = (son.items || []).concat(ekK);
        if (y && typeof y.sonucSayisi === "number" && y.sonucSayisi > 0) { son.sonucSayisi = y.sonucSayisi; son.sonucYazisi = y.sonucYazisi; }
      }
      r.kaydirma = ilkSay + " → " + (son.items || []).length + " ürün";
      sonucuYaz(r, son, k, sorgu);
    }
  } catch (e) { r.gezi.push("kaydırma hatası: " + e); }
  if (r.iptal) return;

  // 22.33 (Ana 42) · SONUNA KADAR OKUMA. kurallar.json'da "sayfaBag" (sayfa bağlantısının düzenli ifadesi, (\d+) = sayfa no) olan sitede
  // (Nadir ve Kitantik hariç; onların kuralı değişmedi) bu kitap ilk sayfada görünse de sonraki sayfalar okunur. Sonraki sayfanın adresi
  // SAYFADAKİ GERÇEK BAĞLANTIDAN alınır (tahmin edilmez); bağlantı yoksa ve site okunandan çok sonuç yazıyorsa "sayfaEk" şablonuyla kurulur.
  // 22.60 (Ana 67): ucuz uç sayfası sayfalamadan ÖNCE toplanır (yalnız ucuzUcEk + teşhis olmayan sitede; ilanlar kenarda, sayfalamadan sonra eklenir)
  // 22.64 (Ana 71): ucuz uç okumasının süresi ölçülür; sayfa gezme bütçesine (sayfaSure) bu süre eklenir, en çok AYAR.ucuzUcKrediUst (20 sn).
  // Neden: iPad 22.63 Kürk Hepsiburada ana listeden okunan 251 → 208 (ucuz uç bütçenin saatinden yiyordu) [KANITLI kod + iPad raporu].
  // Üst sınır, sitenin 90 sn süre sınırına yaklaşmasın diye (Hepsiburada 22.63'te 57/59 sn).
  if (k.ucuzUcEk && !k.ucuzUcTeshis && sonWv && !r.iptal) { const tU = Date.now(); try { await ucuzUcOku(k, sorgu, r, son, "topla"); } catch (e) { r.ucuzUc = { sayfa: 0, neden: "hata: " + String(e).slice(0, 60) }; } r.ucuzUcMs = Date.now() - tU; }
  if (r.iptal) return;
  // Durma: son sayfa / yeni ilan yok / ilk ENGEL (ısrar yok) / istek sınırı (sayfaUst, varsayılan 12 ek sayfa) / süre bütçesi
  // (sayfaSure, sitenin başından itibaren 40 sn: site 90 sn sınırına çarpıp ilk sayfada bulunanlar "yavaş" sayılmasın).
  // Sayfalar arasında yavaş başlayan aralık (sayfaAralik: 2 → 1,5 → 1 → 0,8 sn). Her sitede kapsam satırı: okunan / sitenin yazdığı / durma nedeni.
  try {
    // 22.35 (Ana 45): "sayfaEkSurekli" olan sitede (Trendyol &pi, n11 &pg, Pandora &page, BKM &ps; iPad/bulut kanıtı kurallar.json notlarında)
    // sonraki sayfa, sayfada bağlantı ya da sitenin yazdığı sayı olmasa da sayfa ekiyle açılır; boş sayfa, yeni ilan gelmemesi ya da
    // iki ardışık sayfada ilgili ilan gelmemesi durdurur. YÖN KARARI 1 (Fatih, 21.11 09:03), 2. yol: BÜTÜN sitelerde iki ardışık sayfada
    // bu kitapla ilgili yeni ilan yoksa o sitede durulur.
    // 22.99 (Ana 102): 1. sayfada sitenin kendisi "sonuç yok" diyor ve bu kitabın ilanı yoksa kartlar öneridir; öneri sayfaları gezilmez. Kural 39 sayımı [iPad, 90 rapor, 1.187 site satırı]:
    // SONUÇ YOK yazılan 66 aramanın hiçbirinde sonraki sayfalardan ilgili ilan çıkmadı. İlgili ilan varsa ya da site "yok" yazmıyorsa (Trendyol dolgu listesi) gezme aynen sürer.
    const yokOneri = !!son.sonucYok && !son.siteHata && (son.items || []).length > 0 && !ilgiliSayisi(son, sorgu);
    if (yokOneri) { r.oneriGezilmedi = true; r.kapsamNeden = "site sonuç yok yazıyor, öneri sayfaları gezilmedi"; }
    if ((k.sayfaBag || k.sayfaEkSurekli) && !k.sayfaGez && sonWv && (son.items || []).length && !son.benzerSonuc && !yokOneri && !r.iptal) {
      const ust = k.sayfaUst || AYAR.sayfaUst || 12, aralik = AYAR.sayfaAralik || [2000, 1500, 1000, 800];
      // 22.64: sitenin kendi bütçesi (k.sayfaSure, yalnız Kitapyurdu) + ucuz uç süresi; denetçi (Ana 71): toplam, sitenin süre sınırından 35 sn önce biter
      // (bütçenin son anında açılan iki sayfa 20 sn yükleme + 10 sn bekleme alabilir; stok sırasına süre kalsın). 90 sn sınırda en çok 55 sn.
      const butceTavan = ((k.sure || SITE_SURE_SINIRI) - 35) * 1000, butceTaban = (k.sayfaSure || AYAR.sayfaSure || 40) * 1000;
      const ucuzKredi = Math.max(0, Math.min(r.ucuzUcMs || 0, (AYAR.ucuzUcKrediUst || 20) * 1000, butceTavan - butceTaban));
      // 22.94: ilk aramada sonuç vermeyen hafif yolun süresi bütçeye eklenir (tavanı aşmadan): ana sayfa kutusu ilanı bulduğunda 2.–3. sayfaya da süre kalsın.
      const hafifKredi = (r.hafif || []).reduce((t, z) => t + (z.ok ? 0 : z.sn * 1000), 0);
      let butce = hafifKredi ? Math.max(butceTaban + ucuzKredi, Math.min(butceTavan, butceTaban + ucuzKredi + hafifKredi)) : butceTaban + ucuzKredi; // 22.91: tekrar sayfası yeniden okununca süresi bütçeye eklenir (tavanı aşmadan)
      const tekrarYenilenen = new Set(), ilkSayfa = new Map(), sayfaAdres = { 1: r.adres }; // 22.91: ilanın ilk görüldüğü sayfa · sayfa adresleri · her kaynak sayfa en çok bir kez yeniden istenir
      (son.items || []).forEach(u => ilkSayfa.set(urunAnahtari(u), 1));
      let bag = null;
      if (k.sayfaBag) { try { bag = await sonWv.calistir("(" + sayfaBaglari.toString() + ")(" + JSON.stringify(k.sayfaBag) + ")"); } catch (e) { bag = null; } }
      const sayfaBoyu = (son.items || []).length + (k.kartSayTam ? r.fiyatsizKart1 || 0 : 0), surekli = !!k.sayfaEkSurekli;
      r.kapsamSonSayfa = (bag && bag.enBuyuk) || (surekli ? 0 : 1); // sayfa ekiyle okunan sitede son sayfa bilinmez (boş sayfa görülmeden TAM yazılmaz)
      // 22.44 (Ana 61): sayfalama kutusunda yazan son sayfa numarası (BKM "1 2 … 7"); okunan sayfa bundan azsa kapsam TAM yazılmaz
      if (k.sonSayfaSec) { const ns = await sayfaNoBekle(sonWv, k.sonSayfaSec, AYAR.sayfaNoMs || 6000); if (ns > 0) { r.siteSonSayfa = ns; if (ns > r.kapsamSonSayfa) r.kapsamSonSayfa = ns; } }
      // 22.44 (Ana 61): sayfa eki (sayfaEk) 2. sayfada yeni ilan vermezse BİR KEZ yedek eke (sayfaEkYedek) geçilir. BKM: yapay zekâ araması
      // açıkken &ai_page={n}, kapalıyken (site 32'lik eski listeye döner, &ai_search_result=0) &ps={n} çalışıyor [KANITLI Mac Chromium 27.11.2026].
      let ekSablon = k.sayfaEk, yedekKullanildi = false;
      // 22.95: sitenin yazdığı sayıyla karşılaştırmada, sayıya dahil olan fiyatsız kartlar da (kartSay) sayılır; liste bitmişken bir sayfa daha istenmesin.
      // Yalnız "kartSayTam" olan sitede (Kitapyurdu): Pandora'nın eski yolunda liste bitmeden sayı dolabiliyor, orada eski güvence (iki ardışık ilgisiz / boş sayfa) sürer (ana72 pdHepFiyatsiz).
      const fzGorulenler = () => k.kartSayTam ? (r.fiyatsizKart1 || 0) + (r.fiyatsizKartEk || 0) + bekleyenFz : 0;
      let ilgiliCikti = false, neden = "", istek = 0, ilgisizArdisik = 0, bekleyen = [], bekleyenSon = 0, bekleyenFz = 0, oncekiHam = (son.items || []).length; // 22.99: önceki sayfadaki ham kart sayısı
      const oncekiDolu = () => sayfaBoyu >= 10 && oncekiHam >= Math.floor(sayfaBoyu * 0.9); // kayıtlı Hepsiburada raporlarında dolu sayfa 34–36 kart
      const fzGoruldu = new Set(son.fiyatsizHref || []); // 22.65 (Ana 72, denetçi 5): yalnız fiyatsız kartlı sayfalarda aynı kart iki kez sayılmasın
      // 22.96 (Ana 98, denetçi 4): önceki sayfada sayılan fiyatsız kart yinelenince yeniden sayılıyor, toplam şişip yanlış TAM yazılıyordu (Kitapyurdu)
      const fzIlkKez = o => { if (!o.fiyatsizHref) return o.fiyatsizKart || 0; let n = Math.max(0, (o.fiyatsizKart || 0) - o.fiyatsizHref.length); o.fiyatsizHref.forEach(h => { if (!fzGoruldu.has(h)) { fzGoruldu.add(h); n++; } }); return n; };
      // 22.34 (Ana 43) · İKİLİ AÇMA: sonraki iki sayfanın GERÇEK bağlantısı sayfada görünüyorsa ikisi birlikte açılır (sayfaParalel, varsayılan 2;
      // sitenin kuralı 1 diyebilir: Amazon). Şablonla (sayfaEk) kurulan adres tek açılır. Durma kuralları aynı: ilk ENGEL, yeni ilan yok,
      // istek sınırı, süre bütçesi. Sonuçlar sayfa sırasıyla işlenir; bir sayfa durdurursa sonrakinin ilanları alınmaz.
      const paralel = Math.max(1, k.sayfaParalel || AYAR.sayfaParalel || 1);
      // 22.95: toplu okuma; tamamı ilk sayfadaysa gerekmez, olmazsa (false) aşağıdaki eski yol sürer. Bütçe: sitenin süre sınırından 35 sn önce biter.
      const ilkGor = (son.items || []).length + (k.kartSay ? r.fiyatsizKart1 || 0 : 0);
      // 23.2 (KARAR Fatih 24.12.2026, kartta seçti; Claude'un önerisi) · "ilgiliYokDur": 1 (yalnız D&R): 1. sayfada bu kitabın ilanı HİÇ yoksa 1 sayfa daha bakılır; orada da yoksa durulur. İlgili ilan varsa sonuna kadar okunur.
      // Kural 39 sayımı: depodaki 78 D&R aramasının 6'sında 1. sayfada ilgili 0'dı, hiçbirinde sonraki sayfalardan ilgili ilan çıkmadı (Carina: 9 sayfa, 57 sn boşa).
      const ilgiliYok = k.ilgiliYokDur > 0 && !ilgiliSayisi(son, sorgu) ? k.ilgiliYokDur : 0, topluMs = () => Math.max(8000, butceTavan - (Date.now() - r.basZaman));
      const yokDurYaz = () => { r.kapsamNeden = "ilk " + (1 + ilgiliYok) + " sayfada ilgili ilan yok, kalan sayfalara bakılmadı"; r.ilgisizDurdu = true; };
      let topluTamam = k.toplu && !(son.sonucSayisi > 0 && !son.sonucEnAz && ilkGor >= son.sonucSayisi) && await topluOku(k, sorgu, r, son, sonWv, topluMs(), ilgiliYok ? 1 + ilgiliYok : 0);
      if (r.iptal) return;
      if (topluTamam && ilgiliYok && r.toplu.o && r.toplu.o.d === "ust") {
        if (!ilgiliSayisi(son, sorgu)) yokDurYaz();
        else { r.sayfaHamEk = r.sayfaTekrarEk = 0; topluTamam = await topluOku(k, sorgu, r, son, sonWv, topluMs()); } // 2. sayfada çıktı: baştan, sonuna kadar
        if (r.iptal) return;
      }
      // 22.97 (KARAR Fatih 23.12.2026 06:05) · "sonSayfayaKadar" (D&R): sitenin son sayfası biliniyorsa oraya kadar okunur (ilgisiz sayfa durdurmaz), ötesi HİÇ istenmez.
      // Neden: 22.96 iPad Nutuk'ta 5–8. sayfalarda 13 ilgili ilan vardı; son sayfadan sonraki 9. sayfanın ilgisiz 17 ürünü sayılıp "298/296 TAM" yazıldı.
      const sonNoBul = () => !k.sonSayfayaKadar ? 0 : Math.max((bag && bag.enBuyuk) || 0, r.kapsamSonSayfa || 0) > 1 ? Math.max((bag && bag.enBuyuk) || 0, r.kapsamSonSayfa || 0) : (son.sonucSayisi > 0 && !son.sonucEnAz && sayfaBoyu > 0 ? Math.ceil(son.sonucSayisi / sayfaBoyu) : 0);
      for (let no = 2; !topluTamam;) {
        if (r.iptal) return;
        const sonNo = sonNoBul();
        if (sonNo && no > sonNo) { neden = "son sayfa (" + sonNo + ")"; break; }
        const okunan = (son.items || []).length + bekleyen.length + fzGorulenler();
        const href = bag && bag.baglar && bag.baglar[no];
        let adres = href || "";
        if (!adres && ekSablon && r.adres && (son.sonucSayisi > okunan || (surekli && !(son.sonucSayisi > 0 && !son.sonucEnAz && okunan >= son.sonucSayisi)))) adres = r.adres + ekSablon.replace("{n}", no);
        if (son.sonucSayisi > 0 && !son.sonucEnAz && okunan >= son.sonucSayisi) { neden = "sitenin yazdığı kadar okundu"; break; }
        // 22.99: site daha büyük bir son sayfa gösterirken sonraki sayfanın bağlantısı yoksa liste bitmiş SAYILMAZ ("sayfa 3 / 7 · TAM" yazılabiliyordu)
        // 23.1 (Ana 104, denetçi 5; Kural 27): kurallar.json "ilkSayfaDolu" (yalnız Halk: sayfada 20 kart). İlk sayfa dolu, ama sitenin sayısı ve sonraki sayfanın bağlantısı okunamadıysa liste bitmiş sayılmaz.
        if (!adres && no === 2 && k.ilkSayfaDolu && !(son.sonucSayisi > 0) && Math.max(sayfaBoyu, son.kartKurali || 0) >= k.ilkSayfaDolu) { neden = "ilk sayfa dolu (" + Math.max(sayfaBoyu, son.kartKurali || 0) + " kart) ama sonuç sayısı ve sayfa bağlantısı okunamadı · BİLİNMİYOR"; break; }
        if (!adres) { neden = (r.kapsamSonSayfa || 0) >= no ? "sayfa " + no + " bağlantısı bulunamadı ama site " + r.kapsamSonSayfa + " sayfa gösteriyor · BİLİNMİYOR" : no === 2 ? "tek sayfa (sayfa bağlantısı yok)" : "son sayfa (" + (no - 1) + ")"; break; }
        if (istek >= ust) { neden = "istek sınırı (" + ust + " ek sayfa)"; break; }
        if (Date.now() - r.basZaman > butce) { neden = "süre bütçesi (" + Math.round(butce / 1000) + " sn" + (ucuzKredi ? "; ucuz uç için +" + Math.round(ucuzKredi / 1000) + " sn eklendi" : "") + ")"; break; }
        const isler = [{ no, adres, sablon: !href }];
        for (let e = 1; e < paralel && istek + isler.length < ust && !(sonNo && no + e > sonNo); e++) {
          // ikinci sayfa: gerçek bağlantıyla; yoksa sitenin kanıtlı sayfa eki (sayfaEk) ile, ama yalnız sitenin SAYFADA gösterdiği son sayfayı aşmadan
          let h2 = bag && bag.baglar && bag.baglar[no + e], sab2 = false;
          if (!h2 && ekSablon && r.adres && no + e <= (r.kapsamSonSayfa || 0)) { h2 = r.adres + ekSablon.replace("{n}", no + e); sab2 = true; }
          // 22.35: sürekli sayfa ekli sitede ikinci sayfa da açılır, ama yalnız en az iki sayfalık ilan kaldığı biliniyorsa ya da sayı bilinmiyorsa
          if (!h2 && surekli && ekSablon && r.adres && (son.sonucSayisi < 0 || son.sonucEnAz || son.sonucSayisi - okunan > sayfaBoyu)) { h2 = r.adres + ekSablon.replace("{n}", no + e); sab2 = true; }
          if (!h2) break;
          isler.push({ no: no + e, adres: h2, sablon: sab2 });
        }
        await bekle(aralik[Math.min(istek, aralik.length - 1)]);
        if (r.iptal) return;
        istek += isler.length;
        const okumalar = await Promise.all(isler.map(async is => {
          let wvS = yeniSekme(r), yhS = null;
          // 22.94: sonraki sayfalar da hafif yolla; olmazsa eski yol yalnız süre sınırına sığıyorsa (≈45 sn + pay). Sığmıyorsa sayfa "boş/son" sayılmaz (yhS dolu → BİLİNMİYOR).
          const hzS = k.hafifYol ? await hafifYukle(wvS, is.adres, k.hafifYol, r, "sayfa " + is.no, Math.max(5000, ((k.sure || SITE_SURE_SINIRI) * 1000) - (Date.now() - r.basZaman) - 20000)) : null;
          if (hzS && !hzS.ok) {
            const sigar = !r.iptal && ((k.sure || SITE_SURE_SINIRI) * 1000) - (Date.now() - r.basZaman) >= 55000;
            hzS.yedek = sigar ? "eski yol denendi" : "eski yola süre kalmadı";
            try { wvS.kapat(); } catch (e) { }
            if (!sigar) return { is, yhS: "hafif yol: " + hzS.neden, sS: {}, bagS: null };
            wvS = yeniSekme(r);
          }
          if (!hzS || !hzS.ok) yhS = await sayfaYukle(wvS, is.adres, 20000);
          // 22.44: sayfa numaralı sitede (BKM) liste çizilmeden okunmasın: numaralar görünene kadar beklenir (yedek eke geçildiyse beklenmez)
          if (k.sonSayfaSec && !yedekKullanildi && !yhS) { const nsS = await sayfaNoBekle(wvS, k.sonSayfaSec, AYAR.sayfaNoMs || 6000); if (nsS > (r.siteSonSayfa || 0)) { r.siteSonSayfa = nsS; if (nsS > r.kapsamSonSayfa) r.kapsamSonSayfa = nsS; } }
          // 22.99: boş gelen sayfası yeniden istenecek sitede (Hepsiburada) ilk bekleme 10 → 6 sn (kartlar iPad'de en geç 3,9. sn'de görünüyor); kalan süre ikinci isteğe kalır
          let bS = await sonucBekle(wvS, sorgu, k.bosSayfaYinele && oncekiDolu() ? 6000 : 10000, k.tur, r, k.kart, false, "sayfa " + is.no);
          // 22.73 (Ana 82, iş 24): 0 ürün okunan sayfa henüz YÜKLENMEMİŞ olabilir (iPad 22.72 Dost «Nutuk»: "sayfa 2 boş" ama site 3 sayfa gösteriyor;
          // Mac 10.12 curl: Dost sayfa 2 sunucuda 16 sn sürüyor ve 30 kart veriyor). Sayfa metni boşsa (≤300 harf) ya da hâlâ yükleniyorsa,
          // "sonuç yok"/engel/hata yazmıyorsa aynı sekme bir kez daha beklenir. Yine boşsa "sayfa yüklenmedi" denir (son sayfa SAYILMAZ, kapsam BİLİNMİYOR).
          // Denetçi 4: ikinci bekleme sitenin süre sınırını aşmasın: kalan pay (sınır − geçen − 25 sn güvenlik) 5 sn'den azsa yapılmaz ("yüklenmedi" denir).
          // Tam kayıt sınaması (Ana 82): site payına göre sınır yetmedi (Kitapseç SÜRE SINIRINDA KESİLDİ) → pay sayfa gezme BÜTÇESİNDEN alınır (butce + 5 sn − geçen).
          // Açılış hatası olan sayfada (yhS) beklenmez: yüklenemeyen sayfa beklemekle gelmez.
          const gecPay = Math.min(AYAR.sayfaGecMs || 15000, butce + 5000 - (Date.now() - r.basZaman));
          if (!yhS && !bS.yanitsiz && !r.iptal && yuklenmemisMi(bS.son, (r.kapsamSonSayfa || 0) > is.no)) {
            const t0 = Date.now(), ilk = bS.son || {};
            const b2 = gecPay >= 5000 ? await sonucBekle(wvS, sorgu, gecPay, k.tur, r, k.kart, false, "sayfa " + is.no + " (ikinci bekleme)") : { son: {}, hata: "süre payı yok" };
            const sn = Math.round((Date.now() - t0) / 1000), n2 = ((b2.son && b2.son.items) || []).length;
            r.gecSayfa = (r.gecSayfa || []).concat("sayfa " + is.no + ": ilk okumada yüklenmemişti (metin " + ((ilk.tani || {}).uz) + " harf, " + ((ilk.tani || {}).rs || "?") + "); " + sn + " sn daha beklendi → " + n2 + " ürün");
            if (b2.yanitsiz || n2 || (b2.son && (b2.son.sonucYok || b2.son.blocked || b2.son.siteHata || b2.son.fiyatsizKart))) bS = b2;
            else { try { wvS.kapat(); } catch (e) { } const yuk = gecPay >= 5000 ? "sayfa yüklenmedi (" + sn + " sn ek beklemeden sonra da boş)" : "sayfa yüklenmedi (sitenin süre payı kalmadı; ikinci bekleme yapılmadı)";
              // site bu sayfadan sonrasını gösteriyorsa eski çelişki metni ("ama site N sayfa gösteriyor") korunur, yükleme notu ayrıca yazılır (sayfa-gezme bosCeliski)
              return (r.kapsamSonSayfa || 0) > is.no ? { is, yhS, sS: b2.son || {}, bagS: null, yukNot: yuk } : { is, yhS: yhS || yuk, sS: b2.son || {}, bagS: null }; }
          }
          // 22.72 denetçi Y2: yanıtsız sayfa "boş / son sayfa" sayılmaz ve ona yeniden betik sorulmaz (sayfa bağlantıları da dönmez)
          if (bS.yanitsiz) { try { wvS.kapat(); } catch (e) { } return { is, yhS: yhS || bS.hata, sS: bS.son || {}, bagS: null }; }
          let bagS = null;
          if (k.sayfaBag && !r.iptal && !(bS.son || {}).blocked) { try { bagS = await wvS.calistir("(" + sayfaBaglari.toString() + ")(" + JSON.stringify(k.sayfaBag) + ")"); } catch (e) { bagS = null; } }
          try { wvS.kapat(); } catch (e) { } // bellek: okunan sayfanın sekmesi hemen kapatılır (iPad'de onlarca sekme açık kalmasın)
          return { is, yhS, sS: bS.son || {}, bagS };
        }));
        if (r.iptal) return;
        let dur = false, yedegeGec = false;
        for (const o of okumalar) {
          let sS = o.sS; const n = o.is.no; sonrakiOlc(r, n, sS, o.yhS);
          // 22.99 (Ana 102) · DOLU SAYFADAN SONRA BOŞ SAYFA (kurallar.json "bosSayfaYinele", yalnız Hepsiburada): önceki sayfa tam doluyken gelen boş sayfa listenin sonu sayılmaz; yeni sekmede
          // BİR KEZ yeniden istenir, yine boşsa BİLİNMİYOR yazılır. Kanıt: iPad 22.98 Nutuk 6. sayfa boş geldi, aynı sayfa Mac'te 36 kart [KANITLI 24.12.2026]; iPad'de neden boş geldiği BİLİNMİYOR
          // (boş sayfanın tanısı rapora yazılır). Sitenin yazdığı sayıya göre bu sayfa zaten yoksa, site "sonuç yok" yazıyorsa ya da süre bütçesi dolduysa yeniden istenmez.
          let bosKaldi = "";
          if (k.bosSayfaYinele && !(sS.items || []).length && !sS.fiyatsizKart && !sS.blocked && !o.yhS && oncekiDolu()) {
            const sayiBelli = son.sonucSayisi > 0 && !son.sonucEnAz, olmali = sayiBelli ? n <= Math.ceil(son.sonucSayisi / sayfaBoyu) : !sS.sonucYok;
            if (olmali) {
              const bt = sS.tani || {}, iz = "durum " + (bt.rs || "?") + ", metin " + (typeof bt.uz === "number" ? bt.uz : "?") + " harf, kart kabı " + (typeof bt.kap === "number" ? bt.kap : "?") + (sS.sonucYok ? ", sayfa sonuç yok yazıyor" : "") + (sS.siteHata ? ", «" + String(sS.siteHata).slice(0, 60) + "»" : "") + ", başlık «" + String(sS.title || "").slice(0, 40) + "»";
              // ikinci istek en çok ≈16 sn sürer; sitenin süre sınırına 28 sn'den az kaldıysa yapılmaz (yazar ve stok adımlarına süre kalsın, site sınırda kesilmesin)
              if ((k.sure || SITE_SURE_SINIRI) * 1000 - (Date.now() - r.basZaman) < 28000) bosKaldi = "süre kalmadığı için yeniden istenmedi (" + iz + ")";
              else {
                await bekle(aralik[aralik.length - 1]); if (r.iptal) return;
                const t0 = Date.now(), wvB = yeniSekme(r), yhB = await sayfaYukle(wvB, o.is.adres, 8000);
                const bB = (yhB && AG_COVRIMDISI.test(String(yhB))) ? { son: {} } : await sonucBekle(wvB, sorgu, 6000, k.tur, r, k.kart, false, "sayfa " + n + " (boş geldi, yeniden)");
                if (r.iptal) return;
                const bs = bB.son || {}, bn = (bs.items || []).length;
                if (bn && !bB.yanitsiz && k.sayfaBag && !bs.blocked) { try { o.bagS = await wvB.calistir("(" + sayfaBaglari.toString() + ")(" + JSON.stringify(k.sayfaBag) + ")") || o.bagS; } catch (e) { } }
                try { wvB.kapat(); } catch (e) { }
                r.gecSayfa = (r.gecSayfa || []).concat("sayfa " + n + " boş geldi (" + iz + "), yeni sekmede yeniden istendi (" + Math.round((Date.now() - t0) / 1000) + " sn) → " + (bs.blocked ? "ENGEL" : bn + " ürün"));
                if (bs.blocked || (bn && !bB.yanitsiz)) sS = o.sS = bs; else bosKaldi = "yeni sekmede de boş" + (bB.yanitsiz ? " (sayfa yanıt vermedi)" : "");
              }
            }
          }
          oncekiHam = (sS.items || []).length;
          r.kutusuzEk = (r.kutusuzEk || 0) + kutusuzSay(r, son, sS);
          if (sS.blocked) { neden = "ENGEL (sayfa " + n + "): " + String(sS.blocked).slice(0, 60); r.gezi.push("sayfa " + n + ": " + neden); dur = true; break; }
          let itS = sS.items || [];
          const varS = new Set((son.items || []).map(u => urunAnahtari(u)));
          bekleyen.forEach(u => varS.add(urunAnahtari(u)));
          let ekS = itS.filter(u => !varS.has(urunAnahtari(u)));
          // Boş sayfa ancak açılış hatası yoksa ve site daha çok sayfa GÖSTERMİYORSA "son sayfa" sayılır (tam kayıt sınaması: kaydı olmayan 2. sayfa
          // boş geldi, site 7 sayfa gösterirken "TAM" yazılıyordu → düzeltildi).
          // 22.42 (Ana 54): fiyatlı ilanı olmayan ama fiyatsız kartı olan sayfa (kartSay kuralı) BOŞ değildir; liste bitmemiştir. Pandora «Hayvan Çiftliği»
          // dar ekranda sayfa başına 20 kart: &page=5'te 20 kartın 20'si fiyatsız [Mac canlı 375 px, 22.11.2026]; motor bunu "sayfa 5 boş: son sayfa"
          // sanıp duruyordu (iPad 22.41: 61 + fiyatsız 19 = 80 / 107). Böyle sayfa ilgili ilanı olmayan sayfa gibi sayılır (iki ardışıkta durulur);
          // fiyatsız kartları sayılır (ilan sayılmaz).
          if (!itS.length && (sS.fiyatsizKart || 0) > 0 && !o.yhS) {
            // 22.65 (Ana 72, B6): site toplam sonuç sayısını yazıyorsa (sayı alt sınır değil) ve görülen kart (fiyatlı + fiyatsız, bu sayfa dahil)
            // o sayıya varmadıysa yalnız fiyatsız kartlı sayfa "ilgisiz sayfa" sayılmaz: liste sürüyor, sonraki sayfada fiyatlı ilan gelebilir.
            // Kanıt: iPad 22.64 Pandora Hayvan sayfa 5 yalnız fiyatsız, sayfa 6'da fiyatlı kart; Kürk sayfa 4–5 fiyatsız → 57 + 43 = 100 / 104'te durmuştu.
            // Sınır: süre bütçesi, istek sınırı, boş sayfa ve ENGEL aynen durdurur; görülen sayı yazılan sayıyı geçince eski kural (iki ardışıkta dur) döner.
            // Denetçi (Ana 72): (5) daha önce görülen fiyatsız kart yeniden sayılmaz (liste kayarsa sayı şişip yanlış TAM yazılmasın);
            // (1) sayfa en az yarı dolu değilse (1–2 kartlık "önerilen" şeridi) durdurucu sayılır: gezme 12 sayfaya/bütçeye kadar uzamasın.
            const fzYeni = (sS.fiyatsizHref || []).filter(h => !fzGoruldu.has(h)); fzYeni.forEach(h => fzGoruldu.add(h));
            const fzSayi = sS.fiyatsizHref ? fzYeni.length : sS.fiyatsizKart, fzYarim = Math.max(1, Math.ceil((sayfaBoyu + (k.kartSayTam ? 0 : r.fiyatsizKart1 || 0)) / 2));
            const fzGorulen = (son.items || []).length + bekleyen.length + (r.fiyatsizKart1 || 0) + (r.fiyatsizKartEk || 0) + bekleyenFz + fzSayi;
            const fzSurer = son.sonucSayisi > 0 && !son.sonucEnAz && fzGorulen < son.sonucSayisi && fzSayi >= fzYarim;
            if (!fzSurer) ilgisizArdisik++;
            bekleyenSon = n; bekleyenFz += fzSayi; fzIlgiliEkle(r, sS);
            r.gezi.push("sayfa " + n + " (bağlantı" + (o.is.sablon ? ": şablon" : "") + "): fiyatlı ürün 0, fiyatsız " + sS.fiyatsizKart + " kart" + (fzSayi !== sS.fiyatsizKart ? " (yeni " + fzSayi + ")" : "") + " (boş sayılmadı" + (fzSurer ? "; site " + son.sonucSayisi + " sonuç yazıyor, görülen " + fzGorulen + ": durdurucu sayılmadı" : "") + ")");
            if (ilgisizArdisik >= (AYAR.ilgisizDur || 2) && !sonNo) { neden = "iki ardışık sayfada ilgili ilan yok (sayfa " + (n - 1) + "–" + n + ")"; r.ilgisizDurdu = true; dur = true; break; }
            continue;
          }
          if (!itS.length) {
            // 22.64 (denetçi, Kural 27): "ekBosBilinmez" olan sitede (Kitapyurdu: sayfa numaraları yok, &page eki) şablonla açılan 2. sayfa boş gelir
            // ama 1. sayfa doluysa (≥10 kart, fiyatsız dahil) "son sayfa" denmez: ek sessizce çalışmıyor olabilir (site sayı yazmazsa yanlış "TAM" yazılıyordu).
            const ilkKart = sayfaBoyu + (k.kartSayTam ? 0 : son.fiyatsizKart || 0), ekKanitsiz = !!k.ekBosBilinmez && o.is.sablon && n === 2 && ilkKart >= 10; // fiyatsız kartlar da sayılır (Kitapyurdu 1. sayfa: 20 kartın 12'si fiyatsız)
            // 23.3 (avcı bulgu 3): sayfa tamamlandı ama metni yok (boş cevap; 1. sayfadaki 22.83 ölçüsü) → listenin sonu kanıtı değildir; yalnız sitenin KENDİSİNİN gösterdiği sayfada (gerçek bağlantı ya da görülen son sayfa numarası). Sayfa ekiyle son sayfanın ÖTESİNDE açılan boş sayfa eskisi gibi liste sonudur (ana61 aiNormal, yedekEk; sayfa-gezme surekliNormal, arti). Görülen kart (fiyatsızlar dahil) sitenin yazdığı sayıya vardıysa liste zaten tamdır (kayıtlı Pandora «Kefaret» 17 + 18 = 35 / 35).
            const gorulenB = (son.items || []).length + bekleyen.length + (k.kartSay ? (r.fiyatsizKart1 || 0) + (r.fiyatsizKartEk || 0) + bekleyenFz : 0), bosYanit = bosCevapMi(sS) && (!o.is.sablon || (r.kapsamSonSayfa || 0) >= n || (n === 2 && ilkKart >= 10 && !(son.sonucSayisi > 0 && !son.sonucEnAz))) && !(son.sonucSayisi > 0 && !son.sonucEnAz && gorulenB >= son.sonucSayisi);
            // 23.4 (d3): sayı yazmayan sitede 1. sayfa doluyken (≥ 10 kart, ekBosBilinmez'in ölçüsü) ekle açılan 2. sayfa METİNSİZ gelirse liste sonu sayılmaz. iPad sayımı: sayısız sitede «sayfa 2 boş: son sayfa» 20 kez, 1. sayfada en çok 9 kart → yanlış alarm 0.
            // 23.6 (H8a): sitenin KENDİSİNİN gösterdiği son sayfa boş geldiyse liste sonu kanıtı değildir (Amazon Tutunamayanlar 22.67: 3 sayfa gösteriyor, 3. sayfa boş, «TAM» yazıyordu); sayfa kendisi «sonuç yok» diyorsa ya da ilanlar sitenin yazdığı sayıya vardıysa sondur.
            // Hepsiburada hariç: ilan bitse de bir sayfa fazla gösteriyor (27 / 27 iken «1 / 2»; H44) [KANITLI iPad 26.12.2026].
            const esitBos = yeniYazi() && k.id !== "hepsiburada" && !o.is.sablon && (r.kapsamSonSayfa || 0) === n && !sS.sonucYok && !(son.sonucSayisi > 0 && !son.sonucEnAz && gorulenB >= son.sonucSayisi);
            if (/404/.test((sS && sS.title) || "") && k.id === "hepsiburada") r.fazlaSayfa404 = n; // 23.6 (H44)
            const celiski = o.yhS || (r.kapsamSonSayfa || 0) > n || ekKanitsiz || !!bosKaldi || bosYanit || esitBos;
            neden = "sayfa " + n + " boş (0 ürün)" + (bosKaldi ? " ama önceki sayfa doluydu; " + bosKaldi + " · BİLİNMİYOR" : celiski ? (o.yhS ? " · açılış hatası: " + String(o.yhS).slice(0, 60) : (ekKanitsiz ? " ama 1. sayfa dolu (" + ilkKart + " kart); sayfa eki bu aramada sonraki sayfayı vermedi" : (r.kapsamSonSayfa || 0) > n || esitBos ? " ama site " + r.kapsamSonSayfa + " sayfa gösteriyor" : " ama sayfa boş cevap verdi (metin " + sS.tani.uz + " harf)")) + " · BİLİNMİYOR" : ": son sayfa");
            if (o.yukNot) neden += " · " + o.yukNot; // 22.73 (iş 24)
            if (!celiski) r.sonBos = true;
            r.gezi.push("sayfa " + n + ": 0 ürün (boş)" + (celiski ? " · çelişkili" : "")); dur = true; break;
          }
          // 22.91 (Ana 93) · TEKRAR SAYFASI: kurallar.json "tekrarSayfaYenile" olan sitede (yalnız D&R) bir sayfanın ürünlerinin en az %30'u (en az 5)
          // önceki bir sayfada zaten görüldüyse, o ÖNCEKİ sayfa (tekrarların çoğunun ilk görüldüğü sayfa) yeni sekmede BİR KEZ yeniden istenir ve yeni ilanları
          // eklenir (aynı aramanın aynı sayfası; hiçbir ilan atılmaz). Kanıt [KANITLI Mac curl 21.12.2026, Nutuk 4 sayfa iki kez]: 2. okumada sayfa 2, sayfa 3'ün
          // 16 ürününü kendi 16 ürünü yerine gösterdi; sayfa 3 iki okumada aynıydı (16 tekrar) → toplam 143 / 159. Tekrarlı sayfayı yeniden istemek kazandırmaz,
          // kayan sayfayı yeniden istemek kazandırır. iPad 22.90 D&R «Nutuk» 1. tur sayfa 3: 40 üründen 16'sı tekrar, 274/297 EKSİK; 2. tur 297/297 TAM.
          // Süre: yalnız bütçenin son 8 sn'sinden önce; harcanan süre bütçeye eklenir (tavan: site sınırı − 35 sn). iPad'de görülmedi.
          const tekKaynak = {}; let kaynakNo = 0;
          if (k.tekrarSayfaYenile && !o.yhS && itS.length >= 10 && !r.iptal) {
            itS.forEach(u => { const ks = ilkSayfa.get(urunAnahtari(u)); if (ks) tekKaynak[ks] = (tekKaynak[ks] || 0) + 1; });
            for (const ks in tekKaynak) if (!kaynakNo || tekKaynak[ks] > tekKaynak[kaynakNo]) kaynakNo = +ks;
          }
          const tekS = itS.length - ekS.length;
          if (kaynakNo && sayfaAdres[kaynakNo] && !tekrarYenilenen.has(kaynakNo) && tekS >= Math.max(5, Math.ceil(itS.length * 0.3))) {
            if (Date.now() - r.basZaman < butce - 8000) {
              tekrarYenilenen.add(kaynakNo);
              const t0 = Date.now(), wvR = yeniSekme(r);
              const yhR = await sayfaYukle(wvR, sayfaAdres[kaynakNo], 20000);
              const bR = (yhR && AG_COVRIMDISI.test(String(yhR))) ? { son: {} } : await sonucBekle(wvR, sorgu, 10000, k.tur, r, k.kart, false, "sayfa " + kaynakNo + " (tekrar yüzünden yeniden)");
              try { wvR.kapat(); } catch (e) { }
              if (r.iptal) return;
              const itR = (bR.son && !bR.son.blocked && !bR.son.siteHata && !bR.yanitsiz && bR.son.items) || [];
              const ekA = new Set(ekS.map(u => urunAnahtari(u)));
              const ekR = itR.filter(u => { const a = urunAnahtari(u); if (varS.has(a) || ekA.has(a)) return false; ekA.add(a); return true; });
              const msR = Date.now() - t0; butce = Math.min(butceTavan, butce + msR);
              r.tekrarYenile = (r.tekrarYenile || []).concat("sayfa " + n + ": " + itS.length + " üründen " + tekS + " tanesi önceki sayfaların tekrarı (" + tekKaynak[kaynakNo] + " tanesi sayfa " + kaynakNo + "'de görülmüştü) → sayfa " + kaynakNo + " yeniden istendi (" + Math.round(msR / 1000) + " sn): " + itR.length + " ürün, " + ekR.length + " yeni ilan daha" + (bR.son && bR.son.blocked ? " · ENGEL: " + String(bR.son.blocked).slice(0, 40) : "") + (yhR ? " · hata: " + String(yhR).slice(0, 50) : ""));
              if (ekR.length) { ekS = ekS.concat(ekR); itS = itS.concat(ekR); }
            } else r.tekrarYenile = (r.tekrarYenile || []).concat("sayfa " + n + ": " + tekS + " tekrar; sayfa " + kaynakNo + " yeniden istenmedi (süre bütçesi bitmek üzere)");
          }
          sayfaAdres[n] = o.is.adres; ekS.forEach(u => { const a = urunAnahtari(u); if (!ilkSayfa.has(a)) ilkSayfa.set(a, n); });
          if (!ekS.length && o.is.sablon && n === 2 && k.sayfaEkYedek && !yedekKullanildi) { yedegeGec = true; r.gezi.push("sayfa 2 (" + ekSablon.replace("{n}", 2) + "): " + itS.length + " ürün, yeni yok → yedek sayfa eki " + k.sayfaEkYedek.replace("{n}", 2)); break; }
          r.sayfaHamEk = (r.sayfaHamEk || 0) + itS.length; r.sayfaTekrarEk = (r.sayfaTekrarEk || 0) + (itS.length - ekS.length); // 22.90 (Ana 91): ek sayfalarda gelen ham ürün / önceki sayfalarda zaten görülenler (yalnız ölçüm). Yedek sayfa eki denemesinden SONRA sayılır (denetçi: işe yaramayan ekin 1. sayfa kartları tekrar sayılmasın)
          // 22.97: yeni ilan vermeyen sayfa listenin sonu değildir: site daha sonraki sayfayı gösteriyorsa atlanır, sıradakine geçilir (en çok 2 sayfa; Akakçe Nutuk iPad 22.96: 6. sayfa görüldü ama okunmadı)
          if (!ekS.length && k.yeniYokAtla && !o.yhS && n < Math.max(sonNo, (bag && bag.enBuyuk) || 0, r.kapsamSonSayfa || 0) && (r.atlananSayfa || []).length < 2) {
            r.atlananSayfa = (r.atlananSayfa || []).concat(n); r.gezi.push("sayfa " + n + ": " + itS.length + " ürün, yeni yok (atlandı, sonraki sayfaya geçildi)");
            if (o.bagS) { if (!bag) bag = { enBuyuk: 0, baglar: {} }; for (const kk in (o.bagS.baglar || {})) if (!bag.baglar[kk]) bag.baglar[kk] = o.bagS.baglar[kk]; }
            if (n > (r.kapsamSayfa || 1)) r.kapsamSayfa = n;
            continue;
          }
          if (!ekS.length) { neden = "sayfa " + n + " yeni ilan vermedi" + (o.yhS ? " · hata: " + String(o.yhS).slice(0, 60) : ""); r.gezi.push("sayfa " + n + ": " + itS.length + " ürün, yeni yok"); dur = true; break; }
          fzIlgiliEkle(r, sS); // 22.42: yeni ilan veren her sayfanın adı uyan fiyatsız kartları sayılır
          // sayfanın bağlantıları (sonraki sayfalar) ilgili ilan olmasa da alınır
          if (o.bagS) {
            if (!bag) bag = { enBuyuk: 0, baglar: {} };
            for (const kk in (o.bagS.baglar || {})) if (!bag.baglar[kk]) bag.baglar[kk] = o.bagS.baglar[kk];
            if (o.bagS.enBuyuk > r.kapsamSonSayfa) r.kapsamSonSayfa = o.bagS.enBuyuk;
          }
          // 22.35 (K1 teşhisi, bütün siteler): sayfanın ilk başlıkları ve kaçının bu kitapla ilgili sayıldığı rapora yazılır
          const ilgiliS = ekS.filter(u => u.kanit !== false && !u.supheli && ilgili(u.title + " " + (u.extra || ""), sorgu)).length;
          const ilkB = ekS.slice(0, 3).map(u => duzelt(u.title).slice(0, 28)).join(" | ");
          const etk = " (bağlantı" + (o.is.sablon ? ": şablon" : "") + (isler.length > 1 ? ", ikili" : "") + ")";
          if (!ilgiliS) {
            // ilgili yeni ilan yok: bu sayfanın ilanları BEKLER; sonra ilgili ilan gelirse eklenir. İki ardışık böyle sayfada durulur.
            ilgisizArdisik++;
            bekleyen = bekleyen.concat(ekS); bekleyenSon = n; bekleyenFz += fzIlkKez(sS);
            r.gezi.push("sayfa " + n + etk + ": " + itS.length + " ürün, " + ekS.length + " yeni, ilgili 0 · ilk: " + ilkB);
            if (ilgisizArdisik >= (AYAR.ilgisizDur || 2) && !sonNo) { neden = "iki ardışık sayfada ilgili ilan yok (sayfa " + (n - 1) + "–" + n + ")"; r.ilgisizDurdu = true; dur = true; break; }
            if (ilgiliYok && !ilgiliCikti && ilgisizArdisik >= ilgiliYok) { yokDurYaz(); neden = r.kapsamNeden; dur = true; break; } // 23.2
            continue;
          }
          ilgisizArdisik = 0; ilgiliCikti = true;
          son.items = (son.items || []).concat(bekleyen, ekS);
          r.fiyatsizKartEk = (r.fiyatsizKartEk || 0) + bekleyenFz + fzIlkKez(sS); bekleyenFz = 0; // 22.41
          bekleyen = [];
          r.kapsamSayfa = n;
          // 22.78 (yalnız ölçüm): iPad 22.75–22.77 Hepsiburada 5–7. sayfada başlık yerine resim kodu ("<img …") geliyor; bu kartların adresi ve fiyatı yazılır
          const bozuk = itS.filter(u => /^\s*</.test(String(u.title || "")));
          r.gezi.push("sayfa " + n + etk + ": " + itS.length + " ürün okundu, " + ekS.length + " yeni · ilgili " + ilgiliS + " · ilk: " + ilkB +
            (bozuk.length ? " · başlığı resim kodu olan " + bozuk.length + " (ör. " + String(bozuk[0].href || "").replace(/^https?:\/\/[^\/]+/, "").slice(0, 90) + " · fiyat " + ((bozuk[0].prices || [])[0] || "yok") + ")" : ""));
        }
        if (yedegeGec) { ekSablon = k.sayfaEkYedek; yedekKullanildi = true; r.sayfaEkYedekKullanildi = k.sayfaEkYedek; continue; } // aynı sayfa no yedek ekle yeniden
        sonucuYaz(r, son, k, sorgu);
        if (dur) break;
        no += isler.length;
      }
      // Bekleyen (ilgili ilanı olmayan) sayfalar: sitenin gerçek bağlantısıyla açılıp liste gerçekten bittiyse (son sayfa / boş sayfa) bunlar
      // sitenin sonuçlarıdır ve okunan sayılır; sayfa ekiyle açılan sitede ya da ilgisizlikten durulduysa okunan SAYILMAZ (son sayfadan sonra
      // site ilgisiz ürün gösterebiliyor: iPad 22.34 n11 «Kefaret» 2. sayfada 1 ilgisiz ürün).
      if (bekleyen.length) {
        if (!surekli && !r.ilgisizDurdu && (/^son sayfa|boş \(0 ürün\): son sayfa/.test(neden) || /sitenin yazdığı/.test(neden) || k.sonSayfayaKadar)) { son.items = (son.items || []).concat(bekleyen); r.fiyatsizKartEk = (r.fiyatsizKartEk || 0) + bekleyenFz; bekleyenFz = 0; if (bekleyenSon > (r.kapsamSayfa || 1)) r.kapsamSayfa = bekleyenSon; }
        else r.sayilmayan = (r.sayilmayan || 0) + bekleyen.length;
      }
      // 22.42 (Ana 54): okunan sayfalardaki fiyatsız kartlar (ilgili ilanı olmayan sayfalardakiler dahil) her durumda sayılır; ilan sayılmaz.
      if (bekleyenFz) { r.fiyatsizKartEk = (r.fiyatsizKartEk || 0) + bekleyenFz; bekleyenFz = 0; }
      if (!neden && (son.items || []).length >= son.sonucSayisi && son.sonucSayisi > 0) neden = "sitenin yazdığı kadar okundu";
      if (!topluTamam) { r.kapsamNeden = neden; r.kapsamIstek = istek; }
      sonucuYaz(r, son, k, sorgu);
    }
  } catch (e) { r.gezi.push("gezi hatası: " + e); r.kapsamNeden = "gezi hatası"; }
  if (r.iptal) return;
  try { ucuzUcBirlestir(k, sorgu, r, son); } catch (e) { if (r.ucuzUc) r.ucuzUc.neden = "birleştirme hatası: " + String(e).slice(0, 60); }
  if (r.iptal) return;

  // Sayfa sayfa gezme: sonuç sayısı okunandan çoksa. Sürüm 20: sayfaGez kuralı olan sitede (Nadir) bu kitap bulunsa da 4. sayfaya kadar okunur;
  // diğer sitelerde yalnız bu kitap henüz görünmüyorsa gezilir (en çok 4. sayfa).
  // 22.33: "sayfaTikla" kuralı olan sitede (Sahafta) tıklamayla sonuna kadar (sayfaUst, süre bütçesi, yavaş başlayan aralık).
  if (!k.sayfaBag && !k.sayfaEkSurekli) try {
    // Sürüm 21.7: sayfaGez kuralı olan sitede sayfa toplam sonuç sayısını yazmıyorsa (Kitantik) da sonraki sayfalar denenir;
    // sayfa düğmesi bulunamazsa gezi zararsızca durur ve nedeni rapora yazılır.
    const sayiBilinmez = !!(k.sayfaGez || k.sayfaTikla) && son.sonucSayisi === -1;
    const gerek = !r.oneriGezilmedi && sonWv && typeof son.sonucSayisi === "number" && (son.items || []).length && !son.benzerSonuc &&
      ((son.sonucSayisi > (son.items || []).length && (k.sayfaGez || k.sayfaTikla || !ilgiliSayisi(son, sorgu))) || sayiBilinmez);
    if (!gerek && !r.oneriGezilmedi) r.kapsamNeden = (son.sonucSayisi > 0 && (son.items || []).length >= son.sonucSayisi) ? "sitenin yazdığı kadar okundu" : (k.sayfaGez || k.sayfaTikla) ? "sonraki sayfa gerekmedi" : "yalnız ilk sayfa (sayfa kuralı yok)";
    if (gerek) {
      const ustT = k.sayfaUst || AYAR.sayfaUst || 12, aralikT = AYAR.sayfaAralik || [2000, 1500, 1000, 800];
      const enSon = k.sayfaGez || (k.sayfaTikla ? 1 + ustT : 4);
      r.kapsamNeden = k.sayfaGez ? "kural: en çok " + enSon + " sayfa" : k.sayfaTikla ? "istek sınırı (" + ustT + " ek sayfa)" : "en çok 4 sayfa, kitap görününce durur";
      // 23.6 (H38) · ÇOK CİLTLİ ESERDE EK SAYFA. Nadir ve Kitantik ucuzdan pahalıya okunuyor; ucuz tek ciltler sayfa sınırını dolduruyor, bütün kitap hiç görülmüyordu (Çankaya, Nadir: 112 / 568 okundu, 195,00 TL'lik tek kitap yok). Sitenin okunan ilanlarında en az iki
      // ayrı cilt numarası en az ikişer kez geçiyorsa ve cildi yazmayan uygun ilan (yazarı tutan, [C] olmayan, parça olmayan) henüz yoksa, o ilan görünene kadar en çok k.cokCiltEk sayfa daha okunur. Tek ciltlik kitapta sınır değişmez.
      const cokCiltDevam = () => { if (!yeniYazi() || !k.cokCiltEk || ARANAN_TAKIM) return false; const sc = sorguCilt(sorgu); if (sc.cilt || sc.takim) return false; const c = {}; (r.ilgililer || []).forEach(x => { if (x.cilt && !x.adEksik) c[x.cilt] = (c[x.cilt] || 0) + 1; }); return Object.keys(c).filter(n => c[n] >= 2).length >= 2; };
      // 23.6 2. tur: yıl aralıklı ilan, aynı aralık başka sitede de görüldüyse (Nutuk 1919-1927) bütün kitaptır; o an yalnız bu sitede görüldüyse ya da ayrı aralıklar varsa parçadır
      const yilParca = x => { const y = parcaYilBul(x.baslik, sorgu); if (!y) return false; const s0 = YIL_GORULEN.get(y); return parcaYillari(YIL_GORULEN).has(y) || !s0 || ![...s0].some(i => i !== k.id); };
      const butunVar = () => (r.ilgililer || []).some(x => !x.cilt && !x.ciltTakim && !x.adEksik && x.derece !== "C" && !x.baskaYazar && (!AKTIF_YAZAR || x.yazarKartta) && !x.stokYok && !yilParca(x));
      for (let no = 2; no <= enSon + (k.cokCiltEk || 0); no++) {
        if (r.iptal) return;
        if (no > enSon) { if (!cokCiltDevam() || butunVar()) break; if (Date.now() - (r.basZaman || Date.now()) > COKCILT_EK_SURE) { r.cokCiltSure = true; break; } /* 23.6 2. tur (denetçi 2 B10): yavaş ağda ek sayfa başlamaz */ if (son.sonucSayisi > 0 && !son.sonucEnAz && (son.items || []).length >= son.sonucSayisi) { r.kapsamNeden = "sitenin yazdığı kadar okundu"; break; } if (!r.cokCiltEk) r.cokCiltEk = { n: 0, bulundu: false }; }
        if (k.sayfaTikla) {
          if (Date.now() - r.basZaman > (AYAR.sayfaSure || 40) * 1000) { r.kapsamNeden = "süre bütçesi (" + (AYAR.sayfaSure || 40) + " sn)"; break; }
          await bekle(aralikT[Math.min(no - 2, aralikT.length - 1)]);
          if (r.iptal) return;
        }
        // Sürüm 22.0 · "sayfaUrl" kuralı (Kitantik: "&page={n}"): sonraki sayfa düğmeye tıklanmadan, aynı arama adresine sayfa eki konarak ayrı sekmede açılır.
        // Neden: Kitantik'te sayfa düğmesi yok ama adres çalışıyor (21.8 iPad: page=2 ilk sayfadan tamamen farklı 20 ilan).
        if (k.sayfaUrl && r.adres) {
          const wvS = yeniSekme(r);
          const yhS = await sayfaYukle(wvS, r.adres + k.sayfaUrl.replace("{n}", no), 20000);
          const bS = await sonucBekle(wvS, sorgu, 10000, k.tur, r, k.kart);
          if (r.iptal) return;
          if (bS.yanitsiz) { r.kapsamNeden = "sayfa " + no + " yanıt vermedi · BİLİNMİYOR"; r.gezi.push("sayfa " + no + " (adresle): yanıt vermedi"); break; } // 22.72 denetçi Y2
          const itS = (bS.son && bS.son.items) || []; sonrakiOlc(r, no, bS.son, yhS);
          const varS = new Set((son.items || []).map(u => urunAnahtari(u)));
          const ekS = itS.filter(u => !varS.has(urunAnahtari(u)));
          if (!ekS.length) { r.kapsamNeden = "sayfa " + no + " yeni ilan vermedi"; r.gezi.push("sayfa " + no + " (adresle): yeni ilan yok" + (yhS ? " · hata: " + String(yhS).slice(0, 60) : "") + (bS.son && bS.son.blocked ? " · ENGEL: " + bS.son.blocked : "")); break; }
          son.items = (son.items || []).concat(ekS);
          r.gezi.push("sayfa " + no + " (adresle): " + itS.length + " ürün okundu, " + ekS.length + " yeni");
          r.kapsamSayfa = no;
          sonucuYaz(r, son, k, sorgu);
          continue;
        }
        const imzaOnce = (son.items || []).length ? (son.items || []).map(u => urunAnahtari(u)).join("§") : "";
        // denetçi 22.63 (4): "Daha Fazla Yükle" sitesinde sitenin yazdığı kadar okunduysa düğmeye basılmaz (son partiden sonra düğme kalırsa 12 sn boşa beklenmesin)
        if (k.dahaFazla && son.sonucSayisi > 0 && !son.sonucEnAz && (son.items || []).length >= son.sonucSayisi) { r.kapsamNeden = "sitenin yazdığı kadar okundu"; break; }
        let g = "";
        try { g = String(await sonWv.calistir("(" + sayfayaGec.toString() + ")(" + no + "," + JSON.stringify(k.dahaFazla || "") + ")")); } catch (e) { g = "hata: " + e; }
        // denetçi 22.63 (1): "Daha Fazla Yükle" sitesinde İLK tıklamada düğme bulunamazsa bu "tek sayfa" (TAM) DEĞİLDİR: düğme başka biçimde olabilir
        // (dar ekran, başka yazı, sonsuz kaydırma) → BİLİNMİYOR. "son sayfa (N)" yalnız en az bir tıklama başarılı olduktan sonra.
        if (g.indexOf("tıklandı") !== 0) { r.kapsamNeden = no === 2 ? (k.dahaFazla ? "\"" + k.dahaFazla + "\" düğmesi bulunamadı · BİLİNMİYOR" : "tek sayfa (sayfa düğmesi yok)") : "son sayfa (" + (no - 1) + ")"; r.gezi.push("sayfa " + no + ": " + g); break; }
        let yeniSon = null, degisti = false;
        const bit = Date.now() + 12000;
        while (Date.now() < bit && !r.iptal) {
          await bekle(1500);
          try { yeniSon = await sonWv.calistir(aramaJS(sorgu, k.tur, k.kart, ekKural(k))); } catch (e) { yeniSon = null; }
          if (yeniSon && yeniSon.items && yeniSon.items.length) {
            // Sayfa içeriği ilk sayfanın bu sayfadaki hâlinden farklı mı? (ilk sayfada okunanlardan en az biri yeni olmalı)
            const var2 = new Set((son.items || []).map(u => urunAnahtari(u)));
            const yeniVar = yeniSon.items.some(u => !var2.has(urunAnahtari(u)));
            if (yeniVar && yeniSon.items.map(u => urunAnahtari(u)).join("§") !== imzaOnce) { degisti = true; break; }
          }
        }
        if (r.iptal) return;
        if (!degisti) { r.kapsamNeden = "sayfa " + no + " değişmedi"; r.gezi.push("sayfa " + no + ": " + g + " ama sayfa değişmedi"); break; }
        const var_ = new Set((son.items || []).map(u => urunAnahtari(u)));
        const eklenecek = yeniSon.items.filter(u => !var_.has(urunAnahtari(u)));
        son.items = (son.items || []).concat(eklenecek);
        r.gezi.push("sayfa " + no + ": " + g + " · " + yeniSon.items.length + " ürün okundu, " + eklenecek.length + " yeni");
        sonucuYaz(r, son, k, sorgu);
        r.kapsamSayfa = no;
        if (!k.sayfaGez && !k.sayfaTikla && ilgiliSayisi(son, sorgu)) { r.kapsamNeden = "kitap göründü, durdu (sayfa kuralı yok)"; break; }
      }
      if (r.cokCiltEk) { r.cokCiltEk.bulundu = butunVar(); r.cokCiltEk.n = Math.max(0, (r.kapsamSayfa || 1) - enSon); if (/^kural: en çok/.test(r.kapsamNeden || "")) r.kapsamNeden = "kural: çok ciltli eserde en çok " + (enSon + k.cokCiltEk) + " sayfa"; } // 23.6 (H38)
      try { r.sayfaHam = String(await sonWv.calistir("(" + sayfaHam.toString() + ")()") || ""); } catch (e) { }
    }
  } catch (e) { r.gezi.push("gezi hatası: " + e); }
  if (r.iptal) return;
  // 22.35 (Ana 45, S-d) · SAHAFTA SATICI BAŞINA İLAN — YÖN KARARI 3, seçenek A (Fatih, 21.11 09:07): arama sayfasındaki her ESER kartının kendi
  // sayfası açılır; o sayfadaki "Satan sahaflar" tablosunun her satırı (sahaf adı, kondisyon, kargo, fiyat, ilan bağlantısı) AYRI ilan olur.
  // Kanıt [bulut gerçek site, 21.11 Ana 45]: «Hayvan Çiftliği George Orwell» 4 kart → 2 eser sayfası (iki kart aynı sayfaya yönleniyor) →
  // 3 ilan (Hitit Kitap 90 ₺ çok iyi, NOVA KİTAP 66 ₺ yeni, NOVA KİTAP 130 ₺ yeni). Aynı ilan bağlantısı (…?v=…) bir kez sayılır.
  // Eser sayfası açılamaz ya da tablo okunamazsa kartın kendisi (eski davranış) kalır; kapsam satırında "eser sayfası okunamadı" yazar.
  // Süre: sitenin başından "sayfaSure" (40 sn) bütçesi; ikişer sayfa birlikte. Sahafta'nın arama servisi (Typesense) KULLANILMAZ (S-f, karar).
  if (k.eserSayfasi && sonWv && (son.items || []).length && !son.benzerSonuc && !r.iptal) {
    try { await eserSayfalariniOku(k, sorgu, r, son); } catch (e) { r.gezi.push("eser sayfası hatası: " + String(e).slice(0, 80)); }
  }
  if (r.iptal) return;
  sonucuYaz(r, son, k, sorgu);
  // 22.67 (Ana 77) · Karar 3 = B: adresi tek harf yanlış kanıtsız kartın ürün sayfası açılıp doğrulanır (yalnız kuralında "adresYazimDogrula" olan site; Amazon)
  if (k.adresYazimDogrula && !r.iptal) {
    const tY = Date.now();
    try { if (await adresYazimDogrula(k, r, son, sorgu)) sonucuYaz(r, son, k, sorgu); } catch (e) { r.adresYazim = Object.assign(r.adresYazim || { aday: 0, acilan: 0, dogrulanan: 0, hayir: 0, acilmadi: 0, kayit: [], acilmayanOrnek: [] }, { hata: String(e).slice(0, 80) }); }
    if (r.adresYazim) r.adresYazimSn = Math.round((Date.now() - tY) / 100) / 10;
  }
  if (r.iptal) return;
  // 22.33 · KAPSAM TEŞHİSİ (yalnız rapor; sonuçlara KARIŞMAZ): sayfa kuralı olmayan sitede (Nadir, Kitantik, Sahafta ve kuralı olanlar hariç)
  // ilk sayfadaki sonuç sayı izleri ve sayfalama adayları yazılır; aynı arama yolunda sitenin kendi "2. sayfa" bağlantısı varsa o sayfa
  // BİR KEZ açılır (site başına en çok 1 ek istek) ve kaç ürün, kaç yeni ilan verdiği yazılır. Amaç: sayfa kuralını tahminle değil kanıtla yazmak.
  if (!k.sayfaBag && !k.sayfaEkSurekli && !k.sayfaGez && !k.sayfaTikla && sonWv && !r.iptal && (son.items || []).length) {
    try {
      const iz = await sonWv.calistir("(" + kapsamIzleri.toString() + ")()") || {};
      r.kapsamIz = (iz.izler || []).join(" | ");
      try { r.kapsamAday = String(await sonWv.calistir("(" + sayfalamaAdaylari.toString() + ")()") || "").slice(0, 600); } catch (e) { }
      if (iz.ikinci && !(son.sonucSayisi > 0 && (son.items || []).length >= son.sonucSayisi) && Date.now() - r.basZaman < (AYAR.sayfaSure || 40) * 1000) {
        await bekle((AYAR.sayfaAralik || [2000])[0]);
        const wvD = yeniSekme(r);
        const yhD = await sayfaYukle(wvD, iz.ikinci, 20000);
        const bD = await sonucBekle(wvD, sorgu, 10000, k.tur, r, k.kart);
        const itD = (bD.son && bD.son.items) || [];
        const varD = new Set((son.items || []).map(u => urunAnahtari(u)));
        const yeniD = itD.filter(u => !varD.has(urunAnahtari(u))).length;
        r.kapsamDeneme = "2. sayfa bağlantısı " + String(iz.ikinci).replace(/^https?:\/\/[^\/]+/, "").slice(0, 110) + " → " + itD.length + " ürün, " + yeniD + " yeni" +
          (bD.son && bD.son.blocked ? " · ENGEL: " + String(bD.son.blocked).slice(0, 40) : "") + (yhD ? " · hata: " + String(yhD).slice(0, 50) : "");
        try { wvD.kapat(); } catch (e) { }
      } else if (!iz.ikinci) r.kapsamDeneme = "aynı arama yolunda 2. sayfa bağlantısı yok";
    } catch (e) { r.kapsamDeneme = "teşhis hatası: " + String(e).slice(0, 60); }
  }
  if (r.iptal) return;

  // Sürüm 20 · fiyatı kartta olmayan site (Pandora): adı eşleşen kartın ürün sayfasından yalnız STOK okunur. Fiyat bu sayfadan ASLA alınmaz
  // (sayfadaki "benzer ürünler"in fiyatı karışıyor). Stok yok → gizlenir; stok var → "fiyat okunamadı"; belirsiz → ayrıca yazılır.
  if (!r.ilgililer.length && !r.takimlar.length && !son.benzerSonuc && (son.fiyatsiz || []).length) {
    const adaylar = son.fiyatsiz.filter(c => ilgili(c.title + " " + (c.extra || ""), sorgu)).slice(0, 2);
    for (const c of adaylar) {
      if (r.iptal) return;
      let s;
      try { s = await stokOku(c.href, r, k.stokVar); } catch (e) { s = { durum: "bilinmiyor", neden: "hata: " + e }; }
      const ad = duzelt(c.title);
      r.detayRapor.push("fiyatsız kart \"" + ad.slice(0, 60) + "\" · ürün sayfasında stok: " + s.durum + " (" + (s.neden || "") + ") · sayfa başlığı: " + (s.title || ""));
      if (s.durum === "yok") r.fiyatsizGizlenen.push(ad);
      else if (s.durum === "var") r.fiyatsizVar.push({ baslik: ad, href: c.href, neden: s.neden || "" });
      else r.fiyatsizBelirsiz.push(ad);
    }
  }
  if (r.iptal) return;

  if (!r.ilgililer.length && sonWv) {
    try { r.ozet = await sonWv.calistir("(" + sayfaOzeti.toString() + ")()"); } catch (e) { }
  }
  // 22.21 · kurallar.json "yokTumMetin": true olan sitede (yalnız Letgo) sayfa hiç ürün vermediyse ve "sonuç yok" yazısı
  // ilk 15.000 harfte değil de sayfanın devamında geçiyorsa SONUÇ YOK sayılır. Yalnız sitenin KENDİ yazısı; "0 ürün" tek başına yok sayılmaz.
  // 22.23 · Yazarlı aramada önce "ad + yazar" sayfası tutulur; o sayfa hiç ürün vermediyse ve daha GENİŞ "yalnız ad" aramasında sitenin
  // kendi sayfası "sonuç yok" dediyse kitap bu sitede yoktur: SONUÇ YOK. (iPad 22.22, Letgo: "ad + yazar" sayfası "6 ilan bulundu" deyip
  // ilan kartı göstermedi, "yalnız ad" sayfası "0 ilan" dedi; motor ilk sayfayı tuttuğu için ÇALIŞMADI yazıyordu.) Bütün sitelerde geçerli,
  // ama yalnız tutulan sayfada ürün 0 iken; okunan ürün varsa etiket değişmez. "0 ürün" tek başına yine "yok" sayılmaz.
  // 23.4 (avcı bulgu 7; Kural 13): kart 0 iken sayfa hem «sonuç yok» hem de 0'dan büyük sonuç sayısı yazıyorsa ya da sayfa hazır olmadığı hâlde sayı alanı «0» ise SONUÇ YOK denmez.
  // iPad sayımı (95 rapor): SONUÇ YOK yazılan 138 satırda böyle kartsız çelişki 0; kartlı 8 satıra (Akakçe «500») dokunulmaz.
  if (!r.urunSayisi && !r.siteHata && !r.ilgililer.length && !r.takimlar.length && !r.fiyatsizKart1 && !r.fiyatsizVar.length && !r.fiyatsizGizlenen.length && !r.fiyatsizBelirsiz.length) {
    if (r.sonucYok && r.sonucSayisi > 0) { r.sonucYok = false; r.yokCeliski = r.sonucSayisi; r.hukumDegisti = true; }
    else if (r.hazirDegil && !r.sonucYok && r.sonucSayisi === 0) { r.sonucSayisi = -1; r.hukumDegisti = true; }
  }
  if (r.genisYok && !r.sonucYok && !r.engel && !r.urunSayisi && !r.kutusuz1 && !r.ilgililer.length && !r.takimlar.length &&
      !r.fiyatsizVar.length && !r.fiyatsizGizlenen.length && !r.fiyatsizBelirsiz.length) {
    r.sonucYok = true;
    r.yokGenisArama = r.genisYok; r.yokCeliski = 0; r.hukumDegisti = false; // 23.4: geniş sayfanın kendi içinde tutarlı 'yok'u kanıttır
  }
  // 22.44 (Ana 61): tutulan sayfa DAR aramanın (ad + yazar) "sonuç yok"u, geniş arama sayfası ise yüklenmedi → kitabın sitede olup olmadığı BİLİNMİYOR.
  if (r.genisYuklenmedi && !r.genisYok && r.aramaTuru === "ad+yazar" && r.sonucYok && !r.urunSayisi && !r.ilgililer.length && !r.takimlar.length) {
    r.sonucYok = false; if (r.sonucSayisi === 0) r.sonucSayisi = -1; r.yokDarBilinmez = r.genisYuklenmedi; if (r.genisYuklenmedi.tur) r.hukumDegisti = true;
  }
  if (r.numarasizYuklenmedi && r.aramaTuru !== "numarasız ad" && r.sonucYok && !r.urunSayisi && !r.ilgililer.length && !r.takimlar.length) {
    r.sonucYok = false; if (r.sonucSayisi === 0) r.sonucSayisi = -1; r.yokDarBilinmez = r.numarasizYuklenmedi;
  }
  // 22.22 · "yokTumMetin" sitesinde ürün yok ve 'yok' yazısı da yoksa: sayfa sonuna kaydırılır, 3 sn beklenir, sayfa yeniden okunur
  // (boş sonuç iletisi ancak görünür olunca çiziliyor olabilir [TAHMİN]). Yeni okuma 'yok' yazısı bulursa aşağıdaki kural onu kullanır.
  if (k.yokTumMetin && !r.hukumDegisti && sonWv && r.ozet && !(r.ozet.yok || []).length && !r.sonucYok && !r.engel && !r.urunSayisi && !r.ilgililer.length && !r.iptal) {
    try {
      await sonWv.calistir("(function(){try{window.scrollTo(0,document.body.scrollHeight);}catch(e){}return 1;})()");
      await bekle(3000);
      const o2 = await sonWv.calistir("(" + sayfaOzeti.toString() + ")()");
      if (o2) { r.ozetIlk = { uzunluk: r.ozet.uzunluk, yok: (r.ozet.yok || []).length }; r.ozet = o2; r.ozet.kaydirmaSonrasi = true; }
    } catch (e) { r.ozetHata = String(e).slice(0, 80); }
  }
  if (k.yokTumMetin && !r.hukumDegisti && r.ozet && (r.ozet.yok || []).length && !r.sonucYok && !r.engel && !r.urunSayisi && !r.ilgililer.length && !r.takimlar.length &&
      !r.fiyatsizVar.length && !r.fiyatsizGizlenen.length && !r.fiyatsizBelirsiz.length) {
    r.sonucYok = true;
    r.yokTumMetin = r.ozet.yok[0];
  }
  // Az ürün ayrılabildiyse (3'ten az) kart yapısını teşhis için dök
  // Sürüm 21: "aday" sitelerde (yeni eklenen, yapısı bilinmeyen) kart yapısı ve HTML parçası her zaman dökülür.
  // Sürüm 21.4: kuralında "teshis": true olan sitede de (Trendyol, Akakçe) döküm her zaman yazılır; ayrıca kartların ham HTML'i alınır.
  const aday = k.durum === "aday" || !!k.teshis;
  if ((r.ilgililer.length < 3 || aday) && sonWv) {
    try { r.yapi = await sonWv.calistir("(" + kartYapisi.toString() + ")()"); } catch (e) { }
  }
  if (k.teshis && sonWv) {
    try { r.ham = String(await sonWv.calistir("(" + kartHam.toString() + ")(" + JSON.stringify(k.teshisSecici || "") + ")") || ""); } catch (e) { }
    try { r.siralama = String(await sonWv.calistir("(" + siralamaSecenekleri.toString() + ")()") || ""); } catch (e) { }
    // Sürüm 21.8: açılır menü öğeleri, "Sırala" kutusunun ham HTML'i ve sayfalama adayları
    try { r.siralamaMenusu = String(await sonWv.calistir("(" + siralamaMenusu.toString() + ")()") || ""); } catch (e) { }
    try { r.sayfalama = String(await sonWv.calistir("(" + sayfalamaAdaylari.toString() + ")()") || ""); } catch (e) { }
  }
  // 22.57 (Ana 64) · SIRALAMA TEŞHİSİ (yalnız rapor bilgisi; kuralında "siralamaTesh": true olan sitede). Sayfanın KENDİ sıralama seçenekleri ve
  // bağlantıları okunur (21.7'den beri var olan siralamaSecenekleri ve siralamaMenusu işlevleri yeniden kullanılır; yeni adres TAHMİN EDİLMEZ).
  // Ürün, sayaç, eleme, derece, puan ve sıralama bunu KULLANMAZ.
  if (k.siralamaTesh && sonWv && !r.iptal) {
    try { r.siralamaTesh = String(await sonWv.calistir("(" + siralamaSecenekleri.toString() + ")()") || ""); } catch (e) { r.siralamaTesh = "okunamadı: " + String(e).slice(0, 60); }
    try { r.siralamaTeshMenu = String(await sonWv.calistir("(" + siralamaMenusu.toString() + ")()") || ""); } catch (e) { r.siralamaTeshMenu = "okunamadı: " + String(e).slice(0, 60); }
  }
  // Sürüm 21.8 · ADRES DENEMELERİ (kurallar.json "adresDene": ilk arama adresine eklenecek parçaların listesi). Sıralama ve sayfa adresini
  // tahmin ederek tek turda dener; her biri için ürün sayısı, ilk fiyatlar, fiyatın artan sıralı olup olmadığı ve ilk sayfadan farklı ilan sayısı yazılır.
  // Doğru adres bulununca kural silinir ve gerçek adres kurallar.json'a yazılır. Bot korumasını aşmaya çalışmaz: yalnız sitenin kendi adresleri denenir.
  if (k.adresDene && k.adresDene.length && k.url && k.url.length && !r.iptal) {
    // 22.34 (Ana 43): taban, 1. sayfanın GERÇEKTEN açıldığı adres (çoğu zaman "ad + yazar" araması); eskiden yalnız ad ile kuruluyordu,
    // bu durumda "ilk sayfadan farklı ilan" başka bir aramanın 1. sayfasıyla karşılaştırılıp şişiyordu.
    const temel = r.adres || adresYap(k.url[0], sorgu);
    const tabanKume = new Set((son.items || []).map(u => urunAnahtari(u)));
    r.adresDeneme = await sirayla(k.adresDene, 2, async ek => {
      const wv = yeniSekme(r);
      const adres = temel + ek;
      const yh = await sayfaYukle(wv, adres, 20000);
      const b = await sonucBekle(wv, sorgu, 10000, k.tur, r, k.kart);
      const it = (b.son && b.son.items) || [];
      const fiy = it.map(u => sayi((u.prices || [])[0] || "0")).filter(x => x > 0);
      const artan = fiy.length > 1 && fiy.every((x, i) => i === 0 || x >= fiy[i - 1]);
      const yeniSay = it.filter(u => !tabanKume.has(urunAnahtari(u))).length;
      return ek + " → " + it.length + " ürün · ilk fiyatlar " + fiy.slice(0, 6).join(" ") + " · artan sıralı: " + (artan ? "EVET" : "hayır") +
        " · ilk sayfadan farklı ilan: " + yeniSay + (b.son && b.son.blocked ? " · ENGEL: " + b.son.blocked : "") + (yh ? " · hata: " + String(yh).slice(0, 60) : "") +
        " · son adres: " + String((b.son && b.son.url) || "").slice(0, 120);
    });
  }
  // Ürünler hiç (ya da çok az) ayrılamadıysa ve sayfa "sonuç yok" demiyorsa: sayfanın HTML parçasını dök
  const okunamadi = !r.siteHata && !r.ilgililer.length && !r.takimlar.length && !r.sonucYok && !r.fiyatsizVar.length && !r.fiyatsizGizlenen.length && !r.fiyatsizBelirsiz.length && sonWv &&
    (r.urunSayisi === 0 || r.sonucSayisi > anaOkunan(r) || (r.fiyatSayisi >= 10 && r.urunSayisi <= 2));
  if (okunamadi || (aday && sonWv)) {
    try { r.dom = String(await sonWv.calistir("(" + htmlDokum.toString() + ")(" + JSON.stringify(sorgu) + ")") || ""); } catch (e) { }
  }
  // Sürüm 21.9 · "siralaTikla": true olan sitede (Kitantik) Sırala düğmesine basılır, açılan seçenekler yazılır, fiyata göre artan olan seçilir;
  // sonra sayfanın yeni adresi (parametre adı!) ve ilk fiyatların artan sıralı olup olmadığı yazılır. En sonda çalışır: sayfayı değiştirir.
  // 22.58 (Ana 65): tıklama artık BURADA yapılmaz. Burada yapılınca ardındaki stok kontrolü +5–15 sn gecikiyor ve site 90 sn sınırında kesilirse
  // renk/en ucuz ilan bozulabiliyordu. Sayfa saklanır; tıklama siteSinirli'de, sonuç ve süre KESİNLEŞTİKTEN SONRA, kendi süre sınırıyla çalışır.
  if (k.siralaTikla && sonWv && !r.iptal) SIRALA_SAYFA.set(r, sonWv);
  if (r.iptal) return;
  // 22.53 (Ana 63) · SÜRE DÖKÜMÜ: sitenin süresi hangi adımda geçiyor (iPad 22.52: n11 78 sn, Hepsiburada 53 sn; ölçmeden değiştirilmez)
  const asamaSn = t => Math.round((Date.now() - t) / 100) / 10;
  r.asama = { sayfa: asamaSn(r.basZaman) };

  // 3. adım · Sürüm 21, 2. dilim: SIRALI STOK KONTROLÜ. En ucuzdan başlayarak ürün sayfaları açılır; stokta olan ilk ürüne
  // kadar, en çok STOK_DENEME sayfa. Arama kartında "tükendi" yazan ilan sayfası açılmadan atlanır (sayıya girmez).
  // Ürün sayfası "yok" derse ilan gizlenir (stokYok). Stoğu doğrulanmamış en ucuz ilan "çalıştı" sayılmaz (bkz. renk()).
  if (k.detay === "akakce") {
    const ilk = akakceIlk(r.ilgililer);
    r.ilgililer.filter(x => x.linksiz && x.stokNeden && x.stok === "bilinmiyor").slice(0, 2).forEach(x => r.stokKontrol.push({ baslik: x.baslik, fiyat: x.fiyat, durum: x.stok, neden: x.stokNeden }));
    if (ilk) {
      const tD = Date.now();
      try { r.akakce = await akakceDetay(ilk.href, r); } catch (e) { r.hata = (r.hata ? r.hata + " · " : "") + String(e); }
      r.asama.detay = asamaSn(tD);
      // Sürüm 21.6: Akakçe'de ürün sayfası yerine satıcı satırları okunur; satırlardan biri "Stokta" diyorsa ürün stokta sayılır.
      const stoklu = r.akakce && (r.akakce.satir || []).filter(x => /stokta(?! yok)/i.test(x)).length;
      if (r.akakce && !r.iptal) {
        ilk.stok = stoklu ? "var" : "bilinmiyor";
        ilk.stokNeden = stoklu ? "Akakçe satıcı satırı: Stokta (" + stoklu + "/" + r.akakce.satir.length + " satır)" : "satıcı satırında stok yazmıyor";
        r.stokKontrol.push({ baslik: ilk.baslik, fiyat: ilk.fiyat, durum: ilk.stok, neden: ilk.stokNeden });
        akakceSatirIzi(ilk, r.akakce); // 22.98
      }
    }
    return;
  }
  // Sürüm 21.5: kuralında "stokSayfasi": false olan sitede (Letgo) ilan sayfasında stok işareti yok; yayındaki ilan var sayılır.
  if (k.stokSayfasi === false) {
    const x = r.ilgililer.find(y => !y.stokYok);
    if (x) { x.stok = "var"; x.stokNeden = "ilan yayında (sitede stok bilgisi yok)"; r.stokKontrol.push({ baslik: x.baslik, fiyat: x.fiyat, durum: "var", neden: x.stokNeden }); }
    return;
  }
  let tA = Date.now();
  try { await urunYazariDogrula(k, r); } catch (e) { } // 22.50
  if (k.urunYazar || k.urunYazarKalip || k.urunYazarKod) try { await ekBaslikYazari(k, r); } catch (e) { } // 23.6 2. tur
  if ((r.urunYazarKayit || []).length) r.asama.yazar = asamaSn(tA);
  tA = Date.now();
  // 22.54: kod modu (Hepsiburada) yazarı okuduysa 12 sn'lik tanı çalışmaz; kod modu HİÇBİR sayfada yazar okuyamadıysa tanı eskisi gibi çalışır.
  if (!(k.urunYazarKod && r.kodOkundu)) { try { await urunSayfaTaniYap(k, r); } catch (e) { } } // 22.51
  if ((r.urunTani || []).length) r.asama.tani = asamaSn(tA);
  tA = Date.now();
  let denenen = 0;
  for (const x of r.ilgililer) {
    if (r.iptal) return;
    if (x.stokYok) continue;
    // 22.35: stoğu satırın kendisinden okunmuş ilan (Sahafta eser sayfası: "Sepete Ekle", "Son 1 adet") için ürün sayfası açılmaz
    if (x.stok === "var" && x.stokNeden) { if (!r.stokKontrol.some(z => z.baslik === x.baslik && z.fiyat === x.fiyat && z.durum === "var")) r.stokKontrol.push({ baslik: x.baslik, fiyat: x.fiyat, durum: "var", neden: x.stokNeden }); break; } // 22.68: aynı satır iki kez yazılmaz
    if (denenen >= STOK_DENEME) break;
    denenen++;
    let s;
    try { s = await stokOku(x.href, r, k.stokVar, x.fiyat); } catch (e) { s = { durum: "bilinmiyor", neden: "hata: " + e }; }
    if (r.iptal) return;
    x.stok = s.durum; x.stokNeden = s.neden || ""; x.sayfaFiyat = s.fiyatDurum || ""; x.sayfaFiyatlari = s.sayfaFiyatlari || "";
    urunBilgisiAl(x, s); // 22.74 (iş 29)
    if (s.durum === "yok") x.stokYok = true;
    r.stokKontrol.push({ baslik: x.baslik, fiyat: x.fiyat, durum: s.durum, neden: s.neden || "", sayfaFiyat: x.sayfaFiyat, sayfaFiyatlari: x.sayfaFiyatlari });
    if (s.durum === "var") break;
  }
  if (denenen) r.asama.stok = asamaSn(tA);
}

async function eserSayfalariniOku(k, sorgu, r, son) {
  const kartlar = (son.items || []).filter(u => !u.eserSatiri && u.kanit !== false && ilgili(u.title + " " + (u.extra || ""), sorgu));
  const gor = new Set(), isler = [];
  for (const u of kartlar) { if (!gor.has(u.href)) { gor.add(u.href); isler.push(u); } }
  r.eser = { kart: isler.length, okunan: 0, okunamayan: 0, ilan: 0, sure: 0, aramaKart: (son.items || []).length };
  if (!isler.length) return;
  const bas = Date.now(), butce = (AYAR.sayfaSure || 40) * 1000;
  const satirlar = new Map(), okunanKart = new Set();
  await sirayla(isler, k.eserParalel || 2, async u => {
    if (r.iptal || Date.now() - r.basZaman > butce) { r.eser.butce = true; return; }
    const wv = yeniSekme(r);
    const yh = await sayfaYukle(wv, u.href, 15000);
    let d = null;
    for (let i = 0; i < 12 && !r.iptal; i++) {
      await bekle(700);
      try { d = await wv.calistir("(" + eserSaticilari.toString() + ")()"); } catch (e) { d = { satir: [], hata: String(e) }; }
      if (d && d.satir && d.satir.length) break;
    }
    try { wv.kapat(); } catch (e) { }
    if (!d || !d.satir || !d.satir.length) { r.eser.okunamayan++; r.gezi.push("eser " + String(u.href).replace(/^https?:\/\/[^\/]+/, "").slice(0, 50) + ": satır okunamadı" + (yh ? " · " + String(yh).slice(0, 40) : "") + (d && d.hata ? " · " + d.hata.slice(0, 40) : "")); return; }
    r.eser.okunan++;
    okunanKart.add(u);
    d.satir.forEach(x => {
      const anahtar = x.href || (d.url + "|" + x.satici + "|" + x.fiyat);
      if (satirlar.has(anahtar)) return;
      satirlar.set(anahtar, { title: u.title, prices: [String(x.fiyat || "").replace(/₺/g, " TL")], href: x.href || d.url, extra: String(u.extra || "").slice(0, 120) + " · " + String(x.yazi || "").slice(0, 120),
        kanit: true, supheli: false, linksiz: false, turetildi: false, ctx: "", kondisyon: String(x.kondisyon || "").toLocaleLowerCase("tr").slice(0, 30), satici: String(x.satici || "").slice(0, 60),
        kargo: String(x.kargo || "").slice(0, 60), yazarAlani: u.yazarAlani || "", stokYok: !!x.stokYok, stokVar: x.stokYok ? "" : (x.stokVar ? "eser sayfası satırı: " + x.stokVar : ""), eserSatiri: true, eser: u.href });
    });
  });
  r.eser.sure = Math.round((Date.now() - bas) / 1000);
  r.eser.ilan = satirlar.size;
  if (!satirlar.size) return;
  // okunan kartların yerine satırlar; okunamayan kartlar (ve ilgisiz kartlar) olduğu gibi kalır
  son.items = (son.items || []).filter(u => !okunanKart.has(u) && !(okunanKart.size && [...okunanKart].some(o => o.href === u.href))).concat([...satirlar.values()]);
  r.gezi.push("eser sayfaları: " + r.eser.okunan + "/" + r.eser.kart + " okundu, " + r.eser.ilan + " ilan (satıcı)" + (r.eser.okunamayan ? ", okunamayan " + r.eser.okunamayan : "") + (r.eser.butce ? ", süre bütçesi doldu" : "") + " · " + r.eser.sure + " sn");
}
// 22.41 · Yazar adından sitenin yazar sayfası adresindeki söz ("Yaşar Kemal" → "yasar-kemal"; Sahafta biçimi, /yazar/george-orwell ile doğrulandı)
function yazarAdresSozu(ad) {
  return String(ad || "").toLocaleLowerCase("tr").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
// 22.41 · Sayfada çalışır (Sahafta yazar sayfası /yazar/<ad>): eser kartları (a[href^="/urun/"]: ad, yazar, en düşük fiyat). Fiyat aralığı
// ("66₺ – 90₺") yazıyorsa en düşüğü alınır; asıl ilanlar eser sayfasından (satıcı tablosu) okunur. "Yazar Bulunamadı" → bulunamadi.
function yazarSayfasiOku() {
  try {
    var out = { title: document.title || '', url: location.href, items: [], sayi: -1, sayiYazi: '', bulunamadi: false };
    if (/yazar bulunamad/i.test(out.title)) { out.bulunamadi = true; return out; }
    var t = (document.body && document.body.innerText) || '';
    var sm = t.match(/(\d[\d.]*)\s*kitap(?![a-zçğıöşü])/i);
    if (sm) { out.sayi = parseInt(sm[1].replace(/\./g, ''), 10); out.sayiYazi = sm[0]; }
    var as = document.querySelectorAll('a[href^="/urun/"]'), gor = {};
    for (var i = 0; i < as.length; i++) {
      var a = as[i], h = a.href;
      if (gor[h] || /[?&]v=/.test(a.getAttribute('href') || '')) continue;
      var ps = a.querySelectorAll('p'), ad = '', yz = '', fy = '';
      for (var j = 0; j < ps.length; j++) {
        var pt = String(ps[j].textContent || '').replace(/\s+/g, ' ').trim();
        if (!pt) continue;
        if (/₺|\bTL\b/.test(pt)) { if (!fy) fy = pt; continue; }
        if (!ad) ad = ps[j].getAttribute('title') || pt; else if (!yz) yz = ps[j].getAttribute('title') || pt;
      }
      var fm = fy.match(/(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{2}))?\s*(?:₺|TL)/);
      if (!ad || !fm) continue;
      gor[h] = 1;
      out.items.push({ title: ad.slice(0, 140), prices: [fm[1] + ',' + (fm[2] || '00') + ' TL'], href: h, extra: String(a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 200),
        stokYok: false, ekitap: false, kanit: true, turetildi: false, linksiz: false, supheli: false, ctx: 'yazar sayfası', kondisyon: '', satici: '', yazarAlani: yz.slice(0, 80) });
    }
    return out;
  } catch (e) { return { hata: String(e), items: [] }; }
}
// Sayfada çalışır (Sahafta eser sayfası): "Satan sahaflar" tablosunun satırları.
function eserSaticilari() {
  try {
    var out = { satir: [], url: location.href };
    var rows = document.querySelectorAll('table tbody tr');
    for (var i = 0; i < rows.length; i++) {
      var tr = rows[i], sa = tr.querySelector('a[href*="/sahaflar/"]');
      if (!sa) continue;
      var td = tr.querySelectorAll('td');
      var metin = function (e) { return e ? String(e.innerText || e.textContent || '').replace(/\s+/g, ' ').trim() : ''; };
      var fiyat = metin(td[3]), kd = tr.querySelector('.e-badge-cond');
      // 22.66 (Ana 73): rozetsiz hücrede (iPad 22.65 "Yeni" satırı: "yenibaskı yılı: 2021bu ilanda:") yalnız etiket alınır: önce hücrenin ilk kutusu,
      // o boşsa bütün yazı; ikisi de "Baskı yılı" / "Bu ilanda" satırından önce kesilir (dar ekranda satırlar boşluksuz bitişiyor).
      var sade = function (m) { var k = m.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase(), n = m.length; // uzunluk korunur: kesim yeri kaymaz
        ['baskı yılı', 'bu ilanda'].forEach(function (w) { var j = k.indexOf(w); if (j >= 0 && j < n) n = j; });
        return m.slice(0, n).replace(/[★☆]/g, ' ').replace(/[İi]k[İi]nc[İi] el(?![a-zçğıöşü])/gi, ' ').replace(/\s+/g, ' ').trim(); };
      var kond = kd ? metin(kd) : ((td[1] && sade(metin(td[1].firstElementChild))) || sade(metin(td[1])));
      var ilan = '', as = tr.querySelectorAll('a[href]');
      for (var j = 0; j < as.length; j++) { if (/[?&]v=/.test(as[j].getAttribute('href') || '')) { ilan = as[j].href; break; } }
      var yazi = metin(tr), kucuk = yazi.toLocaleLowerCase('tr');
      var stokYok = /tükendi|stokta yok|satıldı/.test(kucuk);
      var sv = (yazi.match(/son \d+ adet/i) || [])[0] || (/sepete ekle|hemen al/.test(kucuk) ? 'Sepete Ekle' : '');
      if (!/\d/.test(fiyat)) continue;
      out.satir.push({ satici: metin(sa), kondisyon: kond, kargo: metin(td[2]), fiyat: fiyat, href: ilan, yazi: yazi.slice(0, 160), stokYok: stokYok, stokVar: sv });
    }
    return out;
  } catch (e) { return { satir: [], hata: String(e) }; }
}

// Gösterilecek ilanlar: stokta olmadığı bilinenler (kartta ya da ürün sayfasında) çıkarılır. En ucuz = bunların ilki.
// 22.73: yazar girilmediyse, (denetçi 7: en az 1 ilanda) görülen yazar adaylarının adı takım başlığında "fazla söz" sayılmaz.
function takimYazarSozleri(sonuclar) {
  const ek = new Set();
  if (!AKTIF_YAZAR) (sonuclar.yazarOyu || []).filter(c => c.oy >= 1).forEach(c => kelimeler(c.ad).forEach(t => ek.add(t)));
  return ek;
}
// 22.68 (motor işi 6, KARAR 02:06) · CİLT GRUPLARI satırı: numarasız aramada en az iki ayrı cilt numarası görünüyorsa her cilt ayrı grup
// (grubun en ucuz ilanı, ilan sayısı) + en altta ayrı "Takım" satırı. Liste değişmez; arayüz aynı gruplamayı x.cilt / x.ciltTakim alanlarıyla yapar.
// Yalnız başlığı aranan adla örtüşen ilanlar ([A]/[B]/[-], ad eksik değil) sayılır.
// 22.81 (Ana 88): iPad 22.80 «Sefiller»: «Takım: en ucuz 8,32 TL Trendyol» (tek cilt ≥ 60 TL; 22.74'te 96,92 TL idi) — okuma hatası olabilir, kart metni raporda yoktu.
// Takım fiyatı, sitelerde görülen en ucuz TEK cilt ilanının yarısından azsa «fiyatı şüpheli» sayılır (en ucuz takım sayılmaz, gizlenmez); tek cilt ilanı yoksa denetim yapılmaz.
const TAKIM_SUPHE_ORAN = 0.5;
function takimMinCilt(sonuclar) { let m = Infinity; for (const r of sonuclar || []) for (const x of gorunenler(r)) if (x.cilt && !x.diziCilt && !x.adEksik && x.derece !== "C" && x.fiyat > 0) m = Math.min(m, x.fiyat); return m; }
// 23.6 (H39) · YALNIZ çok ciltli eserde, adın HEMEN ardındaki «yıl-yıl» eserin bir bölümünü gösterir: Kitantik 42,50 TL «Falih Rıfkı Atay Çankaya 1905-1913/ Sözcü». Sıra ve puan değişmez; ilanda yazar ve sitenin «en ucuzu» sayılmaz
// (sitede başka uygun ilan varsa). Yazarın doğum-ölüm yılı («Atay 1894-1971»), sonu başından küçük ya da eşit yıl, tek yıl sayılmaz; aranan adda yıl aralığı varsa uygulanmaz.
function parcaYilBul(baslik, sorgu) {
  const re = /(?:1[6-9]|20)\d\d\s*[-–—\/]\s*((?:1[6-9]|20)\d\d)(?!\d)/; if (re.test(String(sorgu || ""))) return ""; const b = String(baslik || ""), m = b.match(re); if (!m || /[\d.,-]$/.test(b.slice(0, m.index).trim().slice(-1))) return "";
  const once = kelimeler(b.slice(0, m.index)), q = kelimeler(sorgu); if (!q.length || !q.every((w, i) => sozEsit(w, once[once.length - q.length + i] || ""))) return "";
  const bas = +m[0].slice(0, 4), son = +m[1]; return son > bas && son - bas <= 60 ? bas + "-" + son : "";
}
// 23.6 2. tur (denetçi 1, B1; ana sohbet kararı): «Nutuk 1919-1927» kitabın TAMAMIDIR (7 gerçek ilan yanlış işaretleniyordu). Tek başına yıl aralığı parça kanıtı değildir:
//  (a) aramada birbirini kapsamayan en az 2 AYRI yıl aralığı varsa (Tek Adam 1881-1919, 1919-1922, 1922-1938) ilan cilt gibi parçadır, «en ucuz» sayılmaz; başka bir aralığı içine alan aralık (1919-1927 ↔ 1919-1923) parça sayılmaz;
//  (b) tek aralık yalnız BİR sitede ve eser çok ciltliyse yalnız yazı eklenir (parcaYilNot); sıra ve «en ucuz» değişmez; (c) aynı aralık 2+ sitedeyse hiçbir şey yapılmaz.
const COKCILT_EK_SURE = 60000; // çok ciltli eserin ek sayfaları (H38), site bu süreyi geçtiyse açılmaz
function parcaYilYazi(x) { return "başlıkta yıl aralığı: " + x.parcaYilNot + "; eserin bir bölümü olabilir"; }
function parcaYillari(kume) { // kume: Map(aralık → Set(site)); parça sayılan aralıklar
  const l = [...kume.keys()].map(a => a.split("-").map(Number)), ayri = (p, q) => p[1] <= q[0] || q[1] <= p[0];
  return new Set(l.filter(p => l.some(q => ayri(p, q)) && !l.some(q => q !== p && p[0] <= q[0] && p[1] >= q[1])).map(p => p.join("-")));
}
function parcaIsaretle(sonuclar) {
  const sorgu = sonuclar.sorgu || EK_SORGU || "", cok = cokCiltliEser(sonuclar), kume = new Map(), l = [];
  (sonuclar || []).forEach(r => { if (r && r.k) (r.ilgililer || []).forEach(x => { if (x.parcaPuan) { x.puan -= 1; x.parcaPuan = 0; } x.parcaYil = ""; x.parcaYilNot = ""; const y = yeniYazi() && !x.cilt ? parcaYilBul(x.baslik, sorgu) : ""; if (!y) return; l.push({ x, y }); if (!kume.has(y)) kume.set(y, new Set()); kume.get(y).add(r.k.id); }); });
  const parca = parcaYillari(kume);
  l.forEach(({ x, y }) => { if (parca.has(y)) { x.parcaYil = y; if (!x.parcaPuan) { x.parcaPuan = 1; x.puan += 1; } /* 3. tur (denetçi 1 K1): numaralı cilt gibi +1; genel listede bütün kitabın üstünde durmasın (Tek Adam) */ } else if (cok && kume.size === 1 && kume.get(y).size === 1) x.parcaYilNot = y; });
  if (parca.size) sonuclar.forEach(r => { if (r && r.k && (r.ilgililer || []).some(x => x.parcaPuan)) r.ilgililer.sort(ilanSira); });
}
// 23.6 (H4): numaralı cilt ilanı hiç yoksa ölçü sonsuz kalıyor, denetim çalışmıyordu: 8,32 TL okunan takım (iPad 22.80, gerçek okuma hatası) «Tam metin: 8,32 TL» diye en üste çıkabiliyordu. O durumda ölçü, sitelerdeki en ucuz NUMARASIZ tek
// cilttir (başlığı uyan, fiyatı şüpheli olmayan; kişi ilanı sayılmaz; en az 3 ilan). Takım bunun yarısından da ucuzsa önerilmez, raporda «fiyatı şüpheli takım» diye yazar. Kitapyurdu 80,99 TL (7 cilt, 1.757 s.) gibi gerçekten ucuz takım etkilenmez.
function takimTekMin(sonuclar) { const l = []; for (const r of sonuclar || []) if (r && r.k && r.k.tur !== "ikinciel") gorunenler(r).forEach(x => { if (!x.cilt && !x.adEksik && x.derece !== "C" && !x.supheliFiyat && !x.kartIciSuphe && x.fiyat > 0) l.push(x.fiyat); }); return l.length >= 3 ? Math.min(...l) : Infinity; }
function takimOlcuFiyat(sonuclar) { const m = takimMinCilt(sonuclar); return isFinite(m) ? m : takimTekMin(sonuclar); }
function takimFiyatSuphe(x, minCilt) { return isFinite(minCilt) && x.fiyat < minCilt * TAKIM_SUPHE_ORAN; }
function ciltGruplariSatir(sorgu, sonuclar, girinti) {
  if (ARANAN_TAKIM || sorguCilt(sorgu).cilt || sorguCilt(sorgu).takim) return []; // (sözle takım aramasında da gruplama yapılmaz)
  const g = {}; let takim = null, takimSay = 0; const karisik = [], eksikler = [], suphe = []; const minC = takimMinCilt(sonuclar);
  const ek = takimYazarSozleri(sonuclar);
  for (const r of sonuclar) for (const x of gorunenler(r)) { if (!x.cilt || x.diziCilt || x.adEksik || x.derece === "C") continue; (g[x.cilt] = g[x.cilt] || []).push({ site: r.k.ad, x, k: r.k }); }
  const nolar = Object.keys(g).map(Number).sort((a, b) => a - b);
  if (nolar.length < 2) return [];
  const enCok = ciltEnCok(nolar.flatMap(n => g[n].map(t => [t.site, n])));
  for (const r of sonuclar) for (const x of (r.takimlar || [])) {
    if (x.stokYok || x.adEksik) continue;
    if (setKarisikMi(x.baslik, sorgu, ek, x.kart)) { karisik.push({ site: r.k.ad, x }); continue; }
    if (takimEksikMi(x, enCok)) { eksikler.push({ site: r.k.ad, x }); continue; } // 22.74 (iş 10)
    if (takimFiyatSuphe(x, minC)) { suphe.push({ site: r.k.ad, x }); continue; } // 22.81
    takimSay++; if (!takim || x.fiyat < takim.x.fiyat) takim = { site: r.k.ad, x };
  }
  const out = [girinti + "CİLT GRUPLARI (numarasız arama; her cilt kendi içinde ucuzdan pahalıya; yalnız başlığı uyan ilanlar):"];
  nolar.forEach(n => { const l = g[n].sort((a, b) => a.x.fiyat - b.x.fiyat); const t = l[0]; out.push(girinti + "   Cilt " + n + ": en ucuz " + tl(t.x.fiyat) + " · " + t.site + " · \"" + kes(t.x.baslik, 45) + "\" [" + t.x.derece + "]" + stokYazisi(t.k, t.x) + " · " + l.length + " ilan"); });
  out.push(girinti + "   Takım: " + (takim ? "en ucuz " + tl(takim.x.fiyat) + " · " + takim.site + " · \"" + kes(takim.x.baslik, 45) + "\"" + (takim.x.stok === "var" ? "" : " [stok doğrulanmadı]") + " · " + takimSay + " ilan" : "yalnız bu kitaptan oluşan takım ilanı görülmedi"));
  if (takim && takim.x.kart) out.push(girinti + "      en ucuz takımın kartı: " + String(takim.x.kart).slice(0, 200)); // 22.81
  if (suphe.length) { suphe.sort((a, b) => a.x.fiyat - b.x.fiyat); out.push(girinti + "      fiyatı şüpheli (en ucuz tek ciltten bariz düşük; takım en ucuzu sayılmadı): " + suphe.length + " ilan · " + suphe.slice(0, 2).map(k => tl(k.x.fiyat) + " " + k.site + " \"" + kes(k.x.baslik, 50) + "\" · kart: " + String(k.x.kart || "-").slice(0, 160)).join(" | ")); }
  if (eksikler.length) {
    eksikler.sort((a, b) => a.x.fiyat - b.x.fiyat);
    const ucuz = eksikler.filter(k => !takim || k.x.fiyat < takim.x.fiyat).slice(0, 3);
    out.push(girinti + "      eksik takım olabilir (en az iki sitede " + enCok + ". cilt görüldü; takım en ucuzu sayılmadı): " + eksikler.length + " ilan" + (ucuz.length ? " · daha ucuz olanlar: " + ucuz.map(k => tl(k.x.fiyat) + " " + k.site + " \"" + kes(k.x.baslik, 70) + "\" (" + (k.x.takimDizi || k.x.takimSayi) + " cilt)").join(" | ") : ""));
  }
  if (karisik.length) {
    karisik.sort((a, b) => a.x.fiyat - b.x.fiyat);
    const ucuz = karisik.filter(k => !takim || k.x.fiyat < takim.x.fiyat).slice(0, 3);
    out.push(girinti + "      başka eserle paket, hediyeli ya da uyarlama olabilir (takım en ucuzu sayılmadı): " + karisik.length + " ilan" + (ucuz.length ? " · daha ucuz olanlar: " + ucuz.map(k => tl(k.x.fiyat) + " " + k.site + " \"" + kes(k.x.baslik, 70) + "\"").join(" | ") : ""));
  }
  return out;
}
// 22.74 (Ana 84, iş 10): numarasız aramada takımın cilt sayısı sitelerde görülen en büyük cilt numarasından azsa eksik takımdır
// (Mac 11.12 «İnce Memed»: Akakçe 750 TL "İnce Memed 1 - İnce Memed 2 - 2 Kitap" 4 ciltlik eserin "Takım en ucuzu" sayılıyordu). Gizlenmez, ayrı satırda.
// Denetçi Y2: ölçü baskıdan bağımsız olduğu için yalnız AÇIK NUMARALI dizi ("İnce Memed 1 - İnce Memed 2") eksik sayılır; "Sefiller 2 Cilt Takım" (kaç cilt olduğu)
// tam bir 2 ciltlik baskı olabilir, dokunulmaz. enCok, en az 2 ayrı sitede görülen en büyük cilt numarasıdır (ciltEnCok).
function takimEksikMi(x, enCok) { const n = x.takimDizi || 0; return !!(x.takimEksikYazi || (enCok >= 2 && n >= 2 && n < enCok)); }
function ciltEnCok(liste) { const site = {}; liste.forEach(([s, c]) => { (site[c] = site[c] || new Set()).add(s); }); const ok = Object.keys(site).map(Number).filter(c => site[c].size >= 2); return ok.length ? Math.max(...ok) : 0; }
function gorunenler(r) { return (r.ilgililer || []).filter(x => !x.stokYok); }
// 22.38 (Ana 48): şüpheli kalan ilanın neden doğrulanamadığı (rapor için)
function dogrulanamadiNeden(x) {
  if (!x.stok) return x.dogrulamaSiniri || "ürün sayfası açılmadı"; // 22.73 (iş 12): neden açılmadığı
  if (x.stok !== "var") return "stok " + x.stok;
  if (!x.sayfaFiyat) return "sayfada kart fiyatı aranamadı";
  return "kart fiyatı " + x.sayfaFiyat + (x.sayfaFiyatlari ? " (stok işareti yanındaki fiyatlar: " + x.sayfaFiyatlari + ")" : "");
}
// 22.38 (Ana 48): gösterilen en ucuzdan daha ucuz ama fiyatı doğrulanamayan ilan gizli kalmasın (açıklanmamış eksik sıfır)
function dogrulanamadiNotu(r) {
  const u8 = r.ucuzDogrula; // 22.68 (motor işi 8)
  const u8s = u8 ? " · DAHA UCUZ İLAN DOĞRULAMASI: aday " + u8.aday + " · açılan " + u8.acilan + " · fiyatı doğrulandı " + u8.dogrulanan + " · stokta yok " + u8.yok + " · " + u8.sn + " sn" : "";
  const k2 = k2Notu(r); // 23.4 (K2)
  return dogrulanamadiNotu0(r) + (k2 ? " · " + k2 : "") + u8s;
}
function dogrulanamadiNotu0(r) {
  const ilk = enUcuz(r);
  const l = gorunenler(r).filter(x => x.supheliFiyat && (!ilk || x.fiyat < ilk.fiyat)).sort((a, b) => a.fiyat - b.fiyat);
  return l.length ? " · DAHA UCUZ AMA FİYATI DOĞRULANAMADI " + l.length + ": " + l.slice(0, 3).map(x => tl(x.fiyat) + " \"" + kes(x.baslik, 40) + "\" (" + dogrulanamadiNeden(x) + ")").join(" | ") : "";
}
function enUcuz(r) {
  const g0 = gorunenler(r), g = g0[0] && g0[0].parcaYil && g0.some(x => !x.parcaYil && !x.uyarlama && x.derece !== "C") ? g0.filter(x => !x.parcaYil) : g0, ilk = g[0] || null; // 23.6 (H39)
  if (KARAR.K2 && ilk && baskiDenetlenemedi(ilk)) return g.find(x => x.stok === "var" && x.puan <= ilk.puan) || ilk;
  return ilk;
}
// 23.4 (Ana 110) · K2: ürün sayfası denenip AÇILAMAYAN ilan (baskısı görülemedi) sitenin «en ucuzu» seçilmez; ilan yerinde, fiyatıyla ve «baskısı denetlenemedi» yazısıyla kalır.
// Yerine yalnız sayfası açılıp stoğu görülmüş ve sıralama puanı daha kötü OLMAYAN ilan geçer (işaretli kısa baskı, [B]/[C] ilan geçmez); böyle ilan yoksa en ucuz değişmez, yalnız yazı eklenir.
// Neden: iPad 23.2 Nutuk D&R 97,35 · Kitapseç 204 · Kitapyurdu 107,25 «30 sn'de kesildi» ve en ucuz göründü; 23.3'te sayfaları açılınca üçü de kısa/sadeleştirilmiş çıktı.
// Yalnız bu nedenler «açılamadı» sayılır (Kural 41, sözün BAŞINDA aranır). «işaret bulunamadı», «hata: …», «teklif listesi …», Akakçe ve Letgo nedenleri sayılmaz: sayfa açılmış ya da hiç yok.
const K2_ACILAMADI = /^(?:sıralama sonrası(?:, yeniden deneme)?: |ucuz ilan doğrulaması: )?(?:sayfa açılmadı: |sayfa boş(?: \(|$)|sayfa çok kısa(?: \(|$)|ENGEL: |sekme betiğe yanıt vermedi|\d+ sn'de kesildi$)/;
function baskiDenetlenemedi(x) { return !!(KARAR.K2 && x && x.stok === "bilinmiyor" && !x.linksiz && !x.uyarlama && !x.sayfaSayisi && !x.sayfaAralik && !x.kisaltmaSozu && K2_ACILAMADI.test(x.stokNeden || "")); }
function k2Aday(x) { return baskiDenetlenemedi(x) && !x.k2Denendi && !/ENGEL|yeni sekmede açıldı|YENİDEN DENEME/.test(x.stokNeden); } // engelde ısrar yok; aynı adımda zaten ikinci kez açılmış sayfa üçüncü kez açılmaz
function k2Notu(r) {
  const ilk = enUcuz(r), l = KARAR.K2 && ilk ? gorunenler(r).filter(x => x !== ilk && x.fiyat < ilk.fiyat && baskiDenetlenemedi(x)) : [];
  return l.length ? "DAHA UCUZ AMA BASKISI DENETLENEMEDİ " + l.length + " (ürün sayfası açılamadı; en ucuz sayılmadı): " + l.slice(0, 3).map(x => tl(x.fiyat) + " \"" + kes(x.baslik, 40) + "\"" + (x.k2Denendi ? " (iki kez denendi)" : "")).join(" | ") : "";
}
// 22.73 (iş 27): gösterilen en ucuzdan daha ucuz uyarlama ilanları (en ucuz kendisi uyarlamaysa boş: o zaman zaten görünüyor)
function uyarlamaUcuzlar(liste, en, al) { al = al || (x => x); return en && !al(en).uyarlama ? liste.filter(t => al(t).uyarlama && al(t).fiyat < al(en).fiyat).sort((a, b) => al(a).fiyat - al(b).fiyat) : []; }
const UYARLAMA_SATIRI = "daha ucuz ama kısaltılmış ya da çocuk/gençlik baskısı olabilir (en ucuz sayılmadı)";
// 22.32: sıralama sonrası stok denetiminin süresi (sitenin kendi süresine eklenir; 0 ise yazılmaz)
// 22.44 (Ana 61): site başına arama sayfasının açılışı — tarayıcının kendi ölçümü: ilk bayt (sunucunun cevaba başlaması) / yüklenme (sn).
// İlk bayt büyükse bekleyiş sitenin sunucusunda (Dost ≈10–11 sn, Mac 27.11); ikisi de büyükse bağlantı ya da sayfa ağır olabilir.
function acilisSatiri(sonuclar) {
  const sn = ms => ms >= 0 ? (Math.round(ms / 100) / 10).toFixed(1).replace(".", ",") : (ms === -2 ? "bitmedi" : "?"); // -2: okunduğunda sayfa yüklenmesi bitmemişti
  return "Açılış (arama sayfası; ilk bayt / yüklenme, sn): " + sonuclar.map(r => r.k.ad + " " + ((r.acilis || []).length ? r.acilis.map(a => (r.acilis.length > 1 ? (a.tur === "ad+yazar" ? "dar " : a.tur === "numarasız ad" ? "numarasız " : "geniş ") : "") + sn(a.ilkBayt) + "/" + sn(a.yuk) + (a.hata ? " (" + a.hata + ")" : "")).join(" + ") : "-")).join(" · ");
}
function ekSure(r) { return r && r.stokTamamSure ? " (+" + r.stokTamamSure + " sn sıralama sonrası)" : ""; }
function stokSirasi(r) {
  return (r.stokKontrol || []).map(x => tl(x.fiyat) + " " + x.durum + " (" + x.neden + ")" + (x.sayfaFiyat ? " · sayfada kart fiyatı: " + x.sayfaFiyat + (x.sayfaFiyat !== "aynı" && x.sayfaFiyatlari ? " (stok işareti yanındaki fiyatlar: " + x.sayfaFiyatlari + ")" : "") : "")).join(" → ");
}

// Sürüm 22.5 · FİYAT DENETİMİ (siteler arası). Yalnız YAZAR GİRİLDİYSE çalışır (yazarsız aramada öteki siteler başka kitap olabilir).
// Referans: her yeni-kitap sitesinin en ucuz A DERECELİ (başlık tam + yazar kartta görüldü, kısmi/uyarlama izi yok) ilanı. Aday: bir sitenin A/B (puan ≤1) ilanı.
// Aday fiyatı, ÖTEKİ en az 2 yeni-kitap sitesinin referanslarının ortancasının YARISINDAN düşükse "fiyat şüpheli" (+5 puan; ilan gizlenmez, okunan fiyatlar rapora yazılır).
// Referanslar işaretlemeden ÖNCE alınır: sonuç sitelerin sırasına bağlı değildir. Neden: Hepsiburada 12,90 TL (öteki sitelerde ~230 TL), BKM üç ayrı kitapta tam 100,00 TL; sebep henüz kanıtlanmadı.
function fiyatDenetle(sonuclar) {
  if (!AKTIF_YAZAR) return;
  const yeniler = (sonuclar || []).filter(r => r && r.k && r.k.tur === "yeni" && Array.isArray(r.ilgililer));
  const gecerli = v => typeof v === "number" && isFinite(v) && v > 0;
  // 22.68 (motor işi 6): karşılaştırma aynı cilt grubunda yapılır (cilt numarası yok = 0; cilt N = N). iPad 22.67 "İnce Memed": tek ciltler takım/öteki cilt
  // fiyatlarıyla karşılaştırılıp yanlış [FİYAT ŞÜPHELİ] alıyordu. Cilt ilanının [kısmi cilt] puanı (1) kıyas ölçütüne katılmaz.
  const temelPuan = x => x.puan - (x.cilt && x.kismi ? 1 : 0) - (x.uyarlama ? UYARLAMA_PUAN - 1 : 0); // 22.73 denetçi 8: uyarlama eskisi gibi +1 sayılır (fiyat şüphesi denetimi zayıflamasın)
  const grup = x => x.cilt || 0;
  const gruplar = new Set(); yeniler.forEach(r => r.ilgililer.forEach(x => gruplar.add(grup(x))));
  const refG = {};
  gruplar.forEach(g => { refG[g] = yeniler.map(r => r.ilgililer.filter(x => grup(x) === g && !x.stokYok && x.derece === "A" && temelPuan(x) === 0 && gecerli(x.fiyat)).map(x => x.fiyat).sort((a, b) => a - b)[0]); });
  yeniler.forEach((r, i) => {
    const ortaG = {};
    gruplar.forEach(g => { const d = refG[g].filter((v, j) => j !== i && gecerli(v)).sort((a, b) => a - b); if (d.length >= 2) ortaG[g] = d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2; });
    r.ilgililer.forEach(x => {
      const orta = ortaG[grup(x)] || (grup(x) ? ortaG[0] : 0); // 22.68 (denetçi O3b): yalnız bu sitede görülen "cilt" (ör. "13,5x21") kıyassız kalmasın
      if (orta && temelPuan(x) <= 1 && gecerli(x.fiyat) && x.fiyat < orta * 0.5) {
        // 22.38 (Ana 48, Fatih: seçenek A): stoğu "var" ve kart fiyatı ürün sayfasında aynı görülen ilan şüpheli sayılmaz.
        if (x.stok === "var" && x.sayfaFiyat === "aynı") x.dusukDogrulandi = orta;
        else { x.supheliFiyat = orta; x.puan += 5; }
      }
    });
    r.ilgililer.sort(ilanSira);
  });
}

// Sürüm 22.32 · TAMAMLAYICI STOK DENETİMİ. Stok sırası her sitenin kendi işinde, o anki sıraya göre yapılır; siteler bitince
// fiyatDenetle (+5 [FİYAT ŞÜPHELİ]) ve yazarsizDegerlendir (+2 [C]) puan ekleyip listeyi YENİDEN sıralar. Böylece stoğu "var" bulunan
// ilan aşağı iner, stoğu hiç sınanmamış ilan "en ucuz" olur (iPad 22.31, Hayvan Çiftliği + George Orwell: Kitapyurdu en ucuz 66,20 TL
// STOĞU DOĞRULANMADI · stok sırası 24,90 TL var; BKM 45,00 ↔ 35,50 aynı desen). Burada son sıraya göre, en üstteki ilan hiç sınanmadıysa
// stok sırası kaldığı yerden sürdürülür: sınanmış ilan yeniden açılmaz, en çok STOK_DENEME yeni sayfa, site başına en çok 30 sn, siteler aynı anda.
// Raporda "sıralama sonrası" diye ayrı görünür. Sıralama değişmediyse hiçbir sayfa açılmaz.
// 23.5 (Ana 111) · K10 · ÖNCE TAKIMIN STOĞU. K1 ölçüsü kurulan eserde (Sefiller) sitenin en ucuz tam metin takımının ürün sayfası, kısa tek ciltlerden ÖNCE açılır.
// Neden [KANITLI iPad 23.4 Sefiller]: işaret 29 → 171 olunca stok sırası kısa baskıları tek tek açtı (Kitapseç 26, n11 18 kayıt); sınır dolunca üstte hiç bakılmamış ilan kaldı (3 site KISMEN), önerilen takımın stoğuna ise bakılmadı.
// Stoğu görülen takım r.takimTam olur: site onu «en ucuz» gösterir, sayfası bilinmeyen tek ciltler fiyatıyla listede kalır; bunlardan en çok K10_TEK tanesi açılır. Takım doğrulanamazsa hiçbir şey değişmez (23.4 yolu).
// Letgo gibi stok sayfası olmayan siteye ve ürün sayfası olmayan Akakçe kartına dokunulmaz. Site başına en çok 3 sayfa, 20 sn; siteler en çok ayniAnda kadar birlikte (kurallar.json: 6).
const K10_KISA = 4; // 23.6 (H1): sayfası açılıp kısa çıkan ilan 4 hakkı yemez (en çok 4 ek sayfa; site başına toplam 8). Neden: Hepsiburada 73,00 ve Kitapseç 85,00 (152 s.) 23.5'te uyarısını kaybetti
const K10_TEK = 4, K10_TAKIM = 3, K10_SURE = 20000;
async function takimDogrula(sonuclar) {
  const t = sonuclar && sonuclar.kisaltma && sonuclar.kisaltma.tam; if (!KARAR.K10 || !KARAR.K1 || !t || !t.T) return;
  await sirayla(sonuclar, AYAR.ayniAnda || 4, async r => {
    if (!r || !r.k || r.yavas || r.iptal || r.k.stokSayfasi === false || !gorunenler(r).some(x => !x.cilt)) return;
    if (r.k.detay === "akakce" ? !(r.akakce && r.akakce.adres) : !(r.stokKontrol || []).length) return;
    const l = uygunTakimlar(sonuclar).filter(z => r.takimlar.includes(z.x) && z.x.href && !z.x.linksiz).slice(0, K10_TAKIM), h = { iptal: false, kural: r.k, k2YukleMs: 10000, basZaman: Date.now() - (SITE_SURE_SINIRI * 1000 - K10_SURE) }, bas = Date.now(); if (!l.length) return;
    r.k10 = []; let simdiki = null;
    const is = (async () => {
      for (const z of l) {
        if (h.iptal) return; const x = z.x; let s; simdiki = x;
        if (x.stok !== "var") {
          h.stokYeniden = !!r.k.stokYeniden; h.isaretDenendi = !!r.isaretDenendi; h.stokEngelDenendi = !!r.stokEngelDenendi;
          try {
            if (r.k.detay === "akakce") { const a = await akakceDetay(x.href, h), n = (a.satir || []).filter(y => /stokta(?! yok)/i.test(y)).length; s = { durum: n ? "var" : "bilinmiyor", neden: n ? "Akakçe satıcı satırı: Stokta (" + n + "/" + a.satir.length + " satır)" : "satıcı satırında stok yazmıyor" }; if (!h.iptal) akakceSatirIzi(x, a); }
            else s = await stokOku(x.href, h, r.k.stokVar, x.fiyat);
          } catch (e) { s = { durum: "bilinmiyor", neden: "hata: " + e }; }
          if (h.stokEngelDenendi) r.stokEngelDenendi = true; if (h.isaretDenendi) r.isaretDenendi = true;
          sekmeleriBosalt(h); if (h.iptal) return;
          x.stok = s.durum; x.stokNeden = "takım denetimi: " + (s.neden || ""); x.sayfaFiyat = s.fiyatDurum || ""; x.sayfaFiyatlari = s.sayfaFiyatlari || ""; urunBilgisiAl(x, s); if (s.durum === "yok") x.stokYok = true;
        }
        const n = x.sayfaSayisi || 0, kisa = n && n < t.T * KISALTMA_UYUM ? n + " sayfa: tam metin değil" : KISALTMA_ACIK_SOZ.test(x.kisaltmaSozu || "") ? "açıklamada «" + x.kisaltmaSozu + "»" : "";
        if (kisa) x.takimKisa = kisa;
        r.k10.push({ fiyat: x.fiyat, baslik: x.baslik, durum: x.stok, neden: kisa || x.stokNeden || "" });
        if (x.stok === "var" && !kisa) { r.takimTam = x; return; }
        if (s && s.engel) return; // engelde ısrar yok
      }
    })();
    const kim = await Promise.race([is.then(() => "bitti", () => "bitti"), bekle(K10_SURE).then(() => "zaman")]);
    if (kim === "zaman") { h.iptal = true; if (simdiki && !r.takimTam) r.k10.push({ fiyat: simdiki.fiyat, baslik: simdiki.baslik, durum: "bilinmiyor", neden: K10_SURE / 1000 + " sn'de kesildi" }); }
    sekmeleriKapat(h); r.stokTamamSure = (r.stokTamamSure || 0) + Math.round((Date.now() - bas) / 1000);
  });
}
function takimDogrulaSatiri(sonuclar) {
  const l = (sonuclar || []).filter(r => r && r.k10 && r.k10.length); if (!l.length) return "";
  return "TAKIMIN STOĞU (23.5, K10): " + l.filter(r => r.takimTam).length + " / " + l.length + " sitede " + (yeniYazi() ? "takım stokta görüldü (sayfası bilinen ya da «tam metin» yazan " + l.filter(r => r.takimTam && takimAdi(r.takimTam, takimSayfasi(r.takimTam)) === "tam metin takım").length + ", sayfa sayısı bilinmeyen " + l.filter(r => r.takimTam && takimAdi(r.takimTam, takimSayfasi(r.takimTam)) !== "tam metin takım").length + ")" : "tam metin takım stokta görüldü") + " · " + l.map(r => r.k.ad + " " + r.k10.map(z => tl(z.fiyat) + " " + z.durum + (z.durum === "var" && !/tam metin değil|açıklamada/.test(z.neden) ? "" : " (" + kes(z.neden, 60) + ")")).join(" → ")).join(" | ");
}
async function stokTamamla(sonuclar, k2Tur) {
  // 23.4 (K2): k2Tur = açılamayan ilanın ikinci denemesi (stokYenidenDene çağırır): aynı döngü, pencere 20 sn, yalnız k2Aday ilanlar yeniden açılır.
  const pencere = k2Tur ? 20 : 30, onEk = k2Tur ? "sıralama sonrası, yeniden deneme: " : "sıralama sonrası: ";
  // 22.32 (bağımsız denetim): siteler en çok "ayniAnda" (4) tanesi birlikte denetlenir; aynı anda açık sekme sayısı sınırlı kalır.
  await sirayla(sonuclar || [], AYAR.ayniAnda || 4, async r => {
    if (!r || !r.k || r.yavas || r.iptal) return;
    const g = gorunenler(r), ilk = r.k.detay === "akakce" ? akakceIlk(g) : g[0];
    if (!ilk) return;
    // Letgo gibi stok sayfası olmayan site: yayındaki ilan "var" sayılır; yeni en üstteki ilan da öyle işaretlenir (sayfa açılmaz).
    if (r.k.stokSayfasi === false) {
      if ((r.stokKontrol || []).length && !ilk.stok) { ilk.stok = "var"; ilk.stokNeden = "sıralama sonrası: ilan yayında (sitede stok bilgisi yok)"; r.stokKontrol.push({ baslik: ilk.baslik, fiyat: ilk.fiyat, durum: "var", neden: ilk.stokNeden }); }
      return;
    }
    const h = { iptal: false }; // ayrı sekme sahibi: sitenin sekmeleri siteSinirli'de kapatıldı
    const bas = Date.now();
    // Akakçe: satıcı satırları eski en üstteki ilana aitse yeni en üstteki ilan için yeniden okunur (tek sayfa).
    // 22.98: okunan satır ilanı kısaltılmış baskı diye aşağı indirirse yeni en üstteki okunur (en çok 3 sayfa).
    if (r.k.detay === "akakce") {
      if (!r.akakce || !r.akakce.adres) return;
      for (let tur = 0, ust = ilk; tur < 3 && ust && r.akakce.adres !== ust.href && (tur === 0 || !ust.stok); tur++, ust = akakceIlk(gorunenler(r))) {
        let d = null; const ha = { iptal: false };
        const kim = await Promise.race([akakceDetay(ust.href, ha).then(x => { d = x; return "bitti"; }, () => "bitti"), bekle(30000).then(() => "zaman")]);
        ha.iptal = true; sekmeleriKapat(ha);
        if (kim === "zaman" || !d) { r.akakce = { satir: [], adres: ust.href, hata: "sıralama sonrası: 30 sn'de okunamadı" }; ust.stok = "bilinmiyor"; ust.stokNeden = "sıralama sonrası: satıcı satırı okunamadı"; }
        else {
          r.akakce = d;
          const stoklu = (d.satir || []).filter(x => /stokta(?! yok)/i.test(x)).length;
          ust.stok = stoklu ? "var" : "bilinmiyor";
          ust.stokNeden = "sıralama sonrası: " + (stoklu ? "Akakçe satıcı satırı: Stokta (" + stoklu + "/" + d.satir.length + " satır)" : "satıcı satırında stok yazmıyor");
          akakceSatirIzi(ust, d);
        }
        r.stokKontrol.push({ baslik: ust.baslik, fiyat: ust.fiyat, durum: ust.stok, neden: ust.stokNeden });
        if (kisaltmaUygula(ust) !== "isaret") break;
        r.ilgililer.sort(ilanSira);
      }
      r.stokTamamSure = (r.stokTamamSure || 0) + Math.round((Date.now() - bas) / 1000);
      return;
    }
    if (!(r.stokKontrol || []).length) return; // site kendi stok sırasını hiç yapmadı: burada da yapılmaz
    // Tetik (yalnız yeniden sıralama sonrası olabilir; sitenin kendi döngüsü görünen ilk ilanı her zaman sınar):
    // (a) en üstteki ilan hiç sınanmadı, ya da (b) stoğu "var" bulunan ilanın üstüne sınanmamış bir ilan çıktı
    // (ör. üstte "bilinmiyor" ilan, sonra sınanmamış ilan, doğrulanan ilan aşağıda). Sıralama değişmediyse ikisi de olmaz.
    const vi = g.findIndex(x => x.stok === "var");
    if (!k2Tur && ilk.stok && !(vi > 0 && g.slice(0, vi).some(x => !x.stok))) return;
    let simdiki = null, kisaltmaDegisti = false;
    const is = (async () => {
      let denenen = 0, acilan = 0;
      for (const x of r.ilgililer) {
        if (h.iptal) return;
        if (x.stokYok) continue;
        if (x.stok === "var") return; // daha önce stoğu doğrulanan ilana gelindi: üstündekilerin hepsi yok ya da bilinmiyor
        if (k2Tur && k2Aday(x) && denenen < STOK_DENEME && acilan < STOK_SIRA_UST) { x.k2Denendi = true; x.k2IlkNeden = x.stokNeden; x.stok = ""; } // 23.4 (K2): bir kez daha denenir
        if (x.stok) continue; // bilinmiyor: daha önce sınandı, yeniden açılmaz
        if (r.takimTam && (x.uyarlama || (r.k10Tek || 0) >= K10_TEK)) return; // 23.5 (K10): sitenin önerisi stoğu görülmüş takım; işaretli kısa baskı açılmaz, sayfası bilinmeyen en çok 4 tek cilt açılır
        if (denenen >= STOK_DENEME) return; if (acilan >= STOK_SIRA_UST) { r.stokUstSinir = acilan; return; } // 22.80: üst sınır notu yalnız gerçek neden üst sınırsa // 22.79: sınır dolup sınanmamış ilan kaldıysa rapora not (stokUstSinirSatiri) // 22.77: kısaltılmış çıkan sayfa hakkı yemez · 22.78: toplam sınır 7 → 12 (iPad 22.77 «Nutuk» BKM: 7 sayfanın hepsi kısa baskı çıktı, işaretsiz ilk ilana gelinemedi); 30 sn sınırı aynı
        denenen++; acilan++; simdiki = x; if (r.takimTam) r.k10Tek = (r.k10Tek || 0) + 1;
        let s;
        h.stokYeniden = !!r.k.stokYeniden; h.isaretDenendi = !!r.isaretDenendi; h.kural = r.k; // 22.97 · 22.99: kural (yalnız kısaltma okuyucusu için)
        h.stokEngelDenendi = !!r.stokEngelDenendi; // 22.64 (denetçi 5): sitenin ENGEL yeniden deneme hakkı burada da sayılır
        if (!h.basZaman) h.basZaman = bas - (SITE_SURE_SINIRI - pencere) * 1000; // 22.64 (denetçi v2): kalan süre bu işin 30 sn penceresine göre (yeniden deneme sığmaz, nedeni yazılır)
        if (KARAR.K2) h.k2YukleMs = 10000; // 23.4 (K2, Avcı 5): tek yavaş sayfa pencerenin tamamını yemesin
        try { s = await stokOku(x.href, h, r.k.stokVar, x.fiyat); } catch (e) { s = { durum: "bilinmiyor", neden: "hata: " + e }; }
        if (h.stokEngelDenendi) r.stokEngelDenendi = true;
        if (h.isaretDenendi) r.isaretDenendi = true;
        sekmeleriBosalt(h); // 22.79: bu sayfanın sekmesi hemen kapanır (sonuç s içinde, sekmeye gerek yok)
        if (h.iptal) return;
        x.stok = s.durum; x.stokNeden = onEk + (s.neden || ""); x.sayfaFiyat = s.fiyatDurum || ""; x.sayfaFiyatlari = s.sayfaFiyatlari || "";
        urunBilgisiAl(x, s); // 22.74 (iş 29)
        if (s.durum === "yok") x.stokYok = true;
        r.stokKontrol.push({ baslik: x.baslik, fiyat: x.fiyat, durum: s.durum, neden: x.stokNeden, sayfaFiyat: x.sayfaFiyat, sayfaFiyatlari: x.sayfaFiyatlari });
        // 22.74 (iş 29): açılan sayfa kısaltılmış baskı çıktıysa ilan aşağı iner; stok sırası bir sonraki ilanla sürer (en ucuz bu ilan olamaz)
        { const kd = kisaltmaUygula(x); if (kd) kisaltmaDegisti = true; if (kd === "isaret") { denenen--; if (yeniYazi() && r.takimTam && (r.k10Kisa || 0) < K10_KISA) { r.k10Kisa = (r.k10Kisa || 0) + 1; r.k10Tek--; } continue; } } // denetçi D10: "kalktı"da da yeniden sıralanır
        if (s.durum === "var") return;
      }
    })();
    const kim = await Promise.race([is.then(() => "bitti", () => "bitti"), bekle(pencere * 1000).then(() => "zaman")]);
    if (kim === "zaman") {
      h.iptal = true;
      if (simdiki && !simdiki.stok) { simdiki.stok = "bilinmiyor"; simdiki.stokNeden = onEk + pencere + " sn'de kesildi"; r.stokKontrol.push({ baslik: simdiki.baslik, fiyat: simdiki.fiyat, durum: "bilinmiyor", neden: simdiki.stokNeden }); }
    }
    sekmeleriKapat(h);
    if (kisaltmaDegisti) r.ilgililer.sort(ilanSira); // 22.74 (iş 29)
    r.stokTamamSure = (r.stokTamamSure || 0) + Math.round((Date.now() - bas) / 1000);
  });
}

// 23.4 (Ana 110) · K2 · AÇILAMAYAN ÜRÜN SAYFASINA İKİNCİ DENEME. Her ilan bir kez, her site aramada bir kez; siteler AYNI ANDA, en çok 4 site (en ucuz adayı olanlar önce), 20 sn: bir çağrı aramayı en çok 20 sn uzatır.
// Yalnız stoğu görülmüş ilk ilanın üstünde kalan (yani en ucuz olabilecek) ilan denenir. Yavaş ağ uyarısı çıkan aramada yalnız «… sn'de kesildi» olanlar denenir (onlara pencere yetmemişti; kendi süresini
// doldurup açılmayan sayfa yavaş ağda yine açılmaz) ve ikinci çağrı yapılmaz.
async function stokYenidenDene(sonuclar, sonTur) {
  const liste = sonuclar || [], yavasAg = !!baglantiOzeti(liste).yavasUyari;
  if (!KARAR.K2 || (yavasAg && sonTur)) return 0;
  const adaylar = [];
  for (const r of liste) {
    if (!r || !r.k || r.yavas || r.iptal || r.k2Tur || r.takimTam || r.k.detay === "akakce" || r.k.stokSayfasi === false || !(r.stokKontrol || []).length) continue;
    const g = gorunenler(r), vi = g.findIndex(x => x.stok === "var"), x = (vi < 0 ? g : g.slice(0, vi)).find(k2Aday);
    if (x && (!yavasAg || /sn'de kesildi$/.test(x.stokNeden))) adaylar.push({ r, x });
  }
  const secilen = adaylar.sort((a, b) => a.x.fiyat - b.x.fiyat).slice(0, Math.min(4, AYAR.ayniAnda || 4)).map(a => a.r);
  secilen.forEach(r => { r.k2Tur = true; });
  if (secilen.length) await stokTamamla(secilen, true);
  return secilen.length;
}

// 23.6 (H2) · AYNI FİYATLI İLANLAR. Sitede en üstteki ilanla puanı ve fiyatı AYNI birkaç ilan varsa yalnız sitenin o günkü sırasında ilk gelenin sayfası açılıyordu; 224 sayfalık «Nutuk Söylev» (n11 Sahaflar, 11 ilan 891 TL) bir gün uyarılı, ertesi gün uyarısızdı.
// Uzunluk ölçüsü kurulmuşsa eşit ilanlardan en çok 3'ünün sayfası daha açılır; hangileri olduğu sitenin sırasına değil başlığa ve adrese bağlıdır (iki turda aynı ilanlar). Site başına en çok 20 sn; Letgo ve Akakçe dışında.
const ESIT_ADET = 3;
async function esitFiyatDenetle(sonuclar) {
  if (!yeniYazi() || !KISALTMA_R || KISALTMA_KAPALI) return 0; let acilan = 0;
  await sirayla(sonuclar || [], AYAR.ayniAnda || 4, async r => {
    if (!r || !r.k || r.yavas || r.iptal || r.takimTam || r.k.stokSayfasi === false || r.k.detay === "akakce" || !(r.stokKontrol || []).length) return;
    const g = gorunenler(r), ilk = g[0]; if (!ilk || ilk.uyarlama || ilk.stok !== "var") return;
    const anahtar = x => sade(x.baslik) + "|" + String(x.href || ""), l = g.filter(x => x !== ilk && x.puan === ilk.puan && x.fiyat === ilk.fiyat && !x.cilt && !x.uyarlama && !x.stok && !x.sayfaOkundu && x.href && !x.linksiz).sort((a, b) => anahtar(b).length - anahtar(a).length || (anahtar(a) < anahtar(b) ? -1 : 1)).slice(0, ESIT_ADET); if (!l.length) return;
    const h = { iptal: false, kural: r.k, k2YukleMs: 8000, basZaman: Date.now() - (SITE_SURE_SINIRI - 20) * 1000 }, bas = Date.now(); let degisti = false;
    const is = (async () => { for (const x of l) { if (h.iptal) return; let s; h.stokEngelDenendi = true; h.isaretDenendi = true; try { s = await stokOku(x.href, h, r.k.stokVar, x.fiyat); } catch (e) { s = { durum: "bilinmiyor", neden: "hata: " + e }; } sekmeleriBosalt(h); if (h.iptal) return; acilan++;
      x.stok = s.durum; x.stokNeden = "aynı fiyatlı ilan denetimi: " + (s.neden || ""); x.sayfaFiyat = s.fiyatDurum || ""; x.sayfaFiyatlari = s.sayfaFiyatlari || ""; urunBilgisiAl(x, s); if (s.durum === "yok") { x.stokYok = true; degisti = true; } if (kisaltmaUygula(x)) degisti = true; r.stokKontrol.push({ baslik: x.baslik, fiyat: x.fiyat, durum: s.durum, neden: x.stokNeden, sayfaFiyat: x.sayfaFiyat, sayfaFiyatlari: x.sayfaFiyatlari }); if (s.engel) return; } })();
    const kim = await Promise.race([is.then(() => "bitti", () => "bitti"), bekle(20000).then(() => "zaman")]); if (kim === "zaman") h.iptal = true; sekmeleriKapat(h);
    if (degisti) r.ilgililer.sort(ilanSira); r.stokTamamSure = (r.stokTamamSure || 0) + Math.round((Date.now() - bas) / 1000);
  });
  return acilan;
}
// 22.74 (Ana 84, iş 29) · KISALTMA DENETİMİ (bütün siteler bittikten sonra; KARAR ve neden: kisaltmaOku'nun üstündeki not).
// Ölçü (göreli): "öteki baskılar" = ürün sayfasında sayfa sayısı okunan, başlığında kısaltma/çocuk izi olmayan, açıklamasında kısaltma sözü olmayan ve
// fiyatı bu aramadaki ilanların ortanca fiyatına eşit ya da üstünde olan ilanların sayfa sayılarının ORTANCASI (R). Ucuz ilanlar ölçüye girmez: en ucuz
// ilanların çoğu çocuk baskısı olabiliyor (Nutuk). Sayfa sayısı kitapçı sitelerinden (yayınevi verisi) alınır; en az 3 değer yoksa pazar yerleri de katılır.
// En az 3 değer ve 2 site yoksa R bilinmez: sayfa sayısıyla işaret YOK (yalnız açıklama sözü). Ölçü için en çok KISALTMA_REF_ADET ek ürün sayfası
// açılır (ortanca fiyatın üstündeki ilanlar, kitapçı siteleri önce; toplam en çok 20 sn). Eşik: sayfa < R × 0,5 → "kısaltılmış olabilir";
// başlıkta yalnız okur kitlesi izi (çocuk/gençlik/öğrenci) olan ilanın sayfası ≥ R × 0,75 ise iz kalkar (0,5–0,75 arası: iz kalır, karar verilmez).
// Pazar yeri aralığı ("Sayfa Sayısı 1-25", Trendyol/n11) sayı sayılmaz [KANITLI Mac 11.12: Küçük Prens "1-25"]. Aranan adda bu sözler varsa uygulanmaz.
const KISALTMA_ESIK = 0.5, KISALTMA_UYUM = 0.75, KISALTMA_REF_ADET = 6, KISALTMA_REF_SURE = 20000;
const SAYFA_KATALOG = new Set(["kitapyurdu", "bkm", "dr", "kitapsec", "halk", "dostkitabevi", "pandora", "amazon"]);
let KISALTMA_R = 0, KISALTMA_KAPALI = false;
const KISALTMA_ACIK_SOZ = /kısaltıl|kisaltil|kısaltarak|özetlen|ozetlen|özet (?:halinde|hâlinde|metin|baskı)|ozet (?:halinde|metin|baski)/i; // açıkça "kısaltılmış/özetlenmiş"
// 22.78 (Ana 85, Fatih: not eklensin, davranış değişmez; metin Türkçe editörü gözüyle ayrıca ele alınacak): kendini "kısaltılmış" diye tanıtan bir baskı
// ölçü kadar sayfalıysa (≥ R × 0,75) ölçü kısa baskılardan çıkmış demektir (Sefiller: 400 ve 496 sayfalık «kısaltılmış»).
const KISALTMA_OLCU_UYARISI = "Dikkat: Bu listede tam kitap gibi görünen bazı ilanlar kısaltılmış baskı olabilir. Almadan önce sayfa sayısına bakın.";
let KISALTMA_ZAYIF = false; // 23.6 2. tur (denetçi 2 B3): ölçü yalnız kitapçı ortancasından (H41 yolu) kuruldu; ucuz kısa baskılardan oluşmuş olabilir
let KISALTMA_COKCILT = false; // 22.87: çok ciltli eserde ölçü yalnız işaret koymak için kullanılır (iz kaldırma ve söz muafiyeti kapalı)
let KISALTMA_SOZ_SAYFA_ONCELIK = true; // 22.74 öneri 3 (kisaltmaUygula) — KARAR: Fatih "Onaylıyorum" (12.12.2026 00:31), Claude'un önerisi onaylandı
// 22.85 (Ana 89, KARAR Fatih 19.12 02:36 «A»): çok ciltli eserde (en az iki ayrı sitede aynı cilt numarası görünüyor ya da arama cilt/takım aramasıdır) tek cilt ilanlarının sayfa sayısı
// «öteki baskılar» ölçüsü olamaz (Sefiller R≈318, tam metin ≈1500 sayfa / 5 cilt [KANITLI iPad 22.74]). Bu durumda R kurulmaz; yalnız açıklamadaki söz sayılır, rapor nedenini yazar.
function cokCiltliEser(sonuclar) {
  const sorgu = (sonuclar && (sonuclar.sorgu || EK_SORGU)) || "";
  try { const sc = sorguCilt(sorgu); if (ARANAN_TAKIM || sc.cilt || sc.takim) return true; } catch (e) { }
  // 22.86 (iPad 22.85 Nutuk: yalnız Sahafta'da «2. Cilt»/«Cilt 3» varken 22.85 ölçüyü gereksiz kapattı, «kısaltılmış olabilir» 26 → 4 düştü): CİLT GRUPLARI ile aynı ölçü —
  // en az iki ayrı sitede aynı cilt numarası (≥2) görünmedikçe eser «çok ciltli» sayılmaz.
  const cl = [];
  (sonuclar || []).forEach(r => { if (r && r.k && Array.isArray(r.ilgililer)) gorunenler(r).forEach(x => { if (x.cilt && !x.adEksik && x.derece !== "C") cl.push([r.k.ad, x.cilt]); }); });
  return new Set(cl.map(c => c[1])).size >= 2 && ciltEnCok(cl) >= 2;
}
function kisaltmaListe(sonuclar) {
  const l = [];
  (sonuclar || []).forEach(r => { if (r && r.k && Array.isArray(r.ilgililer)) r.ilgililer.forEach(x => { if (x && !x.cilt && x.fiyat > 0) l.push({ r, x }); }); });
  return l;
}
function ortanca(d) { d = d.slice().sort((a, b) => a - b); return d.length ? (d.length % 2 ? d[(d.length - 1) / 2] : (d[d.length / 2 - 1] + d[d.length / 2]) / 2) : 0; }
// 23.6 (H15): ölçüye başka kitap olabilecek ilan girmez: yazarı kanıtlanmayan [C], başka yazarlı ya da adın sözcüğü eksik ilan. Başlığı «… Yayınları» ile biten ilan kalır (Kitapseç «Sefiller İlgi Kültür Sanat Yayınları»: [C]'nin nedeni yalnız yayınevi adı). Yazarı okunamayan ama adı tam uyan [B] ilan ölçüde kalır (yalnız [A] denendi: Nutuk ölçüsü 888 → 1000 oluyordu). «Gece» aramasında başka «Gece …» kitapları ölçüyü ≈523 yapıp 232 sayfalık romanı kısa saydırıyordu.
function olcuyeGirer(x) { const t = kelimeler(x.baslik); return (x.derece !== "C" || (x.yazarKartta ? !x.adKitabi : YAYINEVI_SON.has(t[t.length - 1] || ""))) && !x.baskaYazar && !x.adEksik; }
function kisaltmaOlcu(liste) {
  let medFiyat = ortanca(liste.filter(t => !t.x.uyarlama && !t.x.stokYok).map(t => t.x.fiyat)), zayif = false;
  // 23.6 (H41): pazar yerlerinin çok sayıdaki pahalı ilanı ortancayı yükseltip kitapçı baskılarını ölçünün dışında bırakıyordu (Tutunamayanlar: 9 baskının sayfası okundu, ölçüye 1'i girdi; iPad 26.12.2026). Ortancanın üstünde en az 3 kitapçı ilanı
  // YOKSA ortanca yalnız kitapçı ilanlarından alınır; ucuz kısa baskılar yine dışarıda kalır. Yeterli kitapçı ilanı varsa hiçbir şey değişmez (Nutuk, Sefiller).
  { const kt = liste.filter(t => SAYFA_KATALOG.has(t.r.k.id) && olcuyeGirer(t.x) && !t.x.uyarlama && !t.x.stokYok); if (yeniYazi() && kt.length >= 3 && kt.filter(t => t.x.fiyat >= medFiyat).length < 3) { const mk = ortanca(kt.map(t => t.x.fiyat)); if (mk < medFiyat) { medFiyat = mk; zayif = true; } } }
  const aday = liste.filter(t => olcuyeGirer(t.x) && t.x.sayfaSayisi && !t.x.uyarlama && !t.x.kisaltmaSozu && !t.x.kisaltmaIz && !t.x.baskaDil && !t.x.stokYok && t.x.fiyat >= medFiyat); // denetçi O9: iki dilli/başka dil baskı ölçüye girmez
  const kat = aday.filter(t => SAYFA_KATALOG.has(t.r.k.id));
  const kullan = kat.length >= 3 ? kat : aday;
  const site = new Set(kullan.map(t => t.r.k.id)).size;
  let R = kullan.length >= 3 && site >= 2 ? Math.round(ortanca(kullan.map(t => t.x.sayfaSayisi))) : 0;
  // 23.6 2. tur (denetçi 2 B3): bu yoldan gelen ölçüde baskılar birbirini tutmuyorsa (en kısa < ortanca × 0,75) ölçü kurulmaz
  if (zayif && R && Math.min(...kullan.map(t => t.x.sayfaSayisi)) < R * KISALTMA_UYUM) R = 0;
  return { R, zayif: zayif && !!R, n: kullan.length, site, medFiyat, katalog: kullan === kat, baski: kullan.slice().sort((a, b) => a.x.fiyat - b.x.fiyat).map(t => t.r.k.ad + " " + tl(t.x.fiyat) + " \"" + kes(t.x.baslik, 30) + "\" " + t.x.sayfaSayisi + " sayfa") };
}
// 23.4 (Ana 110) · KARAR K5: ilanın adresindeki «…-143-sayfa» da sayfa sayısıdır. YALNIZ işaret koyar: ölçüye (kisaltmaOlcu), iz kaldırmaya ve taşınan işareti silmeye KATILMAZ
// (satıcının yazısıdır); ürün sayfasından okunan sayı her zaman önceliklidir. Yalnız adresin yolu okunur (sorgu eki ve arama adresi okunmaz). Sayıdan sonra İZİN VERİLEN kuyruk aranır (Kural 41):
// sözcükler, "2023-basimi", uzun ürün numarası/ISBN, "-p-…/-pm-…" ürün kodu, ".html". «143-sayfa-4», «100-sayfada», «sayfa-defter», ISBN ucu, aranan addaki sayı («1984») ve birbirinden farklı iki sayı sayılmaz.
let ADRES_SORGU = ""; // kisaltmaDenetle yazar
function adresSayfa(x) {
  if (!x || !x.href || x.linksiz || x.eserSatiri) return 0;
  const yol = String(x.href).split(/[?#]/)[0].replace(/^[a-z]+:\/\/[^\/]*/i, "").toLowerCase();
  if (/\/(?:arama|ara|search|sr)(?:[\/.]|$)/.test(yol)) return 0;
  if (x.tur === "ikinciel") return 0; // 23.6 (H5): kişi ilanının adresi kusuru da anlatır («ilk-20-sayfa-cizik»); sayfası açılmadığı için yanlış işaret geri alınamaz
  const re = /(\d+)[-_]sayfa(?![a-z])/g, say = new Set(), aranan = kelimeler(ADRES_SORGU); let m, n = 0;
  while ((m = re.exec(yol)) !== null) {
    const once = yol.slice(0, m.index), kuyruk = yol.slice(re.lastIndex);
    say.add(+m[1]);
    if (m[1].length > 4 || /\d[-_]?$/.test(once) || aranan.includes(m[1])) continue;
    if (/(?:^|[-_\/])(?:ilk|son|bas|kalan)[-_]$/.test(once) || /^[-_](?:\S*[-_])?(?:alti(?=[-_]ciz)|ciz|cizik|cizili|cizgili|yirtik|eksik|kopuk|karali|karalanmis|okunmus|okunmamis|not|notlu|lekeli)(?=[-_.\/]|$)/.test(kuyruk)) continue; // 23.6 (H5): sayfa sayısı değil, kusur; 2. tur (denetçi 2 B5): tam sözcük («altin-kitaplar», «cizgi-kitabevi», «notos» yayınevidir)
    if (/^(?:-(?!defter|ajanda)[a-z]+|-(?:19|20)\d\d-basimi|-\d{6,})*(?:-pm?-[a-z0-9]+)?(?:,\d+)?(?:\.html?)?\/?$/.test(kuyruk)) n = +m[1];
  }
  return say.size === 1 && n >= 16 && n <= 3000 ? n : 0;
}
// 23.4 (Ana 110, K1; KARAR Fatih 25.12.2026, Claude önerdi) · TAM METİN ÖLÇÜSÜ. Çok ciltli tek eserde (Sefiller) piyasadaki tek ciltlerin çoğu kısa baskı olduğu için R de küçük çıkıyor (≈400) ve
// 237 sayfalık baskı işaretsiz «en ucuz» oluyordu; tam metin takım 1.606 ve 1.724 sayfa [KANITLI kayıt mac-ana82-bkm]. Ölçü T, «2 Cilt» / «3 Cilt» yazan takımların toplam sayfasıdır. KUŞKUDA KURULMAZ:
//  (1) en az 2 ayrı takım kaydı birbirini tutmalı (en büyüğü en küçüğün 1,35 katını aşmaz); T = kümenin en küçüğü. Karışık, eksik, uyarlama takım ve «N Kitap Set» (dizi romanları) sayılmaz.
//  (2) SERİ KORUMASI: ciltleri ayrı ayrı satılan eserde (İnce Memed 1–4) numarasız ilan gerçek 1. cilt olabilir. Kitapçı sitelerinin en az ikisinde ikişer cilt numarası görünüyorsa ya da ilanların en az
//      %20'si numaralıysa ölçü kurulmaz (İnce Memed iPad 22.68: 8 kitapçı sitesi; Sefiller Mac 22.73: 0 site, 10/273 ilan; Nutuk 8/415).
//  (3) olağan tek cilt R, hem T'nin üçte birinden hem takımın BİR cildinin 3/4'ünden kısa olmalı (Sefiller 400 < 1606/3 = 535; Nutuk ≈888: ancak takım 2.664 sayfayı aşsa kurulurdu). R bilinmiyorsa kurulmaz.
//  İlan T'nin yarısının ve bir cildin 3/4'ünün altındaysa işaretlenir: bir ciltten bile çok kısa olan baskı ne tam metin ne de takımın bir cildidir.
const TAM_YAKIN = 1.35, TAM_SERI_PAY = 0.2, TAM_TEK = 1 / 3;
let TAM_OLCU = null;
// Yalnız bu ölçüyle işaretlenen (eski ölçü R'ye göre kısa olmayan) baskının cezası daha hafiftir: işaretsiz ilanların altında, eskiden de işaretlenen çok kısa baskıların (128 sayfalık cep kitabı) üstünde kalır.
const TAM_PUAN = 20, isaretPuani = x => x.kisaltmaHafif ? TAM_PUAN : UYARLAMA_PUAN;
function hafifAyarla(x, hafif) { if (!!x.kisaltmaHafif === hafif) return false; if (x.uyarlama) x.puan += hafif ? TAM_PUAN - UYARLAMA_PUAN : UYARLAMA_PUAN - TAM_PUAN; x.kisaltmaHafif = hafif; return true; }
function takimSayfasi(x) { // takımın toplam sayfası: ürün sayfası, liste sayfası ya da başlık ("2 Cilt -tam Metin - 600 Sayfa")
  const m = String(x.baslik || "").match(/(?:^|[^\d.,])(\d{3,4}|\d\.\d{3})\s*sayfa(?![a-zçğıöşü])/i), n = x.sayfaSayisi || x.listeSayfa || (m ? +m[1].replace(".", "") : 0);
  return n >= 300 && n <= 6000 ? n : 0;
}
function takimCiltSayisi(x) { const l = [...sade(yayinciSayisiniAt(x.baslik || "")).matchAll(/(?:^|[^0-9.,x])(\d{1,2})\s*cilt(?![a-z])/g)].map(m => +m[1]); return l.length === 1 && (l[0] === 2 || l[0] === 3) && !(x.takimDizi && x.takimDizi !== l[0]) ? l[0] : 0; }
function eserSerisiMi(sonuclar) {
  let no = 0, tum = 0, katalog = 0;
  (sonuclar || []).forEach(r => { if (!r || !r.k || !Array.isArray(r.ilgililer)) return; const s = new Set(); r.ilgililer.forEach(x => { if (x.adEksik || x.derece === "C") return; tum++; if (x.cilt) { no++; s.add(x.cilt); } }); if (s.size >= 2 && SAYFA_KATALOG.has(r.k.id)) katalog++; });
  return katalog >= 2 || (tum > 0 && no / tum >= TAM_SERI_PAY);
}
function tamMetinOlcu(sonuclar, R) {
  const o = { T: 0, cilt: 0, adet: 0, okunanTakim: 0, liste: 0, neden: "" }, sorgu = sonuclar.sorgu || EK_SORGU || "", sc = sorguCilt(sorgu);
  (sonuclar || []).forEach(r => { if (r && r.k) ["ilgililer", "takimlar"].forEach(a => (r[a] || []).forEach(x => { if (x.listeSayfa) o.liste++; })); });
  if (ARANAN_TAKIM || sc.cilt || sc.takim) { o.neden = "cilt ya da takım aranıyor"; return o; }
  const ek = takimYazarSozleri(sonuclar), gorulen = new Set(), l = [];
  (sonuclar || []).forEach(r => { if (r && r.k) (r.takimlar || []).forEach(x => {
    const p = takimSayfasi(x), n = p ? takimCiltSayisi(x) : 0, an = r.k.id + "|" + p;
    if (!n || x.adEksik || x.uyarlama || x.takimEksikYazi || x.takimKarisik || gorulen.has(an) || setKarisikMi(x.baslik, sorgu, ek, x.kart)) return;
    gorulen.add(an); l.push({ p, n });
  }); });
  o.okunanTakim = l.length; l.sort((a, b) => a.p - b.p);
  let kume = []; l.forEach(t => { const g = l.filter(u => u.p >= t.p && u.p <= t.p * TAM_YAKIN); if (g.length > kume.length) kume = g; });
  if (kume.length < 2) { o.neden = "sayfa sayısı bilinen ve birbirini tutan en az 2 takım yok (" + l.length + " takım)"; return o; }
  const T = kume[0].p, cilt = Math.min(...kume.map(t => t.p / t.n));
  if (eserSerisiMi(sonuclar)) { o.neden = "ciltleri ayrı ayrı satılan eser: numarasız ilan gerçek 1. cilt olabilir"; return o; }
  if (!R) { o.neden = "tek ciltlerin olağan sayfa sayısı bilinmiyor"; return o; }
  // (4) denetçi 2: tek ciltlerin çoğu aynı uzunluktaysa (en az %60'ı ortancanın ±%15'inde) o uzunluk kitabın kendisidir; takım, başka adlı kitapları da toplayan bir dizi olabilir («Vakıf 2 Cilt»).
  // Sefiller'de kısa baskıların uzunluğu dağınıktır (92–520; BKM kaydında 30 baskının 7'si ortancaya yakın).
  { const tek = []; (sonuclar || []).forEach(r => { if (r && r.k) (r.ilgililer || []).forEach(x => { const n = x.sayfaSayisi || x.listeSayfa || 0; if (n && !x.cilt && !x.ciltTakim && !x.adEksik && x.derece !== "C" && !x.uyarlama) tek.push(n); }); });
    const m = ortanca(tek), yakin = tek.filter(n => Math.abs(n - m) <= m * 0.15).length; if (tek.length && yakin >= tek.length * 0.6) { o.neden = "tek ciltlerin çoğu aynı uzunlukta (" + yakin + "/" + tek.length + " ilan ≈" + m + " sayfa): dizinin bir kitabı olabilir"; return o; } }
  if (R >= T * TAM_TEK || R >= cilt * KISALTMA_UYUM) { o.neden = "olağan tek cilt (≈" + R + " sayfa) takıma göre (≈" + T + " sayfa) kısa değil"; return o; }
  return Object.assign(o, { T, cilt: Math.round(cilt), adet: kume.length, sinir: Math.min(T * KISALTMA_ESIK, cilt * KISALTMA_UYUM) });
}
// İlan tam metin ölçüsüne göre kısaysa nedeni, değilse "". Başlığında «tam metin» yazan ya da aranan addan fazla sözü olan ("Harry Potter ve …") ilan işaretlenmez; sayfası bilinmeyen de.
function tamMetinKisa(x) {
  const n = x.sayfaSayisi || x.listeSayfa || 0;
  if (!KARAR.K1 || !TAM_OLCU || !TAM_OLCU.T || !n || n >= TAM_OLCU.sinir || x.cilt || x.ciltTakim || x.adEksik || x.derece === "C" || /tam metin|eksiksiz|kısaltılmamış/i.test(String(x.baslik || "").toLocaleLowerCase("tr"))) return "";
  return n + " sayfa; tam metin takım ≈" + TAM_OLCU.T;
}
// Dönüş: "isaret" (ilan şimdi kısaltılmış sayılıyor), "kalkti" (çocuk/gençlik izi kalktı) ya da "".
const ZAYIF_UZUN = 600; // 23.6 3. tur (denetçi 2 K1): 400 yetmiyordu; 400–450 sayfalık kısaltılmış baskılardan ≈448 ölçü çıkıp 400 sayfalık «sadeleştirilmiş» baskının uyarısını düşürüyordu (gerçek Sefiller'de kitapçı ölçüsü 432, tam metin ≈1.606)
const K4_UZUN_KITAP = 400; // 23.4 · K4 (denetçi 1): dizi izi yalnız kitabın uzun olduğu (öteki baskılar ≥ 400 sayfa) ya da çok ciltli olduğu bilinirse kalır; ölçü yoksa Heidi, Pinokyo gibi kendisi çocuk klasiği olan kitap aşağı inmesin
function kisaltmaUygula(x) {
  if (KISALTMA_KAPALI || !x || x.cilt || !(x.fiyat > 0)) return "";
  const k1 = tamMetinKisa(x); let k1Kalkti = false, diziKalkti = ""; // 23.4 (K1)
  if (x.kisaltmaK1 && !k1) { if (x.kisaltmaK1 === 2) { x.uyarlama = false; x.uyarlamaTur = ""; x.puan -= isaretPuani(x); x.kisaltmaHafif = false; k1Kalkti = true; } x.kisaltmaIz = ""; x.kisaltmaK1 = 0; } // ürün sayfası listedeki sayıyı düzeltti
  if (!k1 && x.kisaltmaTasindi && x.sayfaSayisi && KISALTMA_R && x.sayfaSayisi >= KISALTMA_R * KISALTMA_UYUM) { x.kisaltmaKalkti = x.sayfaSayisi + " sayfa: başka siteden taşınan işaret kaldırıldı"; x.kisaltmaTasindi = ""; x.kisaltmaIz = ""; x.uyarlama = false; x.uyarlamaTur = ""; x.puan -= isaretPuani(x); x.kisaltmaHafif = false; return "kalkti"; } // 22.97
  // 23.4 · K4 daraltması: kitap uzun değilse ya da uzunluğu bilinmiyorsa (Küçük Prens, Heidi) «Çocuk Klasikleri» dizisi tam metni basar; sayfası okunmayan ilanda dizi izi kalkar. Sonradan okunan sayfa yine işaret koyabilir.
  if (KARAR.K4 && x.diziIzi && x.uyarlama && x.uyarlamaTur === "yumusak" && !x.kisaltmaSozu && !x.kisaltmaIz && !KISALTMA_COKCILT && !(KISALTMA_R >= K4_UZUN_KITAP) && !(x.sayfaSayisi && KISALTMA_R && x.sayfaSayisi >= KISALTMA_R * KISALTMA_UYUM)) { x.diziIzi = false; x.uyarlama = false; x.uyarlamaTur = ""; x.puan -= UYARLAMA_PUAN; if (!KISALTMA_R && !x.sayfaSayisi && yeniYazi()) x.diziNot = true; /* 2. tur (denetçi 1 B7): yalnız yazı */ if (!x.sayfaSayisi) return "kalkti"; diziKalkti = "kalkti"; /* 23.6 (H6): sayfası okunmuş ilan da (Heidi 320 s.) affedilir; aşağıda sayfasıyla yeniden bakılır */ }
  let neden = "", adresten = 0, adresSilindi = "";
  if (x.kisaltmaAdresten && x.sayfaSayisi) { x.kisaltmaAdresten = false; x.kisaltmaIz = ""; x.uyarlama = false; x.uyarlamaTur = ""; x.puan -= UYARLAMA_PUAN; adresSilindi = "kalkti"; } // 23.4 K5: ürün sayfası okundu, adresteki sayının işareti silinir, sayfayla yeniden bakılır
  // 22.74 (Ana 84, öneri 3 — Fatih onayladı 12.12 00:31; KISALTMA_SOZ_SAYFA_ONCELIK): sayfa sayısı öteki baskılarla UYUMLUYSA (≥ R × 0,75) açıklamadaki söz
  // tek başına işaret koymaz. Neden [KANITLI Mac 11.12]: Nutuk'ta "sadeleştirilmiş" çoğu zaman "dili günümüz Türkçesine sadeleştirilmiş" demek; tam baskı aşağı inmesin.
  const sozAcik = KISALTMA_ACIK_SOZ.test(x.kisaltmaSozu || ""); // 22.74b (Ana 84, Sefiller kanıtı): "kısaltılmış/özetlenmiş" açık söz; ölçü kısa baskılardan çıkmış olabilir → sayfa uyumlu olsa da işaret koyar
  const sozUyumlu = KISALTMA_SOZ_SAYFA_ONCELIK && !KISALTMA_COKCILT && !KISALTMA_ZAYIF && x.kisaltmaSozu && !sozAcik && KISALTMA_R && x.sayfaSayisi >= KISALTMA_R * KISALTMA_UYUM;
  if (sozUyumlu) x.kisaltmaSozYok = "açıklamada «" + x.kisaltmaSozu + "» geçiyor ama " + x.sayfaSayisi + " sayfa öteki baskılarla (≈" + KISALTMA_R + ") uyumlu: işaretlenmedi";
  if (x.kisaltmaSozu && !sozUyumlu) neden = x.kisaltmaSozYeri || "ürün açıklamasında «" + x.kisaltmaSozu + "»";
  else if (KISALTMA_R && x.sayfaSayisi && x.sayfaSayisi < KISALTMA_R * KISALTMA_ESIK) neden = x.sayfaSayisi + " sayfa; öteki baskılar ≈" + KISALTMA_R;
  else if (k1) { neden = k1; if (!x.kisaltmaIz && !x.kisaltmaKalkti) x.kisaltmaK1 = x.uyarlama ? 1 : 2; if (!x.isbnSayfa && x.listeIsbn) x.isbnSayfa = x.listeIsbn; } // ISBN: işaret aynı baskının öteki sitedeki ilanına da taşınabilsin
  // 23.4 K5: zaten aşağıda olan ilana (başlık izi, taşınan işaret, C derecesi) adresten işaret konmaz; sırası değişmez.
  else if (KARAR.K5 && KISALTMA_R && !x.sayfaSayisi && !x.uyarlama && x.derece !== "C" && (adresten = adresSayfa(x)) && adresten < KISALTMA_R * KISALTMA_ESIK) neden = adresten + " sayfa; öteki baskılar ≈" + KISALTMA_R + " (sayfa sayısı ilanın adresinden)";
  if (neden) {
    if (x.kisaltmaKalkti) return ""; // aynı ilan için çelişkili karar verilmez (önce kalkmışsa kalkmış kalır)
    x.kisaltmaIz = neden; x.kisaltmaAdresten = !!adresten && !x.sayfaSayisi && !x.kisaltmaSozu;
    const hafif = !!k1 && neden === k1 && !(KISALTMA_R && (x.sayfaSayisi || x.listeSayfa) < KISALTMA_R * KISALTMA_ESIK); // 23.4 (K1)
    if (!x.uyarlama) { x.uyarlama = true; x.uyarlamaTur = "sayfa"; x.kisaltmaHafif = hafif; x.puan += isaretPuani(x); return "isaret"; }
    if (!hafif && x.kisaltmaHafif) { hafifAyarla(x, false); return "isaret"; } // sayfası açılınca çok kısa ya da «kısaltılmış» çıktı
    return "";
  }
  if (KISALTMA_R && !KISALTMA_COKCILT && !KISALTMA_ZAYIF && x.uyarlama && x.uyarlamaTur === "yumusak" && x.sayfaSayisi >= KISALTMA_R * KISALTMA_UYUM && !x.kisaltmaIz) {
    x.uyarlama = false; x.puan -= UYARLAMA_PUAN; x.kisaltmaKalkti = x.sayfaSayisi + " sayfa ≈ öteki baskılar " + KISALTMA_R; return "kalkti";
  }
  return adresSilindi || (k1Kalkti ? "kalkti" : diziKalkti);
}
async function kisaltmaDenetle(sonuclar) {
  KISALTMA_R = 0; KISALTMA_COKCILT = false; KISALTMA_ZAYIF = false; TAM_OLCU = null;
  const oz = { R: 0, n: 0, site: 0, ek: 0, ekOkunan: 0, sn: 0, kapali: false, okunan: 0 };
  try { sonuclar.kisaltma = oz; } catch (e) { }
  KISALTMA_KAPALI = UYARLAMA_KALIBI.test(" " + kelimeler(sonuclar.sorgu || EK_SORGU || "").join(" ") + " ");
  ADRES_SORGU = sonuclar.sorgu || EK_SORGU || ""; // 23.4 K5
  if (KISALTMA_KAPALI) { oz.kapali = true; return; }
  const bas = Date.now(), liste = kisaltmaListe(sonuclar);
  // 22.87 (Ana 89, KARAR Fatih 19.12 04:52, bağımsız denetçi E1/Y1): çok ciltli eserde ölçü (R) YİNE kurulur ama yalnız «kısaltılmış olabilir» işareti koymak için kullanılır;
  // çocuk/gençlik izini kaldırma (kalkti) ve açıklamadaki sözü yok sayan muafiyet (sozUyumlu) kapalıdır. Neden [KANITLI iPad]: 22.85'te ölçü tümden kapanınca Sefiller'de doğru
  // işaretler de gitti (17 → 1); küçük R yanlış işaret koymaz, yalnız bazı kısa baskıları kaçırır.
  if (cokCiltliEser(sonuclar)) { KISALTMA_COKCILT = true; oz.cokCilt = true; }
  let o = kisaltmaOlcu(liste);
  const yargi = liste.some(t => t.x.sayfaSayisi && !t.x.stokYok);
  // 22.76 (Ana 84, iPad 22.75 «Nutuk»): ilk turda ölçü kurulamazsa (2 değer) bir tur daha 6 ek sayfa açılır; liste modunda R≈588 bilinirken normal aramada BİLİNMİYOR çıkıyor ve 244 sayfalık ilan işaretsiz kalıyordu.
  for (let tur = 0; tur < 2 && !o.R && yargi; tur++) {
    const aday = liste.filter(t => olcuyeGirer(t.x) && !t.x.uyarlama && !t.x.kisaltmaSozu && !t.x.sayfaOkundu && !t.x.sayfaOlcu && !t.x.olcuDenendi && t.x.href && !t.x.linksiz && !t.x.stokYok && !t.x.eserSatiri &&
      t.x.fiyat >= o.medFiyat && t.r.k.stokSayfasi !== false && t.r.k.detay !== "akakce" && !t.r.iptal)
      .sort((a, b) => (SAYFA_KATALOG.has(b.r.k.id) - SAYFA_KATALOG.has(a.r.k.id)) || (Math.abs(a.x.fiyat - o.medFiyat) - Math.abs(b.x.fiyat - o.medFiyat)));
    const secilen = [], say = {};
    for (const t of aday) { if (secilen.length >= KISALTMA_REF_ADET) break; if ((say[t.r.k.id] || 0) >= 2) continue; say[t.r.k.id] = (say[t.r.k.id] || 0) + 1; secilen.push(t); }
    oz.ek += secilen.length; if (!secilen.length) break; secilen.forEach(t => { t.x.olcuDenendi = true; }); // yanıtsız sayfa ikinci turda yeniden denenmez
    const sahipler = []; let bitti = false; // denetçi O5: 20 sn dolunca yeni sekme açılmaz, geç dönen okuma yazılmaz
    const is = sirayla(secilen, 3, async t => {
      if (bitti) return;
      const h = { iptal: false }; sahipler.push(h);
      try {
        const wv = yeniSekme(h);
        await sayfaYukle(wv, t.x.href, 12000);
        let kb = null;
        for (let i = 0; i < 4 && !h.iptal && !bitti; i++) { await bekle(1200); try { kb = await Promise.race([wv.calistir(kisaltmaJS(t.r.k)), bekle(4000).then(() => null)]); } catch (e) { kb = null; } if (kb && (kb.sayfa || kb.aralik)) break; }
        if (kb && !kb.hata && !h.iptal && !bitti) { urunBilgisiAl(t.x, { sayfaSayisi: kb.sayfa, sayfaKaynak: kb.kaynak, sayfaAralik: kb.aralik, kisaltmaSozu: kb.soz, isbn: kb.isbn, gizliOkundu: kb.gizli, sayfaDil: kb.dil, kodSayfa: kb.kodSayfa, sozCevre: kb.sozCevre }); t.x.sayfaOlcu = true; if (kb.sayfa) oz.ekOkunan++; }
      } catch (e) { }
      sekmeleriKapat(h);
    });
    await Promise.race([is, bekle(KISALTMA_REF_SURE)]);
    bitti = true; sahipler.forEach(h => { h.iptal = true; sekmeleriKapat(h); });
    o = kisaltmaOlcu(liste);
  }
  KISALTMA_R = o.R; KISALTMA_ZAYIF = !!o.zayif && o.R < ZAYIF_UZUN; /* ölçü «uzun kitap» diyorsa kısa baskılardan oluşmuş olamaz (Tutunamayanlar ≈722) */ if (KISALTMA_ZAYIF) oz.zayif = true; Object.assign(oz, { R: o.R, n: o.n, site: o.site, katalog: o.katalog, baski: o.baski });
  if (KARAR.K1) { try { TAM_OLCU = oz.tam = tamMetinOlcu(sonuclar, o.R); if (TAM_OLCU.T) { KISALTMA_COKCILT = true; oz.cokCilt = true; } } catch (e) { TAM_OLCU = null; oz.tam = { T: 0, neden: "HATA " + String(e).slice(0, 80) }; } } // 23.4
  const degisen = new Set();
  liste.forEach(t => { if (kisaltmaUygula(t.x)) degisen.add(t.r); });
  degisen.forEach(r => r.ilgililer.sort(ilanSira));
  oz.okunan = liste.filter(t => t.x.sayfaSayisi).length;
  oz.sn = Math.round((Date.now() - bas) / 1000);
}
// 22.97 (Ana 100) · KISALTMA İŞARETİNİ TAŞIMA (KARAR Fatih 23.12.2026 06:11 «Tamam, işaretler taşınsın. Deneyelim bakalım.»; Claude önerdi). Ürün sayfası kanıtıyla işaretlenen
// ilanın işareti, AYNI BASKININ öteki sitelerdeki ilanına da konur. Aynı baskı = başlıktan aranan ad, yazar, ISBN ve yayınevi ekleri atılınca kalan ayırt edici sözler (yayınevi ya da dizi
// adı) birebir aynı. Yayınevi/dizi adı okunmuyorsa taşınmaz. KUŞKU (taşınmaz, nedeni rapora): yayınevinin başka baskısı görünüyor (kısaltılmış, çocuk, tam metin, cilt, takım …),
// aynı adla sayfası uyumlu/işaretsiz okunan ilan var, ya da fiyat kaynaktan çok yüksek (iki ayrı baskı olabilir; aşağıda TASI_FIYAT). İlan gizlenmez; sayfa açılmaz; taşınan işaret kaynak olmaz.
const TASI_GENEL = new Set(["kitap", "kitabi", "kitaplari", "kitaplar", "yayin", "yayinlari", "yayinlar", "yayinevi", "yayincilik", "yayinciligi", "yayini", "basimevi", "basim", "kitabevi", "kitapligi", "kitaplik", "nesriyat", "roman", "klasik",
  "klasikler", "klasikleri", "dizisi", "serisi", "dunya", "turk", "edebiyat", "edebiyati", "cep", "boy", "yeni", "sifir", "genel", "markalar", "ve", "ile", "bir", "the", "kargo", "bedava", "ucretsiz", "orijinal", "urun", "stokta", "sayfa", "kolektif", "gazi", "soylev", "nutku"]);
const TASI_BASKI = new Set(["kisaltilmis", "kisaltilmamis", "sadelestirilmis", "ozet", "tam", "metin", "cocuk", "cocuklar", "cocuklara", "gencler", "genclik", "genc", "ogrenci", "ogrenciler", "ogrencileri", "ilkokul", "ortaokul", "ilkogretim", "lise", "resimli", "cizgi",
  "ciltli", "ciltsiz", "cilt", "takim", "set", "seti", "kutulu", "ozel", "luks", "deri", "buyuk", "gunumuz", "turkcesiyle", "eksiksiz", "yas", "temel", "eser", "ingilizce"]);
const TASI_EK = new Set(["yayin", "yayinlari", "yayinlar", "yayinevi", "yayincilik", "yayinciligi", "yayini", "basimevi", "kitabevi", "kitapligi", "nesriyat", "kitap"]);
// Fiyat kuşkusu: (1) kaynağın 2 katından pahalı ilana işaret taşınmaz. (2) Aynı adlı ilanlardan biri kitapçı sitesinde kaynağın 3 katını, pazar yerinde 8 katını aşıyorsa hiçbirine taşınmaz.
// 22.98, neden [KANITLI iPad 22.97 Nutuk, 24.12.2026]: Yuva baskısı 48 (Kitapseç), 75 (Hepsiburada), 97, 132, 168 (n11), 208 TL (Trendyol): pazar yerinde satıcı aynı baskıyı 4,3 kata,
// Sefiller'de Gökkuşağı'nı 5,7 kata satıyor. Eski tek sınır (3 kat) yüzünden 12 ilanın hiçbirine taşınmadı. Kitapçı sitesinde fiyat baskıya bağlıdır; orada 3 kat ayrı baskı işareti sayılmayı sürdürür.
const TASI_FIYAT = 2, TASI_FIYAT_GRUP = 3, TASI_FIYAT_PAZAR = 8;
// 23.6 (H21, H33) · YAZARIN KARTLARDAKİ ÖTEKİ ADLARI. Yazar yalnız soyadıyla yazılınca («Dostoyevski») başlıktaki «Fyodor Mihayloviç» yayınevi sözü sanılıyor, kısa baskı işareti aynı yayınevinin öteki ilanına taşınmıyordu (Suç ve Ceza:
// Kitapseç Evrensel 49,00 99 sayfa ↔ Hepsiburada Evrensel 75,00 uyarısız, gerçek sayfada 99 sayfa). Yalnız ayraçla ayrılmış ve girilen yazarla BİTEN en çok 4 sözcüklü parça; aynı ad en az 2 sitede; yayınevi ekiyle geçen söz alınmaz.
let YAZAR_EK = new Set();
function yazarEkAdlari(sonuclar) {
  YAZAR_EK = new Set(); if (!AKTIF_YAZAR || !yeniYazi()) return; const yw = yazarAdlari(AKTIF_YAZAR), son = yw[yw.length - 1], say = new Map(), ekli = new Set(), q = new Set(kelimeler(EK_SORGU));
  (sonuclar || []).forEach(r => { if (r && r.k) ["ilgililer", "takimlar"].forEach(a => (r[a] || []).forEach(x => {
    kelimeler(x.baslik + " " + (x.marka || "") + " " + (x.yayinevi || "")).forEach((w, i, t) => { if (onekEkMi(t[i + 1] || "")) ekli.add(w); });
    String(x.baslik || "").split(/\s[-–—]\s|[–—\/|(),]/).concat(x.yazarAlani || []).forEach(p => { const t = yazarAdlari(p); if (t.length < 2 || t.length > 4 || t[t.length - 1] !== son) return; t.slice(0, -1).forEach(w => { if (w.length < 3 || yw.includes(w) || q.has(w) || TASI_GENEL.has(w) || TASI_BASKI.has(w)) return; if (!say.has(w)) say.set(w, new Set()); say.get(w).add(r.k.id); }); });
  })); });
  say.forEach((st, w) => { if (st.size >= 2 && !ekli.has(w)) YAZAR_EK.add(w); });
}
// 23.6 (H1): başlık yayınevini yazmıyorsa sitenin sayfa kodundaki yayınevi adı (BKM) imzaya katılır; «Somut Yayın Dağıtım» ile «Somut Yayınları» aynı yayınevidir.
function ilanImzasi(x, sorgu) { const m = baskiImzasi(x.baslik, sorgu); return yeniYazi() && !m.adli && x.yayinevi && onekEkMi(kelimeler(x.yayinevi).pop() || "") ? baskiImzasi(x.yayinevi + " " + x.baslik, sorgu) : m; }
function baskiImzasi(baslik, sorgu) {
  const at = new Set(kelimeler(sorgu || "").concat(AKTIF_YAZAR ? yazarAdlari(AKTIF_YAZAR) : [], AKTIF_YAZAR ? kelimeler(AKTIF_YAZAR) : [], [...YAZAR_EK])), tum = kelimeler(baslik || "").filter((w, i, t) => w && !(yeniYazi() && w === "dagitim" && t[i - 1] === "yayin") && !at.has(w) && !/^\d{8,}$/.test(w));
  const yk = new Set(yazarYakinlari(tum)); // 23.0
  const oz = [...new Set(tum.filter(w => !TASI_EK.has(w) && !yk.has(w)))].sort();
  const cekirdek = oz.filter(w => w.length > 1 && !TASI_GENEL.has(w) && !TASI_BASKI.has(w) && !/^\d+$/.test(w)); // yayınevi ya da dizi adı
  // yayınevi/dizi olduğu yazıdan anlaşılmalı: ekten önceki en çok 3 söz içinde ayırt edici bir ad var ("Yuva Yayınları", "Can Çocuk Yayınları", "Gökkuşağı Cep Kitap")
  const adli = tum.some((w, i) => TASI_EK.has(w) && tum.slice(Math.max(0, i - 3), i).some(v => cekirdek.includes(v)));
  return { imza: oz.join(" "), cekirdek, adli, baski: oz.filter(w => TASI_BASKI.has(w)) };
}
function kisaltmaTasi(sonuclar, isbnKoru) {
  const oz = sonuclar && sonuclar.kisaltma; if (KISALTMA_KAPALI || !oz || oz.kapali || oz.hata) return false;
  const sorgu = sonuclar.sorgu || EK_SORGU || "", hepsi = []; try { yazarEkAdlari(sonuclar); } catch (e) { YAZAR_EK = new Set(); } // 23.6 (H21)
  (sonuclar || []).forEach(r => { if (r && r.k) ["ilgililer", "takimlar", "baskaOlabilir"].forEach(a => (r[a] || []).forEach(x => { if (x && x.fiyat > 0) hepsi.push({ r, x, asil: a === "ilgililer" && !x.cilt, m: ilanImzasi(x, sorgu) }); })); });
  // 23.2 (Ana 106) · GERİ ALMA: taşınan işaretler her çağrıda kaldırılıp eldeki SON kanıtla baştan hesaplanır; sıralama sonrası açılan bir sayfa aynı baskının tam olduğunu gösterdiyse işaret geri konmaz.
  // Kendi sayfasında kanıt bulunan ilan (işaretin yazısı değişmiştir) artık kendi işaretini taşır.
  const onceki = new Map(), tasiSil = x => { x.kisaltmaTasindi = ""; x.kisaltmaIz = ""; x.uyarlama = false; x.uyarlamaTur = ""; x.puan -= isaretPuani(x); x.kisaltmaHafif = false; };
  hepsi.forEach(t => { if (!t.x.kisaltmaTasindi) return; if (!/^başka sitede/.test(t.x.kisaltmaIz || "")) { t.x.kisaltmaTasindi = ""; return; } onceki.set(t.x, { r: t.r, ad: t.x.kisaltmaTasindi, iz: t.x.kisaltmaIz, hafif: !!t.x.kisaltmaHafif }); tasiSil(t.x); });
  // 23.4 K5: adresten konan işaret taşıma hesabına karışmaz (kaynak olmaz, hedefliği kapatmaz); önce kaldırılır, taşıma bitince taşınmamış olana yeniden konur.
  const adresli = hepsi.filter(t => t.x.kisaltmaAdresten); adresli.forEach(t => { t.x.kisaltmaAdresten = false; tasiSil(t.x); });
  const isbnler2 = x => isbnler({ href: x.href, kart: String(x.kart || "") + " " + String(x.baslik || "") }).concat(x.isbnSayfa ? [x.isbnSayfa] : []);
  const bakilan = new Set(), kendiIzi = t => t.asil && t.x.kisaltmaIz && !t.x.kisaltmaTasindi && !t.x.kisaltmaSozYeri && t.x.uyarlamaTur === "sayfa"; // kaynak olabilen ilan (23.1 kuralı aynı)
  const tasi = (t, s, oi) => { t.x.kisaltmaTasindi = s.r.k.ad; t.x.kisaltmaIz = "başka sitede kısaltılmış görünen baskı (" + s.r.k.ad + " " + tl(s.x.fiyat) + " · " + s.x.kisaltmaIz + ")" + (oi ? " · aynı ISBN " + oi : ""); t.x.uyarlama = true; t.x.uyarlamaTur = "sayfa"; t.x.kisaltmaHafif = !!s.x.kisaltmaHafif; t.x.puan += isaretPuani(t.x); };
  const kaynak = new Map();
  // 23.1 (Ana 104, denetçi 2): Akakçe satır izinden gelen işaret (kisaltmaSozYeri) kaynak OLMAZ: "bu fiyatı veren satıcı başka baskı satıyor" demektir, karttaki yayınevinin baskısı kısa demek değildir.
  // Kural 39 sayımı: depodaki iPad raporlarında 22 taşımanın kaynağı Kitapseç (8) ve BKM (14); Akakçe 0.
  hepsi.forEach(t => { if (kendiIzi(t) && t.m.adli && t.m.cekirdek.length) { if (!kaynak.has(t.m.imza)) kaynak.set(t.m.imza, []); kaynak.get(t.m.imza).push(t); } });
  const kuskulu = [];
  kaynak.forEach((ky, imza) => {
    const cek = ky[0].m.cekirdek, ayni = hepsi.filter(t => t.asil && t.m.imza === imza && t.m.adli);
    // 23.6 2. tur (denetçi 2, B1b): sitenin kendi kodu bu ilanın ölçü kadar uzun olduğunu yazıyorsa aynı yayınevinin kısa baskısı değildir (Suç ve Ceza BKM 140,00 Dorlion 688 s. ↔ 120 s.'lik baskı)
    const hedef = ayni.filter(t => !t.x.uyarlama && !t.x.stokYok && !(KISALTMA_R && t.x.listeSayfa >= KISALTMA_R * KISALTMA_UYUM && !tamMetinKisa(t.x)) && !ky.some(s => s.r === t.r && s.x === t.x));
    // 22.98: Akakçe kartının başlığı baskıyı yazmıyor ("Sefiller - Victor Hugo - Arkadaş Yayınları"), ama kart fiyatını veren satıcı satırı yazıyor ("Sefiller (Gökkuşağı Cep Kitap)"). En az iki ayırt edici söz aranır.
    const sozler = imza.split(" ");
    if (sozler.length >= 2) hepsi.forEach(t => { if (t.asil && !t.x.uyarlama && !t.x.stokYok && !hedef.includes(t) && (t.x.akakceSatir || []).length && t.x.akakceSatir.every(y => { const w = new Set(kelimeler(y)); return sozler.every(z => w.has(z)); })) hedef.push(t); });
    if (!hedef.length) return;
    // 22.99: ilanın ISBN'i (adı, kartı, adresi ya da ürün sayfası) kaynağınkiyle AYNIYSA baskı kanıtlanmıştır: fiyat kuşkusu aranmaz ve fiyatı öteki ilanlar için de kuşku yaratmaz. Öteki kuşkular
    // (yayınevinin başka baskısı, sayfası uzun aynı adlı ilan) sürer. Neden [KANITLI iPad 22.98 Nutuk]: Akakçe 97,04 TL Yuva, kaynak Kitapseç 48,00 TL ile aynı ISBN (9789755178202) ama 2 kat sınırına (96,00) 1,04 TL'yle takıldı.
    const kyIsbn = new Set([].concat(...ky.map(t => isbnler2(t.x)))), ortakIsbn = t => kyIsbn.size ? isbnler2(t.x).find(i => kyIsbn.has(i)) || "" : "";
    const enPahali = Math.max(...ky.map(t => t.x.fiyat)), kyS = ky.map(t => t.x.sayfaSayisi).filter(Boolean);
    const baska = hepsi.find(t => t.m.imza !== imza && cek.every(w => t.m.imza.split(" ").includes(w)) && (t.x.cilt || !t.asil && t.x.ciltTakim || t.m.baski.join(" ") !== ky[0].m.baski.join(" ")));
    const uyumlu = ayni.find(t => !t.x.kisaltmaIz && (t.x.kisaltmaKalkti || t.x.kisaltmaSozYok || (t.x.sayfaSayisi && !(kyS.length && kyS.some(n => Math.abs(n - t.x.sayfaSayisi) <= n * 0.1)))));
    const pahali = ayni.find(t => !ortakIsbn(t) && t.x.fiyat > enPahali * (SAYFA_KATALOG.has(t.r.k.id) ? TASI_FIYAT_GRUP : TASI_FIYAT_PAZAR));
    const kuskuAd = baska ? "yayınevinin başka baskısı da görünüyor: \"" + kes(baska.x.baslik, 45) + "\" " + baska.r.k.ad : uyumlu ? "aynı adlı ilanın sayfası kısa değil: " + uyumlu.r.k.ad + " " + (uyumlu.x.sayfaSayisi || "?") + " sayfa" : "", kusku = kuskuAd || (pahali ? "aynı adla çok daha pahalı ilan var: " + tl(pahali.x.fiyat) + " " + pahali.r.k.ad : "");
    const s = ky.slice().sort((a, b) => a.x.fiyat - b.x.fiyat)[0];
    hedef.forEach(t => {
      const oi = ortakIsbn(t), ks = oi ? kuskuAd : kusku || (t.x.fiyat > enPahali * TASI_FIYAT ? "kaynağın 2 katından pahalı (" + tl(enPahali) + ")" : "");
      // 23.6 2. tur (denetçi 2, B1a): kuşku, yayınevi BAŞLIKTA yazmayan ilanlardan doğduysa (BKM'nin sayfa kodundaki ad, H1) ilan aşağıdaki AYNI ISBN yolundan geçebilsin; eskiden orada işaretleniyordu (Sefiller Kitapseç 49,00 Parıltı, 143 s.).
      if (!ks || ky.concat(t).every(q => baskiImzasi(q.x.baslik, sorgu).adli)) bakilan.add(t.x);
      if (ks) { kuskulu.push(tl(t.x.fiyat) + " " + t.r.k.ad + " \"" + kes(t.x.baslik, 40) + "\" (" + ks + ")"); return; }
      tasi(t, s, oi);
    });
  });
  // 23.2 (Ana 106) · ISBN İLE TAŞIMA: başlıkta yayınevi yazmayan ilanlar («Günümüz Türkçesiyle Nutuk») ad + yayınevi yolunda ne kaynak ne hedef olabiliyordu. İki ilanın da TEK ISBN'i varsa ve aynıysa baskı aynıdır; ad ve
  // fiyat aranmaz. Neden [KANITLI Mac 24.12.2026]: YKY 9789750842955 (Kitapyurdu, BKM, Dost, Pandora: 232 sayfa) D&R'da işaretli, Amazon ve Akakçe'de 97,35 TL ile işaretsiz en ucuzdu.
  // Yukarıdaki yolda bakılıp kuşkulu bulunan ilana burada dokunulmaz (eski güvence sürer). Aynı ISBN'in sayfası bir yerde uzun okunduysa ya da Akakçe satıcı satırı «tam metin» diyorsa taşınmaz.
  const tekIsbn = x => { const l = [...new Set(isbnler2(x))]; return l.length === 1 ? l[0] : ""; }, isbnGrup = new Map();
  hepsi.forEach(t => { const i = t.asil ? tekIsbn(t.x) : ""; if (i) { if (!isbnGrup.has(i)) isbnGrup.set(i, []); isbnGrup.get(i).push(t); } });
  isbnGrup.forEach((g, i) => {
    const ky = g.filter(kendiIzi).sort((a, b) => a.x.fiyat - b.x.fiyat), hedef = g.filter(t => !t.x.uyarlama && !t.x.stokYok && !bakilan.has(t.x)); if (!ky.length || !hedef.length) return;
    const uzun = g.find(t => t.x.kisaltmaKalkti || t.x.kisaltmaSozYok || (KISALTMA_R && t.x.sayfaSayisi >= KISALTMA_R * KISALTMA_UYUM && !tamMetinKisa(t.x)));
    hedef.forEach(t => {
      const tamSatir = (t.x.akakceSatir || []).some(y => /tam metin|kısaltılmam|eksiksiz/i.test(y));
      if (uzun || tamSatir) { kuskulu.push(tl(t.x.fiyat) + " " + t.r.k.ad + " \"" + kes(t.x.baslik, 40) + "\" (aynı ISBN " + i + ", ama " + (uzun ? uzun.r.k.ad + " " + (uzun.x.sayfaSayisi || "?") + " sayfa: tam baskı olabilir" : "satıcı satırı «tam metin» diyor") + ")"); return; }
      tasi(t, ky[0], i);
    });
  });
  // 23.4 (K3) · yalnız son turda (isbnKoru): AYNI ISBN ile konmuş işaret, ad + yayınevi kuşkusu yüzünden SİLİNMEZ. Geç bulunan bir kaynak ilanı ad yoluna sokup «bakılan» yapınca ISBN yolu atlanıyordu
  // (bekçi: Akakçe 79,40 «Sefiller Arkadaş», ISBN 9789755099965). Yalnız o ISBN'in sayfası uzun okunursa, satıcı satırı «tam metin» derse ya da aynı ISBN'de kaynak kalmazsa geri alınır. Kuşku kuralları değişmez.
  if (isbnKoru) onceki.forEach((o, x) => {
    const i = (o.iz.match(/ · aynı ISBN (\S+)$/) || [])[1]; if (!i || x.uyarlama || x.stokYok || !hepsi.some(t => kendiIzi(t) && isbnler2(t.x).includes(i))) return;
    if (hepsi.some(t => isbnler2(t.x).includes(i) && (t.x.kisaltmaKalkti || t.x.kisaltmaSozYok || (KISALTMA_R && t.x.sayfaSayisi >= KISALTMA_R * KISALTMA_UYUM && !tamMetinKisa(t.x)))) || (x.akakceSatir || []).some(y => /tam metin|kısaltılmam|eksiksiz/i.test(y))) return;
    x.kisaltmaTasindi = o.ad; x.kisaltmaIz = o.iz; x.uyarlama = true; x.uyarlamaTur = "sayfa"; x.kisaltmaHafif = o.hafif; x.puan += isaretPuani(x);
    const bas = tl(x.fiyat) + " " + o.r.k.ad + " \"" + kes(x.baslik, 40) + "\" (", j = kuskulu.findIndex(q => q.startsWith(bas)); if (j >= 0) kuskulu.splice(j, 1);
  });
  adresli.forEach(t => { if (!t.x.kisaltmaTasindi) kisaltmaUygula(t.x); }); // 23.4 K5
  oz.kuskulu = kuskulu;
  const degisen = new Set(); oz.geriAlinan = oz.geriAlinan || [];
  hepsi.forEach(t => { const once = onceki.has(t.x), simdi = !!t.x.kisaltmaTasindi; if (once !== simdi) degisen.add(t.r); if (once && !simdi) oz.geriAlinan.push(tl(t.x.fiyat) + " " + t.r.k.ad + " \"" + kes(t.x.baslik, 40) + "\""); });
  degisen.forEach(r => r.ilgililer.sort(ilanSira));
  return degisen.size > 0;
}
// 23.4 (Ana 110, KARAR K3) · SON TAŞIMA: ikinci stok turunda ve ucuz ilan doğrulamasında bulunan işaretler de taşınır. Bu, taşı + stok adımının 3. (son) turudur; liste değişmiyorsa hiçbir sayfa açılmaz.
// Stok denetimi yalnız sırası ya da işareti bu turda DEĞİŞEN sitelerde, ayniAnda'lık öbeklerle (kurallar.json: 6) yapılır; 30 sn geçtiyse yeni öbek başlamaz (bir sitenin sınırı 30 sn, Akakçe'de en çok 3 × 30 sn).
// Sonda sayfa açmayan bir taşıma daha yapılır: 3. turun stok denetiminde bulunan işaret de kalmasın. Kuşku kuralları (kisaltmaTasi) aynen geçerlidir.
async function kisaltmaTasiSon(sonuclar) {
  if (!KARAR.K3) return;
  const iz = r => ((r && r.ilgililer) || []).map(x => x.fiyat + " " + x.href + " " + x.baslik + " " + !!x.uyarlama).join("\n"), once = sonuclar.map(iz);
  if (!kisaltmaTasi(sonuclar, true)) return;
  const degisen = sonuclar.filter((r, i) => iz(r) !== once[i]), bas = Date.now();
  for (let i = 0; i < degisen.length && Date.now() - bas < 30000; i += 4) await stokTamamla(degisen.slice(i, i + 4));
  kisaltmaTasi(sonuclar, true);
}
// 23.0 (Ana 102): işaretli ilanların TAMAMI kısa biçimde (eskiden 32 işaretin yalnız 3'ü yazılıyordu; yanlış işaretlenen tam baskı olup olmadığı rapordan görülemiyordu).
function kisaltmaTumSatiri(sonuclar) {
  const oz = sonuclar && sonuclar.kisaltma; if (!oz || oz.kapali || oz.hata) return "";
  const l = kisaltmaListe(sonuclar).filter(t => t.x.kisaltmaIz).sort((a, b) => a.x.fiyat - b.x.fiyat); if (l.length <= 3) return "";
  const neden = x => x.kisaltmaTasindi ? "taşındı" : (String(x.kisaltmaIz).match(/^\d+ sayfa/) || String(x.kisaltmaIz).match(/«[^»]*»/) || [kes(x.kisaltmaIz, 24)])[0];
  return "İŞARETLİ İLANLARIN TAMAMI (23.0): " + l.slice(0, 400).map(t => tl(t.x.fiyat) + " " + t.r.k.ad + " " + kes(t.x.baslik, 32) + " (" + neden(t.x) + ")").join(" | ") + (l.length > 400 ? " | +" + (l.length - 400) + " ilan" : "");
}
// 23.0 (Ana 102) · YAZAR YAZIMI: girilen yazarın ≥5 harfli bir sözcüğü hiçbir ilanda geçmiyor, ama en az 2 sitede ve 3 ilanda (varsa yazarın öteki adıyla birlikte) tek harf farklı biçimi geçiyorsa söyler.
// Arama yinelenmez, yazar değiştirilmez (yazar asla tahminle uygulanmaz); arayüz "Bunu mu demek istediniz" diye sorabilir (sonuclar.yazarYazim).
function yazarYazimBul(sonuclar) {
  if (!AKTIF_YAZAR) return null;
  const adlar = yazarAdlari(AKTIF_YAZAR), l = [];
  (sonuclar || []).forEach(r => { if (r && r.k) ["ilgililer", "baskaOlabilir"].forEach(a => (r[a] || []).forEach(x => { const ham = [x.baslik, x.yazarAlani, x.kart].join(" ").split(/[^\p{L}]+/u).filter(Boolean); l.push({ s: r.k.id, ham, w: ham.map(h => yazarAdlari(h)[0] || "") }); })); });
  for (const x of adlar) {
    if (x.length < 5 || l.some(i => i.w.includes(x))) continue;
    const say = {}, oteki = adlar.filter(y => y !== x && y.length >= 3);
    l.forEach(i => { if (oteki.length && !oteki.some(y => i.w.includes(y))) return; const g = new Set(); yazarYakinlari(i.w).forEach(t => { if (birFark(t, x) && !g.has(t)) { g.add(t); const k = say[t] = say[t] || { n: 0, s: new Set(), yazi: {} }; k.n++; k.s.add(i.s); const h = i.ham[i.w.indexOf(t)]; k.yazi[h] = (k.yazi[h] || 0) + 1; } }); });
    const en = Object.keys(say).sort((a, b) => say[b].n - say[a].n)[0]; if (!en || say[en].n < 3 || say[en].s.size < 2) continue;
    const yazi = Object.keys(say[en].yazi).sort((a, b) => say[en].yazi[b] - say[en].yazi[a])[0], sira = adlar.indexOf(x), hamAd = AKTIF_YAZAR.split(/\s+/);
    return { yanlis: hamAd.length === adlar.length ? hamAd[sira] : x, dogru: yazi, ilan: say[en].n, site: say[en].s.size, oneri: hamAd.length === adlar.length ? hamAd.map((h, i) => i === sira ? yazi : h).join(" ") : "" };
  }
  return null;
}
function yazarYazimSatiri(sonuclar) {
  const y = yazarYazimBul(sonuclar); if (!y) return "";
  return "YAZAR ADI YANLIŞ YAZILMIŞ OLABİLİR (23.0): «" + y.yanlis + "» hiçbir ilanda geçmiyor; " + y.site + " sitede " + y.ilan + " ilanda «" + y.dogru + "» yazıyor" + (y.oneri ? " → " + y.oneri : "") + ". Bazı siteler yanlış yazımda daha az ilan gösterir; bu aramanın sayıları eksik olabilir.";
}
function kisaltmaTasiSatiri(sonuclar) {
  const oz = sonuclar && sonuclar.kisaltma; if (!oz || oz.kapali || oz.hata) return "";
  const l = kisaltmaListe(sonuclar).filter(t => t.x.kisaltmaTasindi).sort((a, b) => a.x.fiyat - b.x.fiyat), q = oz.kuskulu || [];
  return "KISALTMA İŞARETİ TAŞIMA (22.97): " + l.length + " ilana taşındı" + (l.length ? ": " + l.slice(0, 12).map(t => tl(t.x.fiyat) + " " + t.r.k.ad + " \"" + kes(t.x.baslik, 45) + "\" ← " + t.x.kisaltmaIz).join(" | ") + (l.length > 12 ? " | +" + (l.length - 12) + " ilan" : "") : "") +
    " · kuşku yüzünden taşınmadı " + q.length + (q.length ? ": " + q.slice(0, 6).join(" | ") + (q.length > 6 ? " | +" + (q.length - 6) : "") : "") + ((oz.geriAlinan || []).length ? " · geri alınan (23.2) " + oz.geriAlinan.length + ": " + oz.geriAlinan.slice(0, 6).join(" | ") : "");
}
// 22.79 (denetçi bulgu 6): sıralama sonrası stok denetimi sayfa üst sınırına (STOK_SIRA_UST) varıp sınanmamış ilan kaldıysa raporda söyler (davranış değişmez).
function stokUstSinirSatiri(sonuclar) {
  const l = (sonuclar || []).filter(r => r && r.k && r.stokUstSinir);
  if (!l.length) return "";
  return "STOK SIRASI ÜST SINIR DOLDU: " + l.map(r => r.k.ad + " " + r.stokUstSinir + " sayfa").join(" · ") + " — stoğu doğrulanmış ilana gelinemedi; bu sitelerde listenin üstündeki ilanların stoğu doğrulanmamış olabilir.";
}
// 22.79 (denetçi bulgu 2): «sayfalar:» satırı artık harf sayısıyla ortadan kesilmez; sığmayan kayıtlar sayılarak yazılır.
function sayfalarMetni(gz, sinir) {
  const lim = sinir || 2400, tum = gz.join(" ; ");
  if (tum.length <= lim) return tum;
  const NOT_PAYI = 60, kes = lim - NOT_PAYI; // 22.80: ek not da sınırın içinde kalır; tek uzun kayıt da kesilir
  const al = []; let u = 0;
  for (const g of gz) { const yeni = u + (al.length ? 3 : 0) + g.length; if (yeni > kes && al.length) break; al.push(g); u = yeni; }
  let metin = al.join(" ; "); if (metin.length > kes) metin = metin.slice(0, kes - 1) + "…";
  const kalan = gz.length - al.length;
  return metin + (kalan > 0 ? " ; … (+" + kalan + " sayfa kaydı daha, sığmadı)" : "");
}
// 23.4 (K1) · TAM METİN ÖNE: ölçü kurulduysa arayüz ve rapor en ucuz tam metin takımı en üstte gösterir; takım yoksa «tam metin bulunamadı». Liste sırası ve ilanlar değişmez, sayfa açılmaz.
// tek: sayfası tam metin kadar olan (≥ T × 0,75) işaretsiz tek ciltlik baskı.
// Tam metin sayılabilecek takımlar; süzgeç CİLT GRUPLARI ile aynıdır (karışık, eksik, fiyatı şüpheli, stokta yok sayılmaz).
function uygunTakimlar(sonuclar) {
  const T = sonuclar.kisaltma.tam.T, sorgu = sonuclar.sorgu || EK_SORGU || "", ek = takimYazarSozleri(sonuclar), minC = takimOlcuFiyat(sonuclar), cl = [], l = [];
  sonuclar.forEach(r => { if (r && r.k) gorunenler(r).forEach(x => { if (x.cilt && !x.adEksik && x.derece !== "C") cl.push([r.k.ad, x.cilt]); }); });
  const enCok = ciltEnCok(cl);
  sonuclar.forEach(r => { if (r && r.k) (r.takimlar || []).forEach(x => { if (x.stokYok || x.takimKisa || x.adEksik || x.uyarlama || x.takimKarisik || setKarisikMi(x.baslik, sorgu, ek, x.kart) || takimEksikMi(x, enCok) || takimFiyatSuphe(x, minC)) return; const n = takimSayfasi(x); if (!n || n >= T * KISALTMA_UYUM) l.push({ site: r.k.ad, x, sayfa: n }); }); });
  return l.sort((a, b) => a.x.fiyat - b.x.fiyat);
}
// SİTENİN «EN UCUZ»U: ölçü kurulduysa ve sitede görünen tek ciltlerin HEPSİ işaretliyse «en ucuz» o sitenin uygun tam metin takımıdır; takım yoksa «tam metin bulunamadı». En kısa baskı «en ucuz» diye sunulmaz,
// ama ilan gizlenmez: nedeniyle yanında yazar. r.tamMetin = { takim: ilan | null, sayfa, kisa: ilan } (arayüz de bunu kullanır). Liste sırası, renk ve stok denetimi değişmez.
function tamMetinSiteler(sonuclar) {
  (sonuclar || []).forEach(r => { if (r) { delete r.tamMetin; (r.ilgililer || []).forEach(x => { delete x.sayfaBilinmiyor; }); } });
  const t = sonuclar && sonuclar.kisaltma && sonuclar.kisaltma.tam; if (!KARAR.K1 || !t || !t.T) return;
  const l = uygunTakimlar(sonuclar);
  sonuclar.forEach(r => { if (!r || !r.k) return; const g = gorunenler(r).filter(x => !x.cilt); if (!g.length) return;
    if (KARAR.K10) {
      g.forEach(x => { if (!x.uyarlama && !x.sayfaSayisi && !x.listeSayfa && x.derece !== "C") x.sayfaBilinmiyor = true; });
      if (r.takimTam && !l.some(z => z.x === r.takimTam)) r.takimTam = null; // sonradan işaretlenen (kısa baskıyla aynı ISBN) ya da uygunluğunu yitiren takım önerilmez
      if (r.takimTam && !r.takimTam.stokYok) { // stoğu görülmüş takım; sayfası tam metin kadar olan, stoğu görülmüş daha ucuz tek cilt varsa o
        const n = x => x.sayfaSayisi || x.listeSayfa || 0, tek = g.filter(x => !x.uyarlama && x.derece !== "C" && x.stok === "var" && n(x) >= t.T * KISALTMA_UYUM && x.fiyat < r.takimTam.fiyat).sort((a, b) => a.fiyat - b.fiyat)[0], s = tek || r.takimTam;
        r.tamMetin = { takim: s, sayfa: tek ? n(tek) : takimSayfasi(s), kisa: g[0], tek: !!tek, T: t.T }; return;
      }
    }
    if (!g.every(x => x.uyarlama)) return; const z = l.find(k => r.takimlar.includes(k.x)); r.tamMetin = { takim: z ? z.x : null, sayfa: z ? z.sayfa : 0, kisa: g[0], T: t.T }; });
}
// 23.6 (H26, H36): sitenin en üstteki ilanı bile [C] ve yazarı kanıtsızsa («Gece Sesleri», «7 Gece», «Gece Gündüz Emziği») o sitede kitabın kendisi görülmemiştir; «en ucuz» diye sunulurken bunu yazar (ilan gizlenmez, sıra değişmez; arayüz de kullanır).
function enUcuzBelirsiz(r) { const x = yeniYazi() && AKTIF_YAZAR ? enUcuz(r) : null; return !!(x && x.derece === "C" && (!x.yazarKartta || x.adKitabi)); }
// 23.6 (H3): sayfa sayısı bilinmeyen ve başlığında «tam metin» yazmayan takıma «tam metin» denmez (yalnız yazı; öneri ve sıra aynı).
const BASLIK_TAM = /tam metin|eksiksiz|kısaltılmamış/i;
function takimAdi(x, sayfa) { return !yeniYazi() || sayfa || BASLIK_TAM.test(String(x.baslik || "").toLocaleLowerCase("tr")) ? "tam metin takım" : "takım; sayfa sayısı bilinmiyor"; }
// 23.6 (236-temize D1): öteki takımlardan belirgin kısa (ölçünün %75–85'i) ve «tam metin» yazmayan takım kısa SAYILMAZ, yanına bilgi yazılır (Kitapseç 328,00 Oda takımı 1.264 s. ↔ 1.606 ve üstü)
function takimKisaBilgi(x, sayfa, T) { return yeniYazi() && sayfa && T && sayfa < T * 0.85 && !BASLIK_TAM.test(String(x.baslik || "").toLocaleLowerCase("tr")) ? "; öteki takımlar " + T + " sayfa ve üstü" : ""; }
function enUcuzYazi(r, ilk, n) {
  const t = r.tamMetin; if (!t && enUcuzBelirsiz(r) && !ilk.adKitabi) return "en ucuz " + tl(ilk.fiyat) + " \"" + kes(ilk.baslik, n) + "\" (BAŞKA KİTAP OLABİLİR: adında fazla söz var, yazar kanıtı yok; bu sitede kitabın kendisi olduğu kanıtlanan ilan görülmedi)" + yalnizCiltNotu(r);
  if (!t && ilk.adKitabi) return "en ucuz " + tl(ilk.fiyat) + " \"" + kes(ilk.baslik, n) + "\" (BAŞKA KİTAP OLABİLİR: «" + kes(ilk.baslik, 40) + "» aynı adlı ayrı bir kitap olabilir; " + ilk.adKitabi + ")" + yalnizCiltNotu(r); // 23.6 2. tur (denetçi 1 B4)
  if (!t) return "en ucuz " + tl(ilk.fiyat) + " \"" + kes(ilk.baslik, n) + "\"" + (ilk.parcaYilNot ? " · " + parcaYilYazi(ilk) : "") + yalnizCiltNotu(r);
  return (t.takim ? "en ucuz (" + (t.tek ? "tam metin tek cilt" : takimAdi(t.takim, t.sayfa)) + ") " + tl(t.takim.fiyat) + " \"" + kes(t.takim.baslik, n) + "\"" + (t.sayfa ? " (" + t.sayfa + " sayfa" + (t.tek ? "" : takimKisaBilgi(t.takim, t.sayfa, t.T)) + ")" : "") + (t.takim.stok === "var" ? "" : " [stok doğrulanmadı]") : "bu sitede TAM METİN BULUNAMADI") +

    (t.takim && t.kisa === t.takim ? "" : t.kisa && !t.kisa.uyarlama ? " · en üstteki tek cilt " + tl(t.kisa.fiyat) + " \"" + kes(t.kisa.baslik, n) + "\"" + (t.kisa.sayfaSayisi || t.kisa.listeSayfa ? " (" + (t.kisa.sayfaSayisi || t.kisa.listeSayfa) + " sayfa)" : " (sayfa sayısı bilinmiyor)") : // 23.5 (K10)
    " · en ucuz kısa baskı " + tl(t.kisa.fiyat) + " \"" + kes(t.kisa.baslik, n) + "\" (kısaltılmış olabilir" + (t.kisa.kisaltmaIz ? ": " + t.kisa.kisaltmaIz : "") + ")") + (ilk !== t.kisa ? " · tek cilt " + tl(ilk.fiyat) + " \"" + kes(ilk.baslik, n) + "\"" : "") + (!t.takim && yeniYazi() && !kapsamTamMi(r) ? " · «bulunamadı» yalnız okunan ilanlarda: sitenin bütün ilanları okunmadı" : ""); // 23.6 (H7)
}
function tamMetinOzet(sonuclar) {
  const oz = sonuclar && sonuclar.kisaltma, t = oz && oz.tam; if (!KARAR.K1 || !t || !t.T) return null;
  const tk = [], tek = []; let kisa = 0, bilinmeyen = 0;
  sonuclar.forEach(r => { if (r && r.k) gorunenler(r).forEach(x => { if (x.cilt) return; const n = x.sayfaSayisi || x.listeSayfa || 0; if (x.kisaltmaIz) kisa++; else if (!n) bilinmeyen++; else if (n >= t.T * KISALTMA_UYUM && !x.uyarlama) tek.push({ site: r.k.ad, x, sayfa: n }); }); });
  uygunTakimlar(sonuclar).forEach(z => tk.push(z));
  const s = (a, b) => a.x.fiyat - b.x.fiyat; tk.sort(s); tek.sort(s);
  const gor = KARAR.K10 ? tk.find(z => z.x.stok === "var") : null, ucuz = gor && gor !== tk[0] ? tk[0] : null; // 23.5 (K10): öneri stoğu görülmüş takımdır; daha ucuz ama stoğu görülmeyen ayrıca yazılır
  return { ucuzBelirsiz: ucuz, T: t.T, takim: gor || tk[0] || null, bilinen: tk.find(z => z.sayfa) || null, tek: tek[0] || null, bulunamadi: !tk.length && !tek.length, takimSay: tk.length, kisa, bilinmeyen };
}
function tamMetinSatiri(sonuclar) {
  const t = sonuclar && sonuclar.kisaltma && sonuclar.kisaltma.tam; if (!KARAR.K1 || !t) return "";
  const z = tamMetinOzet(sonuclar); if (!z) return t.okunanTakim || t.liste ? "TAM METİN ÖLÇÜSÜ (K1): uygulanmadı · " + t.neden + " · liste sayfasından sayfa sayısı okunan ilan " + t.liste : "";
  const y = k => tl(k.x.fiyat) + " · " + k.site + " · \"" + kes(k.x.baslik, 60) + "\" (" + (k.sayfa ? k.sayfa + " sayfa" + takimKisaBilgi(k.x, k.sayfa, z.T) : "sayfa sayısı yazmıyor") + ")" + (k.x.stok === "var" ? "" : " [stok doğrulanmadı]");
  const minC = takimOlcuFiyat(sonuclar), sp = []; sonuclar.forEach(r => { if (r && r.k) (r.takimlar || []).forEach(x => { if (!x.stokYok && !x.adEksik && takimFiyatSuphe(x, minC)) sp.push(tl(x.fiyat) + " " + r.k.ad + " \"" + kes(x.baslik, 40) + "\""); }); }); // 23.6 (H4)
  return "TAM METİN (K1): kitabın tamamı ≈" + z.T + " sayfa (" + t.adet + " takım kaydı) · " + (z.bulunamadi ? "TAM METİN BULUNAMADI" : [z.takim ? "en ucuz takım " + y(z.takim) + " (" + z.takimSay + " takım ilanı)" : "", z.ucuzBelirsiz ? "daha ucuz ama stoğu doğrulanmayan takım " + tl(z.ucuzBelirsiz.x.fiyat) + " · " + z.ucuzBelirsiz.site : "", z.bilinen && z.bilinen !== z.takim ? "sayfa sayısı bilinen en ucuz takım " + y(z.bilinen) : "", z.tek ? "tek ciltlik en ucuz " + y(z.tek) : ""].filter(Boolean).join(" · ")) +
    " · tek cilt ilanlarından kısa baskı işaretli " + z.kisa + ", sayfa sayısı bilinmeyen (işaretsiz) " + z.bilinmeyen + " · liste sayfasından sayfa sayısı okunan ilan " + t.liste + (sp.length ? " · fiyatı şüpheli takım (önerilmedi; en ucuz tek cildin yarısından ucuz) " + sp.length + ": " + sp.slice(0, 4).join(" | ") : "");
}
// 23.4 (K1 eki, Doğruluk 11): sitede yalnız tek ciltler varsa en ucuz satırının yanına yazılır (yalnız yazı; sıra değişmez). Cilt ya da takım aranıyorsa yazılmaz.
function yalnizCiltNotu(r) {
  if (!KARAR.K1 || ARANAN_TAKIM) return ""; const sc = sorguCilt(EK_SORGU || ""); if (sc.cilt || sc.takim) return "";
  const g = gorunenler(r); const ec = yeniYazi() && g.length && !g.every(x => x.cilt) ? enUcuz(r) : null; if (ec && ec.cilt) return " · yalnız " + ec.cilt + ". cildin fiyatı (kitabın tamamı değil)"; // 23.6 (H40): sitede numarasız bir ilan da varsa not düşüyordu
  return g.length && g.every(x => x.cilt) ? " · bu sitede yalnız ciltler var (" + enUcuz(r).cilt + ". cildin fiyatı)" : "";
}
// Rapor satırı (liste ve tek arama raporu). Sayfa sayısı hiç okunamadıysa bunu açıkça söyler (Kural 27: okuma yolu çalışmadıysa "çalıştı" denmez).
function kisaltmaSatiri(sonuclar) {
  const oz = sonuclar && sonuclar.kisaltma; if (!oz) return "";
  if (oz.hata) return "KISALTMA DENETİMİ (ürün sayfası): HATA " + oz.hata;
  if (oz.kapali) return "KISALTMA DENETİMİ (ürün sayfası): uygulanmadı (aranan adda çocuk/kısaltma sözü var)";
  const l = kisaltmaListe(sonuclar), olcuKisa = !oz.cokCilt && !!oz.R && l.some(t => KISALTMA_ACIK_SOZ.test(t.x.kisaltmaSozu || "") && t.x.sayfaSayisi >= oz.R * KISALTMA_UYUM), is = l.filter(t => t.x.kisaltmaIz), kalkan = l.filter(t => t.x.kisaltmaKalkti), sozYok = l.filter(t => t.x.kisaltmaSozYok);
  const ornek = (a, f) => a.sort((p, q) => p.x.fiyat - q.x.fiyat).slice(0, 3).map(t => tl(t.x.fiyat) + " " + t.r.k.ad + " \"" + kes(t.x.baslik, 40) + "\" (" + f(t.x) + ")").join(" | ");
  return "KISALTMA DENETİMİ (ürün sayfası): " + (oz.cokCilt ? "ÇOK CİLTLİ ESER (ölçü yalnız işaret için; çocuk/gençlik izi kaldırılmadı, açıklama sözü yok sayılmadı) · " : "") + (oz.R ? "öteki baskılar ≈" + oz.R + " sayfa (" + oz.n + " baskı, " + oz.site + " site" + (oz.katalog === false ? ", pazar yeri verisi dahil" : "") + (oz.zayif ? "; yalnız kitapçı ortancasından: ölçü yalnız işaret koyar" : "") + ")" : "öteki baskıların sayfa sayısı BİLİNMİYOR (" + oz.n + " değer; en az 3 değer ve 2 site gerekir) → yalnız açıklama sözü sayıldı") + (yeniYazi() && (oz.baski || []).length ? " · ölçüye giren (23.6): " + oz.baski.slice(0, 6).join(" ; ") + (oz.baski.length > 6 ? " ; +" + (oz.baski.length - 6) : "") : "") +
    " · sayfa sayısı okunan ilan " + oz.okunan + (g => g.length ? " (kapalı sekmeden okunan " + g.filter(t => t.x.sayfaKaynak === "gizli").length + "/" + g.length + ": " + [...new Set(g.map(t => t.r.k.ad))].join(", ") + ")" : "")(l.filter(t => t.x.gizliOkundu)) + (oz.ek ? " · ölçü için açılan ek sayfa " + oz.ek + " (sayfa sayısı okunan " + oz.ekOkunan + ")" : "") + " · " + oz.sn + " sn" +
    " · kısaltılmış olabilir: " + is.length + (is.length ? " (" + ornek(is, x => x.kisaltmaIz + (x.sozCevre && !x.kisaltmaTasindi && /açıklamasında/.test(x.kisaltmaIz) ? " · sözün geçtiği yer: «…" + x.sozCevre + "…»" : "")) + ")" : "") + " · çocuk/gençlik izi kalkan: " + kalkan.length + (kalkan.length ? " (" + ornek(kalkan, x => x.kisaltmaKalkti) + ")" : "") +
    (sozYok.length ? " · açıklamasında söz geçen ama sayfa sayısı uyumlu (işaretlenmedi): " + sozYok.length + " (" + ornek(sozYok, x => "«" + x.kisaltmaSozu + "», " + x.sayfaSayisi + " sayfa") + ")" : "") +
    (oz.R && oz.n <= 3 ? " · ÖLÇÜ AZ BASKIYA DAYANIYOR (" + oz.n + " baskı, " + oz.site + " site): ≈" + oz.R + " sayfa kesin değil; işaretler ve işaretsiz kalanlar bu kadar kesin sayılmaz" : "") + // 22.90 (Ana 91, küçük örneklem notu; yalnız yazı, karar değişmez)
    (olcuKisa ? "\n" + KISALTMA_OLCU_UYARISI : "");
}

// 22.68 (Ana 79, motor işi 8) · DAHA UCUZ AMA FİYATI DOĞRULANAMADI ilanların ürün sayfası açılır. Neden [KANITLI iPad 22.67 "Nutuk | Mustafa Kemal Atatürk"]:
// Kitapyurdu'nda 14,81 / 17,50 / 17,60 TL ilanlar [FİYAT ŞÜPHELİ] (+5 puan) yüzünden sıralamada aşağıdaydı, stok sırası 68,75 TL'de "var" bulup durdu;
// bu üç ilanın sayfası hiç açılmadı ("ürün sayfası açılmadı"). Fatih'in "mükemmel" tanımı (6.12, C): daha ucuz ilanı kaçırmak da hatadır.
// Kural: en ucuz (görünen ilk) ilandan ucuz, [FİYAT ŞÜPHELİ] ve stoğu hiç sınanmamış ilanlar en ucuzdan başlayarak en çok UCUZ_DOGRULA_ADET tanesi açılır.
// Stok "var" ve kart fiyatı sayfada "aynı" görülürse 22.38 kuralı (Fatih, seçenek A) uygulanır: şüphe kalkar ([düşük, sayfada doğrulandı]) ve liste yeniden sıralanır.
// Stok "yok" ise ilan gizlenir (stokta yok). Öteki durumda şüphe kalır, nedeni raporda yazılır. Site başına en çok 25 sn; siteler aynı anda en çok "ayniAnda".
// 22.73 (Ana 82, iş 12): sınır 3 → 10. iPad 22.72 Kitapyurdu «Nutuk»: 3 aday açıldı (7 sn, üçü stokta yok), daha ucuz 17,50 / 17,60 / 24,38 TL
// hiç açılmadı ("ürün sayfası açılmadı"). Süre sınırı (25 sn) aynı kalır; sınırda kalan ilan raporda "doğrulama sınırında kaldı" yazar.
const UCUZ_DOGRULA_ADET = 10;
async function ucuzDogrula(sonuclar) {
  await sirayla(sonuclar || [], AYAR.ayniAnda || 4, async r => {
    if (!r || !r.k || r.yavas || r.iptal || r.k.stokSayfasi === false || r.k.detay === "akakce" || !(r.stokKontrol || []).length) return;
    const g = gorunenler(r), ilk = g[0];
    if (!ilk) return;
    // 22.74 (Ana 84, iş 6): Hepsiburada [kart içi fiyat şüpheli] (+5) ilanı da açılır (iPad 22.69 «İnce Memed 2» 93,20 TL hiç doğrulanmadı)
    const tumAday = g.filter(x => (x.supheliFiyat || x.kartIciSuphe) && !x.stok && x.fiyat < ilk.fiyat && x.href && !x.linksiz).sort((a, b) => a.fiyat - b.fiyat);
    const aday = tumAday.slice(0, UCUZ_DOGRULA_ADET);
    tumAday.slice(UCUZ_DOGRULA_ADET).forEach(x => { x.dogrulamaSiniri = "doğrulama sınırında kaldı (en çok " + UCUZ_DOGRULA_ADET + " ilan)"; });
    if (!aday.length) return;
    const h = { iptal: false, basZaman: Date.now() - (SITE_SURE_SINIRI - 30) * 1000 }, bas = Date.now();
    let simdiki = null, degisti = false;
    const is = (async () => {
      for (const x of aday) {
        if (h.iptal) return;
        simdiki = x;
        let st;
        h.stokEngelDenendi = !!r.stokEngelDenendi; h.kural = r.k; // 22.99
        try { st = await stokOku(x.href, h, r.k.stokVar, x.fiyat); } catch (e) { st = { durum: "bilinmiyor", neden: "hata: " + e }; }
        if (h.stokEngelDenendi) r.stokEngelDenendi = true;
        sekmeleriBosalt(h); // 22.80: bu ilanın sayfa sekmesi hemen kapanır (sonuç st içinde)
        if (h.iptal) return;
        x.stok = st.durum; x.stokNeden = "ucuz ilan doğrulaması: " + (st.neden || ""); x.sayfaFiyat = st.fiyatDurum || ""; x.sayfaFiyatlari = st.sayfaFiyatlari || "";
        urunBilgisiAl(x, st); if (kisaltmaUygula(x)) degisti = true; // 22.74 (iş 29)
        if (st.durum === "yok") { x.stokYok = true; degisti = true; }
        if (st.durum === "var" && x.sayfaFiyat === "aynı" && x.supheliFiyat) { x.dusukDogrulandi = x.supheliFiyat; delete x.supheliFiyat; x.puan -= 5; degisti = true; }
        // 22.74 (iş 6, denetçi Y3): kart içi şüphe sayfada "aynı" görülse de KALDIRILMAZ (küçük sayı sayfada da indirim/kupon tutarı olarak geçebilir; gerçek
        // Hepsiburada sayfası kaydı yok, Kural 6/12). Yalnız sayfanın stok bilgisi ve fiyatları rapora yazılır; stokta yoksa ilan gizlenir.
        if (x.kartIciSuphe) x.kartIciSayfa = (st.durum || "?") + " · sayfada kart fiyatı: " + (x.sayfaFiyat || "-") + (x.sayfaFiyatlari ? " (" + x.sayfaFiyatlari + ")" : "");
        r.stokKontrol.push({ baslik: x.baslik, fiyat: x.fiyat, durum: st.durum, neden: x.stokNeden, sayfaFiyat: x.sayfaFiyat, sayfaFiyatlari: x.sayfaFiyatlari });
      }
    })();
    const kim = await Promise.race([is.then(() => "bitti", () => "bitti"), bekle(25000).then(() => "zaman")]);
    if (kim === "zaman") { h.iptal = true; if (simdiki && !simdiki.stok) { simdiki.stok = "bilinmiyor"; simdiki.stokNeden = "ucuz ilan doğrulaması: 25 sn'de kesildi"; }
      aday.filter(x => !x.stok && x !== simdiki).forEach(x => { x.dogrulamaSiniri = "doğrulama süresi (25 sn) doldu, açılmadı"; }); } // 22.73
    sekmeleriKapat(h);
    if (degisti) r.ilgililer.sort(ilanSira);
    r.ucuzDogrula = { aday: aday.length, acilan: aday.filter(x => x.stok).length, dogrulanan: aday.filter(x => x.dusukDogrulandi).length, yok: aday.filter(x => x.stokYok).length, sn: Math.round((Date.now() - bas) / 1000) };
    r.stokTamamSure = (r.stokTamamSure || 0) + r.ucuzDogrula.sn;
  });
}

// Süre sınırıyla çalıştırır. Sınır dolarsa site "yavaş" sayılır; o ana kadar doldurulan kayıt (kopyası) döner, arkadaki iş "iptal" bayrağıyla durdurulur.
// Sürüm 22.3 · LİSTE MODU için kısa rapor: bir kitap = bir blok. En ucuz 5 görünür (stokta olduğu bilinen) ilan, ilan veren/vermeyen site sayısı, takım özeti.
// "ilan yok" nedeni de yazılır (açıklanmamış eksik sıfır ilkesi: boş sitenin durumu görünür kalsın).
// 22.44 (Ana 61) · KENDİNİ DENETLEYEN RAPOR: üç sabit kitapta (kurallar.json "normaller") her sitenin normal sonucu kayıtlıdır; rapor sonunda
// YALNIZ normalden sapan siteler listelenir (durum, ilgili ilan sayısı, süre). Normaller kanıt değil karşılaştırma ölçüsüdür; kaynağı yazılır.
function normalAnahtar(sorgu, yazar) { return (String(sorgu || "") + "|" + String(yazar || "")).normalize("NFC").toLocaleLowerCase("tr").replace(/ı/g, "i").replace(/\s+/g, " ").replace(/\s*\|\s*/g, "|").trim(); } // "Ian" → "ıan" olmasın
function sapmaDenetimi(sorgu, yazar, sonuclar) {
  const N = KURAL.normaller, out = [];
  if (!N || !N.kitaplar) return out;
  let nk = N.kitaplar[normalAnahtar(sorgu, yazar)], yazarsizNormal = false;
  // 22.64 (Ana 71, B3): yazarlı aramada yalnız yazarsız normal kayıtlıysa ("kürk mantolu madonna|") o kullanılır ve bu rapora yazılır
  // (iPad 22.63 Kürk: "kayıtlı normal yok"). Yazarlı arama sonuçları daraltabilir; ilgili sayısı farkı bu yüzden de olabilir.
  if (!nk && String(yazar || "").trim() && N.kitaplar[normalAnahtar(sorgu, "")]) { nk = N.kitaplar[normalAnahtar(sorgu, "")]; yazarsizNormal = true; }
  if (!nk) { out.push("SAPMA DENETİMİ: bu kitap için kayıtlı normal yok (normal kayıtlı kitaplar: " + Object.keys(N.kitaplar).join(" · ") + ")"); return out; }
  const sapan = []; let denetlenen = 0;
  for (const r of sonuclar) {
    const n = (nk.siteler || {})[r.k.id]; if (!n) continue;
    denetlenen++;
    const neden = [], durum = RENK_ADI[renk(r)], il = (r.ilgililer || []).length;
    if (n.renk && n.renk.length && !n.renk.includes(durum)) neden.push("durum " + durum + " (normal: " + n.renk.join(" / ") + ")");
    if (typeof n.ilgili === "number") {
      // 22.65 (Ana 72, B8b): yazarlı arama YAZARSIZ normalle karşılaştırılıyorsa "yarısından az" denetlenmez: yazarlı arama sonuçları daraltır
      // [KANITLI Mac 5.12: Akakçe Kürk yazarsız 94, yazarlı 39; Hayvan 113 / 31 ilgili, en ucuz aynı]; iPad 22.64'te yanlış alarm verdi. "ilgili 0" ve fazlalık denetimi sürer.
      if (n.ilgili > 0 && il === 0) neden.push("ilgili 0 (normal ≈" + n.ilgili + ")");
      else if (!yazarsizNormal && n.ilgili >= 4 && il < Math.floor(n.ilgili * 0.5)) neden.push("ilgili " + il + " (normal ≈" + n.ilgili + "; yarısından az)");
      else if (il > n.ilgili * 2 + 5) neden.push("ilgili " + il + " (normal ≈" + n.ilgili + "; iki katından çok: yanlış ilan girmiş olabilir)");
    }
    if (typeof n.sure === "number" && r.sure > Math.max(n.sure * 2, n.sure + 25)) neden.push("süre " + r.sure + " sn (normal ≈" + n.sure + " sn)");
    if (neden.length) sapan.push("   " + r.k.ad + ": " + neden.join(" · "));
  }
  out.push("SAPMA DENETİMİ (22.44; normal: " + (nk.kaynak || "?") + (yazarsizNormal ? "; YAZARSIZ kayıtlı normal kullanıldı, arama yazarlı: \"yarısından az\" denetlenmedi" : "") + "): " + (sapan.length ? sapan.length + " site normalden saptı / " + denetlenen + " denetlendi" : "sapan site yok (" + denetlenen + " site denetlendi)"));
  return out.concat(sapan);
}
// 23.6 (H27): kişi ilanında (Letgo) stok bilgisi hiç yoktur; ilk ilana «var», ötekilere «stok doğrulanmadı» yazmak ilkini denetlenmiş gösteriyordu. Hepsine aynı yazı.
function stokYazisi(k, x) { return yeniYazi() && k && k.stokSayfasi === false ? " [kişiden ilan, stok bilgisi yok]" : x.stok === "var" ? "" : " [stok doğrulanmadı]"; }
// 23.6 (H14): liste raporunda site başına tek satırlık kapsam: okunan / sitenin yazdığı ve hüküm
function kisaKapsam(sonuclar) {
  if (!yeniYazi()) return ""; return "KAPSAM (kısa, 23.6): " + (sonuclar || []).filter(r => r && r.k).map(r => { const s = kapsamSatiri(r), h = kapsamTamMi(r) ? "TAM" : /BİLİNMİYOR/.test(s) ? "BİLİNMİYOR" : /SÜRE SINIRINDA/.test(s) ? "SÜRE DOLDU" : renk(r) === "yok" ? "SONUÇ YOK" : "EKSİK OLABİLİR"; const m = s.slice(r.k.ad.length + 2).match(/^(\d+)[^\/]*\/ ((?:en az )?[\d]+|site sayı yazmıyor)/) || []; return r.k.ad + " " + (m[1] || "0") + "/" + (/^site/.test(m[2] || "site") ? "?" : m[2]) + " s." + (r.kapsamSayfa || 1) + " " + h + (r.cokCiltEk ? " (+" + r.cokCiltEk.n + " ek sayfa, bütün kitap " + (r.cokCiltEk.bulundu ? "bulundu" : "bulunamadı") + ")" : ""); }).join(" · ");
}
function kompaktRapor(sorgu, yazar, sonuclar, sure) {
  const tum = [];
  for (const r of sonuclar) for (const x of gorunenler(r)) tum.push({ site: r.k.ad, x, tur: r.k.tur, k: r.k });
  // Sürüm 22.4: önce kanıt puanı, sonra fiyat (22.3'te yalnız fiyat).
  tum.sort((a, b) => ilanSira(a.x, b.x));
  const takimlar = [];
  // 22.74 (Ana 84, iş 32): "takım/set" satırı CİLT GRUPLARI "Takım" satırıyla AYNI süzgeci kullanır (stokta yok ve ad eksik takım sayılmaz; iPad 22.73
  // Nutuk 32 ↔ 31, Sefiller 195 ↔ 194; en ucuz stokta olmayan ilan olabiliyordu). Sayılmayanların sayısı satırda yazılır (gizli eleme yok).
  let takimStokYok = 0, takimAdEksik = 0;
  for (const r of sonuclar) for (const x of (r.takimlar || [])) { if (x.stokYok) { takimStokYok++; continue; } if (x.adEksik) { takimAdEksik++; continue; } takimlar.push({ site: r.k.ad, x }); }
  { const ek = takimYazarSozleri(sonuclar); for (const t of takimlar) t.karisik = setKarisikMi(t.x.baslik, sorgu, ek, t.x.kart); } // 22.73 · 22.74: kart (iş 33)
  { // 22.74 (iş 10, iş 32): CİLT GRUPLARI ile aynı ölçü — numarasız aramada sitelerde görülen en büyük cilt numarasından az ciltli takım eksik sayılır
    const ciltler = []; if (!(ARANAN_TAKIM || sorguCilt(sorgu).cilt || sorguCilt(sorgu).takim)) for (const r of sonuclar) for (const x of gorunenler(r)) if (x.cilt && !x.diziCilt && !x.adEksik && x.derece !== "C") ciltler.push([r.k.ad, x.cilt]);
    const enCok = new Set(ciltler.map(c => c[1])).size >= 2 ? ciltEnCok(ciltler) : 0;
    for (const t of takimlar) if (!t.karisik && takimEksikMi(t.x, enCok)) { t.karisik = true; t.eksik = true; } }
  const supheT = []; { const mc = yeniYazi() ? takimOlcuFiyat(sonuclar) : takimMinCilt(sonuclar); for (let i = takimlar.length - 1; i >= 0; i--) if (takimFiyatSuphe(takimlar[i].x, mc)) supheT.unshift(takimlar.splice(i, 1)[0]); } // 22.81
  takimlar.sort((a, b) => (a.karisik ? 1 : 0) - (b.karisik ? 1 : 0) || a.x.fiyat - b.x.fiyat);
  const ilanli = sonuclar.filter(r => gorunenler(r).length);
  const ilansiz = sonuclar.filter(r => !gorunenler(r).length);
  const satir = [];
  // 22.17: yazar sanılan ama aslında seri adı olabilen adaylar etiketlenir (gerçek yazar tahmin edilmez; aday silinmez).
  const aday = c => c.ad + (ADAY_SERI.has(sade(c.ad).trim()) ? " (seri adı olabilir)" : "");
  satir.push("▶ " + sorgu + (yazar ? " | " + yazar : "") + " · " + sure + " sn · ilanı olan site " + ilanli.length + "/" + sonuclar.length + " · görünür ilan " + tum.length);
  { const ks = kapaliKaynakSatiri(sonuclar); if (ks) satir.push("   " + ks); } // 22.43
  baglantiSatirlari(sonuclar, "   ").forEach(x => satir.push(x)); // 22.24
  if (!yazar && sonuclar.yazarOyu && sonuclar.yazarOyu.length) {
    const ky = sonuclar.yazarOyu;
    // 22.15: en çok 10 aday gösterilir (22.14'te 6); fazlası "+N aday daha" notuyla bildirilir.
    satir.push("   YAZAR ADAYLARI (başlığı aynen uyan ilanlardan; tahmindir, uygulanmadı): " + ky.slice(0, 10).map(c => aday(c) + " " + c.oy + " ilan/" + c.siteler.length + " site").join(" · ") + (ky.length > 10 ? " · +" + (ky.length - 10) + " aday daha: " + ky.slice(10).map(c => aday(c) + " " + c.oy).join(", ") : "")
      + (ky.length > 1 && ky[1].oy >= 2 ? " → YAZAR SEÇİMİ GEREK: aynı adla birden çok yazar var, yazarı girersen sonuç kesinleşir" : ky.length > 1 ? " → başka bir yazar da olabilir (" + ky[1].ad + "); yazarı girersen sonuç kesinleşir" : ""));
  }
  // 22.18: ek aday satırı yalnız bilgidir (derece, puan, sıralama ve "YAZAR SEÇİMİ GEREK" kararı bunu kullanmaz).
  if (!yazar && sonuclar.yazarOyuEk && sonuclar.yazarOyuEk.length) {
    const ke = sonuclar.yazarOyuEk;
    satir.push("   EK YAZAR ADAYLARI (yalnız bilgi; Hepsiburada/Kitapseç/Trendyol/n11/Akakçe başlığındaki \"Başlık - Yazar\" desenlerinden; sıralamaya katılmaz): " + ke.slice(0, 10).map(c => aday(c) + " " + c.oy + " ilan/" + c.siteler.length + " site" + (c.ana ? " (ana listede: " + c.ana + ")" : " (ana listede yok)")).join(" · ") + (ke.length > 10 ? " · +" + (ke.length - 10) + " aday daha: " + ke.slice(10).map(c => aday(c) + " " + c.oy).join(", ") : ""));
  }
  // 22.14: aynı adla birden çok yazar varsa her yazar adayının en ucuz ilanı ayrı satırda gösterilir (listeyi değiştirmez; hiçbir ilan gizlenmez).
  if (!yazar && sonuclar.yazarOyu && sonuclar.yazarOyu.length > 1 && sonuclar.yazarOyu[1].oy >= 2) {
    const guclu2 = sonuclar.yazarOyu; // 22.17: 1 oylu adaylar da (örnek: Ian McEwan) en ucuz ilan satırı alır
    // 22.19: 10 sınırının dışında kalan ama EK listede (başlık-yazar deseni) en az 2 siteyle desteklenen aday da en ucuz ilan satırı alır (yalnız rapor metni; 22.18 iPad raporunda Ian McEwan 12. sıradaydı ve satırsız kaldı).
    const ekDestekli = c => (sonuclar.yazarOyuEk || []).some(e => e.siteler.length >= 2 && e.tk && ayniYazar(e.tk, c.tk));
    const adaylar = guclu2.slice(0, 10).concat(guclu2.slice(10).filter(ekDestekli)); // 22.15: 6 → 10
    const ucuz = [];
    adaylar.forEach(c => {
      const eslesen = tum.filter(t => t.x.tamBaslik && t.x.yazarAday && ayniYazar(c.tk, yazarAdlari(t.x.yazarAday))).sort((a, b) => a.x.fiyat - b.x.fiyat);
      if (eslesen.length) { const t = eslesen[0]; ucuz.push("      " + aday(c) + " → " + tl(t.x.fiyat) + " · " + t.site + " · \"" + kes(t.x.baslik, 40) + "\"" + (t.x.satici ? " · " + t.x.satici : "") + " · kart: " + String(t.x.kart || "").slice(0, 90)); }
    });
    if (ucuz.length) { satir.push("   yazar adayı başına en ucuz ilan (aday okunduğu ilanlar):"); ucuz.forEach(u => satir.push(u)); { const kalan = guclu2.slice(10).filter(c => !adaylar.includes(c)); if (kalan.length) satir.push("      +" + kalan.length + " aday daha: " + kalan.map(c => aday(c) + " " + c.oy).join(", ")); } }
  }
  const isaretler = x => (x.derece === "-" ? "" : " [" + x.derece + "]") + (x.kismi ? " [kısmi cilt]" : "") + (x.ciltYazmiyor ? " [cilt yazmıyor]" : "") + (baskiBelirsizYaz(x) ? " [baskısı belirsiz]" : "") + (x.uyarlama ? (x.uyarlamaTur === "etkinlik" ? " [boyama/etkinlik kitabı]" : " [uyarlama]") : "") + (x.kisaltmaKalkti ? " [çocuk/gençlik izi kalktı: " + x.kisaltmaKalkti + "]" : "") + (x.adEksik ? " [ad eksik]" : "") + (x.tarihli ? " [tarihli]" : "") + (x.baskaDil ? " [başka dil]" : "") + (x.sesUrunu ? " [CD/ses]" : "") + (x.baskaYazar ? " [başka yazar: " + x.baskaYazar.slice(0, 30) + "]" : "") + (fiyatKontrol(x) ? " [" + fiyatKontrol(x) + "]" : "") + (x.uyelik ? " [Premium üyeye " + x.uyelik + "]" : "") + (x.parcaYil ? " [eserin bir bölümü olabilir: " + x.parcaYil + "]" : "") + (x.parcaYilNot ? " [" + parcaYilYazi(x) + "]" : "") + (x.diziNot && !x.sayfaSayisi && !x.uyarlama ? " [çocuk dizisi; kitabın uzunluğu ölçülemedi]" : "") + (x.dilNeden ? " [" + x.dilNeden + "]" : "") + (x.kartIciSuphe ? " [kart içi fiyat şüpheli: aynı kartta " + tl(x.kartIciSuphe) + " da var]" : "") + (x.kartIciSayfa ? " [ürün sayfası açıldı: " + x.kartIciSayfa + "]" : "") + (!yazar && x.yazarAday ? " [yazar: " + x.yazarAday.slice(0, 28) + "]" : "");
  // Ham fiyat tanısı: derecesi A olmayan ilanda ve "daha ucuz ama zayıf" ilanında okunan bütün fiyatlar + fiyattan önceki karakterler yazılır
  // (BKM 100,00 TL, Hepsiburada 12,90 TL, n11 Sahaflar 26,45 TL gibi açıklanmamış fiyatların nedeni raporla anlaşılsın).
  const hamFiyat = x => " · okunan fiyatlar: " + (x.tum || "-") + (x.kart ? " · kart: " + String(x.kart).slice(0, /Teslimat bilgisi/.test(String(x.kart)) ? 200 : 110) : "") + " · fiyattan önceki 60 karakter: " + String(x.ctx || "-").replace(/\s+/g, " ").slice(-110);
  { const tm = tamMetinSatiri(sonuclar); if (tm) satir.push("   " + tm); } // 23.4 (K1): tam metin takım tek ciltlerin üstünde
  const gosterilen = tum.slice(0, 5);
  gosterilen.forEach(t => {
    const x = t.x;
    let e = "   " + tl(x.fiyat) + " · " + t.site + " · \"" + kes(x.baslik, 55) + "\"" + isaretler(x) + stokYazisi(t.k, x) + (baskiDenetlenemedi(x) ? " [baskısı denetlenemedi: ürün sayfası açılamadı]" : "");
    if (x.derece !== "A") e += hamFiyat(x); // 22.11: yazar girilmediğinde ("-") de kart metni yazılır (yazar bulma için hangi sitede yazarın nasıl göründüğünü incelemek)
    if (x.supheliFiyat) e += " [FİYAT ŞÜPHELİ: öteki yeni kitap sitelerinin ortancası " + tl(x.supheliFiyat) + "; okunan fiyatlar: " + (x.tum || "-") + "; ürün sayfasında doğrulanamadı: " + dogrulanamadiNeden(x) + "]";
    if (x.dusukDogrulandi) e += " [düşük fiyat ürün sayfasında doğrulandı: öteki yeni kitap sitelerinin ortancası " + tl(x.dusukDogrulandi) + "]";
    if (x.kondisyon) e += " · " + x.kondisyon;
    if (x.sahisCilt) e += " · not: şahıs cildi"; // 22.99
    if (x.satici) e += " · " + x.satici;
    e += tamBaglanti(t.k, x); // 22.68 (motor işi 5): ilan bağlantısı (Fatih elle açıp karşılaştırabilsin)
    satir.push(e);
  });
  { const uu = uyarlamaUcuzlar(tum, tum[0], t => t.x); if (uu.length) satir.push("   " + UYARLAMA_SATIRI + ": " + uu.length + " ilan · " + uu.slice(0, 3).map(t => tl(t.x.fiyat) + " " + t.site + " \"" + kes(t.x.baslik, 60) + "\"" + (t.x.kisaltmaIz ? " (" + t.x.kisaltmaIz + ")" : t.x.uyarlamaTur === "etkinlik" ? " (boyama/etkinlik kitabı)" : "")).join(" | ")); } // 22.73 · 22.74: işaretin nedeni (iş 29, 38)
  { const ks = kisaltmaSatiri(sonuclar); if (ks) satir.push("   " + ks.replace(/\n/g, "\n   ")); const kt = kisaltmaTasiSatiri(sonuclar); if (kt) satir.push("   " + kt); const ya = yazarYazimSatiri(sonuclar); if (ya) satir.push("   " + ya); } // 22.74 (iş 29) · 22.79: «Dikkat» ikinci satırı da girintili
  { const us = stokUstSinirSatiri(sonuclar); if (us) satir.push("   " + us); } // 22.79
  { const bl = []; for (const r of sonuclar) for (const x of (r.baskaOlabilir || [])) bl.push({ site: r.k.ad, x }); // 22.74 (iş 18): liste raporunda da başka kitap olabilir ilanlar
    if (bl.length) { bl.sort((p, q) => p.x.fiyat - q.x.fiyat); satir.push("   başka kitap olabilir (en ucuz sayılmadı): " + bl.length + " ilan · en ucuz " + Math.min(5, bl.length) + ": " + bl.slice(0, 5).map(t => tl(t.x.fiyat) + " " + t.site + " \"" + kes(t.x.baslik, 45) + "\" [" + kes(t.x.baskaNeden || "", 50) + "]").join(" | ")); } }
  // 22.7: ilk 5 ilanın hiçbirinde yazar kanıtı yoksa (yazar girildiyse) uyarı: aynı adlı başka yazarın kitabı olabilir.
  if (yazar && gosterilen.length && !gosterilen.some(t => t.x.derece === "A")) satir.push("   UYARI: ilk " + gosterilen.length + " ilanın hiçbirinde yazar kanıtı yok; aynı adlı başka yazarın kitabı olabilir.");
  // Daha ucuz ama düşük puanlı (kanıtı zayıf) ilanlar: Google karşılaştırmasında görünür kalsın, ama üstte durmasın.
  if (gosterilen.length) {
    const alt = Math.min.apply(null, gosterilen.map(t => t.x.fiyat));
    const ucuzlar = tum.slice(5).filter(t => t.x.fiyat < alt && !t.x.uyarlama).sort((a, b) => a.x.fiyat - b.x.fiyat);
    if (ucuzlar.length) {
      const gorulen = new Set();
      const iyi = ucuzlar.filter(t => { if (t.x.adEksik) return false; const a = t.site + "|" + t.x.baslik + "|" + t.x.fiyat; if (gorulen.has(a)) return false; gorulen.add(a); return true; });
      const adEksikSay = ucuzlar.filter(t => t.x.adEksik).length;
      satir.push("   daha ucuz ama kanıtı zayıf: " + ucuzlar.length + " ilan" + (adEksikSay ? " (" + adEksikSay + " tanesi [ad eksik]: büyük olasılıkla başka kitap, aşağıda yok)" : "") + (iyi.length ? "; en ucuz " + Math.min(3, iyi.length) + ":" : ""));
      iyi.slice(0, 3).forEach(u => satir.push("      " + tl(u.x.fiyat) + " · " + u.site + " · \"" + kes(u.x.baslik, 40) + "\"" + isaretler(u.x) + hamFiyat(u.x) + (yeniYazi() ? tamBaglanti(u.k, u.x) : ""))); // 23.6 (H27): bağlantı
      // 22.14: gizlenen [ad eksik] ilanların başlıkları denetim için kısaca yazılır (kitap listesine girmez).
      const ae = ucuzlar.filter(t => t.x.adEksik).slice(0, 6);
      if (ae.length) satir.push("   gizli [ad eksik] ilanlar (denetim için): " + ae.map(t => tl(t.x.fiyat) + " " + t.site + " \"" + kes(t.x.baslik, 45) + "\"").join(" ; "));
    }
  }
  ciltGruplariSatir(sorgu, sonuclar, "   ").forEach(x => satir.push(x)); // 22.68
  if (takimlar.length) { const ku = takimlar[0].karisik ? [] : takimlar.filter(t => t.karisik && t.x.fiyat < takimlar[0].x.fiyat).sort((a, b) => a.x.fiyat - b.x.fiyat); // 22.73 denetçi 2
    satir.push("   takım/set: " + takimlar.length + " ilan" + (takimlar[0].karisik ? ", hepsi başka eserle karışık olabilir; en ucuz " : ", en ucuz ") + tl(takimlar[0].x.fiyat) + " (" + takimlar[0].site + ")"
      + (ku.length ? " · daha ucuz ama başka eserle karışık ya da eksik olabilir: " + ku.slice(0, 2).map(t => tl(t.x.fiyat) + " " + t.site + " \"" + kes(t.x.baslik, 50) + "\"" + (t.eksik ? " (eksik takım)" : "")).join(" | ") : "")
      + (takimStokYok || takimAdEksik ? " · sayılmayan: " + [takimStokYok ? "stokta yok " + takimStokYok : "", takimAdEksik ? "ad eksik " + takimAdEksik : ""].filter(Boolean).join(", ") : "")
      + (supheT.length ? " · fiyatı şüpheli, en ucuz sayılmadı: " + supheT.length + " (" + supheT.slice(0, 2).map(t => tl(t.x.fiyat) + " " + t.site + " \"" + kes(t.x.baslik, 40) + "\"").join(" | ") + ")" : "")); }
  else if (supheT.length) satir.push("   takım/set: yalnız fiyatı şüpheli " + supheT.length + " ilan (en ucuz sayılmadı): " + supheT.slice(0, 2).map(t => tl(t.x.fiyat) + " " + t.site + " \"" + kes(t.x.baslik, 40) + "\"").join(" | "));
  const ilgisizToplam = sonuclar.reduce((n, r) => n + (r.ilgisizSayisi || 0), 0);
  if (ilgisizToplam) {
    const say = {};
    sonuclar.forEach(r => String(r.ilgisizOzet || "").split(", ").filter(Boolean).forEach(p => { const m = p.match(/^(.*) (\d+)$/); if (m) say[m[1]] = (say[m[1]] || 0) + Number(m[2]); }));
    const ornek = [];
    sonuclar.forEach(r => (r.ilgisizOrnek || []).forEach(o => { if (ornek.length < 4) ornek.push(r.k.ad + ": " + o); }));
    satir.push("   ilgisiz kalem elenen: " + ilgisizToplam + " (" + Object.keys(say).map(n => n + " " + say[n]).join(", ") + ")");
    ornek.forEach(o => satir.push("      elenen örnek · " + o));
  }
  { const kk = kisaKapsam(sonuclar); if (kk) satir.push("   " + kk); } // 23.6 (H14)
  if (ilansiz.length) satir.push("   ilan yok: " + ilansiz.map(r => r.k.ad + " (" + ilansizAd(r) + altDurumNotu(r) + (r.aramaDenenen.indexOf("yalnız ad") > 0 ? ", yalnız ad da denendi" : "") + calismadiNeden(r) + ")").join(", "));
  // 22.22 teşhis bloğu: yalnız "yokTumMetin" sitesi (Letgo) ÇALIŞMADI ya da sayfanın devamından SONUÇ YOK olduysa.
  ilansiz.filter(r => r.k.yokTumMetin && r.ozet && r.ozet.tamMetin != null && (renk(r) === "kirmizi" || r.yokTumMetin)).forEach(r => {
    const o = r.ozet;
    satir.push("   TEŞHİS (22.22) " + r.k.ad + ": tarayıcı genişliği " + o.gen + " · " + (o.kaydirmaSonrasi ? "sona kaydırıp 3 sn sonra okundu (ilk okuma: " + r.ozetIlk.uzunluk + " harf)" : "kaydırma yapılmadı") +
      (r.ozetHata ? " · kaydırma hatası: " + r.ozetHata : "") + " · HTML " + o.htmlUzunluk + " harf · UA: " + o.ua);
    satir.push("      HTML'de 'yok' izleri: " + ((o.htmlParca || []).join(" | ") || "hiç yok"));
    satir.push("      sayfa metni (tamamı, " + o.uzunluk + " harf): " + o.tamMetin);
  });
  // 22.12: yazarsız aramada her sitenin bir örnek kartı (yazarın hangi sitede nasıl göründüğünü incelemek için)
  if (!yazar) {
    const ornek = [];
    for (const r of sonuclar) { const x = (r.ilgililer || [])[0]; if (x && x.kart) ornek.push("      " + r.k.ad + ": " + String(x.kart).slice(0, 150)); }
    if (ornek.length) { satir.push("   örnek kartlar (site başına 1):"); ornek.forEach(e => satir.push(e)); }
  }
  sapmaDenetimi(sorgu, yazar, sonuclar).forEach(x => satir.push("   " + x)); // 22.44
  { const y8 = k8Satiri(sonuclar); if (y8) satir.push("   " + y8); } // 23.4 (K8)
  return satir.join("\n");
}

// ---------------------------------------------------------------
// 22.24 · BAĞLANTI YOKLAMASI ve YAPI? İŞARETİ (yalnız rapor bilgisi; renk(), sayaç, eleme, derece, puan ve sıralama bunları KULLANMAZ)
// Amaç: internet kesikken siteler "çalışmadı" sayılmasın ("yok" ile "bilmiyoruz" karışmasın); site düzeni değişmiş olabilecek
// durum "kitap yok"tan ayrı görünsün. İlke: "internet yok" demek de kanıt ister; tek kanıt yetmez.
// Kanıt 1: tarayıcı sözleşmesindeki İSTEĞE BAĞLI T.baglanti() → Promise<{ durum: "var"|"yok"|"portal"|"bilinmiyor", ms, ayrinti }>.
//          Kabuk iki bağımsız küçük adresi dener (Google generate_204, Apple hotspot-detect). Kabukta yoksa bu kanıt atlanır.
// Kanıt 2: sayfa açılış hatasının metni. Yalnız "cihaz çevrimdışı" anlamına gelen kodlar BAĞLANTI sayılır
//          (iOS NSURLErrorDomain -1009/-1020, Android net::ERR_INTERNET_DISCONNECTED/ERR_NETWORK_CHANGED/ERR_ADDRESS_UNREACHABLE).
//          Ad çözülememe ya da bağlantı reddi gibi hatalar tek bir sitenin kendi sorunu da olabilir: yalnız yoklama "yok" derse BAĞLANTI.
// Yoklama yalnız ÇALIŞMADI ya da YAVAŞ olan sitede, site bittikten SONRA yapılır (önceki bir yoklama kesintiden önceye ait olabilir;
// yalnız son 8 sn içinde başlamış yoklama ortak kullanılır).
// ---------------------------------------------------------------
const AG_COVRIMDISI = /NSURLErrorDomain[^\d-]*-10(09|20)\b|\(-10(09|20)\)|code[ =:]*-10(09|20)\b|ERR_INTERNET_DISCONNECTED|ERR_NETWORK_CHANGED|ERR_ADDRESS_UNREACHABLE|appears to be offline|çevrimdışı/i; // 22.26: iPad Türkçe metni "İnternet bağlantısı çevrimdışı gözüküyor." (iPad 22.24 raporu, kodsuz)
const AG_HATASI = /NSURLErrorDomain|ERR_NAME_NOT_RESOLVED|ERR_NAME_RESOLUTION_FAILED|ERR_CONNECTION_(TIMED_OUT|RESET|REFUSED|CLOSED|FAILED|ABORTED)|ERR_TIMED_OUT|ERR_PROXY|server with the specified hostname could not be found|could not connect to the server|network connection was lost|request timed out/i;
let yoklamaSon = null;
function baglantiYokla() {
  if (!T || typeof T.baglanti !== "function") return Promise.resolve(null);
  const simdi = Date.now();
  if (yoklamaSon && simdi - yoklamaSon.zaman < 8000) return yoklamaSon.sonuc;
  const sonuc = Promise.race([
    Promise.resolve().then(() => T.baglanti()).then(x => x || { durum: "bilinmiyor", ayrinti: "boş yanıt" }).catch(e => ({ durum: "bilinmiyor", ayrinti: "yoklama hatası: " + String(e).slice(0, 80) })),
    bekle(15000).then(() => ({ durum: "bilinmiyor", ayrinti: "yoklama 15 sn içinde bitmedi" }))]);
  yoklamaSon = { zaman: simdi, sonuc };
  return sonuc;
}
// Site kaydına BAĞLANTI bilgisini yazar. r.baglanti: yoklama sonucu; r.baglantiSorunu: neden metni (boşsa bağlantı sorunu yok).
async function baglantiDenetle(r) {
  const rk = renk(r);
  if (rk !== "kirmizi" && rk !== "yavas") return;
  if (r.hukumDegisti && rk === "kirmizi") return; // 23.4: yalnız hükmü değişen (eskiden SONUÇ YOK yazılan) sitede ek yoklama yapılmaz
  const hata = String(r.hata || "");
  const covrimdisi = (hata.match(AG_COVRIMDISI) || [])[0] || "";
  const agHatasi = covrimdisi || (hata.match(AG_HATASI) || [])[0] || "";
  if (agHatasi) r.agHatasi = agHatasi;
  let y = null;
  try { y = await baglantiYokla(); } catch (e) { }
  if (y) r.baglanti = { durum: String(y.durum || "bilinmiyor"), ms: (typeof y.ms === "number" ? y.ms : null), ayrinti: String(y.ayrinti || "").slice(0, 160) };
  if (y && (y.durum === "yok" || y.durum === "portal")) r.baglantiSorunu = (y.durum === "yok" ? "internet yok (yoklama: iki adres de açılmadı)" : "internete çıkılamıyor (yoklama: giriş sayfası ya da beklenmeyen yanıt)") + (covrimdisi ? "; sayfa hatası da çevrimdışı diyor" : "");
  else if (covrimdisi) r.baglantiSorunu = "sayfa açılırken cihaz çevrimdışıydı (" + covrimdisi + ")" + (y && y.durum === "var" ? "; sonraki yoklamada internet geri gelmişti" : "");
  if (!r.baglantiSorunu && rk === "yavas" && r.baglanti && r.baglanti.durum === "var" && r.baglanti.ms > 4000) r.baglantiYavas = true;
}
// YAPI? : sayfa açıldı, engel ve bağlantı sorunu yok, site sonuç olduğunu söylüyor ya da sayfada fiyat var, ama motor hiç ilan ayıramadı.
// Site düzeni değişmiş olabilir (kanıt değil, işaret). Tek bir aramada görülmesi değişiklik kanıtı sayılmaz; tekrarı izlenir.
function yapiSuphesi(r) {
  if (!r || renk(r) !== "kirmizi" || r.engel || r.baglantiSorunu || r.yavas || r.urunSayisi) return "";
  if (r.sonucSayisi > 0) return "site " + r.sonucSayisi + " sonuç olduğunu yazıyor ama ilan ayrılamadı";
  if (r.fiyatSayisi > 0) return "sayfada " + r.fiyatSayisi + " fiyat var ama ilan ayrılamadı";
  return "";
}
// Arayüz ve rapor için alt durum (teknik etiketler ve renk() değişmez): "BAĞLANTI" · "ENGEL" · "YAPI?" · ""
function altDurum(r) {
  if (!r) return "";
  if (r.baglantiSorunu) return "BAĞLANTI";
  const rk = renk(r);
  if ((rk === "kirmizi" || rk === "yavas") && r.engel) return "ENGEL";
  if (yapiSuphesi(r)) return "YAPI?";
  return "";
}
function altDurumNotu(r) {
  const a = altDurum(r);
  if (a === "BAĞLANTI") return " [BAĞLANTI: " + r.baglantiSorunu + "]";
  if (a === "YAPI?") return " [YAPI?: " + yapiSuphesi(r) + "; site düzeni değişmiş olabilir]";
  if (r && r.baglantiYavas) return " [bağlantı yavaş: yoklama " + r.baglanti.ms + " ms]";
  return "";
}
// 23.3 (Ana 108; KARAR Fatih 25.12.2026) · YAVAŞ AĞ: 20 sn yükleme sınırına takılan arama sayfası açılışı (r.yukleOlc, 22.56 ölçümü; ek istek ve bekleme yok) en az 3 ise
// ve en az 2 ayrı sitedeyse uyarılır (tek ağır site internet yavaşlığı sayılmasın). Eşik [KANITLI, depodaki bütün iPad raporları; araclar/ana111-yavas-say.js, sinama-kayitlari/ana108-yavas-say.md]:
// yavaş aramalarda 5, 16, 30; öteki bütün aramalarda 0 ya da 1.
const YUKLEME_SINIRI_SN = 20, YAVAS_ACILIS_ESIK = AYAR.yavasAcilisEsik || 3;
function yavasAcilislar(sonuclar) {
  const liste = (sonuclar || []).map(r => ({ ad: r && r.k ? r.k.ad : "?", n: ((r && r.yukleOlc) || []).filter(z => z && z.toplam >= YUKLEME_SINIRI_SN).length })).filter(x => x.n);
  const n = liste.reduce((t, x) => t + x.n, 0);
  return { n, siteler: liste, uyar: n >= YAVAS_ACILIS_ESIK && liste.length >= 2 };
}
// Bir aramanın bağlantı özeti (arayüz için): { sorunlu: [site adları], yapi: [site adları], basta: arama başındaki yoklama, yavas: [yoklaması yavaş, kesilen siteler],
// yavasAcilis: {n, siteler, uyar} (23.3), yavasUyari: kullanıcıya gösterilecek tek cümle ya da "" (23.3; rapor ve sonuç sayfası aynı cümleyi buradan alır) }
function baglantiOzeti(sonuclar) {
  const s = sonuclar || [], ya = yavasAcilislar(s), yv = s.filter(r => r && r.baglantiYavas).map(r => r.k.ad);
  // "eksik okundu" yalnız en az bir site süre sınırında kesildiyse yazılır; yoksa "olabilir" (Kural 6: kanıttan fazlası söylenmez)
  const yavasUyari = ya.uyar || yv.length ? "İnternet yavaş, bazı siteler eksik " + (s.some(r => r && r.yavas) ? "okundu" : "okunmuş olabilir") + "; sonra yeniden arayın." : "";
  return { yavasAcilis: ya, yavasUyari, sorunlu: s.filter(r => r && r.baglantiSorunu).map(r => r.k.ad), yapi: s.filter(r => altDurum(r) === "YAPI?").map(r => r.k.ad),
    yavas: yv, basta: (s.baglantiBasta || null) };
}
// 22.45 (Ana 63) · OTURUM BOZULMASI TEŞHİSİ (yalnız rapor bilgisi; renk(), sayaç, eleme, derece, puan ve sıralama bunları KULLANMAZ).
// Belirti (Ana 62, iPad): Scriptable'da üst üste aramalardan sonra Letgo, Sahafta ve Dost sayfayı açıyor ama 0 ilan okunuyor ("site 51 ilan yazıyor, 0 okundu",
// "SAYFADA KAP BULUNAMADI"); Scriptable tamamen kapatılıp açılınca hepsi düzeldi. NEDEN BİLİNMİYOR [TAHMİN: oturumda birikme]. Bu bir kanıt değil, işarettir:
// aynı belirti sitenin gerçekten değişmesinden de gelebilir; bu yüzden uyarı "olabilir" der ve çözüm olarak kapat-aç + yeniden arama önerir.
function taniYazisi(r) {
  const t = r && r.tani; if (!t) return "";
  const kap = t.kap === -1 ? "kart kuralı yok" : t.kap === -2 ? "kap seçicisi hatalı" : "kap " + t.kap;
  return "okuma anı: " + kap + " · fiyat " + (r.fiyatSayisi || 0) + " · metin " + t.uz + " karakter · sayfa durumu " + (t.rs || "?") + (t.fiyatKaynagi ? " · fiyat sayfa kodundan okundu (görünen metinde kart yoktu)" : "");
}
function oturumSupheli(sonuclar) {
  return (sonuclar || []).filter(r => r && !r.engel && !r.baglantiSorunu && !r.sonucYok &&
    (yapiSuphesi(r) || (r.yokDarBilinmez && !/^(engel|hata)$/.test(r.yokDarBilinmez.tur || "")) || (r.hazirDegil && !r.urunSayisi)));
}
function baglantiSatirlari(sonuclar, girinti) {
  const o = baglantiOzeti(sonuclar), g = girinti || "", out = [];
  if (sonuclar && sonuclar.cevrimdisi) out.push(g + "ÇEVRİMDIŞI (22.25): arama başında internet yoktu; siteler açılmadı · ikinci yoklama: " + sonuclar.cevrimdisi.ikinci.durum + " · " + sonuclar.cevrimdisi.ikinci.ayrinti + " · TEŞHİS (bir site denendi): " + sonuclar.cevrimdisi.teshis);
  const b = o.basta;
  if (o.sorunlu.length) out.push(g + "BAĞLANTI SORUNU (22.24): " + o.sorunlu.length + "/" + sonuclar.length + " siteye internet sorunu yüzünden bakılamadı: " + o.sorunlu.join(", ") + (b ? " · arama başındaki yoklama: " + b.durum + (b.ms != null ? " (" + b.ms + " ms)" : "") + (b.ayrinti ? " · " + b.ayrinti : "") : " · yoklama yok (kabuk desteklemiyor)"));
  else if (b && b.durum !== "var") out.push(g + "BAĞLANTI (22.24): arama başındaki yoklama \"" + b.durum + "\" dedi" + (b.ayrinti ? " · " + b.ayrinti : "") + "; sitelerde bağlantı sorunu görülmedi");
  if (o.yavasUyari) out.push(g + "BAĞLANTI YAVAŞ (22.24): " + o.yavasUyari + " Neden: " + [
    o.yavasAcilis.uyar ? "(23.3) " + YUKLEME_SINIRI_SN + " sn yükleme sınırına takılan arama sayfası açılışı " + o.yavasAcilis.n + ", " + o.yavasAcilis.siteler.length + " sitede (eşik " + YAVAS_ACILIS_ESIK + "): " + o.yavasAcilis.siteler.map(x => x.ad + (x.n > 1 ? " " + x.n : "")).join(", ") : "",
    o.yavas.length ? "süre sınırında kesilen sitelerde yoklama 4 sn'den uzun sürdü: " + o.yavas.join(", ") : ""].filter(Boolean).join(" · "));
  if (o.yapi.length) out.push(g + "YAPI? (22.24): site düzeni değişmiş olabilir (tek arama kanıt değildir): " + sonuclar.filter(r => altDurum(r) === "YAPI?").map(r => r.k.ad + " (" + yapiSuphesi(r) + (taniYazisi(r) ? "; " + taniYazisi(r) : "") + ")").join(", "));
  const sup = oturumSupheli(sonuclar);
  if (sup.length) out.push(g + "OTURUM UYARISI (22.45): " + sup.length + " site açıldı ama okunamadı ya da yüklenmedi: " + sup.map(r => r.k.ad).join(", ") + ". Bu 'sitede ilan yok' demek DEĞİL. " + ((T && T.yazilar && T.yazilar.kapatAc) || "Scriptable'da üst üste aramalardan sonra aynı belirti görüldü (Ana 62; neden BİLİNMİYOR) ve Scriptable'ı tamamen kapatıp açınca düzeldi. → Scriptable'ı tamamen kapat (uygulama değiştiriciden yukarı kaydır), yeniden aç ve aramayı bir kez daha çalıştır.") + " Yine aynıysa site değişmiş olabilir.");
  if (sonuclar && sonuclar.sekme) out.push(g + "OTURUM: bu aramada açılan sekme " + sonuclar.sekme.bu + " · bu çalıştırmada toplam " + sonuclar.sekme.toplam);
  return out;
}

async function siteSinirli(k, sorgu, tekrar) {
  const r = yeniSonuc(k);
  if (tekrar) { r.k8Deneme = true; r.hataDenendi = r.bosDenendi = true; } // 23.4 (K8): yeniden denemenin içinde ikinci bir "hata/boş sayfa" denemesi yapılmaz (ısrar yok)
  const sinir = k.sure || SITE_SURE_SINIRI;
  const bas = Date.now();
  const is = siteyiSina(k, sorgu, r).catch(e => { r.hata = (r.hata ? r.hata + " · " : "") + String(e); });
  const kim = await Promise.race([is.then(() => "bitti"), bekle(sinir * 1000).then(() => "zaman")]);
  if (kim === "zaman") {
    r.iptal = true;
    sekmeleriKapat(r);
    const kopya = JSON.parse(JSON.stringify(r));
    kopya.yavas = true; kopya.sinir = sinir; kopya.sure = sinir;
    if (k.siralaTikla) kopya.siralaTikla = ["atlandı: site süre sınırında kesildi"];
    try { await baglantiDenetle(kopya); } catch (e) { }
    return kopya;
  }
  r.sure = Math.round((Date.now() - bas) / 1000);
  // 22.58: sonuç ve süre kesinleştikten SONRA; eşzamanlılık yuvası tutulmaz (denetçi B1), arama sayfası dışındaki sekmeler hemen kapanır (B2)
  // 22.60 (Ana 67): ucuz uç teşhisi arka işte (yuva tutmaz, site süresine sayılmaz). 22.63: Hepsiburada teşhisten çıktı (ucuzUcTeshis false), bu yol şimdilik kullanılmıyor
  if (k.ucuzUcEk && k.ucuzUcTeshis && r.adres && (r.urunSayisi || 0) > 0) ARKA_ISLER.push(ucuzUcTeshisSon(k, sorgu, r, { items: [{}], benzerSonuc: r.benzer }).catch(e => { r.ucuzUc = { sayfa: 0, neden: "hata: " + String(e).slice(0, 60), teshis: true }; }));
  const sw = k.siralaTikla ? SIRALA_SAYFA.get(r) : null;
  if (sw) {
    (acikSekmeler.get(r) || []).filter(x => x !== sw).forEach(x => { try { x.kapat(); } catch (e) { } });
    ARKA_ISLER.push(siralaTiklaSon(k, sorgu, r).catch(e => { r.siralaTikla = ["hata: " + String(e).slice(0, 80)]; }).then(() => sekmeleriKapat(r)));
  } else sekmeleriKapat(r);
  try { await baglantiDenetle(r); } catch (e) { }
  return r;
}

// yesil: en az 3 ürün ayrıldı + ikinci adım okundu · sari: kısmen (az ürün, ikinci adım okunamadı, yalnız takım, fiyatsız ama stokta, ya da sayfada okunandan çok sonuç var)
// kirmizi: okunamadı · yok: sayfa "0 sonuç" diyor · gorunmuyor: ürünler okundu, hiçbiri bu kitap değil (ya da kitap var ama stokta yok, gizlendi)
// yavas: süre sınırı doldu, o ana kadar bu kitap bulunamadı (sonuç yok DEMEK DEĞİL)
// Sürüm 21: "yesil" için gösterilen en ucuz ilanın stoğu ürün sayfasında "var" diye DOĞRULANMIŞ olmalı.
// Bu kitabın bütün ilanları stokta yoksa: takım varsa "sari", yoksa "gorunmuyor".
function renk(r) {
  if (r.ilgililer.length) {
    const g = gorunenler(r);
    if (!g.length) return r.takimlar.length ? "sari" : "gorunmuyor";
    const ikinci = r.k.detay === "akakce" ? (r.akakce && r.akakce.satir && r.akakce.satir.length && !(g[0].linksiz && g[0].stok !== "var")) : (r.takimTam || enUcuz(r)).stok === "var"; // 23.5 (K10): stoğu görülmüş takım · 23.4 (K2): gösterilen en ucuz · 22.98: en üstteki ilan bağlantısızsa stoğu doğrulanmamıştır; satıcı satırları başka ilanındır
    return (ikinci && (r.ilgililer.length >= 3 || kapsamTamMi(r))) ? "yesil" : "sari"; // 22.99: ilanlarının hepsi okunmuş (TAM) ve en ucuzunun stoğu görülmüş site, 1–2 ilanı olsa da ÇALIŞTI (iPad 22.98 Nadir «Köyün Dulları» 2/2)
  }
  if (r.takimlar.length) return "sari";
  if (r.fiyatsizVar.length) return "sari"; // ürün stokta görünüyor ama fiyat okunamadı
  if (r.suphelSayisi) return "sari"; // ürün var ama fiyatı güvenilmez
  // 22.39 (Kural 13): sayfa sitenin hata metnini yazıyorsa "sonuç yok" DEĞİL: SİTE HATA VERDİ (kitabın sitede olup olmadığı BİLİNMİYOR)
  if (r.siteHata) return "hata";
  if (r.sonucYok || r.sonucSayisi === 0) return "yok";
  if (r.yavas) return "yavas";
  if (r.fiyatsizGizlenen.length) return "gorunmuyor"; // kitap sayfası var ama stokta yok
  if (r.fiyatsizBelirsiz.length) return "sari"; // kitap sayfası var, stok belirsiz
  if (!r.urunSayisi) return "kirmizi";
  if (r.sonucSayisi > anaOkunan(r)) return "sari"; // 22.60: ucuz uç ilanları ana listenin okunanına sayılmaz
  return "gorunmuyor";
}

// 22.6: kompakt raporda "GÖRÜNMÜYOR" yerine nedeni yazılır (uzun rapor ve sayaçlar RENK_ADI ile aynı kalır).
// 22.20: ÇALIŞMADI sitelerde neden kısa yazılır (Letgo Şeyh Bedreddin'de iki raporda nedensiz ÇALIŞMADI çıktı). Yalnız rapor metni.
function tumMetinNotu(r) {
  const o = r.ozet || {};
  const yz = (o.yok || []).map(x => x.i + ". harf: \"" + String(x.s).slice(0, 90) + "\"").join(" | ");
  const ip = (o.ipucu || []).map(x => x.i + ". harf: \"" + String(x.s).slice(0, 90) + "\"").join(" | ");
  return "tüm metin " + (o.uzunluk == null ? "?" : o.uzunluk) + " harf · 'yok' yazısı: " + (yz || "yok") + (ip ? " · ipucu: " + ip : "");
}
// 22.69: numaralı aramada numarasız ad da arandıysa (kurallar.json "ciltNumarasizAra") raporda yazılır
function numarasizNotu(r) {
  const d = r && r.numarasizDenendi; if (!d) return "";
  return " · numaralı arama sonuç vermedi, numarasız da arandı («" + d.q + "»: " + d.urun + " ürün" + (d.yok ? ", sayfa 'sonuç yok' dedi" : "") + (r.aramaTuru === "numarasız ad" ? ", bu sayfa tutuldu" : "") + ")" +
    // 22.72: numarasız sayfa okunamadıysa (yanıtsız, yüklenmedi) bu sitede kitabın olup olmadığı bilinmez; satır bunu açıkça söyler
    (r.numarasizYuklenmedi && !r.yokDarBilinmez && /yanıt vermedi/.test(r.numarasizYuklenmedi.hata || "") ? " · NUMARASIZ ARAMA SAYFASI YANIT VERMEDİ (" + yanitSuresi(r.numarasizYuklenmedi.hata) + ") · bu kitabın bu sitede olup olmadığı BİLİNMİYOR" : "");
}
// 22.73 (iş 21): "sayfa betiğe yanıt vermedi (23 sn; 22.72)" → "23 sn" (satırda "YANIT VERMEDİ (sayfa betiğe yanıt vermedi …)" tekrarı olmasın)
function yanitSuresi(h) { const m = String(h || "").match(/yanıt vermedi \((\d+) sn/); return m ? m[1] + " sn beklendi" : String(h || "").slice(0, 60); }
function calismadiNeden(r) {
  if (r.yokGenisArama) return " · 'ad + yazar' sayfası ürün vermedi, 'yalnız ad' sayfası kendisi 'sonuç yok' dedi (22.23)";
  if (r.yokDarBilinmez && r.yokDarBilinmez.numarasiz) return " · numaralı arama sayfası 'sonuç yok' dedi ama numarasız arama sayfası " + (/yanıt vermedi/.test(r.yokDarBilinmez.hata || "") ? "betiğe yanıt vermedi (" + yanitSuresi(r.yokDarBilinmez.hata) + ")" : "yüklenmedi (" + r.yokDarBilinmez.hata + ")") + " · kitabın bu sitede olup olmadığı BİLİNMİYOR (22.69)";
  if (r.yokDarBilinmez) return " · 'ad + yazar' sayfası 'sonuç yok' dedi ama 'yalnız ad' sayfası " + genisSozu(r.yokDarBilinmez) + " · kitabın bu sitede olup olmadığı BİLİNMİYOR (22.44)";
  if (r.yokCeliski) return " · sayfa 'sonuç yok' yazıyor ama aynı sayfada site " + r.yokCeliski + " sonuç yazıyor, kart okunamadı · kitabın bu sitede olup olmadığı BİLİNMİYOR (23.4)";
  if (r.yokTumMetin) return " · sayfanın devamında okundu (22.21): " + tumMetinNotu(r);
  if (renk(r) === "hata") return siteHataNotu(r);
  if (renk(r) !== "kirmizi") return "";
  const p = [];
  if (r.engel) p.push("ENGEL: " + String(r.engel).replace(/\s+/g, " ").slice(0, 60));
  if (r.ozet) { const t = String(r.ozet.title || "").replace(/\s+/g, " ").slice(0, 40), m = String(r.ozet.metin || r.ozet.hata || "").replace(/\s+/g, " ").slice(0, 110); if (t || m) p.push("sayfada: \"" + t + "\" " + m); }
  if (r.hata) p.push("hata: " + String(r.hata).replace(/\s+/g, " ").slice(0, 60));
  p.push("yol: " + (r.yol || "-") + ", ürün " + (r.urunSayisi || 0) + ", sayfa sonuç sayısı " + (r.sonucSayisi == null ? "?" : r.sonucSayisi) + (r.anaYolKarar ? ", ana sayfa yolu " + r.anaYolKarar : ""));
  if (r.ozet && r.ozet.uzunluk != null) p.push(tumMetinNotu(r));
  return " · neden: " + p.join(" · ");
}
// 22.39 (Kural 13): SİTE HATA VERDİ nedeni ve yeniden denemenin sonucu (yalnız rapor metni)
function siteHataNotu(r) {
  return " · sitenin yazısı: \"" + String(r.siteHata || "").slice(0, 110) + "\"" + ((r.hataDeneme || []).length ? " · " + r.hataDeneme.join(" · ") : " · yeniden denenmedi") + " · kitabın bu sitede olup olmadığı BİLİNMİYOR";
}
// 23.3 (Ana 108, avcı bulgu 1; Kural 13, 27): 'ad + yazar' sayfası yalnız başka kitapları gösterdi, 'yalnız ad' sayfası ise yüklenmedi: kitabın bu sitede olmadığı KANITLANMADI.
// Yalnız hüküm yazısı (TAM / KİTAP YOK) değişir; ilan, sıra ve durum etiketi (renk) aynı. iPad izi: 23.2 Düğümlü Mendil, D&R «3 / 3 · TAM» (geniş sayfa inmemişti).
function genisEksik(r) { return !!(r.genisYuklenmedi && !r.genisYuklendi && !r.genisYuklenmedi.sifir && !r.genisYok && !r.yokDarBilinmez && r.aramaTuru !== "yalnız ad" && !(r.ilgililer || []).length && !(r.takimlar || []).length); }
// 23.3 (avcı bulgu 2; Kural 27): tutulan arama sayfası okunduğunda belge hâlâ "loading" idi ya da yükleme hata verdi: altta kalan ilanlar ve sayfa bağlantıları inmemiş olabilir. "interactive" sayılmaz (sayfa kodu tam inmiştir).
// Site sonuç sayısını yazıyor ve o kadar ilan okunduysa liste tamdır, bu kural uygulanmaz (kapsamSatiri). Yalnız 1. sayfaya bakılır; sonraki sayfaların okuma anı raporlarda yazmadığı için yanlış alarmı sayılamadı.
function yarimIndi(r) { return (r.urunSayisi || 0) > 0 && !!(r.yukHata || (r.tani && r.tani.rs === "loading")); }
// 23.3 (denetçi N3): yalnız cümle; hüküm iki durumda da BİLİNMİYOR
function genisEksikSozu(r) { return genisSozu(r.genisYuklenmedi); }
function genisSozu(g) { return g.fiyatsiz ? "yalnız fiyatsız " + g.fiyatsiz + " kart gösterdi" : (GENIS_SOZ[g.tur] || "yüklenmedi") + " (" + g.hata + ")"; }
const GENIS_SOZ = { engel: "engellendi", hata: "hata verdi", yarim: "yarım inmiş olabilir", celiski: "kendisiyle çelişti" };
// 23.4 (denetçi D2, E1; Kural 13, 27): 'yalnız ad' sayfası kitabın bu sitede olmadığını kanıtlıyor mu? Kanıtlıyorsa (ürünler bütünüyle okundu ya da sayfa 'sonuç yok' dedi) null.
// sifir: hazır sayfa '0 sonuç' sayısını yazıyor, yani yüklendi · fiyatsiz: yalnız cümle için
function genisDurumu(s, hata, yukHata, k) {
  s = s || {}; const n = (s.items || []).length, sy = s.sonucSayisi;
  if (n) return (yukHata || (s.tani && s.tani.rs === "loading")) && !(sy > 0 && !s.sonucEnAz && n + (k && k.kartSay ? s.fiyatsizKart || 0 : 0) >= sy) ?
    { tur: "yarim", hata: n + " ürün okundu, " + (yukHata ? "yükleme hatası: " + String(yukHata).slice(0, 50) : "yükleme sürüyordu") } : null;
  if (s.blocked) return { tur: "engel", hata: String(s.blocked).replace(/\s+/g, " ").slice(0, 80) };
  if (s.siteHata) return { tur: "hata", hata: String(s.siteHata).slice(0, 80) };
  if (s.sonucYok) return sy > 0 ? { tur: "celiski", hata: "'sonuç yok' yazıyor ama " + sy + " sonuç da yazıyor" } : null;
  return { hata: String(hata || (s.hazir === false ? "sayfa hazır olmadı" : "ürün 0, 'sonuç yok' yazısı yok")).slice(0, 80), sifir: sy === 0 && s.hazir !== false, fiyatsiz: s.fiyatsizKart || 0 };
}
// 23.4: YALNIZ ÖLÇÜM (hüküm, ilan, sıra değişmez): sonraki sayfa okunduğunda belge hâlâ "loading" miydi ya da yükleme hatası var mıydı? iPad'de yanlış alarm sayılsın diye.
function sonrakiOlc(r, no, s, yh) {
  s = s || {}; const n = (s.items || []).length, o = r.sonrakiOkuma = r.sonrakiOkuma || { n: 0, yarim: [] }; if (!n) return; o.n++;
  if (yh || (s.tani && s.tani.rs === "loading")) o.yarim.push("sayfa " + no + " (" + n + " kart, " + (yh ? "yükleme hatası" : "loading") + ")");
}
function sonrakiOlcSatir(sonuclar) {
  const l = (sonuclar || []).filter(r => r && r.sonrakiOkuma && r.sonrakiOkuma.n), y = l.filter(r => r.sonrakiOkuma.yarim.length), t = (d, f) => d.reduce((a, r) => a + f(r.sonrakiOkuma), 0);
  return l.length ? "SONRAKİ SAYFALARIN OKUMA ANI (23.4; yalnız ölçüm, hüküm değişmez): kart okunan sonraki sayfa " + t(l, o => o.n) + " (" + l.length + " sitede) · yarım inmişken okunan " + t(y, o => o.yarim.length) + (y.length ? " (" + y.length + " sitede): " + y.map(r => r.k.ad + " " + r.sonrakiOkuma.yarim.join(", ")).join(" ; ") : "") : "";
}
function ilansizAd(r) {
  const c = renk(r);
  if ((c === "gorunmuyor" || c === "yok") && !(r.fiyatsizGizlenen || []).length && genisEksik(r)) return "KİTAP GÖRÜLMEDİ: 'ad + yazar' sayfasında " + (r.urunSayisi || 0) + " ürün okundu, hiçbiri bu kitap değil; 'yalnız ad' sayfası " + genisEksikSozu(r) + " · kitabın bu sitede olup olmadığı BİLİNMİYOR";
  // 22.99: ilanı olmayan KISMEN'in nedeni (iPad 22.98 liste raporunda Hepsiburada ve Trendyol nedensiz KISMEN yazıyordu)
  if (c === "sari" && !(r.ilgililer || []).length && !(r.takimlar || []).length && !(r.fiyatsizVar || []).length && !(r.fiyatsizBelirsiz || []).length && !r.suphelSayisi && r.sonucSayisi > anaOkunan(r))
    return RENK_ADI[c] + ": site " + (r.sonucEnAz ? "en az " : "") + r.sonucSayisi + " sonuç yazıyor, " + anaOkunan(r) + " ürün okundu, okunanların hiçbiri bu kitap değil";
  if (yeniYazi() && c === "sari") { // 23.6 (H27): nedensiz KISMEN kalmasın
    const n = []; if ((r.takimlar || []).length) n.push("yalnız takım ilanı var: " + r.takimlar.length + (r.ilgililer.length ? ", tek kitap ilanlarının hepsi (" + r.ilgililer.length + ") stokta yok" : "")); if ((r.fiyatsizVar || []).length) n.push(r.fiyatsizVar.length + " kartta kitap stokta görünüyor, fiyatı okunamadı"); if (r.suphelSayisi) n.push(r.suphelSayisi + " ilanın fiyatı güvenilir okunamadı"); if ((r.fiyatsizBelirsiz || []).length) n.push(r.fiyatsizBelirsiz.length + " fiyatsız kartın stoğu belirsiz");
    return RENK_ADI[c] + (n.length ? ": " + n.join("; ") : "");
  }
  if (c !== "gorunmuyor") return RENK_ADI[c];
  if ((r.fiyatsizGizlenen || []).length || (r.ilgililer || []).length) return "kitap var ama stokta yok, gizlendi" + (yeniYazi() ? " (" + [(r.ilgililer || []).length ? r.ilgililer.length + " fiyatlı ilan: " + [...new Set(r.ilgililer.map(x => String(x.stokNeden || "neden yazılmamış").slice(0, 60)))].slice(0, 2).join(" / ") : "", (r.fiyatsizGizlenen || []).length ? r.fiyatsizGizlenen.length + " fiyatsız kart, sayfasında satışta değil" : ""].filter(Boolean).join("; ") + ")" : "");
  if (r.urunSayisi > 0) return "KİTAP YOK: sayfa açıldı, " + r.urunSayisi + " ürün okundu, hiçbiri bu kitap değil";
  return RENK_ADI[c];
}
const RENK_ADI = { yesil: "ÇALIŞTI", sari: "KISMEN", kirmizi: "ÇALIŞMADI", yok: "SONUÇ YOK", gorunmuyor: "GÖRÜNMÜYOR", yavas: "YAVAŞ", hata: "SİTE HATA VERDİ" };
const DURUM_ADI = { calisan: "çalışan", duzeltiliyor: "düzeltiliyor", aday: "aday" };
function etiket(k) { return DURUM_ADI[k.durum] + (k.acik ? "" : " · KAPALI"); }

function sayacYap(sonuclar) {
  const sayac = { yesil: 0, sari: 0, kirmizi: 0, yok: 0, gorunmuyor: 0, yavas: 0, hata: 0 };
  sonuclar.forEach(r => sayac[renk(r)]++);
  return sayac;
}

// 22.59 (Ana 66) · YALNIZ RAPOR. Sıralı sayfanın ilk 12 kartı: kısa ad, kartın fiyatları, bağlantı yolu ve ana listeyle ilişkisi.
// Soru: Trendyol'da sıralı sayfadaki 52,40/55,85/63,60 TL kartlar motorun en ucuz 5'inde yoktu; bunlar bizim kitap mı, motor mu kaçırıyor?
// Ana liste (ana = sitenin gerçek sonucu) YALNIZ OKUNUR; bu işlev hiçbir şeyi değiştirmez.
// 2. denetim (Ana 66): motorun kullandığı fiyat kuralı (alt eşik 5 TL, sahafta 0,5 TL; kartın en küçüğü); "4) sonuç" ve "5)" satırları aynı fiyatla karar verir
function kartMinFiyat(u, k) {
  const alt = k && k.tur === "sahaf" ? 0.5 : 5;
  const a = (Array.isArray(u && u.prices) ? u.prices : []).map(p => sayi(String(p))).filter(x => x >= alt);
  return a.length ? Math.min(...a) : 0;
}
function yolOz(h) { return String(h || "").replace(/^https?:\/\/[^\/]+/, "").split(/[?#]/)[0]; }
function sayfaKartSatirlari(it, ana, k, sorgu) {
  const l = (it || []).slice(0, 12);
  if (!l.length) return ["   5) sıralı sayfada okunan kart yok"];
  const hepsi = [];
  if (ana) {
    // K1: bağlantısız ana ilanın adresi aramanın kendi adresidir; eşleştirmeye alınmaz
    (ana.ilgililer || []).filter(x => x && !x.linksiz).forEach(x => hepsi.push({ x, t: "ana listede" + (x.derece && x.derece !== "-" ? " [" + x.derece + "]" : "") + (x.stokYok ? " (stokta yok, gizli)" : "") }));
    (ana.takimlar || []).filter(x => x && !x.linksiz).forEach(x => hepsi.push({ x, t: "ana listede, takım ilanı" }));
    (ana.baskaOlabilir || []).filter(x => x && !x.linksiz).forEach(x => hepsi.push({ x, t: "ana listede 'başka kitap olabilir': " + String(x.baskaNeden || "").slice(0, 60) }));
  }
  const anaVar = !!ana;
  let yok = 0, takimYok = 0, farkli = 0;
  const kartFiyat = u => kartMinFiyat(u, k);
  const satir = l.map((u, i) => { try {
    u = u || {};
    const yol = yolOz(u.href), fiy = (Array.isArray(u.prices) ? u.prices : []).slice(0, 3).join(" / ") || "fiyat yok";
    let d = "";
    const adayl = yol && !u.linksiz ? hepsi.filter(z => yolOz(z.x.href) === yol) : [];
    const kf = kartFiyat(u);
    // aynı adreste birden çok ana ilan olabilir (satıcı teklifleri): önce yol VE fiyat tutan, yoksa yalnız yol tutan
    const bul = adayl.find(z => kf > 0 && Math.abs(kf - (Number(z.x.fiyat) || 0)) <= 0.005) || adayl[0] || null;
    if (bul) {
      d = bul.t;
      // Denetçi O4: aynı yol ama fiyat farklıysa (aynı ürünün başka satıcı teklifi olabilir) "ana listede" denmez
      const af = Number(bul.x.fiyat) || 0;
      if (kf > 0 && af > 0 && Math.abs(kf - af) > 0.005) { d = "AYNI ADRES, FARKLI FİYAT (sayfa " + kf + ", ana liste " + af + "; satıcı teklifi olabilir) · " + bul.t; farkli++; }
    }
    else if (!anaVar) d = "ana liste bilinmiyor";
    else {
      let n = null;
      try { n = sonucuIsle({ items: [u] }, k, sorgu); } catch (e) { n = null; }
      if (!n) d = "sınıflanamadı";
      else if (n.ilgililer.length) { d = "ANA LİSTEDE YOK ama ilgili sayılıyor [" + (n.ilgililer[0].derece || "?") + "] (tek kartla sınıflandı)"; yok++; }
      else if (n.takimlar.length) { d = "ANA LİSTEDE YOK (takım ilanı; tek kartla sınıflandı)"; takimYok++; }
      else if (n.baskaOlabilir.length) d = "başka kitap olabilir: " + String(n.baskaOlabilir[0].baskaNeden || "").slice(0, 60);
      else if (n.elenenBaska.length) d = "elendi: " + String(n.elenenBaska[0].neden || "").slice(0, 60);
      else if (n.ilgisizListe.length) d = "elendi: " + n.ilgisizListe[0].neden + (n.ilgisizListe[0].eslesen ? " ('" + String(n.ilgisizListe[0].eslesen).slice(0, 30) + "')" : "");
      else if (n.suphelSayisi) d = "fiyatı şüpheli (ilgiliye katılmadı)";
      else if (n.kitapDisiSayisi || n.ekitapElenen) d = "kitap dışı / e-kitap";
      else if (n.kanitsizSayisi) d = "kanıtsız kart (ilgiliye katılmadı)";
      else if (n.benzerElenen) d = "site 'benzer arama' gösteriyor";
      else d = "aranan adla eşleşmedi";
    }
    return "      " + (i + 1) + ". " + fiy + " · " + duzelt(String(u.title || "")).slice(0, 44) + " · " + (u.linksiz ? "bağlantı yok" : (yol || "bağlantı okunamadı").slice(0, 70)) + " → " + d;
  } catch (e) { return "      " + (i + 1) + ". (kart özeti okunamadı: " + String(e).slice(0, 60) + ")"; } });
  const fp = l.map(u => kartFiyat(u)).filter(x => x > 0);
  let ters = 0; for (let i = 1; i < fp.length; i++) if (fp[i] < fp[i - 1]) ters++;
  return ["   5) sıralı sayfanın ilk " + l.length + " kartı (22.59; yalnız teşhis): " + (anaVar ? "ana listede OLMAYAN ilgili kart " + yok + " · takım ilanı " + takimYok + " · aynı adres farklı fiyat " + farkli : "ana liste verilmedi") + " · sıra bozulan komşu çift " + ters + " (kartın en küçük fiyatı)"].concat(satir);
}
async function siralamaTiklaDene(wv, k, sorgu, r, out) {
  out = out || [];
  try {
    // 22.59: basmadan önceki görünür metinler AYNI sayfa çağrısında alınır (yalnız teşhis; sayfayı değiştirmez; çağrı sırası 22.58 ile aynı kalır: sirala-sec sınaması)
    const ac = String(await wv.calistir("(function(){ try { (" + siralamaMetinleri.toString() + ")(); } catch (e) { } return (" + siralamaAc.toString() + ")(); })()"));
    out.push("1) basma: " + ac);
    if (r && r.iptal) return out;
    // 22.58 (Ana 65): Sırala düğmesine basılamadıysa seçeneklere geçilmez (sayfada başka yerde "en düşük fiyat" yazan bir rozete yanlışlıkla basılmasın)
    if (!/^tıklandı/.test(ac)) { out.push("durduruldu: Sırala düğmesi bulunamadı, seçeneklere geçilmedi"); return out; }
    await bekle(1500);
    if (r && r.iptal) return out;
    out.push("2) açılan seçenekler: " + String(await wv.calistir("(" + siralamaGorunen.toString() + ")()")));
    if (r && r.iptal) return out;
    try { out.push("2b) basmadan sonra YENİ görünen öğeler (22.59): " + String(await wv.calistir("(" + siralamaFark.toString() + ")()")).slice(0, 900)); } catch (e) { out.push("2b) hata: " + e); }
    if (r && r.iptal) return out;
    const sec = String(await wv.calistir("(" + siralamaSec.toString() + ")()"));
    out.push("3) seçim: " + sec);
    if (/^tıklandı/.test(sec)) {
      await bekle(3000);
      const b = await sonucBekle(wv, sorgu, 10000, k.tur, r, k.kart);
      const it = (b.son && b.son.items) || [];
      const fiy = it.map(u => kartMinFiyat(u, k)).filter(x => x > 0);
      const artan = fiy.length > 1 && fiy.every((x, i) => i === 0 || x >= fiy[i - 1]);
      out.push("4) sonuç: " + it.length + " ürün · ilk fiyatlar " + fiy.slice(0, 8).join(" ") + " · artan sıralı: " + (artan ? "EVET" : "hayır") +
        " · yeni adres: " + String((b.son && b.son.url) || "").slice(0, 160) + (b.hata ? " · hata: " + String(b.hata).slice(0, 60) : ""));
      try { sayfaKartSatirlari(it, r && r.ana, k, sorgu).forEach(x => out.push(x)); } catch (e) { out.push("5) kart özeti hata: " + String(e).slice(0, 80)); }
    }
  } catch (e) { out.push("hata: " + e); }
  return out;
}

async function sirayla(isler, esZaman, fn) {
  const sonuc = new Array(isler.length);
  let sira = 0;
  async function isci() {
    while (sira < isler.length) { const k = sira++; sonuc[k] = await fn(isler[k]); }
  }
  const iscilier = [];
  for (let n = 0; n < Math.min(esZaman, isler.length); n++) iscilier.push(isci());
  await Promise.all(iscilier);
  return sonuc;
}

// Sürüm 21: ilanın kondisyon/satıcı bilgisi (okunduysa)
// 22.35 (YÖN 2): "Başka kitap olabilir" bölümü (en ucuz sayılmaz) ve güçlü kanıtla elenen ilanlar; rapor satırına eklenir.
function baskaOlabilirNotu(r) {
  let s = "";
  const b = r.baskaOlabilir || [];
  // 22.74 (Ana 84, iş 18): yalnız ilk 4 yazılıyordu; artık ucuzdan 6 ilan + kalanların sayısı ve fiyat aralığı (Ana 80: Akakçe 450 TL "8 kitap" listede mi BİLİNMİYORDU)
  if (b.length) { const bs = b.slice().sort((p, q) => p.fiyat - q.fiyat), kal = bs.slice(6);
    s += " · BAŞKA KİTAP OLABİLİR " + b.length + " (en ucuz sayılmadı): " + bs.slice(0, 6).map(x => tl(x.fiyat) + " \"" + kes(x.baslik, 40) + "\" [" + x.baskaNeden + "]").join(" | ") + (kal.length ? " | +" + kal.length + " ilan daha (" + tl(kal[0].fiyat) + "–" + tl(kal[kal.length - 1].fiyat) + ")" : ""); }
  // 22.36 (Ana 47, Kural 11): yayınevi/marka sayılan önekler sayılır (kayıtlı sayfası olmayan sitelerde iPad turundan sonra ilk denetlenecek sayı)
  const tumIl = (r.ilgililer || []).concat(r.takimlar || [], b);
  const og = tumIl.filter(x => x.onek && x.onek.tur === "guclu"), oz = tumIl.filter(x => x.onek && x.onek.tur === "zayif");
  const ornek = l => [...new Set(l.map(x => x.onek.onek))].slice(0, 3).map(o => "\"" + o + "\"").join(", ");
  if (og.length || oz.length) s += " · ÖNEK yayınevi/marka sayıldı " + og.length + (og.length ? " (" + ornek(og) + ")" : "") + (oz.length ? ", zayıf " + oz.length + " (" + ornek(oz) + "; başlık farkı sayılmadı, " + (dd => dd ? "derece: " + dd : "derece verilmedi (yazar girilmedi)")(["A", "B", "C"].map(d => [d, oz.filter(x => x.derece === d).length]).filter(a => a[1]).map(a => a[1] + " [" + a[0] + "]").join(", ")) + ")" : "");
  // 22.40 (Ana 51): eskiden burada sabit "[C] kalır" yazıyordu; zayıf önekli ilan yazar kanıtıyla [A] olabildiği için rapor kendisiyle çelişiyordu (iPad 22.38 n11) [KANITLI kod]
  const e = r.elenenBaska || [];
  if (e.length) s += " · BAŞKA KİTAP DİYE ELENEN " + e.length + ": " + e.slice(0, 3).map(x => tl(x.fiyat) + " \"" + kes(x.baslik, 40) + "\" [" + x.neden + "]").join(" | ");
  return s;
}
// 22.36 (Ana 47): doğruluk kutusu için site başına fiyata göre en ucuz 5 ilgili ilan (stokta yok diye gizlenenler hariç; derece parantezde)
// 22.40 (Ana 51): ilanın derecesinin ([B]/[C]) nedeni — iPad 22.38 Hepsiburada 308,55 TL [C] ilanının nedeni raporda görünmüyordu (Fatih: tam başlık ve derece nedeni yazılsın)
function dereceNedeni(x) {
  if (!x || !x.derece || x.derece === "A" || x.derece === "-") return "";
  const n = [];
  if (x.derece === "B") n.push("başlık tam uyuyor ama yazar kanıtı yok (kartta, adreste ya da ISBN'de)");
  if (x.derece === "C") {
    if (x.yazarsizC) n.push("yazar girilmedi; başlıktaki sözcüğü ya da kart yazarını hiçbir yazar adayı açıklamıyor");
    if (x.adEksik) n.push("aranan adın bir sözcüğü başlıkta yok");
    if (x.ekKitap) n.push("ek başlıktaki ad ayrı bir kitap: «" + kes(x.ekKitap, 50) + "»"); // 23.6 2. tur
    if (x.adKitabi) n.push("adın sonundaki «Kitabı» başka bir kitap olabilir (" + x.adKitabi + ")"); // 23.6 (H29)
    if (x.fazlaSoz && x.fazlaSoz.length) n.push("başlıkta aranan addan ve yazardan fazla söz: «" + x.fazlaSoz.join(" ") + "»" + (x.yazarKartta ? " (yazar kanıtı var)" : " (yazar kanıtı yok)"));
    if (!n.length) n.push("başlık aranan adla tam uyuşmuyor");
  }
  if (x.onek && x.onek.tur === "zayif") n.push("öndeki «" + x.onek.onek + "» zayıf önek sayıldı (pazar yerinde marka yeri; başka başlık kanıtı sayılmadı)");
  if (x.kismi) n.push("kısmi cilt işareti");
  if (x.sesUrunu) n.push("ses/görüntü ürünü (CD, plak …)"); // 23.6 (H35)
  if (x.dilNeden) n.push("başka dil: " + x.dilNeden); // 23.6 (H30)
  if (x.kartIciSuphe) n.push("kartta en büyüğü " + tl(x.kartIciSuphe) + " olan çok farklı fiyatlar var");
  return n.join("; ");
}
// 22.40 (Ana 51): sitenin gösterilen en ucuzundan DAHA UCUZ ama derecesi düşük ilanlar: tam başlık + derece + neden (en çok 3)
// 22.69 (Ana 80): "ek ceza puanı N" yerine puanın parçaları yazılır (derece "-" iken dereceNedeni boş döner; iPad 22.68'de neden hiç görünmüyordu).
function cezaNedeni(x) {
  const n = [];
  if (x.derece === "B") n.push("yazar kanıtı yok +1"); else if (x.derece === "C") n.push("[C] +2");
  if (x.kismi) n.push("kısmi cilt işareti +1");
  if (x.parcaPuan) n.push("eserin bir bölümü (" + x.parcaYil + ") +1"); // 23.6 3. tur
  if (x.uyarlama) n.push(x.uyarlamaTur === "etkinlik" ? "boyama/etkinlik kitabı olabilir (en ucuz sayılmaz)" : "kısaltılmış ya da çocuk/gençlik baskısı olabilir (en ucuz sayılmaz)" + (x.kisaltmaIz ? ": " + x.kisaltmaIz : ""));
  if (x.adEksik) n.push("aranan adın bir sözcüğü yok +1");
  if (x.tarihli) n.push("tarihli +1");
  if (x.baskaDil) n.push("başka dil +2" + (x.dilNeden ? ": " + x.dilNeden : ""));
  if (x.sesUrunu) n.push("ses ürünü +2");
  if (x.ciltYazmiyor) n.push("cilt yazmıyor +2");
  if (x.baskaYazar) n.push("başka yazar +3");
  if (x.kartIciSuphe) n.push("kart içi fiyat şüphesi +5");
  if (x.supheliFiyat) n.push("fiyat şüpheli +5");
  return (n.length ? n.join(", ") : "neden bulunamadı") + " (ek ceza puanı " + x.puan + ")";
}
function zayifUcuzSatir(r) {
  const g = gorunenler(r); if (!g.length) return "";
  const en = enUcuz(r); // 23.4 (K2): açılamayanlar k2Notu satırında
  const l = g.filter(x => x !== en && x.fiyat < en.fiyat && !baskiDenetlenemedi(x)).sort((a, b) => a.fiyat - b.fiyat).slice(0, 3);
  return l.length ? "   en ucuzdan daha ucuz ama sıralamada aşağıda: " + l.map(x => tl(x.fiyat) + " \"" + x.baslik + "\"" + (x.derece && x.derece !== "-" ? " [" + x.derece + "]" : "") + " · neden: " + (dereceNedeni(x) || cezaNedeni(x))).join(" | ") : "";
}
// 22.53: ürün sayfasından yazar özeti tek yerde (sorunlu/KISMEN satırında da yazılsın; 22.50–22.52 yalnız ÇALIŞTI satırında yazıyordu)
function urunYazarOzet(r) { return r.urunYazarKayit && r.urunYazarKayit.length ? " · ürün sayfasından yazar: " + r.urunYazarKayit.length + " ilana bakıldı, " + r.urunYazarKayit.filter(z => z.karar === "A").length + " yazar kanıtlandı" + (r.urunYazarKayit.some(z => z.karar === "baska") ? ", " + r.urunYazarKayit.filter(z => z.karar === "baska").length + " başka yazar" : "") + " (" + r.urunYazarKayit.map(z => tl(z.fiyat) + " " + z.sonuc).join(" | ") + ")" : ""; }
// 22.64 (Ana 71, B1): aynı ilanın tekrarı (bağlantı + fiyat aynı) ayıklandıysa sayısı ve örneği; aynı bağlantı farklı fiyatla geçiyorsa yalnız sayısı
function tekrarNotu(r) {
  return (r.tekrarSayisi ? " · aynı ilanın tekrarı ayıklandı " + r.tekrarSayisi + " (" + (r.reklamKopyasi ? r.reklamKopyasi + " tanesi reklam kopyası (adres reklam yönlendirmesi; başlık ve fiyat aynı)" + (r.tekrarSayisi > r.reklamKopyasi ? "; öteki " + (r.tekrarSayisi - r.reklamKopyasi) + " tanesinde bağlantı ve fiyat aynı" : "") : "bağlantı ve fiyat aynı") + ": " + (r.tekrarOrnek || []).slice(0, 2).join(" | ") + ")" : "") +
    (r.ayniBagFarkliFiyat ? " · aynı bağlantı farklı fiyatla " + r.ayniBagFarkliFiyat + " ilanda (birleştirilmedi)" : "");
}
function ucuz5Satir(r) {
  const l = gorunenler(r).slice().sort((a, b) => a.fiyat - b.fiyat).slice(0, 5);
  return l.length ? "   en ucuz 5: " + l.map(x => tl(x.fiyat) + " " + kes(x.baslik, 28) + (x.derece && x.derece !== "-" ? " [" + x.derece + "]" : "") + (x.derece === "C" && dereceNedeni(x) ? " [C nedeni: " + dereceNedeni(x).slice(0, 80) + "]" : "") + (x.supheliFiyat ? " [FİYAT ŞÜPHELİ]" : "") + (x.dusukDogrulandi ? " [düşük, sayfada doğrulandı]" : "") + (x.kartIciSuphe ? " [kart içi şüphe]" : "") + (x.stok === "yok" ? " [stok yok]" : "") + (baskiDenetlenemedi(x) ? " [baskısı denetlenemedi]" : "") + (x.sayfaBilinmiyor ? " [sayfa sayısı bilinmiyor]" : "") +
    // 22.53: başka yazar işareti (iPad 22.52: Trendyol Akçağ 57,53 TL "başka yazar" kararı aldığı hâlde bu satırda yalnız [B] görünüyordu; bu liste fiyata göre dizilir, uygulamadaki sırası puana göredir)
    (x.baskaYazar ? " [başka yazar: " + x.baskaYazar.slice(0, 24) + (x.baskaYazarKaynak === "ürün sayfası" ? ", ürün sayfası; sıralamada 3 puan aşağı" : "") + "]" : "")).join(" | ") : "";
}
// 22.68 (Ana 79, motor işi 5): liste raporunda ilan bağlantısı TAM adresle (göreli yol sitenin ana adresine eklenir; # sonrası atılır; en çok 160 harf).
function tamBaglanti(k, x) {
  if (!x || x.linksiz || !x.href) return " · bağlantı: " + (x && x.linksiz ? "kartta bağlantı yok" : "okunamadı");
  let h = String(x.href).split("#")[0];
  if (/^\/\//.test(h)) h = "https:" + h;
  if (!/^https?:\/\//.test(h)) { const kok = String((k && (k.ana || (k.url || [])[0])) || "").match(/^https?:\/\/[^\/]+/); if (kok) h = kok[0] + (h.charAt(0) === "/" ? "" : "/") + h; }
  return " · bağlantı: " + h.slice(0, 160) + (aramaSayfasiMi(x.href) ? " (ARAMA SAYFASI GİBİ)" : "");
}
// 22.54 (Ana 64): en ucuz ilanın bağlantı yolu (alan adı yok, ≤60 harf); bağlantısız kart yazılır. Amaç: kartın ürün sayfasına mı arama sayfasına mı gittiği raporda görünsün (n11 87,27 TL).
function yolEk(x) {
  if (!x) return "";
  if (x.linksiz) return " · bağlantı: kartta bağlantı yok";
  const y = String(x.href || "").replace(/^https?:\/\/[^\/]+/, "").split("#")[0];
  return " · bağlantı: " + (y ? y.slice(0, 60) : "okunamadı") + (aramaSayfasiMi(x.href) ? " (ARAMA SAYFASI GİBİ)" : "");
}
// 22.57 (Ana 64): yalnız rapor. Sıralama teşhisi satırı (siralamaTesh: true olan siteler).
// 22.58 (Ana 65): yalnız rapor. "SIRALA TIKLA" satırları ÇALIŞANLAR bölümünde de yazılır (eskiden yalnız SORUNLU bölümünde yazılıyordu).
function siralaTiklaSatirlari(r) {
  if (!r || !r.k || !r.k.siralaTikla) return [];
  const l = r.siralaTikla || [];
  return l.length ? l.map(x => "   SIRALA TIKLA (22.59; yalnız teşhis, ilan listesi değişmez) " + x) : ["   SIRALA TIKLA (22.59): çalışmadı (kayıt yok)"];
}
function siralamaTeshSatir(r) {
  if (!r || !r.k || !r.k.siralamaTesh) return "";
  const a = String(r.siralamaTesh || "").trim(), m = String(r.siralamaTeshMenu || "").trim();
  return "   sıralama teşhisi (22.57; davranış değişmedi): seçenekler: " + (a ? a.slice(0, 700) : "sayfada sıralama bağlantısı/listesi bulunamadı") + " · menü: " + (m ? m.slice(0, 500) : "bulunamadı");
}
// 22.57 (Ana 64): yalnız rapor. En ucuz 5 ilanda aynı fiyat 2+ kez geçiyorsa her birinin bağlantı yolu yazılır (tekrar mı, ayrı ilan mı: Amazon 52,00 TL ×3, n11 Sahaflar 960,30 TL ×3).
function ayniFiyatYolSatir(r) {
  const l = gorunenler(r).slice().sort((a, b) => a.fiyat - b.fiyat).slice(0, 5);
  const say = {}; l.forEach(x => { say[x.fiyat] = (say[x.fiyat] || 0) + 1; });
  const t = l.filter(x => say[x.fiyat] > 1);
  if (!t.length) return "";
  // yol 120 harfe kadar (yolEk 60'ta keser; uzun yollar sonda ayrışır: Dr "…/dunya-ro" ×2 ayırt edilemiyordu)
  const yol = x => x.linksiz ? "kartta bağlantı yok" : (String(x.href || "").replace(/^https?:\/\/[^\/]+/, "").split("#")[0].slice(0, 120) || "okunamadı") + (aramaSayfasiMi(x.href) ? " (ARAMA SAYFASI GİBİ)" : "");
  return "   aynı fiyatlı ilanların bağlantı yolları (22.57; yalnız bilgi): " + t.map(x => tl(x.fiyat) + " → " + yol(x)).join(" | ");
}
// 23.4 (Ana 110) · K7 · BASKISI BELİRSİZ İKİNCİ EL İLAN. Yalnız yazı: derece, puan, sıra, "en ucuz" ve kısaltma işareti bunu KULLANMAZ. Neden: Letgo 20,00 TL ilanı Nutuk ve
// Sefiller'de genel en ucuz; hangi yayınevinin, kaç sayfalık baskısı olduğu hiçbir yerde yazmıyor. Yalnız "tur": "ikinciel" site (bugün Letgo). Sahaf dışarıda: sahaf kartında ya da sayfasında
// yayınevi yazabiliyor ama motor onu okumuyor; "yazmıyor" demek kanıttan fazlası olurdu. İzin verilen kalıp (Kural 41): başlıkta aranan ad, yazar ve aşağıdaki genel/baskı/satış sözlerinden
// BAŞKA söz varsa (yayınevi adı olabilir: "İthaki Nutuk") işaret konmaz. baskiImzasi'ndeki "adli" tek başına yetmez: "Yayınları" eki olmayan yayınevi adını görmez.
const K7_SOZ = new Set(["romani", "ikinci", "el", "2el", "temiz", "tertemiz", "satilik", "az", "kullanilmis", "kullanilmamis", "okunmus", "okunmamis", "hatasiz", "gibi", "durumda", "adet"]);
function baskiBelirsizMi(x, k, aranan) {
  if (!x || !k || k.tur !== "ikinciel" || x.uyarlama || x.sayfaSayisi || x.sayfaAralik || x.isbnSayfa || x.marka) return false;
  if (isbnler({ href: x.href, kart: String(x.kart || "") + " " + String(x.baslik || "") }).length) return false;
  if (/[0-9]{2,4}[ -]*(sayfa|syf)/i.test(String(x.baslik || "") + " " + String(x.href || "") + " " + String(x.kart || ""))) return false;
  if (/yay[ıiİI]n|ne[sşŞ]riyat|bas[ıiİI]mevi|kitabevi/i.test(String(x.kart || ""))) return false; // kartta yayınevi yazıyor olabilir: kuşkuda işaret yok
  return baskiImzasi(x.baslik, aranan).cekirdek.every(w => K7_SOZ.has(w));
}
function baskiBelirsizIsaretle(sonuclar) {
  if (!KARAR.K7) return;
  // yazarsız aramada yazar adı yayınevi sanılmasın: en az 2 ilanın gösterdiği ilk yazar adayının sözleri de aranan sayılır
  const ya = !AKTIF_YAZAR && sonuclar.yazarOyu && sonuclar.yazarOyu[0], aranan = (sonuclar.sorgu || EK_SORGU || "") + (ya && ya.oy >= 2 && !ADAY_SERI.has(sade(ya.ad).trim()) ? " " + ya.ad : "");
  (sonuclar || []).forEach(r => { if (r && r.k) [].concat(r.ilgililer || [], r.takimlar || []).forEach(x => { x.baskiBelirsiz = baskiBelirsizMi(x, r.k, aranan); }); });
}
function baskiBelirsizYaz(x) { return !!(KARAR.K7 && x && x.baskiBelirsiz && !x.uyarlama); }
// 23.6 (H42): ürün sayfası açıldığı hâlde kart fiyatı orada doğrulanmadıysa ilan uyarı taşır (yalnız yazı; sıra değişmez). Gerçek: Tutunamayanlar Amazon 612,99 (sayfada stok yanında 670,77), Ankara n11 366,56 (sayfada bu fiyat yok) [KANITLI iPad 26.12.2026]
function fiyatKontrol(x) { return yeniYazi() && x && x.stok === "var" && x.sayfaFiyat && !/^aynı/.test(x.sayfaFiyat) && x.fiyat > 0 ? "fiyatı sitede kontrol edin: ürün sayfasında bu fiyat " + (x.sayfaFiyat === "görülmedi" ? "görülmedi" : "doğrulanmadı (" + x.sayfaFiyat + ")") + (x.sayfaFiyatlari ? ", görülen " + String(x.sayfaFiyatlari).slice(0, 60) : "") : ""; }
function ilanEk(x) {
  const p = [];
  if (fiyatKontrol(x)) p.push(fiyatKontrol(x));
  if (x.teklif) p.push("öne çıkan teklif yok: öteki satıcıların en düşük teklifi" + (x.teklif !== "?" ? ", " + x.teklif + " yeni ürün" : ""));
  if (x.parcaYil) p.push("eserin bir bölümü olabilir: " + x.parcaYil); // 23.6 (H39)
  if (x.parcaYilNot) p.push(parcaYilYazi(x));
  if (x.diziNot && !x.sayfaSayisi && !x.uyarlama) p.push("çocuk dizisi; kitabın uzunluğu ölçülemedi");
  if (x.uyelik) p.push("Premium üyeye " + x.uyelik); // 23.6 (H28)
  if (x.yazarKanit) p.push("yazar kanıtı: " + x.yazarKanit);
  if (x.kondisyon) p.push("kondisyon: " + x.kondisyon);
  if (x.sahisCilt) p.push("not: şahıs cildi"); // 22.99
  if (x.dilNeden) p.push("başka dil: " + x.dilNeden); // 23.6 (H30)
  if (x.tamAd) p.push("kitabın tam adı sayıldı: «" + x.tamAd + " …»"); // 23.6 (H35)
  if (x.satici) p.push("satıcı: " + x.satici);
  if (baskiDenetlenemedi(x)) p.push("baskısı denetlenemedi: ürün sayfası açılamadı"); // 23.4 (K2)
  if (x.sehir) p.push("şehir: " + x.sehir);
  if (baskiBelirsizYaz(x)) p.push("baskısı belirsiz"); // 23.4 K7
  return p.length ? " (" + p.join(", ") + ")" : "";
}
// 22.49 (Ana 63): kart kuralı var ama yazar alanı hiçbir kartta dolu değil → ilk kartın iskeleti (class adlarıyla) rapora yazılır
function kartOrnekSatir(r) {
  const o = r && r.kartOrnek; if (!o) return "";
  if (o.hata) return "   kart örneği: alınamadı (" + o.hata + ")";
  return "   kart örneği (yazar alanı BOŞ) · metin uzunluğu " + o.uzunluk + " · yazar/yayınevi benzeri sınıflar: " + ((o.yazarAdayi || []).join(" ; ") || "YOK") + " · yazı: " + (o.metin || "") + " · iskelet: " + (o.iskelet || "");
}
// Sürüm 21 · kısa rapor: çalışan site tek satır; "çalıştı" kararının kanıtı (ilan sayısı, en ucuz stoklu ilan, stok sırası) bu satırda.
// 22.42 (Ana 54) · SATIŞ DIŞI / FİYATSIZ SAYIMI — yalnız sayı (göster/gizle kararı arayüz aşamasında; Fatih 22.11 14:24).
// Sayfalar arasında aynı ürün bir kez sayılır; herhangi bir sayfada fiyatlı ilan olarak okunan ürün fiyatsız sayılmaz
// (Kitapyurdu: sayfa başındaki "referans" şeridi her sayfada aynı ürünleri gösteriyor; kayıtlı gerçek sayfa ky-s2).
function fzIlgiliEkle(r, sS) {
  const f = sS && sS.fiyatsizIlgili; if (!f) return;
  r.fzListe = (r.fzListe || []).concat(f.liste || []);
}
function satisDisi(r) {
  const ilk = r.fiyatsizIlgili1, liste = ((ilk && ilk.liste) || []).concat(r.fzListe || []);
  const yalin = h => String(h || "").split("#")[0].split("?")[0];
  const fiyatli = new Set([].concat(r.ilgililer || [], r.takimlar || [], r.baskaOlabilir || []).map(x => yalin(x.href)));
  const gor = new Set(), say = [];
  for (const o of liste) { if (gor.has(o.h) || fiyatli.has(o.h)) continue; gor.add(o.h); say.push(o); }
  return { stoktaYokFiyatli: (r.ilgililer || []).filter(x => x.stokYok).length, fiyatsiz: say.length, fiyatsizStokSozu: say.filter(o => o.yok).length,
    ornek: say.slice(0, 2).map(o => o.ad + (o.yok ? " [stok/satış dışı sözü]" : "")), olculdu: !!(ilk || r.fzListe) };
}
function satisDisiNotu(r) {
  const d = satisDisi(r);
  if (!d.olculdu) return " · satış dışı sayımı: ÖLÇÜLMEDİ";
  return " · satış dışı sayımı: fiyatlı ama kartta stokta yok " + d.stoktaYokFiyatli + " · fiyatsız kart " + d.fiyatsiz + (d.fiyatsizStokSozu ? " (stok/satış dışı sözü olan " + d.fiyatsizStokSozu + ")" : "") + (d.ornek.length ? " (örnek: " + d.ornek.join(" | ") + ")" : "");
}
function kisaSatir(r) {
  const ilk = enUcuz(r);
  let s = "[ÇALIŞTI] " + r.k.ad + " · " + r.sure + " sn" + ekSure(r) + " · ilgili " + r.ilgililer.length;
  const gizli = r.ilgililer.length - gorunenler(r).length;
  if (gizli) s += " (stokta yok, gizlenen " + gizli + ")";
  if (r.takimlar.length) s += " · takım " + r.takimlar.length;
  s += baskaOlabilirNotu(r) + dogrulanamadiNotu(r) + numarasizNotu(r);
  if (AKTIF_YAZAR) s += " · arama: " + (r.aramaTuru || "?") + (r.aramaDenenen.indexOf("yalnız ad") > 0 ? " (yalnız ad da denendi)" : "") + " · yazar kartta " + r.ilgililer.filter(x => x.yazarKartta).length + "/" + r.ilgililer.length;
  if (r.k.kart && r.kartKap) s += " · kart kuralı: " + r.kartKap + " kart, yazar alanı dolu " + (r.kartYazarDolu >= 0 ? r.kartYazarDolu : "?") + (r.kartOrnek ? " (BOŞ: örnek kart aşağıda)" : (r.kartYazarDolu === 0 && AKTIF_YAZAR && r.ilgililer.some(x => x.yazarKartta && !x.yazarKanit) ? " (yazar ayrı alanda değil; başlıktan/kart yazısından alındı)" : "")); // 22.49 · 22.54 (örneksiz durumda kısa açıklama; örnek kart eskisi gibi her zaman)
  s += urunYazarOzet(r); // 22.50
  // 22.42 (Ana 54): kanıtsız elenmenin nedeni ve örneği ÇALIŞTI satırında da yazılır (iPad 22.41 Amazon 4, Kitapseç 1: nedeni yazmıyordu)
  s += tekrarNotu(r); // 22.64
  if (r.kanitsizSayisi) s += " · kanıtsız elenen " + r.kanitsizSayisi + " (ad karttan alındı, bağlantının adresi/başlığı aranan adı taşımıyor: " + (r.kanitsizOrnek || []).slice(0, 2).join(" | ") + ")";
  // 22.42 (Ana 54): fiyatı şüpheli sayılıp ilgiliden düşen ilanlar ÇALIŞTI satırında da yazılır (iPad 22.41 Pazarama "ilgili 9": 2 ilanın düştüğü raporda görünmüyordu)
  if (r.suphelSayisi) s += " · fiyatı şüpheli (ilgiliye katılmadı) " + r.suphelSayisi + (r.yalnizUye ? ", bunların " + r.yalnizUye + " tanesinde yalnız Premium üye fiyatı var" : "") + " (" + (r.suphelOrnek || []).join(" | ") + ")";
  if (r.ilgisizSayisi) s += " · ilgisiz kalem elenen " + r.ilgisizSayisi + " (" + r.ilgisizOzet + ")";
  s += satisDisiNotu(r);
  if (ilk) s += " · " + enUcuzYazi(r, ilk, 50) + ilanEk(ilk) + yolEk(ilk);
  if (r.stokKontrol.length) s += " · stok sırası: " + stokSirasi(r);
  if (r.akakce) s += " · Akakçe ürün sayfası " + (r.akakce.satir || []).length + " satıcı satırı";
  // 22.34 (Ana 43): yalnız yeni ilan getiren sayfalar sayılır (eskiden başarısız deneme de sayılıyordu: Sahafta "1 ek sayfa okundu", tek sayfa)
  const ekOkunan = r.toplu && r.toplu.ok && r.toplu.o && r.k.toplu.tur !== "liste" ? Math.max(0, r.toplu.o.sonNo - (r.toplu.sirali ? 0 : 1)) : r.gezi.filter(x => /ürün okundu, [1-9]\d* yeni(?: ·|$)/.test(x)).length; // 22.35: satır sonuna "· ilgili N · ilk: …" eklendi
  if (ekOkunan) s += " · " + ekOkunan + " ek sayfa okundu";
  // Sürüm 21.4: sahaf ilanında kondisyon okunamadıysa kartın yazısı eklenir (gerçek sitede kondisyonun nasıl yazıldığını görmek için).
  // Sürüm 21.6: kuralında "kondisyonKartta": false olan sitede (Kitantik: kondisyon yalnız ürün sayfasında) bu uyarı yazılmaz.
  if (ilk && r.k.tur === "sahaf" && !ilk.kondisyon && r.k.kondisyonKartta !== false) s += " · KONDİSYON OKUNAMADI, kart: " + String(ilk.kart || "").slice(0, 180);
  return s;
}

// ---------------------------------------------------------------
// Rapor: panoya kopyalanacak düz metin. Sürüm 21: önce çalışanlar (tek satır), sonra yalnız sorunlu/kısmen/aday sitelerin ayrıntısı.
// ---------------------------------------------------------------
// 22.33 · Kapsam satırı: sitede kaç ilan okundu, site kaç sonuç yazıyor, kaç sayfa okundu, neden durdu. "Tam okundu" yalnız
// okunan ≥ sitenin yazdığı ise ya da son sayfaya kadar okunduysa yazılır; site sayı yazmıyorsa "site sayı yazmıyor" denir (tahmin yok).
function kapsamTamMi(r) { return !!(r && r.k) && / · TAM$/.test(kapsamSatiri(r)); } // 22.99: hüküm tek yerde (kapsam satırı) verilir, iki ayrı hesap ayrışmasın
function genisBaslik(g) { return " · GENİŞ ARAMA SAYFASI " + (g.fiyatsiz ? genisSozu(g) : ({ engel: "ENGELLENDİ", hata: "HATA VERDİ", yarim: "YARIM İNMİŞ OLABİLİR", celiski: "KENDİSİYLE ÇELİŞTİ" }[g.tur] || "YÜKLENMEDİ") + " (" + g.hata + ")"); }
function kapsamSatiri(r) {
  // 22.34 (Ana 43): site "0 sonuç" yazarken sayfadaki öneri kartları okunan sayılmaz (SahafPazar Kefaret "1 / 0" yazıyordu)
  // 22.41 (Ana 52): site kendi sayfasında "sonuç yok" yazıyor ve bu kitabın ilanı yoksa (n11 Sahaflar "Aradığını bulamadık") sayfadaki kartlar
  // da öneridir; okunan sayılmaz (iPad 22.40: SONUÇ YOK etiketinin yanında "EKSİK OLABİLİR" çelişkisi).
  const yokOneri = r.sonucYok && !(r.ilgililer || []).length && !(r.takimlar || []).length && !r.siteHata;
  const oneri = ((r.sonucSayisi === 0 || yokOneri) && r.urunSayisi > 0) ? r.urunSayisi : 0;
  // 22.35: Sahafta'da sitenin yazdığı sayı ESER kartı sayısıdır; karşılaştırma okunan kartla yapılır, ilan (satıcı) sayısı ayrıca yazılır
  const okunan = oneri ? 0 : ((r.eser && r.eser.ilan) ? r.eser.aramaKart : anaOkunan(r)), yazan = r.sonucSayisi; // 22.60: ucuz uç ilanları ayrı (denetçi B1)
  // 22.41: fiyatsız kartlar (kartSay kuralı; Pandora) sitenin yazdığı sayıya dahildir: karşılaştırmada okunan karta eklenir, ilan sayılmaz
  const fzK = r.k.kartSay ? (r.fiyatsizKart1 || 0) + (r.fiyatsizKartEk || 0) : 0, okunanK = okunan + (okunan ? fzK : 0);
  const sonS = r.kapsamSonSayfa || 0, oS = r.kapsamSayfa || 1;
  // 22.44 (Ana 61): sitenin sayfalama kutusunda yazan son sayfaya varılmadıysa (BKM "… 7") ve okunan sitenin yazdığı sayıya da yetmediyse TAM yazılmaz
  const sonEksik = (r.siteSonSayfa || 0) > oS && !r.sonBos && !(yazan > 0 && okunanK >= yazan && !r.sonucEnAz);
  // 22.35: site okunandan ÇOK sonuç yazıyorsa "tek sayfa / son sayfa" nedeni TAM yazdırmaz (bulut BKM: 32 / 122 "tek sayfa · TAM" yazıyordu).
  // "+" ile yazılan sayı ("3+ Ürün") alt sınırdır: TAM yalnız sonraki sayfa BOŞ geldiyse.
  // Sonraki sayfa BOŞ geldiyse liste bitmiştir: okunan sitenin yazdığından az olsa da TAM; fark ayrıca yazılır (bulut D&R: 260 / 263, 8. sayfa boş).
  // sayı yazan sitede boş sayfa, ancak sitenin gösterdiği son sayfaya kadar okunduysa ya da sayı "en az" ise eksikliği kapatır
  const eksikSayi = yazan > 0 && okunanK < yazan && !r.sonucEnAz && !(r.sonBos && sonS > 0 && oS >= sonS);
  const ayBilinmez = !!(r.adresYazim && (r.adresYazim.hata || r.adresYazim.aday > r.adresYazim.dogrulanan + (r.adresYazim.hayir || 0))); // 22.67 (Kural 27): doğrulanamayan, açılmayan aday ya da hata varsa TAM yazılmaz; "başka ürün" olduğu kanıtlanan sayılmaz
  // 22.94 (Ana 95): sayfa ekiyle okunan sitede (son sayfa bilinmez) süre bütçesi ya da istek sınırı durdurduysa sonraki sayfa AÇILMAMIŞTIR; "sayfa 13 / 13" yalnız görülen
  // en büyük numaradır. Sitenin yazdığı sayıya varılmadıysa TAM yazılmaz (iPad 22.88–22.93 Kitapyurdu Nutuk: 80–133 ilanda durup TAM yazıyordu).
  const sinirdaDurdu = !!r.k.sayfaEkSurekli && !r.sonBos && /^(süre bütçesi|istek sınırı)/.test(r.kapsamNeden || "") && !(yazan > 0 && okunanK >= yazan && !r.sonucEnAz);
  const kutusuz = (r.kutusuz1 || 0) + (r.kutusuzEk || 0), kutusuzCok = kutusuz > 0; // fiyatı olduğu bilinen ama okunmayan kart varsa pay tanınmaz
  const atlandi = (r.atlananSayfa || []).length > 0 && !(yazan > 0 && !r.sonucEnAz); // 22.97: sayfa atlandıysa ve site sayı yazmıyorsa TAM denmez
  // 22.98: site sayfalarında yazdığından az kart gösteriyor olabilir [KANITLI Mac + iPad 24.12.2026: n11 Sefiller 80 yazıyor, 4 sayfada 77 kart; Nutuk 163 yazıyor, 161 kart]. Gelen bütün kartlar sayıldığı için fark bizim kaybımız değildir.
  const azKart = r.toplu && r.toplu.o && r.toplu.o.toplam > 0 && r.toplu.ilkKart > 0 && !r.k.kartSay && yazan > 0 && !r.sonucEnAz ? Math.max(0, yazan - (r.toplu.sirali ? 0 : r.toplu.ilkKart) - r.toplu.okunan) : 0;
  const listeBitti = r.sonBos || (r.k.sonSayfayaKadar && /^son sayfa/.test(r.kapsamNeden || ""));
  const genisBos = genisEksik(r), yarim = !oneri && yarimIndi(r) && !(yazan > 0 && okunanK >= yazan && !r.sonucEnAz); // 23.3
  const listeKesik = !oneri && sekmeListeKesik(r) && !(yazan > 0 && okunanK >= yazan && !r.sonucEnAz); // 23.4
  // 23.6 (H10, H45): iki sayfa üst üste ilgisiz olduğu için durulduysa ama o sayfalar sitenin gösterdiği SON sayfaya kadar okunduysa hiçbir sayfa kalmamıştır (SahafPazar İnce Memed 24 + 47 = 71 / 71, 3 / 3 sayfa; Amazon Çankaya 3 / 3).
  // n11 Sahaflar: sitenin sayfa numarası yok, sonraki sayfa yeni ilan vermedi → liste bitti. Yalnız bu sitede (iPad kanıtı yalnız onun); başka sitede hep aynı ilgisiz ürünü veren sayfa liste sonu kanıtı sayılmaz (sayfa-gezme «surekliCop»).
  const gezilen = +((String(r.kapsamNeden || "").match(/\(sayfa \d+–(\d+)\)/) || [])[1] || 0), sonGorulen = Math.max(sonS, r.siteSonSayfa || 0);
  const hepsiGezildi = yeniYazi() && !!r.sayilmayan && !(r.atlananSayfa || []).length && ((r.ilgisizDurdu && gezilen > 0 && sonGorulen > 1 && gezilen >= sonGorulen) || (r.k.id === "n11sahaf" && sonGorulen <= 1 && /^sayfa \d+ yeni ilan vermedi/.test(r.kapsamNeden || ""))) && !(yazan > 0 && !r.sonucEnAz && okunanK + r.sayilmayan < yazan);
  // 23.6 (H44): Hepsiburada'nın fazladan gösterdiği sayfa «404» ise ve ucuzdan sıralı ayrı okuma yeni ilan getirmediyse eksik kanıtı yoktur
  const hbFazla = yeniYazi() && r.k.id === "hepsiburada" && r.fazlaSayfa404 === oS + 1 && sonS <= oS + 1 && !(yazan > 0 && okunanK < yazan) && !!r.ucuzUc && r.ucuzUc.sayfa > 0 && r.ucuzUc.yeni === 0;
  const tam = hepsiGezildi && !genisBos && !yarim && !kutusuzCok && !ayBilinmez && !listeKesik && !r.yokCeliski && !r.yokDarBilinmez && !r.siteHata || hbFazla && !genisBos && !yarim && !kutusuzCok && !ayBilinmez && !listeKesik && !r.siteHata || !listeKesik && !genisBos && !yarim && !r.yokCeliski && !kutusuzCok && !atlandi && !sinirdaDurdu && !ayBilinmez && !eksikSayi && !sonEksik && !r.yokDarBilinmez && !r.ilgisizDurdu && !r.yedekYol && !/BİLİNMİYOR/.test(r.kapsamNeden || "") && (r.k.kapsamBilinmez ? false : ((yazan > 0 && okunanK >= yazan && !r.sonucEnAz) || yazan === 0 || (oneri && yokOneri) || r.sonBos || (sonS > 0 && oS >= sonS) || (!r.sonucEnAz && /^tek sayfa|^son sayfa|sitenin yazdığı kadar/.test(r.kapsamNeden || ""))));
  const e = r.eser;
  // 23.6 (H46): fiyata göre artan okunan sitede okunan en pahalı ilan: sayfa sınırının ucuz ilan kaçırıp kaçırmadığı buradan görülür
  const sirali = yeniYazi() && (r.k.id === "nadir" || /(?:sort|siralama|sirala|order)[^&]*(?:asc|artan|price_asc)/i.test(String((r.k.url || [])[0] || ""))), enPahali = sirali ? Math.max(0, ...[].concat(r.ilgililer || [], r.takimlar || [], r.baskaOlabilir || []).map(x => x.fiyat || 0)) : 0;
  // 23.6 (H9): ucuzdan sıralı ayrı okuma ana listede olmayan ilan getirdiyse ana liste eksiksiz değildir; Trendyol her büyük aramada ≈1.000 ilan yazıyor (997–1.014, 7 kitapta), bu sitenin gösterdiği kadarıdır
  const trEk = yeniYazi() && r.k.id === "trendyol" && tam ? (r.ucuzUcEkSayi > 0 ? "birkaç ilan eksik olabilir (ucuzdan sıralı okuma ana listede olmayan " + r.ucuzUcEkSayi + " ilan getirdi; o ilanlar eklendi)" : "") + (yazan >= 990 && yazan <= 1020 ? (r.ucuzUcEkSayi > 0 ? " · " : "") + "site en çok ≈1.000 ilan gösteriyor olabilir: sitenin gösterdiği kadar okundu" : "") : "";
  return r.k.ad + ": " + okunan + (r.ucuzUcEkSayi ? " (+ ucuz uçtan " + r.ucuzUcEkSayi + " ilan, ayrı sayıldı)" : "") + " / " + (yazan > 0 ? (r.sonucEnAz ? "en az " : "") + yazan : (yazan === 0 ? "0" : "site sayı yazmıyor")) +
    // 22.42 (Ana 54): eski yazı "ürün bağlantısı olmayan N kart" YANLIŞTI: bu kartların bağlantısı var; adı bağlantıdan değil karttan alındı ve
    // bağlantının adresi/başlığı aranan adı taşımıyor (Amazon'da "Sponsorlu · Bu reklam" kartları). Bunlar okunan sayılır ama elenir (kanıtsız).
    (r.kanitsizSayisi ? " (bağlantısı bu kitaba gittiği kanıtlanamayan " + r.kanitsizSayisi + " kart dahil; elendi)" : "") +
    (fzK && okunan ? " (+ fiyatsız " + fzK + " kart: sitede fiyatı yok, ilan sayılmadı)" : "") +
    " · sayfa " + oS + (sonS > 1 ? " / " + sonS : "") + " · " + (listeKesik && /^(tek|son) sayfa/.test(r.kapsamNeden || "") ? "sonraki sayfa olup olmadığı okunamadı" : hbFazla ? String(r.kapsamNeden).replace(/ · BİLİNMİYOR/g, "") : r.kapsamNeden || (r.yavas ? "süre sınırında kesildi" : "-")) +
    (kutusuz ? " · fiyat kutusu bulunamayan " + kutusuz + " kart okunmadı" + (kutusuzCok && !/BİLİNMİYOR/.test(r.kapsamNeden || "") ? " · BİLİNMİYOR" : "") : "") +
    // 22.90 (Ana 91; denetçi): fark cümlesi tek. Sayfalar arası tekrar yalnız LİSTE SONUNA kadar okunduğunda (sonBos) anılır; ölçülen tekrar kadarı açıklanır, kalanı BİLİNMİYOR.
    // [KANITLI Mac 21.12: D&R «Sefiller Victor Hugo» site 133, 4 sayfada 133 kart, tekil 113, 20 tekrar]. Liste sonuna varılmadıysa (istek sınırı, süre) fark başka nedenden olabilir: cümle yazılmaz.
    (listeBitti && (!eksikSayi || r.k.sonSayfayaKadar) && yazan > 0 && okunanK < yazan ? " · sitenin yazdığıyla fark " + (yazan - okunanK) + ((r.sayfaTekrarEk || 0) >= (r.toplu ? 1 : 3) ? " (ek sayfalarda gelen " + r.sayfaHamEk + " üründen " + r.sayfaTekrarEk + " tanesi önceki sayfalarda zaten vardı: site aynı ilanı birkaç sayfada veriyor; farkın " + Math.min(r.sayfaTekrarEk, yazan - okunanK) + " kadarı bununla açıklanır" + (yazan - okunanK - azKart > r.sayfaTekrarEk ? ", kalan " + (yazan - okunanK - azKart - r.sayfaTekrarEk) + " neden BİLİNMİYOR" : "") + ")" : azKart >= yazan - okunanK ? "" : " (neden BİLİNMİYOR; aynı ilanın tekrarı olabilir)") +
      (azKart ? " · site " + yazan + " yazıyor ama sayfalarında " + (yazan - azKart) + " kart gösteriyor (" + azKart + " kart sitede yok)" : "") : "") +
    ((r.atlananSayfa || []).length ? " · yeni ilan vermeyen sayfa " + r.atlananSayfa.join(", ") + " atlandı" + (atlandi ? " · BİLİNMİYOR" : "") : "") +
    (r.sayilmayan ? " · ilgili ilanı olmayan son sayfalardaki " + r.sayilmayan + " ürün okunan sayılmadı" : "") +
    (sinirdaDurdu && !(yazan > 0) ? " · son sayfa görülmedi, liste sürüyor olabilir" : "") +
    (sonEksik ? " · site " + r.siteSonSayfa + " sayfa gösteriyor, " + oS + " sayfa okundu" : "") + // 22.44
    (r.sayfaEkYedekKullanildi ? " · yedek sayfa eki: " + r.sayfaEkYedekKullanildi : "") + // 22.44
    (r.yokDarBilinmez ? (r.yokDarBilinmez.numarasiz ? " · NUMARASIZ ARAMA SAYFASI YÜKLENMEDİ (" + r.yokDarBilinmez.hata + ")" : genisBaslik(r.yokDarBilinmez)) + "; dar aramanın 'yok'u kanıt sayılmadı · BİLİNMİYOR" : "") + // 22.44
    (genisBos ? genisBaslik(r.genisYuklenmedi) + ((r.fiyatsizGizlenen || []).length || (r.fiyatsizVar || []).length || (r.fiyatsizBelirsiz || []).length ? "; dar aramada bu kitap yalnız fiyatsız kartta göründü, başka ilanı olup olmadığı" : "; dar aramada bu kitabın görünmemesi kanıt sayılmadı ·") + " BİLİNMİYOR" : "") + // 23.3
    (yarim ? " · ARAMA SAYFASI YARIM İNMİŞ OLABİLİR (" + (r.yukHata ? "yükleme hatası: " + String(r.yukHata).slice(0, 60) : "okunduğunda yükleme sürüyordu") + ")" + (/BİLİNMİYOR/.test(r.kapsamNeden || "") ? "" : " · BİLİNMİYOR") : "") + // 23.3
    sekmeYanitsizSatir(r) + (listeKesik && !/BİLİNMİYOR/.test(r.kapsamNeden || "") ? " · BİLİNMİYOR" : "") + // 23.4
    (r.yokCeliski ? " · sayfa 'sonuç yok' yazıyor ama site " + r.yokCeliski + " sonuç da yazıyor · BİLİNMİYOR" : "") + // 23.4
    (r.kaydirma ? " · kaydırma: " + r.kaydirma : "") +
    (e && e.kart ? " · ESER " + e.okunan + "/" + e.kart + " sayfası okundu → " + e.ilan + " ilan (satıcı)" + (e.okunamayan ? ", okunamayan " + e.okunamayan : "") + (e.butce ? ", SÜRE BÜTÇESİ DOLDU" : "") : "") +
    // 22.42 (Ana 54): kuraldaki açıklama "· BİLİNMİYOR" ile bitiyor, satır sonu da BİLİNMİYOR yazıyordu → iki kez (iPad 22.41 Halk). Açıklamadaki atılır.
    (r.k.kapsamBilinmez ? " · " + String(r.k.kapsamBilinmez).replace(/\s*·\s*BİLİNMİYOR\s*$/, "") : "") +
    (r.hazirAtlandi ? " · sayfa hazır olmadığı için ikinci arama denenmedi" : "") +
    (oneri ? " · sayfadaki " + oneri + " kart sonuç sayılmadı (" + (r.sonucSayisi === 0 ? "site 0 sonuç yazıyor" : "site sonuç yok yazıyor") + ")" : "") +
    (r.yedekYol ? " · YEDEK YOL: " + r.yedekYol : "") +
    (!r.siteHata && (r.hataDeneme || []).length ? " · YENİDEN DENEME (22.83): " + r.hataDeneme.join("; ") : "") + (r.siteHata ? " · SİTE HATA VERDİ" + ((r.hataDeneme || []).length ? " (" + r.hataDeneme.join("; ") + ")" : "") + " · BİLİNMİYOR" : "") + // 22.39
    ((r.gecSayfa || []).length ? " · yüklenmesi geciken sayfa: " + r.gecSayfa.join("; ") : "") + ((r.tekrarYenile || []).length ? " · tekrar eden sayfa yeniden okundu (22.91): " + r.tekrarYenile.join("; ") : "") + (r.kutuKurtardi ? " · ilk arama sayfası ilan vermedi, ana sayfadaki arama kutusuyla bulundu (" + r.kutuKurtardi + ". sn)" : "") + ((r.gecArama || []).length ? " · yavaş inen arama sayfası (22.91): " + r.gecArama.join("; ") : "") + ((r.gecYanit || []).length ? " · geç yanıt geldi (sonuç değişmedi): " + r.gecYanit.join("; ") : "") + // 22.73 (iş 24, 22)
    (ayBilinmez ? (r.adresYazim.hata ? " · adresi yazım hatalı kart doğrulaması HATA verdi · BİLİNMİYOR" : " · adresi yazım hatalı " + (r.adresYazim.aday - r.adresYazim.dogrulanan - (r.adresYazim.hayir || 0)) + " kart doğrulanamadı/açılmadı (bu kitap olabilir)") : "") + // 22.67
    (r.yavas ? " · SÜRE SINIRINDA KESİLDİ" : "") + (r.k && r.k.hazirDegilSec ? " · arama şablonu: " + (r.hazirSablon ? "DERLENMEMİŞ (betik çalışmadı)" : r.sablonBakildi ? "derlenmiş" : "BAKILAMADI") + " (22.74 teşhis)" : "") + (r.hazirDegil && !okunan ? (r.hazirSablon ? " · SAYFA HAZIR OLMADI (sitenin arama betiği çalışmadı: sonuç şablonu derlenmemiş; 22.74) · BİLİNMİYOR" : " · SAYFA HAZIR OLMADI (yükleme bitmedi) · BİLİNMİYOR") : "") + (enPahali ? " · ilgili okunan en pahalı ilan " + tl(enPahali) + (r.sonOkunan > 0 ? ", son okunan ilan " + tl(r.sonOkunan) : "") : "") + (r.cokCiltSure ? " · çok ciltli eser: 60 sn geçtiği için " + (r.cokCiltEk ? "kalan " : "") + "ek sayfa açılmadı" : "") + (r.cokCiltEk ? " · çok ciltli eser: " + r.cokCiltEk.n + " ek sayfa okundu, bütün kitap " + (r.cokCiltEk.bulundu ? "bulundu" : "bulunamadı") : "") + (hepsiGezildi ? " · gösterilen bütün sayfalar okundu" : "") + (hbFazla ? " · sitenin fazladan gösterdiği sayfa boş (404), ucuzdan sıralı okuma yeni ilan getirmedi" : "") + (trEk ? " · " + trEk : "") + (tam && !r.yavas && !(e && (e.okunamayan || e.butce)) ? " · TAM" : (r.k.kapsamBilinmez ? " · BİLİNMİYOR" : ((okunan || r.yedekYol) ? " · EKSİK OLABİLİR" : "")));
}

// 22.43: kapalı kaynaklar raporda yazılır ("aranmadı" ile "çalışmadı" karışmasın). Yalnız bu sonuçlarda olmayan kapalı site yazılır.
function kapaliKaynakSatiri(sonuclar) {
  const k = (KURAL.siteler || []).filter(x => x.acik === false && !sonuclar.some(r => r.k && r.k.id === x.id));
  return k.length ? "KAPALI KAYNAK (aranmadı, istek 0; kurallar.json acik: false): " + k.map(x => x.ad).join(", ") : "";
}

function raporMetni(sorgu, sonuclar, sure, cihaz) {
  const sayac = sayacYap(sonuclar);
  const satirlar = [];
  satirlar.push("KİTAP SINAMA · sürüm " + SURUM + " · " + new Date().toLocaleString("tr-TR"));
  satirlar.push("Arama: " + sorgu + (ARANAN_TAKIM ? " (TAKIM araması: takım ilanları asıl sonuç)" : "") + (AKTIF_YAZAR ? " · yazar: " + AKTIF_YAZAR : "") + " · toplam " + sure + " sn · " + cihaz + " · süre sınırı " + SITE_SURE_SINIRI + " sn (" + (KURAL.siteler || []).filter(x => x.sure && x.sure !== SITE_SURE_SINIRI).map(x => x.ad.split(" ")[0] + " " + x.sure).join(", ") + ") · yavaş eşiği " + YAVAS_ESIK + " sn");
  { const ks = kapaliKaynakSatiri(sonuclar); if (ks) satirlar.push(ks); } // 22.43
  // Sürüm 21.4: "süre sınırında kesildi" ile "yavaş (eşiği aştı ama bitti)" ayrı sayılır; eskiden özet ile site satırları çelişiyordu.
  const esikAsan = sonuclar.filter(r => !r.yavas && r.sure > YAVAS_ESIK).length;
  satirlar.push("Özet: " + sayac.yesil + " çalıştı · " + sayac.sari + " kısmen · " + sayac.kirmizi + " çalışmadı · " + sayac.yok + " sonuç yok · " + sayac.gorunmuyor + " görünmüyor · " + sayac.yavas + " süre sınırında kesildi · " + esikAsan + " yavaş (" + YAVAS_ESIK + " sn üstü, bitti)" + (sayac.hata ? " · " + sayac.hata + " site hata verdi" : "")); // 22.39: yalnız varsa
  const bagSatir = baglantiSatirlari(sonuclar, ""), yavasMi = x => x.indexOf("BAĞLANTI YAVAŞ") === 0;
  bagSatir.filter(yavasMi).forEach(x => satirlar.push(x)); // 23.3: yavaş ağ uyarısı Özet'in hemen altında (belirgin); öteki bağlantı satırları eski yerinde
  satirlar.push("Süreler: " + sonuclar.map(r => r.k.ad + " " + r.sure + ekSure(r) + (r.yavas ? " (KESİLDİ)" : "")).join(" · "));
  satirlar.push(acilisSatiri(sonuclar)); // 22.44
  satirlar.push("KAPSAM (22.33) — okunan ilan / sitenin yazdığı · okunan sayfa / görülen son sayfa · durma nedeni");
  sonuclar.forEach(r => { satirlar.push("  " + kapsamSatiri(r)); if (r.kapsamIz || r.kapsamDeneme || r.kapsamAday) satirlar.push("     teşhis: " + [r.kapsamIz ? "sayfa yazıları: " + r.kapsamIz : "", r.kapsamDeneme || "", r.kapsamAday ? "adaylar: " + r.kapsamAday : ""].filter(Boolean).join(" · "));
    (r.adresDeneme || []).forEach(x => satirlar.push("     adres denemesi (yalnız ölçüm, sonuçlara karışmaz): " + String(x).slice(0, 260)));
    // 22.35 (K1): ek sayfaların dökümü (ilk başlıklar, kaçı ilgili) çalışan sitelerde de yazılır; neden ilgili gelmediği iPad'de görülsün
    const gz = (r.gezi || []).filter(x => /^(sayfa \d|kaydırma|eser )/.test(x));
    if (gz.length) satirlar.push("     sayfalar: " + sayfalarMetni(gz)); }); // 22.34 · 22.79: kayıt sınırında kesilir (900 harf kesmesi kalktı)
  { const so = sonrakiOlcSatir(sonuclar); if (so) satirlar.push(so); } // 23.4
  bagSatir.filter(x => !yavasMi(x)).forEach(x => satirlar.push(x)); // 22.24
  if (sonuclar.baglantiBasta) satirlar.push("Bağlantı yoklaması (arama başında): " + sonuclar.baglantiBasta.durum + (sonuclar.baglantiBasta.ms != null ? " · " + sonuclar.baglantiBasta.ms + " ms" : "") + (sonuclar.baglantiBasta.ayrinti ? " · " + sonuclar.baglantiBasta.ayrinti : ""));
  const iyiMi = r => renk(r) === "yesil" && r.k.durum !== "aday" && !r.k.teshis;
  const iyi = sonuclar.filter(iyiMi), sorunlu = sonuclar.filter(r => !iyiMi(r));
  satirlar.push("");
  { const tm = tamMetinSatiri(sonuclar); if (tm) { satirlar.push(tm); const td = takimDogrulaSatiri(sonuclar); if (td) satirlar.push(td); if (sonuclar.k10Hata) satirlar.push("TAKIMIN STOĞU: HATA " + sonuclar.k10Hata); satirlar.push(""); } } // 23.4 (K1)
  { const cg = ciltGruplariSatir(sorgu, sonuclar, ""); if (cg.length) { cg.forEach(x => satirlar.push(x)); satirlar.push(""); } } // 22.68
  satirlar.push("ÇALIŞANLAR (" + iyi.length + ") — kanıt: ilgili ilan sayısı, stokta olduğu doğrulanan en ucuz ilan" + (KARAR.K1 ? " (doğrulanmadıysa yanında yazar)" : "") + ", stok kontrol sırası");
  iyi.forEach(r => { satirlar.push(kisaSatir(r)); const kt = kanitsizTaniSatir(r); if (kt) satirlar.push(kt); const ay7 = adresYazimSatir(r); if (ay7) satirlar.push(ay7); const u5 = ucuz5Satir(r); if (u5) satirlar.push(u5); const uu = ucuzUcSatir(r); if (uu) satirlar.push(uu); const zu = zayifUcuzSatir(r); if (zu) satirlar.push(zu); const ko = kartOrnekSatir(r); if (ko) satirlar.push(ko); const ut = urunTaniSatir(r); if (ut) satirlar.push(ut); const sd = sureDokumSatir(r); if (sd) satirlar.push(sd); const yo = yukleOlcSatir(r); if (yo) satirlar.push(yo); const hy = hafifSatir(r); if (hy) satirlar.push(hy); const to = topluSatir(r); if (to) satirlar.push(to); const st = siralamaTeshSatir(r); if (st) satirlar.push(st); const ay = ayniFiyatYolSatir(r); if (ay) satirlar.push(ay); siralaTiklaSatirlari(r).forEach(x => satirlar.push(x)); });
  satirlar.push("");
  satirlar.push("SORUNLU, KISMEN ÇALIŞAN VE ADAY SİTELER (" + sorunlu.length + ") — ayrıntı");
  for (const r of sorunlu) {
    const ilk = enUcuz(r);
    // "Sonuç yok" ya da "görünmüyor" olan, aday olmayan sitede teşhis dökümü (yapı, HTML) yazılmaz; neden satırı (sayfada görünen) kalır.
    const kisa = (renk(r) === "yok" || renk(r) === "gorunmuyor") && r.k.durum !== "aday" && !r.k.teshis;
    let s = "[" + RENK_ADI[renk(r)] + "] " + r.k.ad + " (" + etiket(r.k) + ") · " + r.sure + " sn" + ekSure(r) +
      (r.yavas ? " (SÜRE SINIRINDA KESİLDİ: " + r.sinir + " sn)" : (r.sure > YAVAS_ESIK ? " (yavaş)" : "")) +
      " · yol: " + (r.yol || "-") +
      " · fiyat " + r.fiyatSayisi + " · ürün " + r.urunSayisi + " · ilgili " + r.ilgililer.length + (AKTIF_YAZAR ? " · arama: " + (r.aramaTuru || "?") + (r.aramaDenenen.indexOf("yalnız ad") > 0 ? " (yalnız ad da denendi)" : "") + " · yazar kartta " + r.ilgililer.filter(x => x.yazarKartta).length : "");
    if (r.sonucYazisi) s += " · sayfa yazıyor: \"" + r.sonucYazisi + "\"";
    if (r.takimlar.length) s += " · takım " + r.takimlar.length;
    s += baskaOlabilirNotu(r) + dogrulanamadiNotu(r) + numarasizNotu(r);
    s += tekrarNotu(r); // 22.64
    if (r.kanitsizSayisi) s += " · kanıtsız elenen " + r.kanitsizSayisi;
    if (r.suphelSayisi) s += " · fiyatı şüpheli " + r.suphelSayisi + (r.yalnizUye ? " (yalnız Premium üye fiyatı olan " + r.yalnizUye + ")" : "");
    s += satisDisiNotu(r); // 22.42
    if (r.benzerElenen) s += " · \"benzer arama\" modunda elenen " + r.benzerElenen;
    if (r.kitapDisiSayisi) s += " · kitap dışı elenen " + r.kitapDisiSayisi;
    if (r.ilgisizSayisi) s += " · ilgisiz kalem elenen " + r.ilgisizSayisi + " (" + r.ilgisizOzet + ")";
    s += urunYazarOzet(r); // 22.53
    if (r.ekitapElenen) s += " · e-kitap elenen " + r.ekitapElenen;
    if (r.ekitapSayisi) s += " · e-kitap izi " + r.ekitapSayisi;
    const gizli = r.ilgililer.length - gorunenler(r).length;
    if (gizli) s += " · stokta yok (gizlendi) " + gizli;
    if (ilk) s += " · " + enUcuzYazi(r, ilk, 60) + ilanEk(ilk) + ((r.takimTam || ilk).stok === "var" ? "" : " · STOĞU DOĞRULANMADI");
    if (r.stokKontrol.length) s += " · stok sırası: " + stokSirasi(r);
    if (r.engel) s += " · ENGEL: " + r.engel;
    if (r.hata) s += " · hata: " + String(r.hata).slice(0, 120);
    s += altDurumNotu(r); // 22.24
    if (r.baglanti) s += " · yoklama: " + r.baglanti.durum + (r.baglanti.ms != null ? " " + r.baglanti.ms + " ms" : "") + (r.baglanti.ayrinti ? " (" + r.baglanti.ayrinti + ")" : "");
    if (r.kutu) s += " · kutu: " + r.kutu;
    satirlar.push(s);
    { const u5 = ucuz5Satir(r); if (u5) satirlar.push(u5); const uu = ucuzUcSatir(r); if (uu) satirlar.push(uu); const zu = zayifUcuzSatir(r); if (zu) satirlar.push(zu); const ko = kartOrnekSatir(r); if (ko) satirlar.push(ko); const ut = urunTaniSatir(r); if (ut) satirlar.push(ut); const sd = sureDokumSatir(r); if (sd) satirlar.push(sd); const yo = yukleOlcSatir(r); if (yo) satirlar.push(yo); const hy = hafifSatir(r); if (hy) satirlar.push(hy); const to = topluSatir(r); if (to) satirlar.push(to); const st = siralamaTeshSatir(r); if (st) satirlar.push(st); const ay = ayniFiyatYolSatir(r); if (ay) satirlar.push(ay); }
    if (ilk && ilk.kart) satirlar.push("   en ucuzun kartı: " + ilk.kart.slice(0, r.k.tur === "sahaf" ? 250 : 150));
    const gosterilen = ilk || r.takimlar[0];
    if (gosterilen) satirlar.push("   okunan fiyatlar: " + (gosterilen.tum || "-") + " · ilk fiyattan önceki karakterler: " + (gosterilen.ctx || "-") + (gosterilen.linksiz ? " · bağlantısız kart" : ""));
    if (r.suphelOrnek.length) satirlar.push("   fiyatı şüpheli (gösterilmedi): " + r.suphelOrnek.join(" | "));
    const gl = gorunenler(r);
    if (gl.length > 1) satirlar.push("   örnek: " + gl.slice(1, 4).map(x => tl(x.fiyat) + " " + kes(x.baslik, 45) + ilanEk(x)).join(" | "));
    if (r.takimlar.length) satirlar.push("   takımlar: " + r.takimlar.slice(0, 3).map(x => tl(x.fiyat) + " " + kes(x.baslik, 55)).join(" | "));
    if (r.kanitsizOrnek.length) satirlar.push("   kanıtsız elenenler: " + r.kanitsizOrnek.join(" | "));
    { const kt = kanitsizTaniSatir(r); if (kt) satirlar.push(kt); } // 22.66
    { const ay7 = adresYazimSatir(r); if (ay7) satirlar.push(ay7); } // 22.67
    if (r.fiyatsizGizlenen.length || r.fiyatsizVar.length || r.fiyatsizBelirsiz.length) {
      satirlar.push("   fiyatsız kart (adı eşleşti, arama kartında fiyat yok; fiyat ürün sayfasından OKUNMAZ): stokta yok → gizlendi " + r.fiyatsizGizlenen.length +
        " · stokta var → FİYAT OKUNAMADI " + r.fiyatsizVar.length + " · stok belirsiz " + r.fiyatsizBelirsiz.length);
      r.fiyatsizVar.forEach(x => satirlar.push("   FİYAT OKUNAMADI (stokta görünüyor): " + kes(x.baslik, 70) + " → " + String(x.href).slice(0, 120) + " (" + x.neden + ")"));
    }
    if (r.benzer) satirlar.push("   sayfa \"bu arama için sonuç yok, benzer arama listeleniyor\" diyor; listelenen ürünler bu aramanın sonucu sayılmadı");
    if (!r.ilgililer.length && r.okunanlar.length) satirlar.push("   okunan ilk ürünler: " + r.okunanlar.join(" | "));
    if (r.yapi && !kisa) {
      (r.yapi.kartlar || []).forEach((x, i) => {
        satirlar.push("   yapı " + (i + 1) + ") fiyat " + x.fiyat + " · " + String(x.yol).slice(0, 230));
        satirlar.push("      bağlantı: " + String(x.baglanti).slice(0, 200));
      });
      if ((r.yapi.fiyatSinifi || []).length) satirlar.push("   fiyat sınıfları: " + r.yapi.fiyatSinifi.join(" | "));
      if (r.yapi.hata) satirlar.push("   yapı hatası: " + r.yapi.hata);
    }
    if (r.akakce) {
      satirlar.push("   Akakçe ürün sayfası: " + (r.akakce.saticiYazisi || "satıcı sayısı okunamadı") + " · " + (r.akakce.satir || []).length + " satır okundu" + (r.akakce.hata ? " · hata: " + r.akakce.hata : "") + (r.akakce.deneme ? " · DENEME (22.95): " + r.akakce.deneme : ""));
      (r.akakce.satir || []).slice(0, 8).forEach((x, i) => satirlar.push("   " + (i + 1) + ") " + x.slice(0, 120)));
    }
    if (r.ozet) satirlar.push("   sayfada görünen: \"" + (r.ozet.title || "") + "\" — " + String(r.ozet.metin || r.ozet.hata || "").slice(0, 400));
    if (r.gezi.length) satirlar.push("   sayfa gezisi: " + r.gezi.join(" ; "));
    if (r.sayfaHam) satirlar.push("   SAYFA NUMARALARI (ham): " + r.sayfaHam);
    r.detayRapor.forEach(x => satirlar.push("   " + x));
    if (r.dom && !kisa) satirlar.push("   HTML PARÇASI: " + r.dom);
    if (r.ham) satirlar.push("   HAM KART (bütün nitelikleriyle): " + r.ham);
    if (r.k.teshis) satirlar.push("   SIRALAMA SEÇENEKLERİ: " + (r.siralama || "bulunamadı"));
    if (r.k.teshis) satirlar.push("   SIRALAMA MENÜSÜ (açılır liste): " + (r.siralamaMenusu || "bulunamadı"));
    if (r.k.teshis) satirlar.push("   SAYFALAMA ADAYLARI: " + (r.sayfalama || "bulunamadı"));
    (r.adresDeneme || []).forEach((x, i) => satirlar.push("   ADRES DENEMESİ " + (i + 1) + ") " + x));
    siralaTiklaSatirlari(r).forEach(x => satirlar.push(x));
    if (r.k.kart) satirlar.push("   kart kuralı: " + (r.kartKap ? r.kartKap + " kart bulundu" : (r.tani && r.tani.kap > 0) ? "kap sayfada VAR (" + r.tani.kap + ") ama sayfada fiyat görünmediği için kart kuralı uygulanmadı, genel okuyucu kullanıldı" : "SAYFADA KAP BULUNAMADI, genel okuyucu kullanıldı") + " (" + r.k.kart.kap + ")" + (taniYazisi(r) ? " · " + taniYazisi(r) : "")); // 22.45
    satirlar.push("   son adres: " + (r.sonUrl || r.adres || "-").slice(0, 160));
  }
  const sapma = sapmaDenetimi(sorgu, AKTIF_YAZAR, sonuclar); // 22.44: rapor sonunda yalnız normalden sapan siteler
  if (sapma.length) { satirlar.push(""); sapma.forEach(x => satirlar.push(x)); }
  { const y8 = k8Satiri(sonuclar); if (y8) { satirlar.push(""); satirlar.push(y8); } } // 23.4 (K8)
  { const ks = kisaltmaSatiri(sonuclar); if (ks) { satirlar.push(""); satirlar.push(ks); } const kt = kisaltmaTasiSatiri(sonuclar); if (kt) satirlar.push(kt); const ktm = kisaltmaTumSatiri(sonuclar); if (ktm) satirlar.push(ktm); const ya = yazarYazimSatiri(sonuclar); if (ya) satirlar.push(ya); } // 22.74 (iş 29)
  { const us = stokUstSinirSatiri(sonuclar); if (us) { satirlar.push(""); satirlar.push(us); } } // 22.79 · 22.80: önceki bölümden boş satırla ayrılır
  return satirlar.join("\n");
}

// ---------------------------------------------------------------
// Rapor: ekranda gösterilecek sayfa
// ---------------------------------------------------------------
function raporSayfasi(sorgu, sonuclar, sure, dosyaYeri) {
  const sayac = sayacYap(sonuclar), yavasUyari = baglantiOzeti(sonuclar).yavasUyari; // 23.3
  let tamSerit = ""; { const z = tamMetinOzet(sonuclar), g = z && (z.takim || z.tek); if (z) tamSerit = '\n<div class="tamm" style="background:#F3D66B;color:#1E2A28;border-radius:12px;padding:14px;font-size:18px;font-weight:700;margin:12px 0;line-height:1.4">' + kacis("Bu kitabın tamamı yaklaşık " + z.T + " sayfa. " + (z.bulunamadi ? "Tam metin bulunamadı." : (z.takim && takimAdi(z.takim.x, z.takim.sayfa) !== "tam metin takım" ? "En ucuz takım (sayfa sayısı bilinmiyor): " : "Tam metin: ") + tl(g.x.fiyat) + " · " + g.site + " · " + kes(g.x.baslik, 60) + (g.x.stok === "var" ? "" : " (stoğu doğrulanmadı)") + (z.takim && z.bilinen && z.bilinen !== z.takim ? ". Sayfa sayısı bilinen en ucuz takım: " + tl(z.bilinen.x.fiyat) + " · " + z.bilinen.site : "")) + (z.kisa ? " Aşağıdaki kısa tek ciltler kısaltılmış olabilir." : "")) + "</div>"; } // 23.4 (K1)
  const kartlar = sonuclar.map(r => {
    const rk = renk(r);
    const ilk = enUcuz(r);
    const satir = [];
    satir.push("Yol: " + kacis(r.yol || "-") + " · " + r.sure + " sn" + ekSure(r) + (r.yavas ? " · <span class=\"kir\">süre sınırında kesildi (" + r.sinir + " sn)</span>" : (r.sure > YAVAS_ESIK ? " · yavaş" : "")));
    satir.push("Okunan fiyat: " + r.fiyatSayisi + " · ürün: " + r.urunSayisi + " · bu kitapla ilgili: " + r.ilgililer.length + (r.takimlar.length ? " · takım: " + r.takimlar.length : ""));
    if (r.sonucYazisi) satir.push("Sayfa şunu yazıyor: " + kacis(r.sonucYazisi));
    if (r.kanitsizSayisi) satir.push("Başka kitap olduğu anlaşılıp elenen: " + r.kanitsizSayisi);
    if (r.benzer) satir.push("Sayfa \"benzer arama\" listeliyor; ürünler elendi: " + r.benzerElenen);
    if (r.kitapDisiSayisi || r.ekitapElenen || r.ekitapSayisi) satir.push("Kitap olmayan ilan elendi: " + r.kitapDisiSayisi + " · e-kitap elendi: " + (r.ekitapElenen || 0) + " · e-kitap izi: " + r.ekitapSayisi);
    if (ilk && r.tamMetin) { const y = enUcuzYazi(r, ilk, 70); satir.push("<b>" + kacis(y.charAt(0).toLocaleUpperCase("tr") + y.slice(1)) + "</b>"); } // 23.4 (K1)
    else if (ilk) satir.push("En ucuz: <b>" + tl(ilk.fiyat) + "</b> · " + kacis(kes(ilk.baslik, 70)) + kacis(yalnizCiltNotu(r)) + (enUcuzBelirsiz(r) ? " <span class=\"kir\">(başka kitap olabilir: yazar kanıtı yok)</span>" : "") + (fiyatKontrol(ilk) ? " <span class=\"kir\">(" + kacis(fiyatKontrol(ilk)) + ")</span>" : "") + (ilk.ekitap ? " <span class=\"kir\">(e-kitap olabilir)</span>" : "") + (baskiBelirsizYaz(ilk) ? " <span class=\"kir\">(baskısı belirsiz)</span>" : "") +
      (ilk.uyarlama ? " <span class=\"kir\">(" + (ilk.uyarlamaTur === "etkinlik" ? "boyama/etkinlik kitabı" : "kısaltılmış ya da çocuk/gençlik baskısı") + " olabilir" + (ilk.kisaltmaIz ? ": " + kacis(ilk.kisaltmaIz) : "") + ")</span>" : "") + (baskiDenetlenemedi(ilk) ? " <span class=\"kir\">(baskısı denetlenemedi: ürün sayfası açılamadı)</span>" : "")); // 23.3: sitedeki tek uygun ilan işaretliyse işaret burada da yazar
    { const uu = uyarlamaUcuzlar(gorunenler(r), ilk); if (uu.length) satir.push(UYARLAMA_SATIRI.charAt(0).toLocaleUpperCase("tr") + UYARLAMA_SATIRI.slice(1) + ": <b>" + tl(uu[0].fiyat) + "</b> · " + kacis(kes(uu[0].baslik, 60))); } // 22.73
    { const k2 = k2Notu(r); if (k2) satir.push(kacis(k2)); } // 23.4 (K2)
    if (!ilk && r.takimlar.length) satir.push("Yalnız takım var: <b>" + tl(r.takimlar[0].fiyat) + "</b> · " + kacis(kes(r.takimlar[0].baslik, 60)));
    if (r.fiyatsizVar.length) satir.push("Stokta görünüyor ama <b>fiyat okunamadı</b>: " + kacis(kes(r.fiyatsizVar[0].baslik, 60)));
    if (r.fiyatsizGizlenen.length) satir.push("Kitap sayfası var ama stokta yok (gizlendi): " + r.fiyatsizGizlenen.length);
    if (r.fiyatsizBelirsiz.length) satir.push("Kitap sayfası var, stok belirsiz: " + r.fiyatsizBelirsiz.length);
    if (r.yapi && (r.yapi.kartlar || []).length) satir.push("Teşhis: " + r.yapi.kartlar.length + " kartın yapısı rapora yazıldı");
    if (r.dom) satir.push("Teşhis: sayfanın HTML parçası rapora yazıldı");
    if (r.stokKontrol.length) satir.push("Stok sırası (önce ucuzdan pahalıya; \"sıralama sonrası\" kayıtları en sonda): " + kacis(stokSirasi(r)));
    if (r.ilgililer.length - gorunenler(r).length) satir.push("Stokta olmadığı için gizlenen: " + (r.ilgililer.length - gorunenler(r).length));
    if (r.akakce) satir.push("Akakçe ürün sayfası: " + kacis(r.akakce.saticiYazisi || "satıcı sayısı okunamadı") + " · " + (r.akakce.satir || []).length + " satıcı satırı okundu");
    if (r.engel) satir.push("<span class=\"kir\">Robot doğrulaması: " + kacis(r.engel) + "</span>");
    if (r.hata) satir.push("<span class=\"kir\">Hata: " + kacis(String(r.hata).slice(0, 120)) + "</span>");
    if (altDurumNotu(r)) satir.push("<span class=\"kir\">" + kacis(altDurumNotu(r).trim()) + "</span>"); // 22.24
    if (r.ozet) satir.push("Sayfada görünen: " + kacis((r.ozet.title || "") + " — " + String(r.ozet.metin || "").slice(0, 140)));
    return '<a class="k ' + rk + '" href="' + kacis(r.sonUrl || r.adres) + '"><div class="ust"><span class="ad">' + kacis(r.k.ad) +
      '</span><span class="rozet ' + rk + '">' + RENK_ADI[rk] + "</span></div>" +
      '<div class="tur">' + kacis(etiket(r.k)) + " · " + kacis(r.k.tur) + "</div>" +
      satir.map(x => '<div class="s">' + x + "</div>").join("") + "</a>";
  }).join("");
  return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body{margin:0;background:#F6F1E7;color:#1E2A28;font-family:-apple-system,sans-serif}
.w{padding:22px 18px 60px;max-width:760px;margin:0 auto}
h1{font-family:Georgia,serif;font-size:28px;margin:0 0 6px}
.alt{color:#6B6A63;font-size:17px;margin-bottom:8px;line-height:1.4}
.bilgi{background:#1F4E46;color:#fff;border-radius:12px;padding:12px 14px;font-size:16px;margin:12px 0 18px;line-height:1.5}
.ozet{display:flex;gap:6px;margin-bottom:18px}
.ozet div{flex:1;text-align:center;border-radius:12px;padding:10px 2px;font-weight:700;font-size:20px}
.ozet span{display:block;font-weight:500;font-size:12px}
.k{display:block;text-decoration:none;color:inherit;background:#FFFDF8;border:1px solid #E3D9C6;border-left:8px solid #ccc;border-radius:14px;padding:14px;margin-bottom:10px}
.k.yesil{border-left-color:#2E7D4F}.k.sari{border-left-color:#C99A1E}.k.kirmizi{border-left-color:#B5432F}.k.yok,.k.gorunmuyor{border-left-color:#8C8A82}.k.yavas{border-left-color:#6B4E9B}.k.hata{border-left-color:#B5432F}
.ust{display:flex;justify-content:space-between;align-items:center;gap:10px}
.ad{font-family:Georgia,serif;font-size:21px;font-weight:700}
.rozet{font-size:13px;font-weight:700;color:#fff;border-radius:99px;padding:3px 10px;white-space:nowrap}
.rozet.yesil,.ozet .yesil{background:#2E7D4F;color:#fff}.rozet.sari,.ozet .sari{background:#C99A1E;color:#fff}.rozet.kirmizi,.ozet .kirmizi{background:#B5432F;color:#fff}.rozet.yok,.ozet .yok,.rozet.gorunmuyor,.ozet .gorunmuyor{background:#8C8A82;color:#fff}.rozet.yavas,.ozet .yavas{background:#6B4E9B;color:#fff}.rozet.hata,.ozet .hata{background:#B5432F;color:#fff}
.tur{font-size:13px;color:#8C8A82;margin:2px 0 6px}
.s{font-size:15px;line-height:1.4;margin-top:3px}
.kir{color:#8A3A2C}
.yavasag{background:#8A3A2C;color:#fff;border-radius:12px;padding:14px;font-size:19px;font-weight:700;margin:12px 0;line-height:1.4}
</style></head><body><div class="w">
<h1>Site sınaması</h1>
<div class="alt">Arama: <b>${kacis(sorgu)}</b> · ${sonuclar.length} kaynak · ${sure} saniye · sürüm ${kacis(SURUM)}</div>${yavasUyari ? `
<div class="yavasag">${kacis(yavasUyari)}</div>` : ""}${tamSerit}
<div class="bilgi">${dosyaYeri ? "Rapor dosyaya kaydedildi:<br><b>" + kacis(dosyaYeri) + "</b><br>Bu dosyayı sohbete ek olarak ekle." : "Rapor dosyaya kaydedilemedi; panoya kopyalandı."}</div>
<div class="ozet"><div class="yesil">${sayac.yesil}<span>çalıştı</span></div><div class="sari">${sayac.sari}<span>kısmen</span></div><div class="kirmizi">${sayac.kirmizi}<span>çalışmadı</span></div><div class="yok">${sayac.yok}<span>sonuç yok</span></div><div class="gorunmuyor">${sayac.gorunmuyor}<span>görünmüyor</span></div><div class="yavas">${sayac.yavas}<span>yavaş</span></div>${sayac.hata ? `<div class="hata">${sayac.hata}<span>site hata verdi</span></div>` : ""}</div>
<div class="alt">${T && T.yazilar && T.yazilar.disTarayici ? kacis(T.yazilar.disTarayici) : "Bir kutuya dokunursan o sitenin sonuç sayfası Safari'de açılır."}</div>
${kartlar}
</div></body></html>`;
}


// ---------------------------------------------------------------
// Dışarıya açılan kapı: bütün siteleri (ya da secenek.siteler'i) sınar.
// secenek.bildir(r): her site bitince çağrılır (asıl uygulamada sonuçları geldikçe göstermek için).
// ---------------------------------------------------------------
// ---------------------------------------------------------------
// 22.12 · YAZARSIZ ARAMADA YAZAR ADAYLARI (Fatih onayı, 14 Kasım). 22.11 iPad raporu: yazar boşken ilk 5 ilan çoğu kitapta yanlış kitaplarla doluydu
// ("Aşka Tutunamayanlar", "Yemin Adak Kefaret", "Cumhuriyet Kitap"; Şeyh Bedreddin'de 5/5 Zeki Büyüktanır).
// İLKE: yazar ASLA tahminle uygulanmaz (ilanlar o yazara göre cezalandırılmaz). Yalnız (a) ilan satırına kartta okunan yazar yazılır, (b) başlığı AYNEN uyan ilanlardan yazar adayları oylanır ve raporlanır,
// (c) başlıkta fazladan sözcüğü olan ve bu sözcükleri hiçbir yazar adayı açıklamayan ilan ("Aşka Tutunamayanlar") [C] olur (+2 puan, elenmez).
// Yazar kaynağı: Nadir Kitap (başlıktan sonra, ★ öncesi), Kitantik (başlıktan sonra, ilk virgül öncesi), ayrı yazar alanı okunan siteler (BKM). Öteki sitelerde yazar okunmaz.
// ---------------------------------------------------------------
// 22.17: Nadir kartında yazar yerinde seri adı duran bilinen örnekler ("Kefaret Solomon Creed": gerçek yazar Simon Toyne). Yalnız etiketlenir, aday silinmez.
const ADAY_SERI = new Set(["solomon creed"]);
const ADAY_DURUMLAR = ["yeni gibi", "yeni", "çok iyi", "iyi", "orta", "zayıf"];
// Yazar yerine yayınevi/dizi/etiket gelen kartlar ("Yapı Kredi", "Can Çocuk", "Anonim Halk Eseri") yazar sayılmaz.
const ADAY_YAYIN = new Set(["kredi", "bankasi", "kultur", "kulturu", "cocuk", "anonim", "eseri", "eserleri", "klasikleri", "klasikler", "dizisi", "serisi", "metinleri", "yayincilik", "yayinciligi", "matbaasi", "basimevi", "kitapligi", "kutuphanesi", "dergisi", "gazetesi", "universitesi", "bakanligi", "baskisi", "yazar", "ceviri", "cevirmen", "hazirlayan", "ilk", "baski", "imzali", "ciltli", "ciltsiz"]);
function yazarAdayiKartta(siteId, baslik, kart, yazarAlani) {
  const temizle = ham => {
    let a = String(ham || "").replace(/\s+/g, " ").trim().replace(/[|:;]+$/, "").trim();
    for (let n = 0; n < 2; n++) { const low = a.toLocaleLowerCase("tr"); const d = ADAY_DURUMLAR.find(x => low.endsWith(" " + x)); if (d) a = a.slice(0, a.length - d.length).trim(); }
    a = a.replace(/\(\s*yazar\s*\)/i, "").trim();
    const tk = a.split(" ").filter(Boolean);
    if (tk.length < 2 || tk.length > 5) return "";
    for (let j = 0; j < tk.length; j++) {
      const t = tk[j];
      if (!/\p{L}/u.test(t) || /\d/.test(t)) return "";
      const n = sade(t);
      if (!/^\p{Lu}/u.test(t) && !(j > 0 && /^(de|da|di|von|van|der|den|du|la|le|el|al|bin|ibn)$/.test(n))) return "";
      if (YAYINEVI_SON.has(n) || ADAY_ATILAN.has(n) || ADAY_YAYIN.has(n) || /^(sepete|ekle|stok|adedi|kargo|ikinci|el|sahaf|kitabevi|yayinlari|yayinevi)$/.test(n)) return "";
    }
    return tk.join(" ");
  };
  if (yazarAlani) return temizle(yazarAlani);
  if (siteId === "bkm") return temizle(yazarMetniBul(baslik, kart).replace(/\b(Mc|Mac) (?=\p{Lu})/gu, "$1")); // "KefaretN. İpek Gökdel99,00 TL…"
  if (siteId !== "nadir" && siteId !== "kitantik" && siteId !== "amazon") return "";
  const duz = x => String(x || "").slice(0, 400).normalize("NFC").replace(/\s+/g, " ").trim();
  const t = duz(kart), b = duz(baslik).toLocaleLowerCase("tr");
  if (b.length < 3) return "";
  const i = t.toLocaleLowerCase("tr").indexOf(b);
  if (i < 0 || i > 8) return "";
  let rest = t.slice(i + b.length);
  const f = rest.search(siteId === "nadir" ? /[★☆]|\d[\d.]*(?:,\d+)?\s*(?:TL|₺)/ : siteId === "amazon" ? /\||\d[\d.]*(?:,\d+)?\s*(?:TL|₺)/ : /,|\d[\d.]*(?:,\d+)?\s*(?:TL|₺)/);
  if (f >= 0) rest = rest.slice(0, f);
  return temizle(rest);
}
function yakinSozcuk(x, y) { return x === y || (x.length >= 5 && y.length >= 5 && birFark2(x, y)); }
function ayniYazar(a, b) { // a, b: yazarAdlari() dizileri
  const A = a.filter(x => x.length >= 2), B = b.filter(x => x.length >= 2);
  if (!A.length || !B.length) return false;
  const ortak = A.filter(x => B.some(y => yakinSozcuk(x, y))).length;
  if (ortak < Math.min(2, A.length, B.length)) return false;
  if (ortak >= 2) return true;
  if (A.every(x => B.some(y => yakinSozcuk(x, y))) && B.every(y => A.some(x => yakinSozcuk(x, y)))) return true; // "H. R. Lenormand" iki kez ayrı küme olmasın
  // yalnız soyad ortak: baş harfli biçim ("O. Pamuk") öteki tarafın bir adının baş harfiyle uyuşmalı
  const bas = (X, Y) => X.filter(x => x.length === 1).some(h => Y.some(y => y.length > 1 && y[0] === h));
  return bas(a, b) || bas(b, a);
}
// Oylama: yalnız başlığı aynen uyan (tamBaslik) ilanlar oy verir. Dönüş: [{ ad, oy, siteler: [...], tokenlar: [...] }] (çok oydan aza).
function yazarOyla(sonuclar) {
  const kumeler = [];
  for (const r of (sonuclar || [])) {
    if (!r) continue;
    for (const x of (r.ilgililer || [])) {
      if (!x) continue;
      const ad = yazarAdayiKartta(r.k && r.k.id, x.baslik, x.kart, x.yazarAlani);
      if (ad) x.yazarAday = ad;
      if (!ad || !x.tamBaslik) continue;
      const tk = yazarAdlari(ad);
      let km = kumeler.find(c => ayniYazar(c.tk, tk));
      if (!km) { km = { tk, formlar: new Map(), oy: 0, siteler: new Set(), tokenlar: new Set() }; kumeler.push(km); }
      km.oy++; km.siteler.add(r.k && r.k.id); tk.forEach(w => km.tokenlar.add(w));
      const f = km.formlar.get(sade(ad)) || { sayi: 0, ornek: ad };
      f.sayi++; if (ad !== ad.toLocaleUpperCase("tr") && f.ornek === f.ornek.toLocaleUpperCase("tr")) f.ornek = ad;
      km.formlar.set(sade(ad), f);
    }
  }
  return kumeler.map(c => { const fs = [...c.formlar.values()].sort((p, q) => q.sayi - p.sayi || q.ornek.length - p.ornek.length); return { ad: fs[0].ornek, oy: c.oy, siteler: [...c.siteler], tokenlar: [...c.tokenlar], tk: c.tk }; }).sort((p, q) => q.oy - p.oy);
}
// 22.18 · EK YAZAR OYU (Fatih onayı, 15-16 Kasım): Hepsiburada/Kitapseç/Trendyol/n11/Akakçe başlığındaki "Başlık - Yazar" deseni yazar adayı sayılır.
// İLKE: bu oylar AYRI bir alana (sonuclar.yazarOyuEk) yazılır; yazarOyla(), yazarsizDegerlendir(), derece, puan ve sıralama bu alanı HİÇ görmez.
// Yalnız rapor metninde "EK YAZAR ADAYLARI (yalnız bilgi)" satırı çıkar. Sebep: Nadir/Kitantik/Amazon/BKM erişilemese de adaylar kaybolmasın.
// Oy verme koşulu: başlığın yazarsız kısmı aranan adla AYNEN uyar (tamBaslik); yazar parçası yayınevi/dizi/baskı sözcüğü ya da sayı taşımaz.
let EK_SORGU = "", YIL_GORULEN = new Map(); // YIL_GORULEN: başlıklardaki yıl aralığı → görüldüğü siteler (H38, H39; her aramada sıfırlanır)
const EK_OY_SITELERI = new Set(["hepsiburada", "kitapsec", "trendyol", "n11", "akakce"]);
function yazarEkAdayi(baslik, sorgu) {
  const duz = String(baslik || "").normalize("NFC").replace(/[–—−]/g, "-").replace(/\s+/g, " ").trim();
  if (duz.length < 5) return "";
  const gecerli = ad => { // ad: yazarAdayiKartta ile temizlenmiş aday; ek olarak baskı notu / yayın sözcüğü ve yayınevi adı sözcüğü reddedilir
    if (!ad) return "";
    for (const t of yazarAdlari(ad)) if (BASKI_NOTU.has(t) || YAYIN_SOZCUKLERI.has(t) || YAYINEVI_ADLARI.has(t) || ADAY_YAYIN.has(t)) return "";
    return ad;
  };
  const parcalar = duz.split(" - ").map(p => p.trim()).filter(Boolean);
  if (parcalar.length >= 2) { // "Yapı Kredi Yayınları Kefaret - Ian McEwan", "Kefaret - Gaetan Soucy - Can Yayınları"
    if (!uyumBul(parcalar[0], sorgu, false).tamBaslik) return "";
    for (let i = 1; i < parcalar.length; i++) {
      const ad = gecerli(yazarAdayiKartta("ek", duz, "", parcalar[i]));
      if (ad) return ad;
    }
    return "";
  }
  // Ayraçsız (Kitapseç): "Kefaret Ian McEwan Yapı Kredi Yayınları" → başlık BAŞTA ve aranan adla tıpatıp aynı; ardından yazar; yayınevi eki varsa önündeki 2 sözcük atılır.
  const tk = duz.split(" ");
  const q = kelimeler(sorgu);
  if (!q.length || tk.length <= q.length) return "";
  const bas = kelimeler(tk.slice(0, q.length).join(" "));
  if (bas.length !== q.length || bas.some((w, i) => w !== q[i])) return "";
  let rest = tk.slice(q.length);
  const yi = rest.findIndex(w => YAYINEVI_SON.has(sade(w)));
  if (yi >= 0) { // yayınevi eki: önündeki BİLİNEN yayınevi sözcükleri (en çok 2) atılır; bilinen yoksa 2 sözcük atılır (yanlış aday yerine adayı kaçırmak yeğdir)
    const bilinen = w => YAYIN_SOZCUKLERI.has(sade(w)) || YAYINEVI_ADLARI.has(sade(w));
    let k = 0; while (k < 2 && yi - 1 - k >= 0 && bilinen(rest[yi - 1 - k])) k++;
    const at = k > 0 ? k : 2;
    if (yi < at) return "";
    rest = rest.slice(0, yi - at);
  }
  return gecerli(yazarAdayiKartta("ek", duz, "", rest.join(" ")));
}
function yazarOyuEkHesapla(sonuclar, sorgu, anaListe) {
  if (AKTIF_YAZAR) return [];
  const kumeler = [];
  for (const r of (sonuclar || [])) {
    if (!r || !r.k || !EK_OY_SITELERI.has(r.k.id)) continue;
    for (const x of (r.ilgililer || [])) {
      if (!x) continue;
      const ad = yazarEkAdayi(x.baslik, sorgu);
      if (!ad) continue;
      const tk = yazarAdlari(ad);
      let km = kumeler.find(c => ayniYazar(c.tk, tk));
      if (!km) { km = { tk, ad, oy: 0, siteler: new Set() }; kumeler.push(km); }
      km.oy++; km.siteler.add(r.k.id);
      const bu = x => (x === x.toLocaleUpperCase("tr") ? 0 : 1000) + (x.match(/\p{Lu}/gu) || []).length; // 22.19: BÜYÜK HARFLİ olmayan ve en çok büyük harfi olan yazım ("Ian McEwan" > "Ian Mcewan")
      if (sade(ad) === sade(km.ad) && bu(ad) > bu(km.ad)) km.ad = ad; // yalnız AYNI adın farklı yazımları arasında (uzun/kısa ad karışmasın)
    }
  }
  // 22.19: ana listede karşılığı varsa onun yazımı kullanılır
  return kumeler.map(c => { const ana = (anaListe || []).find(a => ayniYazar(a.tk, c.tk)); return { ad: ana ? ana.ad : c.ad, tk: c.tk, oy: c.oy, siteler: [...c.siteler], ana: ana ? ana.ad + " " + ana.oy : "" }; }).sort((p, q) => q.oy - p.oy);
}
// Yaygın yayınevi adı sözcükleri: başlığa yayınevi karışmışsa ("… Oğuz Atay İLETİŞİM YA") fazla sözcük sayılmaz (yalnız ceza vermemek yönünde).
const YAYINEVI_ADLARI = new Set(["iletisim", "can", "everest", "dogan", "remzi", "inkilap", "metis", "timas", "oglak", "ithaki", "jaguar", "epsilon", "destek", "sia", "cem", "ozgur", "atlas",
  "varlik", "ayrinti", "hayy", "notos", "nobel", "pegasus", "april", "artemis", "yky", "ya", "yay", "yayin", "yayinl", "yayinla", "yayinlar", "ketebe", "dergah", "tudem", "kabalci"]);
function yazarsizDegerlendir(sonuclar) {
  if (AKTIF_YAZAR) return;
  const km = yazarOyla(sonuclar);
  try { sonuclar.yazarOyu = km; } catch (e) { }
  try { sonuclar.yazarOyuEk = yazarOyuEkHesapla(sonuclar, sonuclar.sorgu || EK_SORGU, km); } catch (e) { } // 22.18: yalnız rapor bilgisi; aşağıdaki karar kodu bunu kullanmaz
  if (!km.length || !(km[0].oy >= 3 || (km[0].oy >= 2 && km[0].siteler.length >= 2))) return;
  // 22.12 (bağımsız denetim sonrası): [C] YALNIZ iki durumda verilir (gerçek baskıyı haksız cezalandırmamak için):
  //  (a) aranan addan ÖNCE gelen ve hiçbir yazar adayı/yayınevi adıyla (yazım toleransıyla) açıklanmayan sözcük var ("Aşka Tutunamayanlar", "Yemin Adak Kefaret", "Türk Hukukunda Suç ve Ceza");
  //  (b) ilanın kendi kart yazarı okunmuş ve ≥2 oylu yazar adaylarının hiçbiriyle uyuşmuyor.
  // Alt başlık, baskı notu, seri adı, çevirmen (aranan addan SONRA gelen fazla sözcükler) ceza almaz. Yazar adayı kümesi 1 oylu olsa da sözcükleri "açıklanmış" sayılır.
  const aciklanan = new Set();
  km.forEach(c => c.tokenlar.forEach(w => aciklanan.add(w)));
  const aciklamis = w => w.length <= 2 || YAYINEVI_ADLARI.has(w) || aciklanan.has(w) || (w.length >= 4 && [...aciklanan].some(t => t.length >= 4 && birFark(w, t))) || (w.length >= 6 && [...aciklanan].some(t => t.length >= 6 && birFark2(w, t)));
  const guclu = km.filter(c => c.oy >= 2);
  for (const r of sonuclar) {
    if (!r) continue;
    for (const x of (r.ilgililer || []).concat(r.takimlar || [])) {
      if (!x || x.derece !== "-" || x.tamBaslik) continue;
      const once = (x.fazlaOnce || []).filter(w => !aciklamis(w));
      let c = once.length > 0;
      if (!c && x.yazarAday && guclu.length) { const tk = yazarAdlari(x.yazarAday); c = !guclu.some(g => ayniYazar(g.tk, tk)) && !tk.every(w => aciklanan.has(w)); }
      if (c && typeof x.puan === "number") { x.derece = "C"; x.puan += 2; x.yazarsizC = true; }
    }
    if (r.ilgililer) r.ilgililer.sort(ilanSira);
  }
}

// 22.35 (K11) · ISBN KANITI: aynı ISBN'i taşıyan ilanlardan biri girilen yazarla kanıtlıysa (kartta ya da adreste), yazarı okunamayan öteki ilan da
// o kitaptır (iPad 22.34 Kefaret: Pazarama 312,17 TL adresinde 9789750843587; Amazon McEwan ilanı dp/9750843584 = aynı ISBN). Yalnız yazar girilmişse.
// Kanıt yalnız ADRESTEKİ ya da kart yazısındaki ISBN'dir (13 hane 978/979; Amazon /dp/ 10 hane 13'e çevrilir); tahmin yok.
function isbnler(x) {
  const t = String((x && x.href) || "") + " " + String((x && x.kart) || "");
  const out = new Set((t.match(/97[89]\d{10}/g) || []));
  const d = String((x && x.href) || "").match(/\/dp\/(\d{9}[\dX])(?![\dX])/i);
  if (d) { const b = "978" + d[1].slice(0, 9); let t2 = 0; for (let i = 0; i < 12; i++) t2 += Number(b[i]) * (i % 2 ? 3 : 1); out.add(b + ((10 - t2 % 10) % 10)); }
  return [...out];
}
function isbnKaniti(sonuclar) {
  if (!AKTIF_YAZAR) return;
  const kanitli = new Set();
  for (const r of sonuclar || []) for (const x of ((r && r.ilgililer) || [])) if (x.yazarKartta) isbnler(x).forEach(i => kanitli.add(i));
  if (!kanitli.size) return;
  for (const r of sonuclar || []) {
    if (!r) continue;
    let degisti = false;
    for (const x of (r.ilgililer || [])) {
      if (x.yazarKartta) continue;
      const i = isbnler(x).find(v => kanitli.has(v));
      if (!i) continue;
      x.yazarKartta = true; x.yazarKanit = "ISBN " + i + " (yazarı kanıtlı ilanla aynı)";
      if (x.derece === "B") { x.derece = "A"; x.puan -= 1; }
      degisti = true;
    }
    const geri = (r.baskaOlabilir || []).filter(x => isbnler(x).some(v => kanitli.has(v)));
    if (geri.length) {
      geri.forEach(x => { x.yazarKanit = "ISBN (yazarı kanıtlı ilanla aynı); önceki şüphe: " + x.baskaNeden; x.yazarKartta = true; });
      r.baskaOlabilir = r.baskaOlabilir.filter(x => geri.indexOf(x) < 0);
      r.ilgililer = r.ilgililer.concat(geri);
      degisti = true;
    }
    if (degisti) r.ilgililer.sort((a, b) => a.puan - b.puan || a.fiyat - b.fiyat);
  }
}

// 22.25 · Arama başında internet yoksa: siteler açılmaz; her site ÇALIŞMADI + BAĞLANTI olarak döner. Tek bir sitenin adresi kısa bir teşhis
// için denenir (iPad'de sayfa açılamayınca ne olduğu bilinmiyordu: reddediyor mu, askıda mı kalıyor?).
// 23.6 (H30) · YABANCI DİLDE BASKI İŞARETİNİ TAŞIMA. Neden [KANITLI gerçek sayfa 26.12.2026]: «1984» aramasında ilk 5'te Trendyol 83,00 (TGR, Almanca) ve Hepsiburada 87,25 (NS Press, İngilizce) vardı; aynı baskılar
// BKM'de «1984 - Almanca», «1984 - İngilizce» diye ayrılıyordu. İşaret yalnız (1) ilanın kendi ürün sayfasındaki dil satırıyla, (2) AYNI ISBN ile, (3) aynı yayınevi VE aynı sayfa sayısıyla taşınır. Aynı ISBN'in kitapçı sayfası
// «Türkçe» diyorsa taşınmaz. İlan gizlenmez, [başka dil] olarak 2 puan aşağı iner. Aranan adda dil yazıyorsa uygulanmaz.
const LISTE_DILI = { english: "ingilizce", ingilizce: "ingilizce", german: "almanca", almanca: "almanca", french: "fransizca", fransizca: "fransizca", russian: "rusca", rusca: "rusca", arabic: "arapca", arapca: "arapca", spanish: "ispanyolca", ispanyolca: "ispanyolca", italian: "italyanca", italyanca: "italyanca" };
const DIL_YAZI = { ingilizce: "İngilizce", almanca: "Almanca", fransizca: "Fransızca", rusca: "Rusça", arapca: "Arapça", ispanyolca: "İspanyolca", italyanca: "İtalyanca", farsca: "Farsça", kurtce: "Kürtçe", osmanlica: "Osmanlıca" };
function dilIsaretle(x, dil, neden) { x.baskaDil = true; x.puan += 2; x.dilNeden = (DIL_YAZI[dil] || dil || "başka dil") + " baskı (" + neden + ")"; }
function ilanIsbnleri(x) { return [...new Set(isbnler({ href: x.href, kart: String(x.kart || "") + " " + String(x.baslik || "") }).concat(x.isbnSayfa ? [x.isbnSayfa] : [], x.listeIsbn ? [x.listeIsbn] : []))]; }
// İlanın yayınevi adının ayırt edici sözleri: sitenin ayrı yayınevi bilgisi (BKM kodu, Trendyol marka kutusu), yoksa başlıkta kalan ayırt edici sözler
function yayineviSozleri(x, sorgu) { const ad = x.yayinevi || x.marka || ""; const l = ad ? kelimeler(ad).filter(w => !TASI_EK.has(w) && w !== "dagitim") : baskiImzasi(x.baslik, sorgu).cekirdek; return l.length ? l : baskiImzasi(x.baslik, sorgu).cekirdek; }
function dilTasi(sonuclar) {
  const sorgu = sonuclar.sorgu || EK_SORGU || ""; if (DIL_KALIBI.test(" " + kelimeler(sorgu).join(" ") + " ")) return false;
  const hepsi = []; (sonuclar || []).forEach(r => { if (r && r.k) ["ilgililer", "takimlar", "baskaOlabilir"].forEach(a => (r[a] || []).forEach(x => hepsi.push({ r, x, asil: a === "ilgililer" }))); });
  const dilAdi = x => (" " + kelimeler(x.baslik).join(" ") + " ").match(DIL_KALIBI), degisen = new Set();
  hepsi.forEach(t => { const d = sade(t.x.sayfaDil || ""); if (t.asil && d && d !== "turkce" && d !== "osmanlica" && !t.x.baskaDil) { dilIsaretle(t.x, d, "ürün sayfasındaki dil satırı"); degisen.add(t.r); } });
  const kaynak = hepsi.filter(t => t.x.baskaDil && !(t.x.dilNeden && t.x.dilTasindi)).map(t => ({ t, i: ilanIsbnleri(t.x), y: yayineviSozleri(t.x, sorgu).filter(w => !DIL_KALIBI.test(" " + w + " ")), n: t.x.sayfaSayisi || t.x.listeSayfa || t.x.kodSayfa || 0, dil: (dilAdi(t.x) || [])[1] || sade(String(t.x.dilNeden || "").split(" ")[0]) }));
  if (kaynak.length) hepsi.forEach(t => {
    if (!t.asil || t.x.baskaDil || sade(t.x.sayfaDil || "") === "turkce" && SAYFA_KATALOG.has(t.r.k.id)) return;
    const is = ilanIsbnleri(t.x), n = t.x.sayfaSayisi || t.x.listeSayfa || t.x.kodSayfa || 0;
    const turkce = i => hepsi.some(u => sade(u.x.sayfaDil || "") === "turkce" && SAYFA_KATALOG.has(u.r.k.id) && ilanIsbnleri(u.x).includes(i));
    let k = is.length === 1 && !turkce(is[0]) ? kaynak.find(z => z.i.length === 1 && z.i[0] === is[0]) : null, neden = k ? "aynı ISBN " + is[0] : "";
    // 23.6 2. tur (denetçi 2 B4): sitenin kodu ya da ürün sayfası «Türkçe» diyorsa yayınevi + sayfa yolu çalışmaz (aynı yayınevinin Türkçe ve İngilizce Küçük Prens'i 96 sayfa); yalnız aynı ISBN taşır
    if (!k && n && !/^(?:turkce|turkish|tr)$/.test(sade(t.x.listeDil || "")) && sade(t.x.sayfaDil || "") !== "turkce") { const y = new Set(yayineviSozleri(t.x, sorgu)); k = kaynak.find(z => z.n === n && z.y.length && z.y.every(w => y.has(w)) && !(is.length && z.i.length && !z.i.includes(is[0]))); if (k) neden = "aynı yayınevi ve " + n + " sayfa"; }
    if (k) { dilIsaretle(t.x, k.dil, neden + ": " + k.t.r.k.ad + " «" + kes(k.t.x.baslik, 40) + "»"); t.x.dilTasindi = true; degisen.add(t.r); }
  });
  degisen.forEach(r => r.ilgililer.sort(ilanSira));
  return degisen.size > 0;
}
// 23.6 (H35) · İLAN SIRASI tek yerde: puan, sonra fiyat. Puanı eşit [C] ilanlarda yazarı kanıtlı olan öne geçer: aranan yazarın toplu cildi, başka yazarın aynı adlı kitabıyla yalnız fiyata göre yarışmasın. Puanlar değişmedi.
// Yalnız o aramada aynı adlı başka yazarın kitabı en az iki sitede görüldüyse (baskaYazarBaslik) uygulanır; öteki aramalarda sıra 23.5'teki gibidir.
let AYNI_ADLI_BASKA = false;
function ilanSira(a, b) { return a.puan - b.puan || (AYNI_ADLI_BASKA && AKTIF_YAZAR && a.derece === "C" && b.derece === "C" ? (b.yazarKartta ? 1 : 0) - (a.yazarKartta ? 1 : 0) : 0) || a.fiyat - b.fiyat; }
// 23.6 (H35) · KİTABIN TAM ADI. Aranan ad en az üç sözcükse ve aranan yazarın kanıtlı ilanlarında adın hemen önünde AYNI söz öbeği (2–4 sözcük, arada ayraç yok) en az 3 ilanda ve 2 sitede geçiyorsa bu, kitabın tam adıdır
// («Simavne Kadısı Oğlu Şeyh Bedreddin Destanı»); fazla söz sayılmaz. Neden [KANITLI iPad 26.12.2026]: Nadir 125,00 ve Kitantik 254,25 / 300,00 [C] kalıyor, Kitantik'in en ucuzu 450,00 yazıyordu.
// İki sözcüklü ve daha kısa adda uygulanmaz («Son Şiirler» ↔ «Bütün Seçme Son Şiirler» ayrı kitap olabilir); yazarı okunamayan ilan (Kitapyurdu) «başka kitap»tan geri döner ama [B] kalır.
function tamAdOneki(baslik, sorgu) { // «NÂZIM HİKMET - SİMAVNE KADISI OĞLU ŞEYH BEDREDDİN DESTANI (…)» → "simavne kadisi oglu"
  const q = kelimeler(sorgu), yz = new Set(kelimeler(AKTIF_YAZAR)); if (q.length < 3) return "";
  for (const p of String(baslik || "").split(/\s[-–—]\s|[–—:;,\/|+&()\[\]*"]|\s-|-\s/)) {
    const t = kelimeler(p); let i = 0; while (i + q.length <= t.length && !q.every((w, j) => sozEsit(w, t[i + j]))) i++;
    if (i + q.length > t.length) continue;
    const on = t.slice(0, i).filter(w => !yz.has(w));
    if (on.length < 2 || on.length > 4 || on.some(w => /\d/.test(w) || onekEkMi(w) || ONEK_BAGLAC.has(w) || DIZI_BASI.has(w) || TASI_GENEL.has(w) || TASI_BASKI.has(w) || YAYIN_SOZCUKLERI.has(w) || YAYINEVI_ADLARI.has(w))) continue;
    return on.join(" ");
  }
  return "";
}
function tamAdUygula(sonuclar, sorgu) {
  if (!AKTIF_YAZAR || ARANAN_TAKIM || kelimeler(sorgu).length < 3) return;
  const say = new Map(); // önek → { n, site }
  for (const r of sonuclar || []) if (r && r.k) (r.ilgililer || []).forEach(x => { if (!x.yazarKartta) return; const o = tamAdOneki(x.baslik, sorgu); if (!o) return; const c = say.get(o) || { n: 0, site: new Set() }; c.n++; c.site.add(r.k.id); say.set(o, c); });
  const tam = [...say].filter(([, c]) => c.n >= 3 && c.site.size >= 2).map(([o]) => o); if (!tam.length) return;
  for (const r of sonuclar) {
    if (!r || !r.k) continue; let degisti = false;
    const duzelt2 = x => { // önek düşülünce uyum yeniden ölçülür; sonradan eklenen puanlar (fiyat şüphesi …) korunur
      const o = tamAdOneki(x.baslik, sorgu); if (!o || !tam.includes(o)) return false;
      let b = String(x.baslik); o.split(" ").forEach(w => { b = b.split(/(\s+)/).filter(p => kelimeler(p).join("") !== w).join(""); });
      const sahaf = r.k.tur === "sahaf", e = uyumBul(x.onek && x.onek.tur === "guclu" ? x.onek.kalan : x.baslik, sorgu, x.yazarKartta, false, sahaf), y = uyumBul(b, sorgu, x.yazarKartta, false, sahaf);
      if (y.puan >= e.puan) return false;
      const p = x.puan + y.puan - e.puan; Object.assign(x, y, { puan: p, tamAd: o }); return true;
    };
    (r.ilgililer || []).forEach(x => { if (x.derece === "C" && duzelt2(x)) degisti = true; });
    const geri = (r.baskaOlabilir || []).filter(x => !x.baskaYazar && !x.baskaCilt && !x.baglacYazar && /^başlık farklı: addan önce/.test(x.baskaNeden || "") && duzelt2(x));
    if (geri.length) { r.baskaOlabilir = r.baskaOlabilir.filter(x => !geri.includes(x)); r.ilgililer = r.ilgililer.concat(geri); degisti = true; }
    if (degisti) r.ilgililer.sort(ilanSira);
  }
}
// 23.6 (H19) · BAŞLIKTAKİ BAŞKA YAZAR. «Şeyh Bedreddin Destanı - Zeki Büyüktanır» (Trendyol, Hepsiburada, Akakçe) Nâzım Hikmet aranırken ilk 5'in beşiydi [KANITLI iPad ve gerçek sayfa 26.12.2026]; başlıktaki yazar yalnız
// yazarsız aramada bilgi olarak okunuyordu (22.18, yazarEkAdayi; Kural 9). Başlık tek başına YETMEZ («Nutuk - Altın Kitaplar», çevirmen adı): ad, (1) başka bir ilanda yazar olarak okunmuş (ayrı alan, kart yazısı, ürün sayfası)
// ya da en az iki sitede aynı biçimde yazılmış olmalı; (2) hiçbir ilanda aranan yazarla birlikte (çevirmen, hazırlayan) ya da «Yayınları» önünde (yayınevi) geçmemeli. Kuşkuda ilan taşınmaz, eskisi gibi [C] kalır.
// Taşınan ilan gizlenmez: «başka kitap olabilir»de nedeniyle durur. Yazarı ürün sayfasında okunmuş ilan (eskiden yalnız 3 puan aşağı) da aynı ad ikinci bir sitede görülüyorsa taşınır; tek başına kalıp en ucuz olmasın.
function baskaYazarBaslik(sonuclar, sorgu) {
  AYNI_ADLI_BASKA = false; if (!AKTIF_YAZAR) return;
  const hepsi = []; (sonuclar || []).forEach(r => { if (r && r.k) ["ilgililer", "takimlar", "baskaOlabilir"].forEach(a => (r[a] || []).forEach(x => hepsi.push({ r, x, a }))); });
  const ekli = [], birlikte = []; // yayınevi ekinden hemen önceki söz öbekleri · aranan yazarın ilanlarındaki sözler
  hepsi.forEach(({ x }) => { [x.baslik, x.kart || "", x.marka || ""].forEach(m => { const t = kelimeler(m); t.forEach((w, i) => { if (i && onekEkMi(w)) ekli.push(" " + t.slice(Math.max(0, i - 4), i).join(" ")); }); }); if (x.yazarKartta) birlikte.push(new Set(yazarAdlari(x.baslik + " " + (x.kart || "")))); });
  const aday = x => {
    if (x.yazarKartta || !(x.fazlaHepsi || []).length) return "";
    const b = String(x.onek && x.onek.kalan ? x.onek.kalan : x.baslik).replace(/[(\[]?(?<!\d)\d{8,13}(?!\d)[)\]]?/g, " ").replace(/\s+\/\s+/g, " - ").replace(/\s+/g, " ").replace(/[\s\-\/]+$/, "").trim();
    const g = baskaYazarKarari(yazarEkAdayi(b, sorgu)), t = yazarAdlari(g);
    if (t.length < 2 || t.length > 4 || t.some(w => TASI_GENEL.has(w) || TASI_BASKI.has(w) || SET_BASKI_SOZU.has(w) || w === "icin")) return "";
    if (ekli.some(e => e.endsWith(" " + t.join(" "))) || birlikte.some(s => t.every(w => s.has(w)))) return "";
    return g;
  };
  const kume = []; const ekle = (ad, r, x, tur) => { const tk = yazarAdlari(ad); if (tk.length < 2) return; let c = kume.find(k => ayniYazar(k.tk, tk)); if (!c) { c = { tk, ad, okunan: [], site: new Set(), l: [] }; kume.push(c); } c.site.add(r.k.id); if (tur === "okunan") c.okunan.push(r.k.ad); c.l.push({ r, x, tur }); };
  hepsi.forEach(({ r, x, a }) => { if (x.baskaYazar) { if (!x.adEksik && (x.fazlaHepsi || []).every(w => yazarAdlari(x.baskaYazar).includes(w))) ekle(x.baskaYazar, r, a === "ilgililer" ? x : null, "okunan"); } else if (a === "ilgililer") { const g = aday(x); if (g) ekle(g, r, x, "baslik"); } });
  const degisen = new Set();
  if (kume.some(c => c.site.size >= 2)) { AYNI_ADLI_BASKA = true; sonuclar.forEach(r => { if (r && r.ilgililer) r.ilgililer.sort(ilanSira); }); }
  kume.forEach(c => {
    if (c.site.size < 2) return; // tek sitede görülen ad: kuşku, taşınmaz
    // 23.6 2. tur (denetçi 1 B3): iki sitede aynı ek, yazar olduğunu kanıtlamaz («Suç ve Ceza - Mazlum Beyhan» çevirmen, «Kırmızı Kedi» eksiz yayınevi, «Az Kullanılmış»); ad bu aramada en az bir yerde YAZAR olarak okunmadıysa ilan [C] kalır, taşınmaz
    if (!c.okunan.length) return;
    c.l.forEach(({ r, x, tur }) => { if (!x || !r.ilgililer.includes(x)) return; x.baskaYazar = x.baskaYazar || c.ad.slice(0, 40);
      x.baskaNeden = "başka yazar: " + x.baskaYazar + (tur === "okunan" ? " (" + (x.baskaYazarKaynak || "kart yazısı") + ")" : " (başlıkta; " + "yazar olarak okunduğu yer: " + c.okunan[0] + ")");
      r.ilgililer = r.ilgililer.filter(y => y !== x); r.baskaOlabilir = (r.baskaOlabilir || []).concat(x).sort((a, b) => a.fiyat - b.fiyat); degisen.add(r); });
  });
  return degisen.size;
}
// 23.6 (H29) · «AD + Kitabı» BAŞKA BİR KİTAP OLABİLİR. Neden [KANITLI gerçek sayfa 26.12.2026]: «Gece» (Bilge Karasu) aramasında en üstte n11 250,43 TL «Gece Kitabı» vardı; Tuncer Erdem'in Gece'yi resimlediği 136 sayfalık ayrı kitap.
// Başlığa bakarak ayrılamaz: pazar yerinde satıcı doğru kitabın adına da «kitabı» ekliyor («Sefiller kitabı / Victor Hugo»). Bu yüzden KANIT aranır: (1) aynı başlık bir sitede başka yazarla kayıtlı, ya da
// (2) en az iki kitapçı sitesinde bu başlık var ve en az birinde aranan ad AYRICA satılıyor. Kanıt varsa başlığı tam bu olan ilan [C] olur (+2), gizlenmez. Kişi ilanı (Letgo) ve küçük harfli «kitabı» (satıcı eki) dışarıda kalır.
function adKitabiAyir(sonuclar) {
  if (!AKTIF_YAZAR) return;
  const ek = x => !x.adEksik && (x.fazlaHepsi || []).length === 1 && x.fazlaHepsi[0] === "kitabi" && /(^|[^\p{L}])K[İIiı]TAB[Iİ](?![\p{L}])|(^|[^\p{L}])Kitab[ıi](?![\p{L}])/u.test(String(x.baslik || "")), hedef = [], kat = new Set(); let baska = "", ikisi = false;
  for (const r of sonuclar || []) {
    if (!r || !r.k || r.k.tur === "ikinciel") continue;
    [].concat(r.ilgililer || [], r.baskaOlabilir || []).forEach(x => { if (!ek(x)) return; if (x.baskaYazar) { if (!r.k.markaOnde) baska = baska || x.baskaYazar + " · " + r.k.ad; } else if ((r.ilgililer || []).includes(x)) hedef.push({ r, x }); if (SAYFA_KATALOG.has(r.k.id)) { kat.add(r.k.id); if ((r.ilgililer || []).some(y => !y.adEksik && !(y.fazlaHepsi || []).length)) ikisi = true; } });
  }
  if (!baska && !(kat.size >= 2 && ikisi)) return;
  const degisen = new Set();
  hedef.forEach(({ r, x }) => { if (x.derece === "C" || x.adKitabi) return; x.adKitabi = baska || kat.size + " kitapçı sitesinde ayrı ürün"; x.puan += x.derece === "A" ? 2 : 1; x.derece = "C"; degisen.add(r); });
  degisen.forEach(r => r.ilgililer.sort(ilanSira));
}
async function cevrimdisiTeshis(adres) {
  let wv = null, sonuc = "", metin = "";
  const bas = Date.now();
  try {
    wv = T.yeni();
    sonuc = await Promise.race([
      Promise.resolve().then(() => wv.ac(adres)).then(() => "sayfa açılışı hatasız bitti (reddetmedi)", e => "sayfa açılışı reddetti: " + String(e).slice(0, 140)),
      bekle(10000).then(() => "sayfa açılışı 10 sn içinde bitmedi (askıda kaldı)")]);
    const t = await Promise.race([
      Promise.resolve().then(() => wv.calistir("(function(){try{return (document.title||'')+' | '+location.href+' | '+String((document.body&&document.body.innerText)||'').replace(/\\s+/g,' ').slice(0,120);}catch(e){return 'okuma hatası: '+e;}})()")),
      bekle(3000).then(() => "(sayfa okuma 3 sn içinde bitmedi)")]);
    metin = String(t).slice(0, 220);
  } catch (e) { metin = metin || ("okuma hatası: " + String(e).slice(0, 100)); }
  try { if (wv) wv.kapat(); } catch (e) { }
  return (sonuc || "teşhis yapılamadı") + " · " + Math.round((Date.now() - bas)) + " ms · sayfada: " + (metin || "-");
}
async function cevrimdisiSonuc(sorgu, siteler, secenek, y1, y2) {
  const yaz = y => ({ durum: String(y.durum || "bilinmiyor"), ms: (typeof y.ms === "number" ? y.ms : null), ayrinti: String(y.ayrinti || "").slice(0, 160) });
  let teshis = "";
  try { const k0 = siteler[0]; if (k0 && k0.url && k0.url[0]) teshis = await cevrimdisiTeshis(adresYap(k0.url[0], sorgu)); } catch (e) { teshis = "teşhis hatası: " + String(e).slice(0, 80); }
  const sonuclar = siteler.map(k => {
    const r = yeniSonuc(k);
    r.baglanti = yaz(y2);
    r.baglantiSorunu = "arama başında internet yoktu (iki yoklama 3 sn arayla, iki adres de açılmadı); site açılmadı";
    if (secenek.bildir) { try { secenek.bildir(r); } catch (e) { } }
    return r;
  });
  try { sonuclar.sorgu = sorgu; sonuclar.cevrimdisi = { teshis, ikinci: yaz(y2) }; sonuclar.baglantiBasta = yaz(y1); } catch (e) { }
  return sonuclar;
}

// 23.4 (Ana 110; KARAR.K8) · YARIM KALAN SİTEYİ ARAMA SONUNDA BİR KEZ YENİDEN DENEME. En çok 2 site, birlikte, site başına en çok 45 sn. Kapatmak: KARAR.K8 = false.
// Yer: bütün siteler bitince, ISBN/yazar/fiyat/kısaltma/stok denetimlerinden ÖNCE; yeni sonuç da hepsinden geçer. Gerekçe ve sayım: belgeler/ajan-raporlari/234-k8.md, araclar/ana112-k8-say.js.
const K8_SURE = 45, K8_EN_COK = 2, K8_HARIC = ["nadir", "kitantik"];
const K8_ROBOT = /^\s*(?:[^|]{1,30}\|\s*)?(?:güvenlik|robot|captcha|just a moment|bir dakika lütfen|attention required)[^|]{0,20}$/i; // sayfa başlığının bir parçası bütünüyle bu sözlerden oluşuyorsa
// Yarım mı? Dönüş: null (yarım değil) ya da { oncelik, neden, haric }; haric doluysa yarımdır ama denenmez. Öncelik küçük olan önce denenir.
// Çok sayfası okunmuşken süresi dolan site yarım SAYILMAZ: 45 sn'de 90 sn'dekinden çok okunamaz (iPad 23.2 Nutuk: Hepsiburada 108 / 994, 3 sayfa).
function k8Yarim(r) {
  if (!r || !r.k) return null;
  const rk = renk(r), ilan = (r.ilgililer || []).length + (r.takimlar || []).length;
  let y = null;
  if (!ilan && (rk === "kirmizi" || rk === "yavas" || rk === "hata")) y = { oncelik: 0, neden: rk === "yavas" ? "süre doldu, ilan yok" : rk === "hata" ? "site hata verdi" : "sayfa yüklenmedi ya da yanıt vermedi" };
  else if (genisEksik(r) || (r.yokDarBilinmez && !ilan)) y = { oncelik: 1, neden: "geniş arama yüklenmedi" };
  else if ((r.kapsamSayfa || 1) <= 1 && !kapsamTamMi(r) && r.yavas && !r.kapsamNeden) y = { oncelik: 2, neden: "1. sayfada süre doldu" };
  else if ((r.kapsamSayfa || 1) <= 1 && !kapsamTamMi(r) && yarimIndi(r) && !(r.sonucSayisi > 0 && anaOkunan(r) >= r.sonucSayisi && !r.sonucEnAz)) y = { oncelik: 2, neden: "1. sayfa yarım indi" };
  if (!y) return null;
  const iz = [r.kapsamNeden].concat(r.gezi || [], r.hataDeneme || [], (r.stokKontrol || []).map(x => x && x.neden)).join(" ");
  y.haric = K8_HARIC.indexOf(r.k.id) >= 0 ? "bu siteye fazladan istek atılmaz" : r.k.acik === false ? "kapalı site" :
    r.engel || r.k8Engel || /ENGEL|güvenlik sayfası/.test(iz) || K8_ROBOT.test(String(r.baslik || (r.ozet && r.ozet.title) || "")) ? "engel ya da robot sayfası gösterdi" :
    r.baglantiSorunu ? "internet kesikti" : r.siteHata || r.bosDenendi ? "site arama sırasında zaten bir kez yeniden denendi" : yapiSuphesi(r) ? "sayfa açıldı ama okunamadı (site düzeni değişmiş olabilir)" : ""; // Kural 13: site hatası bir kez yeniden denenir; ikinci kez denenmez
  return y;
}
// Durum sırası: bilinmiyor (0) < sitede yok / stokta yok (1) < kısmen (2) < çalıştı (3)
function k8Durum(r) {
  const rk = renk(r);
  if (rk === "kirmizi" || rk === "yavas" || rk === "hata" || genisEksik(r) || r.yokDarBilinmez) return 0;
  if (rk === "sari") return (r.ilgililer || []).length || (r.takimlar || []).length || (r.fiyatsizVar || []).length || (r.fiyatsizBelirsiz || []).length || r.suphelSayisi ? 2 : 0; // ilansız KISMEN: site daha çok sonuç yazıyor, kitabın olup olmadığı bilinmiyor
  return rk === "yesil" ? 3 : 1;
}
// Eski sonuçta olup yenide olmayan ilan sayısı. Fiyatı, satıcısı ya da kondisyonu farklı olan AYRI ilandır (Kural 30); aynı anahtarlı iki ilan iki kez sayılır.
function k8Kayip(eski, yeni) {
  const anah = x => (x.linksiz || !x.href ? sade(x.baslik) : urunAnahtari({ href: String(x.href).split("#urun-")[1] ? x.href : String(x.href).split("#")[0] })) + "|" + x.fiyat + "|" + (x.satici || "") + "|" + (x.kondisyon || "");
  const kalan = (a, b) => { const m = new Map(); (b || []).forEach(x => m.set(anah(x), (m.get(anah(x)) || 0) + 1)); return (a || []).filter(x => { const n = m.get(anah(x)) || 0; if (n) m.set(anah(x), n - 1); return !n; }).length; };
  const fsz = r => (r.fiyatsizVar || []).length + (r.fiyatsizBelirsiz || []).length; // fiyatı okunamayan kart yenide fiyatıyla gelmişse kayıp değildir
  return kalan(eski.ilgililer, yeni.ilgililer) + kalan(eski.takimlar, yeni.takimlar) + kalan(eski.baskaOlabilir, [].concat(yeni.baskaOlabilir || [], yeni.ilgililer || [])) + Math.max(0, fsz(eski) - fsz(yeni) - Math.max(0, (yeni.ilgililer || []).length - (eski.ilgililer || []).length));
}
// Yeni sonuç geçer mi? "" = geçer; doluysa eski sonucun kalma nedeni.
function k8Kalma(eski, yeni) {
  if (yeni.engel || yeni.k8Engel || /ENGEL/.test([yeni.kapsamNeden].concat(yeni.gezi || []).join(" "))) return "site engel gösterdi";
  if (yeni.siteHata) return "site hata verdi";
  const e = (eski.ilgililer || []).length, y = (yeni.ilgililer || []).length, kayip = k8Kayip(eski, yeni), de = k8Durum(eski), dy = k8Durum(yeni);
  if (y < e || kayip) return "eski sonuçtaki " + Math.max(kayip, e - y) + " ilan yenide yok";
  if (gorunenler(yeni).length < gorunenler(eski).length || dy < de) return "durumu daha kötü";
  return y > e || dy > de || (!yeni.yavas && !k8Yarim(yeni) && dy >= de) ? "" : "daha iyi değil";
}
// sonuclar dizisini yerinde günceller. secenek.bildir İKİNCİ KEZ ÇAĞRILMAZ: "her site bir kez bildirilir" güvencesi sürer (gelen sonucu listeye ekleyen arayüz siteyi iki kez gösterirdi);
// arayüz son listeyi zaten siteleriSina'nın dönüşünden alır (yazar, fiyat, kısaltma ve stok düzeltmeleri de yalnız oradadır).
async function k8YenidenDene(sonuclar, sorgu) {
  const k8 = sonuclar.k8 = { sn: 0, siteler: [], haric: [], atlama: "" };
  const yarim = sonuclar.map((r, i) => ({ r, i, y: k8Yarim(r) })).filter(z => z.y);
  yarim.filter(z => z.y.haric).forEach(z => k8.haric.push(z.r.k.ad + " (" + z.y.haric + ")"));
  const aday = yarim.filter(z => !z.y.haric).sort((a, b) => a.y.oncelik - b.y.oncelik || (a.r.sure || 0) - (b.r.sure || 0) || a.i - b.i);
  if (!aday.length) return;
  if (baglantiOzeti(sonuclar).yavasUyari) { k8.atlama = "internet yavaş; yarım kalan: " + aday.map(z => z.r.k.ad).join(", "); return; }
  const kok = z => ((String(z.r.k.ana || (z.r.k.url || [])[0] || z.r.k.id).match(/^https?:\/\/([^\/?#]+)/) || [])[1] || z.r.k.id).split(".").slice(-3).join(".").replace(/^www\./, ""), sec = [];
  for (const z of aday) if (sec.length < K8_EN_COK && !sec.some(s => kok(s) === kok(z))) sec.push(z); // aynı sunucudaki iki site birlikte denenmez
  k8.kalan = aday.filter(z => sec.indexOf(z) < 0).map(z => z.r.k.ad);
  const bas = Date.now();
  await Promise.all(sec.map(async z => {
    const t0 = Date.now(), k = z.r.k, kayit = { ad: k.ad, neden: z.y.neden, once: (z.r.ilgililer || []).length, sonra: 0, gecti: false, kalma: "", sn: 0 };
    k8.siteler.push(kayit);
    try {
      // Kısa hak: sayfa gezme 25 sn'de durur ki stok denetimine süre kalsın; yalnız rapor için yapılan sıralama tıklaması ve teşhis yapılmaz.
      const yeni = await siteSinirli(Object.assign({}, k, { sure: K8_SURE, sayfaSure: Math.min(k.sayfaSure || AYAR.sayfaSure || 40, 25), siralaTikla: false, ucuzUcTeshis: false }), sorgu, true);
      yeni.k = k;
      kayit.sonra = (yeni.ilgililer || []).length;
      kayit.kalma = k8Kalma(z.r, yeni);
      if (!kayit.kalma) { kayit.gecti = true; sonuclar[z.i] = yeni; }
    } catch (e) { kayit.kalma = "hata: " + String(e).slice(0, 60); }
    kayit.sn = Math.round((Date.now() - t0) / 1000);
  }));
  k8.sn = Math.round((Date.now() - bas) / 1000);
}
// Rapor: her aramada TEK satır (devreye girmediyse de yazar; ölçüm için).
function k8Satiri(sonuclar) {
  const k8 = sonuclar && sonuclar.k8, bas = "YARIM KALAN SİTEYİ YENİDEN DENEME (23.4, K8): ";
  if (!k8) return KARAR.K8 && sonuclar && sonuclar.cevrimdisi ? bas + "devreye girmedi (internet yoktu)" : "";
  const ek = (k8.haric.length ? " · yarım kaldığı hâlde denenmeyen: " + k8.haric.join(", ") : "") + ((k8.kalan || []).length ? " · sınır (" + K8_EN_COK + " site, aynı sunucudan 1) dolduğu için denenmeyen: " + k8.kalan.join(", ") : "");
  if (k8.hata) return bas + "HATA " + k8.hata + ek;
  if (!k8.siteler.length) return bas + "devreye girmedi (" + (k8.atlama || (k8.haric.length ? "denenebilecek site yok" : "yarım kalan site yok")) + ")" + ek;
  return bas + k8.siteler.length + " site denendi, " + k8.siteler.filter(x => x.gecti).length + " sitede yeni sonuç alındı · kazanılan ilan " + k8.siteler.reduce((t, x) => t + (x.gecti ? x.sonra - x.once : 0), 0) + " · eklenen süre " + k8.sn + " sn · " +
    k8.siteler.map(x => x.ad + ": " + x.neden + "; ilgili ilan " + x.once + " → " + x.sonra + ", " + x.sn + " sn, " + (x.gecti ? "YENİ SONUÇ ALINDI" : "ESKİ SONUÇ KALDI (" + x.kalma + ")")).join(" · ") + ek;
}

async function siteleriSina(sorgu, secenek) {
  secenek = secenek || {};
  const sekmeBasi = sekmeSayac; // 22.45
  AKTIF_YAZAR = String(secenek.yazar || "").trim();
  // 22.68 (motor işi 6): "İnce Memed 1234" / "İnce Memed 1-2-3-4" / "İnce Memed takım": sitelerde adla aranır, takım ilanları asıl sonuç sayılır.
  { const sc = sorguCilt(sorgu); ARANAN_TAKIM = sc.takim && sc.sayisal; ARANAN_TAKIM_SON = ARANAN_TAKIM ? sc.takimSon : 0; if (ARANAN_TAKIM) { const kucuk = String(sorgu).toLocaleLowerCase("tr"), m = kucuk.match(/[\s\-–,\/+.]*\d[\d\s\-–,\/+.]*$/); const ad = m ? String(sorgu).slice(0, m.index).trim() : ""; if (ad) sorgu = ad; } } // tr küçük harf uzunluğu korur; sözle yazılan "takım" sitelere aynen gider
  // 22.43 (Ana 57, K9): kurallar.json'da "acik": false olan site KAPALIDIR (silinmez; geri açmak için acik: true): varsayılan listede aranmaz, siteye istek gitmez.
  // secenek.siteler açıkça verilirse ona dokunulmaz (sınama düzenekleri kapalı siteyi yine sınayabilir). İlk kapatılan: Pazarama (Fatih kararı 26.11.2026).
  const siteler = secenek.siteler || (KURAL.siteler || []).filter(k => k.acik !== false);
  const ayniAnda = secenek.ayniAnda || AYAR.ayniAnda || 4;
  EK_SORGU = sorgu; YIL_GORULEN = new Map();
  yoklamaSon = null; // 22.24: önceki aramanın yoklaması bu aramaya taşınmaz
  // 22.25: yoklama sitelerden ÖNCE yapılır (iPad 22.24 testi: Wi-Fi kapalıyken arama 1 dakikadan uzun sürdü, ekranda bir şey çıkmadı).
  // İki adres de açılmazsa 3 sn sonra bir kez daha yoklanır; yine "yok" ise siteler HİÇ açılmaz, hepsi BAĞLANTI olarak döner
  // (arayüzde "İnternet bağlantısı yok" + "Tekrar dene"). Yalnız "yok" (iki adres de hata) bu yola girer; "portal" ve "bilinmiyor" girmez.
  // Neden kabul edilebilir: yanlış BAĞLANTI bile "bilmiyoruz" demektir, asla "kitap yok" demez; iki bağımsız adresin iki kez birden açılmaması çok güçlü kanıt.
  const ilkY = await baglantiYokla();
  if (ilkY && ilkY.durum === "yok") {
    await bekle(3000);
    yoklamaSon = null;
    const ikinciY = await baglantiYokla();
    if (ikinciY && ikinciY.durum === "yok") return cevrimdisiSonuc(sorgu, siteler, secenek, ilkY, ikinciY);
  }
  const ilkYoklama = Promise.resolve(ilkY);
  // 22.34 (Ana 43) · AĞIR SİTE ÖNCE: kurallar.json ayarlar.onceSiteler'deki siteler (çok sayfalı ya da yavaş) kuyruğa önce girer; en yavaş site
  // en sona kalıp toplam süreyi uzatmasın (iPad 22.33: Dost Kitabevi 34 sn, listenin sonundaydı). Rapordaki sıra değişmez; istek sayısı değişmez.
  const once = AYAR.onceSiteler || [];
  const yurutme = siteler.map((k, i) => ({ k, i, o: once.indexOf(k.id) })).sort((a, b) => (a.o < 0 ? 999 : a.o) - (b.o < 0 ? 999 : b.o) || a.i - b.i);
  const yurutSonuc = await sirayla(yurutme, ayniAnda, async y => {
    const r = await siteSinirli(y.k, sorgu);
    if (secenek.bildir) { try { secenek.bildir(r); } catch (e) { } }
    return r;
  });
  const sonuclar = new Array(siteler.length);
  yurutme.forEach((y, j) => { sonuclar[y.i] = yurutSonuc[j]; });
  try { sonuclar.sorgu = sorgu; } catch (e) { }
  try { const y = await ilkYoklama; if (y) sonuclar.baglantiBasta = { durum: String(y.durum || "bilinmiyor"), ms: (typeof y.ms === "number" ? y.ms : null), ayrinti: String(y.ayrinti || "").slice(0, 160) }; } catch (e) { }
  try { await Promise.all(ARKA_ISLER.splice(0)); } catch (e) { } // 22.58: sırala-tıklama işleri bitsin (en çok 25 sn; ilan listesine dokunmaz)
  if (KARAR.K8) { try { await k8YenidenDene(sonuclar, sorgu); } catch (e) { try { (sonuclar.k8 = sonuclar.k8 || { siteler: [], haric: [] }).hata = String(e).slice(0, 80); } catch (e2) { } } } // 23.4 (K8)
  try { isbnKaniti(sonuclar); } catch (e) { } // 22.35 (K11)
  try { ayniBaslikKaniti(sonuclar); } catch (e) { } // 23.6 2. tur (H20)
  try { yazarsizDegerlendir(sonuclar); } catch (e) { }
  try { baskaYazarBaslik(sonuclar, sorgu); } catch (e) { } // 23.6 (H19)
  try { tamAdUygula(sonuclar, sorgu); } catch (e) { } // 23.6 (H35)
  try { adKitabiAyir(sonuclar); } catch (e) { } // 23.6 (H29)
  try { ekKitapAyir(sonuclar, sorgu); } catch (e) { } // 23.6 2. tur (H20)
  try { dilTasi(sonuclar); } catch (e) { } // 23.6 (H30): ölçüden önce (yabancı baskı ölçüye girmesin)
  try { fiyatDenetle(sonuclar); } catch (e) { }
  try { parcaIsaretle(sonuclar); } catch (e) { } // 23.6 (H39)
  try { await kisaltmaDenetle(sonuclar); } catch (e) { try { sonuclar.kisaltma = { hata: String(e).slice(0, 80) }; } catch (e2) { } } // 22.74 (iş 29)
  try { kisaltmaTasi(sonuclar); } catch (e) { try { sonuclar.kisaltma.kuskulu = ["HATA " + String(e).slice(0, 60)]; } catch (e2) { } } // 22.97
  try { dilTasi(sonuclar); } catch (e) { } // 23.6 (H30): ölçü için açılan sayfalardaki dil satırı
  try { await takimDogrula(sonuclar); } catch (e) { sonuclar.k10Hata = String(e).slice(0, 80); } // 23.5 (K10): önce takımın stoğu
  try { await stokTamamla(sonuclar); } catch (e) { } // 22.32: sıralama sonrası en üstteki ilan sınanmadıysa
  try { await stokYenidenDene(sonuclar); } catch (e) { } // 23.4 (K2): taşımadan önce; ikinci denemede bulunan işaret de taşınır
  try { sonuclar.esitAcilan = await esitFiyatDenetle(sonuclar); } catch (e) { } // 23.6 (H2)
  try { const dl = dilTasi(sonuclar); if (kisaltmaTasi(sonuclar) || dl) await stokTamamla(sonuclar); } catch (e) { } // 22.97: stok sırasında yeni bulunan işaretler de taşınır; en üst değiştiyse yalnız olağan stok denetimi yapılır
  try { await stokYenidenDene(sonuclar, true); } catch (e) { } // 23.4 (K2): taşıma sonrası denetimde açılamayanlar (yalnız henüz denenmemiş siteler)
  try { await ucuzDogrula(sonuclar); } catch (e) { } // 22.68 (motor işi 8): daha ucuz ama fiyatı doğrulanamayan ilanların sayfası
  if (KARAR.K3) try { await kisaltmaTasiSon(sonuclar); } catch (e) { } // 23.4 (K3): son adımlarda bulunan işaret de taşınır
  // 22.45 · 22.74 (Ana 84, iş 37): sekme sayısı aramanın BÜTÜN işleri (stok, kısaltma ölçüsü, ucuz ilan doğrulaması) bittikten sonra alınır
  // (iPad 22.73: 145 + 118 ≠ 273, 273 + 135 ≠ 411; sayaç sonraki işlerden önce alınıyordu).
  try { tamMetinSiteler(sonuclar); } catch (e) { } // 23.4 (K1): sitede yalnız kısa baskı varsa «en ucuz» tam metin takım
  try { sonuclar.sekme = { bu: sekmeSayac - sekmeBasi, toplam: sekmeSayac }; } catch (e) { }
  try { baskiBelirsizIsaretle(sonuclar); } catch (e) { } // 23.4 K7: bütün sayfa okumaları bittikten sonra
  return sonuclar;
}

return { SURUM, oturumSupheli, siteleriSina, kompaktRapor, raporMetni, raporSayfasi, renk, RENK_ADI, sayacYap, altDurum, baglantiOzeti, yapiSuphesi,
  _sinama: { ekKitapAyir, ekBaslikYazari, ayniBaslikKaniti, kisaKapsam, stokYazisi, esitFiyatDenetle, enUcuzBelirsiz, fiyatKontrol, latin5, parcaYilBul, parcaYillari, parcaIsaretle, yilGoruldu, yazarEkAdlari, ilanImzasi, takimAdi, takimKisaBilgi, takimEksikMi, listeBilgiEkle, takimTekMin, takimOlcuFiyat, dilTasi, ilanIsbnleri, yayineviSozleri, ilanSira, baskaYazarBaslik, tamAdUygula, tamAdOneki, adKitabiAyir, takimDogrula, takimDogrulaSatiri, ilgili, kesmeliSozler, yazarKartta, adayYazarTam, yazarYakinlari, yazarYazimBul, yazarYazimSatiri, kisaltmaTumSatiri, topluSatir, topluOku, akakceDetay, akakceSaticilarMetni: () => "(" + akakceSaticilar.toString() + ")()", stokOku, bosCevapMi, takimMinCilt, takimFiyatSuphe, ciltGruplariSatir, adresYazimAdayi, adresYazimOku, adresYazimDogrula, adresYazimSatir, harfFarki1, eserSaticilari, kanitsizTani, kanitsizTaniSatir, tekrarAyikla, tekrarNotu, aramaSayfasiMi, sureDokumSatir, yukleOlcSatir, sayfaYukleOlc, hafifYukle, hafifSatir, siralamaTeshSatir, siralaTiklaSatirlari, siralaTiklaSon, siralamaTiklaDene, siralamaAc, siralamaGorunen, siralamaMetinleri, siralamaFark, sayfaKartSatirlari, yolOz, siralamaSec, ayniFiyatYolSatir, siralamaSecenekleri, siralamaMenusu, ucuz5Satir, urunSayfaTani, urunSayfaTaniYap, urunTaniSatir, urunYazariDogrula, urunYazariOku, sapmaDenetimi, normalAnahtar, acilisSatiri, satisDisi, kisaSatir, kapsamSatiri, anaYolGerekli, yazarsizDegerlendir, yazarOyla, yazarEkAdayi, yazarOyuEkHesapla,  yazarAdayiKartta, yazarMetniBul, baskaYazarKarari, sesUrunuMu, sonucuIsle, uyumBul, ilgisizNeden, ilgisizAyrinti, fiyatDenetle, stokTamamla, gorunenler, urunSayfasiniOku, dogrulanamadiNotu, dereceNedeni, cezaNedeni, numarasizSorgu, zayifUcuzSatir, onekSinifla, takimMi, yazarAdresSozu, teklifListesiOku, yazarSayfasiOku, aramaSayfasiniOku, yazarAyarla: y => { AKTIF_YAZAR = String(y || "").trim(); }, ciltBul, sorguCilt, baglacliYazar, takimAyarla: (v, n) => { ARANAN_TAKIM = !!v; ARANAN_TAKIM_SON = n || 0; }, ciltGruplariSatir, tamBaglanti, ucuzDogrula, setKarisikMi, uyarlamaUcuzlar, cezaNedeni, yuklenmemisMi, kisaltmaOku, akakceSatirIzi, kisaltmaDenetle, kisaltmaTasi, kisaltmaTasiSatiri, baskiImzasi, akakceIlk, kutusuzSay, kisaltmaUygula, kisaltmaOlcu, kisaltmaSatiri, stokUstSinirSatiri, sayfalarMetni, sekmeleriBosalt, urunBilgisiAl, stokOku, kompaktRapor, kararAyarla: (ad, v) => { KARAR[ad] = !!v; }, baskiBelirsizIsaretle, ilanEk, raporSayfasi, sekmeSar, enUcuz, baskiDenetlenemedi, k2Aday, k2Notu, stokYenidenDene, adresSayfa, k8Yarim, k8Durum, k8Kayip, k8Kalma, k8Satiri, tamMetinOlcu, tamMetinSiteler, enUcuzYazi, tamMetinOzet, tamMetinSatiri, yalnizCiltNotu, takimSayfasi, takimCiltSayisi, eserSerisiMi, aramaSayfasiniOku, ekKural, kisaltmaTasiSon, ozOncelikAyarla: v => { KISALTMA_SOZ_SAYFA_ONCELIK = !!v; } } };
}
if (typeof module !== "undefined" && module) module.exports = MotorKur;

// =====================================================================
// SCRIPTABLE KABUĞU (iPad sınaması). Motoru Scriptable'ın görünmez tarayıcısıyla çalıştırır,
// raporu ekranda gösterir ve iCloud Drive › Scriptable › kitap-sinama-raporu.txt dosyasına yazar.
// =====================================================================
const VARSAYILAN_KITAP = "Kürk Mantolu Madonna";
// GitHub'daki kurallar.json adresi. Boşsa ya da alınamazsa betiğin içine gömülü kurallar kullanılır.
const KURAL_ADRESI = "";

// Tarayıcı sözleşmesinin Scriptable karşılığı (ayrıntı: motorun başındaki açıklama)
const TARAYICI = {
  ad: "scriptable",
  yeni() {
    const wv = new WebView();
    return {
      ac: url => wv.loadURL(url),
      calistir: ifade => wv.evaluateJavaScript(ifade, false),
      // 22.45 (Ana 63): sekme kapanırken boş sayfaya geçirilir; eski sayfanın betikleri (zamanlayıcı, ağ yoklaması) çalışmaya devam etmesin.
      // Neden: Ana 62'de üst üste aramalarda Letgo/Sahafta/Dost bozuldu; Scriptable kapat-aç düzeltti. Nedeni BİLİNMİYOR; bu önlem iPad'de DENENMEDİ [TAHMİN].
      // Sekme yine çağrılabilir kalır (süre sınırında kapanan sitenin arkadaki işi hata almasın); yalnız içeriği boşalır.
      kapat() { try { const p = wv.loadHTML("<html><body></body></html>"); if (p && p.catch) p.catch(() => { }); } catch (e) { } }
    };
  },
  bekle: ms => new Promise(r => Timer.schedule(ms, false, r)),
  // 22.24 · bağlantı yoklaması (sözleşme: motorun başındaki açıklama). İki bağımsız adres aynı anda, her biri en çok 8 sn.
  // Adresin sonuna zaman eklenir: önbellekteki eski yanıt "internet var" sanılmasın.
  async baglanti() {
    const bas = Date.now();
    const dene = async (adres, uygun) => {
      try {
        const q = new Request(adres + "?t=" + Date.now());
        q.timeoutInterval = 8;
        const metin = await q.loadString();
        const kod = q.response ? q.response.statusCode : 0;
        return uygun(kod, String(metin || "")) ? { s: "var", n: "kod " + kod } : { s: "portal", n: "kod " + kod + ", beklenmeyen yanıt" };
      } catch (e) { return { s: "yok", n: String(e).slice(0, 70) }; }
    };
    // 22.25: biri "var" derse öteki beklenmez (internet varken aramaya gecikme eklenmesin); "yok" için ikisinin de bitmesi beklenir.
    return await new Promise(coz => {
      const y = { g: null, a: null };
      const bitir = () => {
        const g = y.g || { s: "beklenmedi", n: "öteki adres yeterli" }, a = y.a || { s: "beklenmedi", n: "öteki adres yeterli" };
        const durum = (g.s === "var" || a.s === "var") ? "var" : (g.s === "portal" || a.s === "portal") ? "portal" : "yok";
        coz({ durum, ms: Date.now() - bas, ayrinti: "Google: " + g.s + " (" + g.n + ") · Apple: " + a.s + " (" + a.n + ")" });
      };
      const geldi = (ad, x) => { y[ad] = x; if (x.s === "var" || (y.g && y.a)) bitir(); };
      dene("https://www.google.com/generate_204", k => k === 204).then(x => geldi("g", x));
      dene("https://captive.apple.com/hotspot-detect.html", (k, t) => k === 200 && /Success/i.test(t)).then(x => geldi("a", x));
    });
  }
};

async function kurallariYukle() {
  if (KURAL_ADRESI) {
    try {
      const istek = new Request(KURAL_ADRESI);
      istek.timeoutInterval = 15;
      const k = await istek.loadJSON();
      if (k && Array.isArray(k.siteler) && k.siteler.length) return { kural: k, kaynak: "uzak" };
    } catch (e) { }
    return { kural: GOMULU_KURALLAR, kaynak: "gömülü (uzaktaki alınamadı)" };
  }
  return { kural: GOMULU_KURALLAR, kaynak: "gömülü" };
}

async function calis() {
  const { kural, kaynak } = await kurallariYukle();
  const motor = MotorKur(TARAYICI, kural);
  const giris = new Alert();
  giris.title = "Site sınaması";
  const acikSiteler = kural.siteler.filter(k => k.acik !== false); // 22.43: kapalı (acik: false) site aranmaz
  giris.message = "Denenecek kitabın adı. " + acikSiteler.length + " site denenecek; 4–8 dakika sürebilir. Bu sırada Scriptable açık kalsın, ekran kapanmasın.";
  giris.addTextField("Kitap adı", VARSAYILAN_KITAP);
  giris.addTextField("Yazar (isteğe bağlı, boş bırakılabilir)", "");
  giris.addAction("Tüm sitelerle başlat"); // 23.0: eski adı "Başlat"; "… hariç başlat" ile karışıyordu (24.12.2026, iki arama yanlış düğmeyle yapıldı)
  giris.addAction("Liste modu (panodaki listeyi çalıştır)");
  giris.addAction("Nadir ve Kitantik hariç başlat"); // 22.33: o iki siteye istek göndermeden sınama (Nadir engeli ve onay kuralı)
  giris.addCancelAction("Vazgeç");
  const secim = await giris.presentAlert();
  if (secim === -1) return;
  if (secim === 1) { await listeCalis(motor, kural, kaynak); return; }
  const sorgu = giris.textFieldValue(0).trim() || VARSAYILAN_KITAP;
  const yazar = giris.textFieldValue(1).trim();

  const bas = Date.now();
  const haric = secim === 2 ? ["nadir", "kitantik"] : [];
  const sonuclar = await motor.siteleriSina(sorgu, haric.length ? { yazar, siteler: acikSiteler.filter(k => haric.indexOf(k.id) < 0) } : { yazar });
  const sure = Math.round((Date.now() - bas) / 1000);

  let cihaz = "";
  try { cihaz = Device.model() + " " + Device.systemName() + " " + Device.systemVersion(); } catch (e) { }
  if (haric.length) cihaz += " · HARİÇ: Nadir, Kitantik";
  cihaz += " · kurallar: " + kaynak + " (sürüm " + (kural.surum || "?") + ")";
  if (typeof YUKLEYICI_KAYNAK !== "undefined") cihaz += " · betik: " + YUKLEYICI_KAYNAK;
  const metin = motor.raporMetni(sorgu, sonuclar, sure, cihaz);
  try { Pasteboard.copy(metin); } catch (e) { }
  const dosyaYeri = raporuKaydet(metin);

  const sayfa = new WebView();
  sayfa.shouldAllowRequest = istek => {
    if (istek.url.startsWith("http")) { Safari.open(istek.url); return false; }
    return true;
  };
  await sayfa.loadHTML(motor.raporSayfasi(sorgu, sonuclar, sure, dosyaYeri));
  await sayfa.present(true);
}

// Raporu Dosyalar uygulamasından görülebilen bir dosyaya yazar (pano güvenilir olmadığı için).
// Önce iCloud Drive › Scriptable, olmazsa iPad'imde › Scriptable. Her sınamada aynı dosyanın üzerine yazar.
function raporuKaydet(metin, dosyaAdi) {
  const ad = dosyaAdi || "kitap-sinama-raporu.txt";
  try {
    const fm = FileManager.iCloud();
    fm.writeString(fm.joinPath(fm.documentsDirectory(), ad), metin);
    return "iCloud Drive › Scriptable › " + ad;
  } catch (e) {
    try {
      const fm = FileManager.local();
      fm.writeString(fm.joinPath(fm.documentsDirectory(), ad), metin);
      return "iPad'imde › Scriptable › " + ad;
    } catch (e2) { return ""; }
  }
}

// Sürüm 22.3 · LİSTE MODU. Panodaki listeyi okur: her satır "Kitap adı | Yazar" (yazar boş olabilir; baştaki "1." numarası atılır; # ile başlayan satır atlanır).
// Kitaplar sırayla çalışır; her kitaptan sonra rapor dosyası güncellenir (yarıda kesilirse o ana kadarki sonuç kalır). Bitince tüm rapor panoya kopyalanır.
// 22.45 (Ana 63) · İLERLEME KAYDI ve KALDIĞI YERDEN DEVAM: her kitaptan sonra liste, biten bloklar ve sıradaki kitap "kitap-liste-ilerleme.json" dosyasına yazılır.
// Betik yeniden çalıştırılınca yarım liste varsa "Kaldığı yerden devam" sorulur (Scriptable çökse, kapatılsa ya da kapat-aç gerekse liste baştan başlamaz).
// OTURUM UYARISI çıkan kitapta (site açıldı ama okunamadı; Ana 62 belirtisi) liste durdurulur: Scriptable'ı kapat-aç, betiği çalıştır, "Kaldığı yerden devam" de;
// uyarılı kitap yeniden aranır. Devamdaki İLK kitap yine uyarı verirse durdurulmaz (sonsuz döngü olmasın) ve uyarılı işaretlenir (site değişmiş olabilir).
const ILERLEME_ADI = "kitap-liste-ilerleme.json";
function ilerlemeYeri() { const fm = FileManager.local(); return { fm, yol: fm.joinPath(fm.documentsDirectory(), ILERLEME_ADI) }; }
function ilerlemeOku() {
  try {
    const { fm, yol } = ilerlemeYeri();
    if (!fm.fileExists(yol)) return null;
    const d = JSON.parse(fm.readString(yol));
    return d && !d.bitti && Array.isArray(d.liste) && d.liste.length && d.sonraki >= 0 && d.sonraki < d.liste.length ? d : null;
  } catch (e) { return null; }
}
function ilerlemeYaz(d) { try { const { fm, yol } = ilerlemeYeri(); fm.writeString(yol, JSON.stringify(d)); return true; } catch (e) { return false; } }

async function listeCalis(motor, kural, kaynak) {
  let d = ilerlemeOku(), devam = false;
  if (d) {
    const a = new Alert(); a.title = "Yarım kalan liste var";
    a.message = d.sonraki + "/" + d.liste.length + " kitap tamam; sıradaki: " + d.liste[d.sonraki].ad + ". Kaldığı yerden devam edilsin mi? (Yeni liste başlatırsan eski ilerleme silinir; biten kitapların raporu dosyada kalır.)";
    a.addAction("Kaldığı yerden devam"); a.addAction("Panodaki yeni listeyi başlat"); a.addCancelAction("Vazgeç");
    const c = await a.presentAlert();
    if (c === -1) return;
    devam = c === 0;
    if (devam) { d.devamlar = d.devamlar || []; d.devamlar.push((d.sonraki + 1) + ". kitaptan, " + new Date().toLocaleTimeString("tr-TR")); ilerlemeYaz(d); } // 22.47: raporda devamın izi
  }
  if (!devam) {
    let pano = "";
    try { pano = Pasteboard.paste() || ""; } catch (e) { }
    const isler = String(pano).split(/\r?\n/).map(s => s.trim().replace(/^\d+[.)]\s+/, "")).filter(s => s && s[0] !== "#")
      .map(s => { const p = s.split("|"); return { ad: (p[0] || "").trim(), yazar: (p[1] || "").trim() }; }).filter(x => x.ad);
    if (!isler.length) {
      const u = new Alert(); u.title = "Panoda liste yok";
      u.message = "Önce listeyi kopyala (her satır: Kitap adı | Yazar), sonra yeniden çalıştır.";
      u.addAction("Tamam"); await u.presentAlert(); return;
    }
    const onay = new Alert();
    onay.title = isler.length + " kitap bulundu";
    onay.message = "İlk üçü: " + isler.slice(0, 3).map(x => x.ad).join(", ") + ". Tahmini süre " + Math.ceil(isler.length * 1.2) + " dakika. Scriptable açık kalsın, ekran kapanmasın.";
    // 22.45 (Ana 63): liste modunda da "Nadir ve Kitantik hariç" seçeneği; liste her kitapta bu iki siteye istek göndereceği için hariç seçenek İLK sırada
    // (Öğrenilen Kural 14: toplu isteklerde Nadir ve Kitantik listeden önce çıkarılır).
    onay.message += " Nadir ve Kitantik'e liste halinde toplu istek gitmesin diye ilk seçenek onları hariç tutar.";
    onay.addAction("Nadir ve Kitantik hariç başlat"); onay.addAction("Tüm sitelerle başlat"); onay.addCancelAction("Vazgeç");
    const listeSecim = await onay.presentAlert();
    if (listeSecim === -1) return;
    d = { liste: isler, sonraki: 0, bloklar: [], uyarili: [], denemeler: [], haric: listeSecim === 0 ? ["nadir", "kitantik"] : [], gecenSn: 0, bitti: false };
    ilerlemeYaz(d);
  }
  const isler = d.liste, haric = d.haric || [];
  const acikSiteler = kural.siteler.filter(k => k.acik !== false);
  const siteSecenegi = yazar => haric.length ? { yazar, siteler: acikSiteler.filter(k => haric.indexOf(k.id) < 0) } : { yazar };

  let cihaz = "";
  try { cihaz = Device.model() + " " + Device.systemName() + " " + Device.systemVersion(); } catch (e) { }
  if (haric.length) cihaz += " · HARİÇ: Nadir, Kitantik";
  cihaz += " · kurallar: " + kaynak + " (sürüm " + (kural.surum || "?") + ")";
  if (typeof YUKLEYICI_KAYNAK !== "undefined") cihaz += " · betik: " + YUKLEYICI_KAYNAK;
  const oturumBas = Date.now();
  const oncekiSn = d.gecenSn || 0; // 22.47: önceki oturumlardan taşınan süre bir kez alınır (22.46'da gecenSn her kitapta yeniden eklenip süre şişiyordu)
  const gecen = () => oncekiSn + Math.round((Date.now() - oturumBas) / 1000);
  const bloklar = d.bloklar, uyarili = d.uyarili; // 22.45: uyarili = sitesi açılıp okunamayan (oturum bozulması şüphesi) kitapların sıra numaraları
  const uyariYazisi = () => (d.devamlar && d.devamlar.length ? "DEVAM (22.47): liste yarıda kalıp " + d.devamlar.length + " kez devam edildi (" + d.devamlar.join("; ") + "). Önceki oturumda biten kitaplar raporda ilk sırada; sekme sayacı her oturumda sıfırdan başlar.\n" : "") + (uyarili.length ? "OTURUM UYARISI (22.45): " + uyarili.length + " kitapta site okunamadı (kitap no: " + uyarili.join(", ") + "). Bu 'sitede yok' demek değil; Scriptable'ı tamamen kapatıp açın, listeyi (ya da bu kitapları) yeniden çalıştırın.\n" : "") +
    (d.denemeler.length ? "KAPAT-AÇ SONRASI YENİDEN ARANDI: " + d.denemeler.length + " kitap (önceki denemeler raporun sonunda).\n" : "");
  const ekDenemeler = () => d.denemeler.length ? "\n— ÖNCEKİ DENEMELER (oturum uyarısıyla durduruldu; kapat-aç sonrası yeniden arandı) —\n" + d.denemeler.join("\n\n") + "\n" : "";
  let yer = "", taze = devam; // devamdaki ilk kitap uyarı verse de durdurulmaz
  for (let i = d.sonraki; i < isler.length; i++) {
    const k = isler[i];
    const b0 = Date.now();
    let blok, supheli = false;
    try {
      const sonuclar = await motor.siteleriSina(k.ad, siteSecenegi(k.yazar));
      try { supheli = motor.oturumSupheli(sonuclar).length > 0; } catch (e) { }
      blok = (i + 1) + "/" + isler.length + " " + motor.kompaktRapor(k.ad, k.yazar, sonuclar, Math.round((Date.now() - b0) / 1000));
    } catch (e) {
      blok = (i + 1) + "/" + isler.length + " ▶ " + k.ad + (k.yazar ? " | " + k.yazar : "") + " · HATA: " + e;
    }
    if (supheli && !taze) {
      const dur = new Alert(); dur.title = "Oturum bozulmuş olabilir";
      dur.message = (i + 1) + ". kitapta (" + k.ad + ") bazı siteler açıldı ama okunamadı. Ana 62'de aynı belirti Scriptable'ı kapatıp açınca geçti. ÖNERİ: Scriptable'ı tamamen kapat, yeniden aç, betiği çalıştır ve \"Kaldığı yerden devam\" de; bu kitap yeniden aranır. " + i + "/" + isler.length + " kitap kayıtlı.";
      dur.addAction("Durdur (önerilen)"); dur.addAction("Yine de devam et");
      if (await dur.presentAlert() === 0) {
        d.denemeler.push(blok); d.sonraki = i; d.gecenSn = gecen(); ilerlemeYaz(d);
        raporuKaydet("KİTAP LİSTE SINAMASI · DURDURULDU (oturum uyarısı) · sürüm " + motor.SURUM + " · " + cihaz + "\nTamamlanan: " + bloklar.length + "/" + isler.length + "\n\n" + bloklar.join("\n\n") + ekDenemeler(), "kitap-liste-raporu.txt");
        return;
      }
    }
    taze = false;
    if (supheli) uyarili.push(i + 1);
    bloklar.push(blok);
    d.sonraki = i + 1; d.gecenSn = gecen(); ilerlemeYaz(d);
    const baslik = "KİTAP LİSTE SINAMASI · sürüm " + motor.SURUM + " · " + new Date().toLocaleString("tr-TR") + " · " + cihaz + "\n" +
      "Tamamlanan: " + bloklar.length + "/" + isler.length + " · geçen " + gecen() + " sn\n" + uyariYazisi();
    yer = raporuKaydet(baslik + "\n" + bloklar.join("\n\n") + "\n" + ekDenemeler(), "kitap-liste-raporu.txt") || yer;
    if (i < isler.length - 1) await TARAYICI.bekle(4000);
  }
  d.bitti = true; d.gecenSn = gecen(); ilerlemeYaz(d);
  const tam = "KİTAP LİSTE SINAMASI · sürüm " + motor.SURUM + " · " + new Date().toLocaleString("tr-TR") + " · " + cihaz + "\n" +
    "Bitti sayılmaz; yalnız bu liste çalıştı: " + isler.length + " kitap · toplam " + gecen() + " sn\n" + uyariYazisi() + "\n" + bloklar.join("\n\n") + "\n" + ekDenemeler();
  try { Pasteboard.copy(tam); } catch (e) { }
  const sayfa = new WebView();
  const kacisla = t => t.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  await sayfa.loadHTML("<meta name='viewport' content='width=device-width,initial-scale=1'><body style='font:15px -apple-system;background:#111;color:#eee;padding:16px'><p><b>Liste sınaması çalıştı</b> · rapor panoya kopyalandı" + (yer ? " · dosya: " + kacisla(yer) : "") + "</p><pre style='white-space:pre-wrap'>" + kacisla(tam) + "</pre></body>");
  await sayfa.present(true);
}

await calis();
Script.complete();
