module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    "Employee",
    {
      IdEmployee: { type: DataTypes.INTEGER, primaryKey: true, allowNull: false },
      FullName: { type: DataTypes.STRING(50), allowNull: false },
      JobTitle: { type: DataTypes.STRING(50), allowNull: false },
    },
    { tableName: "Employee", timestamps: false },
  );
