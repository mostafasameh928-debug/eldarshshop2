// تحديد الزر "استكشف المجموعة"
const discoverBtn = document.getElementById('discoverBtn');

// تحديد القسم المستهدف "المنتجات"
const productsSection = document.getElementById('products'); // تم تغيير المعرف إلى 'products'

// إضافة مُستمع للنقر على الزر
discoverBtn.addEventListener('click', function () {
    // استخدام وظيفة التمرير السلس (scrollIntoView)
    productsSection.scrollIntoView({
        behavior: 'smooth' // لتوفير تأثير حركي سلس
    });
});