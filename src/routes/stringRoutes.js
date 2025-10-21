import { Router } from "express";
import deleteController from "../controllers/deleteController.js";
import postStringController from "../controllers/postStringController.js";
import getAllStringsController from "../controllers/getAllStringsController.js";
import getStringsNLPController from "../controllers/getStringsNLPController.js";
import getSpecificStringController from "../controllers/getSpecificStringController.js";

const router = Router();

router.post('/', postStringController);
router.get('/', getAllStringsController);
router.get('/filter-by-natural-language', getStringsNLPController);
router.get('/:string_value', getSpecificStringController);
router.delete('/:string_value', deleteController);

export { router as stringRoutes };