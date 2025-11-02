var express = require('express');
var router = express.Router();

// get part add view
router.get('/', function (req, res, next) {
	res.render('part', { title: "Cparts - Parts", heading: "Add a Part" });
});

// get part add view
router.get('/add', function (req, res, next) {
	// check if user is logged in
	const { username, password } = req.cookies;
	const RegisteredUsers = req.RegisteredUsers;
	const user = RegisteredUsers.find(user => user.username === username && user.password === password);
	if (!user) {
		res.redirect('/login');
		return;
	}

	res.render('part', { title: "Cparts - Parts", heading: "Add a Part" });
});

// add a new part
router.post('/add', function (req, res, next) {
	// check if user is logged in
	const { username, password } = req.cookies;
	// const RegisteredUsers = req.RegisteredUsers;
	// const user = RegisteredUsers.find(user => user.username === username && user.password === password);
	// if (!user) {
	// 	res.redirect('/login');
	// 	return;
	// } 

	const { product, description, image, type, quantity, price } = req.body;
	
	const newPart = {
		product,
		description,
		image,
		type,
		quantity: parseInt(quantity),
		price: parseFloat(price)
	};
	
	// if part does not exist, add it
	const index = req.partsData.findIndex(part => part.product === product);
	if (index === -1) {
		req.partsData.push(newPart);

	} else {
		req.partsData[index] = newPart;
	}

	// redirect to parts and refresh
	res.redirect('/parts');
	
});

// get part edit view
router.get('/edit/:id', function (req, res, next) {
	// check if user is logged in
	const { username, password } = req.cookies;
	const RegisteredUsers = req.RegisteredUsers;
	const user = RegisteredUsers.find(user => user.username === username && user.password === password);
	if (!user) {
		res.redirect('/login');
		return;
	}	

	const id = req.params.id;
	const part = req.partsData[parseInt(id)-1];
	res.render('part_edit', { title: "Cparts - Parts", heading: "Edit Part", part });
});

// edit part
router.post('/edit/:id', function (req, res, next) {
	const id = req.params.id;
	const { product, description, image, type, quantity, price } = req.body;
	
	const newPart = {
		product,
		description,
		image,
		type,
		quantity: parseInt(quantity),
		price: parseFloat(price)
	};
	
	// update part with index (id) from partsData
	req.partsData[parseInt(id)-1] = newPart;

	// redirect to parts and refresh
	res.redirect('/parts');
	
});

// delete part
router.get('/delete/:id', function (req, res, next) {
	const id = req.params.id;
	
	// remove part with index (id) from partsData
	req.partsData.splice(parseInt(id)-1, 1);

	// redirect to parts and refresh
	res.redirect('/parts');
	
});


module.exports = router;
