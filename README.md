# mobileRickAndMorty

**Aluno:** Luiz Eduardo Lima Coimbra Vinhas  
**Matrícula:** 01803321

## Visão do projeto

Aplicação móvel híbrida desenvolvida em Ionic + Angular para consultar personagens e episódios da Rick and Morty API em tempo de execução. O projeto possui navegação por abas, filtros suportados pela API, paginação por carregamento infinito e estados visuais de carregamento, vazio e erro.

## Tecnologias e versões registradas

- Ionic CLI 7.2.1
- Ionic Angular 9
- Angular 22.3.3
- Angular CLI 22.3.1
- TypeScript 6.0
- Capacitor 9.2
- RxJS 7.8
- Node.js 26.13.1
- npm 11.20.0
- Windows 10/11 (documentação validada neste ambiente)

Consulte `package.json` e `package-lock.json` como fontes das dependências exatas.

## Pré-requisitos

Para navegador:

- Git
- Node.js compatível com Angular 22 (Node.js 20.19+ ou 22.12+, conforme requisitos oficiais da ferramenta)
- npm
- Ionic CLI (`npm install -g @ionic/cli`)

Para Android:

- Android Studio atualizado
- Android SDK/SDK Platform Tools
- Emulador Android configurado ou dispositivo com depuração USB
- Java JDK compatível com a versão do Android Gradle Plugin instalada pelo Capacitor

O aplicativo precisa de conexão com a internet para consultar a API. Os dados não são armazenados como substitutos locais e não há backend próprio.

## APIs utilizadas

- Site: https://rickandmortyapi.com/
- Documentação: https://rickandmortyapi.com/documentation
- Personagens: https://rickandmortyapi.com/api/character
- Episódios: https://rickandmortyapi.com/api/episode

## Instalação limpa em outro computador

```bash
git clone https://github.com/LuizEduardoVinhas/mobileRickAndMorty.git
cd mobileRickAndMorty
npm ci
```

## Executar no navegador

```bash
npm start
```

Abra o endereço informado pelo terminal (normalmente `http://localhost:4200`). Também é possível usar:

```bash
npx ionic serve
```

## Compilar

```bash
npm run build
```

Os arquivos web são gerados em `www/`.

## Android com Capacitor

Na primeira configuração em uma máquina nova:

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

No Android Studio:

1. Aguarde o Gradle sincronizar.
2. Configure um emulador ou conecte um dispositivo físico.
3. Execute o aplicativo pelo botão Run.

Após alterações do código web:

```bash
npm run build
npx cap sync android
```

Em Linux/macOS, use os comandos equivalentes no terminal. Para execução em dispositivo físico, habilite a Depuração USB e aceite a autorização no aparelho.

## Estrutura principal

- `src/app/core/models`: interfaces das respostas da API
- `src/app/core/services`: comunicação HTTP
- `src/app/characters`: tela de personagens
- `src/app/episodes`: tela de episódios
- `src/app/tabs`: navegação móvel

## Funcionalidades

- Personagens: nome, imagem, status, espécie, gênero, origem e localização.
- Episódios: nome, código, data de exibição e temporada/episódio derivados do código.
- Filtros por parâmetros suportados pela API.
- Paginação por carregamento infinito.
- Estados de carregamento, vazio e erro.
