let choice;

do {
  choice = +prompt(
    "===== QUẢN LÝ MENU NHÀ HÀNG =====\n" +
    "1. Thêm món ăn vào danh mục\n" +
    "2. Xóa món ăn theo tên\n" +
    "3. Cập nhật món ăn theo tên\n" +
    "4. Hiển thị toàn bộ menu\n" +
    "5. Tìm kiếm món ăn theo tên\n" +
    "0. Thoát"
  );

  switch (choice) {
    case 1: {
      let categoryName = prompt("Nhập tên danh mục:");
      let category = menu.find(c => c.category === categoryName);

      if (!category) {
        category = { category: categoryName, items: [] };
        menu.push(category);
      }

      let name = prompt("Nhập tên món ăn:");
      let price = +prompt("Nhập giá:");
      let description = prompt("Nhập mô tả:");

      category.items.push({ name, price, description });
      alert("✅ Thêm món ăn thành công!");
      break;
    }

    case 2: {
      let name = prompt("Nhập tên món ăn cần xóa:");
      let found = false;

      for (let c of menu) {
        let index = c.items.findIndex(item => item.name === name);
        if (index !== -1) {
          c.items.splice(index, 1);
          found = true;
          alert("✅ Xóa món ăn thành công!");
          break;
        }
      }

      if (!found) alert("❌ Không tìm thấy món ăn!");
      break;
    }

    case 3: {
      let name = prompt("Nhập tên món ăn cần cập nhật:");
      let found = false;

      for (let c of menu) {
        let item = c.items.find(i => i.name === name);
        if (item) {
          item.name = prompt("Tên mới:", item.name);
          item.price = +prompt("Giá mới:", item.price);
          item.description = prompt("Mô tả mới:", item.description);
          found = true;
          alert("✅ Cập nhật thành công!");
          break;
        }
      }

      if (!found) alert("❌ Không tìm thấy món ăn!");
      break;
    }

    case 4: {
      if (menu.length === 0) {
        alert("❌ Menu trống!");
      } else {
        menu.forEach(c => {
          console.log(`📂 ${c.category}`);
          if (c.items.length === 0) {
            console.log("  (Không có món)");
          } else {
            c.items.forEach(item => {
              console.log(
                `  🍽 ${item.name} | ${item.price}đ | ${item.description}`
              );
            });
          }
        });
      }
      break;
    }

    case 5: {
      let keyword = prompt("Nhập tên món ăn cần tìm:");
      let result = [];

      menu.forEach(c => {
        c.items.forEach(item => {
          if (item.name.toLowerCase().includes(keyword.toLowerCase())) {
            result.push({ category: c.category, ...item });
          }
        });
      });

      if (result.length > 0) {
        console.table(result);
      } else {
        alert("❌ Không tìm thấy món ăn!");
      }
      break;
    }

    case 0:
      alert("👋 Thoát chương trình!");
      break;

    default:
      alert("⚠️ Lựa chọn không hợp lệ!");
  }

} while (choice !== 0);
