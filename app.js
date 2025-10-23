"use strict";

const url = "https://pokeapi.co/api/v2/pokemon/ditto";
const xhr = new XMLHttpRequest();
xhr.open("GET", url);
xhr.send();

xhr.addEventListener("load", function () {
  if (xhr.status >= 200 && xhr.status < 300) {
    const data = xhr.responseText;
    const json = JSON.parse(data);
    const ability = json["abilities"][0].ability;
    const abilityURL = ability.url;

    const abilityXhr = new XMLHttpRequest();
    abilityXhr.open("GET", abilityURL);
    abilityXhr.send();

    abilityXhr.addEventListener("load", function () {
      if (abilityXhr.status >= 200 && abilityXhr.status < 300) {
        const data = abilityXhr.responseText;
        const json = JSON.parse(data);
        const enEffectEntry = json["effect_entries"].find(
          (effectEntry) => effectEntry.language.name === "en"
        );
        if (enEffectEntry) {
          const enEffect = enEffectEntry.effect;
          console.log(enEffect);
        }
      }
    });
  }
});
