function showFilter(){
	
	document.getElementById("newContent").style.display = "none";
	document.getElementById("filterContent").style.display = "block";
}

function showAddNew(){
	document.getElementById("newContent").style.display = "block";
	document.getElementById("filterContent").style.display = "none";
	
}

function filterArticles(){
	const chekinOp = document.getElementById("opinionCheckbox");
	const chekinRep = document.getElementById("recipeCheckbox");
	const chekinUp = document.getElementById("updateCheckbox");
	
	
	const artOp = document.querySelectorAll(".opinion");
	const artRec = document.querySelectorAll(".recipe");
	const artUp = document.querySelectorAll(".update");
	
	if(chekinOp.checked == false){
		for(let x = 0; x < artOp.length ;x++){
			artOp[x].classList.add("hidden");
		}
	}
	else if(chekinOp.checked == true){
		for(let x = 0; x < artOp.length;x++){
			artOp[x].classList.remove("hidden");
		}
		
	}
	
	if(chekinRep.checked == false){
		for(let x = 0; x < artRec.length ;x++){
			artRec[x].classList.add("hidden");
		}
	}
	else if(chekinRep.checked == true){
		for(let x = 0; x < artRec.length;x++){
			artRec[x].classList.remove("hidden");
		}
		
	}
	if(chekinUp.checked == false){
		for(let x = 0; x < artUp.length ;x++){
			artUp[x].classList.add("hidden");
		}
	}
	else if(chekinUp.checked == true){
		for(let x = 0; x < artUp.length;x++){
			artUp[x].classList.remove("hidden");
		}
		
	}
	
	
}


function addNewArticle(){
	
	let parentList = document.getElementById("articleList");
	
	let field_title = document.getElementById("inputHeader").value
	let field_text = document.getElementById("inputArticle").value
	
	let radOp = document.getElementById("opinionRadio");
	let radrep = document.getElementById("recipeRadio");
	let radUp = document.getElementById("lifeRadio");
	
	
	
	let newArt = document.createElement("article");
	let spanl = document.createElement("span");
	
	if(radOp.checked == true){
		
		newArt.classList.add("opinion");
		

		spanl.textContent = 'Opinion';
		spanl.classList.add("marker");
		newArt.appendChild(spanl);
		
		
		
	}
	
	if(radrep.checked == true){
		
		newArt.classList.add("recipe");
		

		spanl.textContent = 'Recipe';
		spanl.classList.add("marker");
		newArt.appendChild(spanl);
		
		
		
	}
	
	if(radUp.checked == true){
		
		newArt.classList.add("update");
		

		spanl.textContent = 'Update';
		spanl.classList.add("marker");
		newArt.appendChild(spanl);
		
		
		
	}
	
	let head = document.createElement("h2");
	head.textContent = field_title;
	
	let textbod = document.createElement("p");
	textbod.textContent = field_text;
	
	newArt.appendChild(spanl);
	newArt.appendChild(head);
	newArt.appendChild(textbod);
	
	parentList.appendChild(newArt);
	
	
}