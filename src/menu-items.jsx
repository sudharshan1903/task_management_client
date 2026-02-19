
const menuItems = {
  items: [
    {
      id: 'navigation',
      title: '',
      type: 'group',
      icon: 'icon-navigation',
      children: [
        {
          id: 'dashboard',
          title: 'Dashboard',
          type: 'item',
          icon: 'wmwqvixz',
          role: ['Client', 'Production', "Super Admin"],
          url: '/'
        },
        {
          id: 'Notes',
          title: 'Notes',
          type: 'collapse',
          icon: 'depeqmsz',
          role: ['Client', 'Production', "Super Admin"],
          children: [
            {
              id: 'Submitted Notes',
              title: 'Submitted Notes',
              type: 'item',
              url: 'notes/view_notes',
              icon: 'xpgofwru',
              role: ['Client', 'Production', "Super Admin"]
            },
          ]
        },
        {
          id: 'task',
          title: 'task',
          type: 'collapse',
          icon: 'depeqmsz',
          role: ['Client', 'Production', "Super Admin"],
          children: [
            {
              id: 'Submitted task',
              title: 'Submitted task',
              type: 'item',
              url: '/task/view_task',
              icon: 'xpgofwru',
              role: ['Client', 'Production', "Super Admin"]
            },
          ]
        },
      ]
    }
  ]
};

export default menuItems;
