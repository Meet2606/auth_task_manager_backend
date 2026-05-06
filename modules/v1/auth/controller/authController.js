import authModule from '../module/authModule.js';
import middleware from '../../../../middleware/headerValidator.js';
import validationRules from '../validation_rules.js';
import CODES from '../../../../app-config/status_code.js';

const auth = {
    async register(req, res) {
        const valid = middleware.checkValidationRules(req.body, validationRules.register);
        if (!valid.status) return middleware.sendApiResponse(res, CODES.VALIDATION_ERROR, valid.error, null);
        return authModule.register(req.body, res);
    },

    async login(req, res) {
        const valid = middleware.checkValidationRules(req.body, validationRules.login);
        if (!valid.status) return middleware.sendApiResponse(res, CODES.VALIDATION_ERROR, valid.error, null);
        return authModule.login(req.body, res);
    },

    async logout(req, res) {
        return authModule.logout(req, res);
    },

    async getUserDetails(req, res) {
        const request = { ...req.body, user_id: req.user_id };
        return authModule.getUserDetails(request, res);
    },
};

export default auth;
