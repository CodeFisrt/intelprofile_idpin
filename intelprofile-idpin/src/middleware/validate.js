const Joi = require('joi');
const { error } = require('../utils/response');

const validate = (schema, property = 'body') => (req, res, next) => {
  const { value, error: err } = schema.validate(req[property], { abortEarly: false });
  if (err) {
    const message = err.details.map((d) => d.message).join('; ');
    return error(res, message, 400);
  }
  req[property] = value;
  next();
};

module.exports = validate;
