// jib liste users mn data/users.js
// require = bach nimportiwi fichier akhor
const users = require('../data/users');

// ============================================
// HELPERS - fonctions li katsta3mlhom bzaf
// ============================================

// Helper: rje3 réponse JSON l client (Postman)
// res = réponse, statusCode = 200/201/404..., data = l ma3louma li ghadiترجع
const sendJSON = (res, statusCode, data) => {
  // writeHead = dir header dial réponse (naw3 + status)

  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  console
  // end = sifet réponse u sali
  // JSON.stringify = convert objet JS => string JSON
  res.end(JSON.stringify(data));
};

// Helper: qra body dial requête (POST/PUT)
// liyash: les données dial POST ma jiwnash f url, jiw f body
// return Promise liyash qrayto asynchrone (morajat shwiya)
const getBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = ''; // string khawya f bidaya

    // 'data' event: kayji kul marra ji7za (chunk) dial données
    req.on('data', (chunk) => {
      body += chunk.toString(); // zid kul ji7za f body
    });

    // 'end' event: kamlen les données, daba parse
    req.on('end', () => {
      try {
        // JSON.parse = convert string JSON => objet JS
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(new Error('JSON invalide')); // ila body machi JSON sahi7
      }
    });
  });
};

// ============================================
// GET /users - rje3 tous les users
// ============================================
const getAllUsers = (req, res) => {
  // ghir rje3 l liste kamlة - status 200 = OK
  sendJSON(res, 200, users);
};

// ============================================
// GET /users/:id - rje3 user wa7ed b id dyalo
// ============================================
const getUserById = (req, res, id) => {
  // find = search f liste - rje3 l user wla undefined
  const user = users.find((u) => u.id === id);

  // ila ma lgi9ach - 404 = Not Found
  if (!user) return sendJSON(res, 404, { error: 'Utilisateur non trouvé' });

  // lgi9 - rje3 user - status 200 = OK
  sendJSON(res, 200, user);
};

// ============================================
// POST /users - créer user jdid
// ============================================
const createUser = async (req, res) => {
  try {
    const body = await getBody(req); // qra body dial requête

    // validation: name khasso ykon mawjoud
    if (!body.name || body.name.trim() === '') {
      // 400 = Bad Request - l client 3ta données ghaltin
      return sendJSON(res, 400, { error: 'Le champ name est obligatoire' });
    }

    // créer user jdid b id unique
    const newUser = {
      id: Date.now().toString(), // Date.now() = nombre dial milliseconds - dima unique
      name: body.name.trim(),    // trim() = 7yet les espaces
    };

    users.push(newUser); // zid f liste (data/users.js)
    // 201 = Created - ma3nah créé b njah
    sendJSON(res, 201, newUser);
  } catch (e) {
    sendJSON(res, 400, { error: e.message });
  }
};

// ============================================
// PUT /users/:id - modifier user existant
// ============================================
const updateUser = async (req, res, id) => {
  try {
    const body = await getBody(req);

    // findIndex = search u rje3 l index (position) f liste
    // ila ma lgi9ach rje3 -1
    const userIndex = users.findIndex((u) => u.id === id);
    if (userIndex === -1) return sendJSON(res, 404, { error: 'Utilisateur non trouvé' });

    if (!body.name || body.name.trim() === '') {
      return sendJSON(res, 400, { error: 'Le champ name est obligatoire' });
    }

    // bdl isem ghir - ma nbdloch l id
    users[userIndex].name = body.name.trim();
    sendJSON(res, 200, users[userIndex]); // rje3 user men b3d tbdil
  } catch (e) {
    sendJSON(res, 400, { error: e.message });
  }
};

// ============================================
// DELETE /users/:id - sup user
// ============================================
const deleteUser = (req, res, id) => {
  const userIndex = users.findIndex((u) => u.id === id);
  if (userIndex === -1) return sendJSON(res, 404, { error: 'Utilisateur non trouvé' });

  // splice = 7yed element mn liste
  // (userIndex, 1) = ibda mn had position u 7yed 1 element
  users.splice(userIndex, 1);
  sendJSON(res, 200, { message: 'Utilisateur supprimé' });
};

// ============================================
// export - bach les autres fichiers ystazmo
// ============================================
module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  sendJSON, // export bach walletController u transactionController ystazmoha
  getBody,  // export bach les autres controllers ystazmoha
};