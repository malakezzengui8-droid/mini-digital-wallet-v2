// جيب express - framework لي غادي نستعملو
const express = require("express");

// جيب les routes
const userRoutes = require("./routes/userRoutes");
const walletRoutes = require("./routes/walletRoutes");

// جيب middleware
const { errorHandler } = require("./middleware/errorHandler");

// créer application express
const app = express();

// ============================================
// MIDDLEWARES
// ============================================

// كيفهم JSON لي جا f body ديال request
// بلاه ما تقدرش تقرا req.body
app.use(express.json());

// ============================================
// ROUTES
// ============================================

// كل request تبدا b /users → تمشي l userRoutes
app.use("/users", userRoutes);

// كل request تبدا b /wallets → تمشي l walletRoutes
app.use("/wallets", walletRoutes);

// ============================================
// ERROR HANDLER
// ============================================

// خاصو يكون f l akhir دايما
app.use(errorHandler);

// ============================================
// START SERVER
// ============================================

const PORT = 3000;
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});

// open gitbash ;
// 1 --> git add .
// 2 --> git commit -m "comment"
// 3 --> git push

// nodemon --> katkhli lina server dema khedma bach machi kola ndiro node server.js


