// jib les controllers
const { getAllUsers, getUserById, createUser, updateUser, deleteUser, sendJSON } = require('../controllers/userController');
const { getAllWallets, getWalletById, createWallet, updateWallet, deleteWallet } = require('../controllers/walletController');
const { deposit, withdraw, getTransactionsByWallet } = require('../controllers/transactionController');

const 
router = (req, res) => {
  // jib method (GET/POST/PUT/DELETE) u url (/users/123)
 // const { method, url } = req;
 console.log(req);
 
  const method=req.method;
  const url=req.url
  console.log(method,url);
  

  // '/users/123'= => ['users',"123"]
  //[users,123]
  

  const urlParts = url.split('/').filter((part) => part !== '');
  

  // ============================================
  // ROUTES USERS
  // ============================================

  // GET /users
  if (method === 'GET' && urlParts.length === 1 && urlParts[0] === 'users') {
    return getAllUsers(req, res);
  }

  // GET /users/:id
  if (method === 'GET' && urlParts.length === 2 && urlParts[0] === 'users') {
    return getUserById(req, res, urlParts[1]);
  }

  // POST /users
  if (method === 'POST' && urlParts.length === 1 && urlParts[0] === 'users') {
    return createUser(req, res);
  }

  // PUT /users/:id
  if (method === 'PUT' && urlParts.length === 2 && urlParts[0] === 'users') {
    return updateUser(req, res, urlParts[1]);
  }

  // DELETE /users/:id
  if (method === 'DELETE' && urlParts.length === 2 && urlParts[0] === 'users') {
    return deleteUser(req, res, urlParts[1]);
  }

  // ============================================
  // ROUTES WALLETS
  // ============================================

  // GET /wallets
  if (method === 'GET' && urlParts.length === 1 && urlParts[0] === 'wallets') {
    return getAllWallets(req, res);
  }

  // GET /wallets/:id
  if (method === 'GET' && urlParts.length === 2 && urlParts[0] === 'wallets') {
    return getWalletById(req, res, urlParts[1]);
  }

  // POST /wallets
  if (method === 'POST' && urlParts.length === 1 && urlParts[0] === 'wallets') {
    return createWallet(req, res);
  }

  // PUT /wallets/:id
  if (method === 'PUT' && urlParts.length === 2 && urlParts[0] === 'wallets') {
    return updateWallet(req, res, urlParts[1]);
  }

  // DELETE /wallets/:id
  if (method === 'DELETE' && urlParts.length === 2 && urlParts[0] === 'wallets') {
    return deleteWallet(req, res, urlParts[1]);
  }

  // ============================================
  // ROUTES TRANSACTIONS
  // ============================================

  // POST /wallets/:id/deposit
  if (method === 'POST' && urlParts.length === 3 && urlParts[0] === 'wallets' && urlParts[2] === 'deposit') {
    return deposit(req, res, urlParts[1]);
  }

  // POST /wallets/:id/withdraw
  if (method === 'POST' && urlParts.length === 3 && urlParts[0] === 'wallets' && urlParts[2] === 'withdraw') {
    return withdraw(req, res, urlParts[1]);
  }

  // GET /wallets/:id/transactions
  if (method === 'GET' && urlParts.length === 3 && urlParts[0] === 'wallets' && urlParts[2] === 'transactions') {
    return getTransactionsByWallet(req, res, urlParts[1]);
  }

  // 404 - route ma kaynach
  sendJSON(res, 404, { error: 'Route non trouvée' });
};

module.exports = router;




