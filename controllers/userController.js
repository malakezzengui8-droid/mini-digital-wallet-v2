// جيب liste ديال users من data
const users = require("../data/users");

// ============================================
// GET /users - رجع tous les users
// ============================================
const getAllUsers = (req, res) => {
  // status 200 = OK - رجع liste kamlة
  res.status(200).json(users);
};

// ============================================
// GET /users/:id - رجع user واحد
// ============================================
const getUserById = (req, res) => {
  // req.params.id = l id لي جا f url (/users/123)
  const user = users.find((u) => u.id === req.params.id);

  // ila ma lgi9ach - 404 = Not Found
  if (!user) {
    return res.status(404).json({ error: "Utilisateur non trouvé" });
  }

  // lgi9 - رجع user - 200 = OK
  res.status(200).json(user);
};

// ============================================
// POST /users - créer user جديد
// ============================================
const createUser = (req, res) => {
  // req.body = les données لي جاو f body ديال request
  const { name, email, phone } = req.body;

  // validation - كل champ خاصو يكون موجود
  // if (!name || !email || !phone) {
  //   // 400 = Bad Request - les données ناقصين
  //   return res.status(400).json({ error: "name, email, phone obligatoires" });
  // }

  // créer user جديد object not array
  const newUser = {
    id: Date.now().toString(), // id unique - كيتولد أوتوماتيك
    name,
    email,
    phone,
  };

  users.push(newUser); // زيد f liste
  // 201 = Created - تمشي مزيان
  res.status(201).json(newUser);
};

// ============================================
// PUT /users/:id - modifier user
// ============================================
const updateUser = (req, res) => {
  const { name, email, phone } = req.body;

  // search user b id - رجع index ديالو f liste
  const userIndex = users.find((u) => u.id === req.params.id);

  // ila ma lgi9ach - 404
  if (!userIndex) {
    return res.status(404).json({ error: "Utilisateur non trouvé" });
  }
  console.log(userIndex);

  // بدل les données - ... = spread operator (حافظ 3la باقي les données)
  if (name !== undefined) userIndex.name = name;
  if (phone !== undefined) userIndex.phone = phone;
  if (email !== undefined) userIndex.email = email;
  res.status(200).json(userIndex);
};

// ============================================
// DELETE /users/:id - sup user
// ============================================
const deleteUser = (req, res) => {
  const userIndex = users.findIndex((u) => u.id === req.params.id);

  if (userIndex === -1) {
    return res.status(404).json({ error: "Utilisateur non trouvé" });
  }

  // splice = حيد element من liste
  users.splice(userIndex, 1);
  res.status(200).json({ message: "Utilisateur supprimé" });
};

// export باش routes تقدر تستعملهم
module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
