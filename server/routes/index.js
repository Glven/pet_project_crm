const Router = require('express');
const adminRouter = require('./AdminRouter');
const leadRouter = require('./LeadRouter');
const clientRouter = require('./ClientRouter');
const serviceRouter = require('./ServiceRouter');


const router = new Router();


router.use('/admin', adminRouter);
router.use('/clients', clientRouter);
router.use('/leads', leadRouter);
router.use('/services', serviceRouter);

module.exports = router;