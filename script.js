//your JS code here. If required.
function removeColor() {
	const colorSelect = document.getElementById("colorSelect");

	colorSelect.remove(colorSelect.selectedIndex);
}

const button = document.querySelector("input[type='button']");

button.addEventListener("click", removeColor);
