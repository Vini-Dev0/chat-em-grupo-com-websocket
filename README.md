# Chat em Tempo Real com WebSocket

Aplicacao simples de chat em tempo real criada com Node.js, Express e Socket.IO.

O projeto serve uma pagina HTML pelo Express e usa Socket.IO para manter a comunicacao em tempo real entre os usuarios conectados.

## Tecnologias

- Node.js
- Express
- Socket.IO
- EJS
- jQuery

## Como funciona

- O servidor Express entrega os arquivos estaticos da pasta `src/public`.
- O Socket.IO fica anexado ao mesmo servidor HTTP usado pelo Express.
- Quando um usuario conecta, o servidor exibe o id do socket no terminal.
- As mensagens enviadas sao guardadas em memoria enquanto o servidor estiver rodando.
- Ao conectar, o usuario recebe as mensagens anteriores pelo evento `previousMessage`.
- Quando uma nova mensagem e enviada, ela e emitida para os outros usuarios conectados pelo evento `receivedMessage`.

## Estrutura

```txt
src/
  app.js              Configuracao do Express
  server.js           Inicializacao do servidor HTTP e Socket.IO
  public/
    index.html        Interface do chat
    styles.css        Estilos da pagina
```

## Instalacao

Instale as dependencias:

```bash
npm install
```

## Executando

Inicie o servidor em modo desenvolvimento:

```bash
npm run dev
```

Se o modo `--watch` apresentar erro no seu ambiente, rode diretamente:

```bash
node src/server.js
```

Depois acesse:

```txt
http://localhost:3000
```

## Eventos Socket.IO

### `connection`

Executado quando um cliente se conecta ao servidor.

### `previousMessage`

Enviado do servidor para o cliente assim que ele conecta, contendo as mensagens ja enviadas.

### `sendMessage`

Enviado pelo cliente para o servidor quando uma nova mensagem e submetida no formulario.

### `receivedMessage`

Enviado pelo servidor para os demais clientes conectados quando uma nova mensagem chega.

## Observacoes

As mensagens ficam armazenadas apenas em memoria. Ao reiniciar o servidor, o historico e perdido.
