const wallets = require("../data/wallets"); // jib liste wallets
const transactions = require("../data/transcations"); // jib liste transactions
const fs = require("fs"); // module natif - bach nsavewi f fichier
const path = require("path"); // module natif - bach ndirow path sahi7
const { sendJSON, getBody } = require("./userController"); // reuse helpers

// Helper: save transactions f fichier JSON (bonus)
const saveToFile = () => {
  const filePath = path.join(__dirname, "../data/transactions_history.json");
  fs.writeFileSync(filePath, JSON.stringify(transactions, null, 2));
};

// POST /wallets/:id/deposit - déposer un montant
const deposit = async (req, res, walletId) => {
  try {
    const body = await getBody(req);
    const { amount } = body;

    // règle métier: montant strictement positif
    if (!amount || typeof amount !== "number" || amount <= 0) {
      return sendJSON(res, 400, {
        error: "Le montant doit être strictement positif",
      });
    }

    // chercher le wallet
    const wallet = wallets.find((w) => w.id === walletId);
    if (!wallet)
      return sendJSON(res, 404, { error: "Portefeuille non trouvé" });

    // zid l montant f sold
    wallet.sold += amount;

    // enregistrer la transaction (bonus historique)
    const transaction = {
      id: Date.now().toString(),
      wallet_id: walletId,
      type: "deposit", // naw3 l opération
      amount, // l montant
      sold_after: wallet.sold, // sold men b3d
      date: new Date().toISOString(), // date u wa9t
    };
    transactions.push(transaction);
    saveToFile(); // save f fichier JSON

    sendJSON(res, 200, {
      message: `Dépôt de ${amount} DH effectué`,
      wallet,
      transaction,
    });
  } catch (e) {
    sendJSON(res, 400, { error: e.message });
  }
};

// POST /wallets/:id/withdraw - retirer un montant
const withdraw = async (req, res, walletId) => {
  try {
    const body = await getBody(req);
    const { amount } = body;

    // règle métier: montant strictement positif
    if (!amount || typeof amount !== "number" || amount <= 0) {
      return sendJSON(res, 400, {
        error: "Le montant doit être strictement positif",
      });
    }

    const wallet = wallets.find((w) => w.id === walletId);
    if (!wallet)
      return sendJSON(res, 404, { error: "Portefeuille non trouvé" });

    // règle métier: sold insuffisant
    if (wallet.sold < amount) {
      return sendJSON(res, 400, {
        error: "Solde insuffisant",
        sold_actuel: wallet.sold,
        montant_demandé: amount,
      });
    }

    // 7yet l montant mn sold
    wallet.sold -= amount;

    // enregistrer la transaction
    const transaction = {
      id: Date.now().toString(),
      wallet_id: walletId,
      type: "withdraw",
      amount,
      sold_after: wallet.sold,
      date: new Date().toISOString(),
    };
    transactions.push(transaction);
    saveToFile();

    sendJSON(res, 200, {
      message: `Retrait de ${amount} DH effectué`,
      wallet,
      transaction,
    });
  } catch (e) {
    sendJSON(res, 400, { error: e.message });
  }
};

// GET /wallets/:id/transactions - historique
const getTransactionsByWallet = (req, res, walletId) => {
  const wallet = wallets.find((w) => w.id === walletId);
  if (!wallet) return sendJSON(res, 404, { error: "Portefeuille non trouvé" });

  // filter transactions dial had wallet ghir
  const walletTransactions = transactions.filter(
    (t) => t.wallet_id === walletId,
  );
  sendJSON(res, 200, walletTransactions);
};

module.exports = { deposit, withdraw, getTransactionsByWallet };
