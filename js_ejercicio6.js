const iniciarBtn = document.getElementById('iniciar');
const pausarBtn = document.getElementById('pausar');
const reiniciarBtn = document.getElementById('reiniciar');

var min,sec,ms,count, malt, salt, msalt;
var stopwatch = {
  start: function(){
    ms = 0;
    sec = 0;
    min = 0;
    count = setInterval(function(){
      if(ms == 100){
        ms = 0;
        if(sec == 60){
          sec = 0;
          min++;
        }
        else{
          sec++;
        }
      }
      else{
        ms++;
      }
      
      malt = stopwatch.pad(min);
      salt = stopwatch.pad(sec);
      msalt = stopwatch.pad(ms);
      
      stopwatch.update(malt + ":" + salt + ":" + msalt);
    }, 10);
    },
  stop: function(){
    clearInterval(count);
  },
  
  update: function(txt){
    var temp = document.getElementById("temporizador");
  temp.firstChild.nodeValue = txt;
  },
  
  pad: function(time){
    var temp;
    if(time < 10){
      temp = "0" + time;
    }
    else{
      temp = time;
    }
    return temp;
  }
}

iniciarBtn.addEventListener('click', function(){
  stopwatch.start();
});

pausarBtn.addEventListener('click', function(){
  stopwatch.stop();
});

reiniciarBtn.addEventListener('click', function(){
  stopwatch.stop();
  stopwatch.update("00:00:00");
});