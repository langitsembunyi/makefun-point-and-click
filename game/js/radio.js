"use strict";
/* The Night Keeper — the radio dialogue box. Captain Mara speaks from the
   ship Petrel; her lines come from LOGIC.radioLineFor / radioEventFor, so
   what she says always reflects what the keeper has actually done. */
const RADIO = (() => {
  let current = null;   /* {speaker, text} */
  function show(line){
    if (!line) return;
    current = line;
    const box = document.getElementById("dialogue");
    document.getElementById("dlgSpeaker").textContent = line.speaker;
    document.getElementById("dlgText").textContent = "“" + line.text + "”";
    box.classList.add("show");
  }
  function hide(){
    current = null;
    document.getElementById("dialogue").classList.remove("show");
  }
  function currentLine(){ return current; }
  return { show, hide, currentLine };
})();
