

 // 1 tapsyma 
 // В нескольких предложениях объясните, что такое AJAX и как он помогает загружать данные с сервера без перезагрузки страницы.
 //2. Приведите примеры реальных приложений или сайтов, где используется AJAX.

// не обновляя сайт
// мысалы саған чат gpt тусты ауыстыратын код керек дейлык сен оны іздейсін чат gpt жаңарпай сол кодты көрсетеді 
// google алсақ болады тагыда 

// 2 tapsyrma

// const xhr = new XMLHttpRequest();
// xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts');
// xhr.onload = function() {
//   if (xhr.status === 200) {
//     const data = JSON.parse(xhr.responseText); 
//     data.forEach(post => {
//       console.log(post.title);
//     });
//   } else {
//     console.error('Ошибка загрузки данных:', xhr.status);
//   }
// };
// xhr.send();


// 3 tapsyrma 
// const xhr = new XMLHttpRequest();
// xhr.open('GET','https://jsonplaceholder.typicode.com/posts')
// xhr.onload = function(){
//   if (xhr.status === 200) {
//    const users = JSON.parse(xhr.responseText);
//    renderUserList(users); 
//  } else {
//    console.error('Ошибка загрузки данных:', xhr.status);
//  }
// };
// xhr.onerror = function() {
//  console.error('Ошибка соединения');
// };
// xhr.send();
// function renderUserList(users) {
//    const userList = document.getElementById('userList');
//    users.forEach(user => {
//      const listItem = document.createElement('li');
//      listItem.textContent = `${user.title}`;
//      userList.appendChild(listItem);
//    });
//  } 


//4 tapsyrma
// const xhr = new XMLHttpRequest();
// xhr.open('GET','https://jsonplaceholder.typicode.com/posts')
// xhr.onload = function(){
//   if (xhr.status === 200) {
//    const users = JSON.parse(xhr.responseText);
//    renderUserList(users); 
//  } else {
//    console.error('Ошибка загрузки данных:', xhr.status);
//  }
// };
// xhr.onerror = function() {
//  console.error('Ошибка соединения');
// };
// xhr.send();
// function renderUserList(users) {
//    const userList = document.getElementById('userList');
//    users.forEach(user => {
//      const listItem = document.createElement('li');
//      listItem.textContent = `${user.title},${user.id},${user.body}`;
    
//      userList.appendChild(listItem);
//    });
//  } 

// 5 tapsyrma
/*const xhr = new XMLHttpRequest();
xhr.open('GET','https://jsonplaceholder.typicode.com/posts')
xhr.onload = function(){
  if (xhr.status === 200) {
   const users = JSON.parse(xhr.responseText);
   if (users != undefined || users != null){
    renderUserList(users); 
   }
   else{
    console.log("нет данных")
   }
    
 } else {
   console.error('Ошибка загрузки данных:', xhr.status);
 }
};
xhr.onerror = function() {
 console.error('Ошибка соединения');
};
xhr.send();
function renderUserList(users) {
   const userList = document.getElementById('userList');
   users.forEach(user => {
     const listItem = document.createElement('li');
     listItem.textContent = `${user.title}`;
    
     userList.appendChild(listItem);
   });
 } */

 //6 tapsyrma
 const xhr = new XMLHttpRequest();


    const loading = document.getElementById('loading');
    loading.textContent = 'Загрузка данных...';

    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts');

    xhr.onload = function () {
    
      loading.style.display = 'none';

      if (xhr.status === 200) {
        const users = JSON.parse(xhr.responseText);
        if (users !== undefined && users !== null) {
          renderUserList(users);
        } else {
          console.log("нет данных");
        }
      } else {
        console.error('Ошибка загрузки данных:', xhr.status);
      }
    };

    xhr.onerror = function () {
      loading.textContent = 'Ошибка соединения';
      console.error('Ошибка соединения');
    };

    xhr.send();

    function renderUserList(users) {
      const userList = document.getElementById('userList');
      users.forEach(user => {
        const listItem = document.createElement('li');
        listItem.textContent = `${user.title}`;
        userList.appendChild(listItem);
      });
    }

