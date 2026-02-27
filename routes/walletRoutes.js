// جيب express
const express = require('express');

// router = express Router
const router = express.Router();

// جيب les fonctions من walletController
const {
  getAllWallets,
  getWalletById,
  createWallet,
  updateWallet,
  deleteWallet,
} = require('../controllers/walletController');

// جيب les fonctions من transactionController
const {
  deposit,
  withdraw,
  getTransactionsByWallet,
} = require('../controllers/transactionController');

// ============================================
// ROUTES WALLETS
// ============================================

// GET /wallets - رجع tous les wallets
router.get('/', getAllWallets);

// GET /wallets/:id - رجع wallet واحد
router.get('/:id', getWalletById);

// POST /wallets - créer wallet جديد
router.post('/', createWallet);

// PUT /wallets/:id - modifier wallet
router.put('/:id', updateWallet);

// DELETE /wallets/:id - حيد wallet
router.delete('/:id', deleteWallet);

// ============================================
// ROUTES TRANSACTIONS
// ============================================

// POST /wallets/:id/deposit - دبوزي
router.post('/:id/deposit', deposit);

// POST /wallets/:id/withdraw - سحب
router.post('/:id/withdraw', withdraw);

// GET /wallets/:id/transactions - historique
router.get('/:id/transactions', getTransactionsByWallet);

// export باش server.js يقدر يستعملو
module.exports = router;