import data from './data';

export type NicknameStyle = 'lowercase' | 'uppercase' | 'camel';
export type NicknameDictionary = 'fruits' | 'vegetables' | 'fruits-and-vegetables';

export type NicknameGeneratorConfig = {
	separator?: string;
	style?: NicknameStyle;
	dictionary?: NicknameDictionary;
};

export class NicknameGenerator {
	separator = '-';
	style = 'lowercase';
	dictionary = 'fruits';

	constructor(config?: NicknameGeneratorConfig) {
		if (config) {
			if (config.separator) {
				this.separator = config.separator;
			}

			if (config.style) {
				this.style = config.style.toLowerCase();
			}

			if (config.dictionary) {
				this.dictionary = config.dictionary.toLowerCase();
			}
		}
	}

	generate() {
		const color = applyStyle(
			data.colors[Math.floor(Math.random() * data.colors.length)],
			this.style
		);

		const segment1 = applyStyle(
			data.adjectives[Math.floor(Math.random() * data.adjectives.length)],
			this.style
		);
		let segment3;
		switch (this.dictionary) {
			case 'fruits':
			case 'vegetables':
			case 'fruits-and-vegetables':
			default:
				segment3 = applyStyle(
					data.fruits[Math.floor(Math.random() * data.fruits.length)],
					this.style
				);
				break;
		}
		return [segment1, color, segment3].join(this.separator);
	}
}

function applyStyle(text: string, style: string): string {
	if (!text) {
		return '';
	}

	switch (style) {
		case 'uppercase':
			return text.toUpperCase();
		case 'camel':
			return text.charAt(0).toUpperCase() + text.slice(1);
		default:
		case 'lowercase':
			return text.toLowerCase();
	}
}
