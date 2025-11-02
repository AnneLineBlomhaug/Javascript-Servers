var express = require('express');
var router = express.Router();
const fs = require('fs');


/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', {title: "Parts for your needs"});
});

router.get('/login', function(req, res, next) {
  res.render('login', {title: "login"});
});

router.get('/signup', function(req, res, next) {
  res.render('signup', {title: "login"});
});

router.post('/login', function(req, res, next) {
  const { username, password } = req.body;
  const RegisteredUsers = req.RegisteredUsers;
  console.log(RegisteredUsers, username, password);
  const user = RegisteredUsers.find(user => user.username === username && user.password === password);

  if (user) {
    res.cookie('username', username);
    res.cookie('password', password);
    
    res.redirect('/parts');
  } else {
    res.status(401).send('Invalid username or password');
  }
});

router.post('/signup', function(req, res, next) {
  const { username, password } = req.body;
  const RegisteredUsers = req.RegisteredUsers;
  const user = RegisteredUsers.find(user => user.username === username);
  if (user) {
    res.status(401).send('User already exists');
  } else {
    RegisteredUsers.push({ username, password });
    fs.writeFile('./users.json', JSON.stringify({ users: RegisteredUsers }), (err) => {
      if (err) {
        res.status(500).send('Error writing to users.json');
      } else {
        res.cookie('username', username);
        res.cookie('password', password);
        res.redirect('/parts');
      }
    });
  }
});


module.exports = router;
