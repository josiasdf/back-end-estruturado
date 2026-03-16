const { DataTypes } = require("sequelize");
const sequelize = require("../config/database"); // Ajuste o caminho conforme sua pasta

const Usuario = sequelize.define("Usuario", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  nome: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
  },
  senha: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  aceitou_termos: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
  criado_em: {
    type: DataTypes.DATE,
    field: "criado_em", // Nome exato no Postgres
  }
}, {
  tableName: "usuarios",
  timestamps: false, // Usamos o criado_em manual do banco
});

module.exports = Usuario;