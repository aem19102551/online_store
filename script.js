const bookingForm = document.getElementById('bookingForm');
const bookingList = document.getElementById('bookingList');

// เก็บข้อมูลลงอาร์เรย์
let bookings = [];

// ฟังก์ชันเพิ่มการจอง
bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const tool = document.getElementById('tool').value;
    const date = document.getElementById('date').value;

    const booking = { name, tool, date };
    bookings.push(booking);

    renderBookings();

    bookingForm.reset();
});

// ฟังก์ชันแสดงรายการจอง
function renderBookings() {
    bookingList.innerHTML = '';

    bookings.forEach((booking, index) => {
        const li = document.createElement('li');
        li.textContent = `${booking.date} - ${booking.tool} จองโดย ${booking.name}`;

        // ปุ่มลบรายการ
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'ลบ';
        deleteBtn.addEventListener('click', () => {
            bookings.splice(index, 1);
            renderBookings();
        });

        li.appendChild(deleteBtn);
        bookingList.appendChild(li);
    });
}
