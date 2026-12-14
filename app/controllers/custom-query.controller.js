const db = require("../models");
const { QueryTypes } = db.Sequelize;

function sendQueryError(res, error) {
  console.error("Custom database query failed:", error.message);
  res.status(500).json({ message: "Не удалось выполнить запрос к базе данных." });
}

async function findMappedRows(model, sql, id) {
  return db.sequelize.query(sql, {
    model,
    mapToModel: true,
    replacements: { id },
    type: QueryTypes.SELECT,
  });
}

exports.getCategoryNameByEquipmentId = async (req, res) => {
  try {
    const rows = await db.sequelize.query(
      `SELECT c.name AS "Name"
       FROM "Equipment" AS e
       JOIN "Category" AS c ON c.id_category = e.id_category
       WHERE e.id_equipment = :id`,
      {
        replacements: { id: req.params.IdEquipment },
        type: QueryTypes.SELECT,
      },
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Снаряжение или его категория не найдены." });
    }
    res.json({ Name: rows[0].Name });
  } catch (error) {
    sendQueryError(res, error);
  }
};

exports.getCategoryByEquipmentId = async (req, res) => {
  try {
    const rows = await findMappedRows(
      db.Category,
      `SELECT c.*
       FROM "Equipment" AS e
       JOIN "Category" AS c ON c.id_category = e.id_category
       WHERE e.id_equipment = :id`,
      req.params.IdEquipment,
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Снаряжение или его категория не найдены." });
    }
    res.json(rows[0]);
  } catch (error) {
    sendQueryError(res, error);
  }
};

exports.findEquipmentByCategory = async (req, res) => {
  try {
    const rows = await findMappedRows(
      db.Equipment,
      `SELECT e.* FROM "Equipment" AS e WHERE e.id_category = :id`,
      req.params.IdCategory,
    );
    res.json(rows);
  } catch (error) {
    sendQueryError(res, error);
  }
};

exports.findPriceItemsByEquipment = async (req, res) => {
  try {
    const rows = await findMappedRows(
      db.PriceListItem,
      `SELECT p.* FROM "PriceListItem" AS p WHERE p.id_equipment = :id`,
      req.params.IdEquipment,
    );
    res.json(rows);
  } catch (error) {
    sendQueryError(res, error);
  }
};

exports.findOrdersByClient = async (req, res) => {
  try {
    const rows = await findMappedRows(
      db.CustomerOrder,
      `SELECT o.* FROM "CustomerOrder" AS o WHERE o.id_client = :id`,
      req.params.IdClient,
    );
    res.json(rows);
  } catch (error) {
    sendQueryError(res, error);
  }
};

exports.findOrderItemsByOrder = async (req, res) => {
  try {
    const rows = await findMappedRows(
      db.OrderItem,
      `SELECT i.* FROM "OrderItem" AS i WHERE i.id_order = :id`,
      req.params.IdOrder,
    );
    res.json(rows);
  } catch (error) {
    sendQueryError(res, error);
  }
};

exports.findPriceItemsByPriceList = async (req, res) => {
  try {
    const rows = await findMappedRows(
      db.PriceListItem,
      `SELECT p.* FROM "PriceListItem" AS p WHERE p.id_price_list = :id`,
      req.params.IdPriceList,
    );
    res.json(rows);
  } catch (error) {
    sendQueryError(res, error);
  }
};
