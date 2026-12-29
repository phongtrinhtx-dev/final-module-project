// Hằng số giới hạn số lượng phần tử tối đa của mảng
const MAX_LENGTH = 20;

// Hàm kiểm tra một số nguyên có phải là bội chung của 3 và 5 hay không (chia hết cho cả 3 và 5 <=> chia hết cho 15)
function isCommonMultipleOf3And5(num) {
    return num % 3 === 0 && num % 5 === 0;
}

// Hàm chuyển chuỗi người dùng nhập thành mảng số nguyên
function parseIntegerArray(inputStr) {
    return inputStr
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item !== '')
        .map(Number);
}

// Hàm xử lý chính khi người dùng nhấn nút "Tính tổng"
function handleCalculate() {
    const inputStr = document.getElementById('arrayInput').value;
    const resultDiv = document.getElementById('result');

    // Kiểm tra dữ liệu trống
    if (!inputStr.trim()) {
        resultDiv.innerHTML = '<p style="color: red;">Vui lòng nhập ít nhất một số nguyên.</p>';
        return;
    }

    const numbers = parseIntegerArray(inputStr);

    // Kiểm tra xem tất cả phần tử có phải là số nguyên hợp lệ không
    const hasInvalidElement = numbers.some((num) => !Number.isInteger(num));
    if (hasInvalidElement) {
        resultDiv.innerHTML = '<p style="color: red;">Dữ liệu không hợp lệ! Vui lòng chỉ nhập số nguyên.</p>';
        return;
    }

    // Kiểm tra điều kiện độ dài mảng không vượt quá 20 phần tử
    if (numbers.length > MAX_LENGTH) {
        resultDiv.innerHTML = `<p style="color: red;">Số lượng phần tử (${numbers.length}) vượt quá giới hạn ${MAX_LENGTH} phần tử!</p>`;
        return;
    }

    // Lọc ra các số là bội chung của 3 và 5
    const multiples = numbers.filter(isCommonMultipleOf3And5);

    // Tính tổng các số tìm được bằng reduce
    const sum = multiples.reduce((total, current) => total + current, 0);

    // Hiển thị kết quả ra màn hình
    resultDiv.innerHTML = `
    <p><strong>Mảng đã nhập (${numbers.length} phần tử):</strong> [${numbers.join(', ')}]</p>
    <p><strong>Các số là bội chung của 3 và 5:</strong> ${multiples.length > 0 ? multiples.join(', ') : 'Không có số nào'}</p>
    <p><strong>Tổng của các số đó:</strong> ${sum}</p>
  `;
}

// Lắng nghe sự kiện click trên nút Tính tổng
document.getElementById('calculateBtn').addEventListener('click', handleCalculate);