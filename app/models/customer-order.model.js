module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    "CustomerOrder",
    {
      IdOrder: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
      IdPriceList: { type: DataTypes.INTEGER, allowNull: false },
      IdClient: { type: DataTypes.INTEGER, allowNull: false },
      IdEmployee: { type: DataTypes.INTEGER, allowNull: false },
      OrderType: {
        type: DataTypes.STRING(10),
        allowNull: false,
        validate: { isIn: [["Продажа", "Аренда"]] },
      },
      OrderDate: { type: DataTypes.DATEONLY, allowNull: false },
      IssueTime: { type: DataTypes.TIME, allowNull: false },
      PaymentTime: { type: DataTypes.TIME, allowNull: true },
      ReceiptTime: { type: DataTypes.TIME, allowNull: true },
      ReturnDate: { type: DataTypes.DATEONLY, allowNull: true },
      Discount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
        validate: { min: 0, max: 100 },
      },
    },
    {
      tableName: "CustomerOrder",
      timestamps: false,
      validate: {
        returnDateMatchesOrderType() {
          if (this.OrderType === "Продажа" && this.ReturnDate != null) {
            throw new Error("Для продажи дата возврата не указывается.");
          }
          if (this.OrderType === "Аренда" && this.ReturnDate == null) {
            throw new Error("Для аренды укажите дату возврата.");
          }
          if (
            this.OrderType === "Аренда" &&
            this.ReturnDate < this.OrderDate
          ) {
            throw new Error("Дата возврата не может быть раньше даты заказа.");
          }
        },
        receiptRequiresPayment() {
          if (this.ReceiptTime != null && this.PaymentTime == null) {
            throw new Error("Получение возможно только после оплаты.");
          }
        },
      },
    },
  );
