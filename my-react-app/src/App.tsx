import { useEffect, useState } from 'react';

type Product = {
    id: number;
    name: string;
    price: number;
};

function App() {
    const [products, setProducts] = useState<Product[]>([]);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [editId, setEditId] = useState<number | null>(null);

    const API_URL = 'https://localhost:7276/api/Product';

    const loadProducts = async () => {
        const res = await fetch(API_URL);
        const data = await res.json();
        setProducts(data);
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadProducts();
    }, []);

    // ADD / UPDATE
    const handleSubmit = async () => {
        if (!name || Number(price) <= 0) {
            alert('Enter valid data');
            return;
        }

        const payload = {
            name,
            price: Number(price)
        };

        if (editId === null) {
            // ADD
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        } else {
            // UPDATE
            await fetch(`${API_URL}/${editId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        }

        resetForm();
        loadProducts();
    };

    // DELETE
    const deleteProduct = async (id: number) => {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        loadProducts();
    };

    // EDIT CLICK
    const editProduct = (p: Product) => {
        setName(p.name);
        setPrice(p.price.toString());
        setEditId(p.id);
    };

    const resetForm = () => {
        setName('');
        setPrice('');
        setEditId(null);
    };

    return (
        <div style={{ padding: '30px' }}>
            <h1>Product Management</h1>

            {/* FORM */}
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ marginRight: '10px' }}
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    style={{ marginRight: '10px' }}
                />

                <button onClick={handleSubmit}>
                    {editId === null ? 'Add' : 'Update'}
                </button>

                {editId !== null && (
                    <button onClick={resetForm} style={{ marginLeft: '10px' }}>
                        Cancel
                    </button>
                )}
            </div>

            {/* TABLE */}
            <table border={1} cellPadding={10}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>₹{p.price}</td>
                            <td>
                                <button onClick={() => editProduct(p)}>Edit</button>

                                <button
                                    onClick={() => deleteProduct(p.id)}
                                    style={{ marginLeft: '10px', color: 'red' }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;