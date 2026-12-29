/**
 * Hàm làm tròn điểm số theo quy tắc của giáo viên Trung.
 * @param {number} score - Điểm số gốc của học sinh (từ 0 đến 100).
 * @returns {number} Điểm số sau khi đã áp dụng quy tắc làm tròn.
 */
function roundStudentScore(score) {
    // Nếu điểm bé hơn 48 thì không làm tròn (vì dù có làm tròn lên cũng < 50 và vẫn bị trượt)
    if (score < 48) {
        return score;
    }

    // Tìm bội số tiếp theo của 5
    const nextMultipleOf5 = Math.ceil(score / 5) * 5;

    // Tính khoảng cách giữa điểm gốc và bội số tiếp theo của 5
    const difference = nextMultipleOf5 - score;

    // Nếu khoảng cách nhỏ hơn 3 thì làm tròn lên bội số tiếp theo của 5
    if (difference < 3) {
        return nextMultipleOf5;
    }

    // Ngược lại giữ nguyên điểm gốc
    return score;
}

// Hàm xử lý giao diện khi người dùng nhấn nút
function handleRoundScore() {
    const rawValue = document.getElementById('scoreInput').value;
    const resultDiv = document.getElementById('result');

    // Kiểm tra người dùng đã nhập điểm chưa
    if (rawValue === '') {
        resultDiv.innerHTML = '<p style="color: red;">Vui lòng nhập điểm số.</p>';
        return;
    }

    const score = Number(rawValue);

    // Kiểm tra phạm vi điểm hợp lệ từ 0 đến 100
    if (Number.isNaN(score) || score < 0 || score > 100) {
        resultDiv.innerHTML = '<p style="color: red;">Điểm số phải nằm trong khoảng từ 0 đến 100.</p>';
        return;
    }

    const finalScore = roundStudentScore(score);
    const status = finalScore >= 50 ? 'Đạt' : 'Trượt';

    // Hiển thị kết quả ra màn hình
    resultDiv.innerHTML = `
    <p><strong>Điểm gốc:</strong> ${score}</p>
    <p><strong>Điểm sau làm tròn:</strong> ${finalScore}</p>
    <p><strong>Kết quả:</strong> ${status}</p>
  `;
}

// Gắn sự kiện click cho nút Kiểm tra & Làm tròn
document.getElementById('roundBtn').addEventListener('click', handleRoundScore);