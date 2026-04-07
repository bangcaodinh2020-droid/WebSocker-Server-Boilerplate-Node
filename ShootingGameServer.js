import BaseServer, {MESSAGETYPE} from './BaseServer.js';


class ShootingGameServer extends BaseServer
{  
    roomPositions = [{x:-5,y:1, z:5}, {x:5,y:1, z:5}, {x:-5,y:1, z:-5}, {x:5,y:1, z:-5}];
	constructor(port)
	{
		super(port);
		this.onEnterRoom.bind(this);
	}
	onEnterRoom(messageObj, websocket)
	{
		console.log("ShootingGameServer");
		var roomId = messageObj.data.roomId;
			var playerId = messageObj.data.playerId;
		        if(this.rooms[roomId] === undefined || this.rooms[roomId] === null)
				this.rooms[roomId] = {players:[]};
			    var len = this.rooms[roomId].players.length;
			
				this.rooms[roomId].players.push({playerId: playerId, roomId: websocket.roomid, name: messageObj.data.name, data:{
					position:this.roomPositions[len],
					direction:{x:"",y:"",z:""},
					action:"",
				}});
				var player={
					playerId: websocket.id,
					roomId: websocket.roomid,
					name: messageObj.data.name
				}
				this.playerInfors.push(player);
				var message ={
						   type:MESSAGETYPE.BroadCastRoom,
						   data:this.playerInfors,
						   roomData: this.rooms[roomId].players,
						   }
				var temp = JSON.stringify(message);
				//ws.send(`Server nhận được: ${message}`);
				console.log("Enter room :" + temp);
				this.broadCastRoom(websocket.roomid,temp);
	}

}

const server = new ShootingGameServer(8080);