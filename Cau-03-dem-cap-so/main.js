// Giới hạn số phần tử tối đa theo đề bài
const MAX_ELEMENTS = 50;

/**
 * Hàm tìm và đếm các cặp số (arr[i], arr[j]) với i < j có tổng chia hết cho k.
 * @param {number[]} arr - Mảng số nguyên đầu vào.
 * @param {number} k - Số nguyên dương k.
 * @returns {{ count: number, pairs: string[] }} Số lượng cặp và danh sách các cặp thỏa mãn.
 */
function countDivisiblePairs(arr, k) {
    const pairs = [];

    // Duyệt qua tất cả các cặp phần tử phân biệt (i < j) để tránh lặp cặp ngược lại
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if ((arr[i] + arr[j]) % k === 0) {
                pairs.push(`(${arr[i]}, ${arr[j]})`);
            }
        }
    }

    return {
        count: pairs.length,
        pairs: pairs,
    };
}

// Hàm xử lý sự kiện khi người dùng nhấn nút "Đếm cặp số"
function handleCountPairs() {
    const arrStr = document.getElementById('arrayInput').value;
    const kValue = Number(document.getElementById('kInput').value);
    const resultDiv = document.getElementById('result');

    // Kiểm tra điều kiện k phải là số nguyên dương
    if (!Number.isInteger(kValue) || kValue <= 0) {
        resultDiv.innerHTML = '<p style="color: red;">k phải là số nguyên dương lớn hơn 0.</p>';
        return;
    }

    // Chuyển chuỗi nhập thành mảng số nguyên
    const arr = arrStr
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item !== '')
        .map(Number);

    // Kiểm tra tính hợp lệ của mảng
    if (arr.length === 0 || arr.some((num) => !Number.isInteger(num))) {
        resultDiv.innerHTML = '<p style="color: red;">Vui lòng nhập mảng số nguyên hợp lệ.</p>';
        return;
    }

    if (arr.length > MAX_ELEMENTS) {
        resultDiv.innerHTML = `<p style="color: red;">Số phần tử của mảng không được vượt quá ${MAX_ELEMENTS}.</p>`;
        return;
    }

    // Gọi hàm đếm cặp số
    const { count, pairs } = countDivisiblePairs(arr, kValue);

    // Hiển thị kết quả ra màn hình
    resultDiv.innerHTML = `
    <p><strong>Mảng (${arr.length} phần tử):</strong> [${arr.join(', ')}], <strong>k = ${kValue}</strong></p>
    <p><strong>Số cặp thỏa mãn:</strong> ${count}</p>
    <p><strong>Các cặp số:</strong> ${count > 0 ? pairs.join(', ') : 'Không có cặp nào'}</p>
  `;
}

// Gắn sự kiện click cho nút Đếm cặp số
document.getElementById('countBtn').addEventListener('click', handleCountPairs);