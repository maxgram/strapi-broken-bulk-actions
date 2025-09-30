export default {
  bootstrap(app) {
    const { addBulkAction } = app.getPlugin('content-manager').apis;
    const myBulkAction = {
      label: 'Bulk Test',
      onClick: (event: React.SyntheticEvent) => {
        console.log('this will fail')
      },
    }
    addBulkAction([myBulkAction]);
  },
};
