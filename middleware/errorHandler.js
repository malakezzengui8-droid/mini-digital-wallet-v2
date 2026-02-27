// ============================================
// ERROR HANDLER - كيمسك كل erreur f projet
// ============================================

// 4 paramètres دايما f error handler ديال express
// err = l erreur, req = request, res = response, next = suivant
const errorHandler = (err, req, res, next) => {
  // afficher l erreur f terminal باش تشوف أشنو وقع
  console.error(err.message);

  // رجع erreur f JSON - 500 = erreur serveur
  res.status(500).json({
    error: err.message || "Erreur serveur",
  });
};

const handleInputError = (req, res, next) => {
  console.log("i am from middleware handleInputError");
  console.log(req.body);

  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    // 400 = Bad Request - les données ناقصين
    return res.status(400).json({ error: "name, email, phone obligatoires" });
  }

  next();
};

const testError = () => {
  console.log("testing error function");
};

// export باش server.js يقدر يستعملو
module.exports = {
  errorHandler,
  handleInputError,
  testError
};

