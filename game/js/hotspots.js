"use strict";
/* The Night Keeper — hotspots: what can be clicked, where the keeper stands
   to use it, and the verb the cursor shows. Pure data plus small label
   functions of the state; the Node test checks every hotspot has a stand
   point inside its scene. */
const EXAMINES = {
  boatAfter:"Just an empty boat now, rocking against the pier.",
  barrel:"Rain barrels. Nothing but cold water and the smell of tar.",
  crate:"Supply crates: rope, nails, lamp wicks of the wrong size. Nothing you need tonight.",
  cat:"The harbor cat. She watches the ship, unimpressed. She has seen worse nights — and keepers.",
  catAfter:"The harbor cat, still purring. She head-butts your boot once, for luck, then goes back to watching the ship.",
  shipDock:"Running lights, closer than they should be. The rocks wait between that ship and the harbor.",
  shipBase:"Through the window: the ship is feeling for the channel. It needs your light.",
  shipLamp:"From the gallery the ship looks small and brave. Light the lamp and it will find its way.",
  toolbox:"Wrenches and spare bolts. The lamp needs oil and a clean lens, not repairs.",
  bed:"Your narrow bed. Sleep can wait until the light is back.",
  drumAfter:"The drum gurgles, still half full of oil.",
  lensAfter:"The lens rings clear. It only wants a flame now.",
  reservoirFull:"The reservoir is full, the wick dark with oil. Strike a match."
};
/* stand: where the keeper walks before the hotspot answers (feet position).
   verb: what the cursor label promises — "Use", "Take", "Open", "Look". */
const HOTSPOTS = [
  { scene:"dock", id:"boat", x:300,y:440,w:225,h:80, stand:{x:410,y:528}, verb:st=>st.f.hasKey?"Look at":"Search",
    label:st=>st.f.hasKey?"Rowboat":"Search the rowboat",
    act:st=>st.f.hasKey?{text:EXAMINES.boatAfter}:{action:"takeKey"} },
  { scene:"dock", id:"cat", x:190,y:408,w:70,h:40, stand:{x:225,y:522}, verb:st=>st.f.catPetted?"Look at":"Pet",
    label:()=>"Harbor cat",
    act:st=>st.f.catPetted?{text:EXAMINES.catAfter}:{action:"petCat"} },
  { scene:"dock", id:"barrel", x:556,y:424,w:64,h:84, stand:{x:588,y:528}, verb:()=>"Look at",
    label:()=>"Barrels", act:()=>({text:EXAMINES.barrel}) },
  { scene:"dock", id:"crate", x:180,y:436,w:86,h:70, stand:{x:223,y:528}, verb:()=>"Look at",
    label:()=>"Supply crates", act:()=>({text:EXAMINES.crate}) },
  { scene:"dock", id:"ship", x:520,y:300,w:170,h:70, stand:{x:605,y:520}, verb:()=>"Look at",
    label:()=>"The approaching ship", act:()=>({text:EXAMINES.shipDock}) },
  { scene:"dock", id:"cottageDoor", x:88,y:352,w:72,h:118, stand:{x:124,y:500}, verb:st=>st.f.cottageOpen?"Enter":"Open",
    label:st=>st.f.cottageOpen?"Enter the cottage":"Cottage door",
    act:st=>st.f.cottageOpen?{action:"enterCottage"}:{action:"openCottage"} },
  { scene:"dock", id:"lightDoor", x:806,y:360,w:52,h:112, stand:{x:832,y:500}, verb:()=>"Enter",
    label:()=>"Enter the lighthouse", act:()=>({action:"enterBase"}) },
  { scene:"base", id:"door", x:50,y:245,w:110,h:235, stand:{x:105,y:500}, verb:()=>"Leave by",
    label:()=>"Out to the dock", act:()=>({action:"exitBase"}) },
  { scene:"base", id:"window", x:295,y:105,w:180,h:160, stand:{x:385,y:500}, verb:()=>"Look through",
    label:()=>"Window", act:()=>({text:EXAMINES.shipBase}) },
  { scene:"base", id:"drum", x:590,y:330,w:110,h:155, stand:{x:645,y:505}, verb:st=>(st.f.hasCan&&!st.f.canFull)?"Fill the can at":"Look at",
    label:()=>"Oil drum",
    act:st=>(st.f.hasCan&&!st.f.canFull)?{action:"fillCan"}:{text:st.f.canFull?EXAMINES.drumAfter:"The oil drum. Heavy, full, and useless without a can to carry it."} },
  { scene:"base", id:"toolbox", x:420,y:428,w:130,h:60, stand:{x:485,y:508}, verb:()=>"Look at",
    label:()=>"Toolbox", act:()=>({text:EXAMINES.toolbox}) },
  { scene:"base", id:"stairs", x:765,y:120,w:190,h:360, stand:{x:815,y:470}, verb:()=>"Climb",
    label:()=>"Stairs to the lamp room", act:()=>({action:"upStairs"}) },
  { scene:"cottage", id:"door", x:34,y:230,w:94,h:240, stand:{x:81,y:492}, verb:()=>"Leave by",
    label:()=>"Out to the dock", act:()=>({action:"exitCottage"}) },
  { scene:"cottage", id:"shelf", x:110,y:240,w:190,h:80, stand:{x:225,y:470}, verb:st=>st.f.hasCan?"Look at":"Take",
    label:st=>st.f.hasCan?"Shelf":"Oil can",
    act:st=>st.f.hasCan?{text:"Books, a chipped mug, and the keeper's log. The last entry reads: 'Lamp out. God help the shipping.'"}:{action:"takeCan"} },
  { scene:"cottage", id:"table", x:365,y:330,w:240,h:140, stand:{x:470,y:492}, verb:st=>st.f.hasCloth?"Look at":"Take",
    label:st=>st.f.hasCloth?"Table":"Lens cloth",
    act:st=>st.f.hasCloth?{text:"Tea gone cold. The log book lies open, waiting for a better ending."}:{action:"takeCloth"} },
  { scene:"cottage", id:"radio", x:502,y:288,w:92,h:80, stand:{x:540,y:492}, verb:()=>"Listen to",
    label:()=>"Radio — Captain Mara", act:()=>({radio:true}) },
  { scene:"cottage", id:"drawer", x:635,y:290,w:170,h:180, stand:{x:720,y:492}, verb:st=>st.f.hasMatches?"Look in":"Search",
    label:st=>st.f.hasMatches?"Drawer":"Search the drawer",
    act:st=>st.f.hasMatches?{text:"String, buttons, and a photograph of calmer seas."}:{action:"takeMatches"} },
  { scene:"cottage", id:"bed", x:685,y:420,w:250,h:80, stand:{x:800,y:512}, verb:()=>"Look at",
    label:()=>"Bed", act:()=>({text:EXAMINES.bed}) },
  { scene:"lamp", id:"lens", x:358,y:118,w:244,h:244, stand:{x:400,y:520}, verb:st=>st.f.lensClean?"Look at":"Clean",
    label:st=>st.f.lensClean?"The great lens":"Clean the lens",
    act:st=>st.f.lensClean?{text:EXAMINES.lensAfter}:{action:"cleanLens"} },
  { scene:"lamp", id:"reservoir", x:424,y:388,w:112,h:74, stand:{x:480,y:520}, verb:st=>st.f.oilIn?"Look at":"Fill",
    label:st=>st.f.oilIn?"Oil reservoir":"Fill the reservoir",
    act:st=>st.f.oilIn?{text:EXAMINES.reservoirFull}:{action:"pourOil"} },
  { scene:"lamp", id:"burner", x:458,y:318,w:44,h:44, stand:{x:545,y:520}, verb:()=>"Light",
    label:()=>"Light the lamp", act:()=>({action:"lightLamp"}) },
  { scene:"lamp", id:"window", x:700,y:130,w:220,h:200, stand:{x:800,y:520}, verb:()=>"Look at",
    label:()=>"The ship", act:()=>({text:EXAMINES.shipLamp}) },
  { scene:"lamp", id:"stairs", x:26,y:370,w:170,h:120, stand:{x:110,y:500}, verb:()=>"Go down",
    label:()=>"Stairs down", act:()=>({action:"downStairs"}) }
];
const WRONG_ITEM = {
  key:"The key does not help here.",
  cloth:"The cloth is for the lens, not this.",
  matches:"Better not waste matches. The lamp is where they belong.",
  can:"The oil can does not belong here."
};
/* Where the keeper stands when a scene opens (feet position, viewBox units). */
const SCENE_ENTRY = {
  dock:{x:660,y:528}, base:{x:180,y:505}, lamp:{x:140,y:520}, cottage:{x:150,y:492}
};
