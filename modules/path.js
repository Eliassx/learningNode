const path = require("path");

console.log(path.basename(__filename)); // Nome do Arquivo
console.log(path.dirname(__filename)); // Nome do Diretório
console.log(path.extname(__filename)); // Extensão do Arquivo
console.log(path.parse(__filename)); // Objeto Path
console.log(path.join(__filename)); // Juntar caminhos de arquuivos
