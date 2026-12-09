/* ============ CÀI ĐẶT – SỬA Ở ĐÂY ============ */
const SALON     = 'The Nail Story';
const PHONE     = '0162 1814 413';                 // số hiển thị
const PHONE_TEL = '+491621814413';                 // số dùng cho nút gọi
const WHATSAPP  = '491621814413';                  // số WhatsApp (mã nước 49, bỏ số 0 đầu)
const INSTAGRAM = 'https://www.instagram.com/thenailstory24';
const FACEBOOK  = 'https://www.facebook.com/profile.php?id=61561532232082';

/* Giờ mở cửa: [giờ mở, giờ đóng], null = nghỉ. 0 = Chủ nhật */
const HOURS = {1:[9,20],2:[9,20],3:[9,20],4:[9,20],5:[9,20],6:[9,20],0:null};

/* ---------- ĐỊA CHỈ & BẢN ĐỒ ---------- */
const ADDRESS = 'Kaiserstraße 54A, 66849 Landstuhl';

/* ---------- DỊCH VỤ & GIÁ (lấy từ thenailstory.de/leistungen) ----------
   color = màu danh mục. Mỗi dịch vụ:
     name  {de, en}      tên
     price số (€)        0.5 = 0,50 €
     from  true          hiện "ab" / "from" trước giá
     min   số phút       (tuỳ chọn – bỏ trống thì không hiện)
     desc  {de, en}      mô tả (tuỳ chọn), mỗi ý một dòng "• ..."           */
const SERVICES = [
  {cat:{de:'Neumodellage Gel / Acryl',en:'New set gel / acrylic'}, color:'#c8a04a', items:[
    {name:{de:'Natur',en:'Natural'}, price:35},
    {name:{de:'Mit French (weiß) oder Ombré',en:'With white French or ombré'}, price:39},
    {name:{de:'Mit Farbe oder Glitzer',en:'With colour or glitter'}, price:39}]},
  {cat:{de:'Auffüllen',en:'Refill'}, color:'#a9824a', items:[
    {name:{de:'Natur auffüllen',en:'Natural refill'}, price:30},
    {name:{de:'Auffüllen mit French (weiß) oder Ombré',en:'Refill with white French or ombré'}, price:35},
    {name:{de:'Auffüllen mit Farbe oder Glitzer',en:'Refill with colour or glitter'}, price:35}]},
  {cat:{de:'Shellac',en:'Shellac'}, color:'#b9707f', items:[
    {name:{de:'Shellac',en:'Shellac'}, price:25},
    {name:{de:'Shellac mit Maniküre',en:'Shellac with manicure'}, price:35},
    {name:{de:'Shellac mit Pediküre',en:'Shellac with pedicure'}, price:45},
    {name:{de:'Shellac entfernen',en:'Shellac removal'}, price:10}]},
  {cat:{de:'Maniküre',en:'Manicure'}, color:'#8a7aa8', items:[
    {name:{de:'Handbad',en:'Hand bath'}, price:15},
    {name:{de:'Maniküre mit normalem Nagellack',en:'Manicure with regular nail polish'}, price:20}]},
  {cat:{de:'Pediküre',en:'Pedicure'}, color:'#6e9a8a',
   /* 3 gói pedicure: steps = các bước, incl = giá trọn gói kèm sơn */
   packages:[
    {name:{de:'Basic Pediküre',en:'Basic Pedicure'}, price:30,
     steps:[
      {de:'Fußbad mit Meersalz',en:'Foot bath with sea salt'},
      {de:'Nägel kürzen und feilen',en:'Trim and file nails'},
      {de:'Nagelhautpflege',en:'Cuticle care'},
      {de:'Hornhaut sanft entfernen',en:'Gentle callus removal'},
      {de:'Fußmassage',en:'Foot massage'},
      {de:'Peeling',en:'Scrub'}],
     incl:[
      {name:{de:'mit Nagellack',en:'with nail polish'}, price:35},
      {name:{de:'mit Gel',en:'with gel'}, price:45},
      {name:{de:'mit Acryl',en:'with acrylic'}, price:60},
      {name:{de:'French',en:'French'}, price:65}]},
    {name:{de:'Deluxe Pediküre',en:'Deluxe Pedicure'}, price:45,
     steps:[
      {de:'Natürliches Spa-Fußbad',en:'Natural spa foot bath'},
      {de:'Nägel kürzen und feilen',en:'Trim and file nails'},
      {de:'Nagelhautpflege',en:'Cuticle care'},
      {de:'Hornhaut sanft entfernen',en:'Gentle callus removal'},
      {de:'Zuckerpeeling',en:'Sugar scrub'},
      {de:'Fußmaske (Füße & Unterschenkel)',en:'Foot mask (feet & lower legs)'},
      {de:'Warmes Handtuch',en:'Warm towel treatment'},
      {de:'Entspannende Fußmassage',en:'Relaxing foot massage'},
      {de:'Intensive Feuchtigkeitspflege',en:'Intensive moisturising care'}],
     incl:[
      {name:{de:'mit Nagellack',en:'with nail polish'}, price:50},
      {name:{de:'mit Gel',en:'with gel'}, price:55},
      {name:{de:'mit Acryl',en:'with acrylic'}, price:70},
      {name:{de:'French',en:'French'}, price:75}]},
    {name:{de:'Premium Pediküre',en:'Premium Pedicure'}, price:55,
     sub:{de:'mit Kräuter-Fußbad & warmer Dampfbehandlung',en:'with herbal foot soak & warm steam treatment'},
     steps:[
      {de:'Kräuter-Fußbad (entspannend, ausgleichend, geruchshemmend)',en:'Herbal foot soak (relaxing, balancing, reduces foot odour)'},
      {de:'Nägel kürzen und feilen',en:'Trim and file nails'},
      {de:'Nagelhaut- und Hornhautpflege',en:'Cuticle and callus care'},
      {de:'Zuckerpeeling',en:'Sugar scrub'},
      {de:'Warme Dampfbehandlung',en:'Warm steam treatment'},
      {de:'Collagen-Massagecreme (warme Massagekerze)',en:'Collagen massage cream (warm massage candle)'},
      {de:'Pflegende Fußmaske',en:'Nourishing foot mask'},
      {de:'Warmes Handtuch-Wrap',en:'Hot towel wrap'},
      {de:'Entspannende Fußmassage',en:'Relaxing foot massage'},
      {de:'Intensive Feuchtigkeitspflege',en:'Intensive moisturising care'}],
     incl:[
      {name:{de:'mit Nagellack',en:'with nail polish'}, price:60},
      {name:{de:'mit Gel',en:'with gel'}, price:65},
      {name:{de:'mit Acryl',en:'with acrylic'}, price:80},
      {name:{de:'French',en:'French'}, price:85}]}],
   /* phụ phí cộng thêm (hiện dạng +5 €) */
   items:[
    {name:{de:'Nagellack',en:'Nail polish'}, price:5, plus:true},
    {name:{de:'Shellac',en:'Gel polish'}, price:10, plus:true},
    {name:{de:'Extra Fußmassage (15 Min.)',en:'Extra foot massage (15 min)'}, price:15, plus:true}]},
  {cat:{de:'Extras',en:'Extras'}, color:'#9a9184', items:[
    {name:{de:'Extra lange Nägel',en:'Extra long nails'}, price:3, from:true},
    {name:{de:'Zusätzliche Farbe',en:'Additional colour'}, price:3, from:true},
    {name:{de:'Strassstein pro Stück',en:'Rhinestone per piece'}, price:0.5, from:true},
    {name:{de:'Ablösen von Gel oder Acryl',en:'Gel or acrylic removal'}, price:15},
    {name:{de:'Profi-Nageldesign',en:'Professional nail design'}, price:3, from:true},
    {name:{de:'Chrom, Cateye / Airbrush',en:'Chrome, cat eye / airbrush'}, price:10},
    {name:{de:'Glitzerstreifen pro Nagel',en:'Glitter strip per nail'}, price:1.5, from:true},
    {name:{de:'Nagelreparatur',en:'Nail repair'}, price:5, from:true}]},
  {cat:{de:'Wimpern',en:'Eyelashes'}, color:'#5f7fa8', items:[
    {name:{de:'Wimpernwelle',en:'Eyelash wave'}, price:30},
    {name:{de:'Wimpernverlängerung',en:'Eyelash extensions'}, price:69},
    {name:{de:'Volumen-Wimpernverlängerung',en:'Volume eyelash extensions'}, price:99},
    {name:{de:'Auffüllen klassisch (2 Wochen)',en:'Classic refill (2 weeks)'}, price:40},
    {name:{de:'Auffüllen (3–4 Wochen)',en:'Refill (3–4 weeks)'}, price:50},
    {name:{de:'Volumen Touch-up',en:'Volume touch-up'}, price:10}]},
  {cat:{de:'Augenbrauen',en:'Eyebrows'}, color:'#b07a5a', items:[
    {name:{de:'Zupfen',en:'Plucking'}, price:9},
    {name:{de:'Färben',en:'Tinting'}, price:12},
    {name:{de:'Waxing',en:'Waxing'}, price:12}]},
  {cat:{de:'Waxing',en:'Waxing'}, color:'#c27c8e', items:[
    {name:{de:'Augenbrauen',en:'Eyebrows'}, price:10},
    {name:{de:'Oberlippe',en:'Upper lip'}, price:10},
    {name:{de:'Bart',en:'Beard'}, price:15},
    {name:{de:'Hals',en:'Neck'}, price:13},
    {name:{de:'Brust',en:'Chest'}, price:30},
    {name:{de:'Bauch',en:'Stomach'}, price:15},
    {name:{de:'Rücken',en:'Back'}, price:45},
    {name:{de:'Ganzer Arm',en:'Full arm'}, price:30},
    {name:{de:'Oberarm',en:'Upper arm'}, price:15},
    {name:{de:'Unterarm',en:'Lower arm'}, price:18},
    {name:{de:'Finger oder Zehen',en:'Fingers or toes'}, price:10},
    {name:{de:'Ganze Beine',en:'Full legs'}, price:35},
    {name:{de:'Oberschenkel',en:'Thighs'}, price:17},
    {name:{de:'Unterschenkel',en:'Lower legs'}, price:20},
    {name:{de:'Bikini',en:'Bikini'}, price:35}]},
];

/* ---------- ĐÁNH GIÁ ----------
   GOOGLE_REVIEW_URL : link "Viết đánh giá" trên Google (để '' thì nút tự ẩn)
   GOOGLE_REVIEWS_ALL: link xem tất cả đánh giá trên Google Maps
   GOOGLE_RATING     : điểm chính thức trên Google, vd { score: 4.9, count: 57 } – để null thì ẩn ô điểm */
const GOOGLE_REVIEW_URL  = '';
const GOOGLE_REVIEWS_ALL = 'https://www.google.com/maps?cid=14106384185489497349';   // trang "The Nail Story Landstuhl" trên Google Maps
const GOOGLE_RATING      = null;

/* Mỗi đánh giá: { name, stars (1–5), text, date:'2026-11-20' (tuỳ chọn), source:'Google' (tuỳ chọn),
                  reply:{ text:'Câu trả lời của tiệm' } (tuỳ chọn) }
   Đánh giá thật chép nguyên văn từ Google Maps (ngày = ngày ước tính theo "x tháng trước", tính từ 29.11.2026). */
const REVIEWS = [
  {name:'Sensei Walter Bera PhD', stars:5, date:'2026-07-29', source:'Google',
   text:'The best nail salon in Landstuhl!The only place my wife and now I go. You can park right in front! No hassle and enter for expert, caring, professional and affordable Vietnamese practitioners. They have new massage chairs that hit all the spots. Plus you get free drinks! Check it out.'},
  {name:'Eliana Haas', stars:5, date:'2026-08-29', source:'Google',
   text:'Ich gehe mittlerweile seit einem Jahr immer wieder hierher und muss sagen ich wurde noch nie enttäuscht. Es hat eine angenehme Atmosphäre und die Ergebnisse von den Nägeln war immer Super. Man kommt immer schnell dran,es dauert nicht lange und ich hatte bis jetzt noch keine Schwierigkeiten.'},
  {name:'Anna July', stars:5, date:'2026-08-29', source:'Google',
   text:'I am always very satisfied when I come here for a manicure or pedicure; the staff is friendly, and the place is clean. The free parking right in front of the shop is very convenient.'},
  {name:'Kathrine Barnes', stars:4, date:'2026-05-29', source:'Google',
   text:'Came in as a walk-in. They were super quick to provide service. Got basic American tipped acrylics took an hour and 10 minutes. Very beautiful place and pricing very affordable. Overall very happy with the experience and will be going back.'},

  // Đánh giá 2 sao (Lea) – đang ẩn. Muốn hiện thì xóa dấu  //  ở đầu 2 dòng dưới:
  // {name:'Lea', stars:2, date:'2026-10-29', source:'Google',
  //  text:'Ich hab meine nägel auffüllen lassen, sie sehen auch schön aus. ABER beim bearbeiten ist sie mit ihrem Werkzeug so abgerutscht, das mein Finger minuten lang geblutet hat und die Schramme war recht tief. Außerdem wurde nicht der Preis laut Webseite verlangt, sondern erheblich mehr (fast 25% mehr).'},
];
const PAGE = 6;   // số đánh giá hiển thị mỗi lần bấm "Mehr anzeigen"
/* ============================================ */
