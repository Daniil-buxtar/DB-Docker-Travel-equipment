module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    "OrderItem",
    {
      IdOrder: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
      IdEquipment: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
      Qty: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
    },
    { tableName: "OrderItem", timestamps: false },
  );
