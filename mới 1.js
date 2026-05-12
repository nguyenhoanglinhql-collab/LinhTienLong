
 function chao()
 {
	var x=document.getElementById("num1").value;
	var y=document.getElementById("num2").value;
	var z=document.getElementById("num3").value;
	var so1=parseFloat(x) ||0;
	var so2=parseFloat(y) ||0;
	var so3=parseFloat(z) ||0;
	var tổng=so1+so2+so3;
	document.getElementById("kết quả").innerText="Tổng là:"+tổng;
	}


	 