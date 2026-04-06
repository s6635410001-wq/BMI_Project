// ฐานข้อมูลเมนูอาหาร
const foodDatabase = {
    breakfast: [
        { name: 'ไข่ขาวต้ม 2 ฟอง + ขนมปังโปรตีน', calories: 200, protein: 15, carbs: 20, fat: 5 },
        { name: 'โยเกิร์ตกรีก + ผลไม้ + ธัญพืช', calories: 250, protein: 20, carbs: 30, fat: 5 },
        { name: 'ข้าวโพดคั่ว + นม 1 แก้ว', calories: 200, protein: 8, carbs: 35, fat: 5 },
        { name: 'ข้าวต้มกุ้ง + ผักสด', calories: 280, protein: 18, carbs: 35, fat: 6 },
        { name: 'ชาเขียว + ขนมปังไส้ไก่', calories: 220, protein: 12, carbs: 28, fat: 6 }
    ],
    lunch: [
        { name: 'ปลาแซลมอนย่าง + ข้าว + ผักต้ม', calories: 450, protein: 35, carbs: 45, fat: 12 },
        { name: 'ไก่ต้มสมุนไพร + ข้าว + สลัด', calories: 420, protein: 40, carbs: 40, fat: 10 },
        { name: 'เนื้อวัวลวก + ข้าว + ผักลวก', calories: 480, protein: 38, carbs: 48, fat: 14 },
        { name: 'ปลาหมึกย่าง + ข้าว + ผักผัด', calories: 400, protein: 32, carbs: 42, fat: 10 },
        { name: 'ไก่ผัดขิง + ข้าว + ซุปผัก', calories: 430, protein: 36, carbs: 44, fat: 11 }
    ],
    dinner: [
        { name: 'ไก่ย่าง + ข้าว + ผักต้ม', calories: 380, protein: 32, carbs: 38, fat: 10 },
        { name: 'ปลาเบลย่าง + ข้าว + สลัด', calories: 360, protein: 30, carbs: 36, fat: 9 },
        { name: 'เนื้อวัวสเต็ก + ข้าว + ผักสด', calories: 420, protein: 35, carbs: 40, fat: 12 },
        { name: 'ปลาแซลมอน + ข้าวกล้อง + ผัก', calories: 400, protein: 33, carbs: 38, fat: 11 },
        { name: 'ไก่ต้มมะนาว + ข้าว + ผักลวก', calories: 350, protein: 30, carbs: 35, fat: 8 }
    ],
    snack: [
        { name: 'กล้วย 1 ลูก + นมถั่วเหลือง', calories: 150, protein: 8, carbs: 20, fat: 3 },
        { name: 'ถั่วอบ + น้ำเปล่า', calories: 120, protein: 6, carbs: 12, fat: 4 },
        { name: 'ไข่ต้ม 1 ฟอง + ผลไม้', calories: 130, protein: 7, carbs: 15, fat: 4 },
        { name: 'โยเกิร์ต + ธัญพืช', calories: 140, protein: 10, carbs: 16, fat: 3 },
        { name: 'ข้าวโพดคั่ว + น้ำเปล่า', calories: 100, protein: 3, carbs: 18, fat: 2 }
    ]
};

// ข้อมูลสารอาหารที่ขาด
const deficiencyData = {
    vitamins: {
        name: 'วิตามิน',
        sources: ['ผลไม้สด', 'ผักใบเขียว', 'ไข่', 'นม']
    },
    minerals: {
        name: 'แร่ธาตุ',
        sources: ['เนื้อแดง', 'ปลา', 'ถั่ว', 'ผักใบเขียว']
    },
    fiber: {
        name: 'ใยอาหาร',
        sources: ['ข้าวกล้อง', 'ผัก', 'ผลไม้', 'ถั่ว']
    },
    omega3: {
        name: 'โอเมก้า 3',
        sources: ['ปลาแซลมอน', 'ปลาทูน่า', 'เมล็ดแฟลกซ์', 'น้ำมันมะกอก']
    }
};

// ตัวแปรเก็บกราฟ
let overallChart = null;

// ฟังก์ชันคำนวณอายุจากปี เดือน วัน
function calculateAgeFromBirthDate(year, month, day) {
    const today = new Date();
    const birthDate = new Date(year, month - 1, day);
    
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    return age;
}

// ฟังก์ชันคำนวณ BMI
function calculateBMI(height, weight) {
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    return bmi.toFixed(1);
}

// ฟังก์ชันหาสถานะ BMI
function getBMIStatus(bmi) {
    bmi = parseFloat(bmi);
    if (bmi < 18.5) return { status: 'น้ำหนักน้อย', color: '#3498db' };
    if (bmi < 25) return { status: 'น้ำหนักปกติ', color: '#2ecc71' };
    if (bmi < 30) return { status: 'น้ำหนักเกิน', color: '#f39c12' };
    return { status: 'อ้วน', color: '#e74c3c' };
}

// ฟังก์ชันคำนวณ BMR (Mifflin-St Jeor Equation)
function calculateBMR(age, gender, height, weight) {
    let bmr;
    if (gender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
    return Math.round(bmr);
}

// ฟังก์ชันคำนวณ TDEE
function calculateTDEE(bmr, activityLevel) {
    const activityFactors = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        veryactive: 1.9
    };
    return Math.round(bmr * activityFactors[activityLevel]);
}

// ฟังก์ชันคำนวณเป้าหมายแคลอรี่
function calculateDailyGoal(tdee, goal) {
    switch(goal) {
        case 'lose':
            return Math.round(tdee * 0.85);
        case 'maintain':
            return tdee;
        case 'gain':
            return Math.round(tdee * 1.1);
        default:
            return tdee;
    }
}

// ฟังก์ชันคำนวณสารอาหาร
function calculateNutrients(dailyGoal) {
    return {
        protein: Math.round(dailyGoal * 0.3 / 4),
        carbs: Math.round(dailyGoal * 0.5 / 4),
        fat: Math.round(dailyGoal * 0.2 / 9)
    };
}

// ฟังก์ชันเลือกเมนูอาหาร
function selectMenuItems(mealType, calorieTarget) {
    const meals = foodDatabase[mealType];
    const selected = [];
    let totalCalories = 0;
    
    for (let meal of meals) {
        if (totalCalories + meal.calories <= calorieTarget * 1.1) {
            selected.push(meal);
            totalCalories += meal.calories;
            if (selected.length >= 3) break;
        }
    }
    
    return selected.length > 0 ? selected : [meals[0]];
}

// ฟังก์ชันบันทึกประวัติ
function saveToHistory(data) {
    fetch('save_history.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: 'weight=${data.weight}&bmi=${data.bmi}&bmr=${data.bmr}&tdee=${data.tdee}&goal=${data.goal}'
    })
    .then(res => res.text())
    .then(result => {
        console.log(result);
        displayHistoryTable();
        updateOverallChart();
        displayHealthSummary();
    });
}

// ฟังก์ชันโหลดประวัติ
function loadHistory() {
    return fetch('get_history.php').then(res => res.json());
}

// ฟังก์ชันแสดงตารางประวัติ
function displayHistoryTable() {
    loadHistory().then(history => {
    const tableBody = document.getElementById('historyTableBody');
    
    if (history.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="no-data">ยังไม่มีประวัติการคำนวณ</td></tr>';
        return;
    }
    
    tableBody.innerHTML = history.map((record, index) => `
        <tr>
            <td>${record.date}</td>
            <td>${record.weight} กก.</td>
            <td>${record.bmi}</td>
            <td>${record.bmr}</td>
            <td>${record.tdee}</td>
            <td>${getGoalText(record.goal)}</td>
        </tr>
    `).join('');
    });
}

// ฟังก์ชันแปลงเป้าหมายเป็นข้อความ
function getGoalText(goal) {
    const goals = {
        'lose': 'ลดน้ำหนัก',
        'maintain': 'รักษาน้ำหนัก',
        'gain': 'เพิ่มน้ำหนัก'
    };
    return goals[goal] || goal;
}

// ฟังก์ชันคำนวณสถานะร่างกายโดยรวม (0-100)
function calculateOverallHealth(bmi, bmr, tdee) {
    let score = 50; // เริ่มต้นที่ 50
    
    // ปรับตามสถานะ BMI
    const bmiValue = parseFloat(bmi);
    if (bmiValue >= 18.5 && bmiValue < 25) {
        score += 20; // ปกติ = ดีที่สุด
    } else if (bmiValue >= 25 && bmiValue < 30) {
        score += 10; // เกิน
    } else if (bmiValue >= 30) {
        score += 0; // อ้วน
    } else if (bmiValue < 18.5) {
        score += 5; // น้ำหนักน้อย
    }
    
    // ปรับตามแนวโน้ม BMR
    if (bmr > 1500) {
        score += 15;
    } else if (bmr > 1200) {
        score += 10;
    }
    
    return Math.min(100, Math.max(0, score));
}

// ฟังก์ชันอัปเดตกราฟรวม
function updateOverallChart() {
    loadHistory().then(history => {
    
    if (history.length === 0) {
        return;
    }
    
    const dates = history.map(record => record.date.split(' ')[0]);
    const healthScores = history.map(record => {
        return calculateOverallHealth(record.bmi, record.bmr, record.tdee);
    });
    
    const ctx = document.getElementById('overallChart').getContext('2d');
    
    if (overallChart) {
        overallChart.destroy();
    }
    
    overallChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [{
                label: 'สถานะร่างกายโดยรวม',
                data: healthScores,
                borderColor: '#4a90e2',
                backgroundColor: 'rgba(74, 144, 226, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointBackgroundColor: '#4a90e2',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        font: { size: 14, weight: 'bold' }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        font: { size: 12 },
                        callback: function(value) {
                            return value;
                        }
                    },
                    title: {
                        display: true,
                        text: 'คะแนนสุขภาพ'
                    }
                },
                x: {
                    ticks: {
                        font: { size: 12 }
                    }
                }
            }
        }
    });
    });
}

// ฟังก์ชันแสดงสรุปสถานะร่างกาย
function displayHealthSummary() {
    loadHistory().then(history => {
    const summaryDiv = document.getElementById('healthSummary');
    
    if (history.length === 0) {
        summaryDiv.innerHTML = '<p style="text-align: center; color: #999;">ยังไม่มีข้อมูลสรุป</p>';
        return;
    }
    
    const firstRecord = history[0];
    const lastRecord = history[history.length - 1];
    
    const firstBMI = parseFloat(firstRecord.bmi);
    const lastBMI = parseFloat(lastRecord.bmi);
    const bmiChange = (lastBMI - firstBMI).toFixed(1);
    const bmiStatus = bmiChange > 0 ? 'status-declining' : bmiChange < 0 ? 'status-improving' : 'status-stable';
    const bmiText = bmiChange > 0 ? 'เพิ่มขึ้น' : bmiChange < 0 ? 'ลดลง' : 'คงที่';
    
    const firstWeight = parseFloat(firstRecord.weight);
    const lastWeight = parseFloat(lastRecord.weight);
    const weightChange = (lastWeight - firstWeight).toFixed(1);
    const weightStatus = weightChange > 0 ? 'status-declining' : weightChange < 0 ? 'status-improving' : 'status-stable';
    const weightText = weightChange > 0 ? 'เพิ่มขึ้น' : weightChange < 0 ? 'ลดลง' : 'คงที่';
    
    const firstScore = calculateOverallHealth(firstRecord.bmi, firstRecord.bmr, firstRecord.tdee);
    const lastScore = calculateOverallHealth(lastRecord.bmi, lastRecord.bmr, lastRecord.tdee);
    const scoreChange = (lastScore - firstScore).toFixed(0);
    const scoreStatus = scoreChange > 0 ? 'status-improving' : scoreChange < 0 ? 'status-declining' : 'status-stable';
    const scoreText = scoreChange > 0 ? 'ดีขึ้น' : scoreChange < 0 ? 'แย่ลง' : 'คงที่';
    
    summaryDiv.innerHTML = `
        <h4>📊 สรุปสถานะร่างกาย</h4>
        <div class="summary-item">
            <span class="summary-label">น้ำหนัก:</span>
            <span>
                <span class="summary-value">${firstWeight} → ${lastWeight} กก.</span>
                <span class="summary-status ${weightStatus}">${weightText} ${Math.abs(weightChange)} กก.</span>
            </span>
        </div>
        <div class="summary-item">
            <span class="summary-label">BMI:</span>
            <span>
                <span class="summary-value">${firstBMI} → ${lastBMI}</span>
                <span class="summary-status ${bmiStatus}">${bmiText} ${Math.abs(bmiChange)}</span>
            </span>
        </div>
        <div class="summary-item">
            <span class="summary-label">สถานะร่างกายโดยรวม:</span>
            <span>
                <span class="summary-value">${firstScore} → ${lastScore}</span>
                <span class="summary-status ${scoreStatus}">${scoreText} ${Math.abs(scoreChange)} คะแนน</span>
            </span>
        </div>
        <div class="summary-item">
            <span class="summary-label">จำนวนครั้งที่คำนวณ:</span>
            <span class="summary-value">${history.length} ครั้ง</span>
        </div>
    `;
    });
}

// ฟังก์ชันหลักสำหรับคำนวณ
function calculateHealth() {
    const birthYear = parseInt(document.getElementById('birthYear').value);
    const birthMonth = parseInt(document.getElementById('birthMonth').value);
    const birthDay = parseInt(document.getElementById('birthDay').value);
    const gender = document.getElementById('gender').value;
    const height = parseInt(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const activity = document.getElementById('activity').value;
    const goal = document.getElementById('goal').value;

    if (!birthYear || !birthMonth || !birthDay || !gender || !height || !weight || !activity || !goal) {
        alert('กรุณากรอกข้อมูลให้ครบถ้วน');
        return;
    }

    const age = calculateAgeFromBirthDate(birthYear, birthMonth, birthDay);
    
    if (age < 1 || age > 150) {
        alert('กรุณาเลือกวันเดือนปีเกิดที่ถูกต้อง');
        return;
    }

    const bmi = calculateBMI(height, weight);
    const bmiStatus = getBMIStatus(bmi);
    const bmr = calculateBMR(age, gender, height, weight);
    const tdee = calculateTDEE(bmr, activity);
    const dailyGoal = calculateDailyGoal(tdee, goal);
    const nutrients = calculateNutrients(dailyGoal);
    
    document.getElementById('age').value = age;

    // แสดงผลลัพธ์ BMI
    document.getElementById('bmiValue').textContent = bmi;
    document.getElementById('bmiStatus').textContent = bmiStatus.status;
    document.getElementById('bmiStatus').style.color = bmiStatus.color;

    // แสดงผลลัพธ์ BMR
    document.getElementById('bmrValue').textContent = bmr;

    // แสดงผลลัพธ์ TDEE
    document.getElementById('tdeeValue').textContent = tdee;

    // แสดงเป้าหมายแคลอรี่
    document.getElementById('dailyGoalValue').textContent = dailyGoal;
    const goalInfo = document.getElementById('goalInfo');
    let goalText = '';
    if (goal === 'lose') {
        goalText = `ลดน้ำหนัก: ลดลง ${Math.round((tdee - dailyGoal) / 7 * 0.5)} กก./สัปดาห์`;
    } else if (goal === 'gain') {
        goalText = `เพิ่มน้ำหนัก: เพิ่มขึ้น ${Math.round((dailyGoal - tdee) / 7 * 0.5)} กก./สัปดาห์`;
    } else {
        goalText = 'รักษาน้ำหนัก: คงน้ำหนักปัจจุบัน';
    }
    goalInfo.innerHTML = `<p>${goalText}</p>`;

    // แสดงสารอาหาร
    document.getElementById('proteinValue').textContent = nutrients.protein;
    document.getElementById('carbsValue').textContent = nutrients.carbs;
    document.getElementById('fatValue').textContent = nutrients.fat;

    // แสดงสารอาหารที่ขาด
    displayDeficiencies();

    // แสดงเมนูอาหาร
    displayMenuRecommendations(dailyGoal);

    // บันทึกประวัติ
    saveToHistory({
        weight: weight,
        bmi: bmi,
        bmr: bmr,
        tdee: tdee,
        goal: goal
    });

    // อัปเดตประวัติ กราฟ และสรุป
    displayHistoryTable();
    updateOverallChart();
    displayHealthSummary();

    // แสดงส่วนผลลัพธ์
    document.getElementById('resultsSection').style.display = 'block';
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
}

// ฟังก์ชันแสดงสารอาหารที่ขาด
function displayDeficiencies() {
    const deficiencyList = document.getElementById('deficiencyList');
    deficiencyList.innerHTML = '';

    for (let key in deficiencyData) {
        const item = deficiencyData[key];
        const html = `
            <div class="deficiency-item">
                <h4>${item.name}</h4>
                <p>แหล่งอาหารที่ดี:</p>
                <ul>
                    ${item.sources.map(source => `<li>${source}</li>`).join('')}
                </ul>
            </div>
        `;
        deficiencyList.innerHTML += html;
    }
}

// ฟังก์ชันแสดงเมนูอาหาร
function displayMenuRecommendations(dailyGoal) {
    const breakfastCalories = Math.round(dailyGoal * 0.25);
    const lunchCalories = Math.round(dailyGoal * 0.35);
    const dinnerCalories = Math.round(dailyGoal * 0.30);
    const snackCalories = Math.round(dailyGoal * 0.10);

    const breakfastItems = selectMenuItems('breakfast', breakfastCalories);
    displayMealItems('breakfastMenu', breakfastItems, breakfastCalories);

    const lunchItems = selectMenuItems('lunch', lunchCalories);
    displayMealItems('lunchMenu', lunchItems, lunchCalories);

    const dinnerItems = selectMenuItems('dinner', dinnerCalories);
    displayMealItems('dinnerMenu', dinnerItems, dinnerCalories);

    const snackItems = selectMenuItems('snack', snackCalories);
    displayMealItems('snackMenu', snackItems, snackCalories);
}

// ฟังก์ชันแสดงรายการอาหารในแต่ละมื้อ
function displayMealItems(elementId, items, calorieTarget) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';

    let totalCalories = 0;
    items.forEach(item => {
        totalCalories += item.calories;
        const html = `
            <div class="menu-item">
                <div class="menu-item-name">${item.name}</div>
                <div class="menu-item-calories">${item.calories} แคลอรี่</div>
                <div class="menu-item-nutrition">
                    โปรตีน: ${item.protein}g | คาร์บ: ${item.carbs}g | ไขมัน: ${item.fat}g
                </div>
            </div>
        `;
        container.innerHTML += html;
    });

    const summaryHtml = `
        <div style="margin-top: 1rem; padding: 1rem; background-color: #ecf0f1; border-radius: 8px; text-align: center;">
            <strong>รวมแคลอรี่: ${totalCalories} / ${calorieTarget} แคลอรี่</strong>
        </div>
    `;
    container.innerHTML += summaryHtml;
}

// ฟังก์ชันสร้างรายการปี
function populateYears() {
    const yearSelect = document.getElementById('birthYear');
    if (!yearSelect) {
        console.error('birthYear element not found');
        return;
    }
    
    const currentYear = new Date().getFullYear();
    
    for (let year = currentYear; year >= 1950; year--) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year + 543;
        yearSelect.appendChild(option);
    }
}

// ฟังก์ชันสร้างรายการวัน
function populateDays() {
    const daySelect = document.getElementById('birthDay');
    daySelect.innerHTML = '<option value="">-- เลือกวัน --</option>';
    
    const year = parseInt(document.getElementById('birthYear').value);
    const month = parseInt(document.getElementById('birthMonth').value);
    
    if (!year || !month) return;
    
    const daysInMonth = new Date(year, month, 0).getDate();
    
    for (let day = 1; day <= daysInMonth; day++) {
        const option = document.createElement('option');
        option.value = day;
        option.textContent = day;
        daySelect.appendChild(option);
    }
}

// ฟังก์ชันล้างประวัติ
function clearHistory() {
    if (confirm('คุณแน่ใจหรือว่าต้องการลบประวัติทั้งหมด?')) {
        localStorage.removeItem('calculatorHistory');
        displayHistoryTable();
        
        if (overallChart) {
            overallChart.destroy();
            overallChart = null;
        }
        
        displayHealthSummary();
        alert('ลบประวัติเสร็จแล้ว');
    }
}

// ฟังก์ชันดาวน์โหลดข้อมูล
function exportHistory() {
    const history = loadHistory();
    
    if (history.length === 0) {
        alert('ไม่มีข้อมูลให้ดาวน์โหลด');
        return;
    }
    
    let csv = 'วันที่,น้ำหนัก (กก.),BMI,BMR,TDEE,เป้าหมาย\n';
    history.forEach(record => {
        csv += `${record.date},${record.weight},${record.bmi},${record.bmr},${record.tdee},${getGoalText(record.goal)}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', 'calculator_history.csv');
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// เริ่มต้นเมื่อหน้าโหลด
document.addEventListener('DOMContentLoaded', () => {
    console.log('Calculator page loaded');
    
    populateYears();
    
    const yearSelect = document.getElementById('birthYear');
    const monthSelect = document.getElementById('birthMonth');
    
    if (yearSelect) {
        yearSelect.addEventListener('change', populateDays);
    }
    
    if (monthSelect) {
        monthSelect.addEventListener('change', populateDays);
    }
    
    // เพิ่ม event listener สำหรับปุ่มควบคุมประวัติ
    const clearBtn = document.getElementById('clearHistoryBtn');
    const exportBtn = document.getElementById('exportHistoryBtn');
    
    if (clearBtn) {
        clearBtn.addEventListener('click', clearHistory);
    }
    
    if (exportBtn) {
        exportBtn.addEventListener('click', exportHistory);
    }
    
    // โหลดประวัติ กราฟ และสรุปเมื่อหน้าเปิด
    displayHistoryTable();
    updateOverallChart();
    displayHealthSummary();
});