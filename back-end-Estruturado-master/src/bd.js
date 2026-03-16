 const { Sequelize, DataTypes } = require("sequelize");

// ============================
// CONEXÃO COM O BANCO
// ============================
const sequelize = new Sequelize("rym_db", "postgres", "2020", {
  host: "localhost",
  dialect: "postgres",
  logging: false, // Evita que o terminal fique cheio de logs de comandos SQL
});

// Teste de conexão (Opcional, pois o server.js já faz, mas bom para debug)
sequelize.authenticate()
  .then(() => {
    console.log("Conexão com o banco de dados realizada com sucesso.");
  })
  .catch((error) => {
    console.error("Erro ao conectar ao banco de dados:", error);
  });

// ============================
// DEFINIÇÃO DO MODELO (USUARIOS)
// ============================
// O nome "TbUsuario" aqui é apenas uma constante no JavaScript para usarmos no código
const Usuario = sequelize.define(
  "Tbonepearce_usuario", // Nome do modelo internamente
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nome: {
      type: DataTypes.STRING(100), // Conforme character varying(100)
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(100), // Conforme character varying(100)
      allowNull: false,
      unique: true,
    },
    senha: {
      type: DataTypes.STRING(255), // Conforme character varying(255)
      allowNull: false,
    },
    aceitou_termos: {
      type: DataTypes.BOOLEAN, // Coluna nova que apareceu na imagem
      allowNull: false,
    },
    criado_em: {
      type: DataTypes.DATE,
      defaultValue: Sequelize.NOW,
      field: "criado_em", // <--- Mude de "createdat" para "criado_em" para bater com a imagem
    },
  },
  {
    tableName: "usuarios",
    timestamps: false,
  }
);
// ============================
// EXPORTAÇÃO
// ============================
module.exports = {
  sequelize
};