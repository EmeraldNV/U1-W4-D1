const menu = document.querySelector("section");
let modalita = 0;
const versioneItaliana = document.createElement("button");
versioneItaliana.innerHTML = "Versione Italiana";
const versioneAmericana = document.createElement("button");
versioneAmericana.innerHTML = "Versione Americana";
menu.append(versioneItaliana, versioneAmericana);
const numeriTombola = document.querySelector(".sezione1");
const numeriUtilizzati = document.querySelector(".sezione2");
const gioca = document.createElement("form");
const numeroGiocata = document.createElement("input");
const inizio = document.createElement("button");
const continua = document.createElement("button");
const testo = document.querySelector(".desc");

const numeriEstratti = [];
let numeriEstrattiGiocatore = [];
let indiceEstrazione = 0;
let conta = 0;
let conta2 = 0;

numeriUtilizzati.appendChild(gioca);
gioca.appendChild(numeroGiocata);
gioca.appendChild(inizio);
inizio.innerHTML = "Gioca";
continua.innerHTML = "Continua";
numeroGiocata.classList.add = "rivela";
inizio.classList.add = "rivela";
numeroGiocata.placeholder = "scrivi il numero dei numeri da giocare";
numeroGiocata.type = "range";
numeroGiocata.min = "4";
numeroGiocata.max = "12";
numeroGiocata.required;
numeroGiocata.style.display = "none";
inizio.style.display = "none";

versioneItaliana.addEventListener("click", () => {
  modalita = 76;
  celleTombola(modalita);
  numeriUtilizzati.appendChild(gioca);
  inizio.style.display = "block";
  numeroGiocata.style.display = "block";
});
versioneAmericana.addEventListener("click", () => {
  modalita = 90;
  celleTombola(modalita);
  numeriUtilizzati.appendChild(gioca);
  numeroGiocata.style.display = "block";
  inizio.style.display = "block";
});

const celleTombola = (tombola) => {
  // reset
  numeriTombola.innerHTML = "";

  const numeriEstratti = [];

  while (numeriEstratti.length < tombola) {
    const randomizator = Math.floor(Math.random() * tombola) + 1;

    if (!numeriEstratti.includes(randomizator)) {
      numeriEstratti.push(randomizator);

      const cellaNumero = document.createElement("div");
      const numero = document.createElement("p");

      numero.classList.add("numEstrazione");
      numero.style.display = "none";
      cellaNumero.classList.add("cellaNumero");

      numero.textContent = randomizator;

      cellaNumero.appendChild(numero);
      numeriTombola.appendChild(cellaNumero);
    }
  }

  console.log(numeriEstratti);
};

const numeriGiocatore = (e) => {
  e.preventDefault();
  numeriEstrattiGiocatore = [];
  while (numeriUtilizzati.firstChild) {
    numeriUtilizzati.removeChild(numeriUtilizzati.firstChild);
  }
  const decisione = numeroGiocata.value;
  console.log(numeriUtilizzati);
  for (let i = 0; i < decisione; i++) {
    numeriEstrattiGiocatore.push(Math.round(Math.random() * modalita + 1));

    const cellaNumero = document.createElement("div");
    const numGiocatore = document.createElement("p");
    cellaNumero.classList.add("cellaNumero");
    numGiocatore.classList.add("numGiocatore");
    numeriUtilizzati.appendChild(cellaNumero);
    cellaNumero.appendChild(numGiocatore);

    numGiocatore.textContent = numeriEstrattiGiocatore[i];
  }
  numeriUtilizzati.appendChild(continua);

  console.log(numeriEstrattiGiocatore);
};

inizio.addEventListener("click", (e) => {
  numeriGiocatore(e);
  versioneAmericana.style.display = "none";
  versioneItaliana.style.display = "none";
});

continua.addEventListener("click", () => {
  const gruppoEstrazione = document.querySelectorAll(".numEstrazione");
  conta2++;
  if (indiceEstrazione < gruppoEstrazione.length) {
    const numeroDaMostrare = gruppoEstrazione[indiceEstrazione];
    numeroDaMostrare.style.display = "inline-block";
    const numeroEstratto = Number(numeroDaMostrare.textContent);

    if (numeriEstrattiGiocatore.includes(numeroEstratto)) {
      numeroDaMostrare.style.backgroundColor = "yellow";
      conta++;
    }

    indiceEstrazione++;
  }

  console.log(conta);
  console.log(modalita);

  if (conta == numeriEstrattiGiocatore.length) {
    testo.textContent = " TOMBOLA";

    numeriTombola.innerHTML = "";
    numeriUtilizzati.innerHTML = "";
    const numeriEstratti = [];
    numeriEstrattiGiocatore = [];
    indiceEstrazione = 0;
    conta = 0;
    conta2 = 0;
    versioneAmericana.style.display = "inline-block";
    versioneItaliana.style.display = "inline-block";
  } else if (conta2 > modalita) {
    testo.textContent = " HAI PERSO";

    numeriTombola.innerHTML = "";
    numeriUtilizzati.innerHTML = "";
    const numeriEstratti = [];
    numeriEstrattiGiocatore = [];
    indiceEstrazione = 0;
    conta = 0;
    conta2 = 0;
    versioneAmericana.style.display = "inline-block";
    versioneItaliana.style.display = "inline-block";
  }
  console.log(conta2);
});
