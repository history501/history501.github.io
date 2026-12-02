const path = require('path')

module.exports = {
  transpileDependencies: [
    'vuetify'
  ],
  devServer: {
    before(app) {
      app.use('/maps', require('express').static(path.join(__dirname, 'docs/maps')))
    }
  }
}
