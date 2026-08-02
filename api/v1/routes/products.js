import { Router } from 'express';
import { create, getAll, getById, remove, update } from '#api/v1/modules/products/controllers.js';

const router = Router();

router.route('/').post(create).get(getAll);

router.route('/:id').get(getById).put(update).delete(remove);

export default router;
