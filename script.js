let screen = document.getElementById("screen");
		let buttons = document.querySelectorAll("button");

		buttons.forEach(button => {
			button.addEventListener("click", () => {
				let value = button.textContent;

				if (value === "C") {
					screen.value = "";
				}
				else if (value === "del") {
					screen.value = screen.value.slice(0, -1);
				}
				else if (value === "=") {
					try {
						screen.value = eval(screen.value);
					}
					catch {
						screen.value = "Error";
					}
				}
				else {
					screen.value += value;
				}
			});
		});