export const dummyAI = async (req, res) => {
  res.json({ score: Math.floor(Math.random() * 100) });
};
