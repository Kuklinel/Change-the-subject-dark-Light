//сохранение выбранной темы в localStorage (BOM)
function appleTheme(){
  //theme = localStorage.getItem('theme');//позволяет получить данные из localStorage и сохранить  цвет в переменную
  //document.body.style.background = theme === "dark" "#111" : "#fff";//если тема темная, то фон будет черным, если светлая, то белым
 // document.body.style.color = theme === "dark" "#fff" : "#111";//если тема темная, то текст будет белым, если светлая, то черным  
  let  btn = document.getElementById('learn');
  document.body.style.background = "black";
}
//appleTheme();

//Код смены темы для второй кнопки
function  toogleTheme(){
   theme = localStorage.getItem('theme');//позволяет получить данные из localStorage и сохранить  цвет в переменную
    document.body.style.background = theme === "dark" ? "#111" : "#fff";//если тема темная, то фон будет черным, если светлая, то белым
    document.body.style.color = theme === "dark" ? "#fff" : "#111";//если тема темная, то текст будет белым, если светлая, то черным 
}


//обработка нажатия левой кнопкой Поменять тему
document.getElementById('toogle').onclick = () =>{
  //theme равна цвету из браузера
  theme = localStorage.getItem('theme') === "dark" ? "light" : "dark";//если тема темная, то она будет светлой, если светлая, то темной 
  localStorage.setItem('theme', theme);//сохранение темы в localStorage
  toogleTheme();
} 