const fs = require("fs");
const path = require("path");

// Criar uma pasta
/*fs.mkdir(path.join(__dirname, "/test"), (error) => {
  if (error) {
    console.error(error);
  }

  console.log("Pasta criada!");
}); */

// Criar um arquivo
fs.writeFile(path.join(__dirname, "/test", "test.txt"), "hello!", (error) => {
  if (error) {
    return console.error(error);
  }

  console.log("Pasta Criada");

  // Adicionar a um arquivo
  fs.appendFile(
    path.join(__dirname, "/test", "test.txt"),
    "Guilherme",
    (error) => {
      if (error) {
        return console.error(error);
      }

      console.log("Alterado");
    },
  );

  // Ler Arquivo
  fs.readFile(
    path.join(__dirname, "/test", "test.txt"),
    "utf8",
    (error, data) => {
      if (error) {
        return console.error(error);
      }

      console.log(data);
    },
  );
});

fs.writeFile(path.join(__dirname, "json.js"), (error) => {
  if (error) {
    console.error(error);
  }

  console.log("Criado");
});
