// WhatsApp-ის ნომერი საერთაშორისო ფორმატში, "+"-ისა და გამოტოვებების გარეშე
const WA_PHONE = "995595069086";

// The WhatsApp desktop app can drop the phone number from links and show a
// contact picker instead, so computers go straight to WhatsApp Web.
const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  || (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);
const WA_SEND_URL = isMobileDevice
  ? "https://api.whatsapp.com/send"
  : "https://web.whatsapp.com/send";

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const bookingDialog = document.querySelector("#booking-dialog");
const bookingForm = document.querySelector("#booking-form");
const contactForm = document.querySelector("#contact-form");
const reviewForm = document.querySelector("#review-form");
const reviewFeedback = document.querySelector("#review-feedback");

// These values are public by design. Access is controlled by firestore.rules.
const FIREBASE_CDN = "https://www.gstatic.com/firebasejs/13.5.1";
const firebaseConfig = {
  apiKey: "AIzaSyBJ4zu_Rex0LQCsjWlU_9OvpoR2fxkzXuY",
  authDomain: "flex-fitness-reviews-2f0f1.firebaseapp.com",
  projectId: "flex-fitness-reviews-2f0f1",
  storageBucket: "flex-fitness-reviews-2f0f1.firebasestorage.app",
  messagingSenderId: "874976672235",
  appId: "1:874976672235:web:2afd9ac46ffb2e6d5081ae",
};

const georgianTranslations = {
  skip: "შიგთავსზე გადასვლა",
  homeLabel: "ლუკა ბერაძე - მთავარი გვერდი",
  brand: "კრივი · ფიტნესი",
  openMenu: "ნავიგაციის გახსნა",
  closeMenu: "ნავიგაციის დახურვა",
  navLabel: "მთავარი ნავიგაცია",
  navHome: "მთავარი",
  navAbout: "ჩემ შესახებ",
  navPrograms: "ვარჯიშის პროგრამები",
  navResults: "შედეგები",
  navReviews: "შეფასებები",
  navContact: "კონტაქტი",
  switchLanguage: "ინგლისურ ენაზე გადართვა",
  langButton: "EN",
  heroEyebrow: "ლუკა ბერაძე · ქუთაისი",
  heroTitle: "ისწავლე კრივი. <span>გახდი უფრო ძლიერი.</span>",
  heroLead: "პროფესიონალური კრივი და ფიტნესი ყველა დონისთვის.",
  heroIntro: "ლუკა ბერაძე - პროფესიონალი მოკრივე და სერტიფიცირებული მწვრთნელი. ინდივიდუალური და ჯგუფური ვარჯიშები შენი მიზნებისა და შესაძლებლობების მიხედვით.",
  heroBook: "დაჯავშნე პირველი ვარჯიში",
  heroPackages: "ნახე სავარჯიშო პაკეტები",
  specialties: "ვისთვის არის ვარჯიში",
  stamp: "დისციპლინა<br>მიზეზებზე<br>მეტია",
  tagBeginners: "დამწყებთათვის",
  tagAthletes: "გამოცდილი სპორტსმენებისთვის",
  tagFitness: "კრივი და ფიტნესი",
  bookSession: "დაჯავშნე ვარჯიში",
  seePrices: "ფასების ნახვა",
  heroAlt: "ლუკა ბერაძე - პროფესიონალი მოკრივე მედლებითა და თასით",
  statsLabel: "მწვრთნელის გამოცდილება და მიღწევები",
  statCareer: "პროფესიონალური კარიერის წელი",
  statIndividual: "ინდივიდუალური",
  statProgram: "შენს მიზნებზე მორგებული პროგრამა",
  statCertified: "სერტიფიცირებული",
  statFederation: "კრივის ფედერაციის სერტიფიკატი",
  statGeorgia: "Flex Fitness",
  statGym: "პერსონალური ვარჯიშები · ქუთაისი",
  programsEyebrow: "შენზე მორგებული პროგრამა",
  programsTitle: "ვარჯიში, რომელიც <span>შედეგს გაძლევს.</span>",
  programsIntro: "პირველი დარტყმიდან შეჯიბრამდე - თითოეული ვარჯიში შენს მიზნებს ერგება.",
  personalLabel: "ინდივიდუალური",
  personalTitle: "ინდივიდუალური<br>პერსონალური ვარჯიში",
  personalIntro: "შენზე მორგებული ინდივიდუალური ვარჯიში - შენი გამოცდილების, ტემპისა და მიზნების მიხედვით.",
  personalItem1: "შენზე მორგებული გეგმა",
  personalItem2: "ტექნიკა და მუშაობა მძიმეებთან",
  personalItem3: "შენზე მორგებული განრიგი",
  personalPrice: "150 ლარი / თვეში",
  personalPriceNote: "კვირაში 3 ვარჯიში",
  personalAria: "ინდივიდუალური ვარჯიშის შესახებ მოგვწერე",
  enquire: "მოგვწერე",
  groupLabel: "ერთად",
  groupTitle: "მცირე ჯგუფი /<br>პარტნიორთან ვარჯიში",
  groupIntro: "კარგი განწყობა და პროფესიონალური მწვრთნელობა. ივარჯიშე მეგობართან ან ახალ გუნდთან ერთად.",
  groupItem1: "2–4 ადამიანი ჯგუფში",
  groupItem2: "პარტნიორული ვარჯიშები და წრიული დატვირთვა",
  groupItem3: "ნებისმიერი გამოცდილებისთვის",
  groupPrice: "110 ლარი / ადამიანზე / თვეში",
  groupPriceNote: "2–4 ადამიანი",
  groupAria: "ჯგუფური ვარჯიშის შესახებ მოგვწერე",
  priceEyebrow: "ვარჯიშის პირობები",
  priceScheduleLabel: "გრაფიკი",
  priceSchedule: "ორშაბათი–შაბათი (კვირის გარდა), წინასწარი შეთანხმებით",
  priceLocationLabel: "ლოკაცია",
  priceLocation: "Flex Fitness – ქუთაისი, კონსტანტინე გამსახურდიას 37",
  priceNote: "პირველი შეხვედრა / კონსულტაცია - <span>უფასო</span>",
  aboutAlt: "ლუკა ბერაძე ტრენაჟორზე ვარჯიშობს Flex Fitness-ში",
  aboutImageCaption: "შრომა თავად მეტყველებს.",
  aboutEyebrow: "გაიცანი შენი მწვრთნელი",
  aboutTitle: "მებრძოლის<br>ხასიათი. <span>შენი მიზნები.</span>",
  aboutBio1: "მე ლუკა ბერაძე ვარ - პროფესიონალი მოკრივე და სერტიფიცირებული მწვრთნელი. რინგზე 10 წელზე მეტი ხნის გამოცდილებამ მასწავლა, რომ წარმატება ყოველდღიურ შრომასა და სწორ ვარჯიშს მოაქვს. მთავარია, დაიწყო, ისწავლო და ყოველდღე წინ წახვიდე.",
  aboutBio2: "დამწყები ხარ თუ შეჯიბრისთვის ემზადები, შენს მიზნებზე მორგებულ გეგმასა და გულწრფელ მწვრთნელობას მიიღებ. არანაირი ზედმეტი ეგო - მხოლოდ კონკრეტული მიზნები და შედეგიანი შრომა.",
  careerYears: "10 წელზე მეტი პროფესიონალურ კრივში",
  certLocation: "კრივის ფედერაციის სერტიფიკატი · ქუთაისი",
  aboutLink: "გაიცანი შენი მწვრთნელი",
  resultsEyebrow: "ყოველი რაუნდით უფრო ძლიერი",
  resultsTitle: "ნამდვილი შრომა.<br><span>ნამდვილი შედეგი.</span>",
  resultsIntro: "შენზე მორგებული, თანმიმდევრული ვარჯიში - ზედმეტი დაპირებებისა და სწრაფი გზების გარეშე.",
  videoLabel: "ვიდეო: ლუკა ბერაძე მოსწავლესთან ლაპებზე მუშაობს Flex Fitness-ში",
  videoTitle: "ლაპებზე მუშაობა<br><span>ლუკასთან.</span>",
  videoIntro: "ნამდვილი ვარჯიში Flex Fitness-ში - ტექნიკა, სიზუსტე და გადაადგილება.",
  resultAlt1: "ძალოვანი ვარჯიშის აღჭურვილობა დარბაზში",
  resultTitle1: "წონის კლება და ძალა",
  resultIntro1: "სტაბილური პროგრესი და ძალის მატება თანმიმდევრული ვარჯიშით.",
  resultAlt2: "მოსწავლე ინტენსიურ ფიზიკურ ვარჯიშზე",
  resultTitle2: "გამძლეობა",
  resultIntro2: "მეტი ენერგია რინგისა და ყოველდღიური დატვირთვისთვის.",
  resultAlt3: "კრივის ვარჯიში ტომარასთან",
  resultTitle3: "ტექნიკა",
  resultIntro3: "სწორი ბაზა, ბალანსი და ზუსტი დარტყმები.",
  reviewsEyebrow: "გაგვიზიარე გამოცდილება",
  reviewsTitle: "შეფასებები",
  reviewRatingLabel: "შენი შეფასება",
  reviewTextLabel: "შეფასების ტექსტი",
  reviewTextPlaceholder: "როგორ ჩაიარა ვარჯიშმა?",
  reviewSubmit: "შეფასების დამატება",
  reviewsEmpty: "ჯერჯერობით შეფასებები არ არის. იყავი პირველი, ვინც გაგვიზიარებს გამოცდილებას!",
  reviewsError: "შეფასებები ვერ ჩაიტვირთა. სცადე მოგვიანებით.",
  reviewSending: "იგზავნება...",
  reviewSent: "გმადლობთ! შეფასება საიტზე დადასტურების შემდეგ გამოჩნდება.",
  reviewFailed: "შეფასება ვერ გაიგზავნა. შეამოწმე ინტერნეტი და სცადე თავიდან.",
  contactEyebrow: "დავიწყოთ ვარჯიში",
  contactTitle: "მზად ხარ?<br><span>დავიწყოთ.</span>",
  contactIntro: "მომწერე შენი მიზნის შესახებ. ერთად შევარჩევთ ვარჯიშის გეგმას - პირველი შეხვედრა უფასოა.",
  trainingIn: "ვარჯიშის ადგილი",
  cityNames: "კონსტანტინე გამსახურდიას 37, ქუთაისი",
  hours: "სამუშაო დრო",
  hoursValue: "წინასწარი შეთანხმებით · ორშაბათი–შაბათი",
  whatsappLink: "მოგვწერე WhatsApp-ზე",
  formKicker: "დაჯავშნე პირველი შეხვედრა",
  nameLabel: "შენი სახელი",
  namePlaceholder: "მაგ.: გიორგი",
  bookingNamePlaceholder: "შენი სახელი",
  phoneLabel: "ტელეფონი ან მესენჯერი",
  contactPhoneLabel: "ტელეფონი / WhatsApp",
  phonePlaceholder: "595 XX XX XX",
  bookingPhonePlaceholder: "სად დაგიკავშირდე?",
  contactGoalLabel: "რას გინდა, რომ მიხედო?",
  contactGoalPlaceholder: "წონის კლება, კუნთის მასა, ტექნიკა, ზურგის გაძლიერება...",
  submitRequest: "პირველი ვარჯიშის დაჯავშნა",
  contactNotice: "გაგზავნისას გაიხსნება WhatsApp მზა ტექსტით.",
  whatsappNotice: "მოთხოვნის გასაგზავნად WhatsApp გაიხსნება.",
  quickContact: "სწრაფი კონტაქტი",
  callNow: "დარეკვა",
  mapEyebrow: "როგორ მოგვაგნო",
  mapLabel: "რუკა დარბაზის მდებარეობით",
  mapLink: "გახსნა Google Maps-ში",
  footerNote: "დისციპლინით მიღწეული. შენთვის შექმნილი.",
  backTop: "ზემოთ დაბრუნება ↑",
  closeDialog: "ჯავშნის ფორმის დახურვა",
  dialogEyebrow: "პირველი ვარჯიში საჩუქრად",
  dialogTitle: "დავიწყოთ<br><span>შენი ვარჯიში.</span>",
  dialogIntro: "შეავსე მონაცემები და გააგრძელე WhatsApp-ზე მოთხოვნის გასაგზავნად. ლუკა შენთვის მოსახერხებელ დროს შეგირჩევს.",
  bookingGoalLabel: "რა არის შენი მიზანი?",
  goalPlaceholder: "აირჩიე შენთვის სასურველი",
  goalFitness: "გავხდე უფრო ძლიერი და შევინარჩუნო ფორმა",
  goalBasics: "ვისწავლო კრივის საფუძვლები",
  goalTechnique: "დავხვეწო კრივის ტექნიკა",
  goalCompete: "მოვემზადო შეჯიბრისთვის",
  goalOther: "სხვა",
  submitFreeSession: "უფასო ვარჯიშის მოთხოვნა",
  whatsappMessage: "გამარჯობა! Flex Fitness-ის საიტიდან მსურს პირველი ვარჯიშის დაჯავშნა.",
  whatsappName: "სახელი",
  whatsappPhone: "კონტაქტი",
  whatsappGoal: "მიზანი",
  whatsappFallback: "მოთხოვნა მზადაა. თუ WhatsApp არ გაიხსნა, ",
  whatsappFallbackLink: "გახსენი WhatsApp მოთხოვნის გასაგზავნად",
  whatsappFallbackEnd: ". ",
  copyText: "ტექსტის კოპირება",
  copyDone: "დაკოპირდა ✓",
  copyFailed: "ვერ დაკოპირდა",
};

const goalTranslations = {
  en: {
    fitness: "Get fitter and stronger",
    fundamentals: "Learn boxing fundamentals",
    technique: "Improve my boxing technique",
    compete: "Prepare to compete",
    other: "Something else",
  },
  ka: {
    fitness: georgianTranslations.goalFitness,
    fundamentals: georgianTranslations.goalBasics,
    technique: georgianTranslations.goalTechnique,
    compete: georgianTranslations.goalCompete,
    other: georgianTranslations.goalOther,
  },
};

let language = "ka";
try {
  language = localStorage.getItem("site-language") === "en" ? "en" : "ka";
} catch (error) {
  console.warn("Could not read the saved language preference:", error);
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    if (element.dataset.originalText === undefined) {
      element.dataset.originalText = element.innerHTML;
    }
    element.innerHTML = language === "ka"
      ? georgianTranslations[element.dataset.i18n]
      : element.dataset.originalText;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    if (element.dataset.originalAria === undefined) {
      element.dataset.originalAria = element.getAttribute("aria-label");
    }
    element.setAttribute(
      "aria-label",
      language === "ka"
        ? georgianTranslations[element.dataset.i18nAria]
        : element.dataset.originalAria,
    );
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    if (element.dataset.originalAlt === undefined) {
      element.dataset.originalAlt = element.alt;
    }
    element.alt = language === "ka"
      ? georgianTranslations[element.dataset.i18nAlt]
      : element.dataset.originalAlt;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    if (element.dataset.originalPlaceholder === undefined) {
      element.dataset.originalPlaceholder = element.placeholder;
    }
    element.placeholder = language === "ka"
      ? georgianTranslations[element.dataset.i18nPlaceholder]
      : element.dataset.originalPlaceholder;
  });

  document.title = language === "ka"
    ? "Luka Beradze - კრივი და ფიტნესი"
    : "Luka Beradze - Boxing & Fitness Coach";
  document.querySelector('meta[name="description"]').content = language === "ka"
    ? "პროფესიონალური კრივი, ინდივიდუალური ვარჯიში და ფიზიკური მომზადება ლუკა ბერაძესთან, ქუთაისში."
    : "Train with Luka Beradze, professional boxer and certified fitness coach in Kutaisi, Georgia.";
  document.querySelector("#booking-goal").value = "";
  document.querySelector(".lang-toggle").textContent = language === "ka" ? "EN" : "ქარ";

  try {
    localStorage.setItem("site-language", language);
  } catch (error) {
    console.warn("Could not save the language preference:", error);
  }
}

document.querySelectorAll('a[href*="wa.me"], .site-footer a[href*="whatsapp.com"]').forEach((link) => {
  link.href = `${WA_SEND_URL}?phone=${WA_PHONE}`;
});
document.querySelector("#year").textContent = new Date().getFullYear();
setLanguage(language);

document.querySelector(".lang-toggle").addEventListener("click", () => {
  setLanguage(language === "ka" ? "en" : "ka");
  reviewFeedback.textContent = "";
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute(
    "aria-label",
    language === "ka"
      ? (isOpen ? georgianTranslations.openMenu : georgianTranslations.closeMenu)
      : (isOpen ? "Open navigation" : "Close navigation"),
  );
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute(
      "aria-label",
      language === "ka" ? georgianTranslations.openMenu : "Open navigation",
    );
    siteNav.classList.remove("is-open");
  });
});

const navigationLinks = [...siteNav.querySelectorAll(".nav-link")];
const sectionObserver = new IntersectionObserver((entries) => {
  const visibleSection = entries.find((entry) => entry.isIntersecting);
  if (!visibleSection) return;

  navigationLinks.forEach((link) => {
    link.classList.toggle("active", link.hash === `#${visibleSection.target.id}`);
  });
}, { rootMargin: "-20% 0px -70% 0px" });

navigationLinks.forEach((link) => {
  const section = document.querySelector(link.hash);
  if (section) sectionObserver.observe(section);
});

document.querySelectorAll("[data-book]").forEach((button) => {
  button.addEventListener("click", () => {
    bookingDialog.showModal();
    bookingDialog.querySelector("#booking-name").focus();
  });
});

// Reviews can load while the page scrolls past them and push the form down,
// so line the form up again once the scroll ends.
document.querySelectorAll('a[href="#contact-form"]').forEach((link) => {
  link.addEventListener("click", () => {
    const stop = new AbortController();
    const options = { passive: true, signal: stop.signal };
    window.addEventListener("scrollend", () => contactForm.scrollIntoView(), options);
    // Never fight the visitor: stop as soon as they scroll, tap or type.
    ["wheel", "pointerdown", "keydown"].forEach((type) => {
      window.addEventListener(type, () => stop.abort(), options);
    });
    setTimeout(() => stop.abort(), 3000);
  });
});

bookingDialog.querySelector(".dialog-close").addEventListener("click", () => {
  bookingDialog.close();
});

bookingDialog.addEventListener("click", (event) => {
  if (event.target === bookingDialog) bookingDialog.close();
});

async function copyToClipboard(text, container) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older and in-app browsers may not allow the Clipboard API.
    const area = document.createElement("textarea");
    area.value = text;
    area.readOnly = true;
    area.style.position = "fixed";
    area.style.opacity = "0";
    container.append(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  }
}

function prepareWhatsAppMessage(form) {
  const feedback = form.querySelector('[role="status"]');
  const fields = new FormData(form);
  const goal = fields.get("goal");
  const goalLabel = goalTranslations[language][goal] || goal;
  const message = [
    language === "ka"
      ? georgianTranslations.whatsappMessage
      : "Hello! I'm writing from the Flex Fitness website. I'd like to book my first training session.",
    `${language === "ka" ? georgianTranslations.whatsappName : "Name"}: ${fields.get("name")}`,
    `${language === "ka" ? georgianTranslations.whatsappPhone : "Contact"}: ${fields.get("phone")}`,
    `${language === "ka" ? georgianTranslations.whatsappGoal : "Goal"}: ${goalLabel}`,
  ].join("\n");
  const query = `?phone=${WA_PHONE}&text=${encodeURIComponent(message)}`;
  const whatsappUrl = `${WA_SEND_URL}${query}`;
  const link = document.createElement("a");
  link.href = `https://api.whatsapp.com/send${query}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = language === "ka"
    ? georgianTranslations.whatsappFallbackLink
    : "Open WhatsApp to send your request";

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.className = "text-link";
  copyButton.textContent = language === "ka" ? georgianTranslations.copyText : "Copy text";
  copyButton.addEventListener("click", async () => {
    const copied = await copyToClipboard(message, form);
    if (language === "ka") {
      copyButton.textContent = copied ? georgianTranslations.copyDone : georgianTranslations.copyFailed;
    } else {
      copyButton.textContent = copied ? "Copied ✓" : "Couldn't copy";
    }
  });

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  feedback.replaceChildren(
    document.createTextNode(
      language === "ka"
        ? georgianTranslations.whatsappFallback
        : "Your request is ready. If WhatsApp didn't open, ",
    ),
    link,
    document.createTextNode(language === "ka" ? georgianTranslations.whatsappFallbackEnd : ". "),
    copyButton,
  );
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  prepareWhatsAppMessage(bookingForm);
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  prepareWhatsAppMessage(contactForm);
});

let reviewStore;

// Firebase is only downloaded when the reviews section is needed.
function getReviewStore() {
  reviewStore ??= Promise.all([
    import(`${FIREBASE_CDN}/firebase-app.js`),
    import(`${FIREBASE_CDN}/firebase-firestore-lite.js`),
  ]).then(([{ initializeApp }, firestore]) => {
    const database = firestore.getFirestore(initializeApp(firebaseConfig));
    return { firestore, reviews: firestore.collection(database, "reviews") };
  }).catch((error) => {
    reviewStore = undefined;
    throw error;
  });
  return reviewStore;
}

function formatReviewDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}.${month}.${date.getFullYear()}`;
}

// Visitor text is only ever set through textContent, never as HTML.
function createReviewCard(review) {
  const card = document.createElement("article");
  card.className = "review-card";

  const head = document.createElement("div");
  head.className = "review-head";
  const name = document.createElement("strong");
  name.textContent = review.name;
  const date = document.createElement("time");
  date.dateTime = review.date.toISOString();
  date.textContent = formatReviewDate(review.date);
  head.append(name, date);

  const stars = document.createElement("div");
  stars.className = "review-stars";
  stars.setAttribute("role", "img");
  stars.setAttribute("aria-label", `${review.rating}/5`);
  const emptyStars = document.createElement("span");
  emptyStars.textContent = "★".repeat(5 - review.rating);
  stars.append("★".repeat(review.rating), emptyStars);

  const text = document.createElement("p");
  text.className = "review-text";
  text.textContent = review.text;

  card.append(head, stars, text);
  return card;
}

async function showReviews() {
  const empty = document.querySelector("#reviews-empty");
  const failed = document.querySelector("#reviews-error");
  try {
    const { firestore, reviews } = await getReviewStore();
    const snapshot = await firestore.getDocs(
      firestore.query(reviews, firestore.where("approved", "==", true)),
    );
    const approved = snapshot.docs
      .map((entry) => entry.data())
      .map((review) => ({ ...review, date: review.createdAt.toDate() }))
      .sort((first, second) => second.date - first.date);
    document.querySelector("#reviews-list").replaceChildren(...approved.map(createReviewCard));
    empty.hidden = approved.length > 0;
    failed.hidden = true;
  } catch (error) {
    console.warn("Could not load the reviews:", error);
    empty.hidden = true;
    failed.hidden = false;
  }
}

const reviewsObserver = new IntersectionObserver((entries) => {
  if (!entries.some((entry) => entry.isIntersecting)) return;
  reviewsObserver.disconnect();
  showReviews();
}, { rootMargin: "600px 0px" });
reviewsObserver.observe(document.querySelector("#reviews"));

reviewForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const { name, text } = reviewForm.elements;
  // "required" accepts spaces only, so trim and check again.
  name.value = name.value.trim();
  text.value = text.value.trim();
  if (!reviewForm.reportValidity()) return;

  const submitButton = reviewForm.querySelector('[type="submit"]');
  submitButton.disabled = true;
  reviewFeedback.textContent = language === "ka" ? georgianTranslations.reviewSending : "Sending...";
  try {
    const review = {
      name: name.value,
      rating: Number(new FormData(reviewForm).get("rating")),
      text: text.value,
      approved: false,
    };
    const { firestore, reviews } = await getReviewStore();
    await firestore.addDoc(reviews, { ...review, createdAt: firestore.serverTimestamp() });
    reviewForm.reset();
    reviewFeedback.textContent = language === "ka"
      ? georgianTranslations.reviewSent
      : "Thank you! Your review will appear once it's approved.";
  } catch (error) {
    console.warn("Could not send the review:", error);
    reviewFeedback.textContent = language === "ka"
      ? georgianTranslations.reviewFailed
      : "Your review couldn't be sent. Check your connection and try again.";
  } finally {
    submitButton.disabled = false;
  }
});
