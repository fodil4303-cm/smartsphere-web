/**
 * SMARTSPHERE (سمارتسفير) - Main Application Logic
 * Implements Arabic/English localization system, Smart Hub interactive simulator, and scrolling effects.
 */

// ==========================================
// 1. Translation System Dictionary
// ==========================================
const translations = {
    ar: {
        "nav-home": "الرئيسية",
        "nav-demo": "المحاكاة الذكية",
        "nav-products": "منتجاتنا",
        "nav-brand": "هويتنا",
        "nav-services": "التركيب",
        "nav-contact": "احجز استشارة",
        "nav-academy": "أكاديمية فضيل 🎓",
        "footer-link-academy": "أكاديمية فضيل للتصميم",
        "acad-promo-badge": "الشريك التعليمي المعتمد",
        "acad-promo-title": "أكاديمية فضيل للتصميم والفنون البصرية",
        "acad-promo-desc": "اكتشف التلاقي الفريد بين دقة العلم وفخامة الفن السينمائي. تقدّم أكاديمية فضيل مسارات تفاعلية متقدمة ومحاكيات مونتاج مبتكرة لصقل مواهبك الرقمية.",
        "acad-promo-btn": "زر الأكاديمية وابدأ التعلم 🎓",
        
        "hero-badge": "مستقبل الحلول المنزلية الذكية",
        "hero-title": "تقنيات ذكية <span>لمنزلك وحياتك</span>",
        "hero-desc": "سمارتسفير تعيد تعريف المعيشة الفاخرة من خلال دمج الأجهزة والأنظمة في بيئة موحدة متناغمة. تحكم بمنزلك بكفاءة وراحة لا مثيل لهما.",
        "btn-explore": "اكتشف الحلول",
        "btn-watch": "شاهد المحاكاة",
        "hero-glow-title": "النظام متصل",
        "hero-glow-desc": "5 أجهزة ذكية نشطة الآن",

        "demo-badge": "عش التجربة الآن",
        "demo-title": "محاكاة نظام سمارتسفير الذكي",
        "demo-desc": "تفاعل مع لوحة التحكم أدناه لتجربة المزامنة الفائقة لأجهزة المطبخ والإضاءة والمكنسة الذكية في الوقت الفعلي.",
        "control-hub-title": "لوحة التحكم المركزية",
        
        "control-light": "الإضاءة المحيطية",
        "control-light-desc": "تخصيص الألوان وشدة الإضاءة",
        "control-vacuum": "مكنسة الروبوت الذكية",
        "control-vacuum-desc": "توجيه روبوت التنظيف الذاتي",
        "vacuum-status-idle": "جاهز في المنصة",
        "vacuum-status-active": "جاري التنظيف الذكي...",
        
        "control-oven": "الفرن الذكي المدمج",
        "control-oven-desc": "التحكم في درجة الحرارة والتسخين المسبق",
        
        "view-hub-title": "عرض الغرفة الذكية (مباشر)",
        "view-hub-desc": "معاينة مرئية لتأثيرات التحكم في الغرفة",
        "ambient-light-label": "الإضاءة المحيطية:",
        "room-temp-label": "حرارة الفرن:",
        
        "catalog-badge": "تصفح أجهزتنا الفاخرة",
        "catalog-title": "أجهزة ذكية مصممة للتكامل الكامل",
        "catalog-desc": "جميع أجهزة سمارتسفير مصنوعة بمواد متميزة وتتميز بشاشات ذكية متصلة تدعم التحكم الصوتي والتحكم عن بعد.",
        "catalog-overlay": "مطبخ سمارتسفير المتكامل",
        
        "prod-hub-title": "الشاشة الذكية المركزية",
        "prod-hub-desc": "شاشة تحكم متطورة تعمل باللمس تُثبّت على الحائط أو الثلاجة لإدارة جميع أنظمة المنزل والإضاءة والأجهزة الذكية.",
        "prod-oven-title": "الفرن الذكي المدمج",
        "prod-oven-desc": "يتميز بشاشة لمس تفاعلية ونظام طهي استشعاري دقيق مع إمكانية التحكم الكامل وتلقي التنبيهات عبر تطبيق الهاتف.",
        "prod-fridge-title": "الثلاجة الذكية الفاخرة",
        "prod-fridge-desc": "شاشات لمس تفاعلية على الأبواب، تبريد ذكي موفر للطاقة، وإدارة ذكية للمخزون متصلة بالإنترنت والشبكة المنزلية.",
        "prod-vacuum-title": "المكنسة الكهربائية الذكية",
        "prod-vacuum-desc": "روبوت تنظيف ذاتي متطور بخرائط ليزرية للمنزل، تفريغ آلي للأتربة، واتصال مباشر بالشاشة المركزية وتطبيق سمارتسفير.",

        "brand-badge": "تصميم وحرفية متميزة",
        "brand-title": "الهوية البصرية وقيم العلامة التجارية",
        "brand-desc": "تجسد هوية سمارتسفير التقارب المثالي بين التكنولوجيا الفائقة والجماليات الراقية. نحن نؤمن بأن الحلول الذكية يجب أن تكون متكاملة بصرية ووظيفية.",
        "brand-val-1-num": "01",
        "brand-val-1-title": "تكامل تام",
        "brand-val-1-desc": "أنظمة متناغمة تعمل كجهاز واحد متكامل.",
        "brand-val-2-num": "02",
        "brand-val-2-title": "تصميم فاخر",
        "brand-val-2-desc": "جماليات عصرية تضيف لمسة فنية لبيتك.",
        "brand-val-3-num": "03",
        "brand-val-3-title": "استدامة ذكية",
        "brand-val-3-desc": "توفير فائق للطاقة وتدبير ذكي للموارد المنزلية.",

        "service-badge": "الخدمات المهنية والتركيب",
        "service-title": "تركيب احترافي بواسطة خبراء معتمدين",
        "service-desc": "لا يقتصر عملنا على توفير الأجهزة، بل نقوم بتصميم وتمديد وتثبيت نظامك المنزلي بالكامل عبر أسطول سياراتنا وفريق مهندسينا المعتمدين.",
        "service-label-1": "فريق التركيب والدعم الفني الميداني",
        "service-feat-1-title": "استشارة وتخطيط ميداني مجاني",
        "service-feat-1-desc": "يقوم مهندسونا بزيارة منزلك لرسم وتحديد المخطط الأمثل للأجهزة والشبكات.",
        "service-feat-2-title": "تركيب سريع وتكامل للأنظمة",
        "service-feat-2-desc": "نقوم بتركيب الشاشات والأجهزة وربطها بالشبكة وضمان تزامنها في ساعات معدودة.",
        "service-feat-3-title": "دعم فني وضمان شامل",
        "service-feat-3-desc": "ضمان ذهبي ممتد على جميع الأجهزة مع خدمة دعم وصيانة منزلية سريعة.",

        "reviews-badge": "آراء عملائنا",
        "reviews-title": "ثقة متبادلة وتجارب غيرت مفهوم الحياة اليومية",
        "reviews-desc": "استمع إلى ما يقوله عملاؤنا الفخورون بامتلاك نظام سمارتسفير المتكامل في منازلهم.",
        
        "rev-1-name": "أحمد السعيد",
        "rev-1-title": "مالك فيلا ذكية - الرياض",
        "rev-1-text": "تحويل منزلي إلى نظام سمارتسفير كان أفضل قرار اتخذته. التحكم التلقائي بالفرن والثلاجة عبر الشاشة المركزية يمنحني شعوراً بالأمان والرفاهية التي لم أعهدها من قبل.",
        "rev-2-name": "سارة الهاشم",
        "rev-2-title": "مهندسة ديكور - دبي",
        "rev-2-text": "بصفتي مهندسة ديكور، أهتم بالتفاصيل البصرية كثيراً. شعار وهوية سمارتسفير على الأجهزة يتناسبان بشكل مذهل مع المطابخ العصرية، والأداء التقني يفوق كل التوقعات.",
        "rev-3-name": "خالد بن سعيد",
        "rev-3-title": "رائد أعمال - جدة",
        "rev-3-text": "المكنسة الذكية تعمل بجدولة مثالية، والنظام متزامن بالكامل مع هاتفي. التركيب كان سريعاً واحترافياً، وسيارات الخدمة مجهزة بكل ما تحتاجه التقنية الحديثة.",

        "contact-badge": "ابدأ رحلتك اليوم",
        "contact-title": "احجز استشارتك المنزلية المجانية الآن",
        "contact-desc": "تواصل مع مستشارينا لتصميم النظام الذكي الأمثل لمنزلك وتلقي عرض أسعار مخصص لاحتياجاتك الفاخرة.",
        "contact-det-1-span": "اتصل بنا مباشرة",
        "contact-det-1-val": "+966 12 345 6789",
        "contact-det-2-span": "بريدنا الإلكتروني",
        "contact-det-2-val": "solutions@smartsphere.com",
        "contact-det-3-span": "المقر الرئيسي للمبيعات",
        "contact-det-3-val": "طريق الملك عبدالعزيز، الرياض، المملكة العربية السعودية",

        "form-name": "الاسم الكامل",
        "form-name-ph": "أدخل اسمك هنا...",
        "form-email": "البريد الإلكتروني",
        "form-email-ph": "username@domain.com",
        "form-phone": "رقم الجوال",
        "form-phone-ph": "05xxxxxxxx",
        "form-area": "نوع العقار",
        "form-area-opt1": "شقة سكنية",
        "form-area-opt2": "فيلا مستقلة",
        "form-area-opt3": "مجمع تجاري / مكتب",
        "form-msg": "تفاصيل إضافية / ملاحظات",
        "form-msg-ph": "أخبرنا المزيد عن العقار أو الأجهزة التي تود دمجها...",
        "btn-submit": "إرسال طلب الاستشارة",

        "footer-desc": "سمارتسفير (سمارتسفير) - الرائد الإقليمي في تقديم وتصميم حلول المنازل الذكية الفاخرة والأجهزة المنزلية المتكاملة.",
        "footer-col-1": "أجهزة سمارتسفير",
        "footer-col-2": "العلامة التجارية",
        "footer-col-3": "روابط قانونية",
        "footer-link-tech": "الشاشات المركزية",
        "footer-link-kitchen": "المطبخ الذكي",
        "footer-link-clean": "روبوتات التنظيف",
        "footer-link-spec": "المواصفات الفنية",
        
        "footer-link-about": "من نحن",
        "footer-link-identity": "دليل الهوية البصرية",
        "footer-link-careers": "الوظائف المتاحة",
        "footer-link-news": "الأخبار والابتكارات",
        
        "footer-link-privacy": "سياسة الخصوصية",
        "footer-link-terms": "شروط الاستخدام",
        "footer-link-warranty": "سياسة الضمان الفاخر",
        "footer-link-support": "مركز المساعدة والدعم",
        "footer-copy": "جميع الحقوق محفوظة © 2026 سمارتسفير. عالم الحلول الذكية."
    },
    en: {
        "nav-home": "Home",
        "nav-demo": "Smart Demo",
        "nav-products": "Products",
        "nav-brand": "Our Brand",
        "nav-services": "Installation",
        "nav-contact": "Book Consultation",
        "nav-academy": "Fodil Academy 🎓",
        "footer-link-academy": "Fodil Design Academy",
        "acad-promo-badge": "Certified Educational Partner",
        "acad-promo-title": "Fodil Academy for Visual Arts & Design",
        "acad-promo-desc": "Discover the perfect intersection of scientific precision and cinema. Fodil Academy delivers gamified learning challenges and video editing simulators to sharpen your digital art skills.",
        "acad-promo-btn": "Visit Academy & Start Learning 🎓",
        
        "hero-badge": "The Future of Luxury Living",
        "hero-title": "Smart Technologies <span>for Home & Life</span>",
        "hero-desc": "SMARTSPHERE redefines modern luxury by integrating home appliances and devices into a unified, intelligent ecosystem. Take command of your home with absolute precision and ease.",
        "btn-explore": "Explore Solutions",
        "btn-watch": "Watch Simulator",
        "hero-glow-title": "Ecosystem Online",
        "hero-glow-desc": "5 Active smart devices currently synced",

        "demo-badge": "Live Interactive Preview",
        "demo-title": "SMARTSPHERE Hub Simulator",
        "demo-desc": "Interact with the controls below to experience real-time synchronization between light modules, smart kitchen oven scales, and vacuum sweeps.",
        "control-hub-title": "Central Hub Controller",
        
        "control-light": "Ambient Lighting Control",
        "control-light-desc": "Adjust customized colors and glow intensity",
        "control-vacuum": "Robotic Vacuum Unit",
        "control-vacuum-desc": "Control self-emptying smart vacuum paths",
        "vacuum-status-idle": "Ready in Charging Dock",
        "vacuum-status-active": "Smart Sweeping Active...",
        
        "control-oven": "Integrated Smart Oven",
        "control-oven-desc": "Preheat temperature & monitor visual dial scale",
        
        "view-hub-title": "Smart Room Display (Live)",
        "view-hub-desc": "Visual simulation of smart home ecosystem feedback",
        "ambient-light-label": "Ambient Glow Color:",
        "room-temp-label": "Oven Temperature:",
        
        "catalog-badge": "Premium Smart Lineup",
        "catalog-title": "Intelligent Appliances Built to Integrate",
        "catalog-desc": "Every SMARTSPHERE appliance is crafted from high-end materials, featuring unified touch displays, voice control, and seamless mobile syncing.",
        "catalog-overlay": "Synchronized Smart Kitchen",
        
        "prod-hub-title": "Smart Control Hub Display",
        "prod-hub-desc": "A cutting-edge wall-mounted or fridge-embedded interface to orchestrate all home systems, lighting modules, and interconnected smart appliances.",
        "prod-oven-title": "Built-In Smart Oven",
        "prod-oven-desc": "Features sensory precision baking, a vibrant integrated touch menu, and remote monitoring with direct mobile notification logs.",
        "prod-fridge-title": "Luxury Refrigerator Hub",
        "prod-fridge-desc": "Equipped with interactive door-mounted screens, climate zones, intelligent energy preservation, and smart stock inventories.",
        "prod-vacuum-title": "Self-Navigating Smart Vacuum",
        "prod-vacuum-desc": "Advanced laser mapping, automated trash extraction, and unified integration with the home controller and SMARTSPHERE app.",

        "brand-badge": "Sleek Engineering & Design",
        "brand-title": "Visual Identity & Brand Foundations",
        "brand-desc": "The SMARTSPHERE visual brand embodies the perfect overlap between premium technology and modern architectural styling. We believe high-tech should look beautiful.",
        "brand-val-1-num": "01",
        "brand-val-1-title": "Seamless Harmony",
        "brand-val-1-desc": "Different devices working together as a single elegant system.",
        "brand-val-2-num": "02",
        "brand-val-2-title": "Luxury Styling",
        "brand-val-2-desc": "Minimalist aesthetics that act as fine decor in modern homes.",
        "brand-val-3-num": "03",
        "brand-val-3-title": "Eco Efficiency",
        "brand-val-3-desc": "Intelligent power grids conserving electrical resources.",

        "service-badge": "Professional Fleet & Installation",
        "service-title": "Expert Deployment & Integration Services",
        "service-desc": "We don't just ship boxes. We custom-wire, set up, and integrate your smart ecosystem using our branded fleet and certified technicians.",
        "service-label-1": "On-Site Setup & Technical Support Team",
        "service-feat-1-title": "Free Site Planning & Assessment",
        "service-feat-1-desc": "Our specialized engineers map out structural and wireless needs for perfect device placement.",
        "service-feat-2-title": "Fast Home System Integration",
        "service-feat-2-desc": "We mount, wire, and configure your entire smart appliance line in a single professional appointment.",
        "service-feat-3-title": "Premium Gold Warranty Coverage",
        "service-feat-3-desc": "Enjoy direct response support, replacement options, and routine system optimization checks.",

        "reviews-badge": "Client Stories",
        "reviews-title": "Elegance Experienced Daily",
        "reviews-desc": "Read testimonies from proud homeowners who transformed their environments with SMARTSPHERE.",
        
        "rev-1-name": "Ahmad Al-Saeed",
        "rev-1-title": "Smart Villa Owner - Riyadh",
        "rev-1-text": "Upgrading my estate to SMARTSPHERE was the finest decision. Coordinating refrigeration and smart baking modules centrally creates a truly elite standard of living.",
        "rev-2-name": "Sarah Al-Hashem",
        "rev-2-title": "Interior Designer - Dubai",
        "rev-2-text": "As a designer, visual continuity is everything. The SMARTSPHERE branded touchscreens look phenomenal in modern kitchens, and the performance is unmatched.",
        "rev-3-name": "Khaled bin Saeed",
        "rev-3-title": "Tech Entrepreneur - Jeddah",
        "rev-3-text": "The automated vacuum scheduling runs perfectly, and the van installation process was amazingly clean. Certified experts handled everything, absolutely seamless.",

        "contact-badge": "Get Started Today",
        "contact-title": "Request Your Complimentary Consultation",
        "contact-desc": "Speak with an integration expert to curate a smart system tailored to your architectural plans.",
        "contact-det-1-span": "Direct Phone Line",
        "contact-det-1-val": "+966 12 345 6789",
        "contact-det-2-span": "Corporate Email",
        "contact-det-2-val": "solutions@smartsphere.com",
        "contact-det-3-span": "Corporate Sales HQ",
        "contact-det-3-val": "King Abdulaziz Road, Riyadh, Kingdom of Saudi Arabia",

        "form-name": "Full Name",
        "form-name-ph": "Enter your name...",
        "form-email": "Email Address",
        "form-email-ph": "username@domain.com",
        "form-phone": "Mobile Number",
        "form-phone-ph": "05xxxxxxxx",
        "form-area": "Property Type",
        "form-area-opt1": "Residential Apartment",
        "form-area-opt2": "Private Villa Estate",
        "form-area-opt3": "Commercial Hub / Office",
        "form-msg": "Project Details / Custom Requests",
        "form-msg-ph": "Describe your layout or specific appliances you want to integrate...",
        "btn-submit": "Send Consultation Request",

        "footer-desc": "SMARTSPHERE (سمارتسفير) - The premier regional integrator of luxury smart home systems, interactive controllers, and elite smart appliances.",
        "footer-col-1": "SMARTSPHERE Lines",
        "footer-col-2": "Corporate Profile",
        "footer-col-3": "Legal Framework",
        "footer-link-tech": "Central Smart Screens",
        "footer-link-kitchen": "Smart Kitchen Systems",
        "footer-link-clean": "Sweeping Automations",
        "footer-link-spec": "Engineering Standards",
        
        "footer-link-about": "Who We Are",
        "footer-link-identity": "Brand Guidelines PDF",
        "footer-link-careers": "Join the Engineering Team",
        "footer-link-news": "Press & Innovation Hub",
        
        "footer-link-privacy": "Privacy Policy",
        "footer-link-terms": "Terms of Deployment",
        "footer-link-warranty": "Gold Warranty Details",
        "footer-link-support": "Help Center & Escalation",
        "footer-copy": "All rights reserved © 2026 SMARTSPHERE. World of Smart Solutions."
    }
};

// ==========================================
// 2. State & State Managers
// ==========================================
let currentLanguage = 'ar'; // Default language to Arabic as requested

// Smart Hub Simulator state
const hubState = {
    lightsOn: true,
    lightColor: 'neon', // warm, cool, neon, sunset
    vacuumActive: false,
    ovenOn: true,
    ovenTemp: 190
};

// ==========================================
// 3. Main Initialization Event
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // Check if user has language preference cached
    const cachedLang = localStorage.getItem('smartsphere_lang');
    if (cachedLang && (cachedLang === 'ar' || cachedLang === 'en')) {
        currentLanguage = cachedLang;
    }
    
    // Apply initial language setup
    applyLanguage(currentLanguage);
    
    // Header Scroll Indicator
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
    
    // Initialize Smart Hub controls & interactivity
    initSmartHub();
    
    // Setup scroll reveal animation observers
    initScrollReveal();
    
    // Language Toggle Click Event
    const toggleButton = document.getElementById("lang-btn");
    if (toggleButton) {
        toggleButton.addEventListener("click", () => {
            currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
            applyLanguage(currentLanguage);
        });
    }

    // Handle Contact Form Submission
    const contactForm = document.getElementById("booking-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector("button[type='submit']");
            const originalText = submitBtn.innerHTML;
            
            // Temporary feedback state
            submitBtn.disabled = true;
            submitBtn.style.opacity = "0.7";
            submitBtn.innerHTML = currentLanguage === 'ar' ? 'جاري إرسال طلبك بنجاح...' : 'Sending request successfully...';
            
            setTimeout(() => {
                alert(currentLanguage === 'ar' 
                    ? 'شكرًا لك! تم إرسال طلب الاستشارة لشركة سمارتسفير بنجاح. سيتصل بك مستشار الحلول الذكية قريباً.' 
                    : 'Thank you! Your consultation request has been sent to SMARTSPHERE successfully. A specialist will call you shortly.');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.style.opacity = "1";
                submitBtn.innerHTML = originalText;
            }, 1200);
        });
    }
});

// ==========================================
// 4. Language Translation Utility
// ==========================================
function applyLanguage(lang) {
    localStorage.setItem('smartsphere_lang', lang);
    
    // 1. Set html direction & lang attributes
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    
    // 2. Loop through all translatable elements
    const translateElements = document.querySelectorAll("[data-translate]");
    translateElements.forEach(el => {
        const key = el.getAttribute("data-translate");
        if (translations[lang] && translations[lang][key]) {
            // If element is an input with a placeholder, translate placeholder
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.innerHTML = translations[lang][key];
            }
        }
    });

    // 3. Dynamic adjustment for specific buttons / badges or toggle label
    const toggleButton = document.getElementById("lang-btn");
    if (toggleButton) {
        toggleButton.innerHTML = lang === 'ar' 
            ? '<span>English</span> <i class="fas fa-globe"></i>' 
            : '<span>العربية</span> <i class="fas fa-globe"></i>';
    }

    // 4. Update the vacuum status in the Hub based on current language
    updateVacuumStatusUI();
}

// ==========================================
// 5. Interactive Smart Hub Mechanics
// ==========================================
function initSmartHub() {
    // 1. LIGHT MODULES
    const lightSwitch = document.getElementById("light-toggle");
    const colorDots = document.querySelectorAll(".color-dot");
    const hubAmbient = document.getElementById("hub-ambient");
    const roomLampSvg = document.getElementById("room-lamp-light"); // SVG ID
    const lightStatusLabel = document.getElementById("hub-light-label");

    if (lightSwitch) {
        lightSwitch.checked = hubState.lightsOn;
        lightSwitch.addEventListener("change", (e) => {
            hubState.lightsOn = e.target.checked;
            updateLightGlow();
        });
    }

    colorDots.forEach(dot => {
        dot.addEventListener("click", () => {
            if (!hubState.lightsOn) return; // Can't change color if off
            
            colorDots.forEach(d => d.classList.remove("active"));
            dot.classList.add("active");
            
            hubState.lightColor = dot.getAttribute("data-color");
            updateLightGlow();
        });
    });

    function updateLightGlow() {
        // Reset classes
        hubAmbient.className = "hub-screen-ambient";
        
        if (roomLampSvg) {
            roomLampSvg.style.opacity = hubState.lightsOn ? "0.85" : "0.0";
        }

        if (hubState.lightsOn) {
            // Apply visual glow
            const colorClass = `${hubState.lightColor}-glow`;
            hubAmbient.classList.add(colorClass);
            
            // Set SVG lamp color
            if (roomLampSvg) {
                let colorHex = "#190EBF"; // Default neon
                if (hubState.lightColor === 'warm') colorHex = "#ffaa44";
                if (hubState.lightColor === 'cool') colorHex = "#44ddff";
                if (hubState.lightColor === 'sunset') colorHex = "#ff44aa";
                
                roomLampSvg.setAttribute("fill", colorHex);
                roomLampSvg.style.filter = `drop-shadow(0 0 15px ${colorHex})`;
            }
            
            if (lightStatusLabel) {
                lightStatusLabel.style.color = "var(--secondary-blue)";
            }
        } else {
            if (lightStatusLabel) {
                lightStatusLabel.style.color = "var(--text-muted)";
            }
        }
    }

    // 2. ROBOT VACUUM MODULE
    const vacuumSwitch = document.getElementById("vacuum-toggle");
    const hubRoomContainer = document.getElementById("hub-room-container");
    
    if (vacuumSwitch) {
        vacuumSwitch.checked = hubState.vacuumActive;
        vacuumSwitch.addEventListener("change", (e) => {
            hubState.vacuumActive = e.target.checked;
            
            if (hubState.vacuumActive) {
                hubRoomContainer.classList.add("vacuum-active");
            } else {
                hubRoomContainer.classList.remove("vacuum-active");
            }
            updateVacuumStatusUI();
        });
    }

    // 3. SMART OVEN MODULE
    const ovenSwitch = document.getElementById("oven-toggle");
    const tempSlider = document.getElementById("oven-temp-slider");
    const tempValDisplay = document.getElementById("temp-val");
    const svgOvenScreen = document.getElementById("svg-oven-screen");
    const svgOvenText = document.getElementById("svg-oven-text");

    if (ovenSwitch) {
        ovenSwitch.checked = hubState.ovenOn;
        ovenSwitch.addEventListener("change", (e) => {
            hubState.ovenOn = e.target.checked;
            
            if (tempSlider) tempSlider.disabled = !hubState.ovenOn;
            updateOvenVisuals();
        });
    }

    if (tempSlider) {
        tempSlider.value = hubState.ovenTemp;
        tempSlider.disabled = !hubState.ovenOn;
        tempSlider.addEventListener("input", (e) => {
            hubState.ovenTemp = parseInt(e.target.value);
            if (tempValDisplay) {
                tempValDisplay.textContent = `${hubState.ovenTemp}°C`;
            }
            updateOvenVisuals();
        });
    }

    function updateOvenVisuals() {
        if (svgOvenScreen && svgOvenText) {
            if (hubState.ovenOn) {
                svgOvenScreen.setAttribute("fill", "url(#ovenHeatGradient)");
                svgOvenText.textContent = `${hubState.ovenTemp}°C`;
                svgOvenText.setAttribute("fill", "#ffffff");
            } else {
                svgOvenScreen.setAttribute("fill", "#1e293b");
                svgOvenText.textContent = "OFF";
                svgOvenText.setAttribute("fill", "#64748b");
            }
        }
        
        // Synchronously update room temp indicator
        const footerTemp = document.getElementById("footer-temp-val");
        if (footerTemp) {
            footerTemp.textContent = hubState.ovenOn ? `${hubState.ovenTemp}°C` : "OFF";
        }
    }

    // Trigger initial renders
    updateLightGlow();
    updateOvenVisuals();
}

function updateVacuumStatusUI() {
    const statusText = document.getElementById("vacuum-status-text");
    if (statusText) {
        if (hubState.vacuumActive) {
            statusText.setAttribute("data-translate", "vacuum-status-active");
            statusText.textContent = translations[currentLanguage]["vacuum-status-active"];
            statusText.style.color = "var(--secondary-blue)";
        } else {
            statusText.setAttribute("data-translate", "vacuum-status-idle");
            statusText.textContent = translations[currentLanguage]["vacuum-status-idle"];
            statusText.style.color = "var(--text-muted)";
        }
    }
}

// ==========================================
// 6. Scroll Reveal Observer Utility
// ==========================================
function initScrollReveal() {
    const sections = document.querySelectorAll(".glass-card, .product-item, .hero-visual, .catalog-visual, .mockup-main");
    
    // Set up style transitions dynamically
    sections.forEach(sec => {
        sec.style.opacity = "0";
        sec.style.transform = "translateY(20px)";
        sec.style.transition = "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0px)";
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, observerOptions);

    sections.forEach(sec => revealObserver.observe(sec));
}
