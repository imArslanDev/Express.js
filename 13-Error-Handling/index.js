import express from "express";

const app = express();
const PORT = 3000;

// REASON: Incoming JSON request bodies ko parse karne ke liye taake req.body readable ho.
app.use(express.json());


// ============================================================================
// SECTION 1: PROCESS-LEVEL ERROR LISTENERS (Node.js Safety Net)
// ============================================================================
// DEFINITION: Yeh Express ke nahi balke Node.js ke global event listeners hain.
// REASON: Agar koi error Express routes ke bahar aaye (jaise database connection
// fail hona, ya kisi function me try/catch bhool jana), to app silently hang na ho.

/**
 * 1A. uncaughtException
 * DEFINITION: Aisa Synchronous (line-by-line) error jo kisi bhi try/catch me nahi pakra gaya.
 * REASON: Jab unhandled sync error aata hai, to Node.js ki memory/state corrupt ho sakti hai.
 * Isliye error log karke process.exit(1) se app ko safely band karna zaroori hota hai
 * (Production me PM2/Docker app ko automatically restart kar deta hai).
 */
process.on("uncaughtException", (err) => {
  console.error("CRITICAL: Uncaught Exception (Sync Error outside try/catch)");
  console.error("Message:", err.message);
  console.error("Stack:", err.stack);
  process.exit(1); // 1 ka matlab hai app error ki wajah se exit hui hai
});

/**
 * 1B. unhandledRejection
 * DEFINITION: Aisa Asynchronous Promise jo reject ho gaya ho, lekin us par .catch()
 * ya try/catch na lagaya gaya ho.
 * REASON: Unhandled promise rejections memory leaks aur unpredictable behavior paida
 * karti hain. Ise log karke exit karna best practice hai.
 */
process.on("unhandledRejection", (reason) => {
  console.error("CRITICAL: Unhandled Promise Rejection (Async Error without catch)");
  console.error("Reason:", reason);
  process.exit(1);
});


// ============================================================================
// SECTION 2: ROUTES (Synchronous vs Asynchronous Error Handling)
// ============================================================================

app.get("/", (req, res) => {
  // REASON: Request successful rahi, isliye 200 (OK) status code ke saath response bheja.
  res.status(200).send("Hello Express! Error Handling Guide Ready.");
});

/**
 * 2A. SYNCHRONOUS ERROR ROUTE
 * DEFINITION: Synchronous code wo hota hai jo turant line-by-line execute hota hai
 * (jisme await, Promises, ya callbacks nahi hote).
 *
 * REASON FOR try/catch + next(error):
 * - Express 4/5 synchronous throw ko khud bhi pakad leta hai, LEKIN try/catch use
 *   karna ek consistent standard (SOP) banata hai jo sync aur async dono me chalta hai.
 * - Jab hum `next(error)` me koi argument (error) pass karte hain, to Express baaki
 *   saare normal middlewares ko skip karke seedha Global Error Middleware par chala jata hai.
 */
app.get("/sync-error", (req, res, next) => {
  try {
    // IMPORTANT: JavaScript me built-in constructor capital 'E' se `Error` hota hai (`error` nahi).
    // REASON: Clear message likha taake developer ko pata chale error kis route/kaam me aaya.
    throw new Error("Database query builder failed in /sync-error route");
  } catch (error) {
    // REASON: Error ko yahan handle karne ke bajaye Central Error Middleware ko forward kiya.
    next(error);
  }
});

/**
 * 2B. ASYNCHRONOUS ERROR ROUTE
 * DEFINITION: Asynchronous code wo hota hai jo waqt leta hai (jaise DB calls, API fetch,
 * file read) aur Promises / async-await use karta hai.
 *
 * REASON FOR try/catch + next(error):
 * - Purane Express versions (Express 4) me agar async function ke andar error aaye
 *   aur try/catch na ho, to Express use nahi pakad paata aur server crash ho jata hai.
 * - Isliye async/await me try/catch lagakar error ko `next(error)` me bhejna lazmi hai.
 */
app.get("/async-error", async (req, res, next) => {
  try {
    // Simulate kar rahe hain ke koi async operation (jaise DB fetch) fail ho gaya
    await Promise.reject(new Error("Failed to fetch user data from external API"));
  } catch (error) {
    // REASON: Rejected promise ka error pakar kar Global Error Middleware ko bheja.
    next(error);
  }
});


// ============================================================================
// SECTION 3: GLOBAL ERROR HANDLING MIDDLEWARE (Central Control Room)
// ============================================================================
/**
 * DEFINITION: Yeh Express ka special middleware hai jo poori application ke saare
 * errors ko ek hi jagah handle karta hai.
 *
 * 3 GOLDEN RULES (Revision ke liye yaad rakhein):
 *   Rule 1 (4 Parameters): Isme exactly 4 parameters `(err, req, res, next)` hone chahiye.
 *          Agar aap `next` hata kar 3 parameters kar denge, to Express ise normal
 *          middleware samjhega aur error handler ke taur par nahi chalayega.
 *   Rule 2 (Placement): Ise hamesha saare routes (`app.get`, `app.post`, etc.) ke
 *          NEECHE likha jata hai, kyunki Express top-to-bottom chalta hai.
 *   Rule 3 (Valid Status Code): Har error ke saath sahi HTTP status code bhejna
 *          zaroori hai (e.g., 400 Bad Request, 404 Not Found, 500 Server Error) taake
 *          frontend/client ko pata chale galti user ki hai ya server ki.
 */
app.use((err, req, res, next) => {
  // REASON: Agar error object me custom statusCode set hai to wo use karein, warna default 500.
  const statusCode = err.statusCode || 500;

  // 1. DEVELOPER LOGS (Console me detail dikhane ke liye)
  // REASON: err.message batata hai ke kya hua, aur err.stack batata hai ke kis file
  // aur kis line number par error aaya.
  console.error("--- ERROR LOGGED ---");
  console.error("Message:", err.message);
  console.error("Stack Trace:", err.stack);

  // 2. CLIENT RESPONSE (User/Frontend ko bhejne ke liye)
  // REASON: Client ko kabhi bhi poora `err.stack` nahi bhejna chahiye (security risk),
  // sirf clean JSON structure aur valid HTTP status code bhejte hain.
  res.status(statusCode).json({
    success: false,
    status: statusCode,
    message: err.message || "Internal Server Error",
  });
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
