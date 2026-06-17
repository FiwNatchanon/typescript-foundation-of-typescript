function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase();
  }
  return "Not a string";
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// ❌ Error: Property 'toUpperCase' does not exist on type 'unknown'
  // เพราะ TypeScript ไม่รู้ว่า data เป็น string หรือไม่