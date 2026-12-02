const browserslist = require('browserslist');

/** The browsers a query selects, as "name version" strings. */
const browsersFor = (query) => browserslist(query);

const supportsNode = (version) => browserslist(`node ${version}`).length === 1;

module.exports = { browsersFor, supportsNode };
