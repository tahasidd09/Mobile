export const pkr = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPkPhone = (v: string) => /^(\+92|0092|0)3\d{9}$/.test(v.replace(/[\s-]/g, ""));
