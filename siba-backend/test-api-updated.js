// Script test API endpoints
const API_URL = "https://hsb-production-a082.up.railway.app/api";
let TOKEN = "";

async function test(method, endpoint, data = null) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(TOKEN && { Authorization: `Bearer ${TOKEN}` }),
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const res = await fetch(`${API_URL}${endpoint}`, options);
    const result = await res.json();
    console.log(`\n✅ ${method} ${endpoint}`);
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
  }
}

async function runTests() {
  console.log("🧪 Starting API Tests...\n");

  // 1. Test Health Check
  console.log("━━━ 1. Health Check ━━━");
  await test("GET", "/health");

  // 2. Register Admin
  console.log("\n━━━ 2. Register Admin ━━━");
  const registerRes = await test("POST", "/admin/register", {
    username: "admin1",
    email: "admin@siba.com",
    password: "123456",
    role: "admin",
  });

  // 3. Login
  console.log("\n━━━ 3. Login ━━━");
  const loginRes = await test("POST", "/admin/login", {
    username: "admin1",
    password: "123456",
  });

  if (loginRes?.token) {
    TOKEN = loginRes.token;
    console.log("✅ Token saved:", TOKEN);
  }

  // 4. Create Menu
  console.log("\n━━━ 4. Create Menu Items ━━━");
  const menu1 = await test("POST", "/menu", {
    name: "Cà Phê Đen",
    description: "Cà phê đen nóng",
    category: "drink",
    price: 20000,
    available: true,
  });

  const menu2 = await test("POST", "/menu", {
    name: "Bánh Mì Thịt",
    description: "Bánh mì kẹp thịt",
    category: "food",
    price: 33000,
    available: true,
  });

  // 5. Get All Menus
  console.log("\n━━━ 5. Get All Menus ━━━");
  const menus = await test("GET", "/menu");

  // 6. Create Warehouse (nếu có menu ID)
  if (menu1?._id) {
    console.log("\n━━━ 6. Create Warehouse ━━━");
    const warehouse = await test("POST", "/warehouse", {
      menuItem: menu1._id,
      quantity: 100,
      minQuantity: 10,
      location: "Kho A",
    });

    // 7. Get All Warehouses
    console.log("\n━━━ 7. Get All Warehouses ━━━");
    await test("GET", "/warehouse");

    // 8. Create Order
    if (warehouse?._id) {
      console.log("\n━━━ 8. Create Order ━━━");
      const order = await test("POST", "/order", {
        items: [
          {
            menuItem: menu1._id,
            quantity: 2,
            price: 20000,
          },
        ],
        customerName: "Nguyễn Văn A",
        customerPhone: "0901234567",
        paymentMethod: "cash",
        notes: "Không đá",
      });

      if (order?._id) {
        // 9. Update Order Status
        console.log("\n━━━ 9. Update Order Status ━━━");
        await test("PUT", `/order/${order._id}/status`, {
          status: "completed",
        });

        // 10. Get All Orders
        console.log("\n━━━ 10. Get All Orders ━━━");
        await test("GET", "/order");
      }
    }
  }

  console.log("\n✅ Tests completed!\n");
}

runTests().catch(console.error);
