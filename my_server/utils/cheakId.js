exports.cheakId = async (model, id, errorMassage) => {
  const found = await model.findById(id);
  if (!found) {
    throw new Error(errorMassage);
  }
};
