const express = require("express");
const UserModel = require("../src/models/userModel");

const app = express();
const PORT = 8080;

// app.use("view engine", ""); -> Qual frameWork ou biblioteca ele vai usar como interface do usuário
// app.use("views", "src/views"); -> Onde está localizada a interface do usuário
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200);
  res.send("<h1>Home page</h1>");
  res.end();
});

// Criar
app.post("/users", async (req, res) => {
  try {
    const user = await UserModel.create(req.body);
    res.status(200).json(user);
  } catch (error) {
    res.send(500).send(error.mesage);
  }

  res.end();
});

// Mostrar
app.get("/users", async (req, res) => {
  try {
    const user = await UserModel.find({});
    // res.render('nomeDoArquivo') -> Renderzar a página
    res.status(200).json(user);
  } catch (error) {
    res.status(500).send(error.mesage);
  }

  res.end();
});

// Buscar por ID
app.get("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await UserModel.findById(id);

    res.status(200).json(user);
  } catch (error) {
    return res.status(500).send(error.mesage);
  }
});

// Atualizar
app.patch("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await UserModel.findByIdAndUpdate(id, req.body, { new: true });

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).send(error.mesage);
  }
});

// Deletar
app.delete("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await UserModel.findByIdAndDelete(id);

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).send(error.mesage);
  }
});

app.listen(PORT, (error) => {
  error ? console.error(error) : console.log("Server ON ✅");
});
