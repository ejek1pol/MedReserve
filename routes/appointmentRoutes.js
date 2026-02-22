const express = require('express');
const router = express.Router();
const controller = require('../controllers/appointmentController');

router.get('/', controller.getHome); 
router.get('/dashboard', controller.getDashboard); 
router.get('/appointments', controller.getAppointments);
router.get('/appointments/add', controller.getAddForm);
router.post('/appointments', controller.createAppointment);
router.get('/appointments/edit/:id', controller.getEditForm);
router.put('/appointments/:id', controller.updateAppointment);
router.delete('/appointments/:id', controller.deleteAppointment);

module.exports = router;