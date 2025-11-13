import React, { useState } from 'react';
import { MenuItem } from '../types';

/* ----------------------------- Component Props -----------------------------
   This interface defines what data (props) this component receives.
   - menu: The current list of menu items.
   - setMenu: A function used to update the list of menu items.
-----------------------------------------------------------------------------*/
interface AddMenuProps {
  menu: MenuItem[];
  setMenu: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}

/* ---------------------------- AddMenuScreen ----------------------------
   This React Functional Component allows users to:
   - Add new menu items by entering name, price, and selecting course type.
   - Remove existing menu items from the list.
--------------------------------------------------------------------------*/
const AddMenuScreen: React.FC<AddMenuProps> = ({ menu, setMenu }) => {
  // State variables for user inputs
  const [name, setName] = useState(''); // Stores item name
  const [price, setPrice] = useState(''); // Stores item price
  const [course, setCourse] = useState<'Starter' | 'Main' | 'Dessert'>('Starter'); // Stores selected course type

  /* --------------------------- addItem Function ---------------------------
     Purpose: Adds a new item to the menu list if name and price are provided.
  --------------------------------------------------------------------------*/
  const addItem = () => {
    if (!name || !price) return; // Prevent adding empty fields

    // Create a new menu item object
    const newItem: MenuItem = {
      id: Date.now(), // Generates a unique ID
      name,
      price: parseFloat(price), // Convert price from string to number
      course,
    };

    // Add new item to the existing menu list
    setMenu([...menu, newItem]);

    // Reset input fields after adding
    setName('');
    setPrice('');
  };

  /* -------------------------- removeItem Function --------------------------
     Purpose: Removes a menu item using its unique ID.
  ---------------------------------------------------------------------------*/
  const removeItem = (id: number) => {
    setMenu(menu.filter(item => item.id !== id)); // Filter out the item to delete
  };

  /* ------------------------------- UI Layout -------------------------------
     The JSX below builds the user interface for adding and displaying menu items.
  ---------------------------------------------------------------------------*/
  return (
    <div style={styles.container}>
      {/* Screen title */}
      <h1 style={styles.title}>👨‍🍳 Add or Remove Menu Items</h1>

      {/* Form for adding new menu items */}
      <div style={styles.form}>
        {/* Input field for item name */}
        <input
          type="text"
          placeholder="Item Name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={styles.input}
        />

        {/* Input field for item price */}
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
          style={styles.input}
        />

        {/* Dropdown for selecting course type */}
        <select
          value={course}
          onChange={e => setCourse(e.target.value as any)}
          style={styles.select}
        >
          <option>Starter</option>
          <option>Main</option>
          <option>Dessert</option>
        </select>

        {/* Button to trigger addItem function */}
        <button onClick={addItem} style={styles.button}>Add Item</button>
      </div>

      {/* List displaying all menu items */}
      <ul style={styles.list}>
        {menu.map(item => (
          <li key={item.id}>
            {item.name} - R{item.price} ({item.course})
            {/* Remove button to delete a menu item */}
            <button onClick={() => removeItem(item.id)} style={styles.removeButton}>
              ❌ Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ------------------------------ Inline Styles ------------------------------
   The styles object contains CSS-in-JS styling for the component.
----------------------------------------------------------------------------*/
const styles: Record<string, React.CSSProperties> = {
  container: { padding: '2rem', fontFamily: 'Poppins, sans-serif' },
  title: { fontSize: '2rem', textAlign: 'center', marginBottom: '1rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' },
  input: { padding: '0.5rem', width: '200px', borderRadius: '5px' },
  select: { padding: '0.5rem', width: '200px', borderRadius: '5px' },
  button: { background: '#e52e71', color: 'white', padding: '0.6rem 1rem', border: 'none', borderRadius: '8px', cursor: 'pointer' },
  list: { marginTop: '1.5rem' },
  removeButton: { marginLeft: '1rem', background: 'red', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
};

/* --------------------------- Export Component ---------------------------
   Exports AddMenuScreen so it can be used in other parts of the project.
-------------------------------------------------------------------------*/
export default AddMenuScreen;
