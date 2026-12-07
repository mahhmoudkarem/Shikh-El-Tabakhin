import { MenuCategory, RestaurantInfo } from '../models/menu.models';

/* =====================================================================
   بيانات منيو مطعم وكبابجي شيخ الطباخين
   ---------------------------------------------------------------------
   • الأسعار منقولة من المنيو المطبوع (3 صفحات).
   • لتعديل سعر: غيّر الرقم في price وبس.
   • لإضافة صورة صنف: حط الصورة في public/images/menu/
     واكتب مسارها في image — مثال: image: 'images/menu/grilled-chicken.webp'
   ===================================================================== */

const SALAD_TAHINI_BREAD = ['سلطة خضراء', 'طحينة', 'عيش'];

export const RESTAURANT: RestaurantInfo = {
  name: 'شيخ الطباخين',
  kind: 'مطعم وكبابجي',
  tagline: 'من مزارعنا إليكم',
  headline: 'أكل مصري أصيل.. بمذاق لا يُقاوم',
  subheadline: 'مطعم وكبابجي من الزمن الجميل — لحوم من مزارعنا.. وتحت إشراف طبي متخصص',
  address: 'عمارة 14، شارع 500، المعادي، القاهرة',
  phones: ['01152119090', '01122210105', '0227032442', '0225175639'],
  hours: 'من 12 الظهر لحد 4 الفجر',
  heroImage: '', // TODO: مثال 'images/hero.webp'
  social: {
    instagram: 'https://www.instagram.com/sheikheltabbakheen',
    facebook: 'https://www.facebook.com/share/1CUd7w9Sny/',
    tiktok: 'https://www.tiktok.com/@she5eltab5en',
    googleMaps: '', // TODO: لو فاضي بيتعمل لينك بحث بالعنوان تلقائياً
  },
};

export const MENU: MenuCategory[] = [
  {
    id: 'grills',
    name: 'المشويات',
    icon: '🍖',
    subtitle: 'بتتقدم مع سلطة خضراء وطحينة وعيش',
    servedWith: SALAD_TAHINI_BREAD,
    items: [
      { id: 'grilled-chicken', name: 'فرخة مشوية', price: 370 },
      { id: 'pigeon', name: 'فرد حمام', price: 200 },
      { id: 'kofta-kg', name: 'كيلو كفتة لحم', price: 700 },
      { id: 'chicken-kofta-kg', name: 'كيلو كفتة فراخ', price: 700 },
      { id: 'sausage-kg', name: 'كيلو سجق', price: 700 },
      { id: 'shish-kg', name: 'كيلو شيش حلة', price: 600 },
      { id: 'tarb-kg', name: 'كيلو طرب', price: 750 },
      { id: 'meat-onion-kg', name: 'كيلو لحم بالبصل', price: 800 },
      {
        id: 'mixed-kebab-kg',
        name: 'كيلو مشكل كباب',
        price: 950,
        description: 'لحم + كفتة + سجق',
        servedWith: ['سلطة خضراء', 'طحينة', 'عيش بلدي', 'أرز ومكرونة'],
      },
      {
        id: 'mixed-cold-kg',
        name: 'كيلو مشكل بارد',
        price: 850,
        description: 'لحم + كفتة + سجق',
        servedWith: ['سلطة خضراء', 'طحينة', 'عيش بلدي', 'أرز ومكرونة'],
      },
      {
        id: 'fillet-kebab-kg',
        name: 'كيلو كباب فلتو',
        price: 1000,
        description: 'لحم الفلتو البقري',
        servedWith: ['سلطة خضراء', 'طحينة', 'عيش بلدي'],
      },
      { id: 'lamb-kebab', name: 'كباب ضاني', price: 1100 },
      { id: 'lamb-ribs-kg', name: 'كيلو ريش ضاني', price: 1350 },
      { id: 'lamb-shoulder', name: 'كتف ضاني', price: 1450 },
      { id: 'nifa-kg', name: 'كيلو نيفة', price: 1000 },
      { id: 'grilled-liver-kg', name: 'كيلو كبدة مشوية', price: 900 },
      { id: 'liver-onion-kg', name: 'كيلو كبدة بالبصل', price: 900 },
      { id: 'liver-burda', name: 'كبدة بردة', price: 800 },
      { id: 'hawawshi', name: 'رغيف حواوشي سادة', price: 120, servedWith: ['سلطة خضراء', 'عيش'] },
      { id: 'hawawshi-cheese', name: 'رغيف حواوشي جبنة', price: 140, servedWith: ['سلطة خضراء', 'عيش'] },
    ],
  },
  {
    id: 'meals',
    name: 'الوجبات',
    icon: '🍛',
    subtitle: 'وجبات فردية بالأرز والسلطة',
    items: [
      { id: 'meal-quarter-kebab', name: 'وجبة ربع كباب', price: 300, description: 'ربع كباب + أرز وسلطة' },
      { id: 'meal-kofta', name: 'وجبة كفتة', price: 225, description: 'ربع كفتة + أرز وسلطة' },
      { id: 'meal-eighth-kofta', name: 'وجبة تُمن كفتة', price: 140, description: '3 صوابع كفتة + أرز أو مكرونة' },
      { id: 'meal-sausage', name: 'وجبة سجق', price: 225, description: 'ربع سجق + أرز وسلطة' },
      { id: 'meal-quarter-tarb', name: 'وجبة ربع طرب', price: 240, description: 'ربع طرب + أرز وسلطة' },
      { id: 'meal-meat-sauce', name: 'وجبة ربع لحمة صوص', price: 250, description: 'ربع لحمة + أرز أو مكرونة' },
      {
        id: 'meal-kofta-meat',
        name: 'وجبة ربع كفتة ولحمة',
        price: 315,
        description: 'ربع كفتة أو سجق + قطعة لحم + أرز',
      },
      {
        id: 'meal-chicken-kofta',
        name: 'وجبة ربع فرخة وكفتة',
        price: 180,
        description: 'ربع فرخة + قطعة كفتة + أرز أو مكرونة',
      },
      { id: 'meal-chicken-thigh', name: 'وجبة ورك فرخة', price: 130, description: 'ورك فرخة + أرز وسلطة' },
      { id: 'meal-chicken-breast', name: 'وجبة صدر فرخة', price: 150, description: 'صدر فرخة + أرز وسلطة' },
      {
        id: 'meal-strips',
        name: 'وجبة استربس حار / بارد',
        price: 180,
        description: 'ربع استربس + أرز وسلطة',
      },
      { id: 'meal-shish', name: 'وجبة شيش حلة', price: 350, description: 'نص شيش طاووق + أرز وسلطة' },
      {
        id: 'meal-mix-2',
        name: 'وجبة مكس 2',
        price: 300,
        description: 'ربع فرخة + صباع سجق + صباع كفتة + قطعة لحم + أرز أو مكرونة',
      },
      {
        id: 'meal-mix-3',
        name: 'وجبة مكس 3',
        price: 220,
        description: 'ربع فرخة + صباع كفتة + صباع سجق + أرز أو مكرونة',
      },
      {
        id: 'meal-mix-4',
        name: 'وجبة مكس 4',
        price: 400,
        description: 'ربع فرخة + صباع كفتة + صباع سجق + قطعتين لحم + أرز أو مكرونة',
      },
    ],
  },
  {
    id: 'trays',
    name: 'الصواني',
    icon: '🍽️',
    subtitle: 'للعزومات واللمة — الصينية دي عايزة لمة',
    items: [
      {
        id: 'tray-small',
        name: 'صينية صغيرة',
        price: 1650,
        description: 'نص فرخة + نص لحمة كفتة + ربع كباب + نص كفتة + ربع سجق',
      },
      {
        id: 'tray-medium',
        name: 'صينية وسط',
        price: 2600,
        description: 'نص لحمة + نص كفتة + ربع سجق + نص كباب + نص نيفة ضاني + نص فرخة',
      },
      {
        id: 'tray-large',
        name: 'صينية كبيرة',
        price: 3200,
        description: 'فرخة + نص نيفة ضاني + ربع كفتة فراخ + نص لحمة + نص كباب + نص كفتة + نص سجق',
      },
      {
        id: 'tray-mandi',
        name: 'صينية مندي',
        price: 4600,
        badge: 'الأكبر',
        description:
          'كتف + نص ريش + نص شيش طاووق + نص لحمة + نص كفتة + ربع سجق + نص كباب + ربع كفتة فراخ',
      },
    ],
  },
  {
    id: 'tagines',
    name: 'الطواجن',
    icon: '🍲',
    subtitle: 'بتتقدم مع سلطة خضراء وطحينة وعيش بلدي',
    servedWith: ['سلطة خضراء', 'طحينة', 'عيش بلدي'],
    items: [
      { id: 'tagine-meat-onion', name: 'طاجن لحمة بالبصل', price: 200 },
      { id: 'tagine-freekeh-meat', name: 'طاجن فريك باللحمة', price: 350 },
      { id: 'tagine-okra-meat', name: 'طاجن بامية باللحمة', price: 250 },
      { id: 'tagine-potato-meat', name: 'طاجن بطاطس باللحمة', price: 250 },
      { id: 'tagine-akawi', name: 'طاجن عكاوي', price: 400 },
      { id: 'tagine-kaware', name: 'طاجن كوارع', price: 400 },
      { id: 'tagine-freekeh', name: 'طاجن فريك سادة', price: 130 },
      { id: 'tagine-okra', name: 'طاجن بامية سادة', price: 50 },
      { id: 'tagine-molokhia', name: 'طاجن ملوخية سادة', price: 50 },
    ],
  },
  {
    id: 'service-mix',
    name: 'سيرفيس مشكل',
    icon: '🥘',
    subtitle: 'تشكيلة مشويات بالأرز والمكرونة',
    items: [
      { id: 'service-mix-1', name: 'سيرفيس مشكل 1', price: 540, description: 'نص كفتة وسجق + ربع فرخة + أرز ومكرونة' },
      { id: 'service-mix-2', name: 'سيرفيس مشكل 2', price: 730, description: 'نص كفتة + ربع سجق + ربع فرخة + أرز ومكرونة' },
      { id: 'service-mix-3', name: 'سيرفيس مشكل 3', price: 850, description: 'نص لحم + ربع كفتة + ربع سجق + أرز ومكرونة' },
    ],
  },
  {
    id: 'fried',
    name: 'المحمر والمقلي',
    icon: '🍗',
    items: [
      { id: 'fried-mombar', name: 'ممبار مقلي', price: 500 },
      { id: 'sambousek-cheese-kg', name: 'كيلو سمبوسك جبنة', price: 450 },
      { id: 'strips-kg', name: 'كيلو استربس بارد / حار', price: 550 },
      { id: 'roasted-meat-kg', name: 'كيلو لحمة محمرة', price: 800 },
    ],
  },
  {
    id: 'mahshi',
    name: 'المحاشي',
    icon: '🫑',
    items: [
      { id: 'mahshi-mix-kg', name: 'كيلو محشي مشكل', price: 400 },
      { id: 'vine-leaves-kg', name: 'كيلو محشي ورق عنب', price: 400 },
      { id: 'fried-appetizers-kg', name: 'كيلو مقبلات محمر', price: 500 },
    ],
  },
  {
    id: 'marinated',
    name: 'متبل بدون طهي',
    icon: '🥩',
    subtitle: 'لحوم متبلة وجاهزة — من غير طهي',
    items: [
      { id: 'raw-kofta-kg', name: 'كيلو كفتة لحم', price: 450 },
      { id: 'raw-chicken-kofta', name: 'كفتة فراخ', price: 430 },
      { id: 'raw-sausage-kg', name: 'كيلو سجق', price: 450 },
      { id: 'raw-burger-kg', name: 'كيلو برجر لحمة', price: 460 },
      { id: 'raw-tarb', name: 'طرب', price: 600 },
      { id: 'raw-shish-kg', name: 'كيلو شيش حلة', price: 500 },
      { id: 'raw-chicken-burger-kg', name: 'كيلو برجر فراخ', price: 460 },
      { id: 'raw-kursi-burger-kg', name: 'كيلو برجر كرسي', price: 450 },
      { id: 'raw-strips-cold-kg', name: 'كيلو استربس بارد', price: 450 },
      { id: 'raw-strips-hot-kg', name: 'كيلو استربس حار', price: 450 },
      { id: 'raw-nuggets-kg', name: 'كيلو ناجتس', price: 450 },
      { id: 'raw-kofta-fingers-kg', name: 'كيلو كفتة مصبعة', price: 500 },
    ],
  },
  {
    id: 'sides',
    name: 'السيرفيس',
    icon: '🍚',
    subtitle: 'أرز ومكرونة وشعرية',
    items: [
      { id: 'service-large', name: 'سيرفيس كبير', price: 120 },
      { id: 'service-medium', name: 'سيرفيس وسط', price: 100 },
      { id: 'basmati-rice', name: 'طبق أرز بسمتي', price: 40 },
      { id: 'pasta-plate', name: 'طبق مكرونة', price: 40 },
      { id: 'vermicelli-plate', name: 'طبق شعرية', price: 40 },
      { id: 'black-box-rice-pasta', name: 'علبة سودا أرز أو مكرونة', price: 50 },
    ],
  },
  {
    id: 'dessert',
    name: 'الحلو',
    icon: '🍮',
    items: [
      { id: 'om-ali', name: 'طبق أم علي', price: 200 },
      { id: 'om-ali-service', name: 'سيرفيس أم علي', price: 550 },
    ],
  },
];

/** القسم اللي بيظهر كـ "عروض وصواني العزومات" */
export const FEATURED_CATEGORY_ID = 'trays';
