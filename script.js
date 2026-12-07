// خريطة المناطق القريبة لكل ميكب آرتيست
const nearbyAreas = [
    // مناطق هايدي (القاهرة ومدينة نصر وما حولها)
    "القاهرة", "مدينة نصر", "مصر الجديدة", "التجمع", "المعادي", "العبور", 
    "الشروق", "الرحاب", "مدينتي", "عين شمس", "شبرا", "الزمالك", "وسط البلد", "العباسية",
    
    // مناطق نورهان (الجيزة والشيخ زايد وما حولها)
    "الجيزة", "الشيخ زايد", "أكتوبر", "6 أكتوبر", "المهندسين", "الدقي", "الهرم", "فيصل", "حدائق الأهرام",
    
    // مناطق مريم (الإسكندرية وسموحة وما حولها)
    "الإسكندرية", "اسكندرية", "سموحة", "سيدي جابر", "ميامي", "المنتزه", "لوران", "جليم", "كفر عبده"
];

function searchArtists() {
    let input = document.getElementById('searchInput').value.trim().toLowerCase();
    let cards = document.getElementsByClassName('card');

    // قوائم المناطق المرتبطة بكل كارت بالترتيب (0: هايدي، 1: نورهان، 2: مريم)
    const artistLocations = [
        ["القاهرة", "مدينة نصر", "مصر الجديدة", "التجمع", "المعادي", "العبور", "الشروق", "الرحاب", "مدينتي", "عين شمس", "شبرا", "الزمالك", "وسط البلد", "العباسية", "حدائق القبة", "المقطم"],
        ["الجيزة", "الشيخ زايد", "أكتوبر", "6 أكتوبر", "المهندسين", "الدقي", "الهرم", "فيصل", "حدائق الأهرام", "العجوزة"],
        ["الإسكندرية", "اسكندرية", "سموحة", "سيدي جابر", "ميامي", "المنتزه", "لوران", "جليم", "كفر عبده", "محطة الرمل"]
    ];

    for (let i = 0; i < cards.length; i++) {
        let cardText = cards[i].innerText.toLowerCase();
        
        // التحقق هل الكلام المكتوب موجود في الكارت أو في المناطق القريبة للبنت دي
        let isNearby = artistLocations[i] && artistLocations[i].some(area => area.toLowerCase().includes(input));

        if (input === "" || cardText.includes(input) || isNearby) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}


// 2. دوال معرض الأعمال
function openGallery(artistName, folderName) {
    document.getElementById('galleryModal').style.display = 'flex';
    document.getElementById('galleryTitle').innerText = "معرض أعمال: " + artistName + " ✨";
    
    let container = document.getElementById('galleryImages');
    container.innerHTML = ""; 

    for (let i = 1; i <= 7; i++) {
        container.innerHTML += `<img src="images/${folderName}/${i}.jpg" alt="عمل ${i}" class="work-img">`;
    }
}

function closeGallery() {
    document.getElementById('galleryModal').style.display = 'none';
}

// 3. أسعار كل ميكب آرتيست في صفحة الحجز
const artistPrices = {
    "Haidy Mohamed": [
        "ميكب خفيف - 400 جنيه",
        "ميكب سواريه - 550 جنيه",
        "كتب كتاب / حنة - 800 جنيه",
        "باكدج عروسة - 3500 جنيه"
    ],
    "Nourhan Mahmoud": [
        "ميكب خفيف - 700 جنيه",
        "ميكب سواريه - 1200 جنيه",
        "كتب كتاب / حنة - 2000 جنيه",
        "باكدج عروسة - 3000 جنيه"
    ],
    "Mariam Tarek": [
        "ميكب خفيف - 900 جنيه",
        "ميكب سواريه - 1700 جنيه",
        "كتب كتاب / حنة - 2800 جنيه",
        "باكدج عروسة - 4000 جنيه"
    ]
};

// 4. تحديث قائمة الأسعار تلقائياً
function updatePrices() {
    let artistSelect = document.getElementById('artistSelect');
    let packageSelect = document.getElementById('packageSelect');
    if (!artistSelect || !packageSelect) return;

    let selectedArtist = artistSelect.value;
    let packages = artistPrices[selectedArtist];

    packageSelect.innerHTML = "";
    packages.forEach(function(pkg) {
        packageSelect.innerHTML += `<option value="${pkg}">${pkg}</option>`;
    });
}

// تشغيل القائمة أول ما الصفحة تفتح
document.addEventListener("DOMContentLoaded", updatePrices);

// 5. تأكيد الحجز
function submitBooking(event) {
    event.preventDefault();
    let artistName = document.getElementById('artistSelect').value;
    let chosenPackage = document.getElementById('packageSelect').value;
    let clientName = document.getElementById('clientName').value;
    let clientPhone = document.getElementById('clientPhone').value;
    let bookingDate = document.getElementById('bookingDate').value;

    fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            artistName: artistName,
            chosenPackage: chosenPackage,
            clientName: clientName,
            clientPhone: clientPhone,
            bookingDate: bookingDate
        })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('formStep').style.display = 'none';
        document.getElementById('successStep').style.display = 'block';
        document.getElementById('bookingSummary').innerHTML = 
            `أهلاً بكِ يا <strong>${clientName}</strong> 🌸<br>تم حفظ حجزك في قاعدة البيانات مع <strong>${artistName}</strong> (${chosenPackage}) ليوم <strong>${bookingDate}</strong>.`;
    })
    .catch(error => {
        alert('تأكدي أن السيرفر شغال (node server.js)');
    });
}

function resetBooking() {
    document.getElementById('bookingForm').reset();
    updatePrices();
    document.getElementById('formStep').style.display = 'block';
    document.getElementById('successStep').style.display = 'none';
}
// بيانات البروفايل الكاملة لكل ميكب آرتيست
const artistsData = {
    haidy: {
        name: "Haidy Mohamed",
        img: "images/Haidy/haidy-profile.jpg",
        folder: "Haidy",
        rating: "⭐ 4.9 (120 تقييم)",
        bio: "خبيرة تجميل متخصصة في مكياج العرائس الناعم وإبراز الملامح الطبيعية بخبرة 6 سنوات.",
        prices: [
            { service: "ميكب خفيف", price: "400 جنيه" },
            { service: "ميكب سواريه", price: "550 جنيه" },
            { service: "كتب كتاب / حنة", price: "800 جنيه" },
            { service: "باكدج عروسة كامل", price: "3500 جنيه" }
        ],
        areas: ["مدينة نصر", "مصر الجديدة", "التجمع الخامس", "المعادي", "العبور"],
        reviews: [
            { user: "سلمى خالد", stars: "⭐⭐⭐⭐⭐", comment: "شغلها راقي جداً والميكب ثابت طول الفرح ومش بيجير خالص!" },
            { user: "ندى طارق", stars: "⭐⭐⭐⭐⭐", comment: "ذوق جداً في التعامل وبتسمع إنتِ عايزة إيه بالظبط." }
        ]
    },
    nourhan: {
        name: "Nourhan Mahmoud",
        img: "images/Nourhan/nourhan-profile.jpg",
        folder: "Nourhan",
        rating: "⭐ 4.8 (95 تقييم)",
        bio: "متخصصة في مكياج السواريه والخطوبة باستخدام أفضل البراندات العالمية.",
        prices: [
            { service: "ميكب خفيف", price: "700 جنيه" },
            { service: "ميكب سواريه", price: "1200 جنيه" },
            { service: "كتب كتاب / حنة", price: "2000 جنيه" },
            { service: "باكدج عروسة كامل", price: "3000 جنيه" }
        ],
        areas: ["الشيخ زايد", "6 أكتوبر", "المهندسين", "الزمالك", "الدقي"],
        reviews: [
            { user: "منة الله", stars: "⭐⭐⭐⭐⭐", comment: "عملت عندها في خطوبتي والكل انبهر باللوك!" },
            { user: "ياسمين عادل", stars: "⭐⭐⭐⭐", comment: "مواعيدها مظبوطة جداً وشغلها نظيف." }
        ]
    },
    mariam: {
        name: "Mariam Tarek",
        img: "images/Mariam/mariam-profile.jpg",
        folder: "Mariam",
        rating: "⭐ 5.0 (150 تقييم)",
        bio: "خبيرة مكياج سينمائي وعرائس في الإسكندرية والساحل الشمالي.",
        prices: [
            { service: "ميكب خفيف", price: "900 جنيه" },
            { service: "ميكب سواريه", price: "1700 جنيه" },
            { service: "كتب كتاب / حنة", price: "2800 جنيه" },
            { service: "باكدج عروسة كامل", price: "4000 جنيه" }
        ],
        areas: ["سموحة", "كفر عبده", "سيدي جابر", "لوران", "الساحل الشمالي"],
        reviews: [
            { user: "فرح إبراهيم", stars: "⭐⭐⭐⭐⭐", comment: "أشطر ميكب آرتيست في إسكندرية بلا منازع!" },
            { user: "هبة سامي", stars: "⭐⭐⭐⭐⭐", comment: "بشرتي كانت صعبة جداً وظبطتها بطريقة خيالية." }
        ]
    }
};

// دالة تشغيل صفحة البروفايل وعرض بيانات البنت المختارة
function loadProfile() {
    if (!document.getElementById('profName')) return; // التأكد إننا في صفحة البروفايل

    const params = new URLSearchParams(window.location.search);
    const artistKey = params.get('artist') || 'haidy';
    const data = artistsData[artistKey];

    document.getElementById('profImg').src = data.img;
    document.getElementById('profName').innerText = data.name;
    document.getElementById('profRating').innerText = data.rating;
    document.getElementById('profBio').innerText = data.bio;

    // عرض الأسعار
    let pricesHTML = "";
    data.prices.forEach(item => {
        pricesHTML += `<li><span>${item.service}:</span> <strong>${item.price}</strong></li>`;
    });
    document.getElementById('profPrices').innerHTML = pricesHTML;

    // عرض المناطق
    let areasHTML = "";
    data.areas.forEach(area => {
        areasHTML += `<span class="area-tag">📍 ${area}</span>`;
    });
    document.getElementById('profAreas').innerHTML = areasHTML;

    // عرض 3 صور من فولدر شغلها
    let galleryHTML = "";
    for (let i = 1; i <= 7; i++) {
        galleryHTML += `<img src="images/${data.folder}/${i}.jpg" alt="عمل ${i}" class="work-img">`;
    }
    document.getElementById('profGallery').innerHTML = galleryHTML;

    // عرض التقييمات
    let reviewsHTML = "";
    data.reviews.forEach(rev => {
        reviewsHTML += `
            <div class="review-item">
                <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
                    <strong>${rev.user}</strong>
                    <span>${rev.stars}</span>
                </div>
                <p style="color:#555; margin:0;">"${rev.comment}"</p>
            </div>
        `;
    });
    document.getElementById('profReviews').innerHTML = reviewsHTML;
}

document.addEventListener("DOMContentLoaded", loadProfile);
