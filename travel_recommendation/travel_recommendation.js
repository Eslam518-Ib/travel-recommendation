let travelData = {};

fetch("travel_recommendation.json")
.then(response => response.json())
.then(data => {
travelData = data;
console.log(travelData);
});

function search(){

const input = document.getElementById("searchInput").value.toLowerCase();

const resultsDiv = document.getElementById("results");

resultsDiv.innerHTML="";

if(input.includes("beach")){

travelData.beaches.forEach(place => {

const card = document.createElement("div");
card.className="card";

card.innerHTML=`
<img src="${place.imageUrl}">
<h3>${place.name}</h3>
<p>${place.description}</p>
`;

resultsDiv.appendChild(card);

});

}

else if(input.includes("temple")){

travelData.temples.forEach(place => {

const card = document.createElement("div");
card.className="card";

card.innerHTML=`
<img src="${place.imageUrl}">
<h3>${place.name}</h3>
<p>${place.description}</p>
`;

resultsDiv.appendChild(card);

});

}

else if(input.includes("country")){

travelData.countries.forEach(country => {

country.cities.forEach(city => {

const card = document.createElement("div");
card.className="card";

card.innerHTML=`
<img src="${city.imageUrl}">
<h3>${city.name}</h3>
<p>${city.description}</p>
`;

resultsDiv.appendChild(card);

});

});

}

}

function clearResults(){

document.getElementById("results").innerHTML="";
document.getElementById("searchInput").value="";

}
