const Router = require('express');
const LeadController = require("../controllers/LeadController");
const authMiddleware = require('../middleware/authMiddleware');

const router = new Router();

router.get('/statistic', authMiddleware, LeadController.leadSuccessStatistic);
router.get('/monetary', authMiddleware, LeadController.monetaryStatistic);
router.get('/all', authMiddleware, LeadController.getAll);
router.get('/get_leads_by_date', authMiddleware, LeadController.getLeadsByDate);
router.get('/get_leads_by_client/:id', authMiddleware, LeadController.getLeadsByClientId)
router.post('/add', authMiddleware, LeadController.create);
router.get('/:id', authMiddleware, LeadController.getOne)
router.post('/update', authMiddleware, LeadController.update);
router.get('/delete/:id', authMiddleware, LeadController.delete);
router.get('/delete_lead_service/:id', authMiddleware, LeadController.deleteServiceFromLead);

module.exports = router;