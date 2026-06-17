function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase()
  } else {
    return "Not a string"
  }
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
//'data' is of type 'unknown'. คือ type ของ data เป็น unknown และยังไม่ได้เขียนโค้ดให้เช็คข้อมูลของ data จึงเกิด Error ขึ้น
