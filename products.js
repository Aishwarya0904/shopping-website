const products = [
  // MEN
  { id: 1, name: "Men Printed T-Shirt", category: "Men", price: 499, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" },
  { id: 2, name: "Men Hoodie", category: "Men", price: 999, img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990" },
  { id: 3, name: "Men Casual Shirt", category: "Men", price: 899, img: "https://images.unsplash.com/photo-1603252109303-2751441dd157" },
  { id: 4, name: "Men Jeans", category: "Men", price: 1499, img: "https://images.unsplash.com/photo-1583001809873-a128495da465" },
  { id: 5, name: "Men Jacket", category: "Men", price: 1999, img: "https://images.unsplash.com/photo-1520975916090-3105956dac38" },
  { id: 6, name: "Men Polo T-Shirt", category: "Men", price: 799, img: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d" },
  { id: 7, name: "Men Sweatshirt", category: "Men", price: 1199, img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7" },
  { id: 8, name: "Men Formal Shirt", category: "Men", price: 1299, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c" },
  { id: 9, name: "Men Shorts", category: "Men", price: 599, img: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0" },
  { id: 10, name: "Men Blazer", category: "Men", price: 2999, img: "https://images.unsplash.com/photo-1593030761820-0b3b8c2e58d7" },

  // WOMEN
  { id: 11, name: "Women Dress", category: "Women", price: 1499, img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b" },
  { id: 12, name: "Women Kurti", category: "Women", price: 999, img: "https://images.unsplash.com/photo-1618354691321-e851c56960d9" },
  { id: 13, name: "Women Saree", category: "Women", price: 1999, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c" },
  { id: 14, name: "Women Top", category: "Women", price: 699, img: "https://images.unsplash.com/photo-1520975661595-6453be3f7070" },
  { id: 15, name: "Women Jeans", category: "Women", price: 1299, img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246" },
  { id: 16, name: "Women Jacket", category: "Women", price: 1899, img: "https://images.unsplash.com/photo-1520975693410-001c7f7e1d4b" },
  { id: 17, name: "Women Skirt", category: "Women", price: 899, img: "https://images.unsplash.com/photo-1583496661160-fb5886a13d11" },
  { id: 18, name: "Women Hoodie", category: "Women", price: 1199, img: "https://images.unsplash.com/photo-1520975869019-4d0f7c3a9b11" },
  { id: 19, name: "Women Gown", category: "Women", price: 2499, img: "https://images.unsplash.com/photo-1520975916090-3105956dac38" },
  { id: 20, name: "Women Ethnic Set", category: "Women", price: 1999, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c" },

  // KIDS
  { id: 21, name: "Kids T-Shirt", category: "Kids", price: 399, img: "https://images.unsplash.com/photo-1518837695005-2083093ee35b" },
  { id: 22, name: "Kids Dress", category: "Kids", price: 799, img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9" },
  { id: 23, name: "Kids Hoodie", category: "Kids", price: 999, img: "https://images.unsplash.com/photo-1520974735194-62b41e8c4e0c" },
  { id: 24, name: "Kids Shorts", category: "Kids", price: 499, img: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0" },
  { id: 25, name: "Kids Jacket", category: "Kids", price: 1299, img: "https://images.unsplash.com/photo-1520975922203-b0b66f3c2b9e" },

  // EXTRA (MORE PRODUCTS)
  { id: 26, name: "Men Track Pants", category: "Men", price: 899, img: "https://images.unsplash.com/photo-1556906781-9a412961c28c" },
  { id: 27, name: "Women Leggings", category: "Women", price: 699, img: "https://images.unsplash.com/photo-1583496661160-fb5886a13d11" },
  { id: 28, name: "Men Tank Top", category: "Men", price: 499, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" },
  { id: 29, name: "Women Crop Top", category: "Women", price: 799, img: "https://images.unsplash.com/photo-1520975661595-6453be3f7070" },
  { id: 30, name: "Kids Pajama Set", category: "Kids", price: 699, img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9" },

  { id: 31, name: "Men Denim Jacket", category: "Men", price: 2199, img: "https://images.unsplash.com/photo-1520975916090-3105956dac38" },
  { id: 32, name: "Women Party Dress", category: "Women", price: 2499, img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b" },
  { id: 33, name: "Kids Winter Coat", category: "Kids", price: 1599, img: "https://images.unsplash.com/photo-1520975922203-b0b66f3c2b9e" },
  { id: 34, name: "Men Formal Pants", category: "Men", price: 1399, img: "https://images.unsplash.com/photo-1583001809873-a128495da465" },
  { id: 35, name: "Women Blazer", category: "Women", price: 2299, img: "https://images.unsplash.com/photo-1520975693410-001c7f7e1d4b" },

  { id: 36, name: "Men Sports T-Shirt", category: "Men", price: 699, img: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d" },
  { id: 37, name: "Women Gym Wear", category: "Women", price: 999, img: "https://images.unsplash.com/photo-1520975661595-6453be3f7070" },
  { id: 38, name: "Kids School Uniform", category: "Kids", price: 899, img: "https://images.unsplash.com/photo-1518837695005-2083093ee35b" },
  { id: 39, name: "Men Casual Jacket", category: "Men", price: 1799, img: "https://images.unsplash.com/photo-1520975916090-3105956dac38" },
  { id: 40, name: "Women Maxi Dress", category: "Women", price: 1999, img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b" },

  { id: 41, name: "Men Oversized T-Shirt", category: "Men", price: 799, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" },
  { id: 42, name: "Women Silk Saree", category: "Women", price: 2999, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c" },
  { id: 43, name: "Kids Party Dress", category: "Kids", price: 1099, img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9" },
  { id: 44, name: "Men Winter Hoodie", category: "Men", price: 1299, img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990" },
  { id: 45, name: "Women Sweatshirt", category: "Women", price: 1199, img: "https://images.unsplash.com/photo-1520975869019-4d0f7c3a9b11" },

  { id: 46, name: "Men Cargo Pants", category: "Men", price: 1499, img: "https://images.unsplash.com/photo-1556906781-9a412961c28c" },
  { id: 47, name: "Women Designer Dress", category: "Women", price: 3499, img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b" },
  { id: 48, name: "Kids Casual Wear", category: "Kids", price: 599, img: "https://images.unsplash.com/photo-1518837695005-2083093ee35b" },
  { id: 49, name: "Men Party Shirt", category: "Men", price: 1299, img: "https://images.unsplash.com/photo-1603252109303-2751441dd157" },
  { id: 50, name: "Women Summer Dress", category: "Women", price: 1499, img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b" }
];