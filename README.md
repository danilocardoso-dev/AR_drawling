# AR Drawing App

Aplicativo Android de desenho com **Realidade Aumentada**, desenvolvido para utilizar imagens de referência como guia visual durante desenhos em superfícies físicas.

A aplicação sobrepõe uma imagem semitransparente à visualização da câmera e utiliza **ARCore**, através do **ViroReact**, para posicionar e manter essa referência ancorada no ambiente.

O projeto surgiu como uma alternativa pessoal a aplicativos semelhantes que normalmente possuem limitações, anúncios ou recursos pagos.

---

## Objetivo

Permitir que o usuário:

* escolha uma imagem de referência;
* posicione essa imagem sobre uma superfície física;
* ajuste escala, rotação e transparência;
* utilize a referência como guia para desenhar em papel, parede ou outras superfícies.

O principal desafio técnico do projeto é garantir uma experiência de AR estável e simples de utilizar, especialmente durante a detecção de superfícies e manutenção do posicionamento da imagem.

---

## Tecnologias

* **React Native**
* **Expo**
* **TypeScript**
* **ViroReact**
* **ARCore**
* **Android**

### Realidade Aumentada

O projeto utiliza `@reactvision/react-viro` para integração com recursos de realidade aumentada.

No Android, o ViroReact utiliza **ARCore** para:

* detecção de planos;
* posicionamento de objetos no ambiente;
* criação de anchors;
* rastreamento espacial.

---

## Arquitetura da experiência

O fluxo planejado da aplicação é:

```text
Seleção de imagem
        ↓
Preview / preparação
        ↓
Inicialização da sessão AR
        ↓
Detecção de superfície
        ↓
Posicionamento da imagem
        ↓
Ajustes de escala / rotação / opacidade
        ↓
Imagem ancorada como referência
```

A estratégia de desenvolvimento prioriza primeiro a validação do núcleo de realidade aumentada antes da construção completa da interface.

---

## Funcionalidades planejadas

### Core AR

* Detecção de superfícies com `ViroARPlaneSelector`
* Posicionamento de imagem no ambiente
* Ancoragem espacial da referência
* Controle de transparência
* Escala por gesto de pinça
* Rotação por gestos
* Reset de posicionamento
* Bloqueio da posição da imagem

### Imagens

* Seleção pela galeria
* Captura utilizando câmera
* Preview antes da sessão AR
* Ajustes básicos da imagem

### Aplicação

* Tela inicial
* Histórico local de imagens utilizadas
* Configurações persistentes
* Tratamento de permissões
* Detecção de dispositivos incompatíveis
* Feedback durante busca por superfícies

---

## Stack

| Camada                 | Tecnologia   |
| ---------------------- | ------------ |
| Aplicação              | React Native |
| Linguagem              | TypeScript   |
| Ambiente               | Expo         |
| Realidade Aumentada    | ViroReact    |
| Tracking AR            | ARCore       |
| Plataforma inicial     | Android      |
| Persistência planejada | AsyncStorage |

---

## Pré-requisitos

Para executar o projeto é necessário:

* Node.js
* Android Studio
* Android SDK configurado
* variável `ANDROID_HOME`
* dispositivo Android físico compatível com ARCore
* Google Play Services for AR instalado e atualizado

> O desenvolvimento e os testes de realidade aumentada são realizados em dispositivo físico compatível com ARCore.

---

## Executando o projeto

```bash
npm install
npx expo run:android
```

Como o ViroReact utiliza módulos nativos, pode ser necessário utilizar o fluxo de **Expo Prebuild** durante a configuração do ambiente.

---

## Roadmap

O desenvolvimento está dividido em fases para validar primeiro os componentes de maior risco técnico.

### Fase 0 — Ambiente

* [ ] Validar dispositivo compatível com ARCore
* [ ] Configurar projeto base
* [ ] Integrar ViroReact
* [ ] Configurar permissões de câmera

### Fase 1 — Núcleo AR

* [ ] Detectar superfícies
* [ ] Posicionar imagem de teste
* [ ] Criar anchor espacial
* [ ] Implementar controle de opacidade
* [ ] Avaliar estabilidade e drift

**Critério de conclusão:** selecionar uma superfície, posicionar uma imagem e mantê-la ancorada enquanto a câmera se movimenta.

### Fase 2 — Seleção de imagem

* [ ] Seleção pela galeria
* [ ] Captura pela câmera
* [ ] Preview da imagem
* [ ] Preparação para utilização em AR

### Fase 3 — Controles AR

* [ ] Controle de opacidade
* [ ] Escala com gesto de pinça
* [ ] Rotação
* [ ] Bloqueio de posição
* [ ] Reset da cena

### Fase 4 — Aplicação completa

* [ ] Tela inicial
* [ ] Navegação
* [ ] Histórico local
* [ ] Configurações
* [ ] Persistência com AsyncStorage

### Fase 5 — Estabilidade

* [ ] Tratamento de permissões
* [ ] Dispositivos incompatíveis
* [ ] Feedback durante detecção de superfície
* [ ] Testes em diferentes condições de iluminação
* [ ] Avaliação de performance em sessões longas

---

## Backlog

Possíveis evoluções futuras:

* filtro de contorno / edge detection;
* grade de proporção;
* espelhamento de imagem;
* múltiplas referências por projeto;
* gerenciamento de projetos;
* suporte a iOS utilizando ARKit.

---

## Desafios técnicos

### Estabilidade do tracking

A precisão da realidade aumentada depende das informações capturadas pela câmera e pelos sensores do dispositivo.

Superfícies com pouca textura ou ambientes com iluminação inadequada podem reduzir a qualidade da detecção.

### Drift

Pequenos deslocamentos do objeto virtual podem ocorrer durante sessões prolongadas devido às limitações naturais do rastreamento espacial.

### Compatibilidade

A experiência depende de um dispositivo Android com suporte ao ARCore.

### Integração nativa

Como o ViroReact depende de funcionalidades nativas, algumas configurações adicionais podem ser necessárias mesmo utilizando Expo.

---

## Motivação

Este é um projeto pessoal criado tanto para resolver uma necessidade prática quanto para explorar desenvolvimento mobile com tecnologias de realidade aumentada.

O projeto também serve como estudo de:

* integração entre React Native e APIs nativas;
* tracking espacial;
* interação por gestos;
* arquitetura de aplicações mobile;
* limitações e comportamento de sistemas AR em dispositivos reais.

---

## Status

**Em desenvolvimento.**

O foco atual está na validação do núcleo de realidade aumentada e na estabilidade do posicionamento da imagem antes da implementação das demais funcionalidades.

---

## Referências

* [ViroReact](https://github.com/ReactVision/viro)
* [ViroReact Documentation](https://viro-community.readme.io/docs/overview)
* [ViroReact + Expo Starter Kit](https://updates.reactvision.xyz/get-started-with-the-viroreact-and-expo-starter-kit-a9ca88803e5a)
* [ARCore Supported Devices](https://developers.google.com/ar/devices)
