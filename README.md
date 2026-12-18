# nickname-generator

A local npm module that generates random nicknames.

## Install locally

```powershell
npm install
npm run build
npm install <path-to-this-folder>
```

## Usage

```ts
import NicknameGenerator, { NicknameGenerator as Generator } from 'nickname-generator';

const generator = new NicknameGenerator({
  separator: '-',
  style: 'lowercase',
  dictionary: 'fruits'
});

console.log(generator.generate());
```

## Output examples

With the default configuration:

```text
rapid-blueberry
```

With a custom separator and uppercase style:

```ts
const generator = new NicknameGenerator({
  separator: '_',
  style: 'uppercase',
  dictionary: 'fruits'
});

console.log(generator.generate());
```

```text
AGILE_GOLD_PINEAPPLE
```

With camel-case styling:

```ts
const generator = new NicknameGenerator({
  separator: ' ',
  style: 'camel',
  dictionary: 'fruits'
});

console.log(generator.generate());
```

```text
Adventurous Crimson Mango
```
