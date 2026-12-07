'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const english = Object.fromEntries($$('[data-i18n]').map(el => [el.dataset.i18n, el.innerHTML]));
const arabic = {
  skip:'انتقل إلى المحتوى', navDiscover:'اكتشف',navHow:'كيف يعمل',navCommunity:'كن شريكاً معنا',navHelp:'المساعدة',navMarkets:'أسواقنا',getApp:'احصل على التطبيق',chooseMarket:'اختر السوق',malaysia:'ماليزيا',nigeria:'نيجيريا',oman:'عُمان',indonesia:'إندونيسيا',nextMarkets:'عُمان وإندونيسيا — قريباً',slogan:'سوقك العربي عبر الإنترنت',
  tabAll:'تعرّف على الهدهد',tabAllSub:'أقرب إلى ما تحب',tabShop:'تسوّق معنا',tabShopSub:'اكتشف مفضلاتك اليومية',tabSell:'انمُ معنا',tabSellSub:'انقل متجرك إلى الإنترنت',tabDeliver:'وصّل معنا',tabDeliverSub:'تواصل مع مجتمعك',
  discoverEyebrow:'كل ما تحب، أقرب إليك',discoverTitle:'احتياجات يومية.<br>بروح عربية.',discoverIntro:'من وجبتك المفضلة إلى عطر يعبّر عنك. اكتشف المتاجر المحلية والمنتجات التي تحبها، في مكان واحد.',foodTitle:'المأكولات والمطاعم',foodText:'مذاق يشبه البيت، يصل إليك.',fragranceTitle:'العود والعطور',fragranceText:'روائح تحمل حكايات.',fashionTitle:'الأزياء والبوتيكات',fashionText:'أسلوبك. وتقاليدك.',groceryTitle:'البقالة والمزيد',groceryText:'احتياجاتك الصغيرة، بكل سهولة.',
  oneApp:'تطبيق واحد. وإمكانات أكثر.',previewNote:'معاينة توضيحية للتطبيق',howEyebrow:'اكتشف. اطلب. واستمتع.',howTitle:'مفضلاتك القادمة.<br>على بُعد نقرات.',howIntro:'طريقة أبسط للتواصل مع المتاجر واكتشاف المنتجات التي تحبها.',step1Title:'اكتشف مفضلاتك',step1Text:'حدّد موقعك وتصفّح المتاجر والمنتجات المتاحة بالقرب منك.',step2Title:'اختر ما تحب',step2Text:'أضف منتجاتك إلى السلة وراجع المبلغ الإجمالي وخيارات الدفع المتاحة في التطبيق.',step3Title:'ابقَ على اطلاع',step3Text:'تابع طلبك وتواصل مع التاجر أو شريك التوصيل خلال رحلته إليك.',startExploring:'ابدأ الاكتشاف',coverageNote:'تختلف المنتجات وخيارات الدفع والتوصيل حسب الموقع.',
  communityEyebrow:'معاً، نصنع أشياء جميلة',communityTitle:'سوق واحد.<br>ومجتمع متكامل.',communityIntro:'وراء كل طلب متجر محلي وشريك توصيل وعلاقة جديدة. لك مكان بيننا.',customerLabel:'للعملاء',customerTitle:'اكتشف المزيد<br>مما تحب.',customerText:'اكتشف مفضلاتك العربية وتواصل مع المتاجر المحلية، أينما يأخذك يومك.',customerCta:'ابدأ رحلتك كعميل',merchantLabel:'للتجّار',merchantTitle:'عميلك القادم<br>بانتظارك.',merchantText:'اعرض منتجاتك عبر الإنترنت وأدر طلباتك وعرّف مجتمعاً أوسع بمتجرك.',merchantCta:'انضم كتاجر',deliveryLabel:'لشركاء التوصيل',deliveryTitle:'أوصل ما يحبّونه<br>إلى أبوابهم.',deliveryText:'ساعد الطلبات المحلية على الوصول إلى وجهتها، وابقَ على تواصل مع العملاء والتجّار.',deliveryCta:'انضم كشريك توصيل',
  marketsEyebrow:'جذور محلية. وآفاق جديدة.',marketsTitle:'أماكن مختلفة.<br>وروابط مشتركة.',marketsText:'نقرّب المتاجر العربية والمجتمعات في ماليزيا ونيجيريا. والمزيد قادم.',marketsNote:'تختلف تغطية الخدمة وإتاحة انضمام الشركاء حسب المدينة.',currentMarket:'استكشف هذا السوق',comingSoon:'قريباً',
  faqEyebrow:'نحن هنا للمساعدة',faqTitle:'أسئلة مهمة.<br>وإجابات بسيطة.',faqIntro:'بعض المعلومات المفيدة قبل أن تبدأ.',contactTeam:'تواصل مع فريقنا',faq1Q:'ما هو alhudahuda؟',faq1A:'alhudahuda هو سوق عربي عبر الإنترنت يجمع العملاء والتجّار وشركاء التوصيل. اكتشف المأكولات والعطور والأزياء والمنتجات اليومية من خلال تطبيق الهاتف.',faq2Q:'أين يمكنني استخدام alhudahuda؟',faq2A:'أسواقنا الحالية هي ماليزيا ونيجيريا. تحقّق من موقعك في التطبيق للاطلاع على المتاجر المتاحة وتغطية التوصيل. عُمان وإندونيسيا قريباً، ولم تُعلن مواعيد الإطلاق بعد.',faq3Q:'هل يمكنني تقديم طلب عبر هذا الموقع؟',faq3A:'يتم التسوّق وإتمام الطلبات عبر تطبيق alhudahuda. يساعدك هذا الموقع على استكشاف السوق والوصول إلى التطبيق والتعرّف على طريقة الانضمام إلى مجتمعنا.',faq4Q:'كيف أنضم كتاجر أو شريك توصيل؟',faq4A:'اختر «انضم كتاجر» أو «انضم كشريك توصيل» أعلاه للاطلاع على خطوات الاستعداد في سوقك. سيؤكّد فريق alhudahuda شروط الأهلية والمستندات المطلوبة وإتاحة الانضمام.',faq5Q:'ما خيارات الدفع والتوصيل المتاحة؟',faq5A:'تعتمد وسائل الدفع ورسوم التوصيل والتغطية على سوقك وموقعك. راجع الخيارات والمبلغ الإجمالي المعروض في التطبيق قبل تأكيد الطلب.',faq6Q:'هل يتوفر التطبيق على أندرويد وآيفون؟',faq6A:'ستجد روابطنا الرسمية على Google Play وApp Store أدناه. تعتمد إتاحة التطبيق على منطقتك والموافقة على إصداره. إذا لم تظهر صفحة التطبيق بعد، تواصل مع فريقنا للحصول على أحدث معلومات الوصول.',
  downloadEyebrow:'خذ سوقك معك أينما ذهبت',downloadTitle:'أشياء تحبها.<br>على بُعد نقرة.',downloadText:'سوقك العربي عبر الإنترنت.<br>ابدأ عندما تكون مستعداً.',getItOn:'احصل عليه من',viewOn:'اعرضه على',storeNote:'تختلف إتاحة التطبيق حسب المنطقة والموافقة على الإصدار.',closerTag:'أقرب إلى ما تحب.',footerTag:'متجذّر في الثقافة.<br>ومتصل بالمجتمع.',footerExplore:'استكشف',footerJoin:'انضم إلى المجتمع',forCustomers:'للعملاء',forMerchants:'للتجّار',forDelivery:'لشركاء التوصيل',footerHelp:'المساعدة والأسئلة الشائعة',footerPolicies:'معلومات مفيدة',privacy:'سياسة الخصوصية',acceptableUse:'الاستخدام المقبول',shipping:'سياسة الشحن',returns:'الإرجاع واسترداد المبالغ',deleteAccount:'حذف الحساب',copyright:'© 2026 ALHUDAHUDA SERVICES. جميع الحقوق محفوظة.',footerCountries:'ماليزيا · نيجيريا · والمزيد قريباً'
};

function readPreference(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } }
function savePreference(key, value) { try { localStorage.setItem(key, value); } catch {} }
const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
let language = ['en', 'ar'].includes(requestedLanguage) ? requestedLanguage : (readPreference('alhudahuda-language', 'en') === 'ar' ? 'ar' : 'en');
let country = readPreference('alhudahuda-country', 'MY') === 'NG' ? 'NG' : 'MY';
let slide = 0;
let dialogContext = null;
let dialogOpener = null;
let toastTimer;
const text = (en, ar) => language === 'ar' ? ar : en;
const countryName = () => country === 'MY' ? text('Malaysia','ماليزيا') : text('Nigeria','نيجيريا');
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const slides = [
  {image:'arabian-still-life.png',en:{title:'Closer to<br>what you <span>love.</span>',description:'The flavours, fragrances and everyday finds that feel like home. Discover them all with alhudahuda.',primary:'Discover the app',secondary:'Explore the marketplace',caption:'A taste of home. A world of discovery.',alt:'Arabian coffee, dates and oud perfume in warm sunlight'},ar:{title:'أقرب إلى<br>ما <span>تحب.</span>',description:'نكهات وعطور ومنتجات يومية تشبه البيت. اكتشفها جميعاً مع alhudahuda.',primary:'اكتشف التطبيق',secondary:'استكشف السوق',caption:'مذاق يشبه البيت. وعالم من الاكتشاف.',alt:'قهوة عربية وتمور وعطر عود في ضوء الشمس'},href:'#download',secondaryHref:'#discover'},
  {image:'hero-customers.png',en:{title:'A world of<br><span>favourites.</span>',description:'From familiar flavours to something wonderfully new. Explore Arabian shops and products in your local community.',primary:'Start shopping',secondary:'See how it works',caption:'Discover. Order. Enjoy.',alt:'Shopping in alhudahuda with Arabian products around a phone'},ar:{title:'عالم من<br><span>المفضلات.</span>',description:'من النكهات المألوفة إلى اكتشافات جديدة. تصفّح المتاجر العربية والمنتجات في مجتمعك المحلي.',primary:'ابدأ التسوّق',secondary:'تعرّف على طريقة العمل',caption:'اكتشف. اطلب. واستمتع.',alt:'تطبيق alhudahuda محاط بمنتجات عربية'},href:'#download',secondaryHref:'#how-it-works'},
  {image:'hero-merchants.png',en:{title:'Your business.<br><span>New possibilities.</span>',description:'Bring your shop to more people. Showcase your products, manage your orders and grow with your community.',primary:'Become a merchant',secondary:'Meet the community',caption:'Local businesses. Wider connections.',alt:'Merchant catalogue and parcels in alhudahuda'},ar:{title:'متجرك.<br><span>وفرص جديدة.</span>',description:'أوصل متجرك إلى المزيد من الناس. اعرض منتجاتك وأدر طلباتك وانمُ مع مجتمعك.',primary:'انضم كتاجر',secondary:'تعرّف على مجتمعنا',caption:'متاجر محلية. وروابط أوسع.',alt:'كتالوج التاجر والطرود في alhudahuda'},href:'#community',secondaryHref:'#community',join:'merchant'},
  {image:'hero-delivery.png',en:{title:'Every delivery.<br><span>A connection.</span>',description:'Be part of the journey from local shops to happy doorsteps. Discover delivery opportunities with alhudahuda.',primary:'Become a delivery partner',secondary:'Meet the community',caption:'Good things, on their way.',alt:'Delivery tracking and rider chat in alhudahuda'},ar:{title:'كل توصيل.<br><span>ورابط جديد.</span>',description:'كن جزءاً من الرحلة من المتاجر المحلية إلى أبواب العملاء. اكتشف فرص التوصيل مع alhudahuda.',primary:'انضم كشريك توصيل',secondary:'تعرّف على مجتمعنا',caption:'أشياء جميلة، في الطريق إليك.',alt:'تتبّع التوصيل ومحادثة المندوب في alhudahuda'},href:'#community',secondaryHref:'#community',join:'delivery'}
];

function renderSlide() {
  const data = slides[slide], content = data[language];
  $('#hero-title').innerHTML = content.title;
  $('#hero-description').textContent = content.description;
  const primary = $('#hero-primary');
  primary.textContent = content.primary; primary.href = data.href;
  if (data.join) primary.dataset.join = data.join; else delete primary.dataset.join;
  $('#hero-secondary').textContent = content.secondary;
  $('#hero-secondary').href = data.secondaryHref;
  $('#hero-photo').src = `assets/${data.image}?v=20261206-3`;
  $('#hero-photo').alt = content.alt;
  $('#hero-image-caption').textContent = content.caption;
  $('#hero-panel').dataset.slide = String(slide);
  $('#hero-panel').setAttribute('aria-labelledby',`hero-tab-${slide}`);
  $$('[data-slide]').forEach(el => {const selected=Number(el.dataset.slide)===slide;el.setAttribute('aria-selected',String(selected));el.tabIndex=selected?0:-1;});
}

function renderCountry() {
  $('#country-label').textContent = countryName();
  $('#country-trigger').setAttribute('aria-label',text(`Choose market: ${countryName()}`,`اختر السوق: ${countryName()}`));
  $('#hero-market-text').textContent = text(`Discover alhudahuda in ${countryName()}`,`اكتشف alhudahuda في ${countryName()}`);
  $$('[data-country]').forEach(button=>{ $('.country-check',button).textContent=button.dataset.country===country?'✓':'';button.setAttribute('aria-pressed',String(button.dataset.country===country)); });
  $$('[data-select-country]').forEach(button=>{const selected=button.dataset.selectCountry===country;button.setAttribute('aria-pressed',String(selected));$('.market-choice',button).textContent=selected?'✓':'';});
}

function setLanguage(next) {
  language = next === 'ar' ? 'ar' : 'en';
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  // One shared support number for all markets. The visitor sends the message themselves.
  const whatsappMessage = text("Hello alhudahuda, I visited your website and would like to make an enquiry.", "مرحباً alhudahuda، زرت موقعكم الإلكتروني وأود الاستفسار.");
  const whatsappLink = 'https://wa.me/2348063202258?text=' + encodeURIComponent(whatsappMessage);
  $$('[data-whatsapp-chat]').forEach(el => {
    el.href = whatsappLink;
    el.setAttribute('aria-label', text('Chat with alhudahuda on WhatsApp', 'تواصل مع alhudahuda عبر واتساب'));
    el.title = text('Chat with us on WhatsApp', 'تواصل معنا عبر واتساب');
  });
  const whatsappLabel = $('.whatsapp-chat-label');
  if (whatsappLabel) whatsappLabel.textContent = text('Need help? Chat with us!', 'هل تحتاج إلى مساعدة؟ تواصل معنا!');

  $$('[data-i18n]').forEach(el=>{el.innerHTML=language==='ar'?(arabic[el.dataset.i18n]??english[el.dataset.i18n]):english[el.dataset.i18n];});
  const toggle=$('#language-toggle');toggle.textContent=language==='ar'?'English':'العربية';toggle.lang=language==='ar'?'en':'ar';toggle.setAttribute('aria-label',text('Switch to Arabic','Switch to English'));
  $('#menu-toggle').setAttribute('aria-label',text('Open menu','فتح القائمة'));
  $('[data-close]').setAttribute('aria-label',text('Close dialog','إغلاق النافذة'));
  $('.desktop-nav').setAttribute('aria-label',text('Main navigation','القائمة الرئيسية'));
  $('#mobile-menu').setAttribute('aria-label',text('Mobile navigation','قائمة الهاتف'));
  $('.hero').setAttribute('aria-label',text('Discover alhudahuda','اكتشف alhudahuda'));
  $$('.brand').forEach(el=>el.setAttribute('aria-label',text('alhudahuda home','الصفحة الرئيسية لـ alhudahuda')));
  $('.how-visual>img').alt=text('alhudahuda shopping app surrounded by Arabian coffee, dates and fragrances','تطبيق alhudahuda للتسوّق محاط بالقهوة العربية والتمور والعطور');
  $$('.community-image img').forEach((el,i)=>el.alt=text(['Discover products through the alhudahuda app','Products and parcels beside the alhudahuda merchant catalogue','Delivery tracking and rider communication in alhudahuda'][i],['اكتشف المنتجات عبر تطبيق alhudahuda','منتجات وطرود بجانب كتالوج التاجر في alhudahuda','تتبّع التوصيل والتواصل مع المندوب في alhudahuda'][i]));
  $$('.store-badge').forEach((el,i)=>el.setAttribute('aria-label',text(`View alhudahuda on ${i===0?'Google Play':'the App Store'}`,`اعرض alhudahuda على ${i===0?'Google Play':'App Store'}`)));
  $$('.hero-tabs')[0].setAttribute('aria-label',text('Explore alhudahuda','استكشف alhudahuda'));
  $$('[data-language]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.language===language)));
  renderSlide();renderCountry();
  if(dialogContext)renderDialog();
  savePreference('alhudahuda-language',language);
  $$('a[href^="https://alhudahuda.com/"]').forEach(link=>{
    const url = new URL(link.href);
    if(url.pathname.endsWith('.html')){url.searchParams.set('lang',language);link.href=url.href;}
  });
  try { const url = new URL(window.location.href); url.searchParams.set('lang',language); history.replaceState(null,'',url); } catch {}
}

function notify(message) {
  clearTimeout(toastTimer);const toast=$('#toast');toast.textContent=message;toast.hidden=false;
  toastTimer=setTimeout(()=>{toast.hidden=true;},4500);
}

function chooseCountry(next, announce=true) {
  country=next==='NG'?'NG':'MY';savePreference('alhudahuda-country',country);renderCountry();
  $('#country-menu').hidden=true;$('#country-trigger').setAttribute('aria-expanded','false');
  if(announce)notify(text(`${countryName()} selected. Check local availability in the app.`,`تم اختيار ${countryName()}. تحقّق من الخدمات المحلية المتاحة في التطبيق.`));
}

const categoryData = {
  food:{icon:'food',title:'foodTitle',en:{description:'Familiar flavours, new favourites and food that brings people together. Discover the restaurants available in your local marketplace.',tags:['Arabian meals','Restaurant favourites','Coffee & treats']},ar:{description:'نكهات مألوفة ومفضلات جديدة وطعام يجمع الناس. اكتشف المطاعم المتاحة في سوقك المحلي.',tags:['وجبات عربية','مفضلات المطاعم','القهوة والحلويات']}},
  fragrance:{icon:'perfume',title:'fragranceTitle',en:{description:'Explore the world of Arabian perfumery. Find local shops offering distinctive fragrances and thoughtful gifts.',tags:['Oud','Perfume','Bakhoor']},ar:{description:'استكشف عالم العطور العربية. اعثر على متاجر محلية تقدّم روائح مميزة وهدايا جميلة.',tags:['العود','العطور','البخور']}},
  fashion:{icon:'fashion',title:'fashionTitle',en:{description:'Discover Arabian fashion and boutiques. Explore clothing and accessories that bring personal style and tradition together.',tags:['Abayas','Clothing','Accessories']},ar:{description:'اكتشف الأزياء العربية والبوتيكات. تصفّح الملابس والإكسسوارات التي تجمع الأسلوب الشخصي والتقاليد.',tags:['العباءات','الملابس','الإكسسوارات']}},
  grocery:{icon:'grocery',title:'groceryTitle',en:{description:'Bring familiar ingredients and everyday essentials closer. Explore the grocery shops and products available in your area.',tags:['Dates','Spices','Pantry essentials']},ar:{description:'قرّب المكونات المألوفة والاحتياجات اليومية إليك. تصفّح متاجر البقالة والمنتجات المتاحة في منطقتك.',tags:['التمور','التوابل','أساسيات المطبخ']}}
};

const roleData = {
  customer:{icon:'bag',en:{title:'Your next discovery starts here.',description:'Get ready to explore the shops and products in your local alhudahuda community.',steps:['Open the app and create your customer account.','Select your country and add your delivery location.','Browse available shops and review checkout options.']},ar:{title:'اكتشافك القادم يبدأ هنا.',description:'استعد لاستكشاف المتاجر والمنتجات في مجتمع alhudahuda المحلي.',steps:['افتح التطبيق وأنشئ حساب العميل.','اختر بلدك وأضف موقع التوصيل.','تصفّح المتاجر المتاحة وراجع خيارات إتمام الطلب.']}},
  merchant:{icon:'store',en:{title:'Let’s bring your business online.',description:'Prepare the essentials below, then contact our team about merchant onboarding in your market.',steps:['Your business name, shop address and contact details.','Product photos, descriptions and prices.','Business and verification information requested by the team.']},ar:{title:'لننقل متجرك إلى الإنترنت.',description:'جهّز المعلومات التالية، ثم تواصل مع فريقنا بشأن انضمام التجّار في سوقك.',steps:['اسم نشاطك التجاري وعنوان المتجر وبيانات التواصل.','صور المنتجات وأوصافها وأسعارها.','معلومات النشاط التجاري والتحقّق التي يطلبها الفريق.']}},
  delivery:{icon:'bike',en:{title:'Connect your community.',description:'Interested in delivering with alhudahuda? Prepare these details and ask our team about opportunities in your city.',steps:['Your contact details and preferred delivery area.','A smartphone with internet and location services.','Identity and vehicle details requested during onboarding.']},ar:{title:'تواصل مع مجتمعك.',description:'هل ترغب في التوصيل مع alhudahuda؟ جهّز هذه المعلومات واستفسر من فريقنا عن الفرص في مدينتك.',steps:['بيانات التواصل ومنطقة التوصيل المفضلة.','هاتف ذكي مزوّد بالإنترنت وخدمات الموقع.','بيانات الهوية والمركبة المطلوبة أثناء الانضمام.']}}
};

function renderDialog() {
  if(!dialogContext)return;
  const {type,key}=dialogContext;
  if(type==='category') {
    const data=categoryData[key],content=data[language];
    $('#dialog-icon-use').setAttribute('href',`#i-${data.icon}`);
    $('#dialog-eyebrow').textContent=text('EXPLORE YOUR MARKETPLACE','استكشف سوقك');
    $('#dialog-title').innerHTML=language==='ar'?arabic[data.title]:english[data.title];
    $('#dialog-intro').textContent=content.description;
    $('#dialog-body').innerHTML=`<div class="dialog-tags">${content.tags.map(item=>`<span>${item}</span>`).join('')}</div>`;
    $('#dialog-actions').innerHTML=`<a href="#download" class="button" data-dialog-download>${text('Explore in the app','استكشف في التطبيق')}</a><button class="button button-outline" data-close>${text('Keep discovering','تابع الاكتشاف')}</button>`;
    $('#dialog-note').textContent=text('Examples are illustrative. Check the app for products available in your location.','الأمثلة توضيحية. تحقّق من التطبيق لمعرفة المنتجات المتاحة في موقعك.');
  } else {
    const data=roleData[key],content=data[language];
    $('#dialog-icon-use').setAttribute('href',`#i-${data.icon}`);
    $('#dialog-eyebrow').textContent=text('JOIN THE ALHUDAHUDA COMMUNITY','انضم إلى مجتمع alhudahuda');
    $('#dialog-title').textContent=content.title;
    $('#dialog-intro').textContent=content.description;
    $('#dialog-body').innerHTML=`<div class="dialog-market">${text('Your market','سوقك')}: <strong>${countryName()}</strong></div><ul class="dialog-list">${content.steps.map(item=>`<li>${icon('check')}<span>${item}</span></li>`).join('')}</ul>`;
    const subject=`alhudahuda ${key} onboarding — ${country==='MY'?'Malaysia':'Nigeria'}`;
    const body=text(`Hello alhudahuda team,\n\nI would like to learn about joining as a ${key==='delivery'?'delivery partner':key} in ${countryName()}. Please share the next steps and requirements.\n\nThank you.`,`مرحباً فريق alhudahuda،\n\nأرغب في معرفة المزيد عن الانضمام ${key==='merchant'?'كتاجر':key==='delivery'?'كشريك توصيل':'كعميل'} في ${countryName()}. يرجى مشاركة الخطوات والمتطلبات.\n\nشكراً لكم.`);
    const email=`mailto:support@alhudahuda.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $('#dialog-actions').innerHTML=key==='customer'?`<a href="#download" class="button" data-dialog-download>${text('Get the app','احصل على التطبيق')}</a><a href="${email}" class="button button-outline">${text('Ask our team','اسأل فريقنا')}</a>`:`<a href="${email}" class="button">${text('Email our team','راسل فريقنا')}</a><a href="#download" class="button button-outline" data-dialog-download>${text('Discover the app','اكتشف التطبيق')}</a>`;
    $('#dialog-note').textContent=text('Our team will confirm eligibility, verification and availability. This guide does not submit an application.','سيؤكّد فريقنا شروط الأهلية والتحقّق والإتاحة. هذا الدليل لا يقدّم طلب انضمام.');
  }
}

function openDialog(type,key,opener) {
  dialogContext={type,key};dialogOpener=opener;renderDialog();
  $('#info-dialog').showModal();document.body.classList.add('modal-open');
}
function closeDialog() { $('#info-dialog').close(); }
$('#info-dialog').addEventListener('close',()=>{document.body.classList.remove('modal-open');dialogContext=null;dialogOpener?.focus();});
$('#info-dialog').addEventListener('click',event=>{if(event.target===$('#info-dialog')){const rect=event.target.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeDialog();}});

document.addEventListener('click',event=>{
  const target=event.target.closest('button,a');
  if(target?.matches('[data-slide]')){slide=Number(target.dataset.slide);renderSlide();}
  if(target?.matches('[data-category]'))openDialog('category',target.dataset.category,target);
  if(target?.matches('[data-join]')){event.preventDefault();openDialog('role',target.dataset.join,target);}
  if(target?.matches('[data-close]'))closeDialog();
  if(target?.matches('[data-dialog-download]')){closeDialog();$('#download').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
  if(target?.matches('[data-country]')){chooseCountry(target.dataset.country);$('#country-trigger').focus();}
  if(target?.matches('[data-select-country]'))chooseCountry(target.dataset.selectCountry);
  if(target?.matches('[data-language]'))setLanguage(target.dataset.language);
  if(!event.target.closest('.market-picker')){$('#country-menu').hidden=true;$('#country-trigger').setAttribute('aria-expanded','false');}
  if(target?.matches('.mobile-menu a')){$('#mobile-menu').hidden=true;$('#menu-toggle').setAttribute('aria-expanded','false');}
});

$('#language-toggle').addEventListener('click',()=>setLanguage(language==='en'?'ar':'en'));
$('#country-trigger').addEventListener('click',()=>{const menu=$('#country-menu');menu.hidden=!menu.hidden;$('#country-trigger').setAttribute('aria-expanded',String(!menu.hidden));if(!menu.hidden)$(`[data-country="${country}"]`).focus();});
$('#menu-toggle').addEventListener('click',()=>{const menu=$('#mobile-menu');menu.hidden=!menu.hidden;$('#menu-toggle').setAttribute('aria-expanded',String(!menu.hidden));$('#menu-toggle').setAttribute('aria-label',menu.hidden?text('Open menu','فتح القائمة'):text('Close menu','إغلاق القائمة'));});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    if(!$('#country-menu').hidden){$('#country-menu').hidden=true;$('#country-trigger').setAttribute('aria-expanded','false');$('#country-trigger').focus();}
    if(!$('#mobile-menu').hidden){$('#mobile-menu').hidden=true;$('#menu-toggle').setAttribute('aria-expanded','false');$('#menu-toggle').focus();}
  }
});
$$('[data-slide]').forEach(button=>button.addEventListener('keydown',event=>{
  if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
  event.preventDefault();
  if(event.key==='Home')slide=0;else if(event.key==='End')slide=3;else{const forward=(event.key==='ArrowRight')===(language==='en');slide=(slide+(forward?1:3))%4;}
  renderSlide();$(`#hero-tab-${slide}`).focus();
}));

setLanguage(language);
