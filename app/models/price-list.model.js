module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    "PriceList",
    {
      IdPriceList: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
      Kind: { type: DataTypes.STRING(50), allowNull: false },
      PLDate: { type: DataTypes.DATEONLY, allowNull: false },
    },
    { tableName: "PriceList", timestamps: false },
  );
