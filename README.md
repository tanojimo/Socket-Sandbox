# Socket Sandbox

Socket Sandbox is a multiplayer game where players can chat and walk in a grassy field

## Description

Socket sandbox has mainly two features.

1. A chatbox to chat with everyone connected to the server
2. A Game area where the player can move around freely

This is a simple game made using socket IO. The clients talk to the socketIO server and gets all player's information and shows it in the screen.

<img width="1918" height="824" alt="image" src="https://github.com/user-attachments/assets/adda5f04-ae12-48f9-8b08-75ff60e3db02" />

## Features

- Completely Working Chat
- Character Movement with WASD Keys
- Working Animations
- Custom Server Connection

## Built With

- HTML
- CSS
- Javascript
- ReactJS
- SocketIO
- Tailwind CSS

## How to Play

Download the latest Server Files from the [Releases](https://github.com/tanojimo/Socket-Sandbox/releases/tag/Server) (Only one person has to download this file and make the server, others can join with the generated link)

After Downloading:

1. Unzip the server.zip file
2. Double click on start.bat
3. Let the script run
4. Copy the generated URL and paste it in the website
5. Click Connect
6. Enjoy

## Building From Source

Download [Node.js 24 LTS](https://nodejs.org/en/download) and [git](https://git-scm.com/install/windows)

Run

```
git clone https://github.com/tanojimo/Socket-Sandbox.git
```

Run

```
cd server
```

Run this to install dependencies

```
npm ci
```

Run the Server

```
npm run dev
```

Run

```
cd socketSandbox
```

Run this to install dependencies

```
npm ci
```

Run the App

```
npm run dev
```

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
