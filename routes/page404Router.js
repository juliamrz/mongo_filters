import express from 'express';
const router = express.Router();

router.use((req, res) => {
  res.status(404).render('page404', {});
})

export default router;
