type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return (user.age ?? 0) >= 18;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ
// 'user.age' is possibly 'undefined'. เนื่องจาก age เป็น Optional Property จึงทำให้ Value ของ age อาจจะเป็น undefined ได้ จึงต้องใช้ Nullish Coalescing (??) เพื่อกำหนดให้ Value เป็น 0 กรณีที่ age เป็น undefined