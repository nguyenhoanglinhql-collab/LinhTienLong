function ngaunhien(){
	var red=Math.float(Math.random()*255);
	var blue=Math.float(Math.random()*255);
	var green=Math.float(Math.random()*255);
	var black=Math.float(Math.random()*255);
	var x=document.getElementById
	
}
function dongho(){
var x=new Date();
var y=x.getHours();
var z=x.getMinutes();
var v=x.getSeconds();
var clock= document.getElementById("dongho");
clock.innerHTML=y+":"+z+":"+v;}
setInterval(dongho,1);
	var a=1000;
function demnguoc(){

	var p=Math.floor(a/60)
	var g=a%60;
	var clock= document.getElementById("demnguoc");
document.write(p+":"+g);}