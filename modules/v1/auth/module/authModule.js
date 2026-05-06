import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import localizify from 'localizify';
import CODES from '../../../../app-config/status_code.js';
import GLOBALS from '../../../../app-config/constants.js';
import middleware from '../../../../middleware/headerValidator.js';
import userModel from '../../../../models/tbl_users.js';

const { t } = localizify;

const authModule = {
    async register(request, res) {
        try {
            const existing = await userModel.findOne({ email: request.email, is_delete: '0' });
            if (existing) {
                return middleware.sendApiResponse(res, CODES.DUPLICATE_VALUE, t('rest_keywords_user_already_exist'), null);
            }

            const hashedPassword = await bcrypt.hash(request.password, 10);
            const user = await userModel.create({
                name: request.name,
                email: request.email,
                password: hashedPassword,
            });

            const token = jwt.sign({ user_id: user._id }, GLOBALS.JWT_SECRET, { expiresIn: '24h' });
            const userData = { _id: user._id, name: user.name, email: user.email, token };

            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_user_signup_success'), userData);
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },

    async login(request, res) {
        try {
            const user = await userModel.findOne({ email: request.email, is_delete: '0' });
            if (!user) {
                return middleware.sendApiResponse(res, CODES.ERROR, t('rest_keywords_email_notvalid_message'), null);
            }

            const isMatch = await bcrypt.compare(request.password, user.password);
            if (!isMatch) {
                return middleware.sendApiResponse(res, CODES.ERROR, t('rest_keywords_password_notvalid_message'), null);
            }

            const token = jwt.sign({ user_id: user._id }, GLOBALS.JWT_SECRET, { expiresIn: '24h' });
            const userData = { _id: user._id, name: user.name, email: user.email, token };

            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_success_message'), userData);
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },

    async logout(req, res) {
        try {
            // Server acknowledges logout — client removes token from storage
            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_logout_success'), null);
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },

    async getUserDetails(request, res) {
        try {
            const user = await userModel.findById(request.user_id).select('-password');
            if (!user) {
                return middleware.sendApiResponse(res, CODES.NOT_FOUND, t('rest_user_not_found'), null);
            }
            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_user_data_successfound'), user);
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },
};

export default authModule;
