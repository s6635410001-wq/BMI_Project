// ฐานข้อมูลบทความ
const blogPosts = [
    {
        id: 1,
        title: 'เคล็ดลับห่นสวย 2:1:1',
        excerpt: 'อาหารลดน้ำหนักมีหลายรูปแบบ ไม่ว่าจะเป็นการกินแบบ IF หรือการกินแบบ 2 : 1 : 1 แต่ละคนก็จะมีวิธีการควบคุมน้ำหนักที่แตกต่างกัน...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'diet',
        date: '2024-02-19',
        author: 'CalDee Team',
        image: 'https://via.placeholder.com/300x200'
    },
    {
        id: 2,
        title: 'โยเกิร์ตแต่ละแบบ ต่างกันยังไง?',
        excerpt: 'ต่างทั้งเนื้อ รสชาติ และ… แคลอรี่! มาเรียนรู้ความแตกต่างของโยเกิร์ตแต่ละประเภท...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'nutrition',
        date: '2024-02-18',
        author: 'CalDee Team',
        image: 'https://via.placeholder.com/300x200'
    },
    {
        id: 3,
        title: 'วิธีเลิกกินหวาน ทำง่ายๆ ไม่ฝืนตัวเอง',
        excerpt: 'สำหรับใครที่ติดกินหวานจนเป็นนิสัยก็อย่ากังวลไป วันนี้ calforlife มี 8 วิธีเลิกกินหวานง่าย ๆ...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'health',
        date: '2024-02-17',
        author: 'CalDee Team',
        image: 'https://via.placeholder.com/300x200'
    },
    {
        id: 4,
        title: 'ปลาแซลมอน - อาหารสุดยอดสำหรับสุขภาพ',
        excerpt: 'ปลาแซลมอนเต็มไปด้วยโอเมก้า 3 และโปรตีนคุณภาพสูง เหมาะสำหรับการลดน้ำหนักและสุขภาพ...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'nutrition',
        date: '2024-02-16',
        author: 'CalDee Team',
        image: 'https://via.placeholder.com/300x200'
    },
    {
        id: 5,
        title: 'สูตรอาหาร: ไก่ต้มสมุนไพร',
        excerpt: 'เรียนรู้วิธีทำไก่ต้มสมุนไพรที่อร่อยและมีประโยชน์ต่อสุขภาพ พร้อมข้อมูลโภชนาการ...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'recipe',
        date: '2024-02-15',
        author: 'CalDee Team',
        image: 'https://via.placeholder.com/300x200'
    },
    {
        id: 6,
        title: 'ผักใบเขียว - ราชินีแห่งสุขภาพ',
        excerpt: 'ผักใบเขียวเต็มไปด้วยวิตามิน แร่ธาตุ และใยอาหาร ช่วยให้ร่างกายแข็งแรง...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'health',
        date: '2024-02-14',
        author: 'CalDee Team',
        image: 'https://via.placeholder.com/300x200'
    },
    {
        id: 7,
        title: 'ไข่ - อาหารโปรตีนที่ราคาถูก',
        excerpt: 'ไข่มีโปรตีนสูงและราคาถูก เหมาะสำหรับการลดน้ำหนักและสร้างกล้ามเนื้อ...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'nutrition',
        date: '2024-02-13',
        author: 'CalDee Team',
        image: 'https://via.placeholder.com/300x200'
    },
    {
        id: 8,
        title: 'วิธีคำนวณแคลอรี่ที่ถูกต้อง',
        excerpt: 'เรียนรู้วิธีคำนวณแคลอรี่ที่ถูกต้องเพื่อให้บรรลุเป้าหมายด้านสุขภาพ...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'diet',
        date: '2024-02-12',
        author: 'CalDee Team',
        image: 'https://via.placeholder.com/300x200'
    }
];

// ตัวแปรสำหรับ pagination
let currentPage = 1;
const postsPerPage = 6;
let filteredPosts = [...blogPosts];

// ฟังก์ชันแสดงบทความ
function displayBlogPosts() {
    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const postsToDisplay = filteredPosts.slice(startIndex, endIndex);

    const blogGrid = document.getElementById('blogGrid');
    blogGrid.innerHTML = '';

    if (postsToDisplay.length === 0) {
        blogGrid.innerHTML = `
            <div class="empty-state">
                <h3>ไม่พบบทความที่ตรงกัน</h3>
                <p>ลองค้นหาหรือเปลี่ยนตัวกรองใหม่</p>
            </div>
        `;
        return;
    }

    postsToDisplay.forEach(post => {
        const html = `
            <div class="blog-card">
                <img src="${post.image}" alt="${post.title}" class="blog-image">
                <div class="blog-content">
                    <span class="blog-category">${getCategoryName(post.category)}</span>
                    <div class="blog-date">${formatDate(post.date)}</div>
                    <h3>${post.title}</h3>
                    <p class="blog-excerpt">${post.excerpt}</p>
                    <div class="blog-footer">
                        <span class="blog-author">โดย ${post.author}</span>
                        <a href="#" class="read-more-btn">อ่านเพิ่มเติม →</a>
                    </div>
                </div>
            </div>
        `;
        blogGrid.innerHTML += html;
    });

    updatePagination();
}

// ฟังก์ชันแปลงชื่อหมวดหมู่
function getCategoryName(category) {
    const categories = {
        health: 'สุขภาพ',
        diet: 'การลดน้ำหนัก',
        nutrition: 'โภชนาการ',
        recipe: 'สูตรอาหาร'
    };
    return categories[category] || category;
}

// ฟังก์ชันจัดรูปแบบวันที่
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('th-TH', options);
}

// ฟังก์ชันอัปเดต pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
    const pageNumbers = document.getElementById('pageNumbers');
    pageNumbers.innerHTML = '';

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        btn.textContent = i;
        btn.addEventListener('click', () => {
            currentPage = i;
            displayBlogPosts();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        pageNumbers.appendChild(btn);
    }

    // อัปเดตปุ่มก่อนหน้า/ถัดไป
    document.querySelector('.prev-page').disabled = currentPage === 1;
    document.querySelector('.next-page').disabled = currentPage === totalPages;
}

// ฟังก์ชันค้นหา
function filterBySearch(query) {
    const searchTerm = query.toLowerCase();
    filteredPosts = blogPosts.filter(post =>
        post.title.toLowerCase().includes(searchTerm) ||
        post.excerpt.toLowerCase().includes(searchTerm)
    );
    currentPage = 1;
    displayBlogPosts();
}

// ฟังก์ชันกรองตามหมวดหมู่
function filterByCategory(category) {
    if (category === '') {
        filteredPosts = [...blogPosts];
    } else {
        filteredPosts = blogPosts.filter(post => post.category === category);
    }
    currentPage = 1;
    displayBlogPosts();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // ค้นหา
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filterBySearch(e.target.value);
        });
    }

    // กรองตามหมวดหมู่
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => {
            filterByCategory(e.target.value);
        });
    }

    // ปุ่มก่อนหน้า/ถัดไป
    const prevBtn = document.querySelector('.prev-page');
    const nextBtn = document.querySelector('.next-page');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                displayBlogPosts();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                displayBlogPosts();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // แสดงบทความเริ่มต้น
    displayBlogPosts();
});
