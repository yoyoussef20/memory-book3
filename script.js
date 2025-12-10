// --- DOM Element Caching ---
const FIXED_PASSWORD = "0809";
const passwordOverlay = document.getElementById('passwordOverlay');
const passwordInput = document.getElementById('passwordInput');
const submitPassword = document.getElementById('submitPassword');
const passwordError = document.getElementById('passwordError');
const mainContent = document.getElementById('mainContent');

// Element references matching the HTML
const bookElement = document.getElementById('book');
const bookCover = document.getElementById('bookCover');
const leftPage = document.getElementById('leftPage'); 
const rightPage = document.getElementById('rightPage'); 
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const bookWrap = document.querySelector('.book-wrap');

// --- Data ---
const messages = [
"كل لحظة معك هي حلم جميل لا أريد أن ينتهي أبداً.",
"ابتسامتك تضيء روحي وتملأ قلبي بالدفء والحب.",
"حتى وإن كنا بعيدين، ذكرياتنا تبقيني قريباً من قلبك للأبد.",
"في حضنك وجدت البيت الذي كنت أبحث عنه في هذا العالم.",
"كل نظرة ولمسة وكلمة تهمس بالحب في كياني.",
"قصة حبنا مكتوبة في النجوم، أبدية ولا يمكن كسرها.",
"معك تصبح أبسط اللحظات أعز الذكريات.",
"أنت ملهمي الأبدي، لحن قلبي الأبدي للحب.",
"قد يمر الزمن، لكن حبي لك يزداد عمقاً وإشراقاً.",
"كل نبضة قلب تنطق باسمك، وكل فكرة مليئة بك.",
"الحياة معك أشبه بأرقى الشعر، رقيقة ولانهائية.",
"حبك يلون عالمي بدرجات الوردي والدفء والفرح.",
"أعتز بكل ضحكة ودمعة ووعد هامس بيننا.",
"أنت السبب في إيماني بالسحر والأحلام والحب الحقيقي.",
"إلى الأبد ودائماً، قلبي ملكك، حبيبي العزيز."
];
const totalPages = messages.length;
let currentIndex = 0;
let isFlipping = false;

// --- Core Functions ---

function initializeBook() {
// Function to load the content without opening the cover.
showPage(currentIndex); 
nextBtn.disabled = false; // CRITICAL: ENABLE the next button so it can be clicked to OPEN the book
}

function showPage(index) {
    prevBtn.disabled = (index === 0);

    // Only check end of content if the book is open
    if (bookCover.classList.contains('open')) {
        nextBtn.disabled = (index >= totalPages);
    } else {
        nextBtn.disabled = false; // Always allow the next click to open
    }

    if (index >= totalPages) {
        const lastPageText = `I will always love you<br>my little smurfette Esraa`;
        leftPage.innerHTML = `<div class="last-page-message">${lastPageText}</div>`;
        rightPage.innerHTML = `<div class="last-page-message">${lastPageText}</div>`;
        return;
    }

    // Standard two-page assignment
    leftPage.innerHTML = `<img src="${index + 1}.jpg" alt="Memory photo ${index + 1}" class="page-image">`;
    rightPage.textContent = messages[index];
}
function flip(forward = true) {
if (isFlipping) return;

// === CRITICAL FIX: CHECK IF CLOSED AND OPEN IT INSTEAD OF FLIPPING ===
if (forward && !bookCover.classList.contains('open')) {
    openBook();
    return; // Stop here, we just opened the book.
}
// ===================================================================

if (forward && currentIndex >= totalPages) return;
if (!forward && currentIndex <= 0) return;


isFlipping = true;
const transitionTime = 800; 

if (forward) {
// FORWARD FLIP: Rotate first, update content mid-flip
leftPage.classList.add('flipping-forward');

setTimeout(() => {
currentIndex++;
showPage(currentIndex);
}, transitionTime / 2);

setTimeout(() => {
leftPage.classList.remove('flipping-forward');
isFlipping = false;
}, transitionTime);

} else {
// BACKWARD FLIP: Update content first, then animate back
currentIndex--;
showPage(currentIndex); 

// We rely on the CSS transition to rotate the page back to 0deg
leftPage.classList.add('flipping-forward'); 

setTimeout(() => {
leftPage.classList.remove('flipping-forward'); 
isFlipping = false;
}, transitionTime);
}
}

function openBook() {
bookElement.classList.add('open');
bookCover.classList.add('open');

const coverTransitionTime = 1500; 

// Wait for the cover opening animation to finish
setTimeout(() => {
// After opening, we call showPage to re-enable or disable the Next button correctly
showPage(currentIndex); 
}, coverTransitionTime); 
}

// --- Event Listeners ---

nextBtn.addEventListener('click', () => flip(true));
prevBtn.addEventListener('click', () => flip(false));

let startX = 0;
bookWrap.addEventListener('touchstart', e => { 
startX = e.touches[0].clientX;
});
bookWrap.addEventListener('touchend', e => {
if (isFlipping) return;
const SWIPE_THRESHOLD = 50; 
let endX = e.changedTouches[0].clientX;

// Handle both swipe and click to open
if (!bookCover.classList.contains('open') && startX - endX > SWIPE_THRESHOLD) {
flip(true);
return;
}

if (startX - endX > SWIPE_THRESHOLD) flip(true);
if (endX - startX > SWIPE_THRESHOLD) flip(false);
});

// Password logic
submitPassword.addEventListener('click', () => {
const CORRECT_PASSWORD = FIXED_PASSWORD;

passwordError.style.display = 'none';

if (passwordInput.value === CORRECT_PASSWORD) {
// SUCCESS
passwordOverlay.style.display = 'none';
mainContent.classList.remove('hidden');
mainContent.focus(); 

// Initialize the book, but do NOT open the cover!
initializeBook(); 
} else {
// ERROR
passwordInput.value = ''; 
passwordError.textContent = "Incorrect password";
passwordError.style.display = 'block';
passwordInput.focus(); 
}
});

passwordInput.addEventListener('keypress', e => {
if (e.key === 'Enter') {
submitPassword.click();
}
});