export const PHONE = '01010941771'
export const WA = '201010941771'
export const MAP = 'https://www.google.com/maps/search/?api=1&query=Dr+Amr+Medhat+Ismailia'
export const MAP_EMBED = 'https://maps.google.com/maps?q=Dr+Amr+Medhat+Ismailia&output=embed'
// Real images from the clinic's public Facebook posts (via FindGlocal). Hotlinked for the demo only:
// permission from the clinic is required before launch; host local copies then.
export const IMG = {
  logo: 'https://graph.facebook.com/824736457619369/picture?type=large',
  zircon: 'https://img4.findglocal.com/628/435/1525493226284353.jpg',
  transform: 'https://img5.findglocal.com/743/645/1513972237436452.jpg',
}
type L = { en: string; ar: string }
export const treatments: { id: string; t: L; d: L; more: L }[] = [
  { id: 'Dental Implants', t: { en: 'Dental Implants', ar: 'زراعة الأسنان' }, d: { en: 'Replace missing teeth with stable, natural-looking restorations.', ar: 'تعويض الأسنان المفقودة بحلول ثابتة ومظهر طبيعي.' }, more: { en: 'Suitability is assessed after a clinical examination and imaging. Your dentist will explain the steps, healing time and alternatives.', ar: 'يتم تحديد مدى الملاءمة بعد الفحص والأشعة، ويشرح الطبيب المراحل وفترة التئام والبدائل.' } },
  { id: 'Zirconia Crowns', t: { en: 'Zirconia Crowns', ar: 'تيجان الزيركون' }, d: { en: 'Durable, natural-looking crowns shaped with precision.', ar: 'تيجان متينة بمظهر طبيعي ودقة في كل تفصيلة.' }, more: { en: 'Zirconia is chosen for strength and a natural appearance. Shade and shape are planned together with you.', ar: 'يُختار الزيركون لمتانته ومظهره الطبيعي، ويتم تحديد اللون والشكل معك.' } },
  { id: 'Cosmetic Dentistry', t: { en: 'Cosmetic Dentistry', ar: 'تجميل الأسنان' }, d: { en: 'Refine shape, shade and harmony of your smile.', ar: 'تحسين شكل ولون وتناسق الابتسامة.' }, more: { en: 'Options are discussed after examination so the plan fits your face, teeth and goals.', ar: 'تُناقش الخيارات بعد الفحص لتناسب وجهك وأسنانك وأهدافك.' } },
  { id: 'Smile Transformations', t: { en: 'Smile Transformations', ar: 'تحويل الابتسامة' }, d: { en: 'A personalised plan combining treatments for a complete result.', ar: 'خطة مخصصة تجمع عدة علاجات لنتيجة متكاملة.' }, more: { en: 'Results vary from patient to patient. A consultation defines what is realistic for you.', ar: 'تختلف النتائج من مريض لآخر، والاستشارة تحدد المتوقع في حالتك.' } },
  { id: 'Orthodontics', t: { en: 'Orthodontics', ar: 'تقويم الأسنان' }, d: { en: 'Align teeth for better function and appearance.', ar: 'تصحيح وضع الأسنان لوظيفة ومظهر أفضل.' }, more: { en: 'Treatment type and duration depend on your case and are explained at consultation.', ar: 'يعتمد نوع العلاج ومدته على حالتك ويُشرح في الاستشارة.' } },
  { id: 'Gum Care & Prevention', t: { en: 'Gum Care & Prevention', ar: 'العناية باللثة والوقاية' }, d: { en: 'Proper care is the first step toward stronger teeth.', ar: 'العناية السليمة هي الخطوة الأولى لأسنان أقوى.' }, more: { en: 'Regular check-ups and cleaning help protect gums and long-term results.', ar: 'الفحص الدوري والتنظيف يحميان اللثة والنتائج على المدى الطويل.' } },
  { id: 'General Dental Care', t: { en: 'General Dental Care', ar: 'الرعاية العامة للأسنان' }, d: { en: 'Examinations, fillings and everyday dental needs.', ar: 'الفحص والحشوات واحتياجات الأسنان اليومية.' }, more: { en: 'Details of services are confirmed with the clinic. Contact us to ask.', ar: 'تفاصيل الخدمات تؤكدها العيادة، تواصل معنا للاستفسار.' } },
]
export const gallery: { src: string; cat: string; cap: L; real: boolean }[] = [
  { src: IMG.transform, cat: 'Smile Transformations', cap: { en: 'A Transformation You Can Smile About (clinic post, Aug 2026)', ar: 'تحويل تبتسم له (منشور العيادة)' }, real: true },
  { src: IMG.zircon, cat: 'Zirconia Crowns', cap: { en: 'Zirconia: durability, natural look, precision (clinic post, Aug 2026)', ar: 'الزيركون: متانة ومظهر طبيعي ودقة (منشور العيادة)' }, real: true },
]
export const pts: Record<string, { en: string[]; ar: string[] }> = {
  'Dental Implants': { en: ['Clinical exam & imaging first', 'Plan explained step by step', 'Alternatives discussed'], ar: ['فحص وأشعة أولًا', 'شرح الخطة خطوة بخطوة', 'مناقشة البدائل'] },
  'Zirconia Crowns': { en: ['Strength & natural appearance', 'Shade and shape planned with you', 'Precision in every detail'], ar: ['متانة ومظهر طبيعي', 'اختيار اللون والشكل معك', 'دقة في كل تفصيلة'] },
  'Cosmetic Dentistry': { en: ['Shape, shade, harmony', 'Plan fits your face and goals', 'Options after examination'], ar: ['الشكل واللون والانسجام', 'خطة تناسب وجهك وأهدافك', 'خيارات بعد الفحص'] },
  'Smile Transformations': { en: ['One plan, several treatments', 'Realistic expectations', 'Results vary by patient'], ar: ['خطة واحدة لعدة علاجات', 'توقعات واقعية', 'تختلف النتائج من مريض لآخر'] },
  Orthodontics: { en: ['Better alignment & function', 'Type and duration by case', 'Explained at consultation'], ar: ['تناسق ووظيفة أفضل', 'النوع والمدة حسب الحالة', 'تُشرح في الاستشارة'] },
  'Gum Care & Prevention': { en: ['Regular check-ups', 'Professional cleaning', 'Protects long-term results'], ar: ['فحص دوري', 'تنظيف احترافي', 'يحمي النتائج طويلة المدى'] },
  'General Dental Care': { en: ['Examinations', 'Everyday dental needs', 'Services confirmed by the clinic'], ar: ['الفحوصات', 'احتياجات الأسنان اليومية', 'الخدمات تؤكدها العيادة'] },
}
gallery.push(
  { src: '', cat: 'Cosmetic Dentistry', cap: { en: 'Cosmetic case photos: add with clinic permission', ar: 'صور حالات التجميل: تُضاف بإذن العيادة' }, real: false },
  { src: '', cat: 'Orthodontics', cap: { en: 'Orthodontic case photos: add with clinic permission', ar: 'صور حالات التقويم: تُضاف بإذن العيادة' }, real: false },
)
