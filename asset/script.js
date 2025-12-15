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
numeroGiocata.placeholder = "scrivi il numero dei numeri da giocare";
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
  const numeriEstratti = [];
  console.log(numeriTombola);
  while (numeriTombola.firstChild) {
    numeriTombola.removeChild(numeriTombola.firstChild);
  }

  for (let i = 0; i < tombola; i++) {
    const randomizator = Math.round(Math.random() * tombola + 1);
   

    const cellaNumero = document.createElement("div");
    const numero = document.createElement("p");
    numero.classList.add("numEstrazione");
    numero.style.display = "none";
    cellaNumero.classList.add("cellaNumero");
    numeriTombola.appendChild(cellaNumero);
    cellaNumero.appendChild(numero);
    numero.textContent = randomizator;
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
});

continua.addEventListener("click", () => {
  const gruppoEstrazione = document.querySelectorAll(".numEstrazione");

  // Mostro il prossimo numero estratto
  if (indiceEstrazione < gruppoEstrazione.length) {
    const numeroDaMostrare = gruppoEstrazione[indiceEstrazione];
    numeroDaMostrare.style.display = "inline-block";
    const numeroEstratto = Number(numeroDaMostrare.textContent);

    // Evidenzio se il numero appartiene al giocatore
    if (numeriEstrattiGiocatore.includes(numeroEstratto)) {
      numeroDaMostrare.style.backgroundColor = "yellow";
      conta++;
    }

    indiceEstrazione++; // passo al numero successivo
  }

  console.log(conta);
  console.log();

  if (conta == numeriEstrattiGiocatore.length) {
    testo.textContent = " TOMBOLA";

    numeriTombola.innerHTML = "";
    numeriUtilizzati.innerHTML = "";
    const numeriEstratti = [];
    numeriEstrattiGiocatore = [];
    indiceEstrazione = 0;
    conta = 0;
    conta2 = 0;
  }
});
