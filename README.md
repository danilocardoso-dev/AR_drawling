# AR Drawing App

App Android de desenho com realidade aumentada. Sobrepõe uma imagem de referência semitransparente sobre a câmera, ancorada no espaço via AR, para servir de guia de decalque ao desenhar em papel, parede ou qualquer superfície física.

Projeto pessoal — criado porque a maioria dos apps similares no mercado é paga ou carregada de anúncios.

## Stack

- **Framework:** React Native (Expo) + TypeScript
- **Motor AR:** [ViroReact](https://github.com/ReactVision/viro) (`@reactvision/react-viro`) — usa ARCore por trás, no Android
- **Plataforma:** Android (ARCore) — único foco inicial, sem iOS
- **Distribuição:** instalação direta via APK/AAB no próprio celular, sem necessidade de publicar na Play Store

## Pré-requisitos

- Node.js e ambiente React Native configurado (Android Studio, SDK Android, `ANDROID_HOME`)
- Dispositivo Android físico compatível com ARCore ([lista oficial de dispositivos suportados](https://developers.google.com/ar/devices))
- App **Google Play Services for AR** instalado e atualizado no dispositivo de teste
- ⚠️ AR não funciona em emulador — todo teste precisa ser em aparelho físico

## Como rodar

```bash
npm install
npx expo run:android
```

> Ajustar conforme a configuração final do projeto (Expo prebuild costuma ser necessário para módulos nativos como o ViroReact).

## Roadmap

O desenvolvimento está dividido em fases, sem prazos fixos. A ideia é validar a parte mais arriscada (ancoragem AR) antes de investir em UI e funcionalidades em torno dela.

- [ ] **Fase 0 — Preparação do ambiente**
  Validar dispositivo compatível, configurar projeto base a partir do Starter Kit oficial ViroReact + Expo, confirmar permissões de câmera.

- [ ] **Fase 1 — Protótipo do núcleo AR**
  Detecção de plano (ViroARPlaneSelector), ancoragem de uma imagem de teste, controle de opacidade, teste de estabilidade (drift).
  *Critério de saída: tocar numa superfície, ver a imagem fixada, ajustar transparência.*

- [ ] **Fase 2 — Seleção de imagem de referência**
  Galeria (`expo-image-picker`), captura por câmera, preview/crop antes de entrar no modo AR.

- [ ] **Fase 3 — Controles de ajuste na cena AR**
  Slider de opacidade flutuante, pinça para escala, rotação com dois dedos, botão de travar posição, botão de resetar.

- [ ] **Fase 4 — Telas e fluxo completo**
  Tela inicial, navegação entre telas, histórico local de imagens usadas, tela de configurações (AsyncStorage).

- [ ] **Fase 5 — Polimento e estabilidade**
  Tratamento de permissão negada, detecção de dispositivo incompatível, indicador de "procurando superfície", testes em diferentes condições de luz, performance em sessões longas.

- [ ] **Backlog / extras**
  Grade de proporção, filtro de contorno (edge detection), espelhamento da imagem, múltiplas imagens por "projeto", suporte a iOS (ARKit).

## Riscos conhecidos

- ARCore exige boa iluminação e superfícies com textura/contraste — superfícies lisas e brancas podem falhar na detecção de plano.
- Deslizamento (drift) do anchor é uma limitação física do ARCore, não um bug do app.
- ViroReact é lib de terceiros — pode exigir configuração nativa adicional no setup inicial (ver guia oficial de instalação).

## Referências

- [ViroReact — docs oficiais](https://viro-community.readme.io/docs/overview)
- [ViroReact + Expo Starter Kit](https://updates.reactvision.xyz/get-started-with-the-viroreact-and-expo-starter-kit-a9ca88803e5a)
- [Lista de dispositivos compatíveis com ARCore](https://developers.google.com/ar/devices)
