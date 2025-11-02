new TxtAnime (".heading", {
	effect: 'txt-an-1',
	repeat: false
})

function addItem(){
	window.location.href = "/part"
}

function editItem(id){
	window.location.href = "/part/edit/" + id
}

function refreshItems(){
	window.location.href = "/parts/refresh"
}

function deleteItem(id){
	window.location.href = "/part/delete/" + id
}