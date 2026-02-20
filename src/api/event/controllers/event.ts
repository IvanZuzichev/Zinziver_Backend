import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::event.event', ({ strapi }) => ({
  async findOne(ctx) {
    try {
      const { id } = ctx.params;
      
      // Проверяем, является ли ID числом
      if (/^\d+$/.test(id)) {
        // Если это число, ищем по полю id
        const results = await strapi.entityService.findMany('api::event.event', {
          filters: { id: parseInt(id) },
          populate: ctx.query.populate || '*',
        });

        if (!results || results.length === 0) {
          return ctx.notFound('Event not found');
        }

        const sanitizedResults = await this.sanitizeOutput(results[0], ctx);
        return this.transformResponse(sanitizedResults);
      } else {
        // Если это не число (значит documentId), используем стандартный метод
        // @ts-ignore
        return await super.findOne(ctx);
      }
    } catch (error) {
      ctx.throw(500, error);
    }
  },

  async update(ctx) {
    try {
      const { id } = ctx.params;
      
      if (/^\d+$/.test(id)) {
        const results = await strapi.entityService.findMany('api::event.event', {
          filters: { id: parseInt(id) },
        });

        if (!results || results.length === 0) {
          return ctx.notFound('Event not found');
        }

        const documentId = results[0].documentId;
        ctx.params.id = documentId;
      }
      
      return await super.update(ctx);
    } catch (error) {
      ctx.throw(500, error);
    }
  },

  async delete(ctx) {
    try {
      const { id } = ctx.params;
      
      if (/^\d+$/.test(id)) {
        const results = await strapi.entityService.findMany('api::event.event', {
          filters: { id: parseInt(id) },
        });

        if (!results || results.length === 0) {
          return ctx.notFound('Event not found');
        }

        const documentId = results[0].documentId;
        ctx.params.id = documentId;
      }
      
      return await super.delete(ctx);
    } catch (error) {
      ctx.throw(500, error);
    }
  }
}));