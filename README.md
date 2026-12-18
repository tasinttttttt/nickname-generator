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
