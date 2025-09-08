let tempUsers = [{ username: "atchu", password: "123" }];

export default function handler(req, res) {
  if (req.method === "POST") {
    const { username, password } = req.body;
    const userExist = tempUsers.some((u) => u.username === username);
    if (userExist) {
      res.status(200).json({ success: false, message: "User already exists" });
    } else {
      tempUsers.push({ username, password });
      res.status(200).json({ success: true, message: "Signup successful" });
    }
  } else {
    res.status(405).end(); // Method Not Allowed
  }
}
