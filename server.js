const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

// 🔹 Change this line:
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname)); // public nahi use kar rahe ho to __dirname rakho
app.use(express.urlencoded({ extended: true }));

// 🔹 Login form se data save karna
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const data = `Username: ${username}, Password: ${password}\n`;

  fs.appendFile("logins.txt", data, (err) => {
    if (err) {
      console.error("Error saving login:", err);
      res.status(500).send("Error saving login");
    } else {
      console.log("New login saved!");
      res.redirect("/thanks.html");
    }
  });
});

app.get("/get-logins", (req, res) => {
  const filePath = path.join(__dirname, "logins.txt");

  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading file:", err);
      return res.status(500).send("Error reading logins file");
    }

    const lines = data.trim().split("\n");
    const formatted = lines
      .map((line) => {
        const match = line.match(/Username:\s*(.*?),\s*Password:\s*(.*)/);
        if (match) {
          const username = match[1];
          const password = match[2];
          return `<tr><td>${username}</td><td>${password}</td></tr>`;
        }
        return "";
      })
      .join("");

    res.send(`
      <html>
        <head>
          <title>Saved Logins</title>
          <style>
            body { font-family: Arial; padding: 20px; background: #f5f5f5; }
            table { border-collapse: collapse; width: 60%; margin: 0 auto; background: white; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: center; }
            th { background-color: #f4f4f4; }
            h2 { text-align: center; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <h2>Saved Logins</h2>
          <table>
            <tr><th>Username</th><th>Password></th></tr>
            ${formatted}
          </table>
        </body>
      </html>
    `);
  });
});

// 🔹 Important: Add this at the end
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
