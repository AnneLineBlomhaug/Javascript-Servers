var express = require('express');
var router = express.Router();
const fetch = require('node-fetch');

let partsData = [];
router.get('/', function (req, res, next) {
	partsData = req.partsData;
	res.render('parts',{title: "Cparts - Parts", parts:partsData, heading:"Current parts"});
});

router.get('/refresh', async (req, res) => {
	try {
		const response = await fetch('http://backend.restapi.co.za/items/cparts');
		partsData = await response.json();
		req.partsData = partsData;
		res.render('parts',{title: "Cparts - Parts", parts:partsData.data, heading:"Current parts"});
	} catch (error) {
		console.log(error);
		res.redirect('/parts');
	}
});


module.exports = router;
