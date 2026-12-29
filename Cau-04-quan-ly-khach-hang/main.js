// Lớp (Class) đại diện cho đối tượng Khách hàng
class Customer {
    constructor(id, name, phone, address, email) {
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.address = address;
        this.email = email;
    }
}

// Lớp quản lý danh sách khách hàng
class CustomerManager {
    constructor() {
        this.customers = [];
    }

    // Phương thức thêm mới một khách hàng vào danh sách
    addCustomer(customer) {
        // Kiểm tra trùng mã khách hàng
        const isDuplicate = this.customers.some((c) => c.id === customer.id);
        if (isDuplicate) {
            alert(`Mã khách hàng "${customer.id}" đã tồn tại! Vui lòng nhập mã khác.`);
            return false;
        }

        this.customers.push(customer);
        return true;
    }

    // Phương thức trả về toàn bộ danh sách khách hàng
    getAllCustomers() {
        return this.customers;
    }
}

// Khởi tạo đối tượng quản lý khách hàng
const manager = new CustomerManager();

// Hàm hiển thị danh sách khách hàng ra bảng HTML
function renderCustomerTable() {
    const tableBody = document.getElementById('customerTableBody');
    const customers = manager.getAllCustomers();

    // Xóa nội dung cũ trước khi render lại
    tableBody.innerHTML = '';

    if (customers.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">Chưa có khách hàng nào.</td></tr>';
        return;
    }

    // Duyệt qua từng khách hàng và tạo dòng tương ứng trong bảng
    customers.forEach((customer) => {
        const row = document.createElement('tr');
        row.innerHTML = `
      <td>${customer.id}</td>
      <td>${customer.name}</td>
      <td>${customer.phone}</td>
      <td>${customer.address}</td>
      <td>${customer.email}</td>
    `;
        tableBody.appendChild(row);
    });
}

// Lắng nghe sự kiện submit form để thêm mới khách hàng
document.getElementById('customerForm').addEventListener('submit', function (event) {
    // Ngăn trình duyệt tải lại trang khi gửi form
    event.preventDefault();

    // Lấy giá trị từ các ô nhập liệu và loại bỏ khoảng trắng thừa
    const id = document.getElementById('customerId').value.trim();
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    const email = document.getElementById('customerEmail').value.trim();

    // Tạo đối tượng Customer mới
    const newCustomer = new Customer(id, name, phone, address, email);

    // Thêm vào danh sách, nếu thành công thì cập nhật bảng và xóa trắng form
    if (manager.addCustomer(newCustomer)) {
        renderCustomerTable();
        event.target.reset();
    }
});

// Hiển thị bảng ban đầu khi tải trang
renderCustomerTable();