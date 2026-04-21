// ฐานข้อมูลอาหารและข้อมูลโภชนาการ
const nutritionDatabase = [
    {
        id: 1,
        name: 'ไก่ต้มสมุนไพร',
        image: 'https://img.wongnai.com/p/1920x0/2019/06/26/04f8378729564c97a8dba6179cd410b2.jpg',
        category: 'protein',
        calories: 165,
        protein: 31,
        carbs: 0,
        fat: 3.6,
        fiber: 0,
        vitamins: ['B6', 'B12', 'Niacin'],
        minerals: ['Selenium', 'Phosphorus'],
        benefits: 'โปรตีนสูง, ไขมันต่ำ, ดีต่อการสร้างกล้ามเนื้อ'
    },
    {
        id: 2,
        name: 'ปลาแซลมอน',
        image: 'https://www.calforlife.com/image/food/Salmon-100-g-.jpg',
        category: 'protein',
        calories: 208,
        protein: 20,
        carbs: 0,
        fat: 13,
        fiber: 0,
        vitamins: ['D', 'B12', 'B6'],
        minerals: ['Selenium', 'Potassium'],
        benefits: 'โอเมก้า 3 สูง, ดีต่อหัวใจ, ลดอักเสบ'
    },
    {
        id: 3,
        name: 'ไข่ต้ม',
        image: 'https://api2.krua.co/wp-content/uploads/2020/07/RI1423_SEOImage_1200x630_SEO.jpg',
        category: 'protein',
        calories: 155,
        protein: 13,
        carbs: 1.1,
        fat: 11,
        fiber: 0,
        vitamins: ['A', 'D', 'B12'],
        minerals: ['Selenium', 'Choline'],
        benefits: 'โปรตีนสมบูรณ์, ราคาถูก, ดีต่อสายตา'
    },
    {
        id: 4,
        name: 'ข้าวกล้อง',
        image: 'https://www.foodrepublic.com/img/gallery/10-of-the-worlds-oldest-dishes-and-where-they-are-today/rice-dishes-circa-4530-b-c-1692831558.jpg',
        category: 'carbs',
        calories: 111,
        protein: 2.6,
        carbs: 23,
        fat: 0.9,
        fiber: 1.8,
        vitamins: ['B1', 'B3', 'B6'],
        minerals: ['Manganese', 'Magnesium'],
        benefits: 'ใยอาหารสูง, ย่อยช้า, ให้พลังงาน'
    },
    {
        id: 5,
        name: 'ขนมปังโปรตีน',
        image: 'https://cdn.pixabay.com/photo/2020/11/05/08/44/bread-5714504_1280.jpg',
        category: 'carbs',
        calories: 100,
        protein: 10,
        carbs: 12,
        fat: 1,
        fiber: 3,
        vitamins: ['B1', 'B2', 'B3'],
        minerals: ['Iron', 'Magnesium'],
        benefits: 'โปรตีนสูง, ใยอาหารสูง, ให้พลังงาน'
    },
    {
        id: 6,
        name: 'ถั่วลันเตา',
        image: 'https://www.miklix.com/static/images/f7/40/miklix_f74001a7-a799-4ffc-9612-6db5bddfe690.png',
        category: 'carbs',
        calories: 31,
        protein: 2.6,
        carbs: 5.7,
        fat: 0.4,
        fiber: 1.6,
        vitamins: ['C', 'K', 'Folate'],
        minerals: ['Iron', 'Manganese'],
        benefits: 'ใยอาหารสูง, โปรตีน, ราคาถูก'
    },
    {
        id: 7,
        name: 'น้ำมันมะกอก',
        image: 'https://thethaiger.com/th/wp-content/uploads/2024/07/oil.jpg',
        category: 'fat',
        calories: 119,
        protein: 0,
        carbs: 0,
        fat: 13.5,
        fiber: 0,
        vitamins: ['E', 'K'],
        minerals: [],
        benefits: 'โอเมก้า 9, ต้านอนุมูลอิสระ, ดีต่อหัวใจ'
    },
    {
        id: 8,
        name: 'อัลมอนด์',
        image: 'https://tse2.mm.bing.net/th/id/OIP.tro1zo-5enW0WjiZZoqdlAHaGu?rs=1&pid=ImgDetMain&o=7&rm=3',
        category: 'fat',
        calories: 579,
        protein: 21,
        carbs: 22,
        fat: 50,
        fiber: 12.5,
        vitamins: ['E', 'B2'],
        minerals: ['Magnesium', 'Manganese'],
        benefits: 'โปรตีน, ใยอาหาร, วิตามิน E'
    },
    {
        id: 9,
        name: 'แครอท',
        image: 'https://tse1.mm.bing.net/th/id/OIP.vLpOaetngjczzOQaS8SpxgHaEc?rs=1&pid=ImgDetMain&o=7&rm=3',
        category: 'vegetables',
        calories: 41,
        protein: 0.9,
        carbs: 10,
        fat: 0.2,
        fiber: 2.8,
        vitamins: ['A', 'K', 'C'],
        minerals: ['Potassium'],
        benefits: 'เบตาแคโรทีน, ดีต่อสายตา, ต่ำแคลอรี่'
    },
    {
        id: 10,
        name: 'บรอกโคลี',
        image: 'https://th.bing.com/th/id/R.8ae82efc549cbabc23779de391f91afe?rik=MuxdWO60WgiXPQ&pid=ImgRaw&r=0',
        category: 'vegetables',
        calories: 34,
        protein: 2.8,
        carbs: 7,
        fat: 0.4,
        fiber: 2.4,
        vitamins: ['C', 'K', 'Folate'],
        minerals: ['Chromium'],
        benefits: 'วิตามิน C, ต้านอนุมูลอิสระ, ต่ำแคลอรี่'
    },
    {
        id: 11,
        name: 'ผักใบเขียว',
        image: 'https://img.lovepik.com/bg/20231221/Understanding-the-Benefits-of-Fresh-Broccoli-and-other-Green-Vegetables_2661379_wh1200.jpg',
        category: 'vegetables',
        calories: 23,
        protein: 2.9,
        carbs: 3.6,
        fat: 0.4,
        fiber: 2.2,
        vitamins: ['K', 'A', 'C'],
        minerals: ['Iron', 'Calcium'],
        benefits: 'วิตามิน K สูง, ต่ำแคลอรี่, ต้านอนุมูลอิสระ'
    },
    {
        id: 12,
        name: 'มะเขือเทศ',
        image: 'https://shopee.co.th/blog/wp-content/uploads/2023/04/Shopee-Blog-10-%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%82%E0%B8%A2%E0%B8%8A%E0%B8%99%E0%B9%8C%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%A1%E0%B8%B0%E0%B9%80%E0%B8%82%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%97%E0%B8%A8-%E0%B8%94%E0%B8%B5%E0%B8%95%E0%B9%88%E0%B8%AD%E0%B8%9C%E0%B8%B4%E0%B8%A7%E0%B8%9E%E0%B8%A3%E0%B8%A3%E0%B8%93-%E0%B8%AA%E0%B8%B2%E0%B8%A2%E0%B8%95%E0%B8%B2.jpg',
        category: 'vegetables',
        calories: 18,
        protein: 0.9,
        carbs: 3.9,
        fat: 0.2,
        fiber: 1.2,
        vitamins: ['C', 'K', 'A'],
        minerals: ['Potassium'],
        benefits: 'ไลโคปีน, ต่ำแคลอรี่, ต้านอนุมูลอิสระ'
    },
    {
        id: 13,
        name: 'แอปเปิ้ล',
        image: 'https://cdn.pixabay.com/photo/2018/08/02/21/51/apples-3580560_1280.jpg',
        category: 'fruits',
        calories: 52,
        protein: 0.3,
        carbs: 14,
        fat: 0.2,
        fiber: 2.4,
        vitamins: ['C', 'K'],
        minerals: ['Potassium'],
        benefits: 'ใยอาหาร, ต่ำแคลอรี่, ต้านอนุมูลอิสระ'
    },
    {
        id: 14,
        name: 'กล้วย',
        image: 'https://s.isanook.com/he/0/rp/rc/w728h437/yatxacm1w0/aHR0cHM6Ly9zLmlzYW5vb2suY29tL2hlLzAvdWQvNS8yNzMyNS9iYW5hbmEuanBn.jpg',
        category: 'fruits',
        calories: 89,
        protein: 1.1,
        carbs: 23,
        fat: 0.3,
        fiber: 2.6,
        vitamins: ['B6', 'C'],
        minerals: ['Potassium', 'Manganese'],
        benefits: 'โพแทสเซียม, พลังงาน, ดีต่อหัวใจ'
    },
    {
        "id": 15,
        "name": "มะยงชิด",
        "image": "https://img.kapook.com/u/surauch/cook1/MaYongChid.jpg",
        "category": "fruits",
        "calories": 67,
        "protein": 0.5,
        "carbs": 17,
        "fat": 0.1,
        "fiber": 1.6,
        "vitamins": ["A", "C"],
        "minerals": ["Calcium", "Phosphorus"],
    },
    {
        "id": 16,
        "name": "ฟักทองนึ่ง",
        "image": "https://cms.kapook.com/uploads/tag/27/ID_26754_5799ceb12a052.jpg",
        "category": "vegetables",
        "calories": 26,
        "protein": 1,
        "carbs": 6.5,
        "fat": 0.1,
        "fiber": 0.5,
        "vitamins": ["A", "C", "E"],
        "minerals": ["Potassium", "Phosphorus"],
        "benefits": "เบต้าแคโรทีนสูง, บำรุงสายตา, เสริมสร้างภูมิคุ้มกัน"
}];

// ฟังก์ชันแสดงอาหาร
function displayNutritionItems() {
    const nutritionGrid = document.getElementById('nutritionGrid');
    const searchTerm = document.getElementById('searchNutrition').value.toLowerCase();
    const selectedCategory = document.getElementById('categoryFilter').value;

    let filteredItems = nutritionDatabase.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === '' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (filteredItems.length === 0) {
        nutritionGrid.innerHTML = '<div class="empty-state"><h3>ไม่พบข้อมูลโภชนาการ</h3></div>';
        return;
    }

    nutritionGrid.innerHTML = filteredItems.map(item => `
    <div class="nutrition-item">


        <div class="nutrition-item-header">
            <div class="nutrition-item-name">${item.name}</div>
            <img src="${item.image}" class="nutrition-img-header">
            <div class="nutrition-item-category">${getCategoryName(item.category)}</div>
        </div>

        <div class="nutrition-item-content">
            <div class="nutrition-item-info">
                <label>แคลอรี่ (ต่อ 100g)</label>
                <value>${item.calories} kcal</value>
            </div>

            <div class="nutrition-item-info">
                <label>สารอาหาร</label>
                <span>โปรตีน: ${item.protein}g | คาร์บ: ${item.carbs}g | ไขมัน: ${item.fat}g</span>
            </div>

            <div class="nutrition-item-info">
                <label>ประโยชน์</label>
                <value>${item.benefits}</value>
            </div>
        </div>

    </div>
`).join('');
}

// ฟังก์ชันแปลงชื่อหมวดหมู่
function getCategoryName(category) {
    const categories = {
        protein: '🥩 โปรตีน',
        carbs: '🍞 คาร์โบไฮเดรต',
        fat: '🧈 ไขมัน',
        vegetables: '🥬 ผัก',
        fruits: '🍎 ผลไม้'
    };
    return categories[category] || category;
}

// ฟังก์ชันค้นหา
function handleSearch() {
    displayNutritionItems();
}

// ฟังก์ชันกรองตามหมวดหมู่
function handleCategoryFilter() {
    displayNutritionItems();
}

// ฟังก์ชันสลับ Tab
function switchTab(tabName, element) {
    // ซ่อน Tab ทั้งหมด
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => tab.classList.remove('active'));

    // ลบ active จากปุ่มทั้งหมด
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => btn.classList.remove('active'));

    // แสดง Tab ที่เลือก
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    element.classList.add('active');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // ค้นหา
    const searchInput = document.getElementById('searchNutrition');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // กรองตามหมวดหมู่
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', handleCategoryFilter);
    }

    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tabName = btn.getAttribute('data-tab');
            switchTab(tabName,e.currentTarget);
        });
    });

    // แสดงข้อมูลเริ่มต้น
    displayNutritionItems();
});

function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    const btn = document.getElementById("menuBtn");

    menu.classList.toggle("active");
    btn.classList.toggle("active");

    btn.innerHTML = menu.classList.contains("active") ? "✖" : "☰";
}