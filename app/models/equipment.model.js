module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    "Equipment",
    {
      name: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      category: {
        type: DataTypes.STRING(80),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      weightGrams: {
        type: DataTypes.INTEGER,
        field: "weight_grams",
        allowNull: true,
        validate: { min: 0 },
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        validate: { min: 0 },
      },
      condition: {
        type: DataTypes.STRING(30),
        allowNull: false,
        defaultValue: "good",
        validate: {
          isIn: [["new", "good", "worn", "needs_repair", "retired"]],
        },
      },
    },
    {
      tableName: "equipment",
    },
  );
};
