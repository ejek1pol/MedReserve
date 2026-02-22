const Appointment = require('../models/Appointment');

class AppointmentService {
    async getAll(query = {}) {
        let mongoQuery = {};

        if (query.search) {
            mongoQuery.patientName = { $regex: query.search, $options: 'i' };
        }

        if (query.searchDoctor) {
            mongoQuery.doctorName = { $regex: query.searchDoctor, $options: 'i' };
        }

        if (query.specialization) {
            mongoQuery.specialization = query.specialization;
        }

        if (query.status) {
            mongoQuery.status = query.status;
        }

        return await Appointment.find(mongoQuery).sort({ date: 1 });
    }

    async getById(id) {
        return await Appointment.findById(id);
    }

    async create(data) {
        return await Appointment.create(data);
    }

    async update(id, data) {
        return await Appointment.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id) {
        return await Appointment.findByIdAndDelete(id);
    }
}

module.exports = new AppointmentService();