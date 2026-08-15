// Static showcase data for the customer-facing site.
// In production this is exactly what src/services/api.js should fetch from
// a real backend instead — see that file for the swap points.

export const BESTSELLERS = [
  { icon: '🍰', name: 'Strawberry Dream', nameAr: 'حلم الفراولة', tag: 'Best Seller', tagAr: 'الأكثر مبيعاً', price: '$34' },
  { icon: '🎂', name: 'Chocolate Truffle Tier', nameAr: 'طبقات الشوكولاتة الفاخرة', tag: 'Signature', tagAr: 'طبق مميز', price: '$48' },
  { icon: '🧁', name: 'Vanilla Bean Cupcakes (6)', nameAr: 'كب كيك الفانيليا (6)', tag: 'Fan Favorite', tagAr: 'المفضل لدى الجميع', price: '$18' },
  { icon: '🍪', name: 'Sea Salt Cookies (8)', nameAr: 'كوكيز ملح البحر (8)', tag: 'New', tagAr: 'جديد', price: '$14' },
  { icon: '🍫', name: 'Dark Chocolate Ganache', nameAr: 'جاناش الشوكولاتة الداكنة', tag: 'Rich & Bold', tagAr: 'غني وقوي المذاق', price: '$40' },
  { icon: '🌸', name: 'Rose Pistachio Macarons', nameAr: 'ماكارون الورد والفستق', tag: 'Delicate', tagAr: 'رقيق المذاق', price: '$22' },
];

export const CATEGORIES = [
  { icon: '🎂', name: 'Birthday Cakes', nameAr: 'كعكات أعياد الميلاد' },
  { icon: '💍', name: 'Wedding Cakes', nameAr: 'كعكات الأفراح' },
  { icon: '🧁', name: 'Cupcakes', nameAr: 'كب كيك' },
  { icon: '🍪', name: 'Cookies', nameAr: 'كوكيز' },
  { icon: '🍫', name: 'Chocolate', nameAr: 'شوكولاتة' },
  { icon: '🌸', name: 'Macarons', nameAr: 'ماكارون' },
];

export const FRESH = [
  { icon: '🥐', name: 'Almond Croissant', nameAr: 'كرواسون اللوز' },
  { icon: '🍩', name: 'Glazed Donuts', nameAr: 'دونات مزجج' },
  { icon: '🍞', name: 'Brioche Loaf', nameAr: 'رغيف بريوش' },
  { icon: '🧇', name: 'Belgian Waffles', nameAr: 'وافل بلجيكي' },
];

export const REVIEWS = [
  { name: 'Layla A.', text: 'The wedding cake was the centrepiece of our whole reception — guests are still talking about it months later.', textAr: 'كانت كعكة الفرح هي محور حفل الاستقبال بالكامل — ما زال ضيوفنا يتحدثون عنها حتى الآن.' },
  { name: 'Omar K.', text: 'Ordered the chocolate truffle tier for a birthday. Rich, not too sweet, and beautifully finished.', textAr: 'طلبت طبقات الشوكولاتة الفاخرة لعيد ميلاد. طعم غني وغير مبالغ في الحلاوة، وتشطيب رائع.' },
  { name: 'Nadia S.', text: 'Their macarons rival anything I had in Paris. Delicate shell, soft centre, perfect every time.', textAr: 'الماكارون هنا ينافس أفضل ما تذوقته في باريس. قشرة رقيقة وحشوة طرية ومثالية في كل مرة.' },
];

export const HERO_FLOATER_EMOJIS = ['🍡', '🍪', '💗', '🍒', '🌸', '🫘'];
export const GALLERY_ITEMS = ['🎂', '🍓', '🧁', '🍰', '🍫', '🌸'];
