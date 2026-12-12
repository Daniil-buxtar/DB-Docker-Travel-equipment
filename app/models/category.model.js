module.exports = (sequelize, DataTypes) =>
  sequelize.define(
    "Category",
    {
      IdCategory: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
      },
      Name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
      },
      IdBaseCategory: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      Description: {
        type: DataTypes.STRING(256),
        allowNull: true,
      },
    },
    { tableName: "Category", timestamps: false },
  );
