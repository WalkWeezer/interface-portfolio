
var sideBarisHide = true;
function changeSideBarState(){
    var sideBar = document.getElementsByClassName('side_bar')[0];
    var menuBtn = document.getElementById('menu');
    var arrowBtn = document.getElementById('arrow');
    var contentWrapper = document.getElementById('content_wrapper');
    sideBar.classList.add("side_bar_hide");
    sideBar.classList.remove("side_bar_show");
    if (sideBarisHide){
        menuBtn.style.display = 'none';
        arrowBtn.style.display = 'block';
        sideBarisHide = false;
        sideBar.classList.add("side_bar_show");
        sideBar.classList.remove("side_bar_hide");
        contentWrapper.style.paddingLeft = '260px';
    }else{
        menuBtn.style.display = 'block';
        arrowBtn.style.display = 'none';
        sideBarisHide = true;
        sideBar.classList.add("side_bar_hide");
        sideBar.classList.remove("side_bar_show");
        contentWrapper.style.paddingLeft = '75px';
    }
}