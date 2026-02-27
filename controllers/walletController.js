// جيب les données من data
const wallets = require('../data/wallets');
const users = require('../data/users');

// ============================================
// GET /wallets - رجع tous les wallets
// ============================================
const getAllWallets = (req, res) => {
  // 200 = OK
  res.status(200).json(wallets);
};

// ============================================
// GET /wallets/:id - رجع wallet واحد
// ============================================
const getWalletById = (req, res) => {
  // search wallet b id لي جا f url
  const wallet = wallets.find((w) => w.id === req.params.id);

  // ila ma lgi9ach - 404
  if (!wallet) {
    return res.status(404).json({ error: 'Portefeuille non trouvé' });
  }

  res.status(200).json(wallet);
};

// ============================================
// POST /wallets - créer wallet جديد
// ============================================
const createWallet = (req, res) => {
  const { user_id, name } = req.body;

  // قاعدة métier: user خاصو يكون موجود
  const user = users.find((u) => u.id === user_id);
  if (!user) {
    return res.status(404).json({ error: 'Utilisateur non trouvé' });
  }

  // validation
  if (!name) {
    return res.status(400).json({ error: 'name obligatoire' });
  }

  // créer wallet جديد
  const newWallet = {
    id: Date.now().toString(), // id unique أوتوماتيك
    user_id,
    name,
    sold: 0, // solde initial = 0 دايما
  };

  wallets.push(newWallet); // زيد f liste
  res.status(201).json(newWallet);
};

// ============================================
// PUT /wallets/:id - modifier wallet
// ============================================
const updateWallet = (req, res) => {
  const { name } = req.body;

  const walletIndex = wallets.findIndex((w) => w.id === req.params.id);

  if (walletIndex === -1) {
    return res.status(404).json({ error: 'Portefeuille non trouvé' });
  }

  if (!name) {
    return res.status(400).json({ error: 'name obligatoire' });
  }

  // بدل isem غير - ما تبدلش id و sold
  wallets[walletIndex].name = name;
  res.status(200).json(wallets[walletIndex]);
};

// ============================================
// DELETE /wallets/:id - sup wallet
// ============================================
const deleteWallet = (req, res) => {
  const walletIndex = wallets.findIndex((w) => w.id === req.params.id);

  if (walletIndex === -1) {
    return res.status(404).json({ error: 'Portefeuille non trouvé' });
  }

  // حيد wallet من liste
  wallets.splice(walletIndex, 1);
  res.status(200).json({ message: 'Portefeuille supprimé' });
};

// export باش routes تقدر تستعملهم
module.exports = { getAllWallets, getWalletById, createWallet, updateWallet, deleteWallet };