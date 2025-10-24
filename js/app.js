document.getElementById('time').textContent = new Date().toLocaleString('vi-VN');

document.getElementById('retry').addEventListener('click', () => {
  location.reload();
});

document.getElementById('diagnose').addEventListener('click', () => {
  alert('Hãy kiểm tra kết nối Internet của bạn hoặc khởi động lại router.');
});

document.getElementById('offlineMode').addEventListener('click', () => {
  alert('Bạn đang ở chế độ ngoại tuyến. Một số tính năng có thể không khả dụng.');
});
