const path = require('path');
module.exports = async function (pres, H) {
  await H.cover(pres, {
    logo: path.join(__dirname, '..', 'assets', 'logo.png'),
    org: 'Iglesia Sendas de Justicia',
    stage: 'Cuarta Etapa de Discipulado',
    title: 'Conociendo mi Diseño',
    presenter: 'Prof. Tamara González',
  });
};
