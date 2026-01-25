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
    console.log(`✅ ${method} ${endpoint}`);
    console.log(JSON.stringify(result, null, 2));
    return result;
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
  }
}

async function runTests() {
  console.log("🧪 Testing API...\n");

  console.log("━━━ Register Admin ━━━");
  const reg = await test("POST", "/admin/register", {
    username: "admin1",
    email: "admin@siba.com",
    password: "123456",
    role: "admin",
  });

  console.log("\n━━━ Login ━━━");
  const login = await test("POST", "/admin/login", {
    username: "admin1",
    password: "123456",
  });

  if (login?.token) TOKEN = login.token;

  console.log("\n━━━ Create Menu ━━━");
  const menu = await test("POST", "/menu", {
    name: "Cà Phê Đen",
    category: "drink",
    price: 20000,
  });

  console.log("\n✅ Tests done!");
}

runTests().catch(console.error);
