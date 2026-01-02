const validateRequest = (schema) => {
  return (req, res, next) => {
    next();
  };
};

module.exports = {
  validateRequest
};
