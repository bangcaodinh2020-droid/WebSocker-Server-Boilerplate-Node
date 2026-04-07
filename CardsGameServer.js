import BaseServer from './BaseServer.js';


class CardsGameServer extends BaseServer
{
	constructor(port)
	{
		super(port);
	}
	
	onStartCardGame(roomId)
	{   
		const roomCards = [...masterCards];
		this.rooms[roomId].players.push({playerId: "dealer", roomId: websocket.roomid, name:"dealer", data:{
					position:{x:"",y:"",z:""},
					direction:{x:"",y:"",z:""},
					action:"",
					cards: roomCards,
					cardTurn: 0,
					callTurn:0,
				}});
	}

	generateCard(roomId)
	{
		const length = this.rooms[roomId].players.length;
		var dealer = this.rooms[roomId].players[length -1];
		for(var cnt = 0; cnt < length -1; cnt++)
		{
			
			var random = Math.floor(Math.random()*52);
			var card = dealer.data.cards[random];
			this.rooms[roomId].players[cnt].data.cards.push({value:card, cardStatus:"back", cardTurn:dealer.data.cardTurn});
			removeItem(dealer.cards, card);
		}
		dealer.data.cardTurn++;
		
		
		
	}
}

const server = new CardsGameServer(8080);