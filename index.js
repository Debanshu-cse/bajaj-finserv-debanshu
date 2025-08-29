const express = require("express");

const app = express();
app.use(express.json());

// Root route for basic API information
app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Bajaj Finserv REST API - VIT Assignment",
    author: "Debanshu Priyadarshan Prusty",
    endpoints: {
      "GET /bfhl": "Check API status and get basic info",
      "POST /bfhl": "Process data array and return categorized results"
    },
    usage: "Send POST request to /bfhl with JSON body: {'data': ['a', '1', '2', '$']}"
  });
});

// ====== YOUR DETAILS ======
const FULL_NAME = "debanshu priyadarshan prusty"; 
const DOB = "12092004";
const EMAIL = "priyadarshan.prusty2022@vitstudent.ac.in";
const ROLL_NUMBER = "22BCE2181";      
// ==========================

// Alternating caps on reversed string (Upper, lower, Upper, ...)
function altCapsReverse(str) {
  const rev = str.split("").reverse().join("");
  let out = "";
  for (let i = 0; i < rev.length; i++) {
    out += i % 2 === 0 ? rev[i].toUpperCase() : rev[i].toLowerCase();
  }
  return out;
}

// GET route for health check and basic info
app.get("/bfhl", (req, res) => {
  return res.status(200).json({
    operation_code: 1,
    message: "API is running successfully",
    user_id: `${FULL_NAME.toLowerCase().replace(/\s+/g, "_")}_${DOB}`,
    email: EMAIL,
    roll_number: ROLL_NUMBER,
    endpoint: "/bfhl",
    method: "POST",
    description: "Send POST request with 'data' array to process the input"
  });
});

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body || {};
    if (!Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Invalid input: data must be an array of strings" });
    }

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sumNum = 0;
    let concatAlphaRaw = "";

    for (const item of data) {
      // enforce string input per spec examples
      const s = typeof item === "string" ? item : String(item);

      if (/^-?\d+$/.test(s)) {
        const n = parseInt(s, 10);
        (Math.abs(n) % 2 === 0 ? even_numbers : odd_numbers).push(s); // keep as strings
        sumNum += n;
      } else if (/^[a-zA-Z]+$/.test(s)) {
        alphabets.push(s.toUpperCase());
        concatAlphaRaw += s; // original case; we control case in alt function
      } else {
        special_characters.push(s);
      }
    }

    return res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME.toLowerCase().replace(/\s+/g, "_")}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sumNum),                // sum as string
      concat_string: altCapsReverse(concatAlphaRaw),
    });
  } catch (e) {
    return res.status(500).json({ is_success: false, message: "Server error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
