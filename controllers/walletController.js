const wallets = require('../data/wallets'); // jib liste wallets
const users = require('../data/users');     // jib liste users (bach n9essu wach kayn)
const { sendJSON, getBody } = require('./userController'); // reuse les helpers

// GET /wallets - rje3 tous les wallets
const getAllWallets = (req, res) => {
  sendJSON(res, 200, wallets);
};

// GET /wallets/:id - rje3 wallet wa7ed
const getWalletById = (req, res, id) => {
  const wallet = wallets.find((w) => w.id === id);
  if (!wallet) return sendJSON(res, 404, { error: 'Portefeuille non trouvé' });
  sendJSON(res, 200, wallet);
};

// POST /wallets - créer wallet jdid
const createWallet = async (req, res) => {
  try {
    const body = await getBody(req);

    // règle métier: user khasso ykon mawjoud
    const user = users.find((u) => u.id === body.user_id);
    if (!user) return sendJSON(res, 404, { error: 'Utilisateur non trouvé' });

    if (!body.name || body.name.trim() === '') {
      return sendJSON(res, 400, { error: 'Le champ name est obligatoire' });
    }

    const newWallet = {
      id: Date.now().toString(),
      user_id: body.user_id,
      name: body.name.trim(),
      sold: 0, // solde initial = 0 DH
    };

    wallets.push(newWallet);
    sendJSON(res, 201, newWallet);
  } catch (e) {
    sendJSON(res, 400, { error: e.message });
  }
};

// PUT /wallets/:id - modifier wallet
const updateWallet = async (req, res, id) => {
  try {
    const body = await getBody(req);
    const walletIndex = wallets.findIndex((w) => w.id === id);
    if (walletIndex === -1) return sendJSON(res, 404, { error: 'Portefeuille non trouvé' });
    if (!body.name || body.name.trim() === '') {
      return sendJSON(res, 400, { error: 'Le champ name est obligatoire' });
    }
    wallets[walletIndex].name = body.name.trim();
    sendJSON(res, 200, wallets[walletIndex]);
  } catch (e) {
    sendJSON(res, 400, { error: e.message });
  }
};

// DELETE /wallets/:id - sup wallet
const deleteWallet = (req, res, id) => {
  const walletIndex = wallets.findIndex((w) => w.id === id);
  if (walletIndex === -1) return sendJSON(res, 404, { error: 'Portefeuille non trouvé' });
  wallets.splice(walletIndex, 1);
  sendJSON(res, 200, { message: 'Portefeuille supprimé' });
};

module.exports = { getAllWallets, getWalletById, createWallet, updateWallet, deleteWallet };