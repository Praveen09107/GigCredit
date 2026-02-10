// Route aggregator
import express from 'express';
import authRoutes from './auth.routes';
import scoreRoutes from './score.routes';
import lenderRoutes from './lender.routes';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/score', scoreRoutes);
router.use('/lender', lenderRoutes);

export default router;
