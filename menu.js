// ฐานข้อมูลเมนูอาหาร
const menuDatabase = [
    {
        id: 1,
        name: 'เมนูลดน้ำหนัก - อาหารเช้า',
        type: 'breakfast',
        goal: 'lose',
        items: ['ไข่ขาวต้ม 2 ฟอง', 'ขนมปังโปรตีน 1 ชิ้น', 'ผักสด'],
        calories: 200,
        protein: 15,
        carbs: 20,
        fat: 5
    },
    {
        id: 2,
        name: 'เมนูลดน้ำหนัก - อาหารกลางวัน',
        type: 'lunch',
        goal: 'lose',
        items: ['ปลาแซลมอนย่าง 100g', 'ข้าวกล้อง 1/2 ชาม', 'ผักต้ม'],
        calories: 380,
        protein: 32,
        carbs: 35,
        fat: 10
    },
    {
        id: 3,
        name: 'เมนูลดน้ำหนัก - อาหารเย็น',
        type: 'dinner',
        goal: 'lose',
        items: ['ไก่ต้มสมุนไพร 100g', 'ข้าวกล้อง 1/2 ชาม', 'สลัดผัก'],
        calories: 320,
        protein: 30,
        carbs: 30,
        fat: 8
    },
    {
        id: 4,
        name: 'เมนูลดน้ำหนัก - อาหารว่าง',
        type: 'snack',
        goal: 'lose',
        items: ['กล้วย 1 ลูก', 'นมถั่วเหลือง 1 แก้ว'],
        calories: 120,
        protein: 6,
        carbs: 18,
        fat: 2
    },
    {
        id: 5,
        name: 'เมนูรักษาน้ำหนัก - อาหารเช้า',
        type: 'breakfast',
        goal: 'maintain',
        items: ['โยเกิร์ตกรีก 150g', 'ผลไม้รวม', 'ธัญพืช 1/2 ชาม'],
        calories: 280,
        protein: 18,
        carbs: 35,
        fat: 6
    },
    {
        id: 6,
        name: 'เมนูรักษาน้ำหนัก - อาหารกลางวัน',
        type: 'lunch',
        goal: 'maintain',
        items: ['ไก่ผัดขิง 120g', 'ข้าว 1 ชาม', 'ซุปผัก'],
        calories: 450,
        protein: 36,
        carbs: 45,
        fat: 12
    },
    {
        id: 7,
        name: 'เมนูรักษาน้ำหนัก - อาหารเย็น',
        type: 'dinner',
        goal: 'maintain',
        items: ['ปลาเบลย่าง 120g', 'ข้าว 1 ชาม', 'ผักลวก'],
        calories: 420,
        protein: 32,
        carbs: 42,
        fat: 11
    },
    {
        id: 8,
        name: 'เมนูรักษาน้ำหนัก - อาหารว่าง',
        type: 'snack',
        goal: 'maintain',
        items: ['อัลมอนด์ 1 กำมือ', 'ผลไม้'],
        calories: 180,
        protein: 8,
        carbs: 16,
        fat: 10
    },
    {
        id: 9,
        name: 'เมนูเพิ่มน้ำหนัก - อาหารเช้า',
        type: 'breakfast',
        goal: 'gain',
        items: ['ไข่ต้ม 3 ฟอง', 'ขนมปัง 2 ชิ้น', 'เนยถั่ว 1 ช้อนโต๊ะ'],
        calories: 450,
        protein: 22,
        carbs: 45,
        fat: 18
    },
    {
        id: 10,
        name: 'เมนูเพิ่มน้ำหนัก - อาหารกลางวัน',
        type: 'lunch',
        goal: 'gain',
        items: ['เนื้อวัวลวก 150g', 'ข้าว 1.5 ชาม', 'ซุปกระดูก'],
        calories: 550,
        protein: 40,
        carbs: 55,
        fat: 16
    },
    {
        id: 11,
        name: 'เมนูเพิ่มน้ำหนัก - อาหารเย็น',
        type: 'dinner',
        goal: 'gain',
        items: ['ไก่ย่าง 150g', 'ข้าว 1.5 ชาม', 'ซอสสมุนไพร'],
        calories: 520,
        protein: 38,
        carbs: 50,
        fat: 15
    },
    {
        id: 12,
        name: 'เมนูเพิ่มน้ำหนัก - อาหารว่าง',
        type: 'snack',
        goal: 'gain',
        items: ['นมสด 1 แก้ว', 'ขนมปังไส้ชีส', 'ผลไม้'],
        calories: 320,
        protein: 12,
        carbs: 40,
        fat: 12
    }
];

// แผนอาหารรายสัปดาห์
const weeklyPlans = [
    {
        day: 'จันทร์',
        meals: [
            { time: '🌅 เช้า', name: 'ไข่ขาวต้ม + ขนมปัง' },
            { time: '🥗 กลางวัน', name: 'ปลาแซลมอน + ข้าวกล้อง' },
            { time: '🍽️ เย็น', name: 'ไก่ต้มสมุนไพร + ผัก' },
            { time: '🍎 ว่าง', name: 'กล้วย + นมถั่วเหลือง' }
        ]
    },
    {
        day: 'อังคาร',
        meals: [
            { time: '🌅 เช้า', name: 'โยเกิร์ต + ผลไม้' },
            { time: '🥗 กลางวัน', name: 'ไก่ผัดขิง + ข้าว' },
            { time: '🍽️ เย็น', name: 'ปลาเบลย่าง + ผักลวก' },
            { time: '🍎 ว่าง', name: 'อัลมอนด์ + น้ำเปล่า' }
        ]
    },
    {
        day: 'พุธ',
        meals: [
            { time: '🌅 เช้า', name: 'ข้าวโพดคั่ว + นม' },
            { time: '🥗 กลางวัน', name: 'เนื้อวัวลวก + ข้าว' },
            { time: '🍽️ เย็น', name: 'ปลาหมึกย่าง + ผัก' },
            { time: '🍎 ว่าง', name: 'ไข่ต้ม + ผลไม้' }
        ]
    },
    {
        day: 'พฤหัสบดี',
        meals: [
            { time: '🌅 เช้า', name: 'ไข่ต้ม + ขนมปัง' },
            { time: '🥗 กลางวัน', name: 'ไก่ย่าง + ข้าว' },
            { time: '🍽️ เย็น', name: 'ปลาแซลมอน + ผัก' },
            { time: '🍎 ว่าง', name: 'โยเกิร์ต + ธัญพืช' }
        ]
    },
    {
        day: 'ศุกร์',
        meals: [
            { time: '🌅 เช้า', name: 'โยเกิร์ตกรีก + ผลไม้' },
            { time: '🥗 กลางวัน', name: 'ปลาเบลย่าง + ข้าวกล้อง' },
            { time: '🍽️ เย็น', name: 'ไก่ต้มสมุนไพร + ผัก' },
            { time: '🍎 ว่าง', name: 'กล้วย + นมถั่วเหลือง' }
        ]
    },
    {
        day: 'เสาร์',
        meals: [
            { time: '🌅 เช้า', name: 'ไข่ต้ม + ขนมปัง' },
            { time: '🥗 กลางวัน', name: 'เนื้อวัวสเต็ก + ข้าว' },
            { time: '🍽️ เย็น', name: 'ปลาหมึกย่าง + ผัก' },
            { time: '🍎 ว่าง', name: 'อัลมอนด์ + ผลไม้' }
        ]
    },
    {
        day: 'อาทิตย์',
        meals: [
            { time: '🌅 เช้า', name: 'โยเกิร์ต + ธัญพืช' },
            { time: '🥗 กลางวัน', name: 'ไก่ผัดขิง + ข้าว' },
            { time: '🍽️ เย็น', name: 'ปลาแซลมอน + ผัก' },
            { time: '🍎 ว่าง', name: 'ไข่ต้ม + ผลไม้' }
        ]
    }
];

// ฟังก์ชันแสดงเมนู
function displayMenus() {
    const menuGrid = document.getElementById('menuGrid');
    const mealType = document.getElementById('mealType').value;
    const goal = document.getElementById('goal').value;

    console.log("mealType:", mealType);
    console.log("goal:", goal);

    let filteredMenus = menuDatabase.filter(menu => {
        const matchesMeal = mealType === '' || menu.type === mealType;
        const matchesGoal = goal === '' || menu.goal === goal;
        return matchesMeal && matchesGoal;
    });

    if (filteredMenus.length === 0) {
        menuGrid.innerHTML = '<div class="empty-state"><h3>ไม่พบเมนูที่ตรงกัน</h3></div>';
        return;
    }

    menuGrid.innerHTML = filteredMenus.map(menu => `
        <div class="menu-card">
            <div class="menu-card-header">
                <div class="menu-card-title">${menu.name}</div>
                <div class="menu-card-type">เป้าหมาย: ${getGoalName(menu.goal)}</div>
            </div>
            <div class="menu-card-content">
                <div class="menu-items">
                    <h4>📋 วัตถุดิบ:</h4>
                    <ul>
                        ${menu.items.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                <div class="menu-nutrition">
                    <div class="nutrition-stat">
                        <label>แคลอรี่</label>
                        <span>${menu.calories}</span>
                    </div>
                    <div class="nutrition-stat">
                        <label>โปรตีน</label>
                        <span>${menu.protein}g</span>
                    </div>
                    <div class="nutrition-stat">
                        <label>คาร์บ</label>
                        <span>${menu.carbs}g</span>
                    </div>
                    <div class="nutrition-stat">
                        <label>ไขมัน</label>
                        <span>${menu.fat}g</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ฟังก์ชันแสดงแผนรายสัปดาห์
function displayWeeklyPlan() {
    const weeklyPlan = document.getElementById('weeklyPlan');
    
    weeklyPlan.innerHTML = weeklyPlans.map(day => `
        <div class="day-plan">
            <h3>${day.day}</h3>
            <div class="day-meals">
                ${day.meals.map(meal => `
                    <div class="meal-item">
                        <div class="meal-time">${meal.time}</div>
                        <div class="meal-name">${meal.name}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// ฟังก์ชันแปลงชื่อเป้าหมาย
function getGoalName(goal) {
    const goals = {
        lose: 'ลดน้ำหนัก',
        maintain: 'รักษาน้ำหนัก',
        gain: 'เพิ่มน้ำหนัก'
    };
    return goals[goal] || goal;
}

// ฟังก์ชันกรองเมนู
function filterMenus() {
    displayMenus();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    
    displayWeeklyPlan();
});

function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    const btn = document.getElementById("menuBtn");

    menu.classList.toggle("active");
    btn.classList.toggle("active");

    btn.innerHTML = menu.classList.contains("active") ? "✖" : "☰";
}