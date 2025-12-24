exports.getUserName = (req, res, next) => {
  console.log("Hello");
  try {
    const userName = "John Doe";
    res.status(200).json({ name: userName });
  } catch (error) {
    next(error);
  }
};
