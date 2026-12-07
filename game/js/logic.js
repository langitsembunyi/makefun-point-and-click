"use strict";
/* The Night Keeper — pure puzzle logic and the captain's memory.
   No DOM access in this file: the Node test loads it directly and proves the
   puzzle chain has no dead ends and that Captain Mara's radio lines track
   what the keeper has done. */
const LOGIC = (() => {
  const FLAGS = ["hasKey","cottageOpen","hasCloth","hasMatches","hasCan","canFull","lensClean","oilIn","lit","catPetted","logRead"];
  const SCENES = ["dock","base","lamp","cottage"];

  function initialState(){
    const f = {}; FLAGS.forEach(k => f[k] = false);
    return { scene:"dock", f, selected:null, won:false };
  }
  function clone(s){ return { scene:s.scene, f:Object.assign({}, s.f), selected:s.selected, won:s.won }; }

  /* req: flags that must equal the given booleans. set: flags applied on success.
     go: scene entered on success (or null). item: inventory item this action uses. */
  const ACTIONS = [
    { id:"takeKey", scene:"dock", item:null, req:{hasKey:false}, set:{hasKey:true},
      text:"Under the boat seat: a brass key, still warm from the day. You pocket it." },
    { id:"openCottage", scene:"dock", item:"key", req:{hasKey:true, cottageOpen:false}, set:{cottageOpen:true}, go:"cottage",
      text:"The brass key turns with a soft clunk. The cottage door swings open." },
    { id:"enterCottage", scene:"dock", item:null, req:{cottageOpen:true}, set:{}, go:"cottage",
      text:"You step into the cottage." },
    { id:"enterBase", scene:"dock", item:null, req:{}, set:{}, go:"base",
      text:"The lighthouse door is unlocked. Stone steps, cold air, the smell of oil." },
    { id:"exitBase", scene:"base", item:null, req:{}, set:{}, go:"dock",
      text:"Back out into the night air." },
    { id:"exitCottage", scene:"cottage", item:null, req:{}, set:{}, go:"dock",
      text:"You pull the cottage door to behind you." },
    { id:"upStairs", scene:"base", item:null, req:{}, set:{}, go:"lamp",
      text:"You climb the iron stairs to the lamp room." },
    { id:"downStairs", scene:"lamp", item:null, req:{}, set:{}, go:"base",
      text:"Down the stairs, careful on the worn steps." },
    { id:"takeCloth", scene:"cottage", item:null, req:{hasCloth:false}, set:{hasCloth:true},
      text:"A folded lens cloth, soft and clean. Just what the great lens needs." },
    { id:"takeMatches", scene:"cottage", item:null, req:{hasMatches:false}, set:{hasMatches:true},
      text:"A tin of matches in the drawer. Dry, thankfully." },
    { id:"takeCan", scene:"cottage", item:null, req:{hasCan:false}, set:{hasCan:true},
      text:"The oil can. Empty, but sound. The drum at the lighthouse base will fill it." },
    { id:"fillCan", scene:"base", item:"can", req:{hasCan:true, canFull:false}, set:{canFull:true},
      text:"You fill the can from the drum. Heavy now, and ready." },
    { id:"cleanLens", scene:"lamp", item:"cloth", req:{hasCloth:true, lensClean:false}, set:{lensClean:true},
      text:"Soot wipes away in slow circles. The glass rings clear again." },
    { id:"pourOil", scene:"lamp", item:"can", req:{canFull:true, oilIn:false}, set:{oilIn:true, canFull:false},
      text:"Oil glugs into the reservoir. The wick drinks it up." },
    { id:"lightLamp", scene:"lamp", item:"matches", req:{lensClean:true, oilIn:true, hasMatches:true, lit:false}, set:{lit:true},
      text:"The match flares. The wick catches, the flame steadies, and light floods the lens." },
    /* Optional kindness: petting the harbor cat never gates the puzzle —
       it only gives Captain Mara one more thing to remember. */
    { id:"petCat", scene:"dock", item:null, req:{catPetted:false}, set:{catPetted:true},
      text:"You scratch the harbor cat behind the ears. She leans into your hand and purrs, loud as a small engine." },
    /* Optional memory: reading the keeper's log never gates the puzzle —
       it gives Captain Mara a second thing to remember: the keeper's father
       kept this light before him, and wrote the same log. */
    { id:"readLog", scene:"cottage", item:null, req:{logRead:false}, set:{logRead:true},
      text:"The log lies open. Your father's hand, forty years back: 'Lamp out. God help the shipping. Lit her by midnight.' Tonight's page is yours to finish." }
  ];
  const byId = {}; ACTIONS.forEach(a => byId[a.id] = a);

  function missingText(s, a){
    if (a.id === "lightLamp"){
      const m = [];
      if (!s.f.lensClean) m.push("the lens is still sooty");
      if (!s.f.oilIn) m.push("the reservoir is empty");
      if (!s.f.hasMatches) m.push("you have nothing to light it with");
      return "Not yet: " + m.join(", ") + ".";
    }
    if (a.id === "openCottage") return "Locked. The cottage key must be somewhere nearby.";
    if (a.id === "fillCan") return s.f.hasCan ? "The can is already full." : "You need the oil can first. It should be in the cottage.";
    if (a.id === "cleanLens") return "The lens is filmed with soot. You need a proper lens cloth.";
    if (a.id === "pourOil") return "The reservoir is empty, and your can is too. Fill it at the drum downstairs.";
    return "That does not work here.";
  }

  function canDo(s, a){
    if (!a || s.scene !== a.scene) return false;
    for (const k in a.req){ if (s.f[k] !== a.req[k]) return false; }
    return true;
  }
  function applyAction(s0, id){
    const a = byId[id];
    if (!a) return { ok:false, state:s0, text:"Nothing happens." };
    if (s0.scene !== a.scene) return { ok:false, state:s0, text:"You cannot do that from here." };
    if (!canDo(s0, a)) return { ok:false, state:s0, text:missingText(s0, a) };
    const s = clone(s0);
    Object.assign(s.f, a.set);
    if (a.go) s.scene = a.go;
    if (s.f.lit) s.won = true;
    return { ok:true, state:s, text:a.text };
  }

  function hintFor(s){
    const f = s.f;
    if (f.lit) return "The lamp is lit. Well kept, keeper.";
    if (!f.hasKey) return "Search the dock. Something glints in the rowboat.";
    if (!f.cottageOpen) return "The brass key fits the cottage door, on the left of the dock.";
    if (!f.hasCloth || !f.hasMatches || !f.hasCan)
      return "Gather your tools in the cottage: cloth on the table, matches in the drawer, oil can by the shelf.";
    if (!f.canFull && !f.oilIn) return "Fill the oil can at the drum inside the lighthouse base.";
    if (!f.lensClean) return "Climb to the lamp room and clean the lens with the cloth.";
    if (!f.oilIn) return "Pour the oil into the lamp reservoir.";
    return "Light the lamp with the matches.";
  }
  function objectiveFor(s){
    const f = s.f;
    if (f.lit) return "Objective complete — the ship is safe";
    if (!f.hasKey) return "Objective: find a way into the cottage";
    if (!f.cottageOpen) return "Objective: unlock the cottage";
    if (!f.hasCloth || !f.hasMatches || !f.hasCan) return "Objective: gather cloth, matches, and the oil can";
    if (!f.canFull && !f.oilIn) return "Objective: fill the oil can at the lighthouse base";
    if (!f.lensClean || !f.oilIn) return "Objective: prepare the lamp — clean lens, add oil";
    return "Objective: light the lamp";
  }
  const ITEMS = [
    { id:"key",     flag:"hasKey",     name:"Brass key" },
    { id:"cloth",   flag:"hasCloth",   name:"Lens cloth" },
    { id:"matches", flag:"hasMatches", name:"Matches" },
    { id:"can",     flag:"hasCan",     name:"Oil can" }
  ];

  /* Captain Mara, of the ship Petrel, speaks over the keeper's hand radio.
     She remembers what the keeper has done: her standing line follows the
     furthest milestone reached, and each milestone earns its own reaction. */
  const CAPTAIN = "Captain Mara · Petrel";
  function toolsGathered(f){ return f.hasCloth && f.hasMatches && f.hasCan; }
  function radioLineFor(s){
    const f = s.f;
    let text;
    if (f.lit) text = f.catPetted
      ? "There she is — light on the water! We're turning for the channel. Thank you, keeper — and tell that harbor cat her keeper came through."
      : "There she is — light on the water! We're turning for the channel. Thank you, keeper.";
    else if (f.oilIn) text = "Oil's in, glass is clean. One match, keeper. Light us home.";
    else if (f.lensClean) text = "Clean glass, you say? Then oil, and flame. We're holding off the rocks.";
    else if (f.canFull) text = "Oil ready. The lens wants cleaning too — soot eats half a beam.";
    else if (toolsGathered(f)) text = "Cloth, matches, can — that's the lot. Fill the can at the drum and climb.";
    else if (f.cottageOpen) text = "You're in. Tools, keeper: cloth, matches, oil can. The rocks are close tonight.";
    else if (f.hasKey) text = "A key? Good. The cottage door, then. We'll keep the horn quiet and wait.";
    else text = "Petrel to keeper: your light is gone and the rocks are near. Are you awake up there?";
    /* Mara remembers the small kindnesses too, not just the milestones. */
    if (f.lit && f.logRead) text += " Write it in the log, keeper. Your father would have.";
    if (f.catPetted && !f.lit) text += " And give that harbor cat a scratch from me — she only trusts keepers who come back.";
    if (f.logRead && !f.lit) text += " That log of yours — your father wrote 'lit her by midnight' the night my father's ship came in. Finish his sentence tonight.";
    return { speaker:CAPTAIN, text };
  }
  const RADIO_EVENTS = {
    takeKey:     "Brass key, is it? Then the cottage, keeper. Hurry — the tide is turning.",
    openCottage: "Door's open. Cloth, matches, oil can. I can almost hear you moving.",
    takeCloth:   "The lens cloth. Soot first, then oil. That's the order my father taught.",
    takeMatches: "Matches. Dry ones, I hope. One good flame is all we need.",
    takeCan:     "The can. Fill it at the drum in the tower base, then climb.",
    fillCan:     "Heavy can, light heart. Up the stairs, keeper.",
    cleanLens:   "Clean glass! Now the oil, and we shall see your beam for miles.",
    pourOil:     "Oil in. Strike the match, keeper. We're watching for it.",
    lightLamp:   "LIGHT! Petrel turning to port — keeper, you beautiful soul, we see it!",
    petCat:      "Was that the harbor cat purring? She never purrs for strangers. A keeper she trusts is a keeper who finishes the night — now, the light.",
    readLog:     "Reading the log? Your father kept that book the night he lit this lamp for my father's ship. Two keepers, two storms. Light it again, keeper."
  };
  function radioEventFor(actionId){
    return RADIO_EVENTS[actionId] ? { speaker:CAPTAIN, text:RADIO_EVENTS[actionId] } : null;
  }
  return { FLAGS, SCENES, ACTIONS, ITEMS, initialState, clone, canDo, applyAction,
           hintFor, objectiveFor, radioLineFor, radioEventFor };
})();
