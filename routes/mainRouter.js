import { Router } from 'express';
const router = Router();

import { getUsers } from '../db/helper.js';

router.get('/', async (req, res) => {
  const { sort, order, role, notes, tag } = req.query;

  const filter = {};
  if (role) {
    filter.role = role;
  }
  if (notes === 'true') {
    filter.notes = { $exists: true };
  }
  if (tag) {
    filter.tags = tag;
  }

  const users = await getUsers(filter, {sort, order});
  res.render('users', { users });
})

export default router;
