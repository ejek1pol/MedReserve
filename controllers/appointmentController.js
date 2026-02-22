const appointmentService = require('../services/appointmentService');

exports.getHome = async (req, res) => {
    res.render('home');
};

exports.getDashboard = async (req, res) => {
    const appointments = await appointmentService.getAll();
    res.render('index', { count: appointments.length });
};

exports.getAppointments = async (req, res) => {
    const appointments = await appointmentService.getAll(req.query);
    res.render('list', { appointments, query: req.query }); 
};

exports.getAddForm = (req, res) => {
    res.render('add');
};

exports.createAppointment = async (req, res) => {
    await appointmentService.create(req.body);
    res.redirect('/appointments');
};

exports.getEditForm = async (req, res) => {
    const appointment = await appointmentService.getById(req.params.id);
    res.render('edit', { appointment });
};

exports.updateAppointment = async (req, res) => {
    await appointmentService.update(req.params.id, req.body);
    res.redirect('/appointments');
};

exports.deleteAppointment = async (req, res) => {
    await appointmentService.delete(req.params.id);
    res.redirect('/appointments');
};