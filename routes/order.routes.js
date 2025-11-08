import express from 'express';
import { placeOrder, getOrderHistory } from '../controller/order.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post("/placeorder",protectRoute, placeOrder)
router.get("/History",protectRoute, getOrderHistory)

export default router;