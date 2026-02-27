// جيب les données من data
const wallets = require('../data/wallets');
const transactions = require('../data/transcations');


// ============================================
// POST /wallets/:id/deposit - دبوزي
// ============================================
const deposit = (req, res) => {
  // جيب amount من body
  const { amount } = req.body;

  // قاعدة métier: montant خاصو يكون strictement positif
  if (!amount || typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: 'Montant doit être strictement positif' });
  }

  // search wallet b id لي جا f url
  const wallet = wallets.find((w) => w.id === req.params.id);
  if (!wallet) {
    return res.status(404).json({ error: 'Portefeuille non trouvé' });
  }

  // زيد montant f sold
  wallet.sold += amount;

  // سجل transaction f historique
  const transaction = {
    id: Date.now().toString(),  // id unique أوتوماتيك
    wallet_id: req.params.id,   // id ديال wallet
    type: 'deposit',            // نوع العملية
    amount,                     // المبلغ
    sold_after: wallet.sold,    // sold من بعد
    date: new Date().toISOString(), // تاريخ و وقت
  };
  transactions.push(transaction); // زيد f historique

  res.status(200).json({
    message: `Dépôt de ${amount} DH effectué`,
    wallet,
    transaction,
  });
};

// ============================================
// POST /wallets/:id/withdraw - سحب
// ============================================
const withdraw = (req, res) => {
  const { amount } = req.body;

  // قاعدة métier: montant خاصو يكون strictement positif
  if (!amount || typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: 'Montant doit être strictement positif' });
  }

  const wallet = wallets.find((w) => w.id === req.params.id);
  if (!wallet) {
    return res.status(404).json({ error: 'Portefeuille non trouvé' });
  }

  // قاعدة métier: sold ناقص - رفض السحب
  if (wallet.sold < amount) {
    return res.status(400).json({
      error: 'Solde insuffisant',
      sold_actuel: wallet.sold, // عرض sold الحالي
    });
  }

  // حيد montant من sold
  wallet.sold -= amount;

  // سجل transaction
  const transaction = {
    id: Date.now().toString(),
    wallet_id: req.params.id,
    type: 'withdraw',           // نوع العملية
    amount,
    sold_after: wallet.sold,
    date: new Date().toISOString(),
  };
  transactions.push(transaction);

  res.status(200).json({
    message: `Retrait de ${amount} DH effectué`,
    wallet,
    transaction,
  });
};

// ============================================
// GET /wallets/:id/transactions - historique
// ============================================
const getTransactionsByWallet = (req, res) => {
  // search wallet b id
  const wallet = wallets.find((w) => w.id === req.params.id);
  if (!wallet) {
    return res.status(404).json({ error: 'Portefeuille non trouvé' });
  }

  // filter - رجع غير transactions ديال had wallet
  const walletTransactions = transactions.filter(
    (t) => t.wallet_id === req.params.id
  );

  res.status(200).json(walletTransactions);
};

// export باش routes تقدر تستعملهم
module.exports = { deposit, withdraw, getTransactionsByWallet };