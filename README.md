# mobileRickAndMorty

**Aluno:** Luiz Eduardo Lima Coimbra Vinhas  
**Matrícula:** 01803321

## Descrição e objetivo

Aplicação móvel híbrida desenvolvida com Ionic, Angular e Capacitor para consultar personagens e episódios da série Rick and Morty. A aplicação utiliza a Rick and Morty API em tempo de execução e oferece navegação móvel por abas, busca e filtros, paginação com carregamento infinito e estados visuais de carregamento, ausência de resultados e erro de comunicação.

Os dados apresentados não são arquivos locais fixos, mocks ou respostas simuladas: personagens e episódios são obtidos por requisições HTTP à API pública.

## Ambiente de desenvolvimento testado

- SO: Windows 11 Home, versão 26H2, compilação 26300.10251, x64/64 bits.
- Dispositivo: DESKTOP-2EEQGHI.
- Modelo: Acer Aspire A515-45.
- Processador: AMD Ryzen 7 5700U.
- Memória: 12 GB RAM.
- Node.js: 26.13.1.
- npm: 11.20.0.
- Ionic CLI: 7.2.1.
- Angular CLI: 22.3.1.
- Angular: 22.3.3.
- TypeScript instalado: 6.0.3 (faixa declarada no projeto: `~6.0.0`).
- Ionic Angular instalado: 9.1.1 (`@ionic/angular`, declarado como `^9.0.0`).
- Capacitor CLI/Core: 9.2.0.
- RxJS: 7.8.2 (faixa declarada: `~7.8.0`).

As versões exatas das dependências devem ser conferidas em `package.json` e `package-lock.json`. O Ionic CLI instalado globalmente não precisa corresponder necessariamente à versão declarada de `@ionic/angular`.

## Tecnologias e bibliotecas

- Ionic Framework com Angular.
- TypeScript.
- Angular Router.
- Angular `HttpClient`/RxJS para comunicação HTTP.
- Capacitor para empacotamento e integração móvel.
- Ionicons.

## Requisitos para executar em outro computador

### Navegador

- Git.
- Node.js compatível com o Angular/Angular CLI usados pelo projeto.
- npm correspondente ao Node.js instalado.
- Ionic CLI opcional para os comandos `npx ionic`; também pode ser instalado globalmente com `npm install -g @ionic/cli`.
- Conexão ativa com a internet.

O ambiente efetivamente testado neste projeto foi Node.js 26.13.1 e npm 11.20.0 no Windows 11 indicado acima. Em máquinas diferentes, use uma versão compatível com o Angular 22.3.3 e confirme a ferramenta antes de reportar problemas.

### Android, quando aplicável

- Android Studio instalado e atualizado.
- Android SDK e SDK Platform Tools.
- Um Android SDK Platform/API Level compatível com o projeto Android gerado pelo Capacitor.
- Java JDK compatível com o Android Gradle Plugin utilizado pelo projeto gerado.
- Emulador Android criado no Android Studio ou dispositivo físico com depuração USB.
- Drivers USB do fabricante do dispositivo físico, quando necessários.
- Variáveis/configurações locais do Android Studio/SDK configuradas na máquina.

O projeto não versiona neste momento a pasta `android/`; ela deve ser gerada na máquina com `npx cap add android` na primeira configuração. Use a documentação/configuração indicada pelo Android Studio e pelo Capacitor para o Android Gradle Plugin efetivamente instalado, pois versões de JDK, API Level e Gradle podem variar.

## API externa

- Site oficial: https://rickandmortyapi.com/
- Documentação oficial: https://rickandmortyapi.com/documentation
- Endpoint de personagens: https://rickandmortyapi.com/api/character
- Endpoint de episódios: https://rickandmortyapi.com/api/episode

**É necessária conexão com a internet** para executar as consultas à Rick and Morty API. A aplicação consulta os endpoints em tempo de execução; não usa dados fixos ou simulados para substituir as respostas da API.

## Obter e executar em ambiente limpo

Execute os comandos em um terminal apropriado ao sistema operacional.

### 1. Obter o código

```bash
git clone https://github.com/LuizEduardoVinhas/mobileRickAndMorty.git
cd mobileRickAndMorty
```

O repositório deve estar público e o diretório criado deve chamar `mobileRickAndMorty`.

### 2. Instalar dependências

Para uma instalação reprodutível baseada no lockfile:

```bash
npm ci
```

Se `npm ci` não puder ser usado em uma alteração local ainda não sincronizada no lockfile, use:

```bash
npm install
```

Para o ambiente testado, o Ionic CLI global foi instalado com:

```bash
npm install -g @ionic/cli
```

### 3. Executar no navegador

Com o script do projeto:

```bash
npm start
```

O Angular normalmente informa um endereço como `http://localhost:4200`. Também é possível usar a CLI Ionic:

```bash
npx ionic serve
```

A CLI Ionic normalmente inicia em `http://localhost:8100` ou em outra porta disponível caso aquela esteja ocupada.

Mantenha o terminal aberto. Na tela inferior, navegue entre **Personagens** e **Episódios**.

### 4. Compilar o projeto web

```bash
npm run build
```

O build gera a aplicação web em `www/`. Esse diretório é ignorado pelo Git.

### 5. Primeira configuração Android

Com Android Studio, JDK e SDK configurados:

```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

No Android Studio:

1. Aguarde a sincronização do Gradle.
2. Confirme ou instale o SDK/API Level solicitado pelo projeto Android.
3. Configure um emulador virtual ou conecte um dispositivo físico.
4. Em dispositivo físico, habilite as opções de desenvolvedor e a depuração USB e autorize o computador no aparelho.
5. Execute o aplicativo com o botão **Run**.

Se `android/` já tiver sido gerado, não execute `npx cap add android` novamente; use:

```bash
npm run build
npx cap sync android
npx cap open android
```

Depois de executar alterações no código web, sincronize novamente com:

```bash
npm run build
npx cap sync android
```

## Estrutura principal

- `src/app/core/models`: modelos das respostas da API.
- `src/app/core/services`: serviço HTTP da Rick and Morty API.
- `src/app/characters`: tela de personagens.
- `src/app/episodes`: tela de episódios.
- `src/app/tabs`: navegação por abas.
- `capacitor.config.ts`: configuração Capacitor.
- `ionic.config.json`: configuração Ionic.

## Funcionalidades

### Personagens

- Imagem, nome, status, espécie e gênero.
- Origem e localização atual quando fornecidas pela API.
- Busca por nome e filtros por status, espécie e gênero.
- Paginação por carregamento infinito.
- Estados visuais de carregamento, ausência de resultados e erro, com tentativa novamente.

### Episódios

- Nome, código, data de exibição.
- Temporada e número do episódio derivados do código.
- Busca por nome e filtro por código.
- Paginação por carregamento infinito.
- Estados visuais de carregamento, ausência de resultados e erro, com tentativa novamente.

## Licença

Este projeto está licenciado sob MIT; consulte o arquivo `LICENSE` na raiz.
