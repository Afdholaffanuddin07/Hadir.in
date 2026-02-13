const ResponseHandler = require("../../response");

const validateRequiredFields = (fields, requiredKeys, res) => {
  const missingFields = requiredKeys.filter(key => !fields[key]);
  console.log('validate field : ',missingFields);
  

  if (missingFields.length > 0) {
    const errorMessage = `Missing required fields: ${missingFields.join(', ')}`;
      return ResponseHandler.error(res, errorMessage, '', 400);
    }

  return { success: true };
};

module.exports = {
  validateRequiredFields
};
