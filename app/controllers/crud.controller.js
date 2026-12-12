function pick(source, allowedFields) {
  return Object.fromEntries(
    allowedFields
      .filter((field) => Object.prototype.hasOwnProperty.call(source, field))
      .map((field) => [field, source[field]]),
  );
}

function sendError(res, error) {
  let status = 500;
  if (error.name === "SequelizeValidationError") status = 400;
  if (
    error.name === "SequelizeUniqueConstraintError" ||
    error.name === "SequelizeForeignKeyConstraintError"
  ) {
    status = 409;
  }

  res.status(status).json({ message: error.message });
}

module.exports = (model, primaryKeys, fields) => {
  const whereFromParams = (params) =>
    Object.fromEntries(primaryKeys.map((key) => [key, params[key]]));

  return {
    create: async (req, res) => {
      try {
        const record = await model.create(pick(req.body, fields));
        res.status(201).json(record);
      } catch (error) {
        sendError(res, error);
      }
    },

    findAll: async (req, res) => {
      try {
        const filters = pick(req.query, fields);
        const records = await model.findAll({ where: filters });
        res.json(records);
      } catch (error) {
        sendError(res, error);
      }
    },

    findOne: async (req, res) => {
      try {
        const record = await model.findOne({ where: whereFromParams(req.params) });
        if (!record) {
          return res.status(404).json({ message: "Запись не найдена." });
        }
        res.json(record);
      } catch (error) {
        sendError(res, error);
      }
    },

    update: async (req, res) => {
      try {
        const record = await model.findOne({ where: whereFromParams(req.params) });
        if (!record) {
          return res.status(404).json({ message: "Запись не найдена." });
        }

        const editableFields = fields.filter((field) => !primaryKeys.includes(field));
        const changes = pick(req.body, editableFields);
        if (Object.keys(changes).length === 0) {
          return res.status(400).json({ message: "Нет полей для обновления." });
        }

        await record.update(changes);
        res.json(record);
      } catch (error) {
        sendError(res, error);
      }
    },

    delete: async (req, res) => {
      try {
        const deletedCount = await model.destroy({
          where: whereFromParams(req.params),
        });
        if (deletedCount === 0) {
          return res.status(404).json({ message: "Запись не найдена." });
        }
        res.json({ message: "Запись удалена." });
      } catch (error) {
        sendError(res, error);
      }
    },

    deleteAll: async (req, res) => {
      if (req.query.confirm !== "true") {
        return res.status(400).json({
          message: "Для удаления всех записей добавьте параметр ?confirm=true.",
        });
      }

      try {
        const deletedCount = await model.destroy({ where: {} });
        res.json({ message: "Записи удалены.", deletedCount });
      } catch (error) {
        sendError(res, error);
      }
    },
  };
};
