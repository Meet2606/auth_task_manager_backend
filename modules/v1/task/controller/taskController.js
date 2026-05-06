import taskModule from '../module/taskModule.js';
import middleware from '../../../../middleware/headerValidator.js';
import validationRules from '../validation_rules.js';
import CODES from '../../../../app-config/status_code.js';

const taskController = {
    async create(req, res) {
        const valid = middleware.checkValidationRules(req.body, validationRules.createTask);
        if (!valid.status) return middleware.sendApiResponse(res, CODES.VALIDATION_ERROR, valid.error, null);
        const request = { ...req.body, user_id: req.user_id };
        return taskModule.create(request, res);
    },

    async list(req, res) {
        const request = { ...req.query, user_id: req.user_id };
        return taskModule.list(request, res);
    },

    async update(req, res) {
        const valid = middleware.checkValidationRules(req.body, validationRules.updateTask);
        if (!valid.status) return middleware.sendApiResponse(res, CODES.VALIDATION_ERROR, valid.error, null);
        const request = { ...req.body, task_id: req.params.id, user_id: req.user_id };
        return taskModule.update(request, res);
    },

    async toggleComplete(req, res) {
        const request = { task_id: req.params.id, user_id: req.user_id };
        return taskModule.toggleComplete(request, res);
    },

    async delete(req, res) {
        const request = { task_id: req.params.id, user_id: req.user_id };
        return taskModule.delete(request, res);
    },
};

export default taskController;
