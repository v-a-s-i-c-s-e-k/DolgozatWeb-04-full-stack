function fullStack(frontendSzoveg, backendSzoveg) {
	const frontendFejlesztok = frontendSzoveg
		.split(";")
		.map((nev) => nev.trim())
		.filter((nev) => nev !== "");

	const backendFejlesztok = backendSzoveg
		.split(";")
		.map((nev) => nev.trim())
		.filter((nev) => nev !== "");

	const backendHalmaz = new Set(backendFejlesztok);

	return frontendFejlesztok.filter((nev) => backendHalmaz.has(nev));
}

function eredmenyMegjelenitese() {
	const frontendSzoveg = document.querySelector("#frontend").value;
	const backendSzoveg = document.querySelector("#backend").value;
	const eredmeny = fullStack(frontendSzoveg, backendSzoveg);

	document.querySelector("#eredmeny").textContent = JSON.stringify(eredmeny, null, 2);
}

function fullStackTeszt() {
	const elsoTeszt = fullStack(
		"Zsiros B. Odon;Koaxk Abel;Heu Reka;Riz Otto",
		"Riz Otto;Rabsz Olga;Trab Antal;Koaxk Abel;Winch Eszter"
	);

	const masodikTeszt = fullStack(
		"Citad Ella;Techno Kolos",
		"Git Aron;Teask Anna"
	);

	const elsoTesztSikeres = JSON.stringify(elsoTeszt) === JSON.stringify(["Koaxk Abel", "Riz Otto"]);
	const masodikTesztSikeres = JSON.stringify(masodikTeszt) === JSON.stringify([]);

	return elsoTesztSikeres && masodikTesztSikeres;
}

document.querySelector("#ellenorzes-gomb").addEventListener("click", eredmenyMegjelenitese);

eredmenyMegjelenitese();

document.querySelector("#teszt-eredmeny").textContent = fullStackTeszt()
	? "Teszt sikeres: a függvény helyesen működik."
	: "Teszt sikertelen: hiba található a függvényben.";