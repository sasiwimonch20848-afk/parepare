const questions = [
    // 1. Thinking in steps (คิดเป็นขั้นตอน)
    {
        question: "1. Computational Thinking (การคิดเชิงคำนวณ) มีความสำคัญอย่างไร?",
        options: [
            "ช่วยให้เขียนโค้ดได้เร็วโดยไม่ต้องวางแผน",
            "ช่วยให้แก้ปัญหาที่ซับซ้อนได้อย่างเป็นระบบ",
            "ช่วยให้จดจำคำสั่งโปรแกรมได้แม่นยำ",
            "ช่วยลดการใช้หน่วยความจำของคอมพิวเตอร์"
        ],
        answer: 1
    },
    {
        question: "2. ขั้นตอนใด *ไม่ใช่* ส่วนประกอบของ Computational Thinking?",
        options: [
            "Decomposition (การแตกปัญหา)",
            "Pattern Recognition (การหารูปแบบ)",
            "Memorization (การท่องจำ)",
            "Algorithm Design (การออกแบบอัลกอริทึม)"
        ],
        answer: 2
    },
    {
        question: "3. หากต้องการต้มบะหมี่ให้สำเร็จ ลำดับขั้นตอนใดถูกต้องที่สุด?",
        options: [
            "ใส่เส้น > กิน > ต้มน้ำ > ใส่เครื่องปรุง",
            "ต้มน้ำ > ใส่เส้น > ใส่เครื่องปรุง > รอสุก",
            "ใส่เครื่องปรุง > กิน > ใส่เส้น > ต้มน้ำ",
            "ต้มน้ำ > กิน > ใส่เส้น > รอสุก"
        ],
        answer: 1
    },
    {
        question: "4. การ 'แต่งตัวไปโรงเรียน' เป็นตัวอย่างของข้อใด?",
        options: [
            "การทำซ้ำ (Loop)",
            "การตัดสินใจ (Decision)",
            "การแตกปัญหา (Decomposition)",
            "การคิดเป็นลำดับขั้นตอน (Sequencing)"
        ],
        answer: 3
    },

    // 2. What is Algorithm (อัลกอริทึมคืออะไร)
    {
        question: "5. ข้อใดคือความหมายที่ถูกต้องที่สุดของ 'อัลกอริทึม'?",
        options: [
            "ภาษาคอมพิวเตอร์ที่ยากแก่การเข้าใจ",
            "ขั้นตอนวิธีในการแก้ปัญหาที่มีลำดับชัดเจน",
            "อุปกรณ์ฮาร์ดแวร์สำหรับประมวลผล",
            "ผลลัพธ์ที่ได้จากการเขียนโปรแกรม"
        ],
        answer: 1
    },
    {
        question: "6. ทำไมคอมพิวเตอร์จึงต้องการอัลกอริทึม?",
        options: [
            "เพราะคอมพิวเตอร์คิดเองไม่ได้ ต้องทำตามคำสั่ง",
            "เพราะช่วยประหยัดไฟ",
            "เพราะคอมพิวเตอร์มีความรู้สึกนึกคิด",
            "เพราะอัลกอริทึมทำให้เครื่องสวยงาม"
        ],
        answer: 0
    },
    {
        question: "7. คุณสมบัติที่ดีของอัลกอริทึมคืออะไร?",
        options: [
            "ซับซ้อนและเข้าใจยาก",
            "มีขั้นตอนคลุมเครือ",
            "มีจุดเริ่มต้นและจุดสิ้นสุดที่ชัดเจน",
            "เปลี่ยนไปมาได้ตามอารมณ์"
        ],
        answer: 2
    },
    {
        question: "8. หากอัลกอริทึมผิดพลาด จะส่งผลอย่างไร?",
        options: [
            "คอมพิวเตอร์จะระเบิด",
            "ผลลัพธ์ที่ได้จะไม่ถูกต้อง",
            "คอมพิวเตอร์จะทำงานเร็วขึ้น",
            "ไม่มีผลอะไร"
        ],
        answer: 1
    },

    // 3. Algorithm Forms (รูปแบบของอัลกอริทึม)
    {
        question: "9. รูปแบบการเขียนอัลกอริทึมแบบใดที่ใช้ 'ภาษาพูดทั่วไป'?",
        options: [
            "Pseudocode (รหัสเทียม)",
            "Flowchart (ผังงาน)",
            "Natural Language (ภาษาธรรมชาติ)",
            "Python Code"
        ],
        answer: 2
    },
    {
        question: "10. 'Pseudocode' คืออะไร?",
        options: [
            "โค้ดปลอมที่ใช้หลอกแฮกเกอร์",
            "การจำลองคำสั่งโปรแกรมโดยตัดรายละเอียดไวยากรณ์ออก",
            "ชื่อไวรัสคอมพิวเตอร์",
            "ผังงานรูปแบบใหม่"
        ],
        answer: 1
    },
    {
        question: "11. โครงสร้างการทำงานแบบ 'ลำดับ (Sequential)' เป็นอย่างไร?",
        options: [
            "ทำจากบนลงล่างทีละบรรทัด",
            "มีการกระโดดข้ามขั้นตอน",
            "มีการวนซ้ำหลายรอบ",
            "มีการตรวจสอบเงื่อนไข"
        ],
        answer: 0
    },
    {
        question: "12. โครงสร้างใดที่มีการ 'ตรวจสอบเงื่อนไข' (เช่น ถ้า...แล้ว)?",
        options: [
            "Sequential",
            "Decision (Selection)",
            "Repetition (Loop)",
            "Parallel"
        ],
        answer: 1
    },

    // 4. What is Flowchart (ผังงานคืออะไร)
    {
        question: "13. ผังงาน (Flowchart) ใช้สิ่งใดในการสื่อสาร?",
        options: [
            "เสียง",
            "สัญลักษณ์รูปภาพมาตรฐาน",
            "ตัวเลขฐานสอง",
            "คลื่นแม่เหล็กไฟฟ้า"
        ],
        answer: 1
    },
    {
        question: "14. ข้อใด *ไม่ใช่* ประโยชน์ของผังงาน?",
        options: [
            "ช่วยให้เห็นภาพรวมของระบบ",
            "เป็นสากล เข้าใจได้ตรงกัน",
            "ทำให้คอมพิวเตอร์ทำงานเร็วขึ้น",
            "ตรวจสอบหาข้อผิดพลาดได้ง่าย"
        ],
        answer: 2
    },
    {
        question: "15. มาตรฐานสากลของสัญลักษณ์ผังงานช่วยเรื่องใด?",
        options: [
            "ความสวยงาม",
            "ความเข้าใจที่ตรงกันทั่วโลก",
            "ประหยัดพื้นที่กระดาษ",
            "ลดความร้อนของ CPU"
        ],
        answer: 1
    },
    {
        question: "16. เมื่อเทียบกับรหัสเทียม (Pseudocode) ผังงานมีจุดเด่นคืออะไร?",
        options: [
            "เขียนได้เร็วกว่า",
            "ใช้พื้นที่น้อยกว่า",
            "มองเห็นลำดับการไหลของข้อมูลได้ชัดเจนกว่า",
            "ไม่ต้องใช้อุปกรณ์วาด"
        ],
        answer: 2
    },

    // 5. Flowchart Symbols (สัญลักษณ์ผังงาน)
    {
        question: "17. สัญลักษณ์ 'สี่เหลี่ยมผืนผ้า' หมายถึงอะไร?",
        options: [
            "Start / End",
            "Design",
            "Decision",
            "Process (การประมวลผล)"
        ],
        answer: 3
    },
    {
        question: "18. สัญลักษณ์ 'สี่เหลี่ยมข้าวหลามตัด (Diamond)' ใช้ทำอะไร?",
        options: [
            "เก็บข้อมูล",
            "เริ่มต้นโปรแกรม",
            "ตัดสินใจ (ตรวจสอบเงื่อนไข)",
            "แสดงผลออกหน้าจอ"
        ],
        answer: 2
    },
    {
        question: "19. หากต้องการ 'รับค่าจากคีย์บอร์ด' ควรใช้สัญลักษณ์ใด?",
        options: [
            "วงกลม",
            "สี่เหลี่ยมด้านขนาน (Parallelogram)",
            "แคปซูล (Terminator)",
            "ลูกศร"
        ],
        answer: 1
    },
    {
        question: "20. สัญลักษณ์รูป 'แคปซูล (Capsule)' ใช้สำหรับ?",
        options: [
            "เริ่มต้น (Start) หรือสิ้นสุด (End)",
            "คำนวณเลข",
            "รับค่าจากผู้ใช้",
            "เชื่อมต่อหน้ากระดาษ"
        ],
        answer: 0
    },

    // 6. Creative Design (การออกแบบผังงานอย่างสร้างสรรค์)
    {
        question: "21. หลักการ 'Decomposition' ในการออกแบบผังงานคืออะไร?",
        options: [
            "การวาดให้สวยงาม",
            "การแตกปัญหาใหญ่ออกเป็นปัญหาย่อย",
            "การรวมทุกอย่างไว้ในกล่องเดียว",
            "การใช้สีสันสดใส"
        ],
        answer: 1
    },
    {
        question: "22. หากสลับลำดับขั้นตอน (Sequencing) ผิด จะเกิดอะไรขึ้น?",
        options: [
            "ไม่มีผลอะไร",
            "ผลลัพธ์อาจผิดพลาดหรือทำงานไม่ได้",
            "งานจะเสร็จเร็วขึ้น",
            "ผังงานจะดูสวยขึ้น"
        ],
        answer: 1
    },
    {
        question: "23. ในการออกแบบทางเลือก (Choice) ควรคำนึงถึงอะไร?",
        options: [
            "ทางตันที่ไม่ต้องไปต่อ",
            "ความเป็นไปได้ทั้งหมด (เช่น ใช่/ไม่ใช่)",
            "การเลือกสีลูกศร",
            "ขนาดของตัวอักษร"
        ],
        answer: 1
    },
    {
        question: "24. การมองหา 'Pattern' หรือรูปแบบที่ซ้ำกัน ช่วยเรื่องใด?",
        options: [
            "ช่วยยุบรวมขั้นตอนให้กระชับขึ้น",
            "ช่วยให้วาดรูปได้ใหญ่ขึ้น",
            "ช่วยเพิ่มจำนวนกล่องในผังงาน",
            "ช่วยเปลี่ยนสีพื้นหลัง"
        ],
        answer: 0
    },

    // 7. Algorithms in Daily Life (อัลกอริทึมในชีวิตประจำวัน)
    {
        question: "25. อัลกอริทึมของ 'TikTok' ทำงานอย่างไรในมุมมองผู้ใช้?",
        options: [
            "สุ่มคลิปมั่วๆ มาให้ดู",
            "วิเคราะห์พฤติกรรมเพื่อส่งคลิปที่ผู้ใช้ชอบ",
            "บังคับให้ดูโฆษณาตลอดเวลา",
            "ใช้เรียงลำดับไฟล์ในเครื่อง"
        ],
        answer: 1
    },
    {
        question: "26. แอป Maps ใช้อัลกอริทึมทำอะไร?",
        options: [
            "หาเส้นทางที่เร็วที่สุด (Shortest Path)",
            "ค้นหารูปภาพวิวสวยๆ",
            "เล่นเพลงระหว่างขับรถ",
            "จองโรงแรมเท่านั้น"
        ],
        answer: 0
    },
    {
        question: "27. การตัดสินใจว่า 'วันนี้จะกินอะไร' สามารถเขียนเป็นอัลกอริทึมแบบใด?",
        options: [
            "Sequential (ลำดับเดียวจบ)",
            "Decision Tree (แผนภูมิต้นไม้ / ทางเลือก)",
            "Loop (วนซ้ำไม่รู้จบ)",
            "Array (อาเรย์)"
        ],
        answer: 1
    },
    {
        question: "28. ข้อใด *ไม่ใช่* อัลกอริทึมในชีวิตประจำวัน?",
        options: [
            "การแปรงฟัน",
            "การผูกเชือกรองเท้า",
            "การฝันในตอนนอน",
            "การทำไข่เจียว"
        ],
        answer: 2
    },

    // 8. Flowchart to Programming (จากผังงานสู่การเขียนโปรแกรม)
    {
        question: "29. ผังงานเปรียบเสมือนสิ่งใดในการก่อสร้าง?",
        options: [
            "อิฐและปูน",
            "แบบแปลน (Blueprint)",
            "รถเครน",
            "คนงานก่อสร้าง"
        ],
        answer: 1
    },
    {
        question: "30. หากผังงานเขียน Condition ว่า 'Age >= 18' ในโค้ด Python จะตรงกับข้อใด?",
        options: [
            "loop age = 18",
            "if age >= 18:",
            "print(age)",
            "age + 18"
        ],
        answer: 1
    },
    {
        question: "31. การเขียนผังงานก่อนเขียนโค้ดช่วยอะไร?",
        options: [
            "ช่วยให้พิมพ์ดีดเร็วขึ้น",
            "ช่วยลดข้อผิดพลาดของตรรกะ (Logic Errors)",
            "ช่วยให้คอมพิวเตอร์ราคาถูกลง",
            "ไม่ได้ช่วยอะไร"
        ],
        answer: 1
    },
    {
        question: "32. คำสั่ง 'print(\"Hello\")' ใน Python ตรงกับสัญลักษณ์ใดในผังงาน?",
        options: [
            "Process (สี่เหลี่ยมผืนผ้า)",
            "Decision (สี่เหลี่ยมข้าวหลามตัด)",
            "Input/Output (สี่เหลี่ยมด้านขนาน)",
            "Terminator (แคปซูล)"
        ],
        answer: 2
    },

    // 9. Creative Activities (กิจกรรมสร้างสรรค์)
    {
        question: "33. ในนิทาน 'กระต่ายกับเต่า' เงื่อนไขความพ่ายแพ้ของกระต่ายคือ?",
        options: [
            "กระต่ายวิ่งช้ากว่าเต่า",
            "กระต่ายแวะนอนหลับ",
            "กระต่ายหกล้ม",
            "กระต่ายหลงทาง"
        ],
        answer: 1
    },
    {
        question: "34. ในเกม 'เป่ายิ้งฉุบ' หาก A ออกค้อน และ B ออกกรรไกร ใครชนะ?",
        options: [
            "A ชนะ",
            "B ชนะ",
            "เสมอ",
            "ต้องแข่งใหม่"
        ],
        answer: 0
    },
    {
        question: "35. การแก้ปัญหา 'ตื่นสาย' ทางเลือกใดเป็นการแก้ที่ต้นเหตุ?",
        options: [
            "ขับรถเร็วขึ้น",
            "ไม่ต้องอาบน้ำ",
            "เข้านอนให้เร็วขึ้น",
            "โดดเรียน"
        ],
        answer: 2
    },
    {
        question: "36. การแปลงเรื่องราวเป็นผังงาน ฝึกทักษะใดมากที่สุด?",
        options: [
            "ทักษะการวาดรูป",
            "ทักษะการจับประเด็นและลำดับเหตุการณ์",
            "ทักษะการใช้คอมพิวเตอร์",
            "ทักษะการเล่านิทาน"
        ],
        answer: 1
    },

    // 10. Mistakes & Improvements (ข้อผิดพลาดและการปรับปรุง)
    {
        question: "37. หากผังงานไม่มีสัญลักษณ์ 'End' จะเกิดผลเสียอย่างไร?",
        options: [
            "โปรแกรมจะทำงานวนลูปไม่สิ้นสุด (Infinite Loop)",
            "โปรแกรมจะปิดตัวทันที",
            "โปรแกรมจะกินไฟน้อยลง",
            "ไม่มีผลอะไร"
        ],
        answer: 0
    },
    {
        question: "38. 'Spaghetti Code' หรือผังงานที่ยุ่งเหยิง เกิดจากสาเหตุใด?",
        options: [
            "ใช้สัญลักษณ์น้อยเกินไป",
            "มีการโยงเส้นไปมาซับซ้อนเกินไป",
            "ใช้สีสันมากเกินไป",
            "เขียนสั้นเกินไป"
        ],
        answer: 1
    },
    {
        question: "39. วิธีแก้ปัญหาผังงานที่ซับซ้อนเกินไป คือ?",
        options: [
            "ลบผังงานทิ้งทั้งหมด",
            "ยุบรวมขั้นตอนเป็น Sub-process",
            "ขยายกระดาษให้ใหญ่ขึ้น",
            "เลิกเขียนโปรแกรม"
        ],
        answer: 1
    },
    {
        question: "40. ทิศทางของเส้น (Flow Line) ที่ดีควรเป็นอย่างไร?",
        options: [
            "ล่างขึ้นบน",
            "ขวาไปซ้าย",
            "วนเป็นวงกลม",
            "บนลงล่าง และ ซ้ายไปขวา"
        ],
        answer: 3
    }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('quiz-screen').style.display = 'block';
    showQuestion();
}

function showQuestion() {
    const q = questions[currentQuestion];
    document.getElementById('question-count').innerText = `Question ${currentQuestion + 1}/${questions.length}`;
    document.getElementById('score-display').innerText = `Score: ${score}`;

    let html = `
        <div class="question-card active">
            <h2 style="margin-bottom: 1.5rem;">${q.question}</h2>
            <div class="options-grid">
    `;

    q.options.forEach((opt, index) => {
        html += `<div class="option-btn" onclick="checkAnswer(${index}, this)">${opt}</div>`;
    });

    html += `</div></div>`;
    document.getElementById('question-container').innerHTML = html;
}

function checkAnswer(selectedIndex, btnElement) {
    // Prevent multiple clicks
    const allOptions = document.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.style.pointerEvents = 'none');

    const correctIndex = questions[currentQuestion].answer;

    if (selectedIndex === correctIndex) {
        btnElement.classList.add('correct');
        score++;
    } else {
        btnElement.classList.add('wrong');
        // Highlight correct answer
        allOptions[correctIndex].classList.add('correct');
    }

    // Wait and go to next question
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

function showResult() {
    document.getElementById('quiz-screen').style.display = 'none';
    document.getElementById('result-screen').className = 'score-board active';
    document.getElementById('final-score').innerText = score;

    let msg = "";
    if (score === 40) msg = "สุดยอด! คุณคือเทพเจ้าแห่งอัลกอริทึม!";
    else if (score >= 32) msg = "เยี่ยมมาก! คุณมีความรู้ที่แม่นยำ";
    else if (score >= 20) msg = "ทำได้ดี! แต่ยังพัฒนาได้อีกนะ";
    else msg = "พยายามอีกนิด! กลับไปทบทวนบทเรียนใหม่นะ"; // Fixed: Added closing quote

    document.getElementById('result-message').innerText = msg;
}
