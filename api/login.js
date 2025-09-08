let tempUsers = [{ username: "atchu", password: "123" }];

export default function handler(req, res) {
  if (req.method === "POST") {
    const { username, password } = req.body;
    const user = tempUsers.find(
      (u) => u.username === username && u.password === password
    );
    res.status(200).json(user ? true : false);
  } else {
    res.status(405).end(); // Method Not Allowed
  }
}
