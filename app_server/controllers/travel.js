const travel = (req, res) => {
  res.render('travel', {
    title: 'Travlr Getaways',
    layout: 'layouts/main'
  });
};

module.exports = {
  travel
};