module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    "Equipment",
    {
      IdEquipment: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
      Article: { type: DataTypes.STRING(40), allowNull: false, unique: true },
      Title: { type: DataTypes.STRING(150), allowNull: false },
      IdCategory: { type: DataTypes.INTEGER, allowNull: false },
      Manufacturer: { type: DataTypes.STRING(50), allowNull: false },
      Description: { type: DataTypes.STRING(256), allowNull: true },
    },
    { tableName: "Equipment", timestamps: false },
  );
