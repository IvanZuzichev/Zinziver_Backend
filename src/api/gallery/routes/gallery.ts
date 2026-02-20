export default {
  routes: [
    {
      method: 'GET',
      path: '/galleries',
      handler: 'gallery.find',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/galleries/:id',
      handler: 'gallery.findOne',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'POST',
      path: '/galleries',
      handler: 'gallery.create',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'PUT',
      path: '/galleries/:id',
      handler: 'gallery.update',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'DELETE',
      path: '/galleries/:id',
      handler: 'gallery.delete',
      config: {
        policies: [],
        middlewares: [],
      },
    },
  ],
};