const Router = require('express');
const ServiceController = require("../controllers/ServiceController");
const authMiddleware = require('../middleware/authMiddleware');

const router = new Router();

router.post('/add', authMiddleware, ServiceController.create);
router.get('/all', authMiddleware, ServiceController.getAll)
router.get('/all_with_pagination', authMiddleware, ServiceController.getAllWithPagination);
router.get('/service/:id', authMiddleware, ServiceController.getOne);
router.post('/update', authMiddleware, ServiceController.update);
router.get('/delete/:id', authMiddleware, ServiceController.delete);
router.post('/get_services_by_id', authMiddleware, ServiceController.getServicesByIds);

module.exports = router;