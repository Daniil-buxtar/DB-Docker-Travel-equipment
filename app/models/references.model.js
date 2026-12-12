module.exports = (db) => {
  // Категория может содержать подкатегории; у подкатегории один родитель.
  db.Category.hasMany(db.Category, {
    as: "Subcategories",
    foreignKey: "IdBaseCategory",
    onDelete: "CASCADE",
  });
  db.Category.belongsTo(db.Category, {
    as: "BaseCategory",
    foreignKey: "IdBaseCategory",
    onDelete: "CASCADE",
  });

  // Одна категория содержит много моделей снаряжения.
  db.Category.hasMany(db.Equipment, {
    foreignKey: "IdCategory",
    onDelete: "RESTRICT",
  });
  db.Equipment.belongsTo(db.Category, {
    foreignKey: "IdCategory",
    onDelete: "RESTRICT",
  });

  // Снаряжение и прайс-листы связаны многие-ко-многим через PriceListItem.
  db.PriceList.belongsToMany(db.Equipment, {
    through: db.PriceListItem,
    foreignKey: "IdPriceList",
    otherKey: "IdEquipment",
  });
  db.Equipment.belongsToMany(db.PriceList, {
    through: db.PriceListItem,
    foreignKey: "IdEquipment",
    otherKey: "IdPriceList",
  });

  // Каждый заказ ссылается на один прайс-лист, одного клиента и сотрудника.
  db.CustomerOrder.belongsTo(db.PriceList, {
    foreignKey: "IdPriceList",
    onDelete: "RESTRICT",
  });
  db.PriceList.hasMany(db.CustomerOrder, {
    foreignKey: "IdPriceList",
    onDelete: "RESTRICT",
  });
  db.Client.hasMany(db.CustomerOrder, {
    foreignKey: "IdClient",
    onDelete: "RESTRICT",
  });
  db.CustomerOrder.belongsTo(db.Client, {
    foreignKey: "IdClient",
    onDelete: "RESTRICT",
  });
  db.Employee.hasMany(db.CustomerOrder, {
    foreignKey: "IdEmployee",
    onDelete: "RESTRICT",
  });
  db.CustomerOrder.belongsTo(db.Employee, {
    foreignKey: "IdEmployee",
    onDelete: "RESTRICT",
  });

  // Заказы и снаряжение связаны многие-ко-многим через OrderItem.
  db.CustomerOrder.belongsToMany(db.Equipment, {
    through: db.OrderItem,
    foreignKey: "IdOrder",
    otherKey: "IdEquipment",
  });
  db.Equipment.belongsToMany(db.CustomerOrder, {
    through: db.OrderItem,
    foreignKey: "IdEquipment",
    otherKey: "IdOrder",
  });
};
