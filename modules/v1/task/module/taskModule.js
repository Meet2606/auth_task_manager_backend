import localizify from 'localizify';
import CODES from '../../../../app-config/status_code.js';
import middleware from '../../../../middleware/headerValidator.js';
import taskModel from '../../../../models/tbl_tasks.js';

const { t } = localizify;

const taskModule = {
    // Create a new task
    async create(request, res) {
        try {
            const task = await taskModel.create({
                title: request.title,
                completed: false,
                userId: request.user_id,
            });
            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_task_created'), task);
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },

    // Get all tasks for the logged-in user with pagination
    async list(request, res) {
        try {
            const page = parseInt(request.page) || 1;
            const limit = parseInt(request.limit) || 10;
            const skip = (page - 1) * limit;

            const filter = { userId: request.user_id, is_delete: '0' };

            // Optional filter: completed status
            if (request.completed !== undefined && request.completed !== '') {
                filter.completed = request.completed === 'true';
            }

            // Optional search by title
            if (request.search) {
                filter.title = { $regex: request.search, $options: 'i' };
            }

            const total = await taskModel.countDocuments(filter);
            const tasks = await taskModel.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 });

            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_task_list'), {
                tasks,
                pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
            });
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },

    // Update own task
    async update(request, res) {
        try {
            const task = await taskModel.findOneAndUpdate(
                { _id: request.task_id, userId: request.user_id, is_delete: '0' },
                {
                    title: request.title,
                    completed: request.completed,
                },
                { new: true }
            );

            if (!task) {
                return middleware.sendApiResponse(res, CODES.NOT_FOUND, t('rest_keywords_task_not_found'), null);
            }

            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_task_updated'), task);
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },

    // Toggle task completed status
    async toggleComplete(request, res) {
        try {
            const task = await taskModel.findOne({ _id: request.task_id, userId: request.user_id, is_delete: '0' });

            if (!task) {
                return middleware.sendApiResponse(res, CODES.NOT_FOUND, t('rest_keywords_task_not_found'), null);
            }

            task.completed = !task.completed;
            await task.save();

            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_task_updated'), task);
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },

    // Delete own task (soft delete)
    async delete(request, res) {
        try {
            const task = await taskModel.findOneAndUpdate(
                { _id: request.task_id, userId: request.user_id, is_delete: '0' },
                { is_delete: '1' },
                { new: true }
            );

            if (!task) {
                return middleware.sendApiResponse(res, CODES.NOT_FOUND, t('rest_keywords_task_not_found'), null);
            }

            return middleware.sendApiResponse(res, CODES.SUCCESS, t('rest_keywords_task_deleted'), null);
        } catch (error) {
            return middleware.sendApiResponse(res, CODES.INTERNAL_ERROR, error.message, null);
        }
    },
};

export default taskModule;
