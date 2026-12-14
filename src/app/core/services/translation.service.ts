import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'ar' | 'en';

export interface Translations {
  [key: string]: {
    ar: string;
    en: string;
  };
}

export const TRANSLATIONS: Translations = {
  // Brand
  'brand.name': { ar: 'كاركو', en: 'CARCO' },
  'brand.tagline': { ar: 'منصة السيارات الفاخرة', en: 'Luxury Automotive Atelier' },

  // Navbar
  'nav.home': { ar: 'الرئيسية', en: 'Home' },
  'nav.showroom': { ar: 'المعرض والسيارات', en: 'Showroom & Cars' },
  'nav.showroomCars': { ar: 'معرض السيارات', en: 'Showroom' },
  'nav.userCars': { ar: 'سوق الملاك', en: 'Owner Market' },
  'nav.about': { ar: 'من نحن', en: 'About' },
  'nav.services': { ar: 'خدماتنا', en: 'Services' },
  'nav.contact': { ar: 'تواصل معنا', en: 'Contact' },
  'nav.mobileExplore': { ar: 'اكتشف كاركو', en: 'Explore CARCO' },
  'nav.mobileAccount': { ar: 'الحساب والإعدادات', en: 'Account & Settings' },
  'nav.sellCar': { ar: 'اعرض سيارتك', en: 'Sell Your Car' },
  'nav.cart': { ar: 'سلة الطلبات', en: 'Cart' },
  'nav.adminDashboard': { ar: 'لوحة الأدمن', en: 'Admin Panel' },
  'nav.myAccount': { ar: 'حسابي', en: 'My Account' },
  'nav.login': { ar: 'تسجيل الدخول', en: 'Sign In' },
  'nav.register': { ar: 'حساب جديد', en: 'Sign Up' },
  'nav.logout': { ar: 'تسجيل الخروج', en: 'Sign Out' },
  'nav.language': { ar: 'EN', en: 'عربي' },
  'nav.searchPlaceholder': { ar: 'ابحث بالماركة أو الموديل...', en: 'Search brand or model...' },
  'nav.search': { ar: 'بحث', en: 'Search' },
  'nav.logoutConfirmTitle': { ar: 'تأكيد تسجيل الخروج', en: 'Confirm Sign Out' },
  'nav.logoutConfirmBody': { ar: 'هل أنت متأكد أنك تريد تسجيل الخروج من حسابك؟', en: 'Are you sure you want to sign out of your account?' },
  'nav.cancel': { ar: 'إلغاء', en: 'Cancel' },

  // Hero Section
  'hero.badge': { ar: 'الجيل الجديد لاقتناء واستئجار السيارات الفاخرة', en: 'Curated Luxury Automotive Experience' },
  'hero.titleMain': { ar: 'اقتنِ سيارتك المثالية', en: 'Acquire Your Dream' },
  'hero.titleHighlight': { ar: 'بفخامة وثقة', en: 'Automotive Icon' },
  'hero.subtitle': { ar: 'استكشف أسطولاً مختاراً بعناية للبيع والإيجار اليومي، أو اعرض سيارتك مباشرة أمام المهتمين بوضوح واحترافية.', en: 'Explore a carefully curated fleet for purchase and daily rental, or list your vehicle directly with complete clarity.' },
  'hero.searchPlaceholder': { ar: 'ابحث بالماركة أو الموديل (مثال: BMW, Porsche)...', en: 'Search by brand or model (e.g. BMW, Porsche)...' },
  'hero.allOperations': { ar: 'جميع العمليات', en: 'All Operations' },
  'hero.forSaleOnly': { ar: 'للبيع', en: 'For Sale' },
  'hero.forRentOnly': { ar: 'للإيجار', en: 'For Rent' },
  'hero.allBrands': { ar: 'جميع الماركات', en: 'All Brands' },
  'hero.searchBtn': { ar: 'استكشف الآن', en: 'Search' },
  'hero.exploreCta': { ar: 'تصفح المعرض', en: 'Explore Showroom' },
  'hero.sellCta': { ar: 'اعرض سيارتك', en: 'List Your Car' },

  // Stats
  'stats.verifiedCars': { ar: 'معرض متجدد', en: 'Curated Fleet' },
  'stats.certifiedInspect': { ar: 'فحص شامل للمواصفات', en: 'Verified Specifications' },
  'stats.happyClients': { ar: 'حجز وشراء مباشر', en: 'Direct Ordering' },

  // Home promotional sections
  'homePromo.discover.eyebrow': { ar: 'سيارات للبيع والإيجار', en: 'Curated Fleet' },
  'homePromo.discover.title': { ar: 'سيارتك التي تطمح إليها في انتظارك', en: 'Your next signature drive awaits' },
  'homePromo.discover.description': { ar: 'تصفح أسطول المعرض وإعلانات الملاك المعتمدة، وقارن المواصفات الدقيقة لاختيار الأنسب لذوقك وميزانيتك.', en: 'Browse showroom vehicles and verified owner listings, and compare specifications to choose what fits your lifestyle.' },
  'homePromo.discover.cta': { ar: 'اكتشف السيارات', en: 'Discover Vehicles' },
  'homePromo.discover.imageAlt': { ar: 'سيارة فاخرة على طريق مفتوح', en: 'Luxury car on an open road' },
  'homePromo.sell.eyebrow': { ar: 'اعرض سيارتك على كاركو', en: 'List Your Car on CARCO' },
  'homePromo.sell.title': { ar: 'بع سيارتك بأسلوب راقٍ وسريع', en: 'Sell your car with effortless prestige' },
  'homePromo.sell.description': { ar: 'أضف صور سيارتك عالية الجودة، وحدد السعر والمواصفات الكاملة ليصل إعلانك مباشرة إلى الباحثين الجادين.', en: 'Upload high-resolution photos, set your price and full specifications, and reach serious buyers directly.' },
  'homePromo.sell.cta': { ar: 'اعرض سيارتك الآن', en: 'List Your Car Now' },
  'homePromo.sell.imageAlt': { ar: 'سيارة جاهزة للعرض للبيع', en: 'Car ready to be listed for sale' },
  'homePromo.trade.eyebrow': { ar: 'خطوتك التالية', en: 'Your Next Chapter' },
  'homePromo.trade.title': { ar: 'ارتقِ بتجربة قيادتك القادمة', en: 'Elevate your next driving experience' },
  'homePromo.trade.description': { ar: 'سواء كنت تبحث عن الشراء الفوري أو الاستئجار اليومي أو عرض سيارتك الحالية، كاركو تمنحك مساراً منظماً وشفافاً.', en: 'Whether purchasing outright, booking a daily rental, or listing your current car, CARCO delivers a seamless journey.' },
  'homePromo.trade.cta': { ar: 'استكشف الخيارات', en: 'Explore Options' },
  'homePromo.trade.currentImageAlt': { ar: 'سيارة يمكن عرضها', en: 'Luxury coupe' },
  'homePromo.trade.nextImageAlt': { ar: 'سيارة أخرى للاختيار من السيارات المتاحة', en: 'Available vehicle option' },
  'homePromo.trust.eyebrow': { ar: 'معرض كاركو الرسمي', en: 'CARCO Flagship Showroom' },
  'homePromo.trust.title': { ar: 'اختر سيارتك بثقة مطلقة', en: 'Choose your vehicle with absolute confidence' },
  'homePromo.trust.description': { ar: 'سيارات مختارة بعناية فائقة مع عرض واضح للمواصفات والأسعار وتجربة طلب سلسة من التصفح حتى الاستلام.', en: 'Handpicked vehicles with transparent specifications, pricing, and a refined ordering flow from discovery to delivery.' },
  'homePromo.trust.cta': { ar: 'تصفح المعرض', en: 'Browse Showroom' },
  'homePromo.trust.imageAlt': { ar: 'سيارة داخل معرض سيارات حديث', en: 'Car inside a modern showroom' },

  // 3D Banner
  'banner3d.tag': { ar: 'الاستوديو التفاعلي 3D', en: '3D Interactive Studio' },
  'banner3d.title': { ar: 'استكشف منظور السيارة ثلاثي الأبعاد', en: 'Explore 3D Vehicle Perspective' },
  'banner3d.subtitle': { ar: 'اسحب للتفاعل مع المجسم وتغيير لون الهيكل', en: 'Drag to orbit & customize exterior finish' },
  'banner3d.colorRed': { ar: 'أحمر سباق', en: 'Racing Red' },
  'banner3d.colorSilver': { ar: 'فضي معدني', en: 'Silver Metallic' },
  'banner3d.colorBlue': { ar: 'أزرق كحلي', en: 'Deep Blue' },
  'banner3d.colorDark': { ar: 'أسود مَط', en: 'Matte Black' },

  // Sections & Car List
  'showroom.tag': { ar: 'معرض كاركو', en: 'Flagship Showroom' },
  'showroom.title': { ar: 'أحدث السيارات المختارة', en: 'Latest Curated Vehicles' },
  'showroom.viewAll': { ar: 'عرض كل سيارات المعرض', en: 'View Full Showroom' },
  'showroom.loading': { ar: 'جارٍ تحميل أحدث السيارات...', en: 'Loading latest vehicles...' },
  'showroom.empty': { ar: 'لا توجد سيارات بالمعرض حالياً.', en: 'No showroom cars available at the moment.' },

  'userMarket.tag': { ar: 'سوق الملاك', en: 'Owner Marketplace' },
  'userMarket.title': { ar: 'سيارات معروضة من الملاك مباشرة', en: 'Verified Owner Listings' },
  'userMarket.viewAll': { ar: 'عرض سوق الملاك', en: 'View Owner Listings' },
  'userMarket.sellCta': { ar: 'اعرض سيارتك الآن', en: 'List Your Car' },
  'userMarket.empty': { ar: 'لا توجد سيارات معروضة حالياً من الملاك.', en: 'No owner cars currently listed.' },

  // Car cards & Details
  'carCard.operation.sale': { ar: 'للبيع', en: 'For Sale' },
  'carCard.operation.rent': { ar: 'للإيجار', en: 'For Rent' },
  'carCard.operation.trade': { ar: 'للتبديل', en: 'For Trade' },
  'carCard.status.available': { ar: 'متاحة', en: 'Available' },
  'carCard.status.sold': { ar: 'تم البيع', en: 'Sold Out' },
  'carCard.price': { ar: 'السعر', en: 'Price' },
  'carCard.currency': { ar: 'ج.م', en: 'EGP' },
  'carCard.owner': { ar: 'المالك', en: 'Owner' },
  'carCard.category': { ar: 'الفئة', en: 'Category' },
  'carCard.year': { ar: 'الموديل', en: 'Year' },
  'carCard.kilometers': { ar: 'المسافة', en: 'Mileage' },
  'carCard.km': { ar: 'كم', en: 'km' },
  'carCard.transmission': { ar: 'ناقل الحركة', en: 'Transmission' },
  'carCard.fuelType': { ar: 'الوقود', en: 'Fuel' },
  'carCard.noImage': { ar: 'لا توجد صورة متاحة', en: 'No image available' },
  'carCard.viewDetails': { ar: 'التفاصيل', en: 'Details' },
  'carCard.viewSold': { ar: 'عرض التفاصيل', en: 'View Details' },
  'carCard.quickView': { ar: 'عرض التفاصيل', en: 'Quick View' },
  'carCard.addToCart': { ar: 'أضف للسلة', en: 'Add to Cart' },
  'carCard.inCart': { ar: 'في السلة', en: 'In Cart' },
  'carCard.soldOut': { ar: 'تم البيع', en: 'Sold Out' },
  'carCard.perDay': { ar: '/ يومياً', en: '/ day' },
  'carCard.book': { ar: 'طلب فوري', en: 'Order Now' },
  'carCard.bookRent': { ar: 'احجز الآن', en: 'Book Now' },
  'carCard.discount': { ar: 'خصم', en: 'OFF' },

  // Detail Modal & Page
  'detail.home': { ar: 'الرئيسية', en: 'Home' },
  'detail.cars': { ar: 'السيارات', en: 'Vehicles' },
  'detail.quantity': { ar: 'الكمية', en: 'Quantity' },
  'detail.rentalDays': { ar: 'عدد الأيام', en: 'Rental Days' },
  'detail.specsTitle': { ar: 'المواصفات الفنية', en: 'Technical Specifications' },
  'detail.descTitle': { ar: 'التفاصيل والوصف', en: 'Vehicle Overview' },
  'detail.featuresTitle': { ar: 'المميزات والكماليات', en: 'Features & Equipment' },
  'detail.relatedTitle': { ar: 'سيارات مشابهة قد تعجبك', en: 'Related Vehicles' },
  'detail.relatedSubtitle': { ar: 'خيارات أخرى متاحة من نفس الفئة', en: 'More curated options from this collection' },
  'detail.openFullPage': { ar: 'فتح الصفحة الكاملة', en: 'Full Page View' },
  'detail.forSaleBadge': { ar: 'متاحة للبيع الفوري', en: 'Available for Purchase' },
  'detail.forRentBadge': { ar: 'متاحة للإيجار اليومي', en: 'Available for Daily Rental' },

  // Catalog / Category Page
  'cars.title': { ar: 'استكشف أسطول السيارات', en: 'Explore the Vehicle Fleet' },
  'cars.showroomTitle': { ar: 'معرض CARCO الرسمي', en: 'CARCO Official Showroom' },
  'cars.userTitle': { ar: 'سوق سيارات الملاك', en: 'Owner Marketplace' },
  'cars.subtitle': { ar: 'تصفح سيارات المعرض والملاك المعتمدين باستخدام فلاتر البحث الدقيقة.', en: 'Browse showroom vehicles and verified owner listings with precision filters.' },
  'cars.showroomSubtitle': { ar: 'سيارات المعرض المتاحة للبيع الفوري أو الإيجار اليومي بمواصفات كاملة.', en: 'Showroom vehicles available for immediate purchase or daily rental with complete specifications.' },
  'cars.userSubtitle': { ar: 'سيارات معروضة مباشرة من الملاك بعد المراجعة والاعتماد.', en: 'Vehicles listed directly by their owners after quality review and approval.' },
  'cars.filters': { ar: 'تصفية النتائج', en: 'Refine Search' },
  'cars.reset': { ar: 'إعادة ضبط', en: 'Reset' },
  'cars.searchLabel': { ar: 'البحث بالاسم أو الماركة', en: 'Search by model or brand' },
  'cars.searchPlaceholder': { ar: 'مثال: Mercedes, BMW...', en: 'e.g. Mercedes, BMW...' },
  'cars.source': { ar: 'المصدر', en: 'Collection' },
  'cars.sourceAll': { ar: 'الكل', en: 'All' },
  'cars.categoryFilter': { ar: 'اختر مصدر السيارات', en: 'Select vehicle collection' },
  'cars.sourceShowroom': { ar: 'سيارات المعرض', en: 'Showroom Fleet' },
  'cars.sourceUser': { ar: 'سيارات الملاك', en: 'Owner Listings' },
  'cars.transaction': { ar: 'نوع العملية', en: 'Operation Type' },
  'cars.allTypes': { ar: 'الكل', en: 'All' },
  'cars.sale': { ar: 'بيع', en: 'Sale' },
  'cars.rent': { ar: 'إيجار', en: 'Rent' },
  'cars.priceRange': { ar: 'نطاق السعر (ج.م)', en: 'Price Range (EGP)' },
  'cars.minPrice': { ar: 'الحد الأدنى', en: 'Min' },
  'cars.maxPrice': { ar: 'الحد الأقصى', en: 'Max' },
  'cars.foundCount': { ar: 'عرض', en: 'Showing' },
  'cars.vehiclesCount': { ar: 'سيارات', en: 'vehicles' },
  'cars.sortBy': { ar: 'ترتيب حسب:', en: 'Sort by:' },
  'cars.sortNewest': { ar: 'الأحدث أولاً', en: 'Newest First' },
  'cars.sortPriceLow': { ar: 'السعر: الأقل للأعلى', en: 'Price: Low to High' },
  'cars.sortPriceHigh': { ar: 'السعر: الأعلى للأقل', en: 'Price: High to Low' },
  'cars.loading': { ar: 'جارٍ تحميل قائمة السيارات...', en: 'Loading vehicle fleet...' },
  'cars.noResults': { ar: 'لا توجد سيارات تطابق معايير البحث', en: 'No matching vehicles found' },
  'cars.noResultsSub': { ar: 'جرّب تعديل الفلاتر أو مسح كلمات البحث لعرض المزيد من الخيارات.', en: 'Try adjusting your filters or clearing search keywords to explore more options.' },
  'cars.showAllBtn': { ar: 'عرض جميع السيارات', en: 'Show All Vehicles' },

  // Cart Page
  'cart.eyebrow': { ar: 'مراجعة اختياراتك', en: 'Your Selection' },
  'cart.title': { ar: 'سلة الطلبات', en: 'Shopping Cart' },
  'cart.subtitle': { ar: 'راجع السيارات المختارة، عدّل الكمية أو مدة الإيجار، ثم انتقل لإتمام الطلب.', en: 'Review your selected vehicles, adjust quantities or rental days, and proceed to checkout.' },
  'cart.itemsCount': { ar: 'عناصر في السلة', en: 'items in cart' },
  'cart.clear': { ar: 'إفراغ السلة', en: 'Clear Cart' },
  'cart.remove': { ar: 'إزالة', en: 'Remove' },
  'cart.summaryTitle': { ar: 'ملخص الطلب', en: 'Order Summary' },
  'cart.subtotal': { ar: 'الإجمالي الفرعي', en: 'Subtotal' },
  'cart.itemsTotal': { ar: 'إجمالي الوحدات', en: 'Total Units' },
  'cart.feesNote': { ar: 'تتم مراجعة الطلب وتأكيد تفاصيل التسليم أو الإيجار مباشرة مع فريق CARCO.', en: 'Delivery and rental arrangements are confirmed directly with our concierge team.' },
  'cart.checkoutBtn': { ar: 'إتمام الطلب الآن', en: 'Proceed to Checkout' },
  'cart.continueShopping': { ar: 'متابعة تصفح السيارات', en: 'Continue Browsing' },
  'cart.emptyTitle': { ar: 'سلة الطلبات فارغة حالياً', en: 'Your cart is currently empty' },
  'cart.emptyDesc': { ar: 'استكشف معرض CARCO وأضف السيارات التي تود شرائها أو استئجارها إلى سلتك.', en: 'Explore the CARCO showroom and add vehicles you wish to purchase or rent.' },
  'cart.exploreBtn': { ar: 'استكشف المعرض', en: 'Explore Showroom' },

  // Checkout Page
  'checkout.eyebrow': { ar: 'خطوة واحدة لإتمام الحجز', en: 'Final Step' },
  'checkout.title': { ar: 'إتمام الطلب', en: 'Checkout' },
  'checkout.subtitle': { ar: 'أدخل بيانات التواصل والتسليم واختر وسيلة الدفع المفضلة لإرسال طلبك.', en: 'Enter your contact and delivery information and select your preferred payment method.' },
  'checkout.stepCustomer': { ar: 'بيانات العميل والتوصيل', en: 'Customer & Delivery Details' },
  'checkout.stepRental': { ar: 'فترة الإيجار المطلوبة', en: 'Rental Schedule' },
  'checkout.stepPayment': { ar: 'طريقة الدفع والملاحظات', en: 'Payment Method & Notes' },
  'checkout.fullName': { ar: 'الاسم بالكامل', en: 'Full Name' },
  'checkout.email': { ar: 'البريد الإلكتروني', en: 'Email Address' },
  'checkout.phone': { ar: 'رقم الهاتف', en: 'Phone Number' },
  'checkout.city': { ar: 'المدينة', en: 'City' },
  'checkout.address': { ar: 'العنوان بالتفصيل', en: 'Full Address' },
  'checkout.rentStart': { ar: 'تاريخ بدء الإيجار', en: 'Rental Start Date' },
  'checkout.rentEnd': { ar: 'تاريخ انتهاء الإيجار', en: 'Rental End Date' },
  'checkout.paymentMethod': { ar: 'طريقة الدفع', en: 'Payment Method' },
  'checkout.notes': { ar: 'ملاحظات إضافية (اختياري)', en: 'Additional Notes (Optional)' },
  'checkout.submitBtn': { ar: 'تأكيد وإرسال الطلب', en: 'Confirm & Submit Order' },
  'checkout.submitting': { ar: 'جارٍ إرسال الطلب...', en: 'Submitting Order...' },
  'checkout.backToCart': { ar: 'العودة إلى السلة', en: 'Back to Cart' },

  // Features
  'feature.inspection.title': { ar: 'شفافية تامة في المواصفات', en: 'Verified Transparency' },
  'feature.inspection.desc': { ar: 'عرض منظم لحالة السيارة، سنة الصنع، الكيلومترات، والقوة الحصانية لكل مركبة.', en: 'Clear presentation of vehicle condition, year, mileage, and performance specifications.' },
  'feature.instant.title': { ar: 'طلب وحجز إلكتروني مباشر', en: 'Seamless Online Ordering' },
  'feature.instant.desc': { ar: 'أضف السيارات إلى سلة الطلبات أو اطلبها فوراً وتابع حالة الطلب من حسابك.', en: 'Add vehicles to your cart or place an instant booking and track status from your account.' },
  'feature.safe.title': { ar: 'تواصل موثوق مع الملاك والمعرض', en: 'Trusted Showroom & Owners' },
  'feature.safe.desc': { ar: 'اعتماد الإعلانات قبل النشر وتواصل واضح ومباشر لإتمام كل صفقة باطمئنان.', en: 'Reviewed owner listings and direct showroom support for complete peace of mind.' },

  // Footer
  'footer.aboutTitle': { ar: 'عن CARCO', en: 'About CARCO' },
  'footer.aboutText': { ar: 'وجهتك الفاخرة لاستعراض وشراء واستئجار السيارات المختارة بعناية، مع سوق موثوق لملاك السيارات.', en: 'Your premier destination for discovering, purchasing, and renting curated vehicles alongside a trusted owner marketplace.' },
  'footer.exploreLinks': { ar: 'تصفح المنصة', en: 'Explore' },
  'footer.companyLinks': { ar: 'الشركة والخدمات', en: 'Company' },
  'footer.contact': { ar: 'التواصل والكونسيرج', en: 'Concierge & Contact' },
  'footer.phone': { ar: '+20 100 000 0000', en: '+20 100 000 0000' },
  'footer.email': { ar: 'info@carco.com', en: 'info@carco.com' },
  'footer.location': { ar: 'القاهرة، مصر', en: 'Cairo, Egypt' },
  'footer.hours': { ar: 'يومياً من 10 ص – 10 م', en: 'Daily 10:00 AM – 10:00 PM' },
  'footer.rights': { ar: 'جميع الحقوق محفوظة لمنصة كاركو.', en: 'All Rights Reserved — CARCO Luxury Motors.' },

  // Static information pages
  'info.about.eyebrow': { ar: 'عن كاركو', en: 'About CARCO' },
  'info.about.title': { ar: 'اختيار سيارتك يبدأ بتجربة أوضح وأرقى', en: 'A clearer, finer way to find your next car' },
  'info.about.intro': { ar: 'كاركو مساحة تجمع الباحثين عن السيارات الفاخرة بالمعرض وملاك السيارات، وتسهّل استكشاف الخيارات ومقارنة التفاصيل في مكان واحد.', en: 'CARCO brings car shoppers together with our flagship showroom and verified vehicle owners, making it effortless to explore options and compare details.' },
  'info.about.cta': { ar: 'استكشف السيارات', en: 'Explore Cars' },
  'info.about.imageAlt': { ar: 'سيارة في طريق مفتوح', en: 'A car on an open road' },
  'info.about.valuesTitle': { ar: 'تجربة مبنية حول احتياجك', en: 'An experience built around your needs' },
  'info.about.valuesIntro': { ar: 'سواء كنت تشتري أو تستأجر أو تعرض سيارتك، صُممت صفحات كاركو لتجعل الخطوات والمعلومات أسهل في الوصول.', en: 'Whether shopping, renting, or listing a car, CARCO is crafted to make every detail and next step clear.' },
  'info.about.value1.title': { ar: 'خيارات متنوعة', en: 'Curated Collections' },
  'info.about.value1.text': { ar: 'تصفّح سيارات المعرض وإعلانات الملاك من خلال تجربة موحدة.', en: 'Browse showroom vehicles and owner listings in one cohesive experience.' },
  'info.about.value2.title': { ar: 'تفاصيل واضحة', en: 'Transparent Specs' },
  'info.about.value2.text': { ar: 'راجع السعر والمواصفات والصور المتاحة قبل إتمام طلبك أو التواصل.', en: 'Review pricing, technical specifications, and photography before placing an order.' },
  'info.about.value3.title': { ar: 'خطوات أبسط', en: 'Effortless Flow' },
  'info.about.value3.text': { ar: 'انتقل من التصفح إلى سلة الطلبات أو أضف إعلان سيارتك في دقائق.', en: 'Move smoothly from browsing to checkout or publish your own vehicle listing.' },
  'info.about.stepsTitle': { ar: 'من التصفح إلى الخطوة التالية', en: 'From browsing to your next step' },
  'info.about.step1': { ar: 'حدد نوع العملية والمواصفات التي تهمك عبر الفلاتر الدقيقة.', en: 'Filter by collection, transaction type, and key specifications.' },
  'info.about.step2': { ar: 'قارن الخيارات المتاحة وافتح نافذة التفاصيل ومعرض الصور.', en: 'Compare options and inspect full galleries and technical data.' },
  'info.about.step3': { ar: 'أضف سيارتك إلى السلة وأرسل طلبك أو اعرض سيارتك الخاصة.', en: 'Add to cart and submit your order, or list your own car for review.' },
  'info.about.audienceEyebrow': { ar: 'كاركو لكل خطوة', en: 'CARCO for Every Journey' },
  'info.about.audienceTitle': { ar: 'سواء كنت تبحث أو تعرض سيارتك', en: 'Whether you are acquiring or listing' },
  'info.about.audienceIntro': { ar: 'ابدأ من احتياجك؛ ستجد مسارًا واضحًا لاستكشاف السيارات أو تجهيز إعلانك.', en: 'Start with your goal: explore available cars or prepare your own listing.' },
  'info.about.buyerTitle': { ar: 'تبحث عن سيارة؟', en: 'Looking for a car?' },
  'info.about.buyerText': { ar: 'استخدم البحث والفلاتر لمراجعة سيارات المعرض وإعلانات الملاك، ثم اطلب سيارتك بكل سهولة.', en: 'Use search and filters to review showroom cars and owner listings, then place your order effortlessly.' },
  'info.about.sellerTitle': { ar: 'ترغب في عرض سيارتك؟', en: 'Want to list your car?' },
  'info.about.sellerText': { ar: 'جهّز بيانات السيارة وصورها، وقدّم إعلانك للمراجعة من خلال حسابك.', en: 'Prepare your car details and photos, then submit your listing for review from your account.' },
  'info.services.eyebrow': { ar: 'خدمات كاركو', en: 'CARCO Services' },
  'info.services.title': { ar: 'كل ما تحتاجه لخطوتك القادمة', en: 'Everything for your next automotive move' },
  'info.services.intro': { ar: 'استخدم كاركو لاستكشاف سيارات المعرض، ومراجعة إعلانات الملاك، أو بدء عرض سيارتك.', en: 'Use CARCO to explore showroom cars, review owner listings, or publish your own vehicle.' },
  'info.services.browse.title': { ar: 'استكشف السيارات', en: 'Explore Fleet' },
  'info.services.browse.text': { ar: 'ابحث بين السيارات المتاحة واستخدم الفلاتر للوصول إلى خيارات أقرب لاحتياجك.', en: 'Browse available cars and use precision filters to find your ideal match.' },
  'info.services.showroom.title': { ar: 'سيارات المعرض', en: 'Showroom Vehicles' },
  'info.services.showroom.text': { ar: 'اطّلع على السيارات المعروضة من خلال صفحة المعرض وتعرّف على مواصفاتها.', en: 'View vehicles curated by the showroom with full technical specifications.' },
  'info.services.owner.title': { ar: 'إعلانات الملاك', en: 'Owner Listings' },
  'info.services.owner.text': { ar: 'تصفّح السيارات التي يعرضها أصحابها مباشرة بعد اعتماد الإعلان.', en: 'Explore cars listed directly by their owners after approval.' },
  'info.services.list.title': { ar: 'اعرض سيارتك', en: 'List Your Car' },
  'info.services.list.text': { ar: 'أضف بيانات سيارتك وصورها ليتم إرسال إعلانك للمراجعة قبل نشره.', en: 'Add your car details and photos, then submit your listing for review.' },
  'info.services.trade.title': { ar: 'حجز وشراء مرن', en: 'Sale & Daily Rental' },
  'info.services.trade.text': { ar: 'اختر بين الشراء المباشر أو الحجز اليومي مع تحديد التواريخ وطريقة الدفع.', en: 'Choose between immediate purchase or daily rental with flexible scheduling.' },
  'info.services.ctaTitle': { ar: 'ابدأ باكتشاف الخيارات المتاحة', en: 'Start exploring available options' },
  'info.services.ctaText': { ar: 'انتقل إلى المعرض واستخدم البحث والفلاتر للوصول إلى السيارة المناسبة.', en: 'Visit the showroom and use search and filters to find a suitable car.' },
  'info.services.cta': { ar: 'اذهب إلى المعرض', en: 'Go to Showroom' },
  'info.services.processEyebrow': { ar: 'خطوات بسيطة', en: 'Simple Steps' },
  'info.services.processTitle': { ar: 'رحلتك على كاركو', en: 'Your Journey on CARCO' },
  'info.services.processIntro': { ar: 'تصفّح الخيارات، راجع التفاصيل، ثم اختر الخطوة المناسبة لك.', en: 'Explore options, review details, and complete your reservation or listing.' },
  'info.services.step1.title': { ar: 'ابدأ بالبحث', en: 'Start Your Search' },
  'info.services.step1.text': { ar: 'افتح صفحة المعرض وابحث باسم السيارة أو استخدم الفلاتر المتاحة.', en: 'Open the showroom, search by vehicle name, or apply filters.' },
  'info.services.step2.title': { ar: 'راجع التفاصيل', en: 'Review Details' },
  'info.services.step2.text': { ar: 'قارن الصور والسعر والمواصفات الموجودة في كل إعلان.', en: 'Inspect photos, pricing, and full specifications for each car.' },
  'info.services.step3.title': { ar: 'أكمل خطوتك', en: 'Complete Your Step' },
  'info.services.step3.text': { ar: 'أضف السيارة إلى السلة أو أرسل طلبك، أو أنشئ إعلانك الخاص.', en: 'Add to cart and submit your order, or create your own listing.' },
  'info.contact.eyebrow': { ar: 'نحن هنا لمساعدتك', en: 'We Are Here to Help' },
  'info.contact.title': { ar: 'تواصل مع فريق كاركو', en: 'Get in Touch with CARCO' },
  'info.contact.intro': { ar: 'للاستفسارات عن السيارات أو الطلبات أو الإعلانات، تواصل معنا عبر بيانات الاتصال التالية.', en: 'For inquiries about vehicles, orders, or listings, reach us through the contact channels below.' },
  'info.contact.emailLabel': { ar: 'البريد الإلكتروني', en: 'Email' },
  'info.contact.phoneLabel': { ar: 'الهاتف', en: 'Phone' },
  'info.contact.email': { ar: 'راسلنا في أي وقت للاستفسارات العامة أو متابعة الطلبات.', en: 'Email us anytime for general inquiries or order support.' },
  'info.contact.phone': { ar: 'يمكنك الاتصال بنا للاستفسار عن خدمات المعرض والحجوزات.', en: 'Call us for showroom inquiries and booking assistance.' },
  'info.contact.hoursTitle': { ar: 'قبل التواصل', en: 'Before You Reach Out' },
  'info.contact.hoursText': { ar: 'للاستفسار عن سيارة محددة، جهّز اسم السيارة أو رقم الطلب حتى نتمكن من مساعدتك بشكل أسرع.', en: 'For inquiries about a specific car, keep its model name or order reference handy.' },
  'info.contact.browseCta': { ar: 'تصفح السيارات', en: 'Browse Cars' },
  'info.contact.faqEyebrow': { ar: 'معلومات مفيدة', en: 'Helpful Information' },
  'info.contact.faqTitle': { ar: 'إجابات على أسئلة شائعة', en: 'Frequently Asked Questions' },
  'info.contact.faqIntro': { ar: 'تفاصيل سريعة تساعدك قبل التصفح أو إتمام الطلب أو إضافة إعلانك.', en: 'Quick answers before you browse, place an order, or submit a listing.' },
  'info.contact.question1': { ar: 'كيف أصل للسيارة المناسبة؟', en: 'How do I find the right car?' },
  'info.contact.answer1': { ar: 'افتح صفحة المعرض واستخدم البحث والفلاتر، ثم راجع نافذة أو صفحة تفاصيل السيارة لمشاهدة كافة المواصفات.', en: 'Open the showroom and use search and filters, then inspect the vehicle details modal or page.' },
  'info.contact.question2': { ar: 'كيف أعرض سيارتي على كاركو؟', en: 'How can I list my car on CARCO?' },
  'info.contact.answer2': { ar: 'سجّل الدخول إلى حسابك، اختر إضافة سيارة، وأدخل البيانات والصور المطلوبة لإرسال الإعلان للمراجعة.', en: 'Sign in to your account, choose Add Car, and submit your vehicle details and photos for review.' },
  'info.contact.question3': { ar: 'كيف أتابع طلب الشراء أو الإيجار؟', en: 'How can I track my purchase or rental order?' },
  'info.contact.answer3': { ar: 'بعد إرسال الطلب عبر السلة أو الحجز المباشر، يمكنك متابعة حالته وتعديل بياناته من تبويب طلباتي في صفحة حسابك.', en: 'After submitting an order, track its status and update details anytime from the My Orders tab in your Account.' },
  'info.contact.question4': { ar: 'أين أتابع إعلانات سياراتي؟', en: 'Where can I manage my car listings?' },
  'info.contact.answer4': { ar: 'من صفحة حسابي يمكنك مراجعة إعلاناتك وتعديلها أو حذفها في أي وقت.', en: 'Visit your Account page to review, edit, or delete your submitted car listings.' }
};

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLangSubject = new BehaviorSubject<Language>('ar');
  public currentLang$: Observable<Language> = this.currentLangSubject.asObservable();

  constructor() {
    this.initLanguage();
  }

  private initLanguage(): void {
    const savedLang = localStorage.getItem('carco_lang') as Language;
    const lang = (savedLang === 'en' || savedLang === 'ar') ? savedLang : 'ar';
    this.setLanguage(lang);
  }

  public get currentLang(): Language {
    return this.currentLangSubject.value;
  }

  public setLanguage(lang: Language): void {
    localStorage.setItem('carco_lang', lang);
    this.currentLangSubject.next(lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }

  public toggleLanguage(): void {
    const nextLang: Language = this.currentLang === 'ar' ? 'en' : 'ar';
    this.setLanguage(nextLang);
  }

  public translate(key: string): string {
    const item = TRANSLATIONS[key];
    if (!item) {
      return key;
    }
    return item[this.currentLang] || item['ar'] || key;
  }

  public t(key: string): string {
    return this.translate(key);
  }
}
