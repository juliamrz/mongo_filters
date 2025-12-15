import { getDb } from './db.js';

export const Collections = Object.freeze({
  USERS: 'users',
});

export const getUsers = async (filter={}, props = {}) => {
  const { sort, order } = props;
  const db = getDb(process.env.DB_NAME);
  const collection = db.collection(Collections.USERS);
  const cursor = collection.find(filter);

  if (sort && order) {
    cursor.sort({[sort]: order === 'asc' ? 1 : -1 });
  }

  return await cursor.toArray();
}
