const allDogs = [
	{ name: "Abby", breed: "Boxer Mix", age: 4 },
	{ name: "Andy", breed: "Terrier, American Pit Bull, Mastiff Mix", age: 6 },
	{ name: "Anthony", breed: "Pit Bull Mix", age: 7 },
	{ name: "Apollo", breed: "Pit Bull Mix", age: 4 },
	{ name: "Auggie", breed: "Terrier Mix", age: 2 },
	{ name: "Axel", breed: "Terrier, American Pit Bull Mix", age: 3 },
	{ name: "Bane", breed: "Pit Bull Mix", age: 2 },
	{ name: "Barnaby ", breed: "Terrier Mix", age: 11 },
	{ name: "Basil", breed: "Staffordshire Bull Terrier Mix", age: 2 },
	{ name: "Beau", breed: "Pit Bull Mix", age: 1 },
];

const findBtn = document.querySelector(".findBtn");
findBtn.addEventListener("click", findDogsByMinAge);


function findDogsByMinAge() {
	const min = parseInt(document.querySelector('.minAge').value);
	const results = document.querySelector('.results');
	results.innerHTML = "";
	const selectedDogs = [];
    console.log(min)

	allDogs.forEach(dog => {
		if (dog.age > min) {
			selectedDogs.push(dog);
		}
	});

	if (selectedDogs.length == 0) {
		results.innerHTML = `No dogs older than ${min} years.`;
	}else{
    let html = "<ul>";
    selectedDogs.forEach(dog => {
        html += `<li>${dog.name} : ${dog.breed} : ${dog.age} years.</li>`;
    });
    html += "</ul>";
    results.innerHTML = html;
}
}
