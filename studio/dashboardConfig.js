export default {
  widgets: [
    {name: 'structure-menu'},
    {name: 'gumroad'},
    {
      name: 'project-info',
      options: {
        data: [
          {
            title: 'GitHub repo',
            value: 'https://github.com/threesam/hroh',
            category: 'Code'
          },
          {title: 'Frontend', value: 'https://hroh.netlify.app', category: 'apps'}
        ]
      }
    },
    {name: 'project-users', layout: {height: 'auto'}}
    // {
    //   name: 'document-list',
    //   options: {title: 'Recent blog posts', order: '_createdAt desc', types: ['post']},
    //   layout: {width: 'medium'}
    // }
  ]
}
