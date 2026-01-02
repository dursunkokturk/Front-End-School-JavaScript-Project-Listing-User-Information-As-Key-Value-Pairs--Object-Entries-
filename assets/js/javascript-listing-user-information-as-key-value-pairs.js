/*

Kullanıcı Bilgilerini Key-Value Olarak Listeleme

Aşağıda bir kullanıcıya ait bilgiler bir object içinde tutulmaktadır.

let user = {
  name: "Mehmet",
  age: 32,
  role: "admin"
};

Object.entries() kullanarak:

    Tüm key–value çiftlerini console’a yazdırınız.

*/

let user = {
  name: "Mehmet",
  age: 32,
  role: "admin"
};

let keyValue = Object.entries(user);
console.log(keyValue);