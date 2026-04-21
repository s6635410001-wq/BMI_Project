// ตัวแปรสำหรับเก็บอาหาร
let foodItems = [];

// โหลดข้อมูลจาก mysql
function loadFoodItems() {
    fetch('get_food.php')
    .then(response => response.json())
    .then(data => {
        console.log("ข้อมูลที่ดึงมาได้:", data); // เพิ่มบรรทัดนี้เพื่อเช็คใน Console
        foodItems = data;
        displayFoodList();
        updateDailySummary();
    })
    .catch(error => console.error('Error:', error));
}


// ฟังก์ชันเพิ่มอาหารใหม่
function addFoodItem(event) {
    console.log("CLICK SAVE");
    if (event) event.preventDefault();

    const form = document.getElementById('createFoodForm');
    const editId = form.dataset.editId;

    const foodName = document.getElementById('foodName').value;
    // const servingSize = parseFloat(document.getElementById('servingSize').value);
    const calories = parseFloat(document.getElementById('calories').value) || 0;
    const protein = parseFloat(document.getElementById('protein').value) || 0;
    const carbs = parseFloat(document.getElementById('carbs').value) || 0;
    const fat = parseFloat(document.getElementById('fat').value) || 0;
    // const fiber = parseFloat(document.getElementById('fiber').value) || 0;
    const category = document.getElementById('category').value;
    // const mealDate = document.getElementById('mealDate').value;
    // const notes = document.getElementById('notes').value;

    const foodData = {
        name: foodName,
        calories,
        protein,
        carbs,
        fat,
        category,
    };

    // โหมดแก้ไข
    if (editId) {
        foodData.id = editId;

        fetch('update_food.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(foodData)
        })
        .then(Response => Response.text())
        .then(() => {
            alert('อัปเดตอาหารสำเร็จ!');
            form.reset();
            delete form.dataset.editId;
            loadFoodItems();
        });
        
    } else {

    fetch('save_food.php',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(foodData)
    })
    .then(Response => Response.text())
    .then(() => {
        alert('บันทึกอาหารสำเร็จ!');
        form.reset();
        loadFoodItems();
    })
    .catch(error => {
        console.error('เกิดข้อผิดพลาดในการบันทึกอาหาร:', error);
    });
    } 

}

// ฟังก์ชันแก้ไขอาหาร
function editFood(id) {
    console.log("CLICK EDIT", id);

    const food = foodItems.find(item => item.id == id);
    console.log("FOOD =", food);

    if (!food) {
        console.log('ไม่เจอข้อมูล');
        return;
    }

    document.getElementById('foodName').value = food.name;
    document.getElementById('calories').value = food.calories;
    document.getElementById('protein').value = food.protein;
    document.getElementById('carbs').value = food.carbs;
    document.getElementById('fat').value = food.fat;
    document.getElementById('category').value = food.category;

    // เก็บ id ไว้ว่า "กำลังแก้"
    document.getElementById('createFoodForm').dataset.editId = id;
}

// ฟังก์ชันลบอาหาร
function deleteFood(id) {
    console.log("CLICK DELETE", id);
    if (confirm('คุณแน่ใจหรือว่าต้องการลบอาหารนี้?')) {
        fetch('delete_food.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({id: id})
        })
        .then(res => res.text())
        .then(data => {
            console.log("RESULT =", data);
            loadFoodItems();
        })
        .catch(error => {
            console.error("ERROR =", error);
        });
    }
}

// ฟังก์ชันแสดงรายการอาหาร
function displayFoodList() {
    const foodList = document.getElementById('foodList');
    const searchTerm = document.getElementById('searchFood').value.toLowerCase();
    const selectedCategory = document.getElementById('filterCategory').value;

    let filteredItems = foodItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === '' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    // เรียงลำดับตามวันที่ (ใหม่ที่สุดก่อน)
    filteredItems.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    if (filteredItems.length === 0) {
        foodList.innerHTML = '<div class="empty-state"><p>ยังไม่มีอาหารที่บันทึก</p></div>';
        return;
    }

//     foodList.innerHTML = filteredItems.map(item => `
//         <div class="food-item">
//             <div class="food-item-info">
//                 <div class="food-item-name">${item.name}</div>
//                 <div class="food-item-details">
//                     <span>📅 ${new Date(item.created_at).toLocaleDateString('th-TH')}</span>
//                     <span>⚡ ${item.calories} kcal</span>
//                     <span>🥩 ${item.protein}g</span>
//                     <span>🍞 ${item.carbs}g</span>
//                     <span>🧈 ${item.fat}g</span>
//                 </div>
//             </div>
//             <div class="food-item-actions">
//                 <button class="btn-edit" onclick="editFood(${item.id})">แก้ไข</button>
//                 <button class="btn-delete" onclick="deleteFood(${item.id})">ลบ</button>
//             </div>
//         </div>
//     `).join('');
// }

// ฟังก์ชันอัปเดตสรุปประจำวัน
function updateDailySummary() {
    const today = new Date().toISOString().split('T')[0];
    
    const todayItems = foodItems;

    const totalCalories = todayItems.reduce((sum, item) => sum + Number(item.calories), 0);
    const totalProtein = todayItems.reduce((sum, item) => sum + Number(item.protein), 0);
    const totalCarbs = todayItems.reduce((sum, item) => sum + Number(item.carbs), 0);
    const totalFat = todayItems.reduce((sum, item) => sum + Number(item.fat), 0);

    document.getElementById('totalCalories').textContent = Math.round(totalCalories);
    document.getElementById('totalProtein').textContent = totalProtein.toFixed(1);
    document.getElementById('totalCarbs').textContent = totalCarbs.toFixed(1);
    document.getElementById('totalFat').textContent = totalFat.toFixed(1);
}

// ฟังก์ชันค้นหา
function handleSearch() {
    displayFoodList();
}

// ฟังก์ชันกรองตามหมวดหมู่
function handleCategoryFilter() {
    displayFoodList();
}



// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // โหลดข้อมูล
    loadFoodItems();

    // ตั้งค่าวันที่ปัจจุบัน
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('mealDate').value = today;

    // Submit form
    const form = document.getElementById('createFoodForm');
    if (form) {
        form.addEventListener('submit', addFoodItem);
    }

    // ค้นหา
    const searchInput = document.getElementById('searchFood');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // กรองตามหมวดหมู่
    const categoryFilter = document.getElementById('filterCategory');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', handleCategoryFilter);
    }

    // แสดงข้อมูลเริ่มต้น
    displayFoodList();
    updateDailySummary();
});

console.log("JS โหลดแล้ว");

function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    const btn = document.getElementById("menuBtn");

    menu.classList.toggle("active");
    btn.classList.toggle("active");

    btn.innerHTML = menu.classList.contains("active") ? "✖" : "☰";
    }
}

const foodData = {
    name: foodName,
    calories: calories,
    protein: protein,
    carbs: carbs,
    fat: fat,
    category: category,
    servingSize: document.getElementById('servingSize').value, // เพิ่มให้ครบตามฐานข้อมูลต้องการ
    mealDate: document.getElementById('mealDate').value
};