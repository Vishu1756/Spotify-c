let songIndex = 0;
let audioElement = new Audio('content/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let forward = document.getElementById('forward');

let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let bound = document.getElementById('bound');
let open_pro = document.getElementById('open_pro');
let right_pro = document.getElementById('right_pro');
let play = document.getElementById('play');

let round_img = document.getElementById('cen_box');

let songs=[
    {songName: "..Dekha tenu pahli pahli..",size:"03:10", filepath:"content/1.mp3",coverpath: "content/1.png"},
    {songName: "..Khaab..",size:"03:39", filepath:"content/2.mp3",coverpath: "content/2.png"},
    {songName: "..Tu mileya..",size:"05:52", filepath:"content/3.mp3",coverpath: "content/3.png"},
    {songName: "..Lofi lovee..",size:"03:42", filepath:"content/4.mp3",coverpath: "content/4.png"},
    {songName: "..Dil besabar..",size:"03:10", filepath:"content/5.mp3",coverpath: "content/5.png"},
    {songName: "..Dil tu jaan tu..",size:"03:17", filepath:"content/6.mp3",coverpath: "content/6.png"},
    {songName: "..Senorita (instrumental)..",size:"03:13", filepath:"content/7.mp3",coverpath: "content/7.png"},
    {songName: "..Senorita..",size:"03:25", filepath:"content/8.mp3",coverpath: "content/8.png"},
    {songName: "..Blue sky..",size:"03:53", filepath:"content/9.mp3",coverpath: "content/9.png"},
    {songName: "..Mi amor..",size:"03:23", filepath:"content/10.mp3",coverpath: "content/10.png"},
]


songItems.forEach((element, i)=> {
  /*  console.log(element, i);  */
    element.getElementsByTagName('img')[0].src = songs[i].coverpath;
    element.getElementsByClassName('songName')[0].innerText = songs[i].songName;
}) 
// hardle play/ pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');

        

        gif.style.opacity = 1;


        bound.style.backgroundColor='aqua';
        

        
        


    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;

        bound.style.backgroundColor='black';

    

    }
    
})


//audioElement.play();
audioElement.addEventListener('timeupdate', () =>{
    progress = parseInt((audioElement.currentTime/audioElement.duration)* 100);
   // console.log(progress);
    myProgressBar.value = progress;

})

myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration)/100;
})

const makeAllPlays = () =>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) =>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
        
        bound.style.backgroundColor= 'aqua';




        

    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) =>{
    element.addEventListener('click', (e) =>{
        makeAllPlays();
        index = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = `content/${index+1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
        gif.style.opacity = 1;
        refresh.innerText = songs[index].songName;

        ref.innerText = songs[index].songName;

        round_img.src=`content/${index+1}.png`;

        right.innerText = songs[index].size;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');

        

       // bound.style.backgroundColor='transparant';

    })
})

document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=9){
        songIndex = 0;
    }
    else{
        songIndex +=1;
    }
    audioElement.src = `content/${songIndex+1}.mp3`;
    audioElement.currentTime = 0;
    audioElement.play();
    refresh.innerText = songs[songIndex].songName;
    ref.innerText = songs[songIndex].songName;

    round_img.src=`content/${songIndex+1}.png`;

   
    
    right.innerText = songs[songIndex].size;
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');

    
    
   // bound.style.backgroundColor='transparant';

})

document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<0){
        songIndex = 9;

    }
    else{
        songIndex -= 1;
    }
    audioElement.src = `content/${songIndex+1}.mp3`;
    
    audioElement.currentTime = 0;
    audioElement.play();
    refresh.innerText = songs[songIndex].songName;
    ref.innerText = songs[songIndex].songName;

    round_img.src=`content/${songIndex+1}.png`;


    right.innerText = songs[songIndex].size;
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');

    
    
   // bound.style.backgroundColor='transparant';

})



// round the playing image



let rtdeg = 0;
setInterval(() => {
    rtdeg++;
   // img.style.transform = `rotate(`+rtdeg+`deg)`;
    round_img.style.transform = `rotate(${rtdeg}deg)`
    

},70);






///   about 

let about = document.getElementById('about');
about.addEventListener('click', ()=>{
    open('spotify1.html');

});

// home 


let home = document.getElementById('home');
home.addEventListener('click', ()=>{
    open('spotify.html');

});




let cen_right = document.getElementById('cen_right');

open_pro.addEventListener('click', ()=>{
    if(play.style.opacity == 1){
        right_pro.innerHTML=`
                <h2>
                    <u>Profile information </u>
                    
                </h2>
                <div class="mid">
                    <p id="0"><img src="content/vishalpro.png" alt="profile"></p>
                    <div class="name">
                        <p><span>Vishal</span> Saini</p>
                        <p>Uid : 841756</p>
                        <p>vishal637848..</p>    
                    </div>
                    
                </div>
                <hr>
                <div class="acc">
                    <h4>Manage your account</h4>
                    <p>Performance</p>
                    <p>Languages</p>
                    <p>AI innovation</p>
                    <p>Downloads</p>
                    <p>Accessibility</p>
                    <span>.</span>
                    
                </div>`
       // right_pro.style.opacity=1;
        play.style.opacity=0;
        

    }
    else{
        play.style.opacity=1;
        right_pro.innerHTML=""
       // right_pro.style.opacity=0;

    }

});



//bound.innerHTML=`<img id="cen_box" src="content/${songIndex+1}.png">`;





