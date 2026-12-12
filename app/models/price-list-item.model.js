module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    "PriceListItem",
    {
      IdPriceList: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
      IdEquipment: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
      SalePrice: {
        type: DataTypes.DECIMAL(8, 2),
        allowNull: true,
        validate: { min: 0.01 },
      },
      RentPrice: {
        type: DataTypes.DECIMAL(8, 2),
        allowNull: true,
        validate: { min: 0.01 },
      },
    },
    {
      tableName: "PriceListItem",
      timestamps: false,
      validate: {
        hasAtLeastOnePrice() {
          if (this.SalePrice == null && this.RentPrice == null) {
            throw new Error("Укажите цену продажи, аренды или обе цены.");
          }
        },
      },
    },
  );
