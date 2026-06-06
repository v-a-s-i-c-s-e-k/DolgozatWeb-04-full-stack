# 4. feladat - Full stack

## Feladat leírása

A feladat célja egy `fullStack` nevű függvény készítése.

A függvény két szöveget kap paraméterül. Az első szövegben a front-end fejlesztők nevei szerepelnek, a második szövegben pedig a back-end fejlesztők nevei. A nevek pontosvesszővel vannak elválasztva.

A függvény visszaadja egy tömbben azoknak a nevét, akik mindkét listában szerepelnek.

## Elvárt működés

A függvény a két bemeneti szöveget pontosvessző mentén feldarabolja, majd összehasonlítja a neveket.

Példa bemenet:

`'Zsiros B. Odon;Koaxk Abel;Heu Reka;Riz Otto'`

`'Riz Otto;Rabsz Olga;Trab Antal;Koaxk Abel;Winch Eszter'`

Várt visszatérési érték:

`['Koaxk Abel', 'Riz Otto']`

Ha nincs közös név, a függvény üres tömböt ad vissza.

## Fájlok

- `index.html` - az oldal HTML szerkezete
- `style.css` - az oldal megjelenésének beállításai
- `script.js` - a JavaScript megoldás
- `README.md` - a feladat dokumentációja

## Tesztelés

A megoldás az `index.html` fájl böngészőben történő megnyitásával tesztelhető.

Teszteléskor ellenőrizni kell, hogy:

- a függvény megtalálja a mindkét listában szereplő neveket,
- a visszatérési érték tömb,
- ha nincs közös név, üres tömböt ad vissza,
- a nevek feldolgozása pontosvessző alapján történik.
