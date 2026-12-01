const pHeight = document.getElementById('height');
const pWeight = document.getElementById('weight');
const hpDiv = document.getElementById('hp');
const attackDiv = document.getElementById('attack');
const defenseDiv = document.getElementById('defense');
const spAttackDiv = document.getElementById('sp-attack');
const spDefenseDiv = document.getElementById('sp-defense');
const speedDiv = document.getElementById('speed');
const hpFill = document.getElementsByClassName('hp')[0];
const attackFill = document.getElementsByClassName('attack')[0];
const defenseFill = document.getElementsByClassName('defense')[0];
const spAttackFill = document.getElementsByClassName('sp-attack')[0];
const spDefenseFill = document.getElementsByClassName('sp-defense')[0];
const speedFill = document.getElementsByClassName('speed')[0];

const re = new RegExp(/\d+.\d+/);
const feet = Intl.NumberFormat('en-GB', {
	style: 'unit',
	unit: 'foot',
	unitDisplay: 'narrow',
	maximumFractionDigits: 2
}).format(3.28084 * Number.parseFloat(pHeight.innerText.replace(',', '.').match(re)));
const pounds = Intl.NumberFormat('en-GB', {
	style: 'unit',
	unit: 'pound',
	unitDisplay: 'narrow',
	maximumFractionDigits: 2
}).format(2.20462 * Number.parseFloat(pWeight.innerText.replace(',', '.').match(re)));

pHeight.innerText += ` (${feet})`;
pWeight.innerText += ` (${pounds})`;

const hp = hpDiv.innerText;
const attack = attackDiv.innerText;
const defense = defenseDiv.innerText;
const spAttack = spAttackDiv.innerText;
const spDefense = spDefenseDiv.innerText;
const speed = speedDiv.innerText;

const options = { style: 'percent', maximumFractionDigits: 2 };
hpFill.style.width = Intl.NumberFormat('en-GB', options).format(Number.parseInt(hp) / 255);
attackFill.style.width = Intl.NumberFormat('en-GB', options).format(Number.parseInt(attack) / 181);
defenseFill.style.width = Intl.NumberFormat('en-GB', options).format(Number.parseInt(defense) / 230);
spAttackFill.style.width = Intl.NumberFormat('en-GB', options).format(Number.parseInt(spAttack) / 173);
spDefenseFill.style.width = Intl.NumberFormat('en-GB', options).format(Number.parseInt(spDefense) / 230);
speedFill.style.width = Intl.NumberFormat('en-GB', options).format(Number.parseInt(speed) / 200);
