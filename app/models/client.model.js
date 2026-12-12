module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    "Client",
    {
      IdClient: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
      FullName: { type: DataTypes.STRING(50), allowNull: false },
      Phone: { type: DataTypes.STRING(40), allowNull: false },
    },
    { tableName: "Client", timestamps: false },
  );
