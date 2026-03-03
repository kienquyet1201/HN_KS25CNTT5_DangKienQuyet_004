let store = [];

const isValidString = (str) => str && str.trim().length > 0;
const isValidNumber = (num) => !isNaN(num) && Number.isInteger(num) && num >= 0;

const addGame = () => {
    const id = Number(prompt("Nhập ID game:"));
    if (!isValidNumber(id) || store.some(g => g.id === id)) {
        alert("ID không hợp lệ hoặc đã tồn tại");
        return;
    }

    const name = prompt("Nhập Tên Game:").trim();
    if (!isValidString(name) || store.some(g => g.name.toLowerCase() === name.toLowerCase())) {
        alert("Tên game không hợp lệ hoặc đã tồn tại");
        return;
    }

    const price = Number(prompt("Giá Game:"));
    if (!isValidNumber(price) || price <= 0) {
        alert("Giá game phải là số nguyên dương");
        return;
    }

    const category = prompt("Nhập thể loại game:").trim();
    const publisher = prompt("Nhập tên nhà phát hành:").trim();
    const quantity = Number(prompt("Nhập số lượng game:"));

    if (!isValidString(category) || !isValidString(publisher) || !isValidNumber(quantity)) {
        alert("Thông tin nhập vào không hợp lệ");
        return;
    }

    store.push({ id, name, price, category, publisher, quantity });
    alert(`Đã thêm game ${name} vào cửa hàng`);
};

const showStore = (data = store) => {
    if (data.length === 0) {
        console.warn("Cửa hàng trống");
        alert("Cửa hàng hiện đang trống!");
        return;
    }   
    let message = "--- DANH SÁCH GAME HIỆN TẠI ---:\n";
    data.forEach((g, index) => {
        message += `${index + 1}. ${g.name} - ${g.price}đ (SL: ${g.quantity})\n`;
    });
    alert(message);
};

const updateGameByName = () => {
    const searchName = prompt("Nhập tên game cần cập nhật:").trim().toLowerCase();
    const game = store.find(g => g.name.toLowerCase() === searchName);

    if (!game) {
        alert("Game chưa tồn tại!");
        return;
    }

    const newPrice = Number(prompt("Nhập giá mới:"));
    const newCategory = prompt("Nhập thể loại mới:").trim();
    const newPublisher = prompt("Nhập nhà phát hành mới:").trim();
    const newQuantity = Number(prompt("Nhập số lượng mới:"));

    if (isValidNumber(newPrice) && isValidString(newCategory) && isValidString(newPublisher) && isValidNumber(newQuantity)) {
        Object.assign(game, { price: newPrice, category: newCategory, publisher: newPublisher, quantity: newQuantity });
        alert("Cập nhật thành công!");
    } else {
        alert("Dữ liệu cập nhật không hợp lệ");
    }
};

const deleteGame = () => {
    const nameToDelete = prompt("Nhập tên game muốn xóa:").trim().toLowerCase();
    const index = store.findIndex(g => g.name.toLowerCase() === nameToDelete);

    if (index !== -1 && confirm(`Xóa game "${store[index].name}"?`)) {
        store.splice(index, 1);
        alert("Đã xóa!");
    } else {
        alert("Không tìm thấy hoặc đã hủy xóa");
    }
};

const updatePublisherBatch = () => {
    const oldPub = prompt("Nhập tên hãng cần cập nhật:").trim();
    const newPub = prompt("Nhập tên hãng mới:").trim();

    if (!isValidString(newPub)) return;

    let count = 0;
    store.forEach(game => {
        if (game.publisher.toLowerCase() === oldPub.toLowerCase()) {
            game.publisher = newPub;
            count++;
        }
    });
    alert(`Đã cập nhật ${count} game.`);
};

const sortStore = (isDesc = false) => {
    const sorted = [...store].sort((a, b) => isDesc ? b.price - a.price : a.price - b.price);
    showStore(sorted);
};
const runStoreApp = () => {
    let choice;
    do {
        choice = prompt(
            "HỆ THỐNG QUẢN LÝ GAME\n" +
            "1. Thêm game\n" +
            "2. Xem danh sách\n" +
            "3. Cập nhật game theo tên\n" +
            "4. Xóa game\n" +
            "5. Cập nhật hãng sản xuất hàng loạt\n" +
            "6. Sắp xếp giá tăng dần\n" +
            "7. Sắp xếp giá giảm dần\n" +
            "0. Thoát"
        );

        switch (choice) {
            case "1": addGame(); break;
            case "2": showStore(); break;
            case "3": updateGameByName(); break;
            case "4": deleteGame(); break;
            case "5": updatePublisherBatch(); break;
            case "6": sortStore(false); break;
            case "7": sortStore(true); break;
            case "0": alert("Đã thoát chương trình."); break;
            case null: choice = "0"; break; 
            default: alert("Lựa chọn không hợp lệ!");
        }
    } while (choice !== "0");
};

runStoreApp();