const http = require("http");
const port = 8080;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "content-type": "index.html" }); // Status do Servidor e o Header da resposta: Conteúdo Dela (tipo do arquivo)
    res.end("<h1>Home page</h1>"); // Mostrar a mensagem pro usuario
  }

  if (req.url === "/users") {
    const users = [
      {
        name: "Guilherme",
        email: "guilherme@email.com",
      },
      {
        name: "Elias",
        email: "elias@email.com",
      },
      {
        name: "Monteiro",
        email: "monteiro@email.com",
      },
      {
        name: "Santos",
        email: "santos@email.com",
      },
    ];

    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(users));
  }
});

server.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
