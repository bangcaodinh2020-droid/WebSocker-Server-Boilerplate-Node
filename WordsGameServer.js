import BaseServer from './BaseServer.js';


class WordsGameServer extends BaseServer
{
	constructor(port)
	{
		super(port);
	}
}

const server = new WordsGameServer(8080);