/** صنف واحد في المنيو */
export interface MenuItem {
  /** معرّف ثابت بالإنجليزي — يُستخدم كاسم لصورة الصنف */
  id: string;
  /** اسم الصنف كما في المنيو المطبوع */
  name: string;
  /** السعر بالجنيه. null = السعر غير موجود في المنيو */
  price: number | null;
  /** وصف / مكونات الصنف (من المنيو) */
  description?: string;
  /** بيقدم مع إيه (سلطة، طحينة، عيش…) */
  servedWith?: string[];
  /** مسار الصورة داخل public — مثال: images/menu/grilled-chicken.webp */
  image?: string;
  /** علامة مميزة تظهر على الكارت — مثال: "اختيار الشيف" */
  badge?: string;
}

/** قسم في المنيو */
export interface MenuCategory {
  id: string;
  name: string;
  /** أيقونة كبيرة (إيموجي) تساعد اللي مش بيقرا يعرف القسم */
  icon: string;
  subtitle?: string;
  /** صورة القسم (اختياري) */
  image?: string;
  /** "بيقدم مع" الافتراضي لكل أصناف القسم */
  servedWith?: string[];
  items: MenuItem[];
}

export interface RestaurantInfo {
  name: string;
  kind: string;
  tagline: string;
  headline: string;
  subheadline: string;
  address: string;
  /** أرقام التليفون كما في الفلاير */
  phones: string[];
  /** مواعيد العمل — تتعدل لما المطعم يبعتها */
  hours: string;
  /** صورة الـ Hero (اختياري — لحد ما توصل الصور) */
  heroImage?: string;
  /** روابط السوشيال — اللي فاضي مش بيظهر */
  social: { instagram: string; facebook: string; tiktok: string; googleMaps: string };
}
