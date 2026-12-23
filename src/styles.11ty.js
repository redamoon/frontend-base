const fs = require('fs')
const path = require('path')
const postcss = require('postcss')

const fileName = 'style.css';

module.exports = class {
  async data () {
    const rawFilepath = path.join(__dirname, `assets/css/${fileName}`);
    return {
      permalink: `assets/css/${fileName}`,
      rawFilepath,
      rawCss: await fs.readFileSync(rawFilepath)
    };
  };

  async render ({ rawCss, rawFilepath }) {
    return await postcss([
      require('postcss-import'),
      require('postcss-mixins'),
      require('postcss-nested'),
      require('postcss-simple-vars'),
      require('postcss-preset-env')({
        features: {
          'nesting-rules': false
        },
        autoprefixer: false
      }),
      require('autoprefixer'),
      require('cssnano')
    ])
      .process(rawCss, { from: rawFilepath })
      .then(result => result.css)
  }
}
