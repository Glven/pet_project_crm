const Router = require('express');
const ClientController = require("../controllers/ClientController");
const authMiddleware = require('../middleware/authMiddleware');

const router = new Router();

router.get('/all', authMiddleware, ClientController.getAll);
router.get('/search', authMiddleware, ClientController.searchClient)
router.post('/add', authMiddleware, ClientController.create);
router.post('/update', authMiddleware, ClientController.update);
router.get('/client/:id', authMiddleware, ClientController.getOne);
router.get('/delete/:id', authMiddleware, ClientController.delete);
router.get('/all_clients_count', authMiddleware, ClientController.getAllClientsCount);

module.exports = router;