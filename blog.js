// ฐานข้อมูลบทความ
const blogPosts = [
    {
        id: 1,
        title: 'เคล็ดลับหุ่นสวย 2:1:1',
        excerpt: 'สสส.ชวนกินอาหารสูตร 2:1:1: ช่วยลดพุงลดเสี่ยงโรค NCDs...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'diet',
        date: '2024-02-19',
        author: 'CalDee Team',
        image: 'https://www.thinsiam.com/wp-content/uploads/2024/05/1716390914090-768x543.jpg',
        link: 'https://www.thinsiam.com/archives/198917#:~:text=%E0%B8%81%E0%B8%A5%E0%B9%88%E0%B8%B2%E0%B8%A7%E0%B8%96%E0%B8%B6%E0%B8%87%E0%B8%A3%E0%B8%AB%E0%B8%B1%E0%B8%AA%E0%B8%A5%E0%B8%B1%E0%B8%9A%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%81%E0%B8%B4%E0%B8%99%E0%B8%AD%E0%B8%B2%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B8%B2%E0%B8%A1%E0%B8%AA%E0%B8%B9%E0%B8%95%E0%B8%A3%202%3A1%3A1%20%E0%B8%82%E0%B8%AD%E0%B8%87%20%E0%B8%AA%E0%B8%AA%E0%B8%AA.%E0%B9%80%E0%B8%9E%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%A5%E0%B8%94%E0%B8%9E%E0%B8%B8%E0%B8%87%E0%B8%A5%E0%B8%94%E0%B9%80%E0%B8%AA%E0%B8%B5%E0%B9%88%E0%B8%A2%E0%B8%87%E0%B9%82%E0%B8%A3%E0%B8%84%20NCDs%20%E0%B8%A7%E0%B9%88%E0%B8%B2%20%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%A3%E0%B8%B1%E0%B8%9A%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%B2%E0%B8%99%E0%B8%AD%E0%B8%B2%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B8%B2%E0%B8%A1%E0%B8%AA%E0%B8%B9%E0%B8%95%E0%B8%A3%202%3A1%3A1,%E0%B8%8A%E0%B9%89%E0%B8%AD%E0%B8%99%E0%B8%8A%E0%B8%B2%20%E0%B8%8B%E0%B8%B6%E0%B9%88%E0%B8%87%E0%B8%8A%E0%B9%88%E0%B8%A7%E0%B8%A2%E0%B8%A5%E0%B8%94%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B9%80%E0%B8%AA%E0%B8%B5%E0%B9%88%E0%B8%A2%E0%B8%87%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%81%E0%B8%B4%E0%B8%94%E0%B9%82%E0%B8%A3%E0%B8%84%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B8%95%E0%B8%B4%E0%B8%94%E0%B8%95%E0%B9%88%E0%B8%AD%E0%B9%80%E0%B8%A3%E0%B8%B7%E0%B9%89%E0%B8%AD%E0%B8%A3%E0%B8%B1%E0%B8%87%20%E0%B9%80%E0%B8%8A%E0%B9%88%E0%B8%99%20%E0%B9%82%E0%B8%A3%E0%B8%84%E0%B9%80%E0%B8%9A%E0%B8%B2%E0%B8%AB%E0%B8%A7%E0%B8%B2%E0%B8%99%20%E0%B9%82%E0%B8%A3%E0%B8%84%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%94%E0%B8%B1%E0%B8%99%E0%B9%82%E0%B8%A5%E0%B8%AB%E0%B8%B4%E0%B8%95%E0%B8%AA%E0%B8%B9%E0%B8%87%20%E0%B8%8B%E0%B8%B6%E0%B9%88%E0%B8%87%E0%B8%97%E0%B8%B1%E0%B9%89%E0%B8%87%202%20%E0%B8%AA%E0%B8%B9%E0%B8%95%E0%B8%A3%E0%B8%99%E0%B8%B5%E0%B9%89%E0%B8%88%E0%B8%B0%E0%B8%8A%E0%B9%88%E0%B8%A7%E0%B8%A2%E0%B8%9B%E0%B9%89%E0%B8%AD%E0%B8%87%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B9%82%E0%B8%A3%E0%B8%84%E0%B9%80%E0%B8%AA%E0%B8%B5%E0%B9%88%E0%B8%A2%E0%B8%87%E0%B8%95%E0%B9%88%E0%B8%B2%E0%B8%87%E0%B9%86'
    },
    {
        id: 2,
        title: 'ว่าด้วยเรื่องโยเกิร์ต',
        excerpt: 'โยเกิร์ตมากมายที่วางขาย มีรสชาติ กลิ่น และเนื้อสัมผัสที่แตกต่างกันได้จากส่วนผสมที่แตกต่าง ...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'nutrition',
        date: '2024-02-18',
        author: 'CalDee Team',
        image: 'https://sapienshealth.com/wp-content/uploads/2023/10/%E0%B9%82%E0%B8%A2%E0%B9%80%E0%B8%81%E0%B8%B4%E0%B8%A3%E0%B9%8C%E0%B8%95-%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%82%E0%B8%A2%E0%B8%8A%E0%B8%99%E0%B9%8C.jpg',
        link: 'https://www.thaihealth.or.th/%e0%b8%a7%e0%b9%88%e0%b8%b2%e0%b8%94%e0%b9%89%e0%b8%a7%e0%b8%a2%e0%b9%80%e0%b8%a3%e0%b8%b7%e0%b9%88%e0%b8%ad%e0%b8%87%e0%b9%82%e0%b8%a2%e0%b9%80%e0%b8%81%e0%b8%b4%e0%b8%a3%e0%b9%8c%e0%b8%95-2/#:~:text=%E0%B9%82%E0%B8%A2%E0%B9%80%E0%B8%81%E0%B8%B4%E0%B8%A3%E0%B9%8C%E0%B8%95%E0%B8%A1%E0%B8%B2%E0%B8%81%E0%B8%A1%E0%B8%B2%E0%B8%A2%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%A7%E0%B8%B2%E0%B8%87%E0%B8%82%E0%B8%B2%E0%B8%A2%20%E0%B8%A1%E0%B8%B5%E0%B8%A3%E0%B8%AA%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%B4%20%E0%B8%81%E0%B8%A5%E0%B8%B4%E0%B9%88%E0%B8%99%20%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B9%80%E0%B8%99%E0%B8%B7%E0%B9%89%E0%B8%AD%E0%B8%AA%E0%B8%B1%E0%B8%A1%E0%B8%9C%E0%B8%B1%E0%B8%AA%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%81%E0%B8%95%E0%B8%81%E0%B8%95%E0%B9%88%E0%B8%B2%E0%B8%87%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B9%84%E0%B8%94%E0%B9%89%E0%B8%88%E0%B8%B2%E0%B8%81%E0%B8%AA%E0%B9%88%E0%B8%A7%E0%B8%99%E0%B8%9C%E0%B8%AA%E0%B8%A1%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%81%E0%B8%95%E0%B8%81%E0%B8%95%E0%B9%88%E0%B8%B2%E0%B8%87%20%E0%B8%95%E0%B8%B1%E0%B9%89%E0%B8%87%E0%B9%81%E0%B8%95%E0%B9%88%20%E0%B8%8A%E0%B8%99%E0%B8%B4%E0%B8%94%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%99%E0%B9%89%E0%B8%B3%E0%B8%99%E0%B8%A1%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%83%E0%B8%8A%E0%B9%89%20%E0%B8%8B%E0%B8%B6%E0%B9%88%E0%B8%87%E0%B9%80%E0%B8%9B%E0%B9%87%E0%B8%99%E0%B9%84%E0%B8%94%E0%B9%89%E0%B8%97%E0%B8%B1%E0%B9%89%E0%B8%87%E0%B8%99%E0%B8%A1%E0%B8%88%E0%B8%B2%E0%B8%81%E0%B8%AA%E0%B8%B1%E0%B8%95%E0%B8%A7%E0%B9%8C%E0%B8%AB%E0%B8%A3%E0%B8%B7%E0%B8%AD%E0%B8%9E%E0%B8%B7%E0%B8%8A%20%E0%B8%AD%E0%B8%B1%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B8%AA%E0%B9%88%E0%B8%A7%E0%B8%99%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%8A%E0%B8%B7%E0%B9%89%E0%B8%AD%E0%B9%81%E0%B8%9A%E0%B8%84%E0%B8%97%E0%B8%B5%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2,%E0%B8%AB%E0%B8%A3%E0%B8%B7%E0%B8%AD%E0%B8%AD%E0%B8%B2%E0%B8%88%E0%B9%80%E0%B8%95%E0%B8%B4%E0%B8%A1%E0%B8%AA%E0%B9%88%E0%B8%A7%E0%B8%99%E0%B8%9C%E0%B8%AA%E0%B8%A1%E0%B8%AD%E0%B8%B7%E0%B9%88%E0%B8%99%E0%B8%A5%E0%B8%87%E0%B9%84%E0%B8%9B%20%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B8%A7%E0%B9%88%E0%B8%B2%E0%B8%88%E0%B8%B0%E0%B9%80%E0%B8%9B%E0%B9%87%E0%B8%99%E0%B8%9C%E0%B8%A5%E0%B9%84%E0%B8%A1%E0%B9%89%20%E0%B9%81%E0%B8%A2%E0%B8%A1%20%E0%B8%98%E0%B8%B1%E0%B8%8D%E0%B8%9E%E0%B8%B7%E0%B8%8A%20%E0%B8%A3%E0%B8%A7%E0%B8%A1%E0%B9%84%E0%B8%9B%E0%B8%96%E0%B8%B6%E0%B8%87%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%AD%E0%B8%B4%E0%B8%A1%E0%B8%B1%E0%B8%A5%E0%B8%8B%E0%B8%B4%E0%B9%84%E0%B8%9F%E0%B9%80%E0%B8%AD%E0%B8%AD%E0%B8%A3%E0%B9%8C%20%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%97%E0%B8%B3%E0%B9%83%E0%B8%AB%E0%B9%89%E0%B8%84%E0%B8%87%E0%B8%95%E0%B8%B1%E0%B8%A7%20%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%9B%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%81%E0%B8%95%E0%B9%88%E0%B8%87%E0%B8%81%E0%B8%A5%E0%B8%B4%E0%B9%88%E0%B8%99%E0%B8%A3%E0%B8%AA%20%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B8%AA%E0%B8%B5%E0%B8%AD%E0%B8%B5%E0%B8%81%E0%B8%94%E0%B9%89%E0%B8%A7%E0%B8%A2'
    },
    {
        id: 3,
        title: 'ทริคลดหวานไม่หักดิบ แชร์วิธีเลิกติดหวานยังไงให้ยั่งยืนแบบไม่ทรมาน',
        excerpt: 'ทริคลดหวานไม่หักดิบ แบบไม่ทรมาน เช่น ลดระดับความหวานลง แบ่งกินทีละน้อย ดื่มน้ำเปล่ามากขึ้น ฯลฯ เพื่องานผิวใสสุขภาพดี...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'health',
        date: '2024-02-17',
        author: 'CalDee Team',
        image: 'data:image/webp;base64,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',
        link: 'https://sistacafe.com/summaries/97038'
    },
    {
        id: 4,
        title: 'ปลาแซลมอน กับ 5 ประโยชน์ และอันตรายที่ควรรู้ก่อนกิน',
        excerpt: 'ปลาแซลมอน เป็นหนึ่งในอาหารที่ได้รับความนิยมอย่างมากในปัจจุบันและเป็นอาหารที่อุดมไปด้วยโปรตีน...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'nutrition',
        date: '2024-02-16',
        author: 'CalDee Team',
        image: 'https://cms.kapook.com/uploads/tag/15/ID_14827_574d36b84ed6f.jpg',
        link: 'https://www.sanook.com/health/31245/'
    },
    {
        id: 5,
        title: 'ทำไมถึงอ้วน ลดยังไงให้สำเร็จ',
        excerpt: 'ก่อนลดต้องรู้ ทำไมถึงอ้วน ความอ้วนของเรามาจากไหน? เมื่อเข้าใจก็จะทำให้สามารถวางแผนการลดความอ้วนได้อย่างถูกต้อง และมีส่วนทำให้ลดน้ำหนักได้สำเร็จ...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'recipe',
        date: '2024-02-15',
        author: 'CalDee Team',
        image: 'https://www.lovefitt.com/system/wp-content/uploads/2023/03/190909-124405_Lovefitt_WebBanner-600x312.jpg',
        link: 'https://www.lovefitt.com/tips-tricks/%e0%b8%97%e0%b8%b3%e0%b9%84%e0%b8%a1%e0%b8%96%e0%b8%b6%e0%b8%87%e0%b8%ad%e0%b9%89%e0%b8%a7%e0%b8%99-%e0%b8%a5%e0%b8%94%e0%b8%a2%e0%b8%b1%e0%b8%87%e0%b9%84%e0%b8%87%e0%b9%83%e0%b8%ab%e0%b9%89%e0%b8%aa%e0%b8%b3%e0%b9%80%e0%b8%a3%e0%b9%87%e0%b8%88/'
    },
    {
        id: 6,
        title: 'สร้างภูมิคุ้มกันดี ชีวิตก็แอคทีฟได้แบบไม่สะดุด',
        excerpt: 'การใช้ชีวิตที่เร่งรีบ วุ่นวาย ทำให้ละเลยเรื่องโภชนาการ การเสริมวิตามินแบบครบถ้วนหลากหลาย เป็นวิธีนึงที่จะช่วยเพิ่มแร่ธาตุที่จำเป็นเข้าสู่ร่างกาย ส่งเสริมเกราะป้องกัน และระบบภูมคุ้มกัน...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'health',
        date: '2024-02-14',
        author: 'CalDee Team',
        image: 'https://www.lovefitt.com/system/wp-content/uploads/2022/07/220117-134811_Lovefitt_Webbanner-600x312.jpg',
        link: 'https://www.lovefitt.com/tips-tricks/%E0%B8%AA%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%87%E0%B8%A0%E0%B8%B9%E0%B8%A1%E0%B8%B4%E0%B8%84%E0%B8%B8%E0%B9%89%E0%B8%A1%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%94%E0%B8%B5-%E0%B8%8A%E0%B8%B5%E0%B8%A7%E0%B8%B4%E0%B8%95%E0%B8%81%E0%B9%87%E0%B9%81%E0%B8%AD%E0%B8%84%E0%B8%97%E0%B8%B5%E0%B8%9F%E0%B9%84%E0%B8%94%E0%B9%89%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B8%AA%E0%B8%B0%E0%B8%94%E0%B8%B8%E0%B8%94/'
    },
    {
        id: 7,
        title: 'รวม เมนูอาหารโปรตีนสูงใน 7-11 ชี้เป้าแหล่งโปรตีนสูง เซเว่น ราคาประหยัด หาซื้อได้ง่ายๆ',
        excerpt: 'สายสุขภาพเข้าใจกันดีว่าการมีสุขภาพที่ดีเริ่มต้นที่อาหาร โดยเฉพาะอย่างยิ่งอาหารในกลุ่มโปรตีน (Protein) ที่เราร่ำเรียนกันมาแต่น้อยว่ามีบทบาทสำคัญต่อการเสริมสร้างกล้ามเนื้อ และซ่อมแซมส่วนที่สึกหรอภายในร่างกาย...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'nutrition',
        date: '2024-02-13',
        author: 'CalDee Team',
        image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0m854WIAxtbPTplVgvNChGphDmTCM0VMD2-aWJNc5pbzYmpc4bu6RDbFiTrFagwlkrj9S6oXck9Kb5hRcicR2W6wv-t20DHcxeyQkwelkuwzRtOH92c3WC2OPlRHjg7B1jRHoNlv5npIThrk1XxPQEYiG-0prkYnWm0xBMp-atlD1lmOpQE-up_QjKqk/w640-h378-rw/highproteinin7eleven(2).png',
        link: 'https://www.onetotea92.com/2024/06/high-protein-foods-in-7-eleven.html'
    },
    {
        id: 8,
        title: 'วิธีนับแคลลดน้ำหนัก สำหรับมือใหม่ หรือคนที่ลดน้ำหนักไม่ลงสักที',
        excerpt: 'เมื่อรู้กันไปแล้วว่าร่างกายต้องการแคลอรีประมาณเท่าไร รวมถึงสารอาหารเท่าไรจึงจะเพียงพอต่อวัน มาดูเคล็ดลับ วิธีนับแคลอรีที่แม่นยำ ทำง่ายๆ ...',
        content: 'เนื้อหาบทความเต็มรูปแบบ...',
        category: 'diet',
        date: '2024-02-12',
        author: 'CalDee Team',
        image: 'https://th-images.hellomagazine.com/wp-content/uploads/2023/09/05033148/image-1350x900.png',
        link: 'https://nutrilite.co.th/th/article/how-to-count-calories#:~:text=%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%A3%E0%B8%B9%E0%B9%89%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B9%84%E0%B8%9B%E0%B9%81%E0%B8%A5%E0%B9%89%E0%B8%A7%E0%B8%A7%E0%B9%88%E0%B8%B2%E0%B8%A3%E0%B9%88%E0%B8%B2%E0%B8%87%E0%B8%81%E0%B8%B2%E0%B8%A2%E0%B8%95%E0%B9%89%E0%B8%AD%E0%B8%87%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%81%E0%B8%84%E0%B8%A5%E0%B8%AD%E0%B8%A3%E0%B8%B5%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%A1%E0%B8%B2%E0%B8%93%E0%B9%80%E0%B8%97%E0%B9%88%E0%B8%B2%E0%B9%84%E0%B8%A3%20%E0%B8%A3%E0%B8%A7%E0%B8%A1%E0%B8%96%E0%B8%B6%E0%B8%87%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%AD%E0%B8%B2%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%97%E0%B9%88%E0%B8%B2%E0%B9%84%E0%B8%A3%E0%B8%88%E0%B8%B6%E0%B8%87%E0%B8%88%E0%B8%B0%E0%B9%80%E0%B8%9E%E0%B8%B5%E0%B8%A2%E0%B8%87%E0%B8%9E%E0%B8%AD%E0%B8%95%E0%B9%88%E0%B8%AD%E0%B8%A7%E0%B8%B1%E0%B8%99%20%E0%B8%A1%E0%B8%B2%E0%B8%94%E0%B8%B9%E0%B9%80%E0%B8%84%E0%B8%A5%E0%B9%87%E0%B8%94%E0%B8%A5%E0%B8%B1%E0%B8%9A%20%E0%B8%A7%E0%B8%B4%E0%B8%98%E0%B8%B5%E0%B8%99%E0%B8%B1%E0%B8%9A%E0%B9%81%E0%B8%84%E0%B8%A5%E0%B8%AD%E0%B8%A3%E0%B8%B5%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%81%E0%B8%A1%E0%B9%88%E0%B8%99%E0%B8%A2%E0%B8%B3%20%E0%B8%97%E0%B8%B3%E0%B8%87%E0%B9%88%E0%B8%B2%E0%B8%A2%E0%B9%86%20%E0%B8%94%E0%B9%89%E0%B8%A7%E0%B8%A2%E0%B8%81%E0%B8%B2%E0%B8%A3,%E0%B8%AA%E0%B8%B1%E0%B8%87%E0%B9%80%E0%B8%81%E0%B8%95%E0%B8%9B%E0%B8%A3%E0%B8%B4%E0%B8%A1%E0%B8%B2%E0%B8%93%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%AD%E0%B8%B2%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B9%88%E0%B8%B2%E0%B8%87%E0%B9%86%20%E0%B8%9A%E0%B8%99%E0%B8%89%E0%B8%A5%E0%B8%B2%E0%B8%81%E0%B8%AA%E0%B8%B4%E0%B8%99%E0%B8%84%E0%B9%89%E0%B8%B2%E0%B8%AD%E0%B8%B2%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B8%AB%E0%B8%A3%E0%B8%B7%E0%B8%AD%E0%B9%80%E0%B8%84%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%94%E0%B8%B7%E0%B9%88%E0%B8%A1%20%E0%B9%81%E0%B8%A5%E0%B9%89%E0%B8%A7%E0%B8%88%E0%B8%B6%E0%B8%87%E0%B8%99%E0%B8%B3%E0%B8%9B%E0%B8%A3%E0%B8%B4%E0%B8%A1%E0%B8%B2%E0%B8%93%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%AD%E0%B8%B2%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%84%E0%B8%94%E0%B9%89%E0%B8%A1%E0%B8%B2%E0%B8%84%E0%B8%B3%E0%B8%99%E0%B8%A7%E0%B8%93%20%E0%B8%94%E0%B8%B1%E0%B8%87%E0%B8%99%E0%B8%B5%E0%B9%89%20%E0%B8%9B%E0%B8%A3%E0%B8%B4%E0%B8%A1%E0%B8%B2%E0%B8%93%E0%B8%81%E0%B8%A3%E0%B8%B1%E0%B8%A1%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%AD%E0%B8%B2%E0%B8%AB%E0%B8%B2%E0%B8%A3%20x%20%E0%B8%88%E0%B8%B3%E0%B8%99%E0%B8%A7%E0%B8%99%E0%B9%81%E0%B8%84%E0%B8%A5%E0%B8%AD%E0%B8%A3%E0%B8%B5%E0%B9%83%E0%B8%99%E0%B8%AB%E0%B8%99%E0%B8%B6%E0%B9%88%E0%B8%87%E0%B8%81%E0%B8%A3%E0%B8%B1%E0%B8%A1'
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
            <a href="${post.link}" target="_blank" class="blog-card" 
               style="display:block; text-decoration:none; color:inherit;">
               
                <img src="${post.image}" alt="${post.title}" class="blog-image">

                <div class="blog-content">
                    <span class="blog-category">${getCategoryName(post.category)}</span>
                    <div class="blog-date">${formatDate(post.date)}</div>

                    <h3>${post.title}</h3>
                    <p class="blog-excerpt">${post.excerpt}</p>

                    <div class="blog-footer">
                        <span class="blog-author">โดย ${post.author}</span>
                        <span class="read-more-btn">อ่านเพิ่มเติม →</span>
                    </div>
                </div>

            </a>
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

function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    const btn = document.getElementById("menuBtn");

    menu.classList.toggle("active");
    btn.classList.toggle("active");

    btn.innerHTML = menu.classList.contains("active") ? "✖" : "☰";
}