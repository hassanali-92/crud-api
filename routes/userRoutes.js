import express from 'express';
import { createUser, getUsers, updateUser, deleteUser } from '../controller/userController.js';

const router = express.Router();

router.route('/')
    .post(createUser)
    .get(getUsers);

router.route('/:id')
    .put(updateUser)
    .delete(deleteUser);

export default router;