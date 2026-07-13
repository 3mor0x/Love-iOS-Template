// لستة المحتوى الخاصة بالتطبيقات (تعديل سهل جداً للعميل)
const APPS_CONTENT = {
    'message-app': `
        <h3 class="app-header-title">رسالة لقلبك ✉️🤍</h3>
        <p class="app-para">"حبيت أعملك الموقع ده بشكل مختلف عشان دايماً بحب أفاجئك.. وجودك في حياتي بيخلي كل لحظة ليها طعم تاني. شكراً لأنك هنا دايماً عشاني وشكراً للصدفة الجميلة اللي جمعتنا سوا يا أجمل حاجة حصلتلي ❤️"</p>
    `,
    'music-app': `
        <h3 class="app-header-title">أغنيتنا المفضلة 🎵</h3>
        <p class="app-para app-para-center">الأغنية شغالة دلوقتي في الخلفية يا روحي.. 🎧<br><br>اسمعيها بقلبك وسيبي نفسك للكلمات دايماً 🤍</p>
    `,
    'promises-app': `
        <h3 class="app-header-title">عهودي ليكي 🤝💍</h3>
        <p class="app-para">"أعدكِ أن أكون لكِ الأمان والكتف الذي لا يميل، وألا أدع يوماً يمر دون أن أذكركِ كم أنتِ جميلة ومميزة في عيني. هفضل جنبك لآخر العمر."</p>
    `
};

// تاريخ البداية لحساب الأيام تلقائياً وعرضها في الـ Widget
const START_DATE = "2024-02-14"; 

function unlockIphone() {
    const lock = document.getElementById('lock-screen');
    const home = document.getElementById('home-screen');
    const audio = document.getElementById('ios-audio');

    lock.style.opacity = '0';
    lock.style.transform = 'scale(0.95)';

    setTimeout(() => {
        lock.classList.remove('active');
        home.classList.add('active');
        
        // تشغيل المزيكا الـ mp3 المحلية فوراً بعد تخطي اللوك سكرين
        audio.play().catch(() => console.log("المتصفح منع التشغيل التلقائي"));
    }, 400);
}

// تحديث وقت وتاريخ الأيفون تلقائياً بالوقت الحقيقي للجهاز
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    
    // تنسيق الساعة والدقائق
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    
    document.getElementById('iosTime').innerText = `${hours}:${minutes}`;
}

// حساب عدد الأيام تلقائياً للودجت
function calculateDays() {
    const start = new Date(START_DATE);
    const now = new Date();
    const diff = now - start;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById('daysWidget').innerText = `${days} يوم`;
}

// فتح وإغلاق تطبيقات الهوم سكرين
function openApp(appKey) {
    const overlay = document.getElementById('app-overlay');
    const content = document.getElementById('app-content');
    
    content.innerHTML = APPS_CONTENT[appKey];
    overlay.classList.add('active');
}

function closeApp() {
    document.getElementById('app-overlay').classList.remove('active');
}

// تشغيل الفانكشنز مع التحميل
window.onload = () => {
    updateClock();
    setInterval(updateClock, 60000); // تحديث الساعة كل دقيقة
    calculateDays();
};