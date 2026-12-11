// =====================================================
//  Del 2 – Bollefabrikken (klikkerspill)
// =====================================================
//
//  Klikk på bollen for å bake, og kjøp bakere og ovner som baker for deg.
//


// ---------- Startkode (ikke endre) ----------

let bits = 0;
let bakere = 0;
let ovner = 0;
let Cat8 = 0;
let BilligDesktop = 0;
let Utvikler = 0;
let Server = 0
let ServerRack = 0;


const bakerPris = 10;
const ovnPris = 50;
const Cat8Pris = 500;
const BilligDesktopPris = 2000;
const UtviklerPris = 10000;
const ServerPris = 50000;
const ServerRackPris = 500000;


const bolleKnapp = document.getElementById("bolle");
const kjopBakerKnapp = document.getElementById("kjopBaker");
const kjopOvnKnapp = document.getElementById("kjopOvn");
const kjopCat8Knapp = document.getElementById("kjopCat8");
const kjopBilligDesktopKnapp = document.getElementById("kjopBilligDesktop");
const kjopUtviklerKnapp = document.getElementById("kjopUtvikler");
const kjopServerKnapp = document.getElementById("kjopServer");
const kjopServerRackKnapp = document.getElementById("kjopServerRack");
const melding = document.getElementById("melding");

// Boller per sekund: en baker lager 1, en ovn lager 5.
function regnPerSekund() {
    return ( 
      bakere * 1 + 
      ovner * 5 +
      Cat8 * 15 +
      BilligDesktop * 80 +
      Utvikler * 450 +
      Server * 2500 +
      ServerRack * 30000
  );
}

// Viser alle tallene på siden. Kall den hver gang et tall endrer seg.
function oppdaterSkjerm() {
  document.getElementById("antall").textContent = bits + " bits beskyttet";
  document.getElementById("perSekund").textContent = regnPerSekund() + " bits per sekund";
  document.getElementById("antallBakere").textContent = bakere;
  document.getElementById("antallOvner").textContent = ovner;
  document.getElementById("antallCat8").textContent = Cat8;
  document.getElementById("antallBilligDesktop").textContent = BilligDesktop;
  document.getElementById("antallUtvikler").textContent = Utvikler;
  document.getElementById("antallServer").textContent = Server;
  document.getElementById("antallServerRack").textContent = ServerRack;
}


// =====================================================
//  Grunnleggende
// =====================================================

// ---------- Oppgave 1: Klikk for å bake ----------
// Eksempel:
bolleKnapp.addEventListener("click", function () {
bits = bits + 1;
oppdaterSkjerm()
});
//
// Oppgaver:
// a) Fjern // foran eksempelet og fyll inn det som mangler.
//
// Sjekk: Tallet under bollen øker ved hvert klikk.



// ---------- Oppgave 2: Kjøp en bakerlærling ----------
// Eksempel:

kjopBakerKnapp.addEventListener("click", function () {
  if (bits >= bakerPris) {
    bits = bits - bakerPris;
    bakere = bakere + 1;
    oppdaterSkjerm();
  } else {
      melding.textContent = "Du har ikke nok bits.";
      setTimeout(function () {
        melding.textContent = "";
      }, 3500);
  }
});

// Oppgaver:
// a) Fjern // foran eksempelet.
// b) Vis «Du har ikke nok boller.» i melding når spilleren har for få boller.
//
// Sjekk: Med 12 boller kan du kjøpe én baker og har 2 boller igjen.



// ---------- Oppgave 3: Bakerne jobber for deg ----------
// setInterval kjører koden inni på nytt og på nytt, her hvert sekund (1000 ms).
//
//Eksempel:

let tjuebollermilestone = false;
let hundrebollermilestone = false;

setInterval(function () {
  bits = bits + regnPerSekund();
  if(bits >= 20 && tjuebollermilestone == false) {
    melding.textContent = "Du har 20 bits!";
    tjuebollermilestone = true;
    setTimeout(function () {
      melding.textContent = "";
    }, 3500);
  }
  if(bits >= 100 && hundrebollermilestone == false) {
    melding.textContent = "Du har 100 bits!";
    hundrebollermilestone = true;
    setTimeout(function () {
      melding.textContent = "";
    }, 3500);
  }
    oppdaterSkjerm() 
}, 1000);

// Oppgaver:
// a) Fjern // foran eksempelet og fyll inn det som mangler.
//
// Sjekk: Kjøp en baker og vent. Tallet øker med 1 hvert sekund.


// =====================================================
//  Ekstra
// =====================================================

// ---------- Oppgave 4: Kjøp en steinovn ----------
// Oppgaver:
// a) Gjør som i oppgave 2, men med kjopOvnKnapp, ovnPris og ovner.
//
// Sjekk: 2 bakere og 1 ovn gir 7 boller per sekund.

kjopOvnKnapp.addEventListener("click", function () {
  if (bits >= ovnPris) {
    bits = bits - ovnPris;
    ovner = ovner + 1;
    oppdaterSkjerm();
  } else {
      melding.textContent = "Du har ikke nok bits.";
      setTimeout(function () {
        melding.textContent = "";
      }, 3500);
  }
});

// ---------- Oppgave 5: Meldinger og eget preg ----------
// Oppgaver:
// a) Vis en melding ved 20 boller og en annen ved 100 boller.
//    Skriv det inne i setInterval i oppgave 3, etter oppdaterSkjerm().
//    Hint: if (boller >= 100) { ... } else if (boller >= 20) { ... }
// b) Gjør spillet til ditt eget: bytt tittel, tekster og farger i
//    index.html og style.css.

kjopCat8Knapp.addEventListener("click", function () {
  if (bits >= Cat8Pris) {
    bits = bits - Cat8Pris;
    Cat8 = Cat8 + 1;
    oppdaterSkjerm();
  } else {
      melding.textContent = "Du har ikke nok bits.";
      setTimeout(function () {
        melding.textContent = "";
      }, 3500);
  }
});

kjopBilligDesktopKnapp.addEventListener("click", function () {
  if (bits >= BilligDesktopPris) {
    bits = bits - BilligDesktopPris;
    BilligDesktop = BilligDesktop + 1;
    oppdaterSkjerm();
  } else {
      melding.textContent = "Du har ikke nok bits.";
      setTimeout(function () {
        melding.textContent = "";
      }, 3500);
  }
});

kjopUtviklerKnapp.addEventListener("click", function () {
  if (bits >= UtviklerPris) {
    bits = bits - UtviklerPris;
    Utvikler = Utvikler + 1;
    oppdaterSkjerm();
  } else {
      melding.textContent = "Du har ikke nok bits.";
      setTimeout(function () {
        melding.textContent = "";
      }, 3500);
  }
});

kjopServerKnapp.addEventListener("click", function () {
  if (bits >= ServerPris) {
    bits = bits - ServerPris;
    Server = Server + 1;
    oppdaterSkjerm();
  } else {
      melding.textContent = "Du har ikke nok bits.";
      setTimeout(function () {
        melding.textContent = "";
      }, 3500);
  }
});

kjopServerRackKnapp.addEventListener("click", function () {
  if (bits >= ServerRackPris) {
    bits = bits - ServerRackPris;
    ServerRack = ServerRack + 1;
    oppdaterSkjerm();
  } else {
      melding.textContent = "Du har ikke nok bits.";
      setTimeout(function () {
        melding.textContent = "";
      }, 3500);
  }
});