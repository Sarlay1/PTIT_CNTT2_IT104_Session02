function formatDate(dateObj) {
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0'); 
  const year = dateObj.getFullYear();

  return `${day}/${month}/${year}`;
}

module.exports = formatDate;
const formatDate = require('./formatData');

const today = new Date();

console.log(formatDate(today));