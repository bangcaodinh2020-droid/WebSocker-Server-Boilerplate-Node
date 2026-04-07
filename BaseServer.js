//install: npm install ws
import { WebSocketServer } from "ws";

export const MESSAGETYPE={
		EnterRoom: "EnterRoom",
		ExitRoom:"ExitRoom",
		Moving:"Moving",
		Shooting:"Shooting",
		Running:"Running",
		LieDown:"LieDown",
		Dead:"Dead",
		BroadCastAll:"BroadCastAll",
		BroadCastRoom:"BroadCastRoom",
		Close:"Close",
	}
export default class BaseServer{
	wss = null;
	players = [];
	rooms=[];
	roomIndex = 1;
	playerInfors=[];
    masterCards=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52];

	

	constructor(portNumber)
	{
		this.wss = new WebSocketServer({ port: portNumber });
		
		this.wss.on("connection", (ws) => {
		  console.log("Client connected!");
		  
		  this.players.push(ws);
		  ws.id = this.players.length;
		  ws.roomid = this.roomIndex;
		  if((ws.id % 4)===0)
			  this.roomIndex++;
		  
		  
		  
		  var player={
				playerId: ws.id,
				roomId: ws.roomid,
			}
		   var message ={
		   type:MESSAGETYPE.BroadCastAll,
		   data:player
		   }
		   var temp = JSON.stringify(message);
		   this.broadCast(temp);
		   console.log("players => " + this.players.length);
		  
		  ws.on("message", (message) => {
			  
			this.process(message.toString(), ws);
			
			
		  });
		 

		  ws.on("close", (message) => {
			console.log("Client disconnected =>" + message.toString());
			
			this.process(null,ws);
			
		  });
		});
		
		console.log("WebSocket server running at ws://localhost:8080");

	}

	broadCast(message)
	{
		this.players.forEach(player=>{
			
			player.send(message);
		});
	}


	broadCastRoom(roomId, message)
	{
		this.players.forEach(player=>{
			if(player.roomid === roomId)
			player.send(message);
		});
	}



    process(message=null, ws)
	{
		
		var messageObj = (message !== null) ? JSON.parse(message) : {type:MESSAGETYPE.Close, data:{playerId: ws.id, roomId: ws.roomid}};
		console.log(messageObj);
		if(messageObj.type !== undefined && messageObj.type !== null)
		{
			var roomId = messageObj.data.roomId;
			var playerId = messageObj.data.playerId;
			if(messageObj.type === MESSAGETYPE.EnterRoom)
			{
				this.onEnterRoom(messageObj, ws);
			}
			else if(messageObj.type === MESSAGETYPE.ExitRoom)
			{
				this.onExitRoom(messageObj, ws);
			}
			else if(messageObj.type === MESSAGETYPE.Close)
			{
				
				this.onClose(messageObj, ws);
				
			}
			else if(messageObj.type === MESSAGETYPE.Moving)
			{
				this.onMoving(messageObj, ws);
			}
				
			
		}
	}

	onEnterRoom(messageObj, websocket)
	{
		var roomId = messageObj.data.roomId;
			var playerId = messageObj.data.playerId;
		if(this.rooms[roomId] === undefined || this.rooms[roomId] === null)
				this.rooms[roomId] = {players:[]};
			
				this.rooms[roomId].players.push({playerId: playerId, roomId: websocket.roomid, name: messageObj.data.name, data:{
					position:{x:"",y:"",z:""},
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
				//ws.send(`Server received: ${message}`);
				console.log("Enter room :" + temp);
				this.broadCastRoom(websocket.roomid,temp);
	}

	onExitRoom(messageObj, websocket)
	{
			var roomId = messageObj.data.roomId;
			var playerId = messageObj.data.playerId;
			console.log(this.rooms);
			if(this.rooms[roomId] !== undefined && this.rooms[roomId] !== null)
			{
				removePlayer(this.rooms[roomId].players, playerId);
				//removePlayer(playerInfors, playerId)
				var message ={
						   type:MESSAGETYPE.BroadCastRoom,
						   data:this.playerInfors,
						   roomData: this.rooms[roomId].players,
						   }
				var temp = JSON.stringify(message);
				this.broadCastRoom(websocket.roomid,temp);
			}
		
	}

	onMoving(messageObj, websocket)
	{
		var roomId = messageObj.data.roomId;
		var playerId = messageObj.data.playerId;
				this.rooms[roomId].players.forEach(player=>{
					if(player.playerId === playerId)
					{
						player.data.position = messageObj.data.position;
						player.data.direction = messageObj.data.direction;
						player.data.action = messageObj.data.action;
						console.log("playerId:" + playerId + " at, x:" + player.data.position.x + " ,y:" + player.data.position.y + ",z:" + player.data.position.z);
					}
				}) ;
				
				var message ={
						   type:MESSAGETYPE.Moving,
						   //data:playerInfors,
						   roomData: this.rooms[roomId].players,
						   }
				var temp = JSON.stringify(message);
				this.broadCastRoom(websocket.roomid,temp);
		
	}

	onClose(messageObj, websocket)
	{
		var roomId = messageObj.data.roomId;
		var playerId = messageObj.data.playerId;
		this.onExitRoom(messageObj, websocket);
		removePlayer(this.playerInfors, playerId);
		removeItem(this.players, websocket);
		console.log("players => " + this.players.length);
		
	}

	
	
}
function removePlayer(players, playerId)
	{
		var cnt = 0;
		var ret = [];
		for(; cnt < players.length; cnt++)
		{
			if(players[cnt] !== undefined && players[cnt] !== null && players[cnt].playerId === playerId)
			{
				ret = removeItem(players, players[cnt]);
				return ret;
			}
		}	
	}

export function removeItem(array, item)
{
	let index = array.indexOf(item); // Find the index of the item to remove

	if (index !== -1) {
	  array.splice(index, 1); // Remove 1 item at the found index
	}
	return array;

}

//const server = new BaseServer();



