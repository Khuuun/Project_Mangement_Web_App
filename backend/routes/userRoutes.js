import express from 'express';

import { SignUp, Login, Refresh } from '../controllers/userController.js';

const router = express.Router();
router.post('/register', SignUp);
router.post('/login', Login);
router.post('/refresh', Refresh);

// router.get('/task', async (req, res) => {
//   try {
//     const result = await pool.query(`SELECT * FROM task WHERE title = 'CRUD'`);
//     res.send(result.rows);
//   } catch (error) {
//     res.send(error);
//   }
// });

export default router;
