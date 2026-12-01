const select = document.getElementById('generation');
const typeSelect = document.getElementById('type-1');
const type2Select = document.getElementById('type-2');
const isLegendarySelect = document.getElementById('is-legendary');
const isMythicalSelect = document.getElementById('is-mythical');
const pokemon = document.querySelectorAll('div.card-container');

select.addEventListener('change', applyFilter);
typeSelect.addEventListener('change', applyFilter);
type2Select.addEventListener('change', applyFilter);
isLegendarySelect.addEventListener('change', applyFilter);
isMythicalSelect.addEventListener('change', applyFilter);

function applyFilter() {
	let gen = select.value;
	let type1 = typeSelect.value;
	let type2 = type2Select.value;
	let isLegendary = isLegendarySelect.value;
	let isMythical = isMythicalSelect.value;
	const pokemonList = Array.from(pokemon);

	const filtered = pokemonList.filter((p) => {
		return (
			(gen === 'all' || p.dataset.generation === gen) &&
			(type1 === 'all' || p.dataset.type1 === type1) &&
			(type2 === 'all' || p.dataset.type2 === type2) &&
			(isLegendary === 'no' || p.dataset.islegendary === isLegendary) &&
			(isMythical === 'no' || p.dataset.ismythical === isMythical)
		);
	});
	pokemon.forEach((p) => (p.style.display = 'none'));
	filtered.forEach((el) => (el.style.display = 'block'));
}
