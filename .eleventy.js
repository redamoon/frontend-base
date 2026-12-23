module.exports = eleventyConfig => {
  eleventyConfig.addWatchTarget("./src/assets/css/");
  return {
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    dir: {
      input: "src",
      output: "dist",
      includes: "_includes"
    }
  }
}
