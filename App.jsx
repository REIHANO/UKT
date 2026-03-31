import { useState, useEffect } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const fetchProducts = async () => {
    const { data, error } = await supabase.from('products').select('*');
    if (error) console.log(error);
    else setProducts(data);
  };

  const addProduct = async () => {
    const { error } = await supabase.from('products').insert([
      { name, price, stock, category_id: categoryId }
    ]);
    if (error) console.log(error);
    else fetchProducts();
  };

  const deleteProduct = async (id) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) console.log(error);
    else fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Produk Gerabah</h1>

      <div style={{ marginBottom: '20px' }}>
        <input placeholder="Nama" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Harga" value={price} onChange={e => setPrice(e.target.value)} />
        <input placeholder="Stock" value={stock} onChange={e => setStock(e.target.value)} />
        <input placeholder="Category ID" value={categoryId} onChange={e => setCategoryId(e.target.value)} />
        <button onClick={addProduct}>Tambah Produk</button>
      </div>

      {products.length === 0 ? (
        <p>Loading...</p>
      ) : (
        products.map(item => (
          <div key={item.id} style={{ marginBottom: '15px', border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
            <h3>{item.name}</h3>
            <p>Harga: Rp {item.price}</p>
            <button
              onClick={() => deleteProduct(item.id)}
              style={{ color: 'white', backgroundColor: 'red', padding: '5px 10px', border: 'none', borderRadius: '5px' }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}