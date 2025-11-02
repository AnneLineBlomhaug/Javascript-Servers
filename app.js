var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const fs = require('fs');
var indexRouter = require('./routes/index');
var partsRouter = require('./routes/parts');
var partRouter = require('./routes/part');
const bodyParser = require('body-parser');

var app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// read users.json file and assign data to RegisteredUsers variable
let RegisteredUsers = [];
fs.readFile('./users.json', (err, data) => {
  if (err) {
    console.log(err);
  } else {
    RegisteredUsers = JSON.parse(data).users;
  }
}
);

// make RegisteredUsers available to index routes
app.use((req, res, next) => {
  req.RegisteredUsers = RegisteredUsers;
  next();
});

// make partsData available to parts routes
let partsData = [];
// make an API call to get parts data and assign it to partsData variable
const fetch = require('node-fetch');
const getPartsData = async () => {
  try {
    const response = await fetch('http://backend.restapi.co.za/items/cparts');
    partsData = await response.json();
  } catch (error) {
    console.log(error);
  }
};
getPartsData();

// make partsData available to parts routes
app.use((req, res, next) => {
  req.partsData = partsData.data;
  next();
});

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname + '/node_modules/bootstrap/dist'));
app.use(express.static(__dirname + '/node_modules/txtanime.js/dist'));
app.use(express.static(__dirname + '/node_modules/bootstrap-icons/font'));

app.use('/', indexRouter);
app.use('/part', partRouter);
app.use('/parts', partsRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});


module.exports = app;
